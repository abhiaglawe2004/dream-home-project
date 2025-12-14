import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  Chip,
  Paper,
  Divider
} from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { propertyAPI } from '../utils/api';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const AddProperty = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEditing);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form data
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    transactionType: '',
    price: '',
    currency: 'INR',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    },
    bedrooms: '',
    bathrooms: '',
    area: '',
    areaUnit: 'sqft',
    amenities: [],
    yearBuilt: '',
    floors: '',
    parking: ''
  });

  const [images, setImages] = useState([]);

  useEffect(() => {
    if (isEditing) {
      fetchPropertyForEditing();
    }
  }, [id]);

  const fetchPropertyForEditing = async () => {
    try {
      setFetchLoading(true);
      const response = await propertyAPI.getPropertyById(id);
      const property = response;

      // Populate form data
      setFormData({
        title: property.title || '',
        description: property.description || '',
        type: property.type || '',
        transactionType: property.transactionType || '',
        price: property.price || '',
        currency: property.currency || 'INR',
        address: {
          street: property.address?.street || '',
          city: property.address?.city || '',
          state: property.address?.state || '',
          zipCode: property.address?.zipCode || ''
        },
        bedrooms: property.bedrooms || '',
        bathrooms: property.bathrooms || '',
        area: property.area || '',
        areaUnit: property.areaUnit || 'sqft',
        amenities: property.amenities || [],
        yearBuilt: property.yearBuilt || '',
        floors: property.floors || '',
        parking: property.parking || ''
      });

      // Handle existing images - convert URLs to file objects if needed
      // For now, we'll just keep them as URLs and handle differently
    } catch (error) {
      console.error('Error fetching property for editing:', error);
      setError('Failed to load property data');
    } finally {
      setFetchLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      // Handle nested address fields
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleAmenityAdd = (amenity) => {
    if (amenity.trim() && !formData.amenities.includes(amenity.trim())) {
      setFormData(prev => ({
        ...prev,
        amenities: [...prev.amenities, amenity.trim()]
      }));
    }
  };

  const handleAmenityRemove = (index) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== index)
    }));
  };

  const onDrop = (acceptedFiles) => {
    setImages(prev => [...prev, ...acceptedFiles]);
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: 'image/*',
    multiple: true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let propertyData = { ...formData };

      // Convert empty strings to null for optional fields
      Object.keys(propertyData).forEach(key => {
        if (propertyData[key] === '') {
          if (key === 'address') {
            // Keep address object but clean its fields
            Object.keys(propertyData.address).forEach(addrKey => {
              if (propertyData.address[addrKey] === '') {
                propertyData.address[addrKey] = null;
              }
            });
          } else {
            propertyData[key] = null;
          }
        }
      });

      if (isEditing) {
        await propertyAPI.updateProperty(id, propertyData, images);
        setSuccess('Property updated successfully!');
      } else {
        await propertyAPI.createProperty(propertyData, images);
        setSuccess('Property created successfully!');
        // Reset form on successful creation
        setFormData({
          title: '',
          description: '',
          type: '',
          transactionType: '',
          price: '',
          currency: 'INR',
          address: {
            street: '',
            city: '',
            state: '',
            zipCode: ''
          },
          bedrooms: '',
          bathrooms: '',
          area: '',
          areaUnit: 'sqft',
          amenities: [],
          yearBuilt: '',
          floors: '',
          parking: ''
        });
        setImages([]);
      }

      // Redirect after a short delay
      setTimeout(() => {
        navigate('/properties');
      }, 1500);

    } catch (error) {
      console.error('Error submitting property:', error);
      setError(error.response?.data?.message || 'Failed to save property');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading property data...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" alignItems="center" mb={4}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/properties')}
          sx={{ mr: 2 }}
        >
          Back
        </Button>
        <Typography variant="h4" component="h1">
          {isEditing ? 'Edit Property' : 'Add New Property'}
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Basic Information */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Basic Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    required
                    label="Property Title"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Property Type</InputLabel>
                    <Select
                      value={formData.type}
                      label="Property Type"
                      onChange={(e) => handleInputChange('type', e.target.value)}
                    >
                      <MenuItem value="apartment">Apartment</MenuItem>
                      <MenuItem value="house">House</MenuItem>
                      <MenuItem value="plot">Plot</MenuItem>
                      <MenuItem value="commercial">Commercial</MenuItem>
                      <MenuItem value="villa">Villa</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Transaction Type</InputLabel>
                    <Select
                      value={formData.transactionType}
                      label="Transaction Type"
                      onChange={(e) => handleInputChange('transactionType', e.target.value)}
                    >
                      <MenuItem value="sale">For Sale</MenuItem>
                      <MenuItem value="rent">For Rent</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Price"
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Currency</InputLabel>
                    <Select
                      value={formData.currency}
                      label="Currency"
                      onChange={(e) => handleInputChange('currency', e.target.value)}
                    >
                      <MenuItem value="INR">INR</MenuItem>
                      <MenuItem value="USD">USD</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    multiline
                    rows={4}
                    label="Description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Address */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Address
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    label="Street Address"
                    value={formData.address.street}
                    onChange={(e) => handleInputChange('address.street', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    required
                    label="City"
                    value={formData.address.city}
                    onChange={(e) => handleInputChange('address.city', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    required
                    label="State"
                    value={formData.address.state}
                    onChange={(e) => handleInputChange('address.state', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    required
                    label="ZIP Code"
                    value={formData.address.zipCode}
                    onChange={(e) => handleInputChange('address.zipCode', e.target.value)}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Property Details */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Property Details
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Bedrooms"
                    value={formData.bedrooms}
                    onChange={(e) => handleInputChange('bedrooms', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Bathrooms"
                    value={formData.bathrooms}
                    onChange={(e) => handleInputChange('bathrooms', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Area"
                    value={formData.area}
                    onChange={(e) => handleInputChange('area', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Area Unit</InputLabel>
                    <Select
                      value={formData.areaUnit}
                      label="Area Unit"
                      onChange={(e) => handleInputChange('areaUnit', e.target.value)}
                    >
                      <MenuItem value="sqft">Sq Ft</MenuItem>
                      <MenuItem value="sqm">Sq M</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Year Built"
                    value={formData.yearBuilt}
                    onChange={(e) => handleInputChange('yearBuilt', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Floors"
                    value={formData.floors}
                    onChange={(e) => handleInputChange('floors', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Parking Spaces"
                    value={formData.parking}
                    onChange={(e) => handleInputChange('parking', e.target.value)}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Amenities */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Amenities
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                {formData.amenities.map((amenity, index) => (
                  <Chip
                    key={index}
                    label={amenity}
                    onDelete={() => handleAmenityRemove(index)}
                  />
                ))}
              </Box>
              <TextField
                fullWidth
                label="Add Amenity"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAmenityAdd(e.target.value);
                    e.target.value = '';
                  }
                }}
                placeholder="Type amenity and press Enter"
              />
            </Paper>
          </Grid>

          {/* Images */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Property Images
              </Typography>
              <Box
                {...getRootProps()}
                sx={{
                  border: '2px dashed #ccc',
                  borderRadius: 2,
                  p: 3,
                  textAlign: 'center',
                  cursor: 'pointer',
                  mb: 3,
                  '&:hover': {
                    borderColor: 'primary.main'
                  }
                }}
              >
                <input {...getInputProps()} />
                <Typography>
                  Drag 'n' drop some images here, or click to select images
                </Typography>
              </Box>

              {/* Image Preview */}
              {images.length > 0 && (
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Selected Images:
                  </Typography>
                  <Grid container spacing={2}>
                    {images.map((file, index) => (
                      <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card sx={{ position: 'relative' }}>
                          <CardContent sx={{ p: 1 }}>
                            <Box sx={{ position: 'relative' }}>
                              <img
                                src={URL.createObjectURL(file)}
                                alt={`Preview ${index + 1}`}
                                style={{
                                  width: '100%',
                                  height: '150px',
                                  objectFit: 'cover',
                                  borderRadius: 4
                                }}
                              />
                              <Button
                                size="small"
                                color="error"
                                onClick={() => removeImage(index)}
                                sx={{
                                  position: 'absolute',
                                  top: 5,
                                  right: 5,
                                  minWidth: 'auto',
                                  padding: '4px'
                                }}
                              >
                                ×
                              </Button>
                            </Box>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                              {file.name}
                            </Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
            </Paper>
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12}>
            <Box display="flex" justifyContent="center" gap={2}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ minWidth: 200 }}
              >
                {loading ? <CircularProgress size={24} /> : (isEditing ? 'Update Property' : 'Create Property')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
};

export default AddProperty;
