const express = require("express");
const router = express.Router();
const { markAsRead, getNotifications,getUnreadCount,deleteNotification,clearAllNotifications} = require("../controllers/notificationController");

const { protect } = require("../middleware/protectMiddileware");

router.get("/", protect, getNotifications);;
router.put("/:id", protect, markAsRead);
router.get("/unread-count", protect, getUnreadCount);
router.delete("/:id", protect, deleteNotification);
router.delete("/", protect, clearAllNotifications);

module.exports = router;