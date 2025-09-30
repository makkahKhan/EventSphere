
const express = require("express");
const router = express.Router();
const messagesController = require("../controllers/messageController");

// Send a message
router.post("/", messagesController.sendMessage);

// Get messages between two users
router.get("/", messagesController.getMessages);

router.get("/users", messagesController.getAllUsers);

module.exports = router;




