const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

   type: {
    type: String,
    enum: ["order", "job", "profile", "application"],
  },

  targetId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  
  message: String,
}, { timestamps: true });

module.exports = mongoose.model("Activity", activitySchema);