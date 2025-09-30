// src/hooks/useUnreadCounts.js

import { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:2000";

export function useUnreadCounts() {
  const [users, setUsers] = useState([]);
  const [messageCounts, setMessageCounts] = useState({});
  const [selectedUserId, setSelectedUserId] = useState(null);
  const currentUserId = localStorage.getItem("userId");

  const idStr = (v) => (v ? String(v) : "");

  // Fetch users list for chat (excluding current user)
  useEffect(() => {
    if (!currentUserId) return;
    let mounted = true;

    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/messages/users`);
        const otherUsers = res.data.filter(u => idStr(u._id) !== idStr(currentUserId));
        if (mounted) setUsers(otherUsers);
      } catch (err) {
        console.error("useUnreadCounts: error fetching users", err);
      }
    };

    fetchUsers();

    return () => {
      mounted = false;
    };
  }, [currentUserId]);

  // Calculate unread counts
  useEffect(() => {
    if (!currentUserId || users.length === 0) return;
    let mounted = true;

    const calc = async () => {
      try {
        const lastSeenMap = JSON.parse(localStorage.getItem("lastSeen") || "{}");

        const pairs = await Promise.all(
          users.map(async (u) => {
            try {
              const res = await axios.get(`${API_BASE}/api/messages`, {
                params: { user1: currentUserId, user2: u._id }
              });
              const msgs = res.data || [];
              const lastSeen = lastSeenMap[u._id] || 0;
              const unread = msgs.filter(m => {
                const senderId = idStr(m.sender?._id ?? m.sender);
                const created = m.createdAt ? new Date(m.createdAt).getTime() : 0;
                return (
                  senderId === idStr(u._id) &&
                  created > lastSeen &&
                  idStr(selectedUserId) !== idStr(u._id)
                );
              }).length;
              return [u._id, unread];
            } catch (e) {
              return [u._id, 0];
            }
          })
        );

        if (!mounted) return;
        const obj = Object.fromEntries(pairs);
        setMessageCounts(obj);

      } catch (err) {
        console.error("useUnreadCounts: error calculating unread", err);
      }
    };

    // initial
    calc();
    // poll every few seconds
    const interval = setInterval(calc, 5000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [users, currentUserId, selectedUserId]);

  return { messageCounts, selectedUserId, setSelectedUserId };
}
