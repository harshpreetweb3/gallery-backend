const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const uploadRoutes = require("./routes/uploadRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const logger = require("./utils/logger");

const allowedOrigins = new Set(
  [
    "http://localhost:3000",
    "http://localhost:5173",
    ...(process.env.CLIENT_BASE_URL || "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  ]
);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"]
};

connectDB().catch((error) => {
  logger.error(`Database bootstrap failed: ${error.message}`);
});

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Gallery SaaS backend is running"
  });
});

app.use("/api/upload", uploadRoutes);
app.use("/api/gallery", galleryRoutes);

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
  });
}

module.exports = app;
