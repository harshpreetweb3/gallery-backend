const express = require("express");

const { uploadImages } = require("../controllers/uploadController");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post("/", upload.array("images", 20), uploadImages);

module.exports = router;
