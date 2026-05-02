import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, useTheme } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useThemeMode } from '../ThemeContext';

const Navbar = () => {
  const location = useLocation();
  const theme = useTheme();
  const { toggleColorMode } = useThemeMode();

  return (
    <AppBar position="sticky" sx={{ mb: 4, zIndex: 1200 }}>
      <Toolbar sx={{ maxWidth: '1000px', width: '100%', mx: 'auto' }}>
        <NotificationsActiveIcon sx={{ mr: 2, color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.main' }} />
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 1, 
            fontWeight: 800, 
            letterSpacing: '0.5px',
            background: theme.palette.mode === 'dark' ? 'linear-gradient(90deg, #818cf8, #c084fc)' : 'linear-gradient(90deg, #4f46e5, #9333ea)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          CampusAlerts
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button 
            component={Link} 
            to="/"
            sx={{ 
              color: 'text.primary',
              opacity: location.pathname === '/' ? 1 : 0.6,
              fontWeight: location.pathname === '/' ? 700 : 500, 
              borderBottom: location.pathname === '/' ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent', 
              borderRadius: 0,
              pb: 0.5,
              '&:hover': { opacity: 1, backgroundColor: 'transparent' }
            }}
          >
            All
          </Button>
          <Button 
            component={Link} 
            to="/priority"
            sx={{ 
              color: 'text.primary',
              opacity: location.pathname === '/priority' ? 1 : 0.6,
              fontWeight: location.pathname === '/priority' ? 700 : 500, 
              borderBottom: location.pathname === '/priority' ? `2px solid ${theme.palette.secondary.main}` : '2px solid transparent', 
              borderRadius: 0, 
              pb: 0.5,
              '&:hover': { opacity: 1, backgroundColor: 'transparent' }
            }}
          >
            Priority
          </Button>
          
          <Box sx={{ ml: 2, borderLeft: `1px solid ${theme.palette.divider}`, pl: 2 }}>
            <IconButton onClick={toggleColorMode} color="inherit" sx={{ color: 'text.primary' }}>
              {theme.palette.mode === 'dark' ? <Brightness7Icon sx={{ color: '#fbbf24' }} /> : <Brightness4Icon sx={{ color: '#4f46e5' }} />}
            </IconButton>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
