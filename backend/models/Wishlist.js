const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  gig: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gig",
    default: null,
  },

  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    default: null,
  },

  type: {
    type: String,
    enum: ["gig", "job"],
    required: true,
  },
});

module.exports = mongoose.model("Wishlist", wishlistSchema);