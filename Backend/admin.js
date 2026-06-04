// seeder.js — Creates the admin account in MongoDB
// Run once: node seeder.js

const dotenv    = require('dotenv');
const mongoose  = require('mongoose');
const bcrypt    = require('bcryptjs');
const User      = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Check if admin already exists
    const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (existing) {
      console.log('⚠️  Admin already exists:', process.env.ADMIN_EMAIL);
      process.exit();
    }

    // Create admin
    const admin = await User.create({
      name:         'Blood Connect Admin',
      email:        process.env.ADMIN_EMAIL,
      password:     process.env.ADMIN_PASSWORD,
      mobile:       '1234567890',
      bloodGroup:   'O+',
      age:          21,
      gender:       'Male',
      city:         'Admin City',
      availability: 'Not Available',
      role:         'admin',
    });

    console.log('✅ Admin created successfully!');
    console.log('   Email:', process.env.ADMIN_EMAIL);
    console.log('   Password:', process.env.ADMIN_PASSWORD);
    console.log('   Login at: http://localhost:5000/../frontend/admin.html');

    process.exit();
  } catch (error) {
    console.error('❌ Seeder error:', error.message);
    process.exit(1);
  }
};

seedAdmin();