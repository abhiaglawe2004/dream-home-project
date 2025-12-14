const express = require('express');
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/auth');
const Property = require('../models/Property');
const User = require('../models/User');

const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../upload'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// @route   GET /api/properties
// @desc    Get all properties with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      type,
      transactionType,
      minPrice,
      maxPrice,
      city,
      bedrooms,
      bathrooms,
      limit = 10,
      page = 1
    } = req.query;

    let query = { isActive: true };

    if (type) query.type = type;
    if (transactionType) query.transactionType = transactionType;
    if (city) query['address.city'] = new RegExp(city, 'i');
    if (bedrooms) query.bedrooms = bedrooms;
    if (bathrooms) query.bathrooms = bathrooms;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const properties = await Property.find(query)
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Property.countDocuments(query);

    res.json({
      properties,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/properties/:id
// @desc    Get single property by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('owner', 'name email phone address');

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/properties
// @desc    Create a new property listing
// @access  Private
router.post('/', protect, upload.array('images', 10), async (req, res) => {
  try {
    const {
      title,
      description,
      type,
      transactionType,
      price,
      currency,
      address,
      bedrooms,
      bathrooms,
      area,
      areaUnit,
      amenities,
      yearBuilt,
      floors,
      parking
    } = req.body;

    const propertyData = {
      title,
      description,
      type,
      transactionType,
      price: parseFloat(price),
      currency: currency || 'INR',
      address: JSON.parse(address),
      area: parseFloat(area),
      areaUnit: areaUnit || 'sqft',
      owner: req.user._id
    };

    // Optional fields
    if (bedrooms) propertyData.bedrooms = parseInt(bedrooms);
    if (bathrooms) propertyData.bathrooms = parseInt(bathrooms);
    if (amenities) propertyData.amenities = JSON.parse(amenities);
    if (yearBuilt) propertyData.yearBuilt = parseInt(yearBuilt);
    if (floors) propertyData.floors = parseInt(floors);
    if (parking) propertyData.parking = parseInt(parking);

    // Handle images
    if (req.files && req.files.length > 0) {
      propertyData.images = req.files.map(file => `/upload/${file.filename}`);
    }

    const property = new Property(propertyData);
    await property.save();

    // Add property to user's properties array
    await User.findByIdAndUpdate(req.user._id, {
      $push: { properties: property._id }
    });

    const populatedProperty = await Property.findById(property._id)
      .populate('owner', 'name email phone');

    res.status(201).json(populatedProperty);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/properties/:id
// @desc    Update a property listing
// @access  Private (Owner only)
router.put('/:id', protect, upload.array('images', 10), async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Check if user owns the property
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this property' });
    }

    const {
      title,
      description,
      type,
      transactionType,
      price,
      currency,
      address,
      bedrooms,
      bathrooms,
      area,
      areaUnit,
      amenities,
      yearBuilt,
      floors,
      parking,
      isActive
    } = req.body;

    const updateData = {
      title,
      description,
      type,
      transactionType,
      price: parseFloat(price),
      currency: currency || 'INR',
      area: parseFloat(area),
      areaUnit: areaUnit || 'sqft',
      isActive: isActive !== undefined ? isActive : property.isActive
    };

    if (address) updateData.address = JSON.parse(address);
    if (bedrooms !== undefined) updateData.bedrooms = parseInt(bedrooms);
    if (bathrooms !== undefined) updateData.bathrooms = parseInt(bathrooms);
    if (amenities) updateData.amenities = JSON.parse(amenities);
    if (yearBuilt) updateData.yearBuilt = parseInt(yearBuilt);
    if (floors) updateData.floors = parseInt(floors);
    if (parking) updateData.parking = parseInt(parking);

    // Handle new images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/upload/${file.filename}`);
      updateData.images = [...(property.images || []), ...newImages];
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('owner', 'name email phone');

    res.json(updatedProperty);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/properties/:id
// @desc    Delete a property listing
// @access  Private (Owner only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Check if user owns the property
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this property' });
    }

    await Property.findByIdAndDelete(req.params.id);

    // Remove property from user's properties array
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { properties: req.params.id }
    });

    res.json({ message: 'Property removed' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/properties/my/listings
// @desc    Get user's own property listings
// @access  Private
router.get('/my/listings', protect, async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id })
      .sort({ createdAt: -1 });

    res.json(properties);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
