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