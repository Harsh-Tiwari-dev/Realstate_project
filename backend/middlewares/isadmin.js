
import User from "../models/usermodel.js";

const isAdmin = async (req, res, next) => {
  try {
    const admin = await User.findById(req.userid);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (admin.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only."
      });
    }

    next();

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Admin authentication failed",
      error: error.message
    });
  }
};

export default isAdmin;
