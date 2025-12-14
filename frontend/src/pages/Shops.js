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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tabs,
  Tab
} from '@mui/material';
import { shopAPI } from '../utils/api';
import { LocationOn, Star, Store, Phone, Build } from '@mui/icons-material';

const Shops = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
    limit: 6
  });

  // Filters
  const [filters, setFilters] = useState({
    city: '',
    minRating: ''
  });

  const [tabValue, setTabValue] = useState(0);
  const [selectedShop, setSelectedShop] = useState(null);
  const [reviewDialog, setReviewDialog] = useState({
    open: false,
    shopId: null,
    rating: 0,
    comment: ''
  });

  const fetchShops = async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page,
        limit: pagination.limit,
        ...filters
      };

      const response = await shopAPI.getShops(params);
      setShops(response.shops);
      setPagination(response.pagination);
    } catch (error) {
      setError('Failed to load hardware shops');
      console.error('Error fetching shops:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShops();
  }, []);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    fetchShops(1);
  };

  const handleClearFilters = () => {
    setFilters({
      city: '',
      minRating: ''
    });
    fetchShops(1);
  };

  const handlePageChange = (event, value) => {
    fetchShops(value);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleViewShopDetails = async (shop) => {
    try {
      const fullShop = await shopAPI.getShopById(shop._id);
      setSelectedShop(fullShop);
    } catch (error) {
      console.error('Error loading shop details:', error);
    }
  };

  const handleReviewSubmit = async () => {
    try {
      const { shopId, rating, comment } = reviewDialog;
      await shopAPI.addShopReview(shopId, { rating, comment });
      setReviewDialog({ open: false, shopId: null, rating: 0, comment: '' });
      fetchShops(pagination.currentPage); // Refresh to update ratings
    } catch (error) {
      console.error('Error adding review:', error);
    }
  };

  const openReviewDialog = (shopId) => {
    setReviewDialog({
      open: true,
      shopId,
      rating: 0,
      comment: ''
    });
  };

  const formatPrice = (price, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency === 'INR' ? 'INR' : 'USD'
    }).format(price);
  };

  if (loading && shops.length === 0) {
    return (
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading hardware shops...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Hardware Shops Directory
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Find reliable hardware suppliers near you with competitive prices
          </Typography>
        </Box>
        <Store sx={{ fontSize: 48, color: 'primary.main' }} />
      </Box>

      {/* Search and Filters */}
      <Card sx={{ mb: 4, p: 3 }}>
        <Typography variant="h6" mb={2}>Find Hardware Shops</Typography>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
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
            <Box display="flex" gap={1}>
              <Button variant="contained" onClick={handleSearch} fullWidth>
                Search
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={2}>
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

      {/* Shops List */}
      {shops.length === 0 ? (
        <Typography variant="h6" textAlign="center" sx={{ mt: 4 }}>
          No hardware shops found. Try adjusting your search criteria.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {shops.map((shop) => (
              <Grid item xs={12} sm={6} md={4} key={shop._id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main' }}>
                      <Store />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" component="h2">
                        {shop.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {shop.owner}
                      </Typography>
                    </Box>
                  </Box>

                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box display="flex" alignItems="center" mb={2}>
                      <Rating value={shop.rating} precision={0.1} readOnly />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        ({shop.rating || 0}) • {shop.reviews?.length || 0} reviews
                      </Typography>
                    </Box>

                    <Box mb={2}>
                      <Typography variant="body2" color="text.secondary">
                        <LocationOn sx={{ fontSize: 16, mr: 0.5 }} />
                        {shop.address.city}, {shop.address.state}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {shop.address.street}
                      </Typography>
                    </Box>

                    {shop.materials && shop.materials.length > 0 && (
                      <Box mb={2}>
                        <Typography variant="body2" fontWeight="bold" mb={1}>
                          Available Materials:
                        </Typography>
                        <Box display="flex" flexWrap="wrap" gap={0.5}>
                          {shop.materials.slice(0, 3).map((materialCat, index) => (
                            <Chip key={index} label={materialCat.category} size="small" color="secondary" variant="outlined" />
                          ))}
                          {shop.materials.length > 3 && (
                            <Chip label={`+${shop.materials.length - 3} more`} size="small" variant="outlined" />
                          )}
                        </Box>
                      </Box>
                    )}

                    <Box display="flex" gap={1}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Phone />}
                        fullWidth
                        href={`tel:${shop.phone}`}
                      >
                        Call
                      </Button>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Star />}
                        fullWidth
                        onClick={() => openReviewDialog(shop._id)}
                      >
                        Rate
                      </Button>
                    </Box>
                    <Button
                      variant="text"
                      size="small"
                      fullWidth
                      onClick={() => handleViewShopDetails(shop)}
                      sx={{ mt: 1 }}
                    >
                      View Details
                    </Button>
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
            Showing {shops.length} of {pagination.total} hardware shops
          </Typography>
        </>
      )}

      {/* Shop Details Dialog */}
      {selectedShop && (
        <Dialog
          open={Boolean(selectedShop)}
          onClose={() => setSelectedShop(null)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6">{selectedShop.name}</Typography>
              <Box display="flex" alignItems="center">
                <Rating value={selectedShop.rating} precision={0.1} readOnly sx={{ mr: 1 }} />
                <Typography>({selectedShop.rating || 0})</Typography>
              </Box>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Tabs value={tabValue} onChange={handleTabChange} sx={{ mb: 3 }}>
              <Tab label="Materials & Prices" />
              <Tab label="Shop Information" />
            </Tabs>

            {tabValue === 0 && (
              <Box>
                <Typography variant="h6" mb={2}>Material Pricing</Typography>
                {selectedShop.materials.map((materialCategory, catIndex) => (
                  <Box key={catIndex} mb={3}>
                    <Typography variant="subtitle1" fontWeight="bold" mb={1}>
                      {materialCategory.category}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Material</TableCell>
                            <TableCell align="right">Price</TableCell>
                            <TableCell align="right">Unit</TableCell>
                            <TableCell align="right">Stock</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {materialCategory.items.map((item, itemIndex) => (
                            <TableRow key={itemIndex}>
                              <TableCell>{item.name}</TableCell>
                              <TableCell align="right">{formatPrice(item.price)}</TableCell>
                              <TableCell align="right">{item.unit}</TableCell>
                              <TableCell align="right">{item.stock}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Box>
                ))}
              </Box>
            )}

            {tabValue === 1 && (
              <Box>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" fontWeight="bold" mb={1}>
                      Contact Information
                    </Typography>
                    <Typography variant="body2" mb={1}>Owner: {selectedShop.owner}</Typography>
                    <Typography variant="body2" mb={1}>Phone: {selectedShop.phone}</Typography>
                    <Typography variant="body2" mb={1}>
                      Address: {selectedShop.address.street}, {selectedShop.address.city},
                      {selectedShop.address.state} {selectedShop.address.zipCode}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" fontWeight="bold" mb={1}>
                      Business Details
                    </Typography>
                    {selectedShop.description && (
                      <Typography variant="body2" mb={1}>{selectedShop.description}</Typography>
                    )}
                    {selectedShop.website && (
                      <Typography variant="body2" mb={1}>
                        Website: <a href={selectedShop.website} target="_blank" rel="noopener noreferrer">{selectedShop.website}</a>
                      </Typography>
                    )}
                  </Grid>
                </Grid>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedShop(null)}>
              Close
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Review Dialog */}
      <Dialog open={reviewDialog.open} onClose={() => setReviewDialog({ ...reviewDialog, open: false })} maxWidth="sm" fullWidth>
        <DialogTitle>Rate Hardware Shop</DialogTitle>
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

export default Shops;
