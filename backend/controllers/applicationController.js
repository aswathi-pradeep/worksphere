const Application = require("../models/Application");
const Job = require("../models/Job")
const Order =require("../models/Order")
const Notification = require("../models/Notification");
const Activity =require("../models/Activity")


exports.applyToJob = async (req, res) => {
  try {
    const { jobId, proposal, amount } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

  
    if (job.isHired) {
      return res.status(400).json({
        message: "This job is no longer accepting applications",
      });
    }

    const alreadyApplied = await Application.findOne({
      job: jobId,
      freelancer: req.user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = new Application({
      job: jobId,
      freelancer: req.user._id,
      proposal,
      amount,
    });

    await application.save();

    await Notification.create({
      receiver: job.client,
      sender: req.user._id,
      message: `New application for "${job.title}"`,
      targetId: job._id,
      applicationId: application._id,
      type: "application",
    });

    await Activity.create({
      user: req.user._id,
      type: "job",
      targetId: job._id,
      message: `You applied for "${job.title}"`,
    });

    res.status(201).json({ message: "Application sent" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};



exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      freelancer: req.user._id,
    })
      .populate("job", "title")
      .populate("order"); // 🔥 important (linked order)

    res.status(200).json(applications);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};



exports.getApplicationsByJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
      
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // 🔥 Only job owner can view
    if (job.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const applications = await Application.find({
      job: req.params.jobId,
    })
      .populate("freelancer", "name email profilePic")
      .populate("job", "title");

    res.status(200).json(applications);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};





exports.updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId, status } = req.body;

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    const job = await Job.findById(application.job);

    if (job.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // 🔥 NORMALIZE STATUS (VERY IMPORTANT FIX)
    const normalizedStatus = status.toLowerCase();

    if (normalizedStatus === "accepted") {

      // reject others
      

  await Application.updateMany(
    { job: job._id, _id: { $ne: applicationId } },
    { status: "rejected" }
  );

  application.status = "accepted";
  await application.save();

  const newOrder = await Order.create({
    type: "job",

    client: job.client,
    freelancer: application.freelancer,
    job: job._id,
    application: application._id,

    title: job.title,                  // 🔥 FIX
    price: application.amount,        // 🔥 FIX
    proposal: application.proposal,   // 🔥 FIX

    status: "Accepted",
  });

  application.order = newOrder._id;
  await application.save();

  job.isHired = true;
  await job.save();

  await Notification.create({
    receiver: application.freelancer,
    sender: req.user._id,
    message: `You are hired for "${job.title}" 🎉`,
    targetId: newOrder._id,
    type: "order",
  });

  await Activity.create({
    user: req.user._id,
    type: "order",
    targetId: newOrder._id,
    message: `Hired freelancer for "${job.title}"`,
  });


      return res.json({
        message: "Application accepted & order created",
        order: newOrder,
      });
    }

    // reject
    application.status = "rejected";
    await application.save();

    res.json({ message: "Application rejected" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};



exports.getAcceptedApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await Application.findById(id)
      .populate("freelancer", "name email profilePic")
      .populate({
        path: "job",
        populate: {
          path: "client",
          select: "name email profilePic",
        },
      });

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json(application);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};



