const express = require("express");
const router = express.Router();
const controller = require("../controllers/expoController");
const upload = require("../middlewares/upload"); // ✅ use same upload

router
  .route("/")
  .get(controller.getExpos)
  .post(upload.single("img"), controller.createExpo); // ✅ file upload

router
  .route("/:id")
  .get(controller.getExpoById)
  .put(upload.single("img"), controller.updateExpo) // ✅ file upload
  .delete(controller.deleteExpo);

  router.get("/count", async (req, res) => {
  try {
    const count = await Expo.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching expo count", error: err.message });
  }
});

module.exports = router;
