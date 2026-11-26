const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },
   lastName: {
    type: String,
    required: true
 
   }, 
    email: {
    type: String,
    required: true,
    unique: true
  },
  gender: {
     type: String, enum: ['male', 'female', 'null'], default: null 
    },
    password: {
    type: String,
    required: true
  },
 isEmailVerified: {
   type: Boolean, default: false
   },
 otp: { 
  type: String, 
  default: null
 },
   isOnboarded: {
     type: Boolean, 
     default: false
     },
    phoneNumber: { 
      type: String,
       default: null
     },
    
    dateOfBirth: {
       type: Date,
        default: null
       },
    profilePicture: {
       type: String,
        default: null 
      },  
 otpExpires: {
       type: Date, 
       default: null
       },
}, {
  timestamps: true
});

const userModel = mongoose.model('Users', userSchema);

module.exports = userModel;
