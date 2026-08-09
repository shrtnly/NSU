import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useParking } from '../context/ParkingContext';
import { NvuLogo } from '../components/common/NvuLogo';
import { Lock, Mail, User, Shield, ArrowRight, Eye, EyeOff, CheckCircle2, Building2, Sparkles } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, signup, currentUser } = useParking();

  const redirectPath = searchParams.get('redirect') || '/dashboard';

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Student');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // If already logged in, offer immediate redirect
  if (currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-md w-full text-center space-y-4">
          <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto border border-emerald-500/30">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold">Already Authenticated</h2>
          <p className="text-xs text-slate-400">Signed in as <span className="font-bold text-white">{currentUser.name}</span> ({currentUser.role}).</p>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => navigate(redirectPath)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all"
            >
              Continue to CPMS System →
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-colors"
            >
              Back to Landing Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    const success = login(email, password);
    if (success) {
      navigate(redirectPath);
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name || !email || !password) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    const success = signup(name, email, role, password);
    if (success) {
      navigate(redirectPath);
    }
  };

  const demoLoginAs = (demoEmail, demoName, demoRole) => {
    setEmail(demoEmail);
    setPassword('password123');
    login(demoEmail, 'password123', demoRole);
    navigate(redirectPath);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-md w-full relative z-10 space-y-6">
        
        {/* BRANDING LOGO & TITLE */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center justify-center">
            <NvuLogo className="w-14 h-14" />
          </Link>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white hidden sm:block">North Valley University</h1>
          <p className="text-xs text-slate-400 hidden sm:block">Campus Parking Management System (CPMS)</p>
        </div>

        {/* AUTH CARD */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
          
          {/* TAB SWITCHER */}
          <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => { setMode('login'); setErrorMsg(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mode === 'login'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('signup'); setErrorMsg(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mode === 'signup'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* ERROR ALERT */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">University Email / ID</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex.morgan@nsu.edu"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 mt-2"
              >
                <span>Sign In to CPMS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* SIGNUP FORM */
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">University Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="s.jenkins@nsu.edu"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Role Type</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="Student">Student</option>
                  <option value="Faculty">Faculty Member</option>
                  <option value="Staff">Staff Member</option>
                  <option value="Admin">Parking Administrator</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 mt-2"
              >
                <span>Complete Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* DEMO QUICK ACCESS PRESETS */}
          <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Quick One-Click Demo Logins
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Select role preset</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => demoLoginAs('alex.morgan@nsu.edu', 'Alex Morgan', 'Parking Administrator')}
                className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-blue-500/30 hover:border-blue-500/60 rounded-xl text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="block text-xs font-bold text-blue-400 group-hover:text-blue-300">Alex Morgan</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-blue-500/20 text-blue-300 rounded border border-blue-500/30">Full Admin</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => demoLoginAs('d.ross@nvu.edu', 'David Ross', 'Auditor (Read-Only)')}
                className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-amber-500/30 hover:border-amber-500/60 rounded-xl text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="block text-xs font-bold text-amber-400 group-hover:text-amber-300">David Ross</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-amber-500/20 text-amber-300 rounded border border-amber-500/30">Read-Only</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => demoLoginAs('s.jenkins@nvu.edu', 'Sarah Jenkins', 'Student Representative')}
                className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-emerald-500/30 hover:border-emerald-500/60 rounded-xl text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="block text-xs font-bold text-emerald-400 group-hover:text-emerald-300">Sarah Jenkins</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">Student</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => demoLoginAs('e.carter@nvu.edu', 'Dr. Emily Carter', 'Faculty Member')}
                className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-purple-500/30 hover:border-purple-500/60 rounded-xl text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="block text-xs font-bold text-purple-400 group-hover:text-purple-300">Dr. Emily Carter</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-purple-500/20 text-purple-300 rounded border border-purple-500/30">Faculty</span>
                </div>
              </button>
            </div>
          </div>

        </div>

        {/* RETURN TO LANDING PAGE */}
        <div className="text-center">
          <Link to="/" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors">
            ← Return to NVU Public Landing Page
          </Link>
        </div>

      </div>
    </div>
  );
};
