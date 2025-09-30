const mongoose = require("mongoose");

const attendeeRegistrationSchema = new mongoose.Schema({
  attendee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },
  sessions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Schedule" }],
  registeredAt: { type: Date, default: Date.now }
});

// Correct: Model name "AttendeeRegistration"
module.exports = mongoose.model("AttendeeRegistration", attendeeRegistrationSchema);
