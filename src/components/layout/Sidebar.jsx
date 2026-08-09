import React from 'react';
import { NavLink } from 'react-router-dom';
import { useParking } from '../../context/ParkingContext';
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
  Info
} from 'lucide-react';

export const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { unreadNotificationsCount, activeViolationsCount, todayReservationsCount, openModal } = useParking();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/facilities', label: 'Parking Facilities', icon: Building2 },
    { path: '/availability', label: 'Availability', icon: PieChart, highlight: true },
    { path: '/permits', label: 'Permits', icon: Shield },
    { path: '/reservations', label: 'Reservations', icon: CalendarDays, badge: todayReservationsCount },
    { path: '/violations', label: 'Violations', icon: AlertTriangle, badge: activeViolationsCount, badgeColor: 'bg-rose-500 text-white' },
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
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-300 ease-in-out md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* LOGO AREA */}
        <div className="p-5 border-b border-slate-800/80 bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center font-black text-white text-lg tracking-wider shadow-md shadow-blue-950">
              NVU
            </div>
            <div>
              <h1 className="font-bold text-white text-sm tracking-tight leading-tight">North Valley University</h1>
              <p className="text-[11px] text-blue-400 font-medium">Campus Parking Management</p>
            </div>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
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
        <div className="p-3.5 border-t border-slate-800/80 bg-slate-950/60 space-y-3">
          <div
            onClick={() => openModal('about')}
            className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between text-[10px] uppercase font-bold text-blue-400 tracking-wider">
              <span>Implementation Phase 1</span>
              <Info className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <p className="text-[11px] font-semibold text-slate-200 mt-1 leading-tight">
              Digital Parking Operations & Availability Management
            </p>
            <div className="mt-2 text-[10px] text-amber-300/90 font-medium inline-block bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/50">
              Prototype / Academic Demo
            </div>
          </div>

          {/* USER PROFILE */}
          <div className="flex items-center gap-3 pt-1">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center justify-center font-bold text-xs">
              AM
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-white truncate">Alex Morgan</h4>
              <p className="text-[10px] text-slate-400 truncate">Parking Administrator</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
