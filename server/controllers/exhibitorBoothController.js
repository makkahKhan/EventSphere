// const Booth = require("../models/booth");

// // ✅ Get all available booths for an expo
// exports.getAvailableBooths = async (req, res) => {
//   try {
//     const { expoId } = req.params;
//     const booths = await Booth.find({ expo: expoId, status: "available" });
//     res.json(booths);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching available booths", error: err.message });
//   }
// };

// // ✅ Reserve a booth
// exports.reserveBooth = async (req, res) => {
//   try {
//     const { boothId } = req.params;
//     const { exhibitorId } = req.body;

//     const booth = await Booth.findById(boothId);
//     if (!booth) return res.status(404).json({ message: "Booth not found" });
//     if (booth.status !== "available") {
//       return res.status(400).json({ message: "Booth is already reserved/occupied" });
//     }

//     booth.status = "reserved";
//     booth.exhibitor = exhibitorId;
//     await booth.save();

//     res.json({ message: "Booth reserved successfully!", booth });
//   } catch (err) {
//     res.status(500).json({ message: "Error reserving booth", error: err.message });
//   }
// };

// // ✅ Update booth details (only by assigned exhibitor)
// exports.updateBoothDetails = async (req, res) => {
//   try {
//     const { boothId } = req.params;
//     const { exhibitorId, products, services, staff } = req.body;

//     const booth = await Booth.findById(boothId);
//     if (!booth) return res.status(404).json({ message: "Booth not found" });

//     if (booth.exhibitor?.toString() !== exhibitorId) {
//       return res.status(403).json({ message: "Not authorized to update this booth" });
//     }

//     booth.products = products || booth.products;
//     booth.services = services || booth.services;
//     booth.staff = staff || booth.staff;

//     await booth.save();
//     res.json({ message: "Booth updated successfully!", booth });
//   } catch (err) {
//     res.status(500).json({ message: "Error updating booth", error: err.message });
//   }
// };

// // ✅ Get my reserved booths
// exports.getMyBooths = async (req, res) => {
//   try {
//     const { exhibitorId } = req.params;
//     const booths = await Booth.find({ exhibitor: exhibitorId });
//     res.json(booths);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching my booths", error: err.message });
//   }
// };
