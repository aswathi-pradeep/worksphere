const Notification = require("../models/Notification");

// ✅ Get all notifications
  exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      receiver: req.user._id, // ✅ FIXED
    })
      .populate("sender", "name email profilePic")
      .populate("applicationId")   
      .sort({ createdAt: -1 });

    console.log("Notifications:", notifications); // ✅ DEBUG

    res.json(notifications);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Mark notification as read
exports.markAsRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, {
      isRead: true,
    });

    res.json({ message: "Marked as read" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// GET /notifications/unread-count
exports.getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      receiver: req.user._id,
      isRead: false,
    });

    res.json({ count });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};



exports.deleteNotification = async (req, res) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


exports.clearAllNotifications = async (req, res) => {
  try {
    await Notification.deleteMany({ receiver: req.user._id });
    res.json({ message: "All cleared" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};