import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ParkingProvider } from './context/ParkingContext';
import { Layout } from './components/layout/Layout';

// Pages
import { Dashboard } from './pages/Dashboard';
import { Facilities } from './pages/Facilities';
import { Availability } from './pages/Availability';
import { Permits } from './pages/Permits';
import { Reservations } from './pages/Reservations';
import { Violations } from './pages/Violations';
import { Visitors } from './pages/Visitors';
import { ServiceAccess } from './pages/ServiceAccess';
import { Users } from './pages/Users';
import { Reports } from './pages/Reports';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <ParkingProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/availability" element={<Availability />} />
            <Route path="/permits" element={<Permits />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/violations" element={<Violations />} />
            <Route path="/visitors" element={<Visitors />} />
            <Route path="/service-access" element={<ServiceAccess />} />
            <Route path="/users" element={<Users />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Layout>
      </ParkingProvider>
    </BrowserRouter>
  );
}
