const Job = require("../models/Job");



  exports.createJob = async (req, res) => {
  try {
    console.log("BODY:", req.body); // 🔥 ADD THIS

      if (req.user.role !== "client") {
      return res.status(403).json({ message: "Only clients can post jobs" });
    }

    const { title, description, budget, skills, category, duration, experienceLevel} = req.body;

    const job = new Job({
      title,
      description,
      budget,
      category,
      experienceLevel,
      duration, 
      client: req.user._id,
      skills: skills ? skills.split(",").map(s => s.trim()) : [],
    });

    await job.save();

    res.status(201).json(job);

  } catch (error) {
    console.log("ERROR:", error); // 🔥 VERY IMPORTANT
    res.status(500).json({ message: "Server error" });
  }
};


// Get all jobs (Freelancers will see this)
exports.getAllJobs = async (req, res) => {
  try {
    const { category, search, sort } = req.query;

    let filter = {
  isHired: false, 
};

    
    if (category) {
      filter.category = category;
    }

   
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    let query = Job.find(filter).populate(
      "client",
      "name email profilePic"
    );

    if (sort === "newest") {
      query = query.sort({ createdAt: -1 });
    }
   
    if (sort === "low") {
      query = query.sort({ budget: 1 });
    }

    if (sort === "high") {
      query = query.sort({ budget: -1 });
    }

    const jobs = await query;

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ client: req.user._id });
    res.status(200).json(jobs);
  } catch (error) {
   
    res.status(500).json({ message: "Server error" });
  }
};


// exports.getJobById = async (req, res) => {
//   try {
//     const job = await Job.findById(req.params.id)
//       .populate("client", "name email profilePic bio");

//     if (!job) {
//       return res.status(404).json({ message: "Job not found" });
//     }

//     res.json(job);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("client", "name email profilePic bio");

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // hide hired jobs from freelancers
    if (
      job.isHired &&
      req.user &&
      req.user.role === "freelancer"
    ) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json(job);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};




exports.updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, budget, skills, category,duration,experienceLevel, } = req.body;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // 🔥 Only owner can edit
    if (job.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    job.title = title || job.title;
    job.description = description || job.description;
    job.budget = budget || job.budget;
    job.category = category || job.category;
    job.duration = duration || job.duration;
    job.experienceLevel = experienceLevel || job.experienceLevel;

    if (skills) {
      job.skills = skills.split(",").map(s => s.trim());
    }

    await job.save();

    res.json({ message: "Job updated successfully", job });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};






exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // 🔥 Only owner can delete
    if (job.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await job.deleteOne();

    res.json({ message: "Job deleted 🗑️" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};