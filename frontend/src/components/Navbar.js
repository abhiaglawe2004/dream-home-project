import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Container,
  useTheme,
  useMediaQuery,
  Chip
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloudIcon from '@mui/icons-material/Cloud';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Properties', path: '/properties' },
    { label: 'Engineers', path: '/engineers' },
    { label: 'Shops', path: '/shops' },
    { label: 'Estimator', path: '/estimator' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', py: 2 }}>
      <Typography
        variant="h6"
        sx={{
          my: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 2s infinite'
        }}
      >
        <CloudIcon sx={{ mr: 1, color: 'primary.main' }} />
        Dream Home
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              sx={{
                textAlign: 'center',
                py: 1.5,
                bgcolor: location.pathname === item.path ? 'primary.main' : 'transparent',
                color: location.pathname === item.path ? 'white' : 'inherit',
                '&:hover': {
                  bgcolor: 'primary.light',
                  color: 'white'
                },
                transition: 'all 0.3s ease'
              }}
            >
              <Link
                to={item.path}
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  width: '100%'
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: location.pathname === item.path ? 600 : 400,
                    fontSize: '1.1rem'
                  }}
                />
              </Link>
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Auth Buttons for Mobile */}
      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        {!isAuthenticated ? (
          <>
            <Button
              component={Link}
              to="/login"
              variant="outlined"
              fullWidth
              sx={{ mb: 1 }}
            >
              Login
            </Button>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              fullWidth
            >
              Sign Up
            </Button>
          </>
        ) : (
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" sx={{ mb: 1, opacity: 0.8 }}>
              Welcome, {user.name}
            </Typography>
            <Button
              onClick={logout}
              variant="outlined"
              fullWidth
              color="error"
            >
              Logout
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          bgcolor: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'primary.main',
          color: scrolled ? 'text.primary' : 'white',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease-in-out',
          boxShadow: scrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none',
          animation: 'slideDown 1s ease-out'
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <CloudIcon
                sx={{
                  mr: 1,
                  fontSize: '2rem',
                  animation: 'bounce 3s infinite',
                  color: scrolled ? 'primary.main' : 'white'
                }}
              />
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 700,
                  fontSize: '1.5rem',
                  background: scrolled
                    ? 'linear-gradient(45deg, #1976d2, #dc004e)'
                    : 'linear-gradient(45deg, #ffffff, #f8bbd9)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Dream Home
              </Typography>
            </Link>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {navItems.map((item, index) => (
                  <Button
                    key={item.label}
                    component={Link}
                    to={item.path}
                    sx={{
                      mx: 1,
                      position: 'relative',
                      color: scrolled ? 'text.primary' : 'white',
                      '&:hover': {
                        bgcolor: scrolled ? 'primary.light' : 'rgba(255,255,255,0.1)',
                        transform: 'translateY(-2px)',
                        transition: 'all 0.3s ease'
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        width: location.pathname === item.path ? '100%' : '0%',
                        height: '2px',
                        bgcolor: 'secondary.main',
                        transition: 'all 0.3s ease',
                        transform: 'translateX(-50%)'
                      }
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Auth Section */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {!isAuthenticated ? (
                  <>
                    <Button
                      component={Link}
                      to="/login"
                      variant={scrolled ? 'outlined' : 'contained'}
                      color={scrolled ? 'primary' : 'secondary'}
                      sx={{
                        '&:hover': { transform: 'translateY(-2px)', transition: 'all 0.3s ease' }
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      component={Link}
                      to="/register"
                      variant="contained"
                      color="secondary"
                      sx={{
                        bgcolor: scrolled ? 'secondary.main' : 'white',
                        color: scrolled ? 'white' : 'primary.main',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          transition: 'all 0.3s ease',
                          bgcolor: scrolled ? 'secondary.dark' : 'grey.200'
                        }
                      }}
                    >
                      Sign Up
                      <Chip
                        label="Free"
                        size="small"
                        sx={{
                          ml: 1,
                          bgcolor: 'success.main',
                          color: 'white',
                          fontSize: '0.7rem',
                          animation: 'pulse 2s infinite'
                        }}
                      />
                    </Button>
                  </>
                ) : (
                  <>
                    <Chip
                      label={`Hello, ${user.name}!`}
                      sx={{
                        bgcolor: 'success.light',
                        color: 'success.dark',
                        fontWeight: 600
                      }}
                      avatar={<span>👋</span>}
                    />
                    <Button
                      onClick={logout}
                      variant="outlined"
                      color="error"
                      sx={{
                        '&:hover': { transform: 'translateY(-2px)', transition: 'all 0.3s ease' }
                      }}
                    >
                      Logout
                    </Button>
                  </>
                )}
              </Box>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
            animation: 'slideInLeft 0.3s ease-out'
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-100%);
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

        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>

      {/* Spacer for fixed navbar */}
      <Toolbar />
    </>
  );
};

export default Navbar;
