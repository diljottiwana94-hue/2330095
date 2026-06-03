import React, { useState, useEffect, useMemo } from 'react';
import { Box, Typography, CircularProgress, Alert, Paper } from '@mui/material';
import NotificationList from '../components/NotificationList';
import FilterBar from '../components/FilterBar';
import { fetchNotifications, getPriorityItems, markAsViewed, getViewedIds, getNotificationStats } from '../services/notificationService';
import { Log } from '../../../logging-middleware/logger';
import { AutoAwesome } from '@mui/icons-material';

const PriorityInbox = ({ searchQuery, setUnreadCount }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('All');
  const [topN, setTopN] = useState(10);
  const [viewedIds, setViewedIds] = useState([]);

  useEffect(() => {
    loadPriorityData();
  }, [topN]);

  const loadPriorityData = async () => {
    try {
      setLoading(true);
      setError(null);
      await Log(null, 'INFO', 'notification_app_fe', `PriorityInbox: Loading Top ${topN} items`);
      const data = await fetchNotifications();
      const prioritized = getPriorityItems(data, topN);
      setNotifications(prioritized);
      const viewed = getViewedIds();
      setViewedIds(viewed);
      const stats = getNotificationStats(data, viewed);
      setUnreadCount(stats.unread);
      await Log(null, 'INFO', 'notification_app_fe', `PriorityInbox: Successfully ranked top ${prioritized.length} items`);
    } catch (err) {
      setError('The priority engine encountered an error. Please try again later.');
      await Log(err.stack, 'ERROR', 'notification_app_fe', `PriorityInbox Failure: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (id) => {
    markAsViewed(id);
    const updatedViewed = getViewedIds();
    setViewedIds(updatedViewed);
    fetchNotifications().then(data => {
      const stats = getNotificationStats(data, updatedViewed);
      setUnreadCount(stats.unread);
    });
    await Log(null, 'INFO', 'notification_app_fe', `User Action: Viewed priority item ${id}`);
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

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 10, flexGrow: 1 }}>
        <CircularProgress color="secondary" size={60} thickness={4} />
        <Typography sx={{ mt: 2, color: 'text.secondary', fontWeight: 600 }}>
          Ranking critical notifications...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <AutoAwesome color="secondary" sx={{ fontSize: 40 }} />
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary', letterSpacing: '-0.02em' }}>
            Priority Inbox
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Ranked by critical type (Placement &gt; Result &gt; Event) and recency.
          </Typography>
        </Box>
      </Box>

      <Paper sx={{ 
        p: { xs: 2, md: 3 }, 
        borderRadius: 4, 
        boxShadow: '0 8px 32px rgba(156, 39, 176, 0.08)', 
        border: '1px solid', 
        borderColor: 'rgba(156, 39, 176, 0.1)',
        bgcolor: 'background.paper'
      }}>
        <FilterBar 
          filterType={filterType} 
          onFilterChange={async (val) => {
            setFilterType(val);
            await Log(null, 'INFO', 'notification_app_fe', `User Action: Priority filter changed to ${val}`);
          }}
          topN={topN}
          onTopNChange={async (val) => {
            setTopN(val);
            await Log(null, 'INFO', 'notification_app_fe', `User Action: Changed Top N to ${val}`);
          }}
          showTopN={true}
        />

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        <NotificationList 
          notifications={filteredData} 
          viewedIds={viewedIds} 
          onView={handleView} 
        />

        {filteredData.length === 0 && !error && (
          <Box sx={{ py: 4, textAlign: 'center' }}>
            <Typography variant="body1" color="text.secondary">
              No priority notifications found matching your search.
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default PriorityInbox;
