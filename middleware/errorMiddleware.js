const logger = require("../utils/logger");

const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (error, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  logger.error(error.message);

  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal server error"
  });
};

module.exports = {
  notFound,
  errorHandler
};
