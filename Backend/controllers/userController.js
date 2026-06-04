// controllers/userController.js

const User = require('../models/user');

// ── GET PROFILE ────────────────────────────
// GET /api/users/profile (protected)
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ── UPDATE AVAILABILITY ────────────────────
// PATCH /api/users/availability (protected)
const updateAvailability = async (req, res) => {
  try {
    const { availability } = req.body;

    if (!['Available', 'Not Available'].includes(availability)) {
      return res.status(400).json({ success: false, message: 'Invalid availability status.' });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { availability },
      { new: true } // Return updated document
    ).select('-password');

    res.status(200).json({
      success: true,
      message: `Status updated to ${availability}`,
      user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ── SEARCH DONORS ──────────────────────────
// GET /api/donors/search?bloodGroup=A+&city=Mumbai
const searchDonors = async (req, res) => {
  try {
    const { bloodGroup, city } = req.query;

    // Build filter object dynamically
    const filter = { role: 'user' };

    if (bloodGroup) {
      filter.bloodGroup = bloodGroup;
    }

    if (city) {
      // Case-insensitive city search using regex
      filter.city = { $regex: city, $options: 'i' };
    }

    // Only show available donors (optional: can show all)
    // filter.availability = 'Available'; // Uncomment to show only available

    const donors = await User.find(filter)
      .select('name bloodGroup city mobile gender age availability')
      .sort({ availability: 1, createdAt: -1 }); // Available first

    res.status(200).json({
      success: true,
      count: donors.length,
      donors,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

module.exports = { getProfile, updateAvailability, searchDonors };