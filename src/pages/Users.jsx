import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Users as UsersIcon, Plus, Search, Filter, Mail, Shield, Activity } from 'lucide-react';

export const Users = () => {
  const { users, openModal } = useParking();
  const [search, setSearch] = useState('');
  const [userTypeFilter, setUserTypeFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const departments = Array.from(new Set(users.map(u => u.department)));

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.id.toLowerCase().includes(search.toLowerCase()) ||
                          u.name.toLowerCase().includes(search.toLowerCase()) ||
                          u.email.toLowerCase().includes(search.toLowerCase()) ||
                          u.permit.toLowerCase().includes(search.toLowerCase());
    const matchesType = userTypeFilter === 'All' || u.userType === userTypeFilter;
    const matchesDept = departmentFilter === 'All' || u.department === departmentFilter;
    return matchesSearch && matchesType && matchesDept;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">User Account Directory</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage university parking system user profiles across students, faculty, staff, administrators, and guest accounts.
          </p>
        </div>
        <button
          onClick={() => openModal('user')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add User Account</span>
        </button>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search user name, email, user ID or permit ID..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={userTypeFilter}
            onChange={(e) => setUserTypeFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All User Types</option>
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
            <option value="Staff">Staff</option>
            <option value="Administrator">Administrator</option>
            <option value="Visitor">Visitor</option>
            <option value="Contractor">Contractor</option>
          </select>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Departments</option>
            {departments.map((dept, i) => (
              <option key={i} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[700px] text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 whitespace-nowrap">User ID</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Full Name</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Email Address</th>
                <th className="py-3.5 px-4 whitespace-nowrap">User Type</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Department / Unit</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Assigned Permit</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Last Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-8 text-center text-slate-400">
                    No user accounts match your search query.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{u.id}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{u.name}</td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{u.email}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                        {u.userType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{u.department}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800 whitespace-nowrap">{u.permit}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusBadge status={u.status} />
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">{u.lastActivity}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
