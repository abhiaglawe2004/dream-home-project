const express = require('express');
const { protect } = require('../middleware/auth');
const HardwareShop = require('../models/HardwareShop');

const router = express.Router();

// @route   GET /api/shops
// @desc    Get all hardware shops
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { city, limit = 10, page = 1, minRating } = req.query;

    let query = { isActive: true };

    if (city) {
      query['address.city'] = new RegExp(city, 'i');
    }

    if (minRating) {
      query.rating = { $gte: parseFloat(minRating) };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const shops = await HardwareShop.find(query)
      .sort({ rating: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await HardwareShop.countDocuments(query);

    res.json({
      shops,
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

// @route   GET /api/shops/search
// @desc    Search hardware shops by materials
// @access  Private
router.get('/search', protect, async (req, res) => {
  try {
    const { material, city } = req.query;

    let query = { isActive: true };

    if (city) {
      query['address.city'] = new RegExp(city, 'i');
    }

    if (material) {
      query.materials = {
        $elemMatch: {
          items: {
            $elemMatch: {
              name: new RegExp(material, 'i')
            }
          }
        }
      };
    }

    const shops = await HardwareShop.find(query).sort({ rating: -1 });

    res.json(shops);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/shops/:id
// @desc    Get single hardware shop by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const shop = await HardwareShop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({ message: 'Hardware shop not found' });
    }

    res.json(shop);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Hardware shop not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/shops
// @desc    Create a new hardware shop (Admin only)
// @access  Private (Admin)
router.post('/', protect, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }

    const {
      name,
      owner,
      email,
      phone,
      address,
      materials,
      description,
      businessHours,
      website
    } = req.body;

    const shopData = {
      name,
      owner,
      email: email.toLowerCase(),
      phone,
      address: JSON.parse(address),
      materials: JSON.parse(materials),
      description,
      businessHours: businessHours ? JSON.parse(businessHours) : {}
    };

    if (website) shopData.website = website;

    const shop = new HardwareShop(shopData);
    await shop.save();

    res.status(201).json(shop);
  } catch (error) {
    console.error(error.message);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/shops/:id
// @desc    Update hardware shop (Admin only)
// @access  Private (Admin)
router.put('/:id', protect, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }

    const shop = await HardwareShop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({ message: 'Hardware shop not found' });
    }

    const {
      name,
      owner,
      email,
      phone,
      address,
      materials,
      description,
      businessHours,
      website,
      isActive
    } = req.body;

    const updateData = {
      name,
      owner,
      email: email.toLowerCase(),
      phone,
      description,
      isActive: isActive !== undefined ? isActive : shop.isActive
    };

    if (address) updateData.address = JSON.parse(address);
    if (materials) updateData.materials = JSON.parse(materials);
    if (businessHours) updateData.businessHours = JSON.parse(businessHours);
    if (website) updateData.website = website;

    const updatedShop = await HardwareShop.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updatedShop);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/shops/:id
// @desc    Delete hardware shop (Admin only)
// @access  Private (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }

    const shop = await HardwareShop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({ message: 'Hardware shop not found' });
    }

    await HardwareShop.findByIdAndDelete(req.params.id);

    res.json({ message: 'Hardware shop removed' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/shops/:id/review
// @desc    Add a review to hardware shop
// @access  Private
router.post('/:id/review', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const shopId = req.params.id;

    const shop = await HardwareShop.findById(shopId);

    if (!shop) {
      return res.status(404).json({ message: 'Hardware shop not found' });
    }

    // Check if user already reviewed this shop
    const existingReview = shop.reviews.find(
      review => review.user.toString() === req.user._id.toString()
    );

    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
      existingReview.date = Date.now();
    } else {
      shop.reviews.push({
        user: req.user._id,
        rating: parseInt(rating),
        comment
      });
    }

    // Update average rating
    const totalRating = shop.reviews.reduce((sum, review) => sum + review.rating, 0);
    shop.rating = totalRating / shop.reviews.length;

    await shop.save();

    res.json(shop.reviews[shop.reviews.length - 1]);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
