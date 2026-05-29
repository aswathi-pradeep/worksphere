const express = require("express");
const router = express.Router();

const { createJob, getAllJobs,getMyJobs,getJobById,updateJob,deleteJob } = require("../controllers/jobControllers");
const { protect } = require("../middleware/protectMiddileware");
const checkRole = require("../middleware/roleMiddleware")

router.post("/create", protect, checkRole("client"),createJob);
router.get("/all", protect,getAllJobs);
router.get("/my", protect, getMyJobs);
router.get("/:id", protect, getJobById);
router.put("/update/:id", protect, updateJob);
router.delete("/delete/:id", protect, deleteJob);

module.exports = router;