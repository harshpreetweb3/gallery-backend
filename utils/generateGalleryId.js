const generateGalleryId = () => {
  return Math.random().toString(36).slice(2, 10);
};

module.exports = generateGalleryId;
