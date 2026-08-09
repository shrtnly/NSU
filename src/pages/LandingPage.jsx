import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Car,
  ShieldCheck,
  CalendarDays,
  MapPin,
  UserCheck,
  BarChart3,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldAlert,
  ChevronRight,
  Building2,
  Lock,
  Check,
  Activity,
  Compass,
  Layers,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { NvuLogo } from '../components/common/NvuLogo';
import { useParking } from '../context/ParkingContext';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { facilities, totalCapacity, totalOccupied, totalAvailable, overallOccupancyRate, currentUser } = useParking();

  const handleProtectedNavigate = (targetPath) => {
    if (currentUser) {
      navigate(targetPath);
    } else {
      navigate(`/login?redirect=${encodeURIComponent(targetPath)}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden relative">
      {/* AMBIENT BACKGROUND GLOWS */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-blue-600/20 via-indigo-600/10 to-transparent rounded-full blur-[140px] opacity-70" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-20 -left-40 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
      </div>

      {/* FLOATING GLASS NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-[#07090e]/80 backdrop-blur-2xl border-b border-white/[0.08] px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate('/')}>
            <NvuLogo className="w-9 h-9" />
            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-sm sm:text-base tracking-tight leading-none">North Valley University</span>
                <span className="hidden lg:inline-block px-2 py-0.5 text-[10px] font-bold bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full">
                  CPMS
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium block mt-0.5">Campus Parking Management System</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#features" className="hover:text-white transition-colors py-1 relative group">
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#availability" className="hover:text-white transition-colors py-1 relative group">
              Live Map
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#permits" className="hover:text-white transition-colors py-1 relative group">
              Permits
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#testimonials" className="hover:text-white transition-colors py-1 relative group">
              Overview
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => handleProtectedNavigate('/availability')}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 text-xs font-bold rounded-xl transition-all hover:border-white/20"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Live Availability</span>
            </button>
            {currentUser ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => navigate('/login?redirect=/dashboard')}
                className="inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Access System</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            {/* MOBILE MENU TOGGLE BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] rounded-xl md:hidden transition-colors border border-white/10"
              aria-label="Toggle Landing Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-blue-400" /> : <Menu className="w-5 h-5 text-slate-200" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN PANEL */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 bg-[#0a0d16]/95 backdrop-blur-2xl rounded-2xl border border-white/10 p-4 space-y-3 animate-fadeIn">
            <nav className="flex flex-col space-y-1 text-xs font-semibold text-slate-300">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                Features
              </a>
              <a
                href="#availability"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                Live Map
              </a>
              <a
                href="#permits"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                Permits & Pricing
              </a>
              <a
                href="#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                System Overview
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleProtectedNavigate('/availability');
                }}
                className="flex items-center gap-2 px-3 py-2.5 text-left text-emerald-400 font-bold hover:bg-emerald-500/10 rounded-xl transition-colors mt-1"
              >
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Live Lot Availability</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-16 sm:pt-24 pb-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* HERO TEXT */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-blue-300 text-xs font-semibold backdrop-blur-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300 font-medium">Smart Campus Parking Ecosystem</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.08]">
              Seamless Campus Parking <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-200 to-sky-400 bg-clip-text text-transparent">
                Simplified & Intelligent.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-normal">
              Real-time sensor monitoring, automated permit allocation, and instant visitor clearance across all North Valley University parking facilities.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">

              <button
                onClick={() => handleProtectedNavigate('/availability')}
                className="w-full sm:w-auto px-7 py-3.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 hover:border-white/20 active:scale-[0.98]"
              >
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>Explore Live Map</span>
              </button>
            </div>

            {/* STATS BAR */}
            <div className="pt-10 border-t border-white/[0.08] grid grid-cols-3 gap-6 text-left">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">{totalCapacity.toLocaleString()}</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">Total Spaces</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight">{totalAvailable.toLocaleString()}</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">Available Now</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-blue-400 tracking-tight">{facilities.length}</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">Active Lots</div>
              </div>
            </div>
          </div>

          {/* HERO WIDGET MOCKUP */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 rounded-3xl blur-2xl opacity-50" />
            
            <div className="relative bg-[#0d121f]/90 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <h3 className="text-xs sm:text-sm font-bold text-white tracking-tight">Live Facility Load</h3>
                </div>
                <span className="text-[10px] font-extrabold bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full border border-blue-500/20">
                  {overallOccupancyRate}% Occupied
                </span>
              </div>

              {/* LOT LIST */}
              <div className="space-y-3">
                {facilities.slice(0, 4).map((f) => {
                  const rate = ((f.occupied / f.capacity) * 100).toFixed(0);
                  const isHigh = rate > 85;
                  const isMed = rate >= 70 && rate <= 85;

                  return (
                    <div key={f.id} className="p-3.5 bg-white/[0.02] border border-white/[0.06] hover:border-white/10 rounded-2xl space-y-2 transition-all">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-200">{f.name}</span>
                        <span className={`font-semibold px-2 py-0.5 rounded-md text-[10px] ${
                          isHigh ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20' : isMed ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        }`}>
                          {f.available} free
                        </span>
                      </div>
                      <div className="w-full bg-slate-800/60 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isHigh ? 'bg-rose-500' : isMed ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${rate}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => handleProtectedNavigate('/availability')}
                className="w-full py-2.5 bg-white/[0.04] hover:bg-white/[0.08] text-blue-300 border border-blue-500/20 hover:border-blue-500/40 rounded-xl text-xs font-bold transition-all text-center block"
              >
                View Interactive Campus Map →
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* MODULES & FEATURES SECTION */}
      <section id="features" className="relative z-10 py-20 px-4 sm:px-8 border-t border-white/[0.06] bg-[#090d17]/50">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Core Capabilities</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Enterprise Parking Infrastructure
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Purpose-built modules designed to automate access, optimize space allocation, and provide actionable operational insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Car,
                title: 'Real-Time Lot Tracking',
                desc: 'Automated occupancy sensing across open surface lots and multi-floor parking garages.',
                path: '/availability',
                color: 'text-blue-400 bg-blue-500/10 border-blue-500/20'
              },
              {
                icon: ShieldCheck,
                title: 'Digital Permit Management',
                desc: 'Digital permit issuance, vehicle registration, and automated license plate verification.',
                path: '/permits',
                color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
              },
              {
                icon: CalendarDays,
                title: 'Advance Space Reservations',
                desc: 'Hourly visual stall booking allowing staff and students to reserve spots before arrival.',
                path: '/reservations',
                color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
              },
              {
                icon: ShieldAlert,
                title: 'Security & Access Control',
                desc: 'Role-based access credentials, gate clearance checks, and security audit logs.',
                path: '/users',
                color: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
              },
              {
                icon: UserCheck,
                title: 'Visitor & Guest Passes',
                desc: 'Instant host employee registration and digital QR visitor pass issuance at main campus gates.',
                path: '/visitors',
                color: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
              },
              {
                icon: BarChart3,
                title: 'Enterprise Analytics',
                desc: 'Comprehensive reporting dashboards tracking occupancy trends and peak campus hours.',
                path: '/reports',
                color: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
              }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  onClick={() => handleProtectedNavigate(feature.path)}
                  className="bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/40 hover:bg-white/[0.04] p-6 rounded-2xl cursor-pointer transition-all duration-300 group shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-105 ${feature.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed font-normal">{feature.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform">
                    <span>Access Module</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISUAL MAP PREVIEW */}
      <section id="availability" className="relative z-10 py-20 px-4 sm:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold">
              <Zap className="w-3.5 h-3.5" /> Live Gate Sensors
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Campus Parking Map & Gate Controls
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Instantly locate available stalls across NVU zones P-A through P-F with visual indicators and simulated gate barrier controls.
            </p>

            <div className="space-y-2.5">
              <div className="flex items-center gap-3 text-xs font-medium text-slate-300">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                <span>High Availability (&lt;70% Occupied)</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-medium text-slate-300">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                <span>Moderate Occupancy (70% - 85%)</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-medium text-slate-300">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
                <span>Near Capacity (&gt;85%)</span>
              </div>
            </div>            <button
              onClick={() => handleProtectedNavigate('/availability')}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all inline-flex items-center gap-2 active:scale-[0.98]"
            >
              <span>View Full Campus Map</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#0c101c] border border-white/10 rounded-3xl p-5 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">North Valley University Main Quad Map</h4>
                <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">Live Sync</span>
              </div>

              {/* MAP GRAPHIC MOCK */}
              <div className="relative mt-4 w-full h-72 sm:h-80 bg-[#07090e] rounded-2xl border border-white/[0.08] p-4 overflow-hidden">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

                <div className="absolute top-[8%] left-[6%] w-[42%] h-[38%] border border-emerald-500/40 bg-emerald-950/40 rounded-xl p-2 sm:p-2.5 text-emerald-200 backdrop-blur-md">
                  <div className="text-[9px] sm:text-[10px] font-extrabold flex justify-between">
                    <span>P-A</span>
                    <span className="hidden xs:inline">Student Lot</span>
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold mt-1 sm:mt-2 text-white">188 Free Spaces</div>
                </div>

                <div className="absolute top-[8%] left-[52%] w-[42%] h-[38%] border border-indigo-500/40 bg-indigo-950/40 rounded-xl p-2 sm:p-2.5 text-indigo-200 backdrop-blur-md">
                  <div className="text-[9px] sm:text-[10px] font-extrabold flex justify-between">
                    <span>P-B</span>
                    <span className="hidden xs:inline">Faculty Lot</span>
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold mt-1 sm:mt-2 text-white">74 Free Spaces</div>
                </div>

                <div className="absolute top-[52%] left-[6%] w-[42%] h-[38%] border border-amber-500/40 bg-amber-950/40 rounded-xl p-2 sm:p-2.5 text-amber-200 backdrop-blur-md">
                  <div className="text-[9px] sm:text-[10px] font-extrabold flex justify-between">
                    <span>P-C</span>
                    <span className="hidden xs:inline">Visitor Lot</span>
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold mt-1 sm:mt-2 text-white">32 Free Spaces</div>
                </div>

                <div className="absolute top-[52%] left-[52%] w-[42%] h-[38%] border border-blue-500/40 bg-blue-950/40 rounded-xl p-2 sm:p-2.5 text-blue-200 backdrop-blur-md">
                  <div className="text-[9px] sm:text-[10px] font-extrabold flex justify-between">
                    <span>P-D</span>
                    <span className="hidden xs:inline">North Garage</span>
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold mt-1 sm:mt-2 text-white">210 Free Spaces</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PERMITS & RATES */}
      <section id="permits" className="relative z-10 py-20 px-4 sm:px-8 border-t border-white/[0.06] bg-[#090d17]/50">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Campus Clearance</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Permit & Access Tiers</h2>
            <p className="text-xs sm:text-sm text-slate-400">Tailored permit tiers for students, faculty members, staff, and official visitors.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-3xl p-6 space-y-6 flex flex-col justify-between hover:border-white/10 transition-colors shadow-xl">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-bold rounded-full inline-block">Student Tier</span>
                <h3 className="text-xl font-extrabold text-white">Student Standard Permit</h3>
                <div className="text-3xl font-black text-white">$120 <span className="text-xs font-normal text-slate-400">/ academic year</span></div>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">Full access to Student Lot A, North Garage Level 3-4, and West Campus lots.</p>
                
                <ul className="space-y-2.5 text-xs text-slate-300 font-medium pt-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>LPR Automatic Gate Clearance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Overnight Campus Parking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Reservation System Access</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleProtectedNavigate('/permits')}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all"
              >
                Apply for Student Permit
              </button>
            </div>

            <div className="bg-gradient-to-b from-blue-950/40 to-[#0c101c] border border-blue-500/40 rounded-3xl p-6 space-y-6 flex flex-col justify-between shadow-2xl relative">
              <div className="absolute -top-3 right-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Faculty Choice
              </div>

              <div className="space-y-4">
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-full inline-block">Faculty & Staff</span>
                <h3 className="text-xl font-extrabold text-white">Faculty Executive Pass</h3>
                <div className="text-3xl font-black text-white">$350 <span className="text-xs font-normal text-slate-400">/ year</span></div>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">Priority reserved spaces in Faculty Lot B, Covered Garages, and Admin Quad.</p>
                
                <ul className="space-y-2.5 text-xs text-slate-200 font-medium pt-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Guaranteed Stall Allocation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>EV Charging Station Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>All-Zone Campus Clearance</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleProtectedNavigate('/permits')}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-xs rounded-xl transition-all"
              >
                Issue Faculty Pass
              </button>
            </div>

            <div className="bg-white/[0.02] border border-white/[0.06] rounded-3xl p-6 space-y-6 flex flex-col justify-between hover:border-white/10 transition-colors shadow-xl">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-bold rounded-full inline-block">Visitors & Guests</span>
                <h3 className="text-xl font-extrabold text-white">Visitor Timed Pass</h3>
                <div className="text-3xl font-black text-white">$2.00 <span className="text-xs font-normal text-slate-400">/ hour</span></div>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">Main Gate Visitor Lot C access with host validation kiosk and instant QR clearance.</p>
                
                <ul className="space-y-2.5 text-xs text-slate-300 font-medium pt-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Digital Pass Registration</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Host Employee Pre-Clearance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Gate Barrier QR Entry</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleProtectedNavigate('/visitors')}
                className="w-full py-3 bg-white/[0.06] hover:bg-white/[0.1] text-white font-bold text-xs rounded-xl transition-all border border-white/10"
              >
                Register Visitor Pass
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* STAKEHOLDER OVERVIEW */}
      <section id="testimonials" className="relative z-10 py-20 px-4 sm:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">System Impact</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Optimizing Campus Mobility</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl space-y-4">
              <p className="text-xs text-slate-300 italic leading-relaxed font-normal">
                "Checking real-time space availability before driving to campus has completely eliminated my morning stress."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-400 font-bold text-xs flex items-center justify-center border border-blue-500/20">
                  SJ
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Sarah Johnson</h4>
                  <span className="text-[10px] text-slate-400">Senior CS Student</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl space-y-4">
              <p className="text-xs text-slate-300 italic leading-relaxed font-normal">
                "Pre-registering guest speakers for department lectures takes seconds now without queuing at security."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/20">
                  RC
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Dr. Robert Chen</h4>
                  <span className="text-[10px] text-slate-400">Faculty Chair, Engineering</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl space-y-4">
              <p className="text-xs text-slate-300 italic leading-relaxed font-normal">
                "CPMS gives campus security instant license plate verification and smooth gate entry control."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 font-bold text-xs flex items-center justify-center border border-indigo-500/20">
                  MD
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Marcus Davis</h4>
                  <span className="text-[10px] text-slate-400">Campus Security Lead</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative z-10 py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-950/80 via-slate-900 to-[#0c101c] border border-blue-500/30 rounded-3xl p-8 sm:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Campus Mobility Information System</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Access the CPMS Management Portal</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Manage permits, track live facility occupancy, register visitors, and coordinate service access in one unified system.
            </p>
          </div>

          <button
            onClick={() => handleProtectedNavigate('/dashboard')}
            className="px-8 py-3.5 bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl transition-all hover:scale-105 shrink-0 flex items-center gap-2 active:scale-[0.98]"
          >
            <span>Launch Admin Portal</span>
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 bg-[#05070a] border-t border-white/[0.06] py-12 px-4 sm:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <NvuLogo className="w-7 h-7" />
              <span className="font-bold text-white text-sm">North Valley University</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">Campus Parking Management Information System (CPMS)</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 text-xs mb-3 uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-[11px]">
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Admin Dashboard</Link></li>
              <li><Link to="/availability" className="hover:text-white transition-colors">Real-Time Availability</Link></li>
              <li><Link to="/facilities" className="hover:text-white transition-colors">Facilities Directory</Link></li>
              <li><Link to="/permits" className="hover:text-white transition-colors">Permits</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 text-xs mb-3 uppercase tracking-wider">Operations</h4>
            <ul className="space-y-2 text-[11px]">
              <li><Link to="/reservations" className="hover:text-white transition-colors">Reservations</Link></li>
              <li><Link to="/visitors" className="hover:text-white transition-colors">Visitor Passes</Link></li>
              <li><Link to="/service-access" className="hover:text-white transition-colors">Service Access</Link></li>
              <li><Link to="/users" className="hover:text-white transition-colors">User Clearance</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 text-xs mb-3 uppercase tracking-wider">System Status</h4>
            <div className="space-y-2 text-[11px]">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>CPMS System Active (99.9% Uptime)</span>
              </div>
              <p className="text-slate-400">6 of 6 Campus Facilities Operational</p>
              <p className="text-slate-400">Automatic LPR Barrier Feed Live</p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 North Valley University. All rights reserved.</p>
          <p className="text-slate-500">Campus Parking Management System Prototype</p>
        </div>
      </footer>
    </div>
  );
};
