import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tab,
  Tabs,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Divider,
  Chip,
  InputAdornment
} from '@mui/material';
import { estimateAPI } from '../utils/api';
import {
  Calculate,
  LocationOn,
  Home,
  Business,
  Receipt,
  Build,
  Plumbing,
  ElectricalServices,
  FormatPaint
} from '@mui/icons-material';

const Estimator = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form state
  const [projectData, setProjectData] = useState({
    projectName: '',
    projectType: 'residency',
    location: {
      city: '',
      state: ''
    },
    area: '',
    areaUnit: 'sqft',
    floors: 1,
    bedrooms: 1,
    bathrooms: 1
  });

  // Estimation results
  const [estimate, setEstimate] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  const projectTypes = [
    { value: 'residency', label: 'Residential', icon: <Home /> },
    { value: 'commercial', label: 'Commercial', icon: <Business /> },
    { value: 'industrial', label: 'Industrial', icon: <Build /> },
    { value: 'renovation', label: 'Renovation', icon: <FormatPaint /> }
  ];

  const handleProjectDataChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setProjectData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setProjectData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const getIndianLocations = () => {
    return [
      { city: 'Mumbai', state: 'Maharashtra', multiplier: 1.2 },
      { city: 'Delhi', state: 'Delhi', multiplier: 1.15 },
      { city: 'Bangalore', state: 'Karnataka', multiplier: 1.25 },
      { city: 'Chennai', state: 'Tamil Nadu', multiplier: 1.1 },
      { city: 'Pune', state: 'Maharashtra', multiplier: 1.18 },
      { city: 'Hyderabad', state: 'Telangana', multiplier: 1.12 },
      { city: 'Ahmedabad', state: 'Gujarat', multiplier: 1.08 },
      { city: 'Kolkata', state: 'West Bengal', multiplier: 1.05 },
      { city: 'Surat', state: 'Gujarat', multiplier: 1.06 },
      { city: 'Jaipur', state: 'Rajasthan', multiplier: 1.03 }
    ];
  };

  const getMaterialCosts = (projectType, area, areaUnit) => {
    const areaInSqft = areaUnit === 'sqm' ? area * 10.764 : area;

    let baseCosts = {};

    if (projectType === 'residency') {
      baseCosts = {
        cement: { base: 400, unit: 'bags', rate: 350, name: 'Portland Cement (53 Grade)' },
        sand: { base: 15, unit: 'cft', rate: 45, name: 'River Sand' },
        aggregates: { base: 12, unit: 'cft', rate: 50, name: '20mm Aggregates' },
        steel: { base: 25, unit: 'kg', rate: 55, name: 'TMT Steel Bars' },
        bricks: { base: 80, unit: 'nos', rate: 8, name: 'Red Clay Bricks' },
        interiorPaint: { base: 2, unit: 'kg', rate: 180, name: 'Interior Emulsion Paint' },
        exteriorPaint: { base: 1.5, unit: 'kg', rate: 200, name: 'Exterior Emulsion Paint' },
        tiles: { base: 3, unit: 'sqft', rate: 35, name: 'Ceramic Floor Tiles' },
        electrical: { base: 0.3, unit: 'nos', rate: 1500, name: 'ElectricalPoint' },
        plumbing: { base: 0.2, unit: 'nos', rate: 2000, name: 'PlumbingPoint' }
      };
    } else if (projectType === 'commercial') {
      baseCosts = {
        cement: { base: 500, unit: 'bags', rate: 380, name: 'High Grade Cement' },
        sand: { base: 18, unit: 'cft', rate: 50, name: 'Construction Sand' },
        aggregates: { base: 15, unit: 'cft', rate: 55, name: 'Construction Aggregates' },
        steel: { base: 35, unit: 'kg', rate: 60, name: 'Reinforcement Steel' },
        beams: { base: 120, unit: 'cft', rate: 180, name: 'RCC Beams' },
        glass: { base: 15, unit: 'sqft', rate: 120, name: 'Toughened Glass' },
        flooring: { base: 6, unit: 'sqft', rate: 85, name: 'Granite Flooring' },
        hvac: { base: 0.8, unit: 'sqft', rate: 250, name: 'HVAC System' }
      };
    }

    const scaledCosts = {};
    Object.keys(baseCosts).forEach(material => {
      const base = baseCosts[material];
      scaledCosts[material] = {
        ...base,
        quantity: Math.ceil(base.base * areaInSqft / 1000), // Scale based on area
        total: Math.ceil(base.base * areaInSqft / 1000) * base.rate
      };
    });

    return scaledCosts;
  };

  const getLaborCosts = (projectType, area, areaUnit) => {
    const areaInSqft = areaUnit === 'sqm' ? area * 10.764 : area;

    const laborRates = {
      residency: {
        mason: { rate: 350, unit: 'day' },
        carpenter: { rate: 400, unit: 'day' },
        electrician: { rate: 450, unit: 'day' },
        plumber: { rate: 450, unit: 'day' },
        painter: { rate: 350, unit: 'day' }
      },
      commercial: {
        mason: { rate: 400, unit: 'day' },
        carpenter: { rate: 450, unit: 'day' },
        electrician: { rate: 500, unit: 'day' },
        hvac_t: { rate: 550, unit: 'day' }
      }
    };

    const rates = laborRates[projectType] || laborRates.residency;

    if (projectType === 'residency') {
      return [
        {
          type: 'Mason Work',
          quantity: Math.ceil(areaInSqft * 0.8 / 100), // 0.8 person-days per 100 sqft
          unit: 'days',
          rate: rates.mason.rate,
          total: Math.ceil(areaInSqft * 0.8 / 100) * rates.mason.rate
        },
        {
          type: 'Carpenter Work',
          quantity: Math.ceil(areaInSqft * 0.4 / 100),
          unit: 'days',
          rate: rates.carpenter.rate,
          total: Math.ceil(areaInSqft * 0.4 / 100) * rates.carpenter.rate
        },
        {
          type: 'Electrical Work',
          quantity: Math.ceil(areaInSqft * 0.15 / 100),
          unit: 'days',
          rate: rates.electrician.rate,
          total: Math.ceil(areaInSqft * 0.15 / 100) * rates.electrician.rate
        },
        {
          type: 'Plumbing Work',
          quantity: Math.ceil(areaInSqft * 0.12 / 100),
          unit: 'days',
          rate: rates.plumber.rate,
          total: Math.ceil(areaInSqft * 0.12 / 100) * rates.plumber.rate
        },
        {
          type: 'Painting',
          quantity: Math.ceil(areaInSqft * 0.3 / 100),
          unit: 'days',
          rate: rates.painter.rate,
          total: Math.ceil(areaInSqft * 0.3 / 100) * rates.painter.rate
        }
      ];
    }

    return [
      {
        type: 'Construction Work',
        quantity: Math.ceil(areaInSqft * 1.2 / 100),
        unit: 'days',
        rate: rates.mason.rate,
        total: Math.ceil(areaInSqft * 1.2 / 100) * rates.mason.rate
      }
    ];
  };

  const separateInteriorExteriorCosts = (materials, projectType) => {
    if (projectType !== 'residency') {
      return {
        interior: { materials: materials, labor: [], total: Object.values(materials).reduce((sum, item) => sum + item.total, 0) },
        exterior: { materials: {}, labor: [], total: 0 }
      };
    }

    const interiorMaterials = {};
    const exteriorMaterials = {};

    Object.keys(materials).forEach(key => {
      const material = materials[key];

      if (key.includes('interior') || key === 'tiles' || key === 'electrical' || key === 'plumbing') {
        interiorMaterials[key] = material;
      } else if (key.includes('exterior') || key.includes('bricks') || key === 'cement' || key === 'steel') {
        exteriorMaterials[key] = material;
      } else {
        // Structural materials go to exterior by default
        exteriorMaterials[key] = material;
      }
    });

    return {
      interior: {
        materials: interiorMaterials,
        labor: ['painter', 'electrician', 'plumber'],
        total: Object.values(interiorMaterials).reduce((sum, item) => sum + item.total, 0)
      },
      exterior: {
        materials: exteriorMaterials,
        labor: ['mason', 'carpenter'],
        total: Object.values(exteriorMaterials).reduce((sum, item) => sum + item.total, 0)
      }
    };
  };

  const generateEstimate = async () => {
    if (!projectData.projectName || !projectData.area || !projectData.location.city) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Generate AI-powered estimate
      const response = await estimateAPI.generateEstimate({
        ...projectData,
        area: parseFloat(projectData.area)
      });

      const locationMultiplier = getIndianLocations().find(
        loc => loc.city === projectData.location.city
      )?.multiplier || 1;

      // Apply location multiplier
      const adjustedEstimate = {
        ...response,
        materials: response.materials.map(material => ({
          ...material,
          rate: Math.round(material.rate * locationMultiplier),
          total: Math.round(material.quantity * material.rate * locationMultiplier)
        })),
        laborCosts: response.laborCosts.map(labor => ({
          ...labor,
          rate: Math.round(labor.rate * locationMultiplier),
          total: Math.round(labor.quantity * labor.rate * locationMultiplier)
        }))
      };

      // Recalculate totals
      const materialTotal = adjustedEstimate.materials.reduce((sum, m) => sum + m.total, 0);
      const laborTotal = adjustedEstimate.laborCosts.reduce((sum, l) => sum + l.total, 0);
      const subtotal = materialTotal + laborTotal;
      const contingencyCost = (subtotal * adjustedEstimate.contingencies) / 100;
      const grandTotal = subtotal + contingencyCost;

      adjustedEstimate.totalMaterialCost = materialTotal;
      adjustedEstimate.totalLaborCost = laborTotal;
      adjustedEstimate.totalCost = subtotal;
      adjustedEstimate.contingencyCost = contingencyCost;
      adjustedEstimate.grandTotal = grandTotal;

      // Separate interior/exterior costs
      const separatedCosts = separateInteriorExteriorCosts(adjustedEstimate.materials, projectData.projectType);
      adjustedEstimate.separated = separatedCosts;

      setEstimate(adjustedEstimate);
      setSuccess('AI Estimation completed! Review and adjust as needed.');
    } catch (error) {
      setError('Failed to generate estimate. Please check your inputs.');
      console.error('Estimation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const renderForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Project Name"
          value={projectData.projectName}
          onChange={(e) => handleProjectDataChange('projectName', e.target.value)}
          required
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControl fullWidth required>
          <InputLabel>Project Type</InputLabel>
          <Select
            value={projectData.projectType}
            label="Project Type"
            onChange={(e) => handleProjectDataChange('projectType', e.target.value)}
          >
            {projectTypes.map(type => (
              <MenuItem key={type.value} value={type.value}>
                <Box display="flex" alignItems="center" gap={1}>
                  {type.icon}
                  {type.label}
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="City"
          value={projectData.location.city}
          onChange={(e) => handleProjectDataChange('location.city', e.target.value)}
          required
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LocationOn />
              </InputAdornment>
            ),
          }}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="State"
          value={projectData.location.state}
          onChange={(e) => handleProjectDataChange('location.state', e.target.value)}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => {
            const location = getIndianLocations().find(loc => loc.city === projectData.location.city);
            if (location) {
              handleProjectDataChange('location.state', location.state);
            }
          }}
        >
          Auto-fill State
        </Button>
      </Grid>

      <Grid item xs={12} md={3}>
        <TextField
          fullWidth
          label="Area"
          type="number"
          value={projectData.area}
          onChange={(e) => handleProjectDataChange('area', e.target.value)}
          required
          InputProps={{
            endAdornment: <InputAdornment position="end">{projectData.areaUnit}</InputAdornment>,
          }}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <FormControl fullWidth>
          <InputLabel>Area Unit</InputLabel>
          <Select
            value={projectData.areaUnit}
            label="Area Unit"
            onChange={(e) => handleProjectDataChange('areaUnit', e.target.value)}
          >
            <MenuItem value="sqft">Square Feet</MenuItem>
            <MenuItem value="sqm">Square Meters</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} md={2}>
        <TextField
          fullWidth
          label="Floors"
          type="number"
          value={projectData.floors}
          onChange={(e) => handleProjectDataChange('floors', e.target.value)}
          inputProps={{ min: 1 }}
        />
      </Grid>

      <Grid item xs={12} md={2}>
        <TextField
          fullWidth
          label="Bedrooms"
          type="number"
          value={projectData.bedrooms}
          onChange={(e) => handleProjectDataChange('bedrooms', e.target.value)}
          inputProps={{ min: 1 }}
        />
      </Grid>

      <Grid item xs={12} md={2}>
        <TextField
          fullWidth
          label="Bathrooms"
          type="number"
          value={projectData.bathrooms}
          onChange={(e) => handleProjectDataChange('bathrooms', e.target.value)}
          inputProps={{ min: 1 }}
        />
      </Grid>

      <Grid item xs={12}>
        <Divider sx={{ my: 2 }} />
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">AI-Powered Estimation</Typography>
          <Chip label="🎯 Smart Calculation" color="primary" />
        </Box>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Our AI analyzes your location, project type, and specifications to provide accurate cost estimates.
          Location-based pricing and material recommendations included.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={generateEstimate}
          disabled={loading}
          startIcon={<Calculate />}
          fullWidth
        >
          {loading ? <CircularProgress size={24} /> : 'Generate AI Estimate'}
        </Button>
      </Grid>
    </Grid>
  );

  const renderResults = () => (
    <Box>
      <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)} sx={{ mb: 3 }}>
        <Tab label="Complete Estimate" />
        <Tab label="Interior vs Exterior" />
        <Tab label="Material Details" />
        <Tab label="Labor Breakdown" />
      </Tabs>

      {activeTab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Project Summary
                </Typography>
                <Typography variant="body2">
                  <strong>Project:</strong> {estimate.projectName}<br />
                  <strong>Type:</strong> {projectTypes.find(t => t.value === estimate.projectType)?.label}<br />
                  <strong>Area:</strong> {estimate.area} {estimate.areaUnit}<br />
                  <strong>Location:</strong> {estimate.location.city}, {estimate.location.state}<br />
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Total Cost Breakdown
                </Typography>
                <Typography variant="body2">
                  <strong>Materials:</strong> {formatCurrency(estimate.totalMaterialCost)}<br />
                  <strong>Labor:</strong> {formatCurrency(estimate.totalLaborCost)}<br />
                  <strong>Subtotal:</strong> {formatCurrency(estimate.totalCost)}<br />
                  <strong>Contingency:</strong> {formatCurrency(estimate.contingencyCost)}<br />
                  <strong><Receipt sx={{ mr: 0.5 }} /></strong> {formatCurrency(estimate.grandTotal)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 1 && estimate.separated && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <Home sx={{ mr: 1 }} /> Interior Work
                </Typography>
                <Typography variant="h4" color="primary" fontWeight="bold">
                  {formatCurrency(estimate.separated.interior.total)}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  Includes paints, tiles, electrical, and plumbing work
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <Build sx={{ mr: 1 }} /> Exterior Work
                </Typography>
                <Typography variant="h4" color="secondary" fontWeight="bold">
                  {formatCurrency(estimate.separated.exterior.total)}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  Includes structure, foundation, and external finishes
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 2 && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Material Breakdown
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Material</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                    <TableCell align="right">Unit</TableCell>
                    <TableCell align="right">Rate</TableCell>
                    <TableCell align="right">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {estimate.materials.map((material, index) => (
                    <TableRow key={index}>
                      <TableCell>{material.name}</TableCell>
                      <TableCell align="right">{material.quantity.toLocaleString()}</TableCell>
                      <TableCell align="right">{material.unit}</TableCell>
                      <TableCell align="right">{formatCurrency(material.rate)}</TableCell>
                      <TableCell align="right">{formatCurrency(material.total)}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell colSpan={4}><strong>Total Materials</strong></TableCell>
                    <TableCell align="right"><strong>{formatCurrency(estimate.totalMaterialCost)}</strong></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {activeTab === 3 && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Labor Cost Breakdown
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Work Type</TableCell>
                    <TableCell align="right">Days Required</TableCell>
                    <TableCell align="right">Rate/Day</TableCell>
                    <TableCell align="right">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {estimate.laborCosts.map((labor, index) => (
                    <TableRow key={index}>
                      <TableCell>{labor.type}</TableCell>
                      <TableCell align="right">{labor.quantity}</TableCell>
                      <TableCell align="right">{formatCurrency(labor.rate)}</TableCell>
                      <TableCell align="right">{formatCurrency(labor.total)}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell colSpan={3}><strong>Total Labor</strong></TableCell>
                    <TableCell align="right"><strong>{formatCurrency(estimate.totalLaborCost)}</strong></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Box>
  );

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            AI Material Cost Estimator
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Get precise construction estimates with location-based pricing and AI-powered calculations
          </Typography>
        </Box>
        <Box>
          <Calculate sx={{ fontSize: 48, color: 'primary.main' }} />
          <Chip label="AI-Powered" color="primary" sx={{ ml: 1 }} />
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Card sx={{ p: 3 }}>
        {!estimate ? renderForm() : renderResults()}
      </Card>

      {estimate && (
        <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="outlined"
            onClick={() => setEstimate(null)}
            startIcon={<Calculate />}
          >
            New Estimate
          </Button>
          <Button
            variant="contained"
            startIcon={<Receipt />}
          >
            Save Estimate
          </Button>
          <Button
            variant="outlined"
            startIcon={<FormatPaint />}
          >
            Download PDF
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Estimator;
