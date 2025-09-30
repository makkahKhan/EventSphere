const express = require("express");
const router = express.Router();

const { 
  applyForExpo, 
  getApplications, 
  updateApplicationStatus, 
  getMyApplications,
  getUniqueApprovedExhibitors,   // ✅ global unique
  getApprovedExhibitorsByExpo    // ✅ per expo
} = require("../controllers/exhibitorController");

// Exhibitor applies for an expo
router.post("/apply", applyForExpo);

// Exhibitor views their applications
router.get("/myApplications/:exhibitorId", getMyApplications);

// Organizer views all applications
router.get("/applications", getApplications);

// Organizer approves/rejects
router.put("/applications/:id/status", updateApplicationStatus);

// ✅ Get unique approved exhibitors (global list, no expo filter)
router.get("/approved/unique", getUniqueApprovedExhibitors);

// ✅ Get approved exhibitors for a specific expo
router.get("/approved/:expoId", getApprovedExhibitorsByExpo);

module.exports = router;
