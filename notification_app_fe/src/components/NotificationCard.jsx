import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Button, Tooltip, Divider } from '@mui/material';
import { AccessTime, Visibility, TrendingUp, FiberNew, LocationOn } from '@mui/icons-material';

const NotificationCard = ({ notification, isViewed, onView }) => {
  const { id, type, title, description, timestamp, priorityScore } = notification;

  const getTypeConfig = (type) => {
    const t = type.toLowerCase();
    switch (t) {
      case 'placement': return { color: 'error', label: 'Placement', bgColor: 'error.light' };
      case 'result': return { color: 'warning', label: 'Result', bgColor: 'warning.light' };
      case 'event': return { color: 'info', label: 'Event', bgColor: 'info.light' };
      default: return { color: 'default', label: type, bgColor: 'grey.100' };
    }
  };

  const config = getTypeConfig(type);

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    
    if (diffInHours < 1) {
      if (diffInMinutes < 1) return 'Just now';
      return `${diffInMinutes}m ago`;
    }
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <Card 
      elevation={0}
      sx={{ 
        mb: 2.5, 
        position: 'relative',
        transition: 'all 0.2s ease-in-out',
        '&:hover': { 
          transform: 'translateX(4px)', 
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          borderColor: 'primary.main'
        },
        borderRadius: 3,
        border: '1px solid',
        borderColor: isViewed ? 'divider' : 'rgba(26, 115, 232, 0.2)',
        bgcolor: isViewed ? 'rgba(248, 249, 250, 0.5)' : 'white',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Chip 
              label={config.label} 
              color={config.color} 
              size="small" 
              sx={{ fontWeight: 800, fontSize: '0.7rem', textTransform: 'uppercase' }}
            />
            {!isViewed && (
              <Chip 
                icon={<FiberNew sx={{ fontSize: '1rem !important' }} />} 
                label="New Update" 
                color="success" 
                size="small" 
                sx={{ fontWeight: 800, fontSize: '0.7rem', textTransform: 'uppercase' }}
              />
            )}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
            <AccessTime sx={{ fontSize: 16, mr: 0.5, opacity: 0.7 }} />
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              {formatRelativeTime(timestamp)}
            </Typography>
          </Box>
        </Box>

        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 800, 
            mb: 1, 
            color: isViewed ? 'text.secondary' : 'text.primary',
            fontSize: '1.1rem',
            lineHeight: 1.3
          }}
        >
          {title}
        </Typography>

        <Typography 
          variant="body2" 
          sx={{ 
            color: 'text.secondary', 
            mb: 3, 
            lineHeight: 1.6,
            fontWeight: 400
          }}
        >
          {description}
        </Typography>

        <Divider sx={{ mb: 2, opacity: 0.6 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            {priorityScore && (
              <Box sx={{ display: 'flex', alignItems: 'center', color: 'primary.main', bgcolor: 'primary.light', px: 1.5, py: 0.5, borderRadius: 1.5 }}>
                <TrendingUp sx={{ fontSize: 14, mr: 0.5 }} />
                <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.7rem' }}>
                  PRIORITY: {Math.floor(priorityScore / 1000000000)}
                </Typography>
              </Box>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.disabled' }}>
              <LocationOn sx={{ fontSize: 14, mr: 0.5 }} />
              <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.7rem' }}>
                Main Campus
              </Typography>
            </Box>
          </Box>
          
          <Box>
            {isViewed ? (
              <Box sx={{ display: 'flex', alignItems: 'center', color: 'success.main', opacity: 0.8 }}>
                <Visibility sx={{ fontSize: 16, mr: 0.5 }} />
                <Typography variant="caption" sx={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.7rem' }}>Read</Typography>
              </Box>
            ) : (
              <Button 
                variant="outlined" 
                size="small" 
                onClick={() => onView(id)}
                sx={{ 
                  borderRadius: 2, 
                  fontWeight: 800, 
                  fontSize: '0.7rem',
                  px: 2,
                  py: 0.5,
                  textTransform: 'uppercase',
                  borderWidth: 2,
                  '&:hover': { borderWidth: 2 }
                }}
              >
                Mark as Read
              </Button>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
