const ExhibitorApplication = require("../models/exhApplication");

// Exhibitor applies for Expo
const applyForExpo = async (req, res) => {
  try {
    const { expoId, companyDetails, products, documents, exhibitor } = req.body;

    if (!exhibitor) {
      return res.status(401).json({ message: "Unauthorized. Please login first." });
    }

    console.log("Received data:", { expoId, companyDetails, products, documents, exhibitor });

    const application = await ExhibitorApplication.create({
      expo: expoId,
      exhibitor,
      companyDetails,
      products,
      documents,
      status: "pending"
    });

    res.status(201).json({ message: "Application submitted", application });
  } catch (err) {
    console.error("Error creating application:", err);
    res.status(500).json({ message: "Error submitting application", error: err.message });
  }
};

// Organizer updates application status (approve/reject)
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body; // "approved" or "rejected"

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const app = await ExhibitorApplication.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate("expo", "title")
      .populate("exhibitor", "name email");

    if (!app) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({ message: `Application ${status}`, application: app });
  } catch (err) {
    res.status(500).json({ message: "Error updating application", error: err.message });
  }
};

// Organizer views all exhibitor applications
const getApplications = async (req, res) => {
  try {
    const apps = await ExhibitorApplication.find()
      .populate("expo", "title location")
      .populate("exhibitor", "name email");

    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Error fetching applications", error: err.message });
  }
};

// Exhibitor views **their own applications**
const getMyApplications = async (req, res) => {
  try {
    const apps = await ExhibitorApplication.find({ exhibitor: req.params.exhibitorId })
      .populate("expo", "title location")
      .populate("exhibitor", "name email");

    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Error fetching applications", error: err.message });
  }
};



// ✅ 1. Get only unique approved exhibitors (global)
const getUniqueApprovedExhibitors = async (req, res) => {
  try {
    const approved = await ExhibitorApplication.find({ status: "approved" })
      .populate("exhibitor", "name email");

    const exhibitors = approved.map(app => ({
      _id: app.exhibitor._id.toString(),
      name: app.exhibitor.name,
      email: app.exhibitor.email,
    }));

    // Remove duplicates
    const uniqueExhibitors = Array.from(
      new Map(exhibitors.map(item => [item._id, item])).values()
    );

    res.status(200).json(uniqueExhibitors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching unique approved exhibitors" });
  }
};

// ✅ 2. Get approved exhibitors for a specific expo
const getApprovedExhibitorsByExpo = async (req, res) => {
  try {
    const { expoId } = req.params;

    if (!expoId) {
      return res.status(400).json({ message: "expoId is required" });
    }

    const approved = await ExhibitorApplication.find({
      expo: expoId,
      status: "approved",
    }).populate("exhibitor", "name email");

    const exhibitors = approved.map(app => ({
      _id: app.exhibitor._id.toString(),
      name: app.exhibitor.name,
      email: app.exhibitor.email,
      productsOrServices: app.products,
      documents: app.documents,
    }));

    res.status(200).json(exhibitors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching approved exhibitors for expo" });
  }
};

module.exports = {

};




module.exports = {
  applyForExpo,
  updateApplicationStatus,
  getApplications,
  getMyApplications,
  getUniqueApprovedExhibitors,
  getApprovedExhibitorsByExpo
};
