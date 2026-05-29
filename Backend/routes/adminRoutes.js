// routes/adminRoutes.js
const express = require('express');
const router  = express.Router();
const { getAllUsers, getAllEmergency, getAllContacts } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

// All admin routes are protected and admin-only
router.use(protect);
router.use(adminOnly);

// GET /api/admin/users
router.get('/users', getAllUsers);

// GET /api/admin/emergency
router.get('/emergency', getAllEmergency);

// GET /api/admin/contacts
router.get('/contacts', getAllContacts);

module.exports = router;