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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Pagination,
  Alert,
  CircularProgress,
  Avatar,
  Rating,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  Badge
} from '@mui/material';
import { Link } from 'react-router-dom';
import { engineerAPI } from '../utils/api';
import { LocationOn, Star, Engineering, Phone, Email } from '@mui/icons-material';

const Engineers = () => {
  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
    limit: 9
  });

  // Filters
  const [filters, setFilters] = useState({
    specialization: '',
    city: '',
    minRating: '',
    sortBy: 'rating'
  });

  const [reviewDialog, setReviewDialog] = useState({
    open: false,
    engineerId: null,
    rating: 0,
    comment: ''
  });

  const fetchEngineers = async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page,
        limit: pagination.limit,
        ...filters
      };

      const response = await engineerAPI.getEngineers(params);
      setEngineers(response.engineers);
      setPagination(response.pagination);
    } catch (error) {
      setError('Failed to load engineers');
      console.error('Error fetching engineers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEngineers();
  }, []);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    fetchEngineers(1);
  };

  const handleClearFilters = () => {
    setFilters({
      specialization: '',
      city: '',
      minRating: '',
      sortBy: 'rating'
    });
    fetchEngineers(1);
  };

  const handlePageChange = (event, value) => {
    fetchEngineers(value);
  };

  const handleReviewSubmit = async () => {
    try {
      const { engineerId, rating, comment } = reviewDialog;
      await engineerAPI.addEngineerReview(engineerId, { rating, comment });
      setReviewDialog({ open: false, engineerId: null, rating: 0, comment: '' });
      fetchEngineers(pagination.currentPage); // Refresh to update ratings
    } catch (error) {
      console.error('Error adding review:', error);
    }
  };

  const openReviewDialog = (engineerId) => {
    setReviewDialog({
      open: true,
      engineerId,
      rating: 0,
      comment: ''
    });
  };

  const getExperienceLevel = (years) => {
    if (years >= 10) return { label: 'Expert', color: 'success' };
    if (years >= 5) return { label: 'Experienced', color: 'primary' };
    return { label: 'Junior', color: 'warning' };
  };

  if (loading && engineers.length === 0) {
    return (
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading engineers...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Civil Engineers Directory
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Find and connect with certified civil engineers for your construction needs
          </Typography>
        </Box>
        <Engineering sx={{ fontSize: 48, color: 'primary.main' }} />
      </Box>

      {/* Search and Filters */}
      <Card sx={{ mb: 4, p: 3 }}>
        <Typography variant="h6" mb={2}>Filter Engineers</Typography>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              label="City"
              value={filters.city}
              onChange={(e) => handleFilterChange('city', e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOn />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Specialization</InputLabel>
              <Select
                value={filters.specialization}
                label="Specialization"
                onChange={(e) => handleFilterChange('specialization', e.target.value)}
              >
                <MenuItem value="">All Specializations</MenuItem>
                <MenuItem value="Structural Engineering">Structural Engineering</MenuItem>
                <MenuItem value="Geotechnical Engineering">Geotechnical Engineering</MenuItem>
                <MenuItem value="Construction Management">Construction Management</MenuItem>
                <MenuItem value="Surveying">Surveying</MenuItem>
                <MenuItem value="Environmental Engineering">Environmental Engineering</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Min Rating</InputLabel>
              <Select
                value={filters.minRating}
                label="Min Rating"
                onChange={(e) => handleFilterChange('minRating', e.target.value)}
              >
                <MenuItem value="">Any Rating</MenuItem>
                <MenuItem value="3">3+ Stars</MenuItem>
                <MenuItem value="4">4+ Stars</MenuItem>
                <MenuItem value="4.5">4.5+ Stars</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={filters.sortBy}
                label="Sort By"
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              >
                <MenuItem value="rating">Rating (High to Low)</MenuItem>
                <MenuItem value="-experience">Experience</MenuItem>
                <MenuItem value="name">Name (A-Z)</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <Box display="flex" gap={1}>
              <Button variant="contained" onClick={handleSearch} fullWidth>
                Search
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={1}>
            <Button variant="outlined" onClick={handleClearFilters} fullWidth>
              Clear
            </Button>
          </Grid>
        </Grid>
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Engineers List */}
      {engineers.length === 0 ? (
        <Typography variant="h6" textAlign="center" sx={{ mt: 4 }}>
          No engineers found matching your criteria. Try adjusting your filters.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {engineers.map((engineer) => (
              <Grid item xs={12} sm={6} md={4} key={engineer._id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      src={engineer.profileImage ? `http://localhost:5000${engineer.profileImage}` : ''}
                      sx={{ width: 60, height: 60 }}
                    >
                      <Engineering />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" component="h2">
                        {engineer.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getExperienceLevel(engineer.experience).label} • {engineer.experience} yrs exp
                      </Typography>
                    </Box>
                  </Box>

                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box display="flex" alignItems="center" mb={1}>
                      <Rating value={engineer.rating} precision={0.1} readOnly />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        ({engineer.rating || 0}) • {engineer.reviews?.length || 0} reviews
                      </Typography>
                    </Box>

                    <Box mb={2}>
                      <Typography variant="body2" fontWeight="bold" mb={1}>
                        Specializations:
                      </Typography>
                      <Box display="flex" flexWrap="wrap" gap={0.5}>
                        {engineer.specialization?.slice(0, 3).map((spec, index) => (
                          <Chip key={index} label={spec} size="small" color="primary" variant="outlined" />
                        ))}
                        {(engineer.specialization?.length || 0) > 3 && (
                          <Chip label={`+${engineer.specialization.length - 3} more`} size="small" variant="outlined" />
                        )}
                      </Box>
                    </Box>

                    <Box mb={2}>
                      <Typography variant="body2" color="text.secondary">
                        <LocationOn sx={{ fontSize: 16, mr: 0.5 }} />
                        {engineer.location?.city}, {engineer.location?.state}
                      </Typography>
                    </Box>

                    {engineer.hourlyRate && (
                      <Box mb={2}>
                        <Typography variant="body2" fontWeight="bold">
                          ₹{engineer.hourlyRate.toLocaleString()}/hour
                        </Typography>
                      </Box>
                    )}

                    <Box display="flex" gap={1}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Phone />}
                        fullWidth
                        href={`tel:${engineer.phone}`}
                      >
                        Call
                      </Button>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Star />}
                        fullWidth
                        onClick={() => openReviewDialog(engineer._id)}
                      >
                        Rate
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <Box display="flex" justifyContent="center" mt={4}>
              <Pagination
                count={pagination.totalPages}
                page={pagination.currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}

          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 2 }}>
            Showing {engineers.length} of {pagination.total} engineers
          </Typography>
        </>
      )}

      {/* Review Dialog */}
      <Dialog open={reviewDialog.open} onClose={() => setReviewDialog({ ...reviewDialog, open: false })} maxWidth="sm" fullWidth>
        <DialogTitle>Rate Engineer</DialogTitle>
        <DialogContent>
          <Box sx={{ py: 2 }}>
            <Typography component="legend">Rating</Typography>
            <Rating
              value={reviewDialog.rating}
              onChange={(event, newValue) => {
                setReviewDialog({ ...reviewDialog, rating: newValue });
              }}
              size="large"
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Write your review..."
              value={reviewDialog.comment}
              onChange={(e) => setReviewDialog({ ...reviewDialog, comment: e.target.value })}
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialog({ ...reviewDialog, open: false })}>
            Cancel
          </Button>
          <Button
            onClick={handleReviewSubmit}
            variant="contained"
            disabled={reviewDialog.rating === 0}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Engineers;
