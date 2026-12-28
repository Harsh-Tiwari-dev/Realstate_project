import Notification from "../models/notification.model.js";

export const getMyNotifications = async (req, res) => {
  try {
const notifications = await Notification.find({
    recipient: req.userid
});
    res.status(200).json({ notifications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};