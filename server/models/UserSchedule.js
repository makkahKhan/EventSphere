const mongoose = require("mongoose");

const userScheduleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  schedule: { type: mongoose.Schema.Types.ObjectId, ref: "Schedule", required: true },
  isRegistered: { type: Boolean, default: false },
  isBookmarked: { type: Boolean, default: false },
  notified: { type: Boolean, default: false }, // reminders flag
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UserSchedule", userScheduleSchema);
