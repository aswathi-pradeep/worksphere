const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["gig", "job"],
      required: true,
    },

    gig: { type: mongoose.Schema.Types.ObjectId, ref: "Gig" },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },

    client: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    application: { type: mongoose.Schema.Types.ObjectId, ref: "Application" },

    status: {
      type: String,
      enum: [
        "Pending",
        "Accepted",
        "Rejected",
        "In Progress",
        "Delivered",
        "Completed",
        "Revision Requested",
      ],
      default: "Pending",
    },

    totalAmount: Number,       // full payment
  commission: Number,        // admin cut
  freelancerAmount: Number,

    // 🔥 IMPORTANT FIX (never disappear again)
    title: { type: String, required: true },
    price: { type: Number, required: true },
    proposal: { type: String },

    deliveries: [
      {
        message: String,
        file: String,
        date: { type: Date, default: Date.now },
      },
    ],

    revisions: [
      {
        message: String,
        date: { type: Date, default: Date.now },
      },
    ],

    deadline: {
  type: Date,
},

duration: {
  type: String,
},

    paymentStatus: {
      type: String,
      enum: ["Unpaid", "Paid"],
      default: "Unpaid",
    },
    escrowStatus: {
          type: String,
          enum: ["None", "Held", "Released"],
          default: "None",
    },

    escrowReleaseAt: Date,
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);