const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../models/Order");
const Notification = require("../models/Notification");
const Wallet = require("../models/Wallet");
const User = require("../models/User")

 

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// ================= CREATE ORDER =================
exports.createPaymentOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (!order.price) {
      return res.status(400).json({ message: "Order price missing" });
    }

    if (order.paymentStatus === "Paid") {
      return res.status(400).json({ message: "Already Paid" });
    }

    const options = {
      amount: Math.round(order.price * 100), // 🔥 MUST be integer
      currency: "INR",
      receipt: `order_${order._id}`,
    };

    const razorOrder = await razorpay.orders.create(options);

    return res.json({
      id: razorOrder.id,
      amount: razorOrder.amount,
      currency: razorOrder.currency,
    });

  } catch (err) {
    console.log("RAZORPAY ERROR:", err);
    res.status(500).json({ message: "Payment create failed" });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const {
      orderId,
      paymentId,
      razorpayOrderId,
      razorpaySignature,
    } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.paymentStatus === "Paid") {
      return res.status(400).json({ message: "Already paid" });
    }

    const body = razorpayOrderId + "|" + paymentId;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      return res.status(400).json({ message: "Invalid payment" });
    }

    // ================= ESCROW PAYMENT =================
    order.paymentStatus = "Paid";
    order.isPaid = true;

    // money is paid but NOT released yet
    order.escrowStatus = "Not Held";

    await order.save();

    await Notification.create({
      receiver: order.freelancer,
      sender: order.client,
      message: "Client completed payment. Waiting to start work 💳",
      targetId: order._id,
      type: "order",
    });

    res.json({
      message: "Payment verified successfully",
      order,
    });

  } catch (err) {
    console.log("VERIFY ERROR:", err);
    res.status(500).json({ message: "Verify failed" });
  }
};