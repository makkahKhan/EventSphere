const mongoose = require("mongoose");

const exhibitorApplicationSchema = new mongoose.Schema({
  expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },
  exhibitor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  companyDetails: { type: String },
  products: { type: String },
  documents: { type: String }, // file path or URL
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ExhibitorApplication", exhibitorApplicationSchema);
