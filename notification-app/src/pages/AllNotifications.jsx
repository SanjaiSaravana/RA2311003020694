import React, { useState } from 'react';
import { Container, Typography, Select, MenuItem, FormControl, InputLabel, Box, Pagination, CircularProgress, Alert } from '@mui/material';
import NotificationCard from '../components/NotificationCard';
import { useNotifications } from '../hooks/useNotifications';

const AllNotifications = () => {
  const { notifications, loading, error, readIds, markAsRead } = useNotifications();
  const [filterType, setFilterType] = useState('All');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  if (loading) return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;

  const filtered = filterType === 'All' 
    ? notifications 
    : notifications.filter(n => n.type === filterType);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const displayed = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <Container maxWidth="md">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">All Notifications</Typography>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Type Filter</InputLabel>
          <Select
            value={filterType}
            label="Type Filter"
            onChange={(e) => { setFilterType(e.target.value); setPage(1); }}
          >
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {displayed.length === 0 ? (
        <Typography color="text.secondary">No notifications found.</Typography>
      ) : (
        displayed.map(notif => (
          <NotificationCard 
            key={notif.id} 
            notification={notif} 
            isRead={readIds.has(notif.id)} 
            onMarkAsRead={markAsRead} 
          />
        ))
      )}

      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination 
            count={totalPages} 
            page={page} 
            onChange={(_, val) => setPage(val)} 
            color="primary" 
          />
        </Box>
      )}
    </Container>
  );
};

export default AllNotifications;
