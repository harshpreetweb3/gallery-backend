const { Readable } = require("stream");
const cloudinary = require("../config/cloudinary");
const logger = require("../utils/logger");

const uploadBufferToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "gallery-saas"
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

const uploadImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload at least one image"
      });
    }

    const uploadResults = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer))
    );

    const imageUrls = uploadResults.map((result) => result.secure_url);

    logger.info(`Uploaded ${imageUrls.length} image(s) to Cloudinary`);

    return res.status(200).json({
      success: true,
      message: "Images uploaded successfully",
      images: imageUrls
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  uploadImages
};
