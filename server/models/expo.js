
const mongoose = require("mongoose");

const expoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  theme: { type: String },
  location: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  img: { type: String }, 
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // admin/organizer
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Expo", expoSchema);
