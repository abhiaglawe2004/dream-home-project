import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Divider,
  Paper
} from '@mui/material';
import {
  Construction,
  Engineering,
  Store,
  Calculate,
  LocationOn,
  Star,
  Build
} from '@mui/icons-material';

const About = () => {
  const features = [
    {
      icon: <Construction sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Property Management',
      description: 'Complete CRUD operations for buying, selling, and renting properties with advanced search and filtering.'
    },
    {
      icon: <Engineering sx={{ fontSize: 40, color: 'secondary.main' }} />,
      title: 'Civil Engineers',
      description: 'Connect with certified civil engineers, view their ratings, specializations, and performance reviews.'
    },
    {
      icon: <Store sx={{ fontSize: 40, color: 'success.main' }} />,
      title: 'Hardware Shops',
      description: 'Browse hardware suppliers with detailed pricing, stock information, and user reviews.'
    },
    {
      icon: <Calculate sx={{ fontSize: 40, color: 'info.main' }} />,
      title: 'AI Material Estimator',
      description: 'Intelligent cost prediction with location-based pricing and separate interior/exterior calculations.'
    }
  ];

  const team = [
    {
      name: 'Our Vision',
      role: 'Make Construction Transparent',
      description: 'Connecting homeowners, contractors, and suppliers in one digital platform for better construction projects.'
    },
    {
      name: 'Our Mission',
      role: 'Empower Decision Making',
      description: 'Provide accurate information, reliable connections, and smart tools for confident property decisions.'
    },
    {
      name: 'Our Values',
      role: 'Quality & Trust',
      description: 'Maintain highest standards of quality, transparency, and user satisfaction in everything we do.'
    }
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(45deg, rgba(25, 118, 210, 0.9), rgba(25, 118, 210, 0.7))',
            zIndex: 1
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Box textAlign="center">
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                mb: 3,
                animation: 'fadeInUp 1s ease-out'
              }}
            >
              Welcome to Dream Home
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                maxWidth: 800,
                mx: 'auto',
                fontWeight: 300,
                fontSize: { xs: '1.2rem', md: '1.4rem' },
                opacity: 0.9,
                animation: 'fadeInUp 1.2s ease-out'
              }}
            >
              Your complete construction and real estate companion. Find properties, connect with experts,
              and get accurate material cost estimates with AI-powered intelligence.
            </Typography>
            <Chip
              icon={<Star />}
              label="Building Dreams Since 2024"
              sx={{
                bgcolor: 'secondary.main',
                color: 'white',
                fontSize: '1rem',
                py: 1,
                px: 3,
                animation: 'pulse 2s infinite'
              }}
            />
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 600, color: 'primary.main' }}
          >
            What We Offer
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            Comprehensive solutions for all your construction and property needs
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 4
                  },
                  animation: `fadeInUp ${1.5 + index * 0.2}s ease-out`
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box mb={2}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Divider sx={{ my: 4 }} />

      {/* Our Story Section */}
      <Box sx={{ bgcolor: 'grey.50', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h3"
                component="h2"
                gutterBottom
                sx={{ fontWeight: 600, color: 'primary.main' }}
              >
                Our Story
              </Typography>
              <Typography variant="body1" paragraph sx={{ mb: 3, lineHeight: 1.7 }}>
                Dream Home was born from the need to simplify the complex world of construction and real estate.
                We understand the challenges homeowners face when planning construction projects – finding reliable
                contractors, getting accurate material estimates, and making informed decisions.
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                Our platform brings together properties, civil engineers, hardware suppliers, and AI-powered estimation
                tools to create a seamless experience. Whether you're building a new home, renovating your space, or
                looking to buy/sell property, Dream Home is your trusted partner in building dreams.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  width: '100%',
                  height: 350,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)'
                }}
              >
                {/* Decorative background elements */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -50,
                    right: -50,
                    width: 150,
                    height: 150,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    animation: 'float 6s ease-in-out infinite'
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -70,
                    left: -70,
                    width: 180,
                    height: 180,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255, 255, 255, 0.05)',
                    animation: 'float 8s ease-in-out infinite reverse'
                  }}
                />

                {/* Central icon and text */}
                <Box sx={{ textAlign: 'center', zIndex: 1 }}>
                  <Build
                    sx={{
                      fontSize: 80,
                      color: 'white',
                      mb: 2,
                      animation: 'pulse 3s infinite',
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                    }}
                  />
                  <Typography
                    variant="h5"
                    sx={{
                      color: 'white',
                      fontWeight: 600,
                      textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                      mb: 1
                    }}
                  >
                    Building Dreams
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.9)',
                      textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                    }}
                  >
                    Since 2024
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Team Values Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 600, color: 'primary.main' }}
          >
            Our Values
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            What drives us to serve you better every day
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {team.map((member, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                sx={{
                  p: 4,
                  textAlign: 'center',
                  height: '100%',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 2
                  },
                  animation: `fadeInUp ${2 + index * 0.2}s ease-out`
                }}
              >
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: 'auto',
                    mb: 3,
                    bgcolor: 'primary.main'
                  }}
                >
                  <Build sx={{ fontSize: 40, color: 'white' }} />
                </Avatar>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  {member.name}
                </Typography>
                <Typography variant="subtitle1" color="primary" gutterBottom sx={{ fontWeight: 600 }}>
                  {member.role}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {member.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Stats Section */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h2" sx={{ fontWeight: 700, mb: 1 }}>
                1000+
              </Typography>
              <Typography variant="h6">Properties Listed</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h2" sx={{ fontWeight: 700, mb: 1 }}>
                500+
              </Typography>
              <Typography variant="h6">Verified Engineers</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h2" sx={{ fontWeight: 700, mb: 1 }}>
                200+
              </Typography>
              <Typography variant="h6">Hardware Partners</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h2" sx={{ fontWeight: 700, mb: 1 }}>
                50k+
              </Typography>
              <Typography variant="h6">Happy Customers</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(3deg);
          }
          66% {
            transform: translateY(5px) rotate(-3deg);
          }
        }
      `}</style>
    </Box>
  );
};

export default About;
