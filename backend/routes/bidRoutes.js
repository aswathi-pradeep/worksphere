const express = require("express");
const router = express.Router();

const { createBid, getBidsByJob } = require("../controllers/bidControllers");
const { protect } = require("../middleware/protectMiddileware");

router.post("/", protect, createBid);
router.get("/:jobId", protect, getBidsByJob);

module.exports = router;