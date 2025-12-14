import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Divider,
  Avatar,
  InputAdornment,
  Alert,
  Snackbar
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  Send,
  Business,
  SupportAgent,
  Schedule,
  WhatsApp
} from '@mui/icons-material';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [messageSent, setMessageSent] = useState(false);

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to a backend API
    console.log('Form submitted:', formData);
    setMessageSent(true);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactWays = [
    {
      icon: <Email sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Email Us',
      description: 'Get detailed information and technical support',
      contact: 'support@dreamhome.com',
      action: 'Send Email',
      bgcolor: 'primary.light',
      delay: '0.5s'
    },
    {
      icon: <Phone sx={{ fontSize: 40, color: 'success.main' }} />,
      title: 'Call Us',
      description: 'Speak directly with our construction experts',
      contact: '+91-98765-43210',
      action: 'Call Now',
      bgcolor: 'success.light',
      delay: '0.7s'
    },
    {
      icon: <WhatsApp sx={{ fontSize: 40, color: 'success.main', color: '#25D366' }} />,
      title: 'WhatsApp',
      description: 'Quick responses for urgent construction queries',
      contact: '+91-98765-43211',
      action: 'WhatsApp Us',
      bgcolor: 'success.light',
      delay: '0.9s'
    },
    {
      icon: <LocationOn sx={{ fontSize: 40, color: 'secondary.main' }} />,
      title: 'Visit Us',
      description: 'Meet us in person at our office',
      contact: 'Dream Home Office, Tech Park, Bangalore - 560037',
      action: 'Get Directions',
      bgcolor: 'secondary.light',
      delay: '1.1s'
    }
  ];

  const quickStats = [
    { label: 'Response Time', value: '< 2 Hours' },
    { label: 'Support Hours', value: '9 AM - 9 PM IST' },
    { label: 'Languages', value: 'English, Hindi, Marathi' },
    { label: 'Coverage', value: 'All Major Indian Cities' }
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center">
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                mb: 3,
                animation: 'slideDown 1s ease-out'
              }}
            >
              Get In Touch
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
                animation: 'slideDown 1.2s ease-out'
              }}
            >
              Have questions about construction, need help with cost estimation, or want to partner with us?
              We're here to help you build your dreams.
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'secondary.main',
                '&:hover': { bgcolor: 'secondary.dark' },
                px: 6,
                py: 1.5,
                fontSize: '1.1rem',
                animation: 'bounce 3s infinite'
              }}
            >
              Scroll to Contact Form
            </Button>
          </Box>
        </Container>

        {/* Background Pattern */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            zIndex: 0
          }}
        />
      </Box>

      {/* Contact Ways Section */}
      <Container maxWidth="xl" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={4}>
          {contactWays.map((way, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 6
                  },
                  animation: `fadeInScale ${way.delay} ease-out both`
                }}
              >
                <Box
                  sx={{
                    p: 3,
                    bgcolor: way.bgcolor,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 120
                  }}
                >
                  {way.icon}
                </Box>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                    {way.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {way.description}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3, fontWeight: 500 }}>
                    {way.contact}
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      bgcolor: 'primary.main',
                      '&:hover': { bgcolor: 'primary.dark' }
                    }}
                  >
                    {way.action}
                  </Button>
                </CardContent>

                {/* Decorative Gradient */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -50,
                    right: -50,
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    opacity: 0.03
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Divider sx={{ my: 4 }} />

      {/* Contact Form & Info Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={6}>
          {/* Contact Information */}
          <Grid item xs={12} md={5}>
            <Box sx={{ animation: 'fadeInLeft 1s ease-out' }}>
              <Typography
                variant="h3"
                component="h2"
                gutterBottom
                sx={{ fontWeight: 600, color: 'primary.main', mb: 4 }}
              >
                Let's Build Something Great Together
              </Typography>

              <Typography variant="body1" paragraph sx={{ lineHeight: 1.7, mb: 4 }}>
                Whether you're a homeowner planning your dream project, a civil engineer seeking new opportunities,
                or a hardware supplier wanting to join our network, we're excited to connect with you.
              </Typography>

              {/* Quick Stats */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                {quickStats.map((stat, index) => (
                  <Grid item xs={6} key={index}>
                    <Box
                      sx={{
                        p: 2,
                        bgcolor: 'grey.50',
                        borderRadius: 2,
                        textAlign: 'center'
                      }}
                    >
                      <Typography variant="h6" color="primary" sx={{ fontWeight: 600 }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Social Links Placeholder */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Follow Us
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Stay updated with the latest in construction and property trends.
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={7}>
            <Card
              sx={{
                p: 4,
                animation: 'fadeInRight 1s ease-out',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 8,
                  bgcolor: 'linear-gradient(90deg, #1976d2, #dc004e)'
                }}
              />

              <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
                Send Us a Message
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                We'll get back to you within 2 hours!
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      value={formData.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SupportAgent />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={formData.phone}
                      onChange={(e) => handleFormChange('phone', e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Phone />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Subject"
                      value={formData.subject}
                      onChange={(e) => handleFormChange('subject', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Your Message"
                      multiline
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleFormChange('message', e.target.value)}
                      required
                      placeholder="Tell us about your construction project, questions, or partnership opportunities..."
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      startIcon={<Send />}
                      sx={{
                        px: 6,
                        py: 1.5,
                        bgcolor: 'primary.main',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                          transform: 'translateY(-2px)',
                          transition: 'all 0.3s ease'
                        }
                      }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Map Section */}
      <Box sx={{ bgcolor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h3" gutterBottom textAlign="center" sx={{ fontWeight: 600 }}>
            Visit Our Office
          </Typography>
          <Typography variant="body1" textAlign="center" color="text.secondary" sx={{ mb: 4 }}>
            Located in the heart of Bangalore's Tech Park for your convenience
          </Typography>

          {/* Embedded Google Map */}
          <Box
            sx={{
              height: { xs: 300, md: 400 },
              bgcolor: 'white',
              borderRadius: 3,
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              overflow: 'hidden',
              position: 'relative',
              animation: 'fadeInUp 1.5s ease-out'
            }}
          >
            {/* Embedded Google Maps iframe for Whitefield/Tech Park area */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.9009026767!2d77.466125!3d12.9538477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0x73bdf25f7e1f303b!2sWhitefield%2C%20Bengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sin!4v1630822341538!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dream Home Office Location"
            />
          </Box>

          {/* Additional Location Info */}
          <Grid container spacing={4} sx={{ mt: 4 }}>
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 3, bgcolor: 'white', boxShadow: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  📍 Office Address
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Dream Home Office<br />
                  3rd Floor, Tech Tower<br />
                  Whitefield Main Road<br />
                  Bangalore - 560066<br />
                  Karnataka, India
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 3, bgcolor: 'white', boxShadow: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  🕒 Office Hours
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Monday - Friday: 9:00 AM - 9:00 PM<br />
                  Saturday: 10:00 AM - 6:00 PM<br />
                  Sunday: By appointment only<br />
                  Public Holidays: Closed
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Success Snackbar */}
      <Snackbar
        open={messageSent}
        autoHideDuration={6000}
        onClose={() => setMessageSent(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setMessageSent(false)}
          severity="success"
          sx={{ width: '100%' }}
        >
          Thank you! Your message has been sent successfully. We'll get back to you soon.
        </Alert>
      </Snackbar>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-4px);
          }
          60% {
            transform: translateY(-2px);
          }
        }

        @keyframes fadeInScale {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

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
      `}</style>
    </Box>
  );
};

export default Contact;
