const express = require("express");
const router = express.Router();

const { 
    signup,
    login,
    verifyOtp,
    resendOtp,
    forgotPassword,
    resetPassword,
    verifyResetOtp
    } = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.post('/verifyOtp',verifyOtp)
router.post("/forgot-password", forgotPassword);
router.post("/verify-reset-otp", verifyResetOtp);
router.post("/reset-password", resetPassword);
router.post("/resend-otp", resendOtp);

module.exports = router;