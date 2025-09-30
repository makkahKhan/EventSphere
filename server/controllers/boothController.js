const Booth = require("../models/booth");


// Create a booth
exports.createBooth = async (req, res) => {
  try {
    
    const newBooth = new Booth(req.body);
    const savedBooth = await newBooth.save();
    res.status(201).json(savedBooth);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating booth" });
  }
};

// Get booths for a specific expo
exports.getBoothsByExpo = async (req, res) => {
  try {
    const booths = await Booth.find({ expo: req.params.expoId }).populate("exhibitor", "name email");
    res.status(200).json(booths);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching booths" });
  }
};

//floor plane
// Get all booths with expo populated
exports.getAllBooths = async (_req, res) => {
  try {
    const booths = await Booth.find({ status: "available" }) 
      .populate("expo", "title")     
      .populate("exhibitor", "name"); 
    res.status(200).json(booths);
  } catch (err) {
    console.error("Error fetching all booths:", err);
    res.status(500).json({ message: "Error fetching booths", error: err.message });
  }
};

exports.getMyBooth = async (req, res) => {
  try {
    const userId = req.params.userId;
    const myBooth = await Booth.findOne({ exhibitor: userId })
      .populate("expo", "title , location")
      .populate("exhibitor", "name");

    if (!myBooth) {
      return res.status(404).json({ message: "No booth assigned to this user" });
    }

    res.status(200).json(myBooth);
  } catch (err) {
    console.error("Error fetching assigned booth:", err);
    res.status(500).json({ message: "Error fetching assigned booth", error: err.message });
  }
};


// Update a booth
exports.updateBooth = async (req, res) => {
  try {
    const updatedBooth = await Booth.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedBooth);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating booth" });
  }
};

// Get expo-wise booth count
exports.getExpoBoothCounts = async (req, res) => {
  try {
    const boothCounts = await Booth.aggregate([
      {
        $group: {
          _id: "$expo",        // group by expo ID
          totalBooths: { $sum: 1 }  // count booths
        }
      },
      {
        $lookup: {
          from: "expos",       // the collection name for expos
          localField: "_id",
          foreignField: "_id",
          as: "expoInfo"
        }
      },
      {
        $unwind: "$expoInfo"
      },
      {
        $project: {
          _id: 0,
          expoId: "$expoInfo._id",
          title: "$expoInfo.title",
          location: "$expoInfo.location",
          totalBooths: 1
        }
      }
    ]);

    res.status(200).json(boothCounts);
  } catch (err) {
    console.error("Error fetching expo booth counts:", err);
    res.status(500).json({ message: "Error fetching expo booth counts", error: err.message });
  }
};


// Delete a booth
exports.deleteBooth = async (req, res) => {
  try {
    await Booth.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Booth deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting booth" });
  }
};


