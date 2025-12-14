const mongoose = require('mongoose');

const civilEngineerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone is required']
  },
  experience: {
    type: Number,
    required: [true, 'Experience is required'],
    min: 0
  },
  specialization: [{
    type: String,
    required: true
  }],
  qualifications: [{
    type: String
  }],
  projects: [{
    name: String,
    description: String,
    location: String,
    year: Number,
    type: String
  }],
  certifications: [{
    name: String,
    issuer: String,
    date: Date
  }],
  location: {
    city: String,
    state: String,
    address: String
  },
  bio: {
    type: String,
    maxlength: 1000
  },
  profileImage: {
    type: String,
    default: ''
  },
  hourlyRate: {
    type: Number,
    min: 0
  },
  availability: {
    type: String,
    enum: ['available', 'busy', 'not-available'],
    default: 'available'
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for search
civilEngineerSchema.index({ name: 'text', specialization: 'text', city: 'text' });

module.exports = mongoose.model('CivilEngineer', civilEngineerSchema);
