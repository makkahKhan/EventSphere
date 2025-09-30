const Schedule = require("../models/schedule");
const UserSchedule = require("../models/UserSchedule");
const User = require("../models/user");

// 1. Get all schedules
exports.getSchedules = async (req, res) => {
  try {
    const { expoId } = req.query;
    let filter = {};
    if (expoId) filter.expo = expoId;

    const schedules = await Schedule.find(filter).populate("expo");
    res.json(schedules);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching schedules" });
  }
};


// Get all users registered for a specific expo
exports.getRegisteredAttendees = async (req, res) => {
  try {
    const { expoId } = req.params;

    // Find all schedules of this expo
    const schedules = await Schedule.find({ expo: expoId });
    const scheduleIds = schedules.map(s => s._id);

    // Find all UserSchedule entries where isRegistered is true
    const userSchedules = await UserSchedule.find({
      schedule: { $in: scheduleIds },
      isRegistered: true
    }).populate("user");

    // 3️⃣ Extract unique users
    const uniqueUsersMap = {};
    userSchedules.forEach(us => {
      if (us.user) uniqueUsersMap[us.user._id] = us.user;
    });

    const uniqueUsers = Object.values(uniqueUsersMap);

    res.json(uniqueUsers); // will contain {_id, name, email, ...}
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch registered attendees" });
  }
};

// 2. Register for a schedule
exports.registerSchedule = async (req, res) => {
  try {
    const { userId, scheduleId } = req.body;

    let record = await UserSchedule.findOne({ user: userId, schedule: scheduleId });
    if (record && record.isRegistered) {
      return res.status(400).json({ message: "Already registered for this session" });
    }

    if (!record) {
      record = new UserSchedule({ user: userId, schedule: scheduleId, isRegistered: true });
    } else {
      record.isRegistered = true;
    }

    await record.save();
    res.json({ message: "Successfully registered for the session" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed" });
  }
};

// 3. Bookmark a schedule
exports.bookmarkSchedule = async (req, res) => {
  try {
    const { userId, scheduleId } = req.body;

    let record = await UserSchedule.findOne({ user: userId, schedule: scheduleId });
    if (!record) {
      record = new UserSchedule({ user: userId, schedule: scheduleId, isBookmarked: true });
    } else {
      record.isBookmarked = !record.isBookmarked; // toggle
    }

    await record.save();

    // Return populated schedule so React can render immediately
    const populated = await record.populate("schedule");
    res.json({ message: record.isBookmarked ? "Bookmarked" : "Removed bookmark", bookmark: populated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to bookmark" });
  }
};

// 4. Get user's bookmarks
exports.getBookmarkedSchedules = async (req, res) => {
  try {
    const { userId } = req.params;
    const bookmarks = await UserSchedule.find({ user: userId, isBookmarked: true }).populate("schedule");
    res.json(bookmarks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bookmarks" });
  }
};
