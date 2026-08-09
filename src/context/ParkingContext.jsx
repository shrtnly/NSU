import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialFacilities,
  initialPermits,
  initialReservations,
  initialViolations,
  initialVisitors,
  initialServiceAccess,
  initialUsers,
  initialNotifications,
  initialActivities,
  analyticsData
} from '../data/mockData';

const ParkingContext = createContext(null);

export const ParkingProvider = ({ children }) => {
  const [facilities, setFacilities] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_facilities');
    return saved ? JSON.parse(saved) : initialFacilities;
  });

  const [permits, setPermits] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_permits');
    return saved ? JSON.parse(saved) : initialPermits;
  });

  const [reservations, setReservations] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_reservations');
    return saved ? JSON.parse(saved) : initialReservations;
  });

  const [violations, setViolations] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_violations');
    return saved ? JSON.parse(saved) : initialViolations;
  });

  const [visitors, setVisitors] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_visitors');
    return saved ? JSON.parse(saved) : initialVisitors;
  });

  const [serviceAccess, setServiceAccess] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_service');
    return saved ? JSON.parse(saved) : initialServiceAccess;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('nvu_cpms_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activities, setActivities] = useState(initialActivities);
  const [toasts, setToasts] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Permission Guard Helper
  const checkAdminPermission = (actionDesc = 'approve or revoke actions') => {
    const role = currentUser?.role || currentUser?.userType || '';
    const isAdmin = role === 'Parking Administrator' || role === 'Admin' || role === 'Administrator';
    if (!isAdmin) {
      addToast(
        'Action Restricted (Read-Only Mode)',
        `Your demo role (${role || 'Guest'}) is not authorized to ${actionDesc}. Please sign in as Parking Administrator (Alex Morgan) to perform administrative actions.`,
        'warning'
      );
      return false;
    }
    return true;
  };

  // Auth Handlers
  const login = (email, password, demoRole = null) => {
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    let userObj;
    if (existing) {
      userObj = { ...existing };
      if (demoRole) userObj.role = demoRole;
      else if (!userObj.role) userObj.role = userObj.userType || 'Student';
    } else {
      const nameParts = email.split('@')[0].split('.');
      const formattedName = nameParts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
      userObj = {
        id: `USR-${Math.floor(Math.random() * 900) + 100}`,
        name: formattedName || 'Demo User',
        email: email,
        role: demoRole || (email.includes('admin') || email.includes('morgan') ? 'Parking Administrator' : 'Auditor (Read-Only)'),
        department: demoRole?.includes('Student') ? 'Student Body' : demoRole?.includes('Auditor') ? 'External Compliance Audit' : 'Campus Security & Transportation',
        status: 'Active'
      };
    }
    setCurrentUser(userObj);
    localStorage.setItem('nvu_cpms_current_user', JSON.stringify(userObj));
    addToast('Authentication Successful', `Welcome back, ${userObj.name} (${userObj.role})!`, 'success');
    return true;
  };

  const signup = (name, email, role = 'Student', password) => {
    const roleTitle = role === 'Student' ? 'Student' : role === 'Faculty' ? 'Faculty Member' : role === 'Admin' ? 'Parking Administrator' : 'Staff Member';
    const newUserObj = {
      id: `USR-${String(users.length + 1).padStart(3, '0')}`,
      name,
      email,
      role: roleTitle,
      department: role === 'Faculty' ? 'Academic Affairs' : role === 'Admin' ? 'Campus Security & Transportation' : 'Student Body',
      status: 'Active',
      permit: `PRM-2026-${Math.floor(100 + Math.random() * 800)}`,
      lastActivity: 'Just now'
    };

    setUsers(prev => [newUserObj, ...prev]);
    setCurrentUser(newUserObj);
    localStorage.setItem('nvu_cpms_current_user', JSON.stringify(newUserObj));
    addToast('Account Created', `Welcome to NVU CPMS, ${name}!`, 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('nvu_cpms_current_user');
    addToast('Signed Out', 'You have been safely signed out of NVU CPMS.', 'info');
  };

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('nvu_cpms_facilities', JSON.stringify(facilities));
  }, [facilities]);

  useEffect(() => {
    localStorage.setItem('nvu_cpms_permits', JSON.stringify(permits));
  }, [permits]);

  useEffect(() => {
    localStorage.setItem('nvu_cpms_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('nvu_cpms_violations', JSON.stringify(violations));
  }, [violations]);

  useEffect(() => {
    localStorage.setItem('nvu_cpms_visitors', JSON.stringify(visitors));
  }, [visitors]);

  useEffect(() => {
    localStorage.setItem('nvu_cpms_service', JSON.stringify(serviceAccess));
  }, [serviceAccess]);

  useEffect(() => {
    localStorage.setItem('nvu_cpms_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('nvu_cpms_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Toast Notification Helper
  const addToast = (title, message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addActivity = (title, detail, type) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newAct = {
      id: `ACT-${Date.now()}`,
      time: timeStr,
      title,
      detail,
      type
    };
    setActivities(prev => [newAct, ...prev.slice(0, 19)]);
  };

  // KPI Calculations
  const totalCapacity = facilities.reduce((sum, f) => sum + f.capacity, 0);
  const totalOccupied = facilities.reduce((sum, f) => sum + f.occupied, 0);
  const totalAvailable = totalCapacity - totalOccupied;
  const overallOccupancyRate = totalCapacity > 0 ? ((totalOccupied / totalCapacity) * 100).toFixed(1) : "0.0";
  const activePermitsCount = permits.filter(p => p.status === "Active").length;
  const todayReservationsCount = reservations.filter(r => r.status === "Confirmed" || r.status === "Pending").length;
  const activeViolationsCount = violations.filter(v => v.status === "Open" || v.status === "Under Review").length;
  const activeVisitorsCount = visitors.filter(v => v.status === "Active" || v.status === "Expected").length;

  // State Mutators
  const issuePermit = (permitData) => {
    const newId = `PRM-2026-${String(permits.length + 1).padStart(3, '0')}`;
    const newPermit = {
      id: newId,
      status: 'Active',
      issueDate: new Date().toISOString().split('T')[0],
      ...permitData
    };
    setPermits(prev => [newPermit, ...prev]);
    addActivity('Parking Permit Issued', `Permit ${newId} issued to ${permitData.applicant} for ${permitData.zone}.`, 'permit');
    addToast('Permit Issued Successfully', `Permit #${newId} assigned to ${permitData.applicant}.`, 'success');
    closeModal();
  };

  const makeReservation = (resData) => {
    const newId = `RES-2026-${String(reservations.length + 90).padStart(3, '0')}`;
    const newRes = {
      id: newId,
      status: 'Confirmed',
      spotCode: `${resData.facility.substring(0, 1)}-${Math.floor(Math.random() * 90) + 10}`,
      ...resData
    };
    setReservations(prev => [newRes, ...prev]);

    // Automatically update occupancy in the targeted lot
    setFacilities(prev => prev.map(f => {
      if (f.name === resData.facility || f.id === resData.facilityId) {
        const newOccupied = Math.min(f.capacity, f.occupied + 1);
        return {
          ...f,
          occupied: newOccupied,
          available: f.capacity - newOccupied
        };
      }
      return f;
    }));

    addActivity('Reservation Confirmed', `Reservation ${newId} booked by ${resData.user} at ${resData.facility}.`, 'reservation');
    addToast('Reservation Confirmed', `Space booked at ${resData.facility} for ${resData.date}.`, 'success');
    closeModal();
  };

  const recordViolation = (violationData) => {
    const newId = `VL-2026-${String(violations.length + 15).padStart(3, '0')}`;
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0] + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newViolation = {
      id: newId,
      date: dateStr,
      status: 'Open',
      fineAmount: violationData.fineAmount || '$45',
      ...violationData
    };
    setViolations(prev => [newViolation, ...prev]);
    addActivity('Violation Recorded', `Violation ${newId} (${violationData.violationType}) logged at ${violationData.location}.`, 'violation');
    
    // Add Notification
    setNotifications(prev => [
      {
        id: `NT-${Date.now()}`,
        title: 'New Violation Logged',
        message: `${violationData.violationType} recorded for ${violationData.vehicleNumber} at ${violationData.location}.`,
        category: 'Critical',
        time: 'Just now',
        read: false
      },
      ...prev
    ]);

    addToast('Violation Recorded', `Violation #${newId} logged for vehicle ${violationData.vehicleNumber}.`, 'danger');
    closeModal();
  };

  const registerVisitor = (visitorData) => {
    const newId = `VIS-2026-${String(visitors.length + 40).padStart(3, '0')}`;
    const newVisitor = {
      id: newId,
      status: 'Active',
      ...visitorData
    };
    setVisitors(prev => [newVisitor, ...prev]);
    addActivity('Visitor Pass Registered', `Visitor pass ${newId} issued for ${visitorData.visitorName}.`, 'visitor');
    addToast('Visitor Registered', `Pass #${newId} active for ${visitorData.visitorName}.`, 'success');
    closeModal();
  };

  const grantServiceAccess = (accessData) => {
    const newId = `SVC-2026-${String(serviceAccess.length + 1).padStart(3, '0')}`;
    const newAccess = {
      id: newId,
      status: 'Authorized',
      ...accessData
    };
    setServiceAccess(prev => [newAccess, ...prev]);
    addActivity('Special Access Granted', `Service clearance ${newId} granted to ${accessData.company}.`, 'service');
    addToast('Special Access Granted', `Clearance issued for ${accessData.vehicleNumber}.`, 'success');
    closeModal();
  };

  const addFacility = (facilityData) => {
    const newId = `PF-00${facilities.length + 1}`;
    const newCap = parseInt(facilityData.capacity) || 200;
    const newFac = {
      id: newId,
      occupied: 0,
      available: newCap,
      status: 'Operational',
      features: ['CCTV Monitored', 'Accessible Spaces'],
      permitTypesAllowed: ['Student Standard', 'Faculty Executive'],
      ...facilityData,
      capacity: newCap
    };
    setFacilities(prev => [...prev, newFac]);
    addToast('Facility Added', `New facility ${facilityData.name} registered.`, 'success');
    closeModal();
  };

  const addUser = (userData) => {
    const newId = `USR-${String(users.length + 1).padStart(3, '0')}`;
    const newUser = {
      id: newId,
      status: 'Active',
      permit: `PRM-2026-${Math.floor(100 + Math.random() * 800)}`,
      lastActivity: 'Just now',
      ...userData
    };
    setUsers(prev => [newUser, ...prev]);
    addToast('User Added', `Account created for ${userData.name}.`, 'success');
    closeModal();
  };

  const simulateEntry = (facilityId) => {
    setFacilities(prev => prev.map(f => {
      if (f.id === facilityId || f.name === facilityId) {
        if (f.occupied < f.capacity) {
          const newOcc = f.occupied + 1;
          addToast('Vehicle Entered', `1 vehicle entered ${f.name}. Occupancy: ${newOcc}/${f.capacity}`, 'info');
          return { ...f, occupied: newOcc, available: f.capacity - newOcc };
        } else {
          addToast('Lot Full', `${f.name} has reached maximum capacity!`, 'warning');
        }
      }
      return f;
    }));
  };

  const simulateExit = (facilityId) => {
    setFacilities(prev => prev.map(f => {
      if (f.id === facilityId || f.name === facilityId) {
        if (f.occupied > 0) {
          const newOcc = f.occupied - 1;
          addToast('Vehicle Exited', `1 vehicle departed ${f.name}. Available: ${f.capacity - newOcc}`, 'info');
          return { ...f, occupied: newOcc, available: f.capacity - newOcc };
        }
      }
      return f;
    }));
  };

  const toggleFacilityStatus = (id) => {
    if (!checkAdminPermission('modify facility operational status')) return;
    setFacilities(prev => prev.map(f => {
      if (f.id === id) {
        const nextStatus = f.status === 'Operational' ? 'Maintenance' : 'Operational';
        addToast('Facility Status Changed', `${f.name} is now marked as ${nextStatus}.`, nextStatus === 'Operational' ? 'success' : 'warning');
        return { ...f, status: nextStatus };
      }
      return f;
    }));
  };

  const updatePermitStatus = (id, status) => {
    if (!checkAdminPermission(`update permit status to ${status}`)) return;
    setPermits(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    addToast('Permit Status Updated', `Permit #${id} updated to ${status}.`, 'info');
  };

  const updateReservationStatus = (id, status) => {
    if (!checkAdminPermission(`change reservation status to ${status}`)) return;
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    addToast('Reservation Updated', `Reservation #${id} status changed to ${status}.`, 'info');
  };

  const updateViolationStatus = (id, status) => {
    if (!checkAdminPermission(`modify violation record to ${status}`)) return;
    setViolations(prev => prev.map(v => v.id === id ? { ...v, status } : v));
    addToast('Violation Record Updated', `Violation #${id} status marked as ${status}.`, 'info');
  };

  const updateVisitorStatus = (id, status) => {
    if (!checkAdminPermission(`check in/out or update visitor pass status to ${status}`)) return;
    setVisitors(prev => prev.map(v => v.id === id ? { ...v, status } : v));
    addToast('Visitor Pass Updated', `Visitor pass #${id} marked as ${status}.`, 'info');
  };

  const updateServiceStatus = (id, status) => {
    if (!checkAdminPermission(`grant or revoke service access clearance (${status})`)) return;
    setServiceAccess(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    addToast('Service Clearance Updated', `Clearance #${id} set to ${status}.`, 'info');
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('Notifications Cleared', 'All notifications marked as read.', 'info');
  };

  const openModal = (modalName) => setActiveModal(modalName);
  const closeModal = () => setActiveModal(null);

  // Global Search Logic
  const getSearchResults = () => {
    if (!searchQuery || searchQuery.trim().length < 2) return { users: [], permits: [], reservations: [], violations: [], visitors: [], facilities: [] };
    const q = searchQuery.toLowerCase().trim();
    return {
      users: users.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q)),
      permits: permits.filter(p => p.id.toLowerCase().includes(q) || p.applicant.toLowerCase().includes(q) || p.vehicleNumber.toLowerCase().includes(q)),
      reservations: reservations.filter(r => r.id.toLowerCase().includes(q) || r.user.toLowerCase().includes(q) || r.vehicleNumber.toLowerCase().includes(q)),
      violations: violations.filter(v => v.id.toLowerCase().includes(q) || v.vehicleNumber.toLowerCase().includes(q) || v.violationType.toLowerCase().includes(q)),
      visitors: visitors.filter(v => v.id.toLowerCase().includes(q) || v.visitorName.toLowerCase().includes(q) || v.vehicleNumber.toLowerCase().includes(q)),
      facilities: facilities.filter(f => f.name.toLowerCase().includes(q) || f.code.toLowerCase().includes(q) || f.id.toLowerCase().includes(q))
    };
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  return (
    <ParkingContext.Provider value={{
      currentUser, login, signup, logout,
      facilities, setFacilities,
      permits, setPermits,
      reservations, setReservations,
      violations, setViolations,
      visitors, setVisitors,
      serviceAccess, setServiceAccess,
      users, setUsers,
      notifications, setNotifications,
      activities,
      toasts, addToast, removeToast,
      activeModal, openModal, closeModal,
      searchQuery, setSearchQuery, isSearchOpen, setIsSearchOpen, getSearchResults,
      // KPI values
      totalCapacity, totalOccupied, totalAvailable, overallOccupancyRate,
      activePermitsCount, todayReservationsCount, activeViolationsCount, activeVisitorsCount, unreadNotificationsCount,
      // Mutators
      issuePermit, makeReservation, recordViolation, registerVisitor, grantServiceAccess, addFacility, addUser,
      simulateEntry, simulateExit, toggleFacilityStatus,
      updatePermitStatus, updateReservationStatus, updateViolationStatus, updateVisitorStatus, updateServiceStatus,
      markNotificationRead, markAllNotificationsRead,
      analyticsData
    }}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => {
  const context = useContext(ParkingContext);
  if (!context) {
    throw new Error('useParking must be used within a ParkingProvider');
  }
  return context;
};
