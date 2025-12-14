const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Property description is required']
  },
  type: {
    type: String,
    required: true,
    enum: ['apartment', 'house', 'plot', 'commercial', 'villa']
  },
  transactionType: {
    type: String,
    required: true,
    enum: ['sale', 'rent']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  currency: {
    type: String,
    default: 'INR'
  },
  address: {
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    zipCode: {
      type: String,
      required: true
    }
  },
  images: [{
    type: String,
    default: []
  }],
  bedrooms: {
    type: Number,
    min: 0
  },
  bathrooms: {
    type: Number,
    min: 0
  },
  area: {
    type: Number,
    required: true, // in sq ft or m2
    min: 0
  },
  areaUnit: {
    type: String,
    enum: ['sqft', 'sqm'],
    default: 'sqft'
  },
  amenities: [{
    type: String
  }],
  yearBuilt: {
    type: Number
  },
  floors: {
    type: Number,
    min: 1
  },
  parking: {
    type: Number,
    min: 0
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contactInfo: {
    phone: String,
    email: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for efficient queries
propertySchema.index({ type: 1, transactionType: 1, city: 1 });
propertySchema.index({ price: 1 });
propertySchema.index({ 'address.city': 1 });

module.exports = mongoose.model('Property', propertySchema);
