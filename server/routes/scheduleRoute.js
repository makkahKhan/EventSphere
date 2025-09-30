const express = require("express");
const router = express.Router();
const scheduleController = require("../controllers/scheduleController");

// Create Schedule
router.post("/", scheduleController.createSchedule);

// Get All Schedules
router.get("/", scheduleController.getSchedules);

// Get Schedules by Expo
router.get("/expo/:expoId", scheduleController.getSchedulesByExpo);

// Update Schedule
router.put("/:id", scheduleController.updateSchedule);

// Delete Schedule
router.delete("/:id", scheduleController.deleteSchedule);

router.get("/count", async (req, res) => {
  try {
    const count = await Schedule.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching schedule count", error: err.message });
  }
});

module.exports = router;
