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
  CircularProgress
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { propertyAPI } from '../utils/api';

const Properties = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
    limit: 10
  });

  // Filters
  const [filters, setFilters] = useState({
    type: '',
    transactionType: '',
    minPrice: '',
    maxPrice: '',
    city: '',
    bedrooms: '',
    bathrooms: ''
  });
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProperties = async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page,
        limit: pagination.limit,
        ...filters
      };

      if (searchTerm) {
        params.city = searchTerm;
      }

      const response = await propertyAPI.getProperties(params);
      setProperties(response.properties);
      setPagination(response.pagination);
    } catch (error) {
      setError('Failed to load properties');
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    fetchProperties(1);
  };

  const handleClearFilters = () => {
    setFilters({
      type: '',
      transactionType: '',
      minPrice: '',
      maxPrice: '',
      city: '',
      bedrooms: '',
      bathrooms: ''
    });
    setSearchTerm('');
    fetchProperties(1);
  };

  const handlePageChange = (event, value) => {
    fetchProperties(value);
  };

  const formatPrice = (price, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency === 'INR' ? 'INR' : 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (loading && properties.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading properties...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1">
          Property Listings
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate('/add-property')}
        >
          Add New Property
        </Button>
      </Box>

      {/* Search and Filters */}
      <Card sx={{ mb: 4, p: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Search by city"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select
                value={filters.type}
                label="Type"
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="apartment">Apartment</MenuItem>
                <MenuItem value="house">House</MenuItem>
                <MenuItem value="plot">Plot</MenuItem>
                <MenuItem value="commercial">Commercial</MenuItem>
                <MenuItem value="villa">Villa</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Transaction</InputLabel>
              <Select
                value={filters.transactionType}
                label="Transaction"
                onChange={(e) => handleFilterChange('transactionType', e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="sale">For Sale</MenuItem>
                <MenuItem value="rent">For Rent</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <TextField
              fullWidth
              type="number"
              label="Min Price (₹)"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={2}>
            <TextField
              fullWidth
              type="number"
              label="Max Price (₹)"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Bedrooms</InputLabel>
              <Select
                value={filters.bedrooms}
                label="Bedrooms"
                onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
              >
                <MenuItem value="">Any</MenuItem>
                <MenuItem value="1">1+</MenuItem>
                <MenuItem value="2">2+</MenuItem>
                <MenuItem value="3">3+</MenuItem>
                <MenuItem value="4">4+</MenuItem>
                <MenuItem value="5">5+</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <Box display="flex" gap={1}>
              <Button variant="contained" onClick={handleSearch} fullWidth>
                Search
              </Button>
              <Button variant="outlined" onClick={handleClearFilters} fullWidth>
                Clear
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Properties List */}
      {properties.length === 0 ? (
        <Typography variant="h6" textAlign="center" sx={{ mt: 4 }}>
          No properties found. Try adjusting your search criteria.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {properties.map((property) => (
              <Grid item xs={12} sm={6} md={4} key={property._id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="200"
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
                      <Chip
                        label={property.transactionType === 'sale' ? 'For Sale' : 'For Rent'}
                        color={property.transactionType === 'sale' ? 'primary' : 'secondary'}
                        size="small"
                      />
                    </Box>

                    <Typography variant="h5" color="primary" fontWeight="bold" gutterBottom>
                      {formatPrice(property.price, property.currency)}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {property.address.city}, {property.address.state}
                    </Typography>

                    <Box display="flex" justifyContent="space-between" mt="auto">
                      <Box>
                        <Typography variant="body2">
                          {property.bedrooms ? `${property.bedrooms} bed` : ''}
                          {property.bathrooms ? ` • ${property.bathrooms} bath` : ''}
                        </Typography>
                        <Typography variant="body2">
                          {property.area} {property.areaUnit}
                        </Typography>
                      </Box>
                      <Button
                        variant="outlined"
                        size="small"
                        component={Link}
                        to={`/properties/${property._id}`}
                      >
                        View Details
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
            Showing {properties.length} of {pagination.total} properties
          </Typography>
        </>
      )}
    </Container>
  );
};

export default Properties;
