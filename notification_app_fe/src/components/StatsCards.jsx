import React from 'react';
import { Grid, Card, CardContent, Typography, Box, alpha } from '@mui/material';
import { Notifications, School, Event, Work, MarkEmailUnread } from '@mui/icons-material';

const StatCard = ({ title, value, icon, color }) => (
  <Card 
    elevation={0}
    sx={{ 
      height: '100%', 
      borderRadius: 4,
      border: '1px solid',
      borderColor: 'divider',
      background: (theme) => `linear-gradient(135deg, #fff 0%, ${alpha(theme.palette[color].light, 0.1)} 100%)`,
      transition: 'transform 0.2s',
      '&:hover': { transform: 'scale(1.02)' }
    }}
  >
    <CardContent sx={{ p: 2.5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ 
          bgcolor: (theme) => alpha(theme.palette[color].main, 0.1), 
          p: 1.5, 
          borderRadius: 3, 
          display: 'flex', 
          color: `${color}.main` 
        }}>
          {React.cloneElement(icon, { fontSize: 'medium' })}
        </Box>
        <Box>
          <Typography color="text.secondary" variant="caption" sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {title}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5, color: 'text.primary' }}>
            {value}
          </Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const StatsCards = ({ stats }) => {
  const items = [
    { title: 'Overview', value: stats.total, icon: <Notifications />, color: 'primary' },
    { title: 'Placements', value: stats.placements, icon: <Work />, color: 'error' },
    { title: 'Results', value: stats.results, icon: <School />, color: 'warning' },
    { title: 'Events', value: stats.events, icon: <Event />, color: 'info' },
    { title: 'Unread', value: stats.unread, icon: <MarkEmailUnread />, color: 'success' },
  ];

  return (
    <Grid container spacing={2.5} sx={{ mb: 4 }}>
      {items.map((item) => (
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }} key={item.title}>
          <StatCard {...item} />
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;
