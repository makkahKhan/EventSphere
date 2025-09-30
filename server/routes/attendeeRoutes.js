
const express = require("express");
const router = express.Router();
const attendeeController = require("../controllers/attendeeController");

router.post("/register", attendeeController.register);

// Get all attendees for a specific expo
router.get("/expo/:expoId", attendeeController.getAttendeesByExpo);

module.exports = router;
