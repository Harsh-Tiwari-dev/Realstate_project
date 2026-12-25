import Purchase from "../models/purchasemodel.js";
import Property from "../models/propertymodel.js";

// BUYER SENDS PURCHASE REQUEST
export const createPurchaseRequest = async (req, res) => {
  try {
    if (req.user.role !== "buyer") {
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

    if (property.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot buy your own property"
      });
    }

    const existingRequest = await Purchase.findOne({
      property: propertyId,
      buyer: req.user._id,
      status: { $in: ["pending", "approved"] }
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "You already have an active request"
      });
    }

    const purchase = await Purchase.create({
      property: propertyId,
      buyer: req.user._id,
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


// SELLER GETS INCOMING REQUESTS
export const getSellerRequests = async (req, res) => {
  try {
    if (req.user.role !== "seller") {
      return res.status(403).json({
        message: "Only sellers can view these requests"
      });
    }

    const requests = await Purchase.find({
      seller: req.user._id
    })
      .populate("buyer", "name email phone")
      .populate("property", "title price location");

    res.status(200).json({ requests });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// SELLER APPROVES OR REJECTS REQUEST
export const updatePurchaseStatus = async (req, res) => {
  try {
    if (req.user.role !== "seller" && req.user.role !== "admin") {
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

    const purchase = await Purchase.findById(req.params.id);

    if (!purchase) {
      return res.status(404).json({
        message: "Purchase request not found"
      });
    }

    const isSeller = purchase.seller.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isSeller && !isAdmin) {
      return res.status(403).json({
        message: "You cannot update this request"
      });
    }

    if (purchase.status !== "pending") {
      return res.status(400).json({
        message: "This request has already been processed"
      });
    }

    const property = await Property.findById(purchase.property);

    if (!property || property.status !== "available") {
      return res.status(400).json({
        message: "Property is no longer available"
      });
    }

    purchase.status = status;

    if (status === "approved") {
      property.status = "reserved";
      await property.save();
    }

    await purchase.save();

    res.status(200).json({
      message: `Purchase request ${status}`,
      purchase
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// BUYER GETS OWN REQUESTS
export const getMyPurchaseRequests = async (req, res) => {
  try {
    if (req.user.role !== "buyer") {
      return res.status(403).json({
        message: "Only buyers can view their requests"
      });
    }

    const requests = await Purchase.find({
      buyer: req.user._id
    })
      .populate("property")
      .populate("seller", "name email");

    res.status(200).json({ requests });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};