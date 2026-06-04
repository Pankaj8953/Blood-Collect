// <<<<<<< HEAD
// // controllers/adminController.js


const User = require('../models/user');
const EmergencyRequest = require('../models/emergencyRequest');
const ContactMessage = require('../models/contactMessage');

const getAllUsers = async (req, res) => {
  try {
    console.log("GET /api/admin/users HIT");

    const users = await User.find({ role: "user" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    console.error("GET USERS ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAllEmergency = async (req, res) => {
  try {
    const requests = await EmergencyRequest.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAllContacts = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: messages.length,
      messages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getAllEmergency,
  getAllContacts
};

// controllers/adminController.js

const user             = require('../models/user');
const emergencyRequest = require('../models/emergencyRequest');
const contactMessage   = require('../models/contactMessage');

// GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// GET /api/admin/emergency
const getAllEmergency = async (req, res) => {
  try {
    const requests = await EmergencyRequest.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: requests.length, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// GET /api/admin/contacts
const getAllContacts = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

module.exports = { getAllUsers, getAllEmergency, getAllContacts };
// >>>>>>> 1d7040edaff92f3464be0a72efd63d/19117cb77d
