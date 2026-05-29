const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    rating: {
      type: Number,
      required: true,
    },

    comment: {
      type: String,
    },

    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    reviewedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);