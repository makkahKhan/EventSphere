const Feedback = require("../models/FeedbackModel");
const User = require("../models/user");

exports.sendFeedback = async (req, res) => {
  try {
    const { feedback, userId } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Please login first" });
    }

    if (!feedback) {
      return res.status(400).json({ message: "Feedback is required" });
    }

    const newFeedback = await Feedback.create({ feedback, user: userId });

    const populatedFeedback = await newFeedback.populate("user", "name logo email");

    res.status(201).json({
      message: "Feedback submitted successfully",
      data: populatedFeedback
    });
  } catch (err) {
    console.error("Error sending Feedback:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// Get All Feedbacks
exports.getFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().populate("user", "name logo email");
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching feedback", error: error.message });
  }
};



// Delete feedback
exports.deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.body.userId; // userId should come from frontend (or session/auth token)

    if (!userId) {
      return res.status(401).json({ message: "Please login first" });
    }

    const feedback = await Feedback.findById(id);
    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    await Feedback.findByIdAndDelete(id);
    res.json({ message: "Feedback deleted successfully" });
  } catch (error) {
    console.error("Error deleting feedback:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
