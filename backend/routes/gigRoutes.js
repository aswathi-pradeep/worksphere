const express = require("express");
const router = express.Router();

const { createGig,getAllGigs,getSingleGig,updateGig} = require("../controllers/gigController");
const { protect } = require("../middleware/protectMiddileware");
const upload = require("../middleware/upload");

router.get("/all", getAllGigs);
router.get("/:id", getSingleGig);
router.post("/create", protect, upload.single("gigImage"), createGig);
router.put( "/update/:id",protect,upload.single("gigImage"),updateGig);
module.exports = router;