import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  Alert,
  CircularProgress,
  Paper,
  Avatar,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { propertyAPI } from '../utils/api';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Profile form data
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    }
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: {
          street: user.address?.street || '',
          city: user.address?.city || '',
          state: user.address?.state || '',
          zipCode: user.address?.zipCode || ''
        }
      });
    }
    fetchUserProperties();
  }, [user]);

  const fetchUserProperties = async () => {
    try {
      setLoading(true);
      const response = await propertyAPI.getMyListings();
      setProperties(response);
    } catch (error) {
      console.error('Error fetching user properties:', error);
      setError('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileInputChange = (field, value) => {
    if (field.includes('.')) {
      // Handle nested address fields
      const [parent, child] = field.split('.');
      setProfileData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setProfileData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setError('');
    setSuccess('');

    try {
      const result = await updateProfile(profileData);
      if (result.success) {
        setSuccess('Profile updated successfully!');
        setEditMode(false);
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteClick = (property) => {
    setPropertyToDelete(property);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!propertyToDelete) return;

    try {
      await propertyAPI.deleteProperty(propertyToDelete._id);
      setDeleteDialogOpen(false);
      setPropertyToDelete(null);
      // Refresh the properties list
      fetchUserProperties();
      setSuccess('Property deleted successfully!');
    } catch (error) {
      console.error('Error deleting property:', error);
      setError('Failed to delete property');
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setPropertyToDelete(null);
  };

  const formatPrice = (price, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency === 'INR' ? 'INR' : 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <Typography>Please log in to view your profile.</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        My Dashboard
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

      <Grid container spacing={4}>
        {/* Profile Information */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
              <Avatar
                sx={{ width: 80, height: 80, bgcolor: 'primary.main' }}
              >
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </Avatar>
            </Box>

            {!editMode ? (
              <>
                <Typography variant="h6" textAlign="center" gutterBottom>
                  {user.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" textAlign="center" gutterBottom>
                  {user.email}
                </Typography>
                {user.phone && (
                  <Typography variant="body2" color="text.secondary" textAlign="center" gutterBottom>
                    {user.phone}
                  </Typography>
                )}

                <Box mt={2}>
                  <Typography variant="subtitle1" gutterBottom>
                    Address:
                  </Typography>
                  {user.address?.street && (
                    <Typography variant="body2">{user.address.street}</Typography>
                  )}
                  {user.address?.city && user.address?.state && (
                    <Typography variant="body2">
                      {user.address.city}, {user.address.state} {user.address.zipCode}
                    </Typography>
                  )}
                </Box>

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<EditIcon />}
                  onClick={() => setEditMode(true)}
                  sx={{ mt: 3 }}
                >
                  Edit Profile
                </Button>
              </>
            ) : (
              <form onSubmit={handleProfileUpdate}>
                <Typography variant="h6" gutterBottom>
                  Edit Profile
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Name"
                      value={profileData.name}
                      onChange={(e) => handleProfileInputChange('name', e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={profileData.email}
                      disabled // Email shouldn't be editable
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Phone"
                      value={profileData.phone}
                      onChange={(e) => handleProfileInputChange('phone', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Street Address"
                      value={profileData.address.street}
                      onChange={(e) => handleProfileInputChange('address.street', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="City"
                      value={profileData.address.city}
                      onChange={(e) => handleProfileInputChange('address.city', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="State"
                      value={profileData.address.state}
                      onChange={(e) => handleProfileInputChange('address.state', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="ZIP Code"
                      value={profileData.address.zipCode}
                      onChange={(e) => handleProfileInputChange('address.zipCode', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Box display="flex" gap={1}>
                      <Button
                        type="submit"
                        variant="contained"
                        disabled={updating}
                        fullWidth
                      >
                        {updating ? <CircularProgress size={20} /> : 'Save Changes'}
                      </Button>
                      <Button
                        variant="outlined"
                        onClick={() => setEditMode(false)}
                        fullWidth
                        disabled={updating}
                      >
                        Cancel
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </form>
            )}

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1" gutterBottom>
              Account Stats
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Properties: {properties.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Active Properties: {properties.filter(p => p.isActive).length}
            </Typography>
          </Paper>
        </Grid>

        {/* My Properties */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6">
                My Properties ({properties.length})
              </Typography>
              <Button
                variant="contained"
                onClick={() => navigate('/add-property')}
              >
                Add New Property
              </Button>
            </Box>

            {loading ? (
              <Box textAlign="center" py={4}>
                <CircularProgress />
                <Typography sx={{ mt: 2 }}>Loading properties...</Typography>
              </Box>
            ) : properties.length === 0 ? (
              <Box textAlign="center" py={4}>
                <Typography variant="body1" color="text.secondary">
                  You haven't listed any properties yet.
                </Typography>
                <Button
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/add-property')}
                >
                  Add Your First Property
                </Button>
              </Box>
            ) : (
              <Grid container spacing={3}>
                {properties.map((property) => (
                  <Grid item xs={12} sm={6} key={property._id}>
                    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <CardMedia
                        component="img"
                        height="180"
                        image={property.images && property.images.length > 0
                          ? `http://localhost:5000${property.images[0]}`
                          : '/placeholder-property.jpg'
                        }
                        alt={property.title}
                        sx={{ objectFit: 'cover' }}
                      />
                      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
                          <Typography variant="h6" component="h2" gutterBottom>
                            {property.title}
                          </Typography>
                          <Box display="flex" gap={1}>
                            <Chip
                              label={property.transactionType === 'sale' ? 'For Sale' : 'For Rent'}
                              color={property.transactionType === 'sale' ? 'primary' : 'secondary'}
                              size="small"
                            />
                            {!property.isActive && (
                              <Chip label="Inactive" color="default" size="small" />
                            )}
                          </Box>
                        </Box>

                        <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                          {formatPrice(property.price, property.currency)}
                        </Typography>

                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {property.address.city}, {property.address.state}
                        </Typography>

                        <Box display="flex" justifyContent="space-between" alignItems="center" mt="auto">
                          <Typography variant="body2">
                            {property.bedrooms ? `${property.bedrooms} bed` : ''}
                            {property.bathrooms ? ` • ${property.bathrooms} bath` : ''}
                            {property.area ? ` • ${property.area} ${property.areaUnit}` : ''}
                          </Typography>

                          <Box display="flex" gap={1}>
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<VisibilityIcon />}
                              component={Link}
                              to={`/properties/${property._id}`}
                            >
                              View
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<EditIcon />}
                              onClick={() => navigate(`/edit-property/${property._id}`)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              color="error"
                              startIcon={<DeleteIcon />}
                              onClick={() => handleDeleteClick(property)}
                            >
                              Delete
                            </Button>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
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
            Are you sure you want to delete "{propertyToDelete?.title}"? This action cannot be undone.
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

export default Profile;
