const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/protectMiddileware");
const { isAdmin } = require("../middleware/isAdmin");

const {
  getStats,
  getAllUsers,
  getAllOrders,
  blockUser,
  deleteOrder,
  getMonthlyRevenue,
  getUserOrders
} = require("../controllers/adminController");


// ================= DASHBOARD STATS =================
router.get("/stats", protect, isAdmin, getStats);


// ================= USERS =================
router.get("/users", protect, isAdmin, getAllUsers);
router.put("/block-user", protect, isAdmin, blockUser);


// ================= ORDERS =================
router.get("/orders", protect, isAdmin, getAllOrders);
router.delete("/order/:id", protect, isAdmin, deleteOrder);
router.get("/revenue-chart", protect, isAdmin, getMonthlyRevenue);
router.get("/user-orders/:id", protect, isAdmin, getUserOrders);


module.exports = router;