const express = require("express");
const router = express.Router();
const {
  createReport,
  getReports,
  resolveReport,
} = require("../controllers/reportContoller");

const { protect } = require("../middleware/protectMiddileware");
const {isAdmin} = require("../middleware/isAdmin")
// user
router.post("/", protect, createReport);

// admin
router.get("/", protect,isAdmin, getReports);
router.put("/:id", protect, isAdmin, resolveReport);

module.exports = router;