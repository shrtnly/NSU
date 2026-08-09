import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { Settings as SettingsIcon, Save, Shield, Bell, Lock, Sliders, Building2, CheckCircle2 } from 'lucide-react';

export const Settings = () => {
  const { addToast } = useParking();
  const [activeTab, setActiveTab] = useState('general');

  const [settings, setSettings] = useState({
    universityName: 'North Valley University',
    systemName: 'Campus Parking Management Information System (CPMS)',
    maxReservationDuration: '8',
    visitorParkingLimit: '4',
    permitExpiryReminder: '14',
    violationGracePeriod: '15',
    autoExpireVisitors: true,
    enableLprIntegration: true,
    emailAlertsEnabled: true,
    maintenanceMode: false
  });

  const handleSave = (e) => {
    e.preventDefault();
    addToast('Settings Saved', 'CPMS system configuration updated successfully.', 'success');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">System Settings & Rules</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Configure campus parking operational parameters, enforcement rules, notifications, and administrative defaults.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* SETTINGS TABS & FORM CONTAINER */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col md:flex-row">
        {/* SIDEBAR TABS */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-4 space-y-1">
          {[
            { id: 'general', label: 'General Settings', icon: Building2 },
            { id: 'rules', label: 'Parking Rules', icon: Sliders },
            { id: 'permits', label: 'Permit Policy', icon: Shield },
            { id: 'notifications', label: 'Alert Preferences', icon: Bell },
            { id: 'roles', label: 'User Roles & Access', icon: Lock }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SETTINGS CONTENT FORM */}
        <div className="flex-1 p-6">
          <form onSubmit={handleSave} className="space-y-6">
            {activeTab === 'general' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">General University System Configuration</h3>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">University Name</label>
                  <input
                    type="text"
                    value={settings.universityName}
                    onChange={(e) => setSettings({ ...settings, universityName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Parking Management Information System Title</label>
                  <input
                    type="text"
                    value={settings.systemName}
                    onChange={(e) => setSettings({ ...settings, systemName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">System Maintenance Mode</h4>
                    <p className="text-[11px] text-slate-500">Temporarily restrict public reservation access for system upgrades.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.maintenanceMode}
                    onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                </div>
              </div>
            )}

            {activeTab === 'rules' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Campus Operational Rules & Limits</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Maximum Reservation Duration (Hours)</label>
                    <input
                      type="number"
                      value={settings.maxReservationDuration}
                      onChange={(e) => setSettings({ ...settings, maxReservationDuration: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Visitor Pass Duration Limit (Hours)</label>
                    <input
                      type="number"
                      value={settings.visitorParkingLimit}
                      onChange={(e) => setSettings({ ...settings, visitorParkingLimit: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Permit Expiry Advance Warning (Days)</label>
                    <input
                      type="number"
                      value={settings.permitExpiryReminder}
                      onChange={(e) => setSettings({ ...settings, permitExpiryReminder: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Violation Grace Period (Minutes)</label>
                    <input
                      type="number"
                      value={settings.violationGracePeriod}
                      onChange={(e) => setSettings({ ...settings, violationGracePeriod: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Auto-Expire Visitor Passes</h4>
                    <p className="text-[11px] text-slate-500">Automatically mark passes as expired when departure time passes.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.autoExpireVisitors}
                    onChange={(e) => setSettings({ ...settings, autoExpireVisitors: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                </div>
              </div>
            )}

            {activeTab === 'permits' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Permit Regulations & Issuance Policies</h3>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Student Standard Permit Yearly Fee</span>
                    <span className="font-bold text-slate-900">$120.00 / year</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Faculty Executive Reserved Spot Fee</span>
                    <span className="font-bold text-slate-900">$350.00 / year</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>EV Charging Station Add-On Pass</span>
                    <span className="font-bold text-slate-900">$75.00 / year</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Automated Notifications & LPR Alerts</h3>

                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Email Alerts to Parking Security</h4>
                    <p className="text-[11px] text-slate-500">Dispatch immediate emails for critical fire lane violations.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.emailAlertsEnabled}
                    onChange={(e) => setSettings({ ...settings, emailAlertsEnabled: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Automated LPR Camera Feed Integration</h4>
                    <p className="text-[11px] text-slate-500">Simulate continuous license plate scanning at gate barriers.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.enableLprIntegration}
                    onChange={(e) => setSettings({ ...settings, enableLprIntegration: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                </div>
              </div>
            )}

            {activeTab === 'roles' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">System User Role Permissions</h3>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900">Parking Administrator</span>
                      <p className="text-[10px] text-slate-500">Full system access: permits, violations, pricing, settings.</p>
                    </div>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 font-bold rounded text-[10px]">Full Access</span>
                  </div>
                  <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900">Campus Security Officer</span>
                      <p className="text-[10px] text-slate-500">Log violations, issue guest passes, check vehicle plates.</p>
                    </div>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 font-bold rounded text-[10px]">Enforcement</span>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                Save Settings
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
