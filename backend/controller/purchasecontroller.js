import Purchase from "../models/purchasemodel.js";
import Property from "../models/propertymodel.js";
import User from "../models/user.model.js";


export const createPurchaseRequest = async (req, res) => {
  try {

    const user = await User.findById(req.userid);
    if (user.role !== "buyer") {
      return res.status(403).json({
        message: "Only buyers can send purchase requests"
      });
    }

    const { propertyId } = req.body;

    const property = await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        message: "Property not found"
      });
    }

    if (property.status !== "available") {
      return res.status(400).json({
        message: "Property is not available"
      });
    }

    if (property.owner.toString() === req.userid.toString()) {
      return res.status(400).json({
        message: "You cannot buy your own property"
      });
    }

    const existingRequest = await Purchase.findOne({
      property: propertyId,
      buyer: req.userid,
      status: { $in: ["pending", "approved"] }
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "You already have an active request"
      });
    }

    const purchase = await Purchase.create({
      property: propertyId,
      buyer: req.userid,
      seller: property.owner
    });

    res.status(201).json({
      message: "Purchase request sent successfully",
      purchase
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const getSellerRequests = async (req, res) => {
  try {

    const user = await User.findById(req.userid);
    if (user.role !== "seller") {
      return res.status(403).json({
        message: "Only sellers can view these requests"
      });
    }

    const requests = await Purchase.find({
      seller: req.userid
    })
      .populate("buyer", "name email phone")
      .populate("property", "title price location");

    res.status(200).json({ requests });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePurchaseStatus = async (req, res) => {
  let session;

  try {
    const user = await User.findById(req.userid);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (user.role !== "seller" && user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid purchase status"
      });
    }

    session = await mongoose.startSession();

    const result = await session.withTransaction(async () => {

      
      const purchase = await Purchase.findById(req.params.id)
        .session(session);

      if (!purchase) {
        return {
          code: 404,
          message: "Purchase request not found"
        };
      }

      const isSeller =
        purchase.seller.toString() === req.userid.toString();

      const isAdmin = user.role === "admin";

      if (!isSeller && !isAdmin) {
        return {
          code: 403,
          message: "You cannot update this request"
        };
      }

     
      if (purchase.status !== "pending") {
        return {
          code: 400,
          message: "This request has already been processed"
        };
      }

  
      if (status === "approved") {

        const property = await Property.findOneAndUpdate(
          {
            _id: purchase.property,
            status: "available"
          },
          {
            $set: { status: "reserved" }
          },
          {
            new: true,
            session
          }
        );

        if (!property) {
          return {
            code: 400,
            message: "Property is no longer available"
          };
        }

      
        await Purchase.updateMany(
          {
            property: purchase.property,
            _id: { $ne: purchase._id },
            status: "pending"
          },
          {
            $set: { status: "rejected" }
          },
          { session }
        );
      }

    
      const updatedPurchase = await Purchase.findOneAndUpdate(
        {
          _id: purchase._id,
          status: "pending"
        },
        {
          $set: { status }
        },
        {
          new: true,
          session
        }
      );

      if (!updatedPurchase) {
        return {
          code: 409,
          message: "Purchase request was already processed"
        };
      }

      return {
        code: 200,
        message: `Purchase request ${status} successfully`,
        purchase: updatedPurchase
      };
    });

    return res.status(result.code).json(result);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });

  } finally {
    if (session) {
      await session.endSession();
    }
  }
};



export const getMyPurchaseRequests = async (req, res) => {
  try {
    const user = await User.findById(req.userid);
    if (user.role !== "buyer") {
      return res.status(403).json({
        message: "Only buyers can view their requests"
      });
    }

    const requests = await Purchase.find({
      buyer: req.userid
    })
      .populate("property")
      .populate("seller", "name email");

    res.status(200).json({ requests });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




export const cancelPurchase = async (req, res) => {
  try {
    // 1. Find purchase
    const purchase = await Purchase.findById(req.params.id);

    if (!purchase) {
      return res.status(404).json({
        message: "Purchase not found"
      });
    }

  
    if (purchase.buyer.toString() !== req.userid) {
      return res.status(403).json({
        message: "You are not authorized to cancel this purchase"
      });
    }

   
    if (
      purchase.status === "completed" ||
      purchase.status === "approved" ||
      purchase.status === "cancelled"
    ) {
      return res.status(400).json({
        message: "This purchase cannot be cancelled"
      });
    }

    
    const updatedPurchase = await Purchase.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true, runValidators: true }
    );

   
    const property = await Property.findById(purchase.property);

    if (!property) {
      return res.status(404).json({
        message: "Property not found"
      });
    }

    
    const admins = await User.find({ role: "admin" });

   
    const recipients = [
      property.seller,
      ...admins.map(admin => admin._id)
    ];

   
    await Notification.insertMany(
      recipients.map(recipient => ({
        recipient,
        message: "A buyer has cancelled a purchase request.",
        type: "purchase_cancelled",
        purchase: purchase._id
      }))
    );

   
    return res.status(200).json({
      message: "Purchase cancelled successfully",
      purchase: updatedPurchase
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error cancelling purchase",
      error: error.message
    });
  }
};
