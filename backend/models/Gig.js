const mongoose = require("mongoose");

const gigSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  category: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  duration: String,
  skills: [String],
  gigImage: String,
  ExperienceLevel:String,
  whyChooseMe: String,
  rating: {
     type: Number,
     default: 0,
},
}, { timestamps: true });

module.exports = mongoose.model("Gig", gigSchema);