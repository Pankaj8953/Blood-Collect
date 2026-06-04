

const User = require('../models/user');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (user) => {

  return jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE || '7d'
    }
  );

};

// ── REGISTER ──────────────────────────────
// POST /api/auth/register

const register = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      mobile,
      bloodGroup,
      age,
      gender,
      city,
      address,
      availability
    } = req.body;

    // Required fields

    if (
      !name ||
      !email ||
      !password ||
      !mobile ||
      !bloodGroup ||
      !age ||
      !gender ||
      !city
    ) {

      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields.'
      });

    }

    // Check existing email

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: 'Email already exists.'
      });

    }

    // Create user

    const user = await User.create({

      name,
      email,
      password,
      mobile,
      bloodGroup,
      age,
      gender,
      city,

      address: address || '',

      availability:
        availability || 'Available'

    });

    // Token

    const token = generateToken(user);

    res.status(201).json({

      success: true,

      message:
        'Registration successful',

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

        mobile: user.mobile,

        bloodGroup: user.bloodGroup,

        age: user.age,

        gender: user.gender,

        city: user.city,

        address: user.address,

        availability:
          user.availability,

        role: user.role

      }

    });

  } catch (error) {

    console.log(
      "REGISTER ERROR:",
      error
    );

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};

// ── LOGIN ──────────────────────────────
// POST /api/auth/login

const login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    if (
      !email ||
      !password
    ) {

      return res.status(400).json({

        success: false,

        message:
          'Email and password required'

      });

    }

    const user =
      await User.findOne({

        email:
          email.toLowerCase()

      }).select('+password');

    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          'Invalid email or password'

      });

    }

    const isMatch =
      await user.matchPassword(
        password
      );

    if (!isMatch) {

      return res.status(401).json({

        success: false,

        message:
          'Invalid email or password'

      });

    }

    const token =
      generateToken(user);

    res.status(200).json({

      success: true,

      message:
        'Login successful',

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

        mobile: user.mobile,

        bloodGroup:
          user.bloodGroup,

        age: user.age,

        gender:
          user.gender,

        city: user.city,

        address:
          user.address,

        availability:
          user.availability,

        role:
          user.role

      }

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message:
        error.message

    });

  }

};

// ── ADMIN LOGIN ─────────────────────────



const adminLogin = async (req, res) => {

 try {

   const { email, password } = req.body;

   console.log("ADMIN BODY:", req.body);

   const user = await User.findOne({
     email: email.toLowerCase(),
     role: "admin"
   }).select("+password");

   console.log("USER FOUND:", user);

   if (!user) {

     return res.status(401).json({
       success: false,
       message: "Admin not found"
     });

   }

   const isMatch =
   await user.matchPassword(password);

   console.log(
     "PASSWORD MATCH:",
     isMatch
   );

   if (!isMatch) {

     return res.status(401).json({
       success:false,
       message:"Wrong password"
     });

   }

   const token =
   generateToken(user);

   res.status(200).json({

     success:true,

     token,

     user:{
       id:user._id,
       email:user.email,
       role:user.role
     }

   });

 } catch(error){

   console.log(
     "ADMIN LOGIN ERROR:",
     error
   );

   res.status(500).json({
     success:false,
     message:error.message
   });

 }

};
module.exports = {
  register,
  login,
  adminLogin
};