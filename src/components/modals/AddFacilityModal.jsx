import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useParking } from '../../context/ParkingContext';

export const AddFacilityModal = ({ isOpen, onClose }) => {
  const { addFacility } = useParking();
  const [formData, setFormData] = useState({
    name: '',
    code: 'P-G',
    type: 'Mixed',
    location: 'West Campus',
    capacity: 250,
    hourlyRate: '$2.00/hr'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    addFacility(formData);
    setFormData({
      name: '',
      code: 'P-G',
      type: 'Mixed',
      location: 'West Campus',
      capacity: 250,
      hourlyRate: '$2.00/hr'
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Parking Facility"
      subtitle="Register a new parking lot or garage structure"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Facility Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. West Campus Surface Lot"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Zone Code *</label>
            <input
              type="text"
              required
              placeholder="e.g. P-G"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Facility Classification *</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="Student">Student</option>
              <option value="Faculty">Faculty</option>
              <option value="Visitor">Visitor</option>
              <option value="Mixed">Mixed</option>
              <option value="Service">Service</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Campus Location *</label>
            <input
              type="text"
              required
              placeholder="e.g. West Campus (Near Dorms)"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Total Spaces Capacity *</label>
            <input
              type="number"
              required
              min="10"
              max="5000"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Rate Structure</label>
            <input
              type="text"
              placeholder="e.g. $2.00/hr or Permit Only"
              value={formData.hourlyRate}
              onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors text-center"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors text-center active:scale-[0.98]"
          >
            Add Facility
          </button>
        </div>
      </form>
    </Modal>
  );
};
