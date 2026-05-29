const Wishlist = require("../models/Wishlist");

// TOGGLE WISHLIST
exports.toggleWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const { type, gigId, jobId } = req.body;

    let query = { user: userId, type };

    if (type === "gig") query.gig = gigId;
    if (type === "job") query.job = jobId;

    const existing = await Wishlist.findOne(query);

    if (existing) {
      await Wishlist.deleteOne({ _id: existing._id });
      return res.json({ message: "Removed" });
    }

    await Wishlist.create({
      user: userId,
      type,
      gig: gigId || null,
      job: jobId || null,
    });

    res.json({ message: "Added" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error" });
  }
};

// GET WISHLIST
exports.getWishlist = async (req, res) => {
  try {
    const items = await Wishlist.find({ user: req.user._id })
      .populate("gig")
      .populate("job");

    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Error" });
  }
};