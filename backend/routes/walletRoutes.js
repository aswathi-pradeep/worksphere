const express = require("express");
const router = express.Router();
const { getWallet, withdraw, createAddMoneyOrder, verifyAddMoney } = require("../controllers/walletController");
const { protect } = require("../middleware/protectMiddileware");

router.get("/", protect, getWallet);
router.post("/withdraw", protect, withdraw);
router.post("/add-money", protect, createAddMoneyOrder);
router.post("/verify-add-money", protect, verifyAddMoney);

module.exports = router;