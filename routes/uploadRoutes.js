const express = require("express");

const { uploadImages } = require("../controllers/uploadController");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.options("/", (req, res) => {
  res.sendStatus(204);
});
router.post("/", upload.array("images", 20), uploadImages);

module.exports = router;
