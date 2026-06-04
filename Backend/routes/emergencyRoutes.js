<<<<<<< HEAD


const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
=======
const express = require("express");
const router = express.Router();
>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d

const {
  createEmergency
} = require("../controllers/emergencyController");

<<<<<<< HEAD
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
=======
router.post(
  "/",
>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d
  createEmergency
);

module.exports = router;