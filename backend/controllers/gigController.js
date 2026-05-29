const Gig = require("../models/Gig");
const Review = require("../models/Review")

exports.createGig = async (req, res) => {
  try {
    if (req.user.role !== "freelancer") {
      return res.status(403).json({ message: "Only freelancers can create gigs" });
    }

    const {
      title,
      description,
      price,
      category,
      whyChooseMe,
      duration,
      skills,
      ExperienceLevel
    } = req.body;

    const gig = new Gig({
      title,
      description,
      price,
      category,
      whyChooseMe,
      duration,
      ExperienceLevel,
      skills: skills ? skills.split(",").map(s => s.trim()) : [],
      gigImage: req.file ? req.file.filename : null,
      user: req.user._id
    });

    await gig.save();

    res.status(201).json({ message: "Gig created", gig });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};





exports.getAllGigs = async (req, res) => {
  try {
    const { category, search, sort } = req.query;

    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    // normal Mongo query for non-rating sorts
    if (sort !== "rating") {
      let query = Gig.find(filter).populate("user", "name profilePic");

      if (sort === "newest") {
        query = query.sort({ createdAt: -1 });
      }

      if (sort === "low") {
        query = query.sort({ price: 1 });
      }

      if (sort === "high") {
        query = query.sort({ price: -1 });
      }

      const gigs = await query;
      return res.status(200).json(gigs);
    }

    // rating sort (based on freelancer reviews)
    const gigs = await Gig.find(filter).populate("user", "name profilePic");

    const gigsWithRating = await Promise.all(
      gigs.map(async (gig) => {
        const reviews = await Review.find({
          reviewedUser: gig.user?._id,
        });

        const avgRating = reviews.length
          ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          : 0;

        return {
          ...gig.toObject(),
          avgRating,
        };
      })
    );

    gigsWithRating.sort((a, b) => b.avgRating - a.avgRating);

    res.status(200).json(gigsWithRating);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};



exports.getSingleGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id)
      .populate("user", "name email profilePic");
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    res.status(200).json(gig);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};




exports.updateGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    if (gig.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedData = {
      ...req.body,
    };

    // ✅ if new image uploaded
    if (req.file) {
      updatedData.gigImage = req.file.filename;
    }

    // ✅ convert skills string → array
    if (req.body.skills) {
      updatedData.skills = req.body.skills.split(",").map(s => s.trim());
    }

    const updated = await Gig.findByIdAndUpdate(
      req.params.id,
      updatedData,
      // { new: true }
       { returnDocument: "after" }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};