import { useState, useEffect } from 'react';
import axios from 'axios';
import { calculatePriority } from '../utils/priority';

const API_URL = 'http://localhost:5000/api/notifications';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [readIds, setReadIds] = useState(new Set());

  // Load read status from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('readNotifications');
      if (stored) {
        setReadIds(new Set(JSON.parse(stored)));
      }
    } catch (e) {
      console.error("Failed to load read notifications from local storage", e);
    }
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      const data = response.data || [];
      
      const processedData = data.map(notif => ({
        id: notif.id || notif.ID,
        type: notif.type || notif.Type,
        message: notif.message || notif.Message,
        timestamp: notif.timestamp || notif.Timestamp,
        priorityScore: calculatePriority({ 
          type: notif.type || notif.Type, 
          timestamp: notif.timestamp || notif.Timestamp 
        })
      }));
      setNotifications(processedData);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch notifications. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = (id) => {
    setReadIds(prev => {
      const newSet = new Set(prev);
      newSet.add(id);
      localStorage.setItem('readNotifications', JSON.stringify(Array.from(newSet)));
      return newSet;
    });
  };

  return { notifications, loading, error, readIds, markAsRead, fetchNotifications };
};
