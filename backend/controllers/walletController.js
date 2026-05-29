const Wallet = require("../models/Wallet");
const Razorpay = require("razorpay");
const crypto = require("crypto");


// GET WALLET
exports.getWallet = async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ user: req.user._id });

    if (!wallet) {
      wallet = await Wallet.create({
        user: req.user._id,
        balance: 0,
        transactions: [],
      });
    }

    res.json(wallet);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// WITHDRAW
exports.withdraw = async (req, res) => {
  try {
    const { amount } = req.body;

    const wallet = await Wallet.findOne({ user: req.user._id });

    if (!wallet || wallet.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    wallet.balance -= amount;

    wallet.transactions.push({
      type: "debit",
      amount,
      note: "Withdraw",
    });

    await wallet.save();

    res.json({ message: "Withdraw successful" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};





const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// ================= CREATE ADD MONEY ORDER =================
exports.createAddMoneyOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `wallet_${req.user._id}`,
    };

    const order = await razorpay.orders.create(options);

    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to create order" });
  }
};




exports.verifyAddMoney = async (req, res) => {
  try {
    const {
      paymentId,
      razorpayOrderId,
      razorpaySignature,
      amount,
    } = req.body;

    const body = razorpayOrderId + "|" + paymentId;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      return res.status(400).json({ message: "Invalid payment" });
    }

    let wallet = await Wallet.findOne({ user: req.user._id });

    if (!wallet) {
      wallet = new Wallet({
        user: req.user._id,
        balance: 0,
        transactions: [],
      });
    }

    wallet.balance += amount;

    wallet.transactions.push({
      type: "credit",
      amount,
      message: "Money added to wallet",
    });

    await wallet.save();

    res.json({ message: "Money added successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Verification failed" });
  }
};