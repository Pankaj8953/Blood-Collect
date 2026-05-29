// routes/userRoutes.js

const express = require('express');
const router  = express.Router();
const { getProfile, updateAvailability } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// GET /api/users/profile (protected — must be logged in)
router.get('/profile', protect, getProfile);

// PATCH /api/users/availability (protected)
router.patch('/availability', protect, updateAvailability);

module.exports = router;