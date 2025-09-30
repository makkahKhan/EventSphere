
const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },
  title: { type: String, required: true },
  description: { type: String },
  speaker: { type: String },
  location: { type: String },
  startTime: { type: String, required: true }, 
  endTime: { type: String, required: true }    
});

module.exports = mongoose.model("Schedule", scheduleSchema);
