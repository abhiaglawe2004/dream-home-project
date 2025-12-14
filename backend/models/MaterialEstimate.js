const mongoose = require('mongoose');

const materialEstimateSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  projectName: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true
  },
  projectType: {
    type: String,
    required: true,
    enum: ['residency', 'commercial', 'industrial', 'renovation']
  },
  location: {
    city: String,
    state: String
  },
  area: {
    type: Number,
    required: true,
    min: 0,
    unit: {
      type: String,
      enum: ['sqft', 'sqm'],
      default: 'sqft'
    }
  },
  floors: {
    type: Number,
    min: 1,
    default: 1
  },
  bedrooms: {
    type: Number,
    min: 0,
    default: 0
  },
  bathrooms: {
    type: Number,
    min: 0,
    default: 0
  },
  materials: [{
    category: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 0
    },
    unit: {
      type: String,
      required: true
    },
    rate: {
      type: Number,
      required: true,
      min: 0
    },
    total: {
      type: Number,
      default: function() {
        return this.quantity * this.rate;
      }
    },
    source: {
      type: String, // shop name or location
      default: ''
    }
  }],
  laborCosts: [{
    type: {
      type: String,
      required: true,
      enum: ['construction', 'electrician', 'plumbing', 'painting', 'masonry', 'other']
    },
    quantity: Number,
    unit: {
      type: String,
      default: 'day'
    },
    rate: Number,
    total: {
      type: Number,
      default: function() {
        return this.quantity * this.rate;
      }
    }
  }],
  totalMaterialCost: {
    type: Number,
    default: 0
  },
  totalLaborCost: {
    type: Number,
    default: 0
  },
  totalCost: {
    type: Number,
    default: 0
  },
  contingencies: {
    type: Number,
    default: 0, // percentage
    min: 0,
    max: 100
  },
  contingencyCost: {
    type: Number,
    default: 0
  },
  grandTotal: {
    type: Number,
    default: 0
  },
  currency: {
    type: String,
    default: 'INR'
  },
  isSaved: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Calculate totals before saving
materialEstimateSchema.pre('save', function(next) {
  let materialTotal = 0;
  let laborTotal = 0;

  this.materials.forEach(material => {
    material.total = material.quantity * material.rate;
    materialTotal += material.total;
  });

  this.laborCosts.forEach(labor => {
    labor.total = labor.quantity * labor.rate;
    laborTotal += labor.total;
  });

  this.totalMaterialCost = materialTotal;
  this.totalLaborCost = laborTotal;
  this.totalCost = materialTotal + laborTotal;
  this.contingencyCost = (this.totalCost * this.contingencies) / 100;
  this.grandTotal = this.totalCost + this.contingencyCost;

  next();
});

module.exports = mongoose.model('MaterialEstimate', materialEstimateSchema);
