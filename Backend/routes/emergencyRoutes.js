

const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  createEmergency
} = require("../controllers/emergencyController");

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );
  }
});

// File Filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpg|jpeg|png/;

  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mimetype = allowedTypes.test(
    file.mimetype
  );

  if (extname && mimetype) {
    return cb(null, true);
  }

  cb(new Error("Only JPG, JPEG and PNG files are allowed"));
};

const upload = multer({
  storage,
  fileFilter
});

// Emergency Request Route
router.post(
  "/",
  upload.single("hospitalReceipt"),
  createEmergency
);

module.exports = router;