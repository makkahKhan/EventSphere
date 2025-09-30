const express = require("express");
const router = express.Router();
const feedbackController = require("../controllers/FeedBackController");

// Send feedback (POST)
router.post("/", feedbackController.sendFeedback);

// Get all feedbacks (GET)
router.get("/", feedbackController.getFeedback);

router.delete("/:id", feedbackController.deleteFeedback);


module.exports = router;
