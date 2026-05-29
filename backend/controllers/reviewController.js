const Review= require('../models/Review')
const Gig = require("../models/Gig");

exports.createReview = async (req, res) => {
  try {
    const { rating, comment, userId } = req.body;

    if (!rating || !userId) {
      return res.status(400).json({ message: "Rating and userId required" });
    }

    const review = await Review.create({
      rating,
      comment,
      reviewer: req.user._id,
      reviewedUser: userId,
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};



exports.getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      reviewedUser: req.params.userId,
    }).populate("reviewer", "name email");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


