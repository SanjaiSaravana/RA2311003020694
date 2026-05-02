import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AllNotifications from './pages/AllNotifications';
import PriorityInbox from './pages/PriorityInbox';
import { Box, CssBaseline } from '@mui/material';

function App() {
  return (
    <Box sx={{ 
      minHeight: '100vh',
      pb: 4,
      transition: 'background-color 0.3s ease, color 0.3s ease'
    }}>
      <CssBaseline />
      <Navbar />
      <Routes>
        <Route path="/" element={<AllNotifications />} />
        <Route path="/priority" element={<PriorityInbox />} />
      </Routes>
    </Box>
  );
}

export default App;
