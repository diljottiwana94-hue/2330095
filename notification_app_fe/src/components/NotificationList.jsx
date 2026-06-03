import React from 'react';
import { Box, Typography } from '@mui/material';
import NotificationCard from './NotificationCard';
import { SentimentDissatisfied } from '@mui/icons-material';

const NotificationList = ({ notifications, viewedIds, onView }) => {
  if (notifications.length === 0) {
    return (
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        py: 10,
        textAlign: 'center',
        bgcolor: 'rgba(0,0,0,0.01)',
        borderRadius: 4,
        border: '2px dashed rgba(0,0,0,0.05)'
      }}>
        <SentimentDissatisfied sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
          No Notifications Found
        </Typography>
        <Typography variant="body2" color="text.disabled">
          We couldn't find any notifications matching your criteria.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {notifications.map((n) => (
        <NotificationCard 
          key={n.id} 
          notification={n} 
          isViewed={viewedIds.includes(n.id)} 
          onView={onView} 
        />
      ))}
    </Box>
  );
};

export default NotificationList;
