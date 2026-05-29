const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  message: String,
  targetId: String,
  type: String,
  isRead: {
    type: Boolean,
    default: false,
  },
  applicationId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Application",
},
}, { timestamps: true });

module.exports = mongoose.model("Notification", notificationSchema);