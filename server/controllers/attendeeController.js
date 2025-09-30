const AttendeeRegistration = require("../models/attendeeRegistration");




exports.register = async (req, res) => {
  try {
    const { userId, eventId } = req.body;

    if (!userId || !eventId) {
      return res.status(400).json({ message: "userId and eventId are required" });
    }

    // Save registration...
    res.status(201).json({ message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ Get all attendees of an expo
exports.getAttendeesByExpo = async (req, res) => {
  try {
    const { expoId } = req.params;

    const attendees = await AttendeeRegistration.find({ expo: expoId })
      .populate("attendee", "name email") // only return name + email
      .sort({ registeredAt: -1 });

    res.json(attendees);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
