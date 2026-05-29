const express = require("express");
const router = express.Router();

const {
  getClientStats,
  getClientRecentOrders,

} = require("../controllers/clientDashboardController");

const {protect} = require("../middleware/protectMiddileware");

// 📊 stats
router.get("/stats", protect, getClientStats);

// 📦 orders
router.get("/recent-orders", protect, getClientRecentOrders);

// 🎯 gigs
// router.get("/gigs", getRecommendedGigs);

module.exports = router;