import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  Button,
  Chip,
  Alert,
  CircularProgress,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { propertyAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    fetchPropertyDetails();
  }, [id]);

  const fetchPropertyDetails = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await propertyAPI.getPropertyById(id);
      setProperty(response);
    } catch (error) {
      setError('Failed to load property details');
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await propertyAPI.deleteProperty(id);
      setDeleteDialogOpen(false);
      navigate('/properties');
    } catch (error) {
      console.error('Error deleting property:', error);
      setError('Failed to delete property');
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  const formatPrice = (price, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency === 'INR' ? 'INR' : 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const isOwner = property && user && property.owner._id === user.id;

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading property details...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error">
          {error}
        </Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/properties')}
          sx={{ mt: 2 }}
        >
          Back to Properties
        </Button>
      </Container>
    );
  }

  if (!property) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h5" textAlign="center">
          Property not found
        </Typography>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/properties')}
          sx={{ mt: 2, display: 'block', mx: 'auto' }}
        >
          Back to Properties
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/properties')}
          variant="outlined"
        >
          Back to Properties
        </Button>

        {isOwner && (
          <Box display="flex" gap={2}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<EditIcon />}
              onClick={() => navigate(`/edit-property/${id}`)}
            >
              Edit Property
            </Button>
            <Button
              variant="contained"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleDeleteClick}
            >
              Delete Property
            </Button>
          </Box>
        )}
      </Box>

      <Grid container spacing={4}>
        {/* Images */}
        <Grid item xs={12} md={8}>
          {property.images && property.images.length > 0 ? (
            <Card>
              <CardMedia
                component="img"
                height="400"
                image={`http://localhost:5000${property.images[0]}`}
                alt={property.title}
                sx={{ objectFit: 'cover' }}
              />
            </Card>
          ) : (
            <Card sx={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography variant="h6" color="text.secondary">
                No images available
              </Typography>
            </Card>
          )}
        </Grid>

        {/* Property Overview */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: 'fit-content' }}>
            <Typography variant="h4" component="h1" gutterBottom>
              {formatPrice(property.price, property.currency)}
            </Typography>

            <Box display="flex" gap={1} mb={2}>
              <Chip
                label={property.transactionType === 'sale' ? 'For Sale' : 'For Rent'}
                color={property.transactionType === 'sale' ? 'primary' : 'secondary'}
              />
              <Chip label={property.type} variant="outlined" />
            </Box>

            <Typography variant="h6" gutterBottom>
              {property.title}
            </Typography>

            <Typography variant="body1" color="text.secondary" gutterBottom>
              {property.address.street}, {property.address.city}, {property.address.state} {property.address.zipCode}
            </Typography>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="bold">Property Details:</Typography>
              <Box sx={{ mt: 1 }}>
                {property.bedrooms && (
                  <Typography variant="body2">• {property.bedrooms} Bedrooms</Typography>
                )}
                {property.bathrooms && (
                  <Typography variant="body2">• {property.bathrooms} Bathrooms</Typography>
                )}
                <Typography variant="body2">• {property.area} {property.areaUnit}</Typography>
                {property.floors && (
                  <Typography variant="body2">• {property.floors} Floors</Typography>
                )}
                {property.parking && (
                  <Typography variant="body2">• {property.parking} Parking Spaces</Typography>
                )}
                {property.yearBuilt && (
                  <Typography variant="body2">• Built in {property.yearBuilt}</Typography>
                )}
              </Box>
            </Box>

            {/* Owner Info */}
            <Divider sx={{ my: 3 }} />
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar sx={{ bgcolor: 'primary.main' }}>
                {property.owner.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="subtitle1">{property.owner.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {property.owner.email}
                </Typography>
                {property.owner.phone && (
                  <Typography variant="body2" color="text.secondary">
                    {property.owner.phone}
                  </Typography>
                )}
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Description and Amenities */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Description
            </Typography>
            <Typography variant="body1" paragraph>
              {property.description}
            </Typography>

            {property.amenities && property.amenities.length > 0 && (
              <>
                <Divider sx={{ my: 3 }} />
                <Typography variant="h5" gutterBottom>
                  Amenities
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {property.amenities.map((amenity, index) => (
                    <Chip key={index} label={amenity} variant="outlined" />
                  ))}
                </Box>
              </>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">
          Delete Property
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete this property? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default PropertyDetails;
