const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["organizer", "exhibitor", "attendee"], required: true },
  contactNumber: { type: String },
  logo: { type: String }, 
  description: { type: String },
  address: { type: String },
  createdAt: { type: Date, default: Date.now }


});

module.exports = mongoose.model("User", userSchema);
