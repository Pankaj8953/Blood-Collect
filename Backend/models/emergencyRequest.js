// models/EmergencyRequest.js

const mongoose = require('mongoose');

const emergencySchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: [true, 'Patient name is required'],
    trim: true,
  },
  bloodGroup: {
    type: String,
    required: [true, 'Blood group is required'],
    enum: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
  },
  units: {
    type: Number,
    required: [true, 'Units required'],
    min: 1,
    max: 20,
    default: 1,
  },
  hospital: {
    type: String,
    required: [true, 'Hospital name is required'],
    trim: true,
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true,
  },
  contactName: {
    type: String,
    required: [true, 'Contact name is required'],
    trim: true,
  },
  contactPhone: {
    type: String,
    required: [true, 'Contact phone is required'],
    trim: true,
  },
  message: {
    type: String,
    trim: true,
    default: '',
  },
<<<<<<< HEAD
  hospitalReceipt: {
  type: String,
  default: null,
},
=======
  // status: {
  //   type: String,
  //   enum: ['Pending', 'Fulfilled', 'Cancelled'],
  //   default: 'Pending',
  // },
>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d
  status: {
  type: String,
  enum: ['pending', 'fulfilled', 'cancelled'],
  default: 'pending',
},
}, {
  timestamps: true,
});

module.exports = mongoose.model('emergencyRequest', emergencySchema);