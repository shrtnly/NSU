import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Car,
  ShieldCheck,
  CalendarDays,
  MapPin,
  Clock,
  UserCheck,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldAlert,
  ChevronRight,
  Building2,
  Lock,
  PhoneCall,
  Globe,
  Award,
  Layers,
  Percent,
  Check
} from 'lucide-react';
import { useParking } from '../context/ParkingContext';

export const LandingPage = () => {
  const navigate = useNavigate();
  const { facilities, totalCapacity, totalOccupied, totalAvailable, overallOccupancyRate, currentUser } = useParking();
  const [selectedTab, setSelectedTab] = useState('students');

  const handleProtectedNavigate = (targetPath) => {
    if (currentUser) {
      navigate(targetPath);
    } else {
      navigate(`/login?redirect=${encodeURIComponent(targetPath)}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      {/* BACKGROUND GRADIENT & GLOWS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[130px]" />
        <div className="absolute bottom-10 left-1/3 w-[600px] h-[600px] bg-teal-600/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] opacity-25" />
      </div>

      {/* STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-black text-white text-xl tracking-wider shadow-lg shadow-blue-500/25">
              NVU
            </div>
            <div>
              <span className="font-extrabold text-white text-base tracking-tight leading-tight block">North Valley University</span>
              <span className="text-[11px] text-blue-400 font-medium block">Campus Parking Management (CPMS)</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#availability" className="hover:text-blue-400 transition-colors">Live Map</a>
            <a href="#permits" className="hover:text-blue-400 transition-colors">Permits & Rates</a>
            <a href="#facilities" className="hover:text-blue-400 transition-colors">Facilities</a>
            <a href="#testimonials" className="hover:text-blue-400 transition-colors">Impact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleProtectedNavigate('/availability')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-all"
            >
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Live Lot Availability</span>
            </button>
            {currentUser ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]"
              >
                <span>Dashboard ({currentUser.name.split(' ')[0]})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => navigate('/login?redirect=/dashboard')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]"
              >
                <span>Sign In / Launch Admin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-16 pb-20 px-4 sm:px-8 max-w-7xl mx-auto text-center md:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* HERO TEXT */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Next-Gen Smart Campus Mobility Platform</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Effortless Parking across <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-teal-400 bg-clip-text text-transparent">North Valley University</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              Eliminate congestion, streamline space reservations, and monitor real-time lot occupancy. CPMS provides an integrated operational ecosystem for students, faculty, staff, and visitors.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={() => handleProtectedNavigate('/dashboard')}
                className="w-full sm:w-auto px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Access Management System</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => handleProtectedNavigate('/availability')}
                className="w-full sm:w-auto px-6 py-3.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-bold text-xs sm:text-sm rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Check Real-Time Availability</span>
              </button>
            </div>

            {/* STATS STRIP */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-left">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">{totalCapacity.toLocaleString()}</div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Campus Spaces</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">{totalAvailable.toLocaleString()}</div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Available Right Now</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-blue-400">{facilities.length}</div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Active Garages & Lots</div>
              </div>
            </div>
          </div>

          {/* HERO VISUAL MOCKUP CARD */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
            
            <div className="relative bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <h3 className="text-sm font-bold text-white">NVU Live Availability Monitor</h3>
                </div>
                <span className="text-[10px] font-extrabold bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded-full border border-blue-500/30">
                  {overallOccupancyRate}% Occupied
                </span>
              </div>

              {/* MINI LOT STATUS LIST */}
              <div className="space-y-3">
                {facilities.slice(0, 4).map((f) => {
                  const rate = ((f.occupied / f.capacity) * 100).toFixed(0);
                  const isHigh = rate > 85;
                  const isMed = rate >= 70 && rate <= 85;

                  return (
                    <div key={f.id} className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white">{f.name}</span>
                        <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                          isHigh ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : isMed ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          {f.available} spaces free
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isHigh ? 'bg-rose-500' : isMed ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${rate}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* DASHBOARD PREVIEW FOOTER BUTTON */}
              <button
                onClick={() => handleProtectedNavigate('/availability')}
                className="w-full py-2.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40 rounded-xl text-xs font-bold transition-colors text-center block"
              >
                View Full Interactive Campus Map →
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* CORE FEATURES SECTION */}
      <section id="features" className="relative z-10 py-20 px-4 sm:px-8 border-t border-slate-900 bg-slate-950/40">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Integrated Operational Modules</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Comprehensive Parking Operations Platform
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Designed specifically for North Valley University to eliminate manual logbooks, reduce campus traffic congestion, and ensure seamless enforcement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {[
              {
                icon: Car,
                title: 'Real-Time Lot Tracking',
                desc: 'Continuous sensor monitoring across surface lots and multi-level garages with live space availability updates.',
                path: '/availability',
                color: 'from-blue-500 to-indigo-600'
              },
              {
                icon: ShieldCheck,
                title: 'Digital Permit Management',
                desc: 'Seamless issuance, renewal, and license plate registration for students, faculty, and administrative staff.',
                path: '/permits',
                color: 'from-emerald-500 to-teal-600'
              },
              {
                icon: CalendarDays,
                title: 'Advance Space Reservations',
                desc: 'Hourly visual slot booking system allowing users to guarantee parking spots prior to arriving on campus.',
                path: '/reservations',
                color: 'from-indigo-500 to-purple-600'
              },
              {
                icon: ShieldAlert,
                title: 'Enforcement & Citations',
                desc: 'Automated violation logging, fine calculations, and administrative appeal workflows for security personnel.',
                path: '/violations',
                color: 'from-rose-500 to-pink-600'
              },
              {
                icon: UserCheck,
                title: 'Visitor & Guest Passes',
                desc: 'Host employee visitor registration, instant digital visitor pass issuance, and main gate check-in logging.',
                path: '/visitors',
                color: 'from-amber-500 to-orange-600'
              },
              {
                icon: BarChart3,
                title: 'Enterprise Analytics',
                desc: 'Interactive Recharts dashboards tracking occupancy trends, daily visitor volumes, and peak parking hours.',
                path: '/reports',
                color: 'from-sky-500 to-blue-600'
              }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  onClick={() => handleProtectedNavigate(feature.path)}
                  className="bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 p-6 rounded-2xl cursor-pointer hover:scale-[1.02] transition-all group shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{feature.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1 text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform">
                    <span>Launch Module</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* LIVE AVAILABILITY MAP HIGHLIGHT */}
      <section id="availability" className="relative z-10 py-20 px-4 sm:px-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-bold">
              <Zap className="w-3.5 h-3.5" /> Live Sensor Feeds
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Visual Campus Parking Map
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Never circle campus looking for a spot again. CPMS maps NVU zones P-A through P-E with instant color coding and real-time gate barrier sensor triggers.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-300">
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shrink-0" />
                <span>Available Lots (&lt;70% Occupancy)</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-300">
                <div className="w-3.5 h-3.5 rounded-full bg-amber-500 shrink-0" />
                <span>Limited Spots Available (70% - 85% Occupancy)</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-300">
                <div className="w-3.5 h-3.5 rounded-full bg-rose-500 shrink-0" />
                <span>Near Maximum Capacity (&gt;85% Occupancy)</span>
              </div>
            </div>

            <button
              onClick={() => handleProtectedNavigate('/availability')}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 transition-all inline-flex items-center gap-2"
            >
              <span>Explore Interactive Map & Gate Simulators</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">North Valley University Campus Quad</h4>
                <span className="text-[11px] font-bold text-blue-400">Live Grid</span>
              </div>

              {/* MAP GRAPHIC */}
              <div className="relative mt-4 w-full h-72 sm:h-80 bg-slate-950 rounded-2xl border border-slate-800 p-4">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 border border-blue-500/40 px-4 py-2 rounded-xl text-center shadow-lg">
                  <span className="block text-xs font-extrabold text-blue-300">NVU MAIN QUAD</span>
                  <span className="block text-[9px] text-slate-400">Academic Center</span>
                </div>

                <div className="absolute top-[10%] left-[10%] w-[38%] h-[35%] border-2 border-emerald-500 bg-emerald-950/60 rounded-xl p-2 text-emerald-200">
                  <div className="text-[10px] font-extrabold flex justify-between">
                    <span>P-A</span>
                    <span>Student Lot</span>
                  </div>
                  <div className="text-xs font-bold mt-2">128 Free Spaces</div>
                </div>

                <div className="absolute top-[10%] left-[55%] w-[35%] h-[35%] border-2 border-indigo-500 bg-indigo-950/60 rounded-xl p-2 text-indigo-200">
                  <div className="text-[10px] font-extrabold flex justify-between">
                    <span>P-B</span>
                    <span>Faculty Lot</span>
                  </div>
                  <div className="text-xs font-bold mt-2">45 Free Spaces</div>
                </div>

                <div className="absolute top-[55%] left-[10%] w-[38%] h-[35%] border-2 border-amber-500 bg-amber-950/60 rounded-xl p-2 text-amber-200">
                  <div className="text-[10px] font-extrabold flex justify-between">
                    <span>P-C</span>
                    <span>Visitor Lot</span>
                  </div>
                  <div className="text-xs font-bold mt-2">18 Free Spaces</div>
                </div>

                <div className="absolute top-[55%] left-[55%] w-[35%] h-[35%] border-2 border-purple-500 bg-purple-950/60 rounded-xl p-2 text-purple-200">
                  <div className="text-[10px] font-extrabold flex justify-between">
                    <span>P-D</span>
                    <span>North Garage</span>
                  </div>
                  <div className="text-xs font-bold mt-2">210 Free Spaces</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PERMITS & RATES SECTION */}
      <section id="permits" className="relative z-10 py-20 px-4 sm:px-8 border-t border-slate-900 bg-slate-950/60">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Flexible Campus Clearance</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Permit & Access Tiers</h2>
            <p className="text-xs sm:text-sm text-slate-400">Categorized permits tailored to the specific needs of NVU students, faculty, and official visitors.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 flex flex-col justify-between hover:border-slate-700 transition-colors shadow-xl">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-bold rounded-full inline-block">Student Tier</span>
                <h3 className="text-xl font-extrabold text-white">Student Standard Permit</h3>
                <div className="text-3xl font-black text-white">$120 <span className="text-xs font-medium text-slate-400">/ academic year</span></div>
                <p className="text-xs text-slate-400">Full access to Student Lot A, North Garage Level 3-4, and West Campus surface lots.</p>
                
                <ul className="space-y-2 text-xs text-slate-300 font-medium pt-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>LPR Automatic Gate Clearance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Overnight Campus Parking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Mobile Spot Reservation Access</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleProtectedNavigate('/permits')}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                Apply for Student Permit
              </button>
            </div>

            <div className="bg-gradient-to-b from-slate-900 to-blue-950/40 border-2 border-blue-500/50 rounded-3xl p-6 space-y-6 flex flex-col justify-between shadow-2xl relative">
              <div className="absolute -top-3 right-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Most Popular
              </div>

              <div className="space-y-4">
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold rounded-full inline-block">Faculty & Staff</span>
                <h3 className="text-xl font-extrabold text-white">Faculty Executive Pass</h3>
                <div className="text-3xl font-black text-white">$350 <span className="text-xs font-medium text-slate-400">/ year</span></div>
                <p className="text-xs text-slate-300">Priority reserved spaces in Faculty Lot B, Covered Garages, and Administrative Quad.</p>
                
                <ul className="space-y-2 text-xs text-slate-200 font-medium pt-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Guaranteed Reserved Stall Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>EV Fast Charging Station Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>All-Zone Campus Mobility Clearance</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleProtectedNavigate('/permits')}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/30 transition-colors"
              >
                Issue Faculty Pass
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 flex flex-col justify-between hover:border-slate-700 transition-colors shadow-xl">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-bold rounded-full inline-block">Visitors & Guests</span>
                <h3 className="text-xl font-extrabold text-white">Visitor Timed Pass</h3>
                <div className="text-3xl font-black text-white">$2.00 <span className="text-xs font-medium text-slate-400">/ hour</span></div>
                <p className="text-xs text-slate-400">Main Gate Visitor Lot C access with host validation kiosk and instant QR clearance.</p>
                
                <ul className="space-y-2 text-xs text-slate-300 font-medium pt-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Instant Digital Pass Registration</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Host Employee Pre-Clearance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Contactless Gate Barrier QR Entry</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleProtectedNavigate('/visitors')}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Register Visitor Pass
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* STAKEHOLDER TESTIMONIALS */}
      <section id="testimonials" className="relative z-10 py-20 px-4 sm:px-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Campus Feedback</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Empowering NVU Campus Stakeholders</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
              <p className="text-xs text-slate-300 italic leading-relaxed">
                "Checking real-time space availability before driving to campus has completely eliminated my morning stress. I know exactly which lot has open spaces."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 font-bold text-xs flex items-center justify-center border border-blue-500/30">
                  SJ
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Sarah Johnson</h4>
                  <span className="text-[10px] text-slate-400">Senior Computer Science Student</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
              <p className="text-xs text-slate-300 italic leading-relaxed">
                "Pre-registering guest speakers for department lectures takes seconds now. Visitors scan their digital pass at Lot C without queuing at security."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/30">
                  RC
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Dr. Robert Chen</h4>
                  <span className="text-[10px] text-slate-400">Faculty Chair, Engineering</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
              <p className="text-xs text-slate-300 italic leading-relaxed">
                "CPMS gives campus security instant license plate verification and reduces unauthorized parking in fire lanes significantly."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-rose-500/20 text-rose-400 font-bold text-xs flex items-center justify-center border border-rose-500/30">
                  MD
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Marcus Davis</h4>
                  <span className="text-[10px] text-slate-400">Chief of Campus Security</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative z-10 py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-blue-500/30 rounded-3xl p-8 sm:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-300">Streamline Campus Mobility</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Ready to access the CPMS Admin Dashboard?</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Manage permits, track live facility occupancy, record violations, and issue visitor passes in one unified system.
            </p>
          </div>

          <button
            onClick={() => handleProtectedNavigate('/dashboard')}
            className="px-8 py-4 bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl transition-all hover:scale-105 shrink-0 flex items-center gap-2"
          >
            <span>Launch Admin Portal</span>
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 bg-slate-950 border-t border-slate-900 py-12 px-4 sm:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                NVU
              </div>
              <span className="font-bold text-white text-sm">North Valley University</span>
            </div>
            <p className="text-[11px] text-slate-400">Campus Parking Management Information System (CPMS)</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 text-xs mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-[11px]">
              <li><Link to="/dashboard" className="hover:text-blue-400">Admin Dashboard</Link></li>
              <li><Link to="/availability" className="hover:text-blue-400">Real-Time Availability</Link></li>
              <li><Link to="/facilities" className="hover:text-blue-400">Facilities Directory</Link></li>
              <li><Link to="/permits" className="hover:text-blue-400">Permits</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 text-xs mb-3">Operations & Security</h4>
            <ul className="space-y-2 text-[11px]">
              <li><Link to="/reservations" className="hover:text-blue-400">Reservations</Link></li>
              <li><Link to="/violations" className="hover:text-blue-400">Violations & Citations</Link></li>
              <li><Link to="/visitors" className="hover:text-blue-400">Visitor Passes</Link></li>
              <li><Link to="/service-access" className="hover:text-blue-400">Service Access</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 text-xs mb-3">System Status</h4>
            <div className="space-y-2 text-[11px]">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>CPMS Operational (99.9% Uptime)</span>
              </div>
              <p className="text-slate-400">6 of 6 Facilities Active</p>
              <p className="text-slate-400">License Plate Recognition Feed Active</p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 North Valley University. All rights reserved.</p>
          <p className="text-slate-600">Campus Parking Management Information System</p>
        </div>
      </footer>
    </div>
  );
};
