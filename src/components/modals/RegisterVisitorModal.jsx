import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useParking } from '../../context/ParkingContext';

export const RegisterVisitorModal = ({ isOpen, onClose }) => {
  const { registerVisitor } = useParking();
  const [formData, setFormData] = useState({
    visitorName: '',
    phone: '',
    hostEmployee: 'Dr. Emily Carter',
    purpose: 'Curriculum Advisory Meeting',
    vehicleNumber: '',
    parkingZone: 'Visitor Lot C',
    arrivalTime: '10:30 AM',
    departureTime: '02:30 PM'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.visitorName || !formData.vehicleNumber) return;
    registerVisitor(formData);
    setFormData({
      visitorName: '',
      phone: '',
      hostEmployee: 'Dr. Emily Carter',
      purpose: 'Curriculum Advisory Meeting',
      vehicleNumber: '',
      parkingZone: 'Visitor Lot C',
      arrivalTime: '10:30 AM',
      departureTime: '02:30 PM'
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register Visitor Parking Pass"
      subtitle="Issue temporary campus visitor access pass"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Visitor Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Robert Smith"
              value={formData.visitorName}
              onChange={(e) => setFormData({ ...formData, visitorName: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
            <input
              type="tel"
              placeholder="+1 (555) 019-2834"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Host Faculty / Staff *</label>
            <input
              type="text"
              required
              placeholder="e.g. Dr. Emily Carter"
              value={formData.hostEmployee}
              onChange={(e) => setFormData({ ...formData, hostEmployee: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Purpose of Visit *</label>
            <input
              type="text"
              required
              placeholder="e.g. Guest Speaker / Endowment Meeting"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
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
              placeholder="e.g. NVU-4587"
              value={formData.vehicleNumber}
              onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Designated Visitor Zone *</label>
            <select
              value={formData.parkingZone}
              onChange={(e) => setFormData({ ...formData, parkingZone: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="Visitor Lot C">Visitor Lot C (Main Gate)</option>
              <option value="North Parking Garage">North Parking Garage (P-D)</option>
              <option value="South Parking Garage">South Parking Garage (P-E)</option>
              <option value="Faculty Lot B (VIP)">Faculty Lot B (VIP Pass)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Expected Arrival *</label>
            <input
              type="text"
              value={formData.arrivalTime}
              onChange={(e) => setFormData({ ...formData, arrivalTime: e.target.value })}
              className="w-full px-3 py-2.5 sm:py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Expected Departure *</label>
            <input
              type="text"
              value={formData.departureTime}
              onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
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
            Issue Visitor Pass
          </button>
        </div>
      </form>
    </Modal>
  );
};
