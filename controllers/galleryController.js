const Gallery = require("../models/Gallery");
const generateGalleryId = require("../utils/generateGalleryId");
const logger = require("../utils/logger");

const createGallery = async (req, res, next) => {
  try {
    const { title, images } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required"
      });
    }

    if (!Array.isArray(images) || images.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Images must be a non-empty array"
      });
    }

    const cleanImages = images.filter(
      (image) => typeof image === "string" && image.trim()
    );

    if (cleanImages.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Images must contain valid URLs"
      });
    }

    let galleryId = generateGalleryId();
    let existingGallery = await Gallery.findOne({ galleryId });

    while (existingGallery) {
      galleryId = generateGalleryId();
      existingGallery = await Gallery.findOne({ galleryId });
    }

    const gallery = await Gallery.create({
      galleryId,
      title: title.trim(),
      images: cleanImages
    });

    const publicLink = `${process.env.CLIENT_BASE_URL || "http://localhost:3000"}/g/${gallery.galleryId}`;

    logger.info(`Gallery created: ${gallery.galleryId}`);

    return res.status(201).json({
      success: true,
      message: "Gallery created successfully",
      data: {
        galleryId: gallery.galleryId,
        publicLink
      }
    });
  } catch (error) {
    return next(error);
  }
};

const getGalleryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const gallery = await Gallery.findOne({ galleryId: id }).select(
      "galleryId title images createdAt -_id"
    );

    if (!gallery) {
      return res.status(404).json({
        success: false,
        message: "Gallery not found"
      });
    }

    logger.info(`Gallery fetched: ${id}`);

    return res.status(200).json({
      success: true,
      data: gallery
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createGallery,
  getGalleryById
};
