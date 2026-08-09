import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useParking } from '../../context/ParkingContext';

export const RecordViolationModal = ({ isOpen, onClose }) => {
  const { recordViolation, facilities } = useParking();
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    permitId: 'N/A',
    location: facilities[0]?.name || 'Student Lot A',
    violationType: 'Unauthorized Parking',
    reportedBy: 'Officer T. Jenkins (Security)',
    fineAmount: '$50',
    notes: ''
  });

  const violationFines = {
    'Unauthorized Parking': '$50',
    'Expired Permit': '$35',
    'Wrong Zone': '$40',
    'Blocking Access': '$60',
    'Reserved Space Violation': '$50',
    'Fire Lane Violation': '$150'
  };

  const handleTypeChange = (type) => {
    setFormData(prev => ({
      ...prev,
      violationType: type,
      fineAmount: violationFines[type] || '$45'
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.vehicleNumber) return;
    recordViolation(formData);
    setFormData({
      vehicleNumber: '',
      permitId: 'N/A',
      location: facilities[0]?.name || 'Student Lot A',
      violationType: 'Unauthorized Parking',
      reportedBy: 'Officer T. Jenkins (Security)',
      fineAmount: '$50',
      notes: ''
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record Parking Violation"
      subtitle="Log non-compliant parking incidents & issue administrative fine"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Vehicle License Plate *</label>
            <input
              type="text"
              required
              placeholder="e.g. NVU-9021"
              value={formData.vehicleNumber}
              onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-rose-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Associated Permit ID (Optional)</label>
            <input
              type="text"
              placeholder="e.g. PRM-2026-014 or N/A"
              value={formData.permitId}
              onChange={(e) => setFormData({ ...formData, permitId: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Violation Category *</label>
            <select
              value={formData.violationType}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:ring-2 focus:ring-rose-500 outline-none"
            >
              <option value="Unauthorized Parking">Unauthorized Parking</option>
              <option value="Expired Permit">Expired Permit</option>
              <option value="Wrong Zone">Wrong Zone</option>
              <option value="Blocking Access">Blocking Access</option>
              <option value="Reserved Space Violation">Reserved Space Violation</option>
              <option value="Fire Lane Violation">Fire Lane Violation</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Location *</label>
            <select
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {facilities.map(f => (
                <option key={f.id} value={f.name}>{f.name} ({f.code})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Reported By *</label>
            <input
              type="text"
              required
              value={formData.reportedBy}
              onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Calculated Fine</label>
            <input
              type="text"
              readOnly
              value={formData.fineAmount}
              className="w-full px-3 py-2 border border-slate-200 bg-slate-100 rounded-lg text-xs font-bold text-rose-700 outline-none cursor-not-allowed"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Violation Details / Notes</label>
          <textarea
            rows="2"
            placeholder="e.g. Vehicle parked across two stalls in emergency access zone..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors"
          >
            Log Violation
          </button>
        </div>
      </form>
    </Modal>
  );
};
