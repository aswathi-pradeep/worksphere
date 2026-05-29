const express = require("express");
const router = express.Router();

const { applyToJob,getApplicationsByJob,updateApplicationStatus, getMyApplications,getAcceptedApplication } = require("../controllers/applicationController");
const {protect} = require("../middleware/protectMiddileware");

router.post("/apply", protect, applyToJob);
router.get("/job/:jobId", protect, getApplicationsByJob);
router.put("/status", protect, updateApplicationStatus);
router.get("/my", protect ,getMyApplications)
router.get("/accepted/:id", protect, getAcceptedApplication);
module.exports = router;