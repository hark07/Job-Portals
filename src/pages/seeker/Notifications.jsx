import { useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../../utils/seekerStorage";

export default function Notifications() {
  const { user } = useAuth();
  const [items, setItems] = useState(() => getNotifications(user.id));

  const handleRead = (id) => {
    markNotificationRead(user.id, id);
    setItems(getNotifications(user.id));
  };

  const handleReadAll = () => {
    markAllNotificationsRead(user.id);
    setItems(getNotifications(user.id));
  };

  const unreadCount = items.filter((item) => !item.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="mt-1 text-sm text-gray-500">
            You have {unreadCount} unread notification(s).
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleReadAll}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:underline"
          >
            <CheckCheck size={17} /> Mark all as read
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {items.length ? (
          <div className="divide-y divide-gray-100">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => handleRead(item.id)}
                className={`flex w-full gap-4 p-5 text-left transition hover:bg-gray-50 ${
                  item.read ? "bg-white" : "bg-primary-50/40"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <Bell size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    {!item.read && (
                      <span className="h-2 w-2 rounded-full bg-primary-600" />
                    )}
                  </div>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    {item.message}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(item.date).toLocaleString()}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-sm text-gray-500">
            You don't have any notifications.
          </div>
        )}
      </div>
    </div>
  );
}
