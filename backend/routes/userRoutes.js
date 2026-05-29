const express = require("express");
const router = express.Router();
const { uploadProfilePic,updateProfile,getUserProfile } = require("../controllers/userController");
const { protect } = require("../middleware/protectMiddileware");
const upload = require("../middleware/upload");


router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});

router.put("/upload-profile-pic", protect, upload.single("profilePic"), uploadProfilePic);

router.put("/update", protect, updateProfile); 

router.get("/:id",protect, getUserProfile);

module.exports = router;