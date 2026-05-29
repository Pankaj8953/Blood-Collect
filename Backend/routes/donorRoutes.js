// routes/donorRoutes.js
const express = require('express');
const router  = express.Router();
const { searchDonors } = require('../controllers/userController');

// GET /api/donors/search?bloodGroup=A+&city=Mumbai (public)
router.get('/search', searchDonors);

module.exports = router;