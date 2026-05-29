const Activity = require("../models/Activity");

exports.getActivities = async (req, res) => {
  try {
    const activities = await Activity.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    console.log("Activities:", activities); 

    res.json(activities);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};