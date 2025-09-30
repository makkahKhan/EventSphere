const Schedule = require("../models/schedule");

//  Create Schedule
exports.createSchedule = async (req, res) => {
  try {
    const schedule = new Schedule(req.body);
    await schedule.save();
    res.status(201).json({ message: "Schedule created successfully", schedule });
  } catch (error) {
    res.status(500).json({ message: "Error creating schedule", error: error.message });
  }
};

// Get All Schedules
exports.getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find().populate("expo", "title startDate endDate location");
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: "Error fetching schedules", error: error.message });
  }
};

// Get Schedules by Expo
exports.getSchedulesByExpo = async (req, res) => {
  try {
    const { expoId } = req.params;
    const schedules = await Schedule.find({ expo: expoId }).populate("expo", "title, location");
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: "Error fetching expo schedules", error: error.message });
  }
};

// Update Schedule
exports.updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const schedule = await Schedule.findByIdAndUpdate(id, req.body, { new: true });
    if (!schedule) return res.status(404).json({ message: "Schedule not found" });
    res.json({ message: "Schedule updated successfully", schedule });
  } catch (error) {
    res.status(500).json({ message: "Error updating schedule", error: error.message });
  }
};

// Delete Schedule
exports.deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const schedule = await Schedule.findByIdAndDelete(id);
    if (!schedule) return res.status(404).json({ message: "Schedule not found" });
    res.json({ message: "Schedule deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting schedule", error: error.message });
  }
};
