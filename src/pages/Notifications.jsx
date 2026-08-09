import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Bell, ShieldAlert, AlertTriangle, CheckCircle2, Info, Check, Trash2, Filter } from 'lucide-react';

export const Notifications = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useParking();
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredNotifications = notifications.filter(n => {
    return filterCategory === 'All' || n.category === filterCategory;
  });

  const getIcon = (category) => {
    switch (category) {
      case 'Critical': return <ShieldAlert className="w-5 h-5 text-rose-600" />;
      case 'Warning': return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'Success': return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      default: return <Info className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Notification Center</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time automated alerts for parking capacity alerts, permit expirations, guest passes, and security flags.
          </p>
        </div>
        <button
          onClick={markAllNotificationsRead}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl shadow-xs transition-colors"
        >
          <Check className="w-4 h-4 text-emerald-600" />
          <span>Mark All as Read</span>
        </button>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-2 overflow-x-auto">
        {['All', 'Critical', 'Warning', 'Information', 'Success'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
              filterCategory === cat
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* NOTIFICATIONS LIST */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
        {filteredNotifications.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <Bell className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-sm font-semibold text-slate-700">No notifications found</p>
          </div>
        ) : (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-4 sm:p-5 flex items-start gap-4 hover:bg-slate-50 cursor-pointer transition-colors ${
                !n.read ? 'bg-blue-50/30' : ''
              }`}
            >
              <div className="shrink-0 mt-0.5 p-2 bg-slate-100 rounded-xl">
                {getIcon(n.category)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900">{n.title}</h4>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    )}
                  </div>
                  <span className="text-xs text-slate-400 font-medium shrink-0">{n.time}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                <div className="mt-2 flex items-center gap-2">
                  <StatusBadge status={n.category} size="sm" />
                  <span className="text-[10px] text-slate-400">Alert ID: {n.id}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
