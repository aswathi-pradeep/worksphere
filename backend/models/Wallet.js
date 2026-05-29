const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    unique: true,
  },

  balance: {
    type: Number,
    default: 0,
  },
  
  role: {
  type: String,
  enum: ["user", "admin"],
  default: "user",
},
  transactions: [
    {
      type: {
        type: String, // credit / debit
      },
      amount: Number,
      message: String,
      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

module.exports = mongoose.model("Wallet", walletSchema);