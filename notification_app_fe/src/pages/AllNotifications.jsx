import React, { useState, useEffect, useMemo } from 'react';
import { Box, Typography, CircularProgress, Alert, Paper } from '@mui/material';
import NotificationList from '../components/NotificationList';
import FilterBar from '../components/FilterBar';
import StatsCards from '../components/StatsCards';
import PaginationControl from '../components/PaginationControl';
import { fetchNotifications, markAsViewed, getViewedIds, getNotificationStats } from '../services/notificationService';
import { Log } from '../../../logging-middleware/logger';

const AllNotifications = ({ searchQuery, setUnreadCount }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('All');
  const [page, setPage] = useState(1);
  const [viewedIds, setViewedIds] = useState([]);
  const itemsPerPage = 6;

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      await Log(null, 'INFO', 'notification_app_fe', 'AllNotifications: Initializing data load');
      
      const data = await fetchNotifications();
      setNotifications(data);
      
      const viewed = getViewedIds();
      setViewedIds(viewed);
      
      const stats = getNotificationStats(data, viewed);
      setUnreadCount(stats.unread);
      
      await Log(null, 'INFO', 'notification_app_fe', `AllNotifications: Loaded ${data.length} items`);
    } catch (err) {
      setError('Failed to load notifications from the campus server.');
      await Log(err.stack, 'ERROR', 'notification_app_fe', `AllNotifications Load Failure: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (id) => {
    markAsViewed(id);
    const updatedViewed = getViewedIds();
    setViewedIds(updatedViewed);
    
    const stats = getNotificationStats(notifications, updatedViewed);
    setUnreadCount(stats.unread);
    
    await Log(null, 'INFO', 'notification_app_fe', `User Action: Viewed notification ${id}`);
  };

  const filteredData = useMemo(() => {
    return (notifications || []).filter(n => {
      const typeKey = (n.type || '').toLowerCase() === 'placement' ? 'placement' : n.type;
      const filterTarget = filterType === 'Placements Only' ? 'placement' : filterType === 'Results Only' ? 'Result' : 'Event';
      const matchesType = filterType === 'All' || typeKey === filterTarget;
      
      const title = n.title || n.Message || '';
      const description = n.description || '';
      const query = (searchQuery || '').toLowerCase();
      const matchesSearch = title.toLowerCase().includes(query) || 
                           description.toLowerCase().includes(query);
      
      return matchesType && matchesSearch;
    });
  }, [notifications, filterType, searchQuery]);

  const stats = useMemo(() => getNotificationStats(notifications, viewedIds), [notifications, viewedIds]);

  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 10, flexGrow: 1 }}>
        <CircularProgress size={60} thickness={4} />
        <Typography sx={{ mt: 2, color: 'text.secondary', fontWeight: 600 }}>
          Fetching campus updates...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: 'text.primary', letterSpacing: '-0.02em' }}>
          Campus Overview
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 500 }}>
          Real-time updates for placements, results, and events.
        </Typography>
      </Box>

      <StatsCards stats={stats} />

      <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid', borderColor: 'divider' }}>
        <FilterBar 
          filterType={filterType} 
          onFilterChange={async (val) => {
            setFilterType(val);
            setPage(1);
            await Log(null, 'INFO', 'notification_app_fe', `User Action: Changed filter to ${val}`);
          }} 
        />

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        <NotificationList 
          notifications={paginatedData} 
          viewedIds={viewedIds} 
          onView={handleView} 
        />

        <PaginationControl 
          count={Math.ceil(filteredData.length / itemsPerPage)} 
          page={page} 
          onChange={async (e, v) => {
            setPage(v);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            await Log(null, 'INFO', 'notification_app_fe', `User Action: Navigated to page ${v}`);
          }} 
          totalItems={filteredData.length}
          itemsPerPage={itemsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default AllNotifications;
