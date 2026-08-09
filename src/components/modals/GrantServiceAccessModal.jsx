import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useParking } from '../../context/ParkingContext';

export const GrantServiceAccessModal = ({ isOpen, onClose }) => {
  const { grantServiceAccess } = useParking();
  const [formData, setFormData] = useState({
    company: '',
    driver: '',
    vehicleNumber: '',
    category: 'Maintenance',
    accessType: 'Routine Maintenance Clearance',
    authorizedZone: 'Service & Loading Zone',
    validFrom: '2026-08-09',
    validUntil: '2026-08-31'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.vehicleNumber) return;
    grantServiceAccess(formData);
    setFormData({
      company: '',
      driver: '',
      vehicleNumber: '',
      category: 'Maintenance',
      accessType: 'Routine Maintenance Clearance',
      authorizedZone: 'Service & Loading Zone',
      validFrom: '2026-08-09',
      validUntil: '2026-08-31'
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Grant Special Service Access"
      subtitle="Authorize vendor, contractor, or emergency vehicle entry"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Entity Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Apex Elevators Inc."
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Driver Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Gary Cole"
              value={formData.driver}
              onChange={(e) => setFormData({ ...formData, driver: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Vehicle License Plate *</label>
            <input
              type="text"
              required
              placeholder="e.g. APX-8821"
              value={formData.vehicleNumber}
              onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Vehicle Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="Maintenance">Maintenance</option>
              <option value="Security">Security</option>
              <option value="Emergency">Emergency</option>
              <option value="Delivery">Delivery</option>
              <option value="Contractor">Contractor</option>
              <option value="Utility">Utility</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Authorized Zones *</label>
            <input
              type="text"
              required
              placeholder="e.g. Service & Loading Zone / All Garages"
              value={formData.authorizedZone}
              onChange={(e) => setFormData({ ...formData, authorizedZone: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Access Description</label>
            <input
              type="text"
              placeholder="e.g. Chiller Plant Overhaul"
              value={formData.accessType}
              onChange={(e) => setFormData({ ...formData, accessType: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Valid From *</label>
            <input
              type="date"
              required
              value={formData.validFrom}
              onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Valid Until *</label>
            <input
              type="date"
              required
              value={formData.validUntil}
              onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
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
            Authorize Access
          </button>
        </div>
      </form>
    </Modal>
  );
};
