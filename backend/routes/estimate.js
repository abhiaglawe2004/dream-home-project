const express = require('express');
const { body, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');
const MaterialEstimate = require('../models/MaterialEstimate');
const HardwareShop = require('../models/HardwareShop');

const router = express.Router();

// @route   GET /api/estimates
// @desc    Get user's material estimates
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const estimates = await MaterialEstimate.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(estimates);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/estimates/:id
// @desc    Get single material estimate
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const estimate = await MaterialEstimate.findById(req.params.id);

    if (!estimate) {
      return res.status(404).json({ message: 'Estimate not found' });
    }

    // Check if user owns this estimate
    if (estimate.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this estimate' });
    }

    res.json(estimate);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Estimate not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/estimates
// @desc    Create a new material estimate
// @access  Private
router.post('/', [
  body('projectName', 'Project name is required').not().isEmpty(),
  body('projectType', 'Project type is required').isIn(['residency', 'commercial', 'industrial', 'renovation']),
  body('area', 'Area is required').isNumeric(),
  body('floors', 'Floors are required').isNumeric(),
  body('materials', 'Materials are required').isArray(),
  body('laborCosts', 'Labor costs are required').isArray()
], protect, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const {
      projectName,
      projectType,
      location,
      area,
      areaUnit,
      floors,
      bedrooms,
      bathrooms,
      materials,
      laborCosts,
      contingencies
    } = req.body;

    const estimateData = {
      user: req.user._id,
      projectName,
      projectType,
      area: parseFloat(area),
      areaUnit: areaUnit || 'sqft',
      floors: parseInt(floors),
      materials: materials.map(material => ({
        category: material.category,
        name: material.name,
        quantity: parseFloat(material.quantity),
        unit: material.unit,
        rate: parseFloat(material.rate),
        source: material.source || ''
      })),
      laborCosts: laborCosts.map(labor => ({
        type: labor.type,
        quantity: parseFloat(labor.quantity),
        unit: labor.unit || 'day',
        rate: parseFloat(labor.rate)
      })),
      contingencies: contingencies ? parseFloat(contingencies) : 5
    };

    if (location) estimateData.location = location;
    if (bedrooms) estimateData.bedrooms = parseInt(bedrooms);
    if (bathrooms) estimateData.bathrooms = parseInt(bathrooms);

    const estimate = new MaterialEstimate(estimateData);
    await estimate.save();

    res.status(201).json(estimate);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/estimates/:id
// @desc    Update a material estimate
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const estimate = await MaterialEstimate.findById(req.params.id);

    if (!estimate) {
      return res.status(404).json({ message: 'Estimate not found' });
    }

    // Check if user owns this estimate
    if (estimate.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this estimate' });
    }

    const {
      projectName,
      projectType,
      location,
      area,
      areaUnit,
      floors,
      bedrooms,
      bathrooms,
      materials,
      laborCosts,
      contingencies
    } = req.body;

    const updateData = {};

    if (projectName) updateData.projectName = projectName;
    if (projectType) updateData.projectType = projectType;
    if (location) updateData.location = location;
    if (area) updateData.area = parseFloat(area);
    if (areaUnit) updateData.areaUnit = areaUnit;
    if (floors) updateData.floors = parseInt(floors);
    if (bedrooms !== undefined) updateData.bedrooms = parseInt(bedrooms);
    if (bathrooms !== undefined) updateData.bathrooms = parseInt(bathrooms);
    if (materials) updateData.materials = materials;
    if (laborCosts) updateData.laborCosts = laborCosts;
    if (contingencies !== undefined) updateData.contingencies = parseFloat(contingencies);

    const updatedEstimate = await MaterialEstimate.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updatedEstimate);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/estimates/:id
// @desc    Delete a material estimate
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const estimate = await MaterialEstimate.findById(req.params.id);

    if (!estimate) {
      return res.status(404).json({ message: 'Estimate not found' });
    }

    // Check if user owns this estimate
    if (estimate.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this estimate' });
    }

    await MaterialEstimate.findByIdAndDelete(req.params.id);

    res.json({ message: 'Estimate removed' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/estimates/:id/download
// @desc    Generate and download estimate PDF
// @access  Private
router.get('/:id/download', protect, async (req, res) => {
  try {
    const estimate = await MaterialEstimate.findById(req.params.id);

    if (!estimate) {
      return res.status(404).json({ message: 'Estimate not found' });
    }

    // Check if user owns this estimate
    if (estimate.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to download this estimate' });
    }

    // Generate simple text-based estimate document
    let content = `MATERIAL ESTIMATE\n`;
    content += `================\n\n`;
    content += `Project: ${estimate.projectName}\n`;
    content += `Type: ${estimate.projectType}\n`;
    content += `Area: ${estimate.area} ${estimate.areaUnit}\n`;
    content += `Floors: ${estimate.floors}\n`;
    if (estimate.bedrooms) content += `Bedrooms: ${estimate.bedrooms}\n`;
    if (estimate.bathrooms) content += `Bathrooms: ${estimate.bathrooms}\n`;
    if (estimate.location) {
      content += `Location: ${estimate.location.city}, ${estimate.location.state}\n`;
    }
    content += `\nMATERIALS\n======\n`;

    estimate.materials.forEach(material => {
      content += `${material.name} (${material.category}): ${material.quantity} ${material.unit} x ₹${material.rate} = ₹${material.total}\n`;
    });

    content += `\nTotal Material Cost: ₹${estimate.totalMaterialCost}\n\n`;

    content += `LABOR COSTS\n=======\n`;
    estimate.laborCosts.forEach(labor => {
      content += `${labor.type}: ${labor.quantity} ${labor.unit} x ₹${labor.rate} = ₹${labor.total}\n`;
    });

    content += `\nTotal Labor Cost: ₹${estimate.totalLaborCost}\n`;
    content += `Subtotal: ₹${estimate.totalCost}\n`;
    content += `Contingencies (${estimate.contingencies}%): ₹${estimate.contingencyCost}\n`;
    content += `GRAND TOTAL: ₹${estimate.grandTotal}\n\n`;

    content += `Generated on: ${new Date().toLocaleDateString()}\n`;

    const filename = `estimate-${estimate.projectName.replace(/\s+/g, '-')}-${Date.now()}.txt`;

    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    res.send(content);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/estimates/quick-estimate
// @desc    Generate quick estimate based on inputs
// @access  Private
router.post('/quick-estimate', protect, async (req, res) => {
  try {
    const { projectType, area, areaUnit, floors, bedrooms, bathrooms, location } = req.body;

    let materials = [];
    let laborCosts = [];

    // Basic estimation logic (simplified)
    if (projectType === 'residency') {
      // Cement
      materials.push({
        category: 'Cement',
        name: 'Portland Cement (53 Grade)',
        quantity: Math.ceil(area * floors * 0.4),
        unit: 'bags',
        rate: 350,
        source: ''
      });

      // Sand
      materials.push({
        category: 'Sand',
        name: 'River Sand',
        quantity: Math.ceil(area * floors * 1.5),
        unit: 'cft',
        rate: 45,
        source: ''
      });

      // Aggregates
      materials.push({
        category: 'Aggregates',
        name: '20mm Aggregates',
        quantity: Math.ceil(area * floors * 1.2),
        unit: 'cft',
        rate: 50,
        source: ''
      });

      // Steel
      materials.push({
        category: 'Steel',
        name: 'TMT Steel Bars',
        quantity: Math.ceil(area * floors * 2.5),
        unit: 'kg',
        rate: 55,
        source: ''
      });

      // Bricks
      materials.push({
        category: 'Bricks',
        name: 'Red Clay Bricks',
        quantity: Math.ceil(area * floors * 8),
        unit: 'nos',
        rate: 8,
        source: ''
      });

      // Labor
      laborCosts.push({
        type: 'construction',
        quantity: Math.ceil(area * floors * 0.8),
        unit: 'day',
        rate: 400
      });

      if (bedrooms && bathrooms) {
        laborCosts.push({
          type: 'electrician',
          quantity: Math.ceil(area * 0.2),
          unit: 'day',
          rate: 500
        });
        laborCosts.push({
          type: 'plumbing',
          quantity: Math.ceil(area * 0.15),
          unit: 'day',
          rate: 450
        });
      }
    }

    // If location provided, find nearby shops for sourcing
    if (location && location.city) {
      const nearbyShops = await HardwareShop.find({
        'address.city': new RegExp(location.city, 'i'),
        isActive: true
      }).limit(3);

      // Assign sources to materials
      if (nearbyShops.length > 0) {
        materials.forEach((material, index) => {
          if (nearbyShops[index % nearbyShops.length]) {
            material.source = nearbyShops[index % nearbyShops.length].name;
          }
        });
      }
    }

    // Calculate totals
    let materialTotal = 0;
    materials = materials.map(material => {
      material.total = material.quantity * material.rate;
      materialTotal += material.total;
      return material;
    });

    let laborTotal = 0;
    laborCosts = laborCosts.map(labor => {
      labor.total = labor.quantity * labor.rate;
      laborTotal += labor.total;
      return labor;
    });

    const total = materialTotal + laborTotal;
    const contingencyCost = (total * 0.05); // 5%
    const grandTotal = total + contingencyCost;

    res.json({
      projectType,
      area,
      areaUnit,
      floors,
      bedrooms,
      bathrooms,
      location,
      materials,
      laborCosts,
      totalMaterialCost: materialTotal,
      totalLaborCost: laborTotal,
      totalCost: total,
      contingencies: 5,
      contingencyCost,
      grandTotal,
      currency: 'INR',
      isSaved: false
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
