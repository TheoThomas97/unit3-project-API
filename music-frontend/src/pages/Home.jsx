import React from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
} from '@mui/material';
import { MusicNote, Person, LibraryMusic } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const features = [
    {
      icon: <MusicNote sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Manage Your Music',
      description: 'Add, edit, and organize your favorite songs with detailed information including lyrics, ratings, and tags.',
    },
    {
      icon: <LibraryMusic sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Discover & Search',
      description: 'Browse through the music library, filter by genre, artist, or search for specific songs.',
    },
    {
      icon: <Person sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'User Profiles',
      description: 'Create your account, track your contributions, and see who added each song to the library.',
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 2,
          color: 'white',
          mb: 6,
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          🎵 Music API
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom sx={{ opacity: 0.9 }}>
          Your Personal Music Library Management System
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, maxWidth: 600, mx: 'auto', opacity: 0.8 }}>
          Organize, discover, and manage your favorite songs with our comprehensive music database.
          Track streams, add ratings, and build your perfect playlist.
        </Typography>
        
        {isAuthenticated ? (
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/songs')}
              sx={{
                bgcolor: 'rgba(255,255,255,0.2)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
              }}
            >
              Browse Music Library
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/songs/new')}
              sx={{
                borderColor: 'rgba(255,255,255,0.5)',
                color: 'white',
                '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
              }}
            >
              Add New Song
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/register"
              sx={{
                bgcolor: 'rgba(255,255,255,0.2)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
              }}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/login"
              sx={{
                borderColor: 'rgba(255,255,255,0.5)',
                color: 'white',
                '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
              }}
            >
              Sign In
            </Button>
          </Box>
        )}
      </Box>

      {/* Welcome Message for Logged In Users */}
      {isAuthenticated && (
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Welcome back, {user?.username}! 👋
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Ready to explore and manage your music collection?
          </Typography>
        </Box>
      )}

      {/* Features Section */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom>
          Features
        </Typography>
        <Typography variant="body1" textAlign="center" color="text.secondary" sx={{ mb: 4 }}>
          Everything you need to manage your music library
        </Typography>
        
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                <CardContent>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" component="h3" gutterBottom>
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
      </Box>

      {/* API Info Section */}
      <Box
        sx={{
          bgcolor: 'grey.50',
          borderRadius: 2,
          p: 4,
          textAlign: 'center',
          mb: 4,
        }}
      >
        <Typography variant="h5" component="h2" gutterBottom>
          Built with Modern Technology
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          This application is powered by a robust REST API built with Express.js, MongoDB, and JWT authentication.
          The frontend uses React with Material-UI for a modern, responsive experience.
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1 }}>
          {['React', 'Material-UI', 'Express.js', 'MongoDB', 'JWT Auth', 'REST API'].map((tech) => (
            <Box
              key={tech}
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                px: 2,
                py: 0.5,
                borderRadius: 1,
                fontSize: '0.875rem',
              }}
            >
              {tech}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Call to Action */}
      {!isAuthenticated && (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h5" gutterBottom>
            Ready to get started?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Join our community and start building your music library today.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
          >
            Create Account
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Home;
