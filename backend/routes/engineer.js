const express = require('express');
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/auth');
const CivilEngineer = require('../models/CivilEngineer');

const router = express.Router();

// Configure multer for profile image uploads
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

// @route   GET /api/engineers
// @desc    Get all civil engineers
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { specialization, city, limit = 10, page = 1, minRating } = req.query;

    let query = { isActive: true };

    if (specialization) {
      query.specialization = { $in: specialization.split(',') };
    }

    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }

    if (minRating) {
      query.rating = { $gte: parseFloat(minRating) };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const engineers = await CivilEngineer.find(query)
      .sort({ rating: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await CivilEngineer.countDocuments(query);

    res.json({
      engineers,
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

// @route   GET /api/engineers/:id
// @desc    Get single civil engineer by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const engineer = await CivilEngineer.findById(req.params.id);

    if (!engineer) {
      return res.status(404).json({ message: 'Civil engineer not found' });
    }

    res.json(engineer);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Civil engineer not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/engineers
// @desc    Create a new civil engineer (Admin only)
// @access  Private (Admin)
router.post('/', protect, upload.single('profileImage'), async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }

    const {
      name,
      email,
      phone,
      experience,
      specialization,
      qualifications,
      projects,
      certifications,
      location,
      bio,
      hourlyRate,
      availability
    } = req.body;

    const engineerData = {
      name,
      email: email.toLowerCase(),
      phone,
      experience: parseInt(experience),
      specialization: JSON.parse(specialization),
      location: JSON.parse(location),
      bio,
      availability,
      qualifications: qualifications ? JSON.parse(qualifications) : [],
      projects: projects ? JSON.parse(projects) : [],
      certifications: certifications ? JSON.parse(certifications) : []
    };

    if (hourlyRate) engineerData.hourlyRate = parseFloat(hourlyRate);

    // Handle profile image
    if (req.file) {
      engineerData.profileImage = `/upload/${req.file.filename}`;
    }

    const engineer = new CivilEngineer(engineerData);
    await engineer.save();

    res.status(201).json(engineer);
  } catch (error) {
    console.error(error.message);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/engineers/:id
// @desc    Update civil engineer (Admin only)
// @access  Private (Admin)
router.put('/:id', protect, upload.single('profileImage'), async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }

    const engineer = await CivilEngineer.findById(req.params.id);

    if (!engineer) {
      return res.status(404).json({ message: 'Civil engineer not found' });
    }

    const {
      name,
      email,
      phone,
      experience,
      specialization,
      qualifications,
      projects,
      certifications,
      location,
      bio,
      hourlyRate,
      availability,
      isActive
    } = req.body;

    const updateData = {
      name,
      email: email.toLowerCase(),
      phone,
      bio,
      availability,
      isActive: isActive !== undefined ? isActive : engineer.isActive
    };

    if (experience) updateData.experience = parseInt(experience);
    if (specialization) updateData.specialization = JSON.parse(specialization);
    if (qualifications) updateData.qualifications = JSON.parse(qualifications);
    if (projects) updateData.projects = JSON.parse(projects);
    if (certifications) updateData.certifications = JSON.parse(certifications);
    if (location) updateData.location = JSON.parse(location);
    if (hourlyRate) updateData.hourlyRate = parseFloat(hourlyRate);

    // Handle profile image
    if (req.file) {
      updateData.profileImage = `/upload/${req.file.filename}`;
    }

    const updatedEngineer = await CivilEngineer.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updatedEngineer);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/engineers/:id
// @desc    Delete civil engineer (Admin only)
// @access  Private (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }

    const engineer = await CivilEngineer.findById(req.params.id);

    if (!engineer) {
      return res.status(404).json({ message: 'Civil engineer not found' });
    }

    await CivilEngineer.findByIdAndDelete(req.params.id);

    res.json({ message: 'Civil engineer removed' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/engineers/:id/review
// @desc    Add a review to civil engineer
// @access  Private
router.post('/:id/review', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const engineerId = req.params.id;

    const engineer = await CivilEngineer.findById(engineerId);

    if (!engineer) {
      return res.status(404).json({ message: 'Civil engineer not found' });
    }

    // Check if user already reviewed this engineer
    const existingReview = engineer.reviews.find(
      review => review.user.toString() === req.user._id.toString()
    );

    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
      existingReview.date = Date.now();
    } else {
      engineer.reviews.push({
        user: req.user._id,
        rating: parseInt(rating),
        comment
      });
    }

    // Update average rating
    const totalRating = engineer.reviews.reduce((sum, review) => sum + review.rating, 0);
    engineer.rating = totalRating / engineer.reviews.length;

    await engineer.save();

    res.json(engineer.reviews[engineer.reviews.length - 1]);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
