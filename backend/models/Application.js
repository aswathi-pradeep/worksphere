const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
    },
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    proposal: {
      type: String,
      required: true,
    },
    amount: {   // ✅ ADD THIS
      type: Number,
      
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);