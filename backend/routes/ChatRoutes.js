const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getMessages,
} = require("../controllers/chatController");

// 📤 Send message
router.post("/", sendMessage);

// 📥 Get all messages for an order
router.get("/:orderId", getMessages);

module.exports = router;