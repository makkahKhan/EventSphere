const mongoose = require("mongoose");

const boothSchema = new mongoose.Schema({
  expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },
  boothNumber: { type: String, required: true },
  location: { type: String }, // e.g. Hall A, Section B
  size: { type: String }, // e.g. "10x10"
  exhibitor: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // assigned exhibitor
  status: { type: String, enum: ["available", "reserved", "occupied"], default: "available" },
  // Exhibitor side details
  products: [{ type: String }],
  services: [{ type: String }],
  staff: [{ name: String, role: String, contact: String }]

});

module.exports = mongoose.model("Booth", boothSchema);
