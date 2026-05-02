import React, { useState, useMemo } from 'react';
import { Container, Typography, Select, MenuItem, FormControl, InputLabel, Box, CircularProgress, Alert } from '@mui/material';
import NotificationCard from '../components/NotificationCard';
import { useNotifications } from '../hooks/useNotifications';
import { MinHeap } from '../utils/heap';

const PriorityInbox = () => {
  const { notifications, loading, error, readIds, markAsRead } = useNotifications();
  const [topN, setTopN] = useState(10);

  // Derive top N notifications using the Min Heap dynamically
  const topNotifications = useMemo(() => {
    if (!notifications || notifications.length === 0) return [];

    const heap = new MinHeap();
    for (const notif of notifications) {
      if (heap.size() < topN) {
        heap.push(notif);
      } else {
        heap.pushpop(notif);
      }
    }

    // Extract elements and reverse to get descending order
    const result = [];
    while (heap.size() > 0) {
      result.push(heap.pop());
    }
    return result.reverse();
  }, [notifications, topN]);

  if (loading) return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;

  return (
    <Container maxWidth="md">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Priority Inbox</Typography>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Top N</InputLabel>
          <Select
            value={topN}
            label="Top N"
            onChange={(e) => setTopN(e.target.value)}
          >
            <MenuItem value={10}>Top 10</MenuItem>
            <MenuItem value={15}>Top 15</MenuItem>
            <MenuItem value={20}>Top 20</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {topNotifications.length === 0 ? (
        <Typography color="text.secondary">No notifications available.</Typography>
      ) : (
        topNotifications.map((notif, index) => (
          <Box key={notif.id} position="relative">
            <Typography variant="caption" sx={{ position: 'absolute', top: 12, right: 16, zIndex: 1, color: 'text.secondary' }}>
              #{index + 1}
            </Typography>
            <NotificationCard 
              notification={notif} 
              isRead={readIds.has(notif.id)} 
              onMarkAsRead={markAsRead} 
            />
          </Box>
        ))
      )}
    </Container>
  );
};

export default PriorityInbox;
