import React from 'react';
import { useParking } from '../../context/ParkingContext';
import { Search, User, Shield, Calendar, AlertTriangle, UserCheck, Building2, ArrowRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SearchModal = ({ isOpen, onClose }) => {
  const { searchQuery, setSearchQuery, getSearchResults } = useParking();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const results = getSearchResults();
  const totalResults =
    results.users.length +
    results.permits.length +
    results.reservations.length +
    results.violations.length +
    results.visitors.length +
    results.facilities.length;

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4 animate-fadeIn">
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Search Bar Input */}
        <div className="relative flex items-center border-b border-slate-200 px-4 py-3 bg-slate-50/70">
          <Search className="w-5 h-5 text-slate-400 shrink-0 ml-1" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employees, students, permits, vehicles, reservations, violations..."
            className="w-full pl-3 pr-10 py-2 bg-transparent text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Results */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!searchQuery.trim() && (
            <div className="text-center py-8 text-slate-400 text-xs">
              Type at least 2 characters to search across all NVU CPMS records.
            </div>
          )}

          {searchQuery.trim() && totalResults === 0 && (
            <div className="text-center py-8">
              <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">No records found matching "{searchQuery}"</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for a name, permit ID, vehicle plate, or lot name.</p>
            </div>
          )}

          {/* Users */}
          {results.users.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-600" /> Users ({results.users.length})
              </h4>
              <div className="space-y-1.5">
                {results.users.slice(0, 4).map((u) => (
                  <div
                    key={u.id}
                    onClick={() => handleNavigate('/users')}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800">{u.name}</span>
                      <span className="text-xs text-slate-400 ml-2">({u.userType} • {u.department})</span>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Permits */}
          {results.permits.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-600" /> Permits ({results.permits.length})
              </h4>
              <div className="space-y-1.5">
                {results.permits.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleNavigate('/permits')}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800">{p.id}</span>
                      <span className="text-xs text-slate-500 ml-2">• {p.applicant} ({p.vehicleNumber})</span>
                      <p className="text-xs text-slate-400">{p.zone} • Expires {p.expiryDate}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded font-semibold ${p.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reservations */}
          {results.reservations.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Reservations ({results.reservations.length})
              </h4>
              <div className="space-y-1.5">
                {results.reservations.slice(0, 4).map((r) => (
                  <div
                    key={r.id}
                    onClick={() => handleNavigate('/reservations')}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800">{r.id}</span>
                      <span className="text-xs text-slate-500 ml-2">• {r.user}</span>
                      <p className="text-xs text-slate-400">{r.facility} ({r.spotCode}) • {r.startTime}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Violations */}
          {results.violations.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" /> Violations ({results.violations.length})
              </h4>
              <div className="space-y-1.5">
                {results.violations.slice(0, 4).map((v) => (
                  <div
                    key={v.id}
                    onClick={() => handleNavigate('/violations')}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-rose-700">{v.id} - {v.violationType}</span>
                      <p className="text-xs text-slate-500">Plate: {v.vehicleNumber} • {v.location}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-800">{v.fineAmount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Visitors */}
          {results.visitors.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-amber-600" /> Visitors ({results.visitors.length})
              </h4>
              <div className="space-y-1.5">
                {results.visitors.slice(0, 4).map((vis) => (
                  <div
                    key={vis.id}
                    onClick={() => handleNavigate('/visitors')}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800">{vis.visitorName}</span>
                      <span className="text-xs text-slate-500 ml-2">Host: {vis.hostEmployee}</span>
                      <p className="text-xs text-slate-400">Plate: {vis.vehicleNumber} • Zone: {vis.parkingZone}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Facilities */}
          {results.facilities.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-slate-600" /> Parking Facilities ({results.facilities.length})
              </h4>
              <div className="space-y-1.5">
                {results.facilities.slice(0, 4).map((f) => (
                  <div
                    key={f.id}
                    onClick={() => handleNavigate('/facilities')}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800">{f.name} ({f.code})</span>
                      <p className="text-xs text-slate-500">{f.capacity} total • {f.available} available</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>Press ESC or click backdrop to exit</span>
          <button onClick={onClose} className="text-slate-600 font-medium hover:underline">Close</button>
        </div>
      </div>
    </div>
  );
};
