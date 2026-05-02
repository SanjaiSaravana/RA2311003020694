import React from 'react';
import { Card, CardContent, Typography, Chip, Box, useTheme, Fade } from '@mui/material';
import CampaignIcon from '@mui/icons-material/Campaign';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import WorkIcon from '@mui/icons-material/Work';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const getTypeConfig = (type) => {
  switch (type) {
    case 'Placement': return { color: 'success', icon: <WorkIcon fontSize="small" /> };
    case 'Result': return { color: 'info', icon: <EmojiEventsIcon fontSize="small" /> };
    case 'Event': return { color: 'warning', icon: <CampaignIcon fontSize="small" /> };
    default: return { color: 'default', icon: <CampaignIcon fontSize="small" /> };
  }
};

const NotificationCard = ({ notification, isRead, onMarkAsRead, rank }) => {
  const { id, type, message, timestamp, priorityScore } = notification;
  const theme = useTheme();
  const config = getTypeConfig(type);

  return (
    <Fade in={true} timeout={500}>
      <Card 
        onClick={() => !isRead && onMarkAsRead(id)}
        sx={{ 
          mb: 2.5, 
          position: 'relative',
          overflow: 'hidden',
          cursor: isRead ? 'default' : 'pointer',
          backgroundColor: isRead 
            ? theme.palette.background.paper 
            : (theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.9)' : '#eff6ff'),
          borderLeft: `5px solid ${isRead ? 'transparent' : theme.palette[config.color].main}`,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: isRead ? 'none' : 'translateY(-4px)',
            boxShadow: isRead ? theme.shadows[1] : theme.shadows[10],
          }
        }}
      >
        {rank && (
          <Box 
            sx={{ 
              position: 'absolute', 
              top: 0, 
              right: 0, 
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              color: '#fff',
              px: 2,
              py: 0.5,
              borderBottomLeftRadius: 12,
              fontWeight: 800,
              fontSize: '0.85rem',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}
          >
            #{rank}
          </Box>
        )}
        <CardContent sx={{ pb: '16px !important', pt: 3, px: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
            <Box display="flex" alignItems="center" gap={1.5}>
              <Chip 
                icon={config.icon}
                label={type} 
                color={config.color} 
                size="small"
                variant={theme.palette.mode === 'dark' && !isRead ? 'filled' : 'outlined'}
                sx={{ fontWeight: 700, px: 0.5, letterSpacing: '0.5px' }}
              />
              {isRead && (
                <Fade in={true}><CheckCircleIcon sx={{ fontSize: 18, color: 'text.secondary', opacity: 0.6 }} /></Fade>
              )}
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, mt: rank ? 2 : 0 }}>
              {new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </Typography>
          </Box>
          <Typography 
            variant="body1" 
            sx={{ 
              fontWeight: isRead ? 500 : 700,
              color: isRead ? 'text.secondary' : 'text.primary',
              lineHeight: 1.6,
              letterSpacing: '0.01em',
              fontSize: '1.05rem'
            }}
          >
            {message}
          </Typography>
          {rank && !isRead && (
            <Typography variant="caption" sx={{ mt: 1.5, display: 'block', color: theme.palette.secondary.main, opacity: 0.9, fontWeight: 700 }}>
              Priority Score: {priorityScore.toLocaleString()}
            </Typography>
          )}
        </CardContent>
      </Card>
    </Fade>
  );
};

export default NotificationCard;
