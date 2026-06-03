import axios from 'axios';
import { Log } from '../../../logging-middleware/logger';

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2NzZTE5MEBjZ2NqaGFuamVyaS5pbiIsImV4cCI6MTc4MDQ4MTE4OCwiaWF0IjoxNzgwNDgwMjg4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZmZiZTQzYmItZTdjOC00MTliLWFjMTMtMmFiOTNhMjdmZWY3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZGlsam90IHNpbmdoIiwic3ViIjoiNTY4NDQyZjItNGY0NS00YjQ1LWJiODctYjBhZGU4ZjExNDRlIn0sImVtYWlsIjoiMjNjc2UxOTBAY2djamhhbmplcmkuaW4iLCJuYW1lIjoiZGlsam90IHNpbmdoIiwicm9sbE5vIjoiMjMzMDA5NSIsImFjY2Vzc0NvZGUiOiJud3dzS3giLCJjbGllbnRJRCI6IjU2ODQ0MmYyLTRmNDUtNGI0NS1iYjg3LWIwYWRlOGYxMTQ0ZSIsImNsaWVudFNlY3JldCI6Im51VEN6RXZma0ZKQ3JVQ3IifQ.ogcZrD-YxcAANTuPLLdmghbN0-1DKHh6L4ddxtlp9Y4";
const API_URL = 'http://4.224.186.213/evaluation-service/notifications';

const apiClient = axios.create({
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },
});

const TYPE_WEIGHTS = {
  'placement': 3,
  'Result': 2,
  'Event': 1
};

const calculatePriorityScore = (notification) => {
  const type = notification.Type || notification.type || '';
  const typeKey = type.toLowerCase() === 'placement' ? 'placement' : type;
  const baseWeight = TYPE_WEIGHTS[typeKey] || 0;
  const timestamp = notification.Timestamp || notification.timestamp || new Date().toISOString();
  const timeFactor = new Date(timestamp).getTime();
  return (baseWeight * 1000000000000) + timeFactor;
};

export const fetchNotifications = async (params = {}) => {
  try {
    await Log(null, 'INFO', 'notification_app_fe', `Fetching notifications`);
    const response = await apiClient.get(API_URL, { params });
    const rawData = response.data.notifications || response.data || [];
    const data = Array.isArray(rawData) ? rawData : [];
    
    await Log(null, 'INFO', 'notification_app_fe', `Successfully fetched ${data.length} notifications`);
    return data.map(n => ({
      ...n,
      id: n.ID || n.id || Math.random().toString(36).substr(2, 9),
      type: n.Type || n.type || 'Event',
      title: n.Message || n.message || 'New Update',
      description: `New campus update regarding ${(n.Type || n.type || 'event').toLowerCase()}.`,
      timestamp: n.Timestamp || n.timestamp || new Date().toISOString(),
      priorityScore: calculatePriorityScore(n)
    }));
  } catch (error) {
    await Log(error.stack, 'ERROR', 'notification_app_fe', `Failed to fetch notifications: ${error.message}`);
    throw error;
  }
};

export const getPriorityItems = (notifications, topN = 10) => {
  return [...notifications]
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, topN);
};

export const markAsViewed = (id) => {
  const viewed = JSON.parse(localStorage.getItem('campus_viewed_ids') || '[]');
  if (!viewed.includes(id)) {
    viewed.push(id);
    localStorage.setItem('campus_viewed_ids', JSON.stringify(viewed));
    Log(null, 'INFO', 'notification_app_fe', `Notification ${id} marked as viewed`);
  }
};

export const getViewedIds = () => {
  return JSON.parse(localStorage.getItem('campus_viewed_ids') || '[]');
};

export const getNotificationStats = (notifications = [], viewedIds = []) => {
  return {
    total: notifications.length,
    placements: notifications.filter(n => (n.type || '').toLowerCase() === 'placement').length,
    results: notifications.filter(n => (n.type || '') === 'Result').length,
    events: notifications.filter(n => (n.type || '') === 'Event').length,
    unread: notifications.filter(n => !viewedIds.includes(n.id)).length,
  };
};
