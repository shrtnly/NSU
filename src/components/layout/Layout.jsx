import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Footer } from './Footer';
import { ToastContainer } from '../common/ToastContainer';
import { SearchModal } from '../common/SearchModal';
import { AboutModal } from '../common/AboutModal';
import { DemoScenarioWidget } from '../common/DemoScenarioWidget';
import { IssuePermitModal } from '../modals/IssuePermitModal';
import { MakeReservationModal } from '../modals/MakeReservationModal';
import { RecordViolationModal } from '../modals/RecordViolationModal';
import { RegisterVisitorModal } from '../modals/RegisterVisitorModal';
import { GrantServiceAccessModal } from '../modals/GrantServiceAccessModal';
import { AddFacilityModal } from '../modals/AddFacilityModal';
import { AddUserModal } from '../modals/AddUserModal';
import { useParking } from '../../context/ParkingContext';

export const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeModal, closeModal, isSearchOpen, setIsSearchOpen } = useParking();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* SIDEBAR */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* MAIN CONTAINER */}
      <div className="md:pl-64 flex-1 flex flex-col min-w-0">
        {/* HEADER */}
        <Header mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

        {/* PAGE CONTENT */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* FOOTER */}
        <Footer />
      </div>

      {/* GLOBAL TOAST & UTILITIES */}
      <ToastContainer />
      <DemoScenarioWidget />

      {/* MODALS */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <AboutModal isOpen={activeModal === 'about'} onClose={closeModal} />
      
      <IssuePermitModal isOpen={activeModal === 'permit'} onClose={closeModal} />
      <MakeReservationModal isOpen={activeModal === 'reservation'} onClose={closeModal} />
      <RecordViolationModal isOpen={activeModal === 'violation'} onClose={closeModal} />
      <RegisterVisitorModal isOpen={activeModal === 'visitor'} onClose={closeModal} />
      <GrantServiceAccessModal isOpen={activeModal === 'service'} onClose={closeModal} />
      <AddFacilityModal isOpen={activeModal === 'facility'} onClose={closeModal} />
      <AddUserModal isOpen={activeModal === 'user'} onClose={closeModal} />
    </div>
  );
};
