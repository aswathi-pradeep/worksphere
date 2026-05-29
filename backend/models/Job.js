const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    category: String,  

    skills: [String],

    experienceLevel:String,
    
    duration:String,

    isHired: {
     type: Boolean,
     default: false,
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);