const Report = require("../models/Report");

// CREATE REPORT
exports.createReport = async (req, res) => {
  try {
    const { reportedUser, orderId, reason, message } = req.body;

    const report = await Report.create({
      reporter: req.user._id,
      reportedUser,
      order: orderId,
      reason,
      message,
    });

    res.json({ message: "Report submitted", report });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN: GET ALL REPORTS
exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate("reporter", "name")
      .populate("reportedUser", "name")
      .populate("order");

    res.json(reports);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN: RESOLVE REPORT
exports.resolveReport = async (req, res) => {
  try {
    const { adminNote } = req.body;

    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    report.status = "Resolved";
    report.adminNote = adminNote || "";

    await report.save();

    res.json({ message: "Report resolved" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};