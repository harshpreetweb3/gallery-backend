const mongoose = require("mongoose");
const logger = require("../utils/logger");

let cachedConnection = global.mongooseConnection;

if (!cachedConnection) {
  cachedConnection = global.mongooseConnection = {
    connection: null,
    promise: null
  };
}

const connectDB = async () => {
  if (cachedConnection.connection) {
    return cachedConnection.connection;
  }

  try {
    if (!cachedConnection.promise) {
      cachedConnection.promise = mongoose.connect(process.env.MONGODB_URI).then((mongooseInstance) => {
        logger.info(`MongoDB connected: ${mongooseInstance.connection.host}`);
        return mongooseInstance;
      });
    }

    cachedConnection.connection = await cachedConnection.promise;
    return cachedConnection.connection;
  } catch (error) {
    cachedConnection.promise = null;
    logger.error(`MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
