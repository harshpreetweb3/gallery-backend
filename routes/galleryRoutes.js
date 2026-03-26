const express = require("express");

const {
  createGallery,
  getGalleryById
} = require("../controllers/galleryController");

const router = express.Router();

router.post("/", createGallery);
router.get("/:id", getGalleryById);

module.exports = router;
