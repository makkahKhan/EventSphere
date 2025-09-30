const Expo = require("../models/expo");

// Create
exports.createExpo = async (req, res) => {
  try {
    const expoData = {
      ...req.body,
      img: req.file ? req.file.filename : null, // ✅ image from multer
    };
    const expo = new Expo(expoData);
    const savedExpo = await expo.save();
    res.status(201).json(savedExpo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Read all
exports.getExpos = async (req, res) => {
  try {
    const expos = await Expo.find().populate("organizer", "name email");
    res.json(expos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Read one
exports.getExpoById = async (req, res) => {
  try {
    const expo = await Expo.findById(req.params.id).populate("organizer", "name email");
    if (!expo) return res.status(404).json({ error: "Expo not found" });
    res.json(expo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateExpo = async (req, res) => {
  try {
    const expoData = {
      ...req.body,
      img: req.file ? req.file.filename : req.body.img,
    };

    const updatedExpo = await Expo.findByIdAndUpdate(req.params.id, expoData, { new: true });
    if (!updatedExpo) return res.status(404).json({ error: "Expo not found" });
    res.json(updatedExpo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete
exports.deleteExpo = async (req, res) => {
  try {
    const deletedExpo = await Expo.findByIdAndDelete(req.params.id);
    if (!deletedExpo) return res.status(404).json({ error: "Expo not found" });
    res.json({ message: "Expo deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
