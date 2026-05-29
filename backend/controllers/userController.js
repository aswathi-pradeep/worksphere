const User = require("../models/User");
const Review = require("../models/Review");
const Gig = require("../models/Gig");
const Order = require("../models/Order");
const Job = require("../models/Job")
const Report = require("../models/Report");
const bcrypt = require("bcryptjs");

exports.uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.user._id);

    user.profilePic = req.file.filename;

    await user.save();

    res.json({
      message: "Profile picture updated",
      profilePic: user.profilePic,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};





exports.updateProfile = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      bio,
      skills,
      country,
      company,
      phone,
      dob,
    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔥 BASIC FIELDS
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (dob) user.dob = dob;
    if (bio) user.bio = bio;
    if (country) user.country = country;

    // 🔥 ROLE BASED
    if (user.role === "freelancer" && skills) {
      user.skills = skills.split(",").map((s) => s.trim());
    }

    if (user.role === "client" && company) {
      user.company = company;
    }

    // 🔥 PASSWORD (secure)
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};




exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    // 🔹 get user
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔹 get reviews
    const reviews = await Review.find({
      reviewedUser: userId,
    }).populate("reviewer", "name email");

    // 🔹 get gigs
    const gigs = await Gig.find({ user: userId });

    // 🔹 get jobs
    const jobs = await Job.find({ client: userId });

    // 🔹 stats
    const totalOrders = await Order.countDocuments({
      freelancer: userId,
    });

    // 🔹 reports (admin only)
    let reports = [];

    if (req.user.role === "admin") {
      reports = await Report.find({
        reportedUser: userId,
      })
        .populate("reporter", "name")
        .sort({ createdAt: -1 });
    }

    const avgRating =
      reviews.length > 0
        ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        : 0;

    res.json({
      user,
      reviews,
      gigs,
      jobs,
      totalOrders,
      avgRating,
      reports,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};