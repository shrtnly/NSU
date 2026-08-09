import React from 'react';

const statusStyles = {
  // Operational Statuses
  Operational: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-600/10',
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-600/10',
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-600/10',
  Authorized: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-600/10',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-600/10',
  Success: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-600/10',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-600/10',

  // Pending / Warning Statuses
  Pending: 'bg-amber-50 text-amber-700 border-amber-200/60 ring-amber-600/10',
  'Under Review': 'bg-amber-50 text-amber-700 border-amber-200/60 ring-amber-600/10',
  Warning: 'bg-amber-50 text-amber-700 border-amber-200/60 ring-amber-600/10',
  Maintenance: 'bg-amber-50 text-amber-700 border-amber-200/60 ring-amber-600/10',
  Expected: 'bg-blue-50 text-blue-700 border-blue-200/60 ring-blue-600/10',

  // Danger / Critical / Expired
  Open: 'bg-rose-50 text-rose-700 border-rose-200/60 ring-rose-600/10',
  Critical: 'bg-rose-50 text-rose-700 border-rose-200/60 ring-rose-600/10',
  Expired: 'bg-rose-50 text-rose-700 border-rose-200/60 ring-rose-600/10',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-200 ring-slate-500/10',
  Suspended: 'bg-slate-100 text-slate-600 border-slate-200 ring-slate-500/10',
  Revoked: 'bg-rose-50 text-rose-700 border-rose-200/60 ring-rose-600/10',

  // Informational
  Information: 'bg-sky-50 text-sky-700 border-sky-200/60 ring-sky-600/10',
  'Checked Out': 'bg-slate-100 text-slate-600 border-slate-200 ring-slate-500/10',
  Inactive: 'bg-slate-100 text-slate-500 border-slate-200 ring-slate-500/10'
};

export const StatusBadge = ({ status, size = 'md', dot = true }) => {
  const style = statusStyles[status] || 'bg-slate-50 text-slate-700 border-slate-200 ring-slate-500/10';
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-semibold';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ring-1 ring-inset ${sizeClasses} ${style}`}>
      {dot && (
        <span className={`h-1.5 w-1.5 rounded-full ${
          ['Operational', 'Active', 'Confirmed', 'Authorized', 'Resolved', 'Success', 'Completed'].includes(status)
            ? 'bg-emerald-500'
            : ['Pending', 'Under Review', 'Warning', 'Maintenance', 'Expected'].includes(status)
            ? 'bg-amber-500'
            : ['Open', 'Critical', 'Expired', 'Revoked'].includes(status)
            ? 'bg-rose-500'
            : 'bg-slate-400'
        }`} />
      )}
      {status}
    </span>
  );
};
