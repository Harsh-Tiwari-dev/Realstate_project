
import Purchase from "../models/purchasemodel.js";
import Property from "../models/propertymodel.js";
import User from "../models/usermodel.js";

export const getAllPurchases = async (req, res) => {
  try {
    const user = await User.findById(req.userid);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can view all purchase requests"
      });
    }

    const purchases = await Purchase.find()
      .populate("buyer", "name email phone")
      .populate("seller", "name email phone")
      .populate("property", "title price location status");

    return res.status(200).json({
      message: "All purchase requests fetched successfully",
      totalRequests: purchases.length,
      purchases
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

export const getPurchaseById = async (req, res) => {
  try {
    const user = await User.findById(req.userid);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can view this purchase request"
      });
    }

    const purchase = await Purchase.findById(req.params.id)
      .populate("buyer", "name email phone")
      .populate("seller", "name email phone")
      .populate("property", "title price location status");

    if (!purchase) {
      return res.status(404).json({
        message: "Purchase request not found"
      });
    }

    return res.status(200).json({
      message: "Purchase request fetched successfully",
      purchase
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

export const adminUpdatePurchaseStatus = async (req, res) => {
  try {
    const user = await User.findById(req.userid);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can update purchase requests"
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

    return res.status(200).json({
      message: `Purchase request ${status} successfully`,
      purchase
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};
