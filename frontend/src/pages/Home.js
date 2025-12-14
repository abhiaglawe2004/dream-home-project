import React from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
  Chip
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import HomeIcon from '@mui/icons-material/Home';
import EngineeringIcon from '@mui/icons-material/Engineering';
import StoreIcon from '@mui/icons-material/Store';
import CalculateIcon from '@mui/icons-material/Calculate';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 8,
          mb: 4
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom align="center" fontWeight="bold">
            Welcome to Dream Home
          </Typography>
          <Typography variant="h5" align="center" sx={{ mb: 4, opacity: 0.9 }}>
            Your complete construction and property solution platform
          </Typography>

          {isAuthenticated ? (
            <Box textAlign="center">
              <Typography variant="h6" gutterBottom>
                Welcome back! Explore our features:
              </Typography>
              <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  to="/properties"
                  startIcon={<HomeIcon />}
                  sx={{ backgroundColor: 'rgba(255,255,255,0.2)', '&:hover': { backgroundColor: 'rgba(255,255,255,0.3)' } }}
                >
                  View Properties
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/engineers"
                  startIcon={<EngineeringIcon />}
                  sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', backgroundColor: 'rgba(255,255,255,0.1)' } }}
                >
                  Find Engineers
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/shops"
                  startIcon={<StoreIcon />}
                  sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', backgroundColor: 'rgba(255,255,255,0.1)' } }}
                >
                  Hardware Shops
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/estimator"
                  startIcon={<CalculateIcon />}
                  sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', backgroundColor: 'rgba(255,255,255,0.1)' } }}
                >
                  Material Estimator
                </Button>
              </Box>
            </Box>
          ) : (
            <Box textAlign="center">
              <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                Sign up to access all features
              </Typography>
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/register"
                sx={{ mr: 2, backgroundColor: 'white', color: '#667eea', '&:hover': { backgroundColor: '#f5f5f5' } }}
              >
                Get Started
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/login"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}
              >
                Login
              </Button>
            </Box>
          )}
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ mb: 4 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom sx={{ mb: 4 }}>
          Our Features
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ height: '100%', '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' } }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <HomeIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Property Listings
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Browse and list properties for sale or rent. Upload photos and connect with buyers directly.
                </Typography>
                {isAuthenticated && (
                  <Button component={Link} to="/properties" sx={{ mt: 2 }}>
                    View Properties
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ height: '100%', '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' } }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <EngineeringIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Civil Engineers
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Find experienced civil engineers for your construction projects. View their portfolios and reviews.
                </Typography>
                {isAuthenticated && (
                  <Button component={Link} to="/engineers" sx={{ mt: 2 }}>
                    Find Engineers
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ height: '100%', '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' } }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <StoreIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Hardware Shops
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Discover local hardware shops with their complete inventory. Get directions and contact information.
                </Typography>
                {isAuthenticated && (
                  <Button component={Link} to="/shops" sx={{ mt: 2 }}>
                    Browse Shops
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ height: '100%', '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' } }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <CalculateIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Material Estimator
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Calculate construction material costs with our intelligent estimator. Download detailed reports.
                </Typography>
                {isAuthenticated && (
                  <Button component={Link} to="/estimator" sx={{ mt: 2 }}>
                    Use Estimator
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Call to Action */}
      {!isAuthenticated && (
        <Box sx={{ backgroundColor: '#f8f9fa', py: 4 }}>
          <Container maxWidth="md" sx={{ textAlign: 'center' }}>
            <Typography variant="h4" gutterBottom>
              Ready to Start Your Dream Project?
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
              Join thousands of users who trust Dream Home for their construction needs.
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/register"
              sx={{ mr: 2 }}
            >
              Create Account
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/about"
            >
              Learn More
            </Button>
          </Container>
        </Box>
      )}
    </div>
  );
};

export default Home;
