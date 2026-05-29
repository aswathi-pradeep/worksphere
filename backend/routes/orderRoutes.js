const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderDetails,
  updateOrderStatus,
  requestRevision,
  deliverWork,
  getFreelancerStats,
  refundEscrow,
  adminRefundOrder

  
} = require("../controllers/orderController");

const { protect } = require("../middleware/protectMiddileware");
const {isAdmin} =require("../middleware/isAdmin")
const upload = require("../middleware/upload");

router.post("/create", protect, createOrder);
router.get("/my", protect, getMyOrders);
router.get("/:id", protect, getOrderDetails);
router.put("/status", protect, updateOrderStatus);
router.post("/revision", protect, requestRevision);
router.get("/stats/freelancer",protect,getFreelancerStats);
router.post("/refund", protect, refundEscrow);

router.post("/admin-refund",protect,isAdmin,adminRefundOrder)

router.post("/deliver", protect, upload.single("file"), deliverWork);

module.exports = router;