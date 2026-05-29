const mongoose = require("mongoose");

const bidSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },

    proposal: {
      type: String,
      required: true,
    },

    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required:true,
    },

    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required:true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bid", bidSchema);