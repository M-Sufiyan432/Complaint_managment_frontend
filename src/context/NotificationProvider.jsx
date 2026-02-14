import { useState, useCallback, useEffect } from "react";
import { NotificationContext } from "./NotificationContext";
import { notificationService } from "../services/notificationService";
import { useSelector } from "react-redux";

export const NotificationProvider = ({ children }) => {
  const { userData, authChecked } = useSelector((state) => state.user);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // ✅ ALWAYS define hooks
  const fetchNotifications = useCallback(async () => {
    if (!userData) return; // 🔒 guard INSIDE callback

    try {
      setLoading(true);
      const data = await notificationService.getNotifications();
      const list = Array.isArray(data) ? data : [];

      setNotifications(list);
      setUnreadCount(list.filter((n) => !n.is_read).length);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setLoading(false);
    }
  }, [userData]);

  // ✅ Auth-aware effect
  useEffect(() => {
    if (!authChecked) return;

    if (!userData) {
      // logged out → clear notifications
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    fetchNotifications();
  }, [authChecked, userData, fetchNotifications]);

  const markAsRead = async (id) => {
    if (!userData) return;

    try {
      await notificationService.markAsRead(id);

      setNotifications((prev) =>
        prev.map((n) =>
          n.id === id ? { ...n, is_read: true } : n
        )
      );

      setUnreadCount((prev) => Math.max(prev - 1, 0));
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    if (!userData) return;

    try {
      await notificationService.markAllAsRead();

      setNotifications((prev) =>
        prev.map((n) => ({ ...n, is_read: true }))
      );

      setUnreadCount(0);
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        loading,
        refresh: fetchNotifications,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
