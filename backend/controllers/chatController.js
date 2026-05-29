const Message = require("../models/Message");

const sendMessage = async (req, res) => {
  const newMessage = new Message(req.body);
  const saved = await newMessage.save();
  res.status(200).json(saved);
};

const getMessages = async (req, res) => {
  const messages = await Message.find({
    orderId: req.params.orderId,
  });
  res.status(200).json(messages);
};

module.exports = { sendMessage, getMessages };