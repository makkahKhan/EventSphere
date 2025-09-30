const express = require("express");
const router = express.Router();
const boothController = require("../controllers/boothController");
const Booth = require("../models/booth");

// Create a booth
router.post("/", boothController.createBooth);

router.get("/count", async (req, res) => {
  try {
    const count = await Booth.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching booth count", error: err.message });
  }
});

// All available booths
router.get("/all", boothController.getAllBooths);

router.get("/my/:userId", boothController.getMyBooth);

router.get("/expo-counts", boothController.getExpoBoothCounts); 

router.get("/:expoId", boothController.getBoothsByExpo);

router.put("/:id", boothController.updateBooth);


router.delete("/:id", boothController.deleteBooth);





module.exports = router;
