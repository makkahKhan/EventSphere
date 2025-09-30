const express = require("express");
const router = express.Router();
const scheduleController = require("../controllers/userScheduleController");

// Get all schedules or filter by expo
router.get("/", scheduleController.getSchedules);

// In userScheduleRoutes.js
router.get("/attendees/expo/:expoId", scheduleController.getRegisteredAttendees);

// Register for a schedule
router.post("/register", scheduleController.registerSchedule);

// Bookmark a schedule
router.post("/bookmark", scheduleController.bookmarkSchedule);

// Get user bookmarks
router.get("/bookmarks/:userId", scheduleController.getBookmarkedSchedules);

module.exports = router;
