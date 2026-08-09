import React, { useState } from 'react';
import { useParking } from '../../context/ParkingContext';
import { Search, Bell, User, Plus, Menu, X, Check, ShieldAlert, CheckCircle2, ChevronDown, Globe, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Header = ({ mobileOpen, setMobileOpen }) => {
  const { unreadNotificationsCount, notifications, markNotificationRead, markAllNotificationsRead, openModal, setIsSearchOpen, currentUser, logout } = useParking();
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [quickActionOpen, setQuickActionOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'AM';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
      {/* LEFT: Mobile Menu Toggle & Global Search Trigger */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 max-w-xl">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-600 hover:text-slate-900 active:scale-95 hover:bg-slate-100 rounded-xl md:hidden transition-colors shrink-0"
          aria-label="Toggle Navigation Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Global Search Bar Button */}
        <div
          onClick={() => setIsSearchOpen(true)}
          className="w-full flex items-center gap-2 px-3 py-2 bg-slate-100/80 hover:bg-slate-100 text-slate-500 rounded-xl text-xs font-medium cursor-pointer border border-slate-200/60 transition-all shadow-2xs group"
        >
          <Search className="w-4 h-4 text-slate-400 shrink-0 group-hover:text-blue-600 transition-colors" />
          <span className="truncate hidden sm:inline">Search NVU CPMS (Users, Permits, Vehicles)...</span>
          <span className="truncate inline sm:hidden text-slate-500">Search CPMS...</span>
          <kbd className="hidden sm:inline-block ml-auto px-2 py-0.5 text-[10px] font-semibold text-slate-400 bg-white rounded border border-slate-200 shadow-2xs">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* RIGHT: Quick Action, Notifications, Profile */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {/* QUICK ACTIONS DROPDOWN */}
        <div className="relative">
          <button
            onClick={() => setQuickActionOpen(!quickActionOpen)}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white rounded-xl text-xs font-bold shadow-xs transition-all"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">New Action</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-80 shrink-0" />
          </button>

          {quickActionOpen && (
            <div
              className="absolute right-0 mt-2 w-48 sm:w-52 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-2 z-50 animate-fadeIn"
              onClick={() => setQuickActionOpen(false)}
            >
              <button
                onClick={() => openModal('permit')}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                + Issue Permit
              </button>
              <button
                onClick={() => openModal('reservation')}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                + Make Reservation
              </button>
              <button
                onClick={() => openModal('visitor')}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                + Register Visitor Pass
              </button>
              <button
                onClick={() => openModal('service')}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                + Grant Service Access
              </button>
            </div>
          )}
        </div>

        {/* NOTIFICATIONS DROPDOWN */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
            aria-label="View Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
            )}
          </button>

          {notifDropdownOpen && (
            <div className="fixed inset-x-3 top-14 sm:absolute sm:top-auto sm:left-auto sm:right-0 mt-2 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 z-50 animate-fadeIn">
              <div className="flex items-center justify-between px-4 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900">Notifications</h4>
                  {unreadNotificationsCount > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-700 rounded-full">
                      {unreadNotificationsCount} unread
                    </span>
                  )}
                </div>
                <button
                  onClick={markAllNotificationsRead}
                  className="text-[11px] text-blue-600 hover:underline font-semibold"
                >
                  Mark all read
                </button>
              </div>

              <div className="max-h-64 sm:max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.slice(0, 5).map(n => (
                  <div
                    key={n.id}
                    onClick={() => {
                      markNotificationRead(n.id);
                      navigate('/notifications');
                      setNotifDropdownOpen(false);
                    }}
                    className={`p-3.5 hover:bg-slate-50 cursor-pointer transition-colors flex items-start gap-3 ${
                      !n.read ? 'bg-blue-50/40' : ''
                    }`}
                  >
                    <div className="shrink-0 mt-0.5">
                      {n.category === 'Critical' ? (
                        <ShieldAlert className="w-4 h-4 text-rose-600" />
                      ) : n.category === 'Warning' ? (
                        <ShieldAlert className="w-4 h-4 text-amber-600" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h5 className="text-xs font-bold text-slate-900 truncate">{n.title}</h5>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-1">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 px-4 border-t border-slate-100 text-center">
                <button
                  onClick={() => {
                    navigate('/notifications');
                    setNotifDropdownOpen(false);
                  }}
                  className="text-xs text-blue-600 font-bold hover:underline"
                >
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* USER PROFILE AVATAR & LOGOUT */}
        <div className="flex items-center gap-1.5 sm:gap-2 pl-1.5 sm:pl-2 border-l border-slate-200">
          <div
            onClick={() => navigate('/settings')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              {getInitials(currentUser?.name)}
            </div>
            <span className="hidden lg:inline-block text-xs font-bold text-slate-800">
              {currentUser?.name || 'Alex Morgan'}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="p-1.5 sm:p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
