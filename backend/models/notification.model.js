import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    message: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: ["purchase_cancelled"],
        required: true
    },

    purchase: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Purchase"
    },

    isRead: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;