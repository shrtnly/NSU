import React from 'react';
import { NavLink } from 'react-router-dom';
import { useParking } from '../../context/ParkingContext';
import { NvuLogo } from '../common/NvuLogo';
import {
  LayoutDashboard,
  Building2,
  PieChart,
  Shield,
  CalendarDays,
  AlertTriangle,
  UserCheck,
  Truck,
  Users,
  BarChart3,
  Bell,
  Settings,
  Building,
  User,
  Info,
  X
} from 'lucide-react';

export const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { unreadNotificationsCount, todayReservationsCount, currentUser } = useParking();

  const getInitials = (name) => {
    if (!name) return 'AM';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/facilities', label: 'Parking Facilities', icon: Building2 },
    { path: '/availability', label: 'Availability', icon: PieChart, highlight: true },
    { path: '/permits', label: 'Permits', icon: Shield },
    { path: '/reservations', label: 'Reservations', icon: CalendarDays, badge: todayReservationsCount },
    { path: '/visitors', label: 'Visitors', icon: UserCheck },
    { path: '/service-access', label: 'Service Access', icon: Truck },
    { path: '/users', label: 'Users', icon: Users },
    { path: '/reports', label: 'Reports', icon: BarChart3 },
    { path: '/notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationsCount, badgeColor: 'bg-blue-500 text-white' },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-xs transition-opacity duration-300 md:hidden animate-fadeIn"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 md:w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800/80 shadow-2xl transition-transform duration-300 ease-in-out md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* LOGO AREA - Title & Subtitle removed on mobile version */}
        <div className="p-4 sm:p-5 border-b border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <NvuLogo className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
            <div className="hidden md:block">
              <h1 className="font-bold text-white text-sm tracking-tight leading-tight">North Valley University</h1>
              <p className="text-[11px] text-blue-400 font-medium">Campus Parking Management</p>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 text-slate-400 hover:text-white rounded-xl md:hidden bg-slate-800/60 hover:bg-slate-800 transition-colors"
            aria-label="Close Sidebar Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-3 md:py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-900/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60 active:bg-slate-800'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4.5 h-4.5 md:w-4 md:h-4 shrink-0 text-slate-300" />
                  <span className="text-xs sm:text-xs tracking-wide">{item.label}</span>
                </div>
                {item.badge > 0 && (
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-200'}`}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* IMPLEMENTATION PHASE BADGE & USER PROFILE */}
        <div className="p-3.5 border-t border-slate-800/80 bg-slate-950/60 space-y-3 shrink-0">
          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <div className="flex items-center justify-between text-[10px] uppercase font-bold text-blue-400 tracking-wider">
              <span>Implementation Phase 1</span>
              <Info className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <p className="text-[11px] font-semibold text-slate-300 mt-1 leading-tight">
              Digital Parking Operations & Availability Management
            </p>
          </div>

          {/* USER PROFILE */}
          <div className="flex items-center gap-3 pt-1">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/30 flex items-center justify-center font-bold text-xs shrink-0">
              {getInitials(currentUser?.name)}
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-white truncate">{currentUser?.name || 'Alex Morgan'}</h4>
              <p className="text-[10px] text-slate-400 truncate">{currentUser?.role || 'Parking Administrator'}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
