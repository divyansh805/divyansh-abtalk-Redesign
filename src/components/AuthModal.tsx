import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, User, GraduationCap, Code, ArrowRight, ShieldCheck, AlertCircle, CheckCircle2, Terminal } from 'lucide-react';
import { TRACKS } from '../data/tracks';
import { UserProfile, TrackId } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'signup';
  initialTrackId?: TrackId;
  onClose: () => void;
  onAuthSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  initialTrackId,
  onClose,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Login form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form states - MUST START STRICTLY BLANK!
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [college, setCollege] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<TrackId>(initialTrackId || 'web-dev');

  // Error state mapping
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setMode(initialMode);
    if (initialTrackId) {
      setSelectedTrack(initialTrackId);
    }
    setErrors({});
    setSuccessMessage(null);
  }, [initialMode, initialTrackId, isOpen]);

  if (!isOpen) return null;

  // Validation functions
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!loginEmail.trim()) {
      newErrors.loginEmail = 'Enter your email address.';
    } else if (!validateEmail(loginEmail.trim())) {
      newErrors.loginEmail = 'Enter a valid email address.';
    }

    if (!loginPassword) {
      newErrors.loginPassword = 'Enter your password.';
    } else if (loginPassword.length < 8) {
      newErrors.loginPassword = 'Password must be at least 8 characters.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    
    // Create mock profile or load from localStorage
    const existing = localStorage.getItem('abtalks_user');
    let user: UserProfile;

    if (existing) {
      try {
        const parsed = JSON.parse(existing);
        user = {
          ...parsed,
          email: loginEmail.trim(),
        };
      } catch {
        user = {
          fullName: 'Student Builder',
          email: loginEmail.trim(),
          college: 'Engineering College',
          yearOfStudy: '3rd Year',
          track: selectedTrack,
          streak: 12,
          momentumScore: 88,
          joinedAt: new Date().toISOString()
        };
      }
    } else {
      user = {
        fullName: 'Student Builder',
        email: loginEmail.trim(),
        college: 'Engineering College',
        yearOfStudy: '3rd Year',
        track: selectedTrack,
        streak: 0,
        momentumScore: 100,
        joinedAt: new Date().toISOString()
      };
    }

    localStorage.setItem('abtalks_user', JSON.stringify(user));
    setSuccessMessage('Authentication successful. Redirecting to dashboard...');

    setTimeout(() => {
      onAuthSuccess(user);
    }, 1200);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    if (!signupEmail.trim()) {
      newErrors.signupEmail = 'Email is required.';
    } else if (!validateEmail(signupEmail.trim())) {
      newErrors.signupEmail = 'Enter a valid email address.';
    }

    if (!signupPassword) {
      newErrors.signupPassword = 'Password is required.';
    } else if (signupPassword.length < 8) {
      newErrors.signupPassword = 'Password must be at least 8 characters.';
    }

    if (!college.trim()) {
      newErrors.college = 'College/University name is required.';
    }

    if (!yearOfStudy) {
      newErrors.yearOfStudy = 'Please select your year of study.';
    }

    if (!selectedTrack) {
      newErrors.selectedTrack = 'Please select a coding track.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const newUser: UserProfile = {
      fullName: fullName.trim(),
      email: signupEmail.trim(),
      college: college.trim(),
      yearOfStudy,
      track: selectedTrack,
      streak: 0,
      momentumScore: 100,
      joinedAt: new Date().toISOString()
    };

    localStorage.setItem('abtalks_user', JSON.stringify(newUser));
    setSuccessMessage('You\'re in. Your 60-day build starts now.');

    setTimeout(() => {
      onAuthSuccess(newUser);
    }, 1200);
  };

  const handleGoogleMock = () => {
    const mockGoogleUser: UserProfile = {
      fullName: 'Student Builder',
      email: 'student@gmail.com',
      college: 'Indian Institute of Technology',
      yearOfStudy: '3rd Year',
      track: selectedTrack,
      streak: 0,
      momentumScore: 100,
      joinedAt: new Date().toISOString()
    };
    localStorage.setItem('abtalks_user', JSON.stringify(mockGoogleUser));
    setSuccessMessage('Google Sign-In successful. Welcome to ABTalks!');
    setTimeout(() => {
      onAuthSuccess(mockGoogleUser);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#07090D]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      
      {/* Container Box */}
      <div className="w-full max-w-lg bg-[#0D1117] border border-[#202936] rounded-2xl p-5 sm:p-7 shadow-2xl relative my-auto animate-fadeIn">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-[#121821] border border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA] transition-colors"
          aria-label="Close authentication panel"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#65F58A]">
          <Terminal className="w-4 h-4" />
          <span>ABTALKS AUTHENTICATION</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold text-[#F5F7FA] tracking-tight">
          {mode === 'login' ? 'Welcome Back, Builder' : 'Start Your 60-Day Challenge'}
        </h2>
        <p className="text-xs sm:text-sm text-[#8B95A5] mt-1 mb-6">
          {mode === 'login' 
            ? 'Enter your credentials to access your daily streak portal.' 
            : 'Fill in your details to choose your track and set up your daily proof record.'}
        </p>

        {/* Success Alert Banner */}
        {successMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-[#65F58A]/10 border border-[#65F58A]/40 text-[#65F58A] text-xs font-mono flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Mode Toggle Switch Header */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#07090D] border border-[#202936] mb-6 font-mono text-xs">
          <button
            type="button"
            onClick={() => { setMode('login'); setErrors({}); }}
            className={`py-2 rounded-lg font-bold transition-all ${
              mode === 'login' 
                ? 'bg-[#121821] text-[#F5F7FA] border border-[#202936] shadow-sm' 
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setErrors({}); }}
            className={`py-2 rounded-lg font-bold transition-all ${
              mode === 'signup' 
                ? 'bg-[#121821] text-[#65F58A] border border-[#202936] shadow-sm' 
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Google Quick Auth Option */}
        <button
          type="button"
          onClick={handleGoogleMock}
          className="w-full py-2.5 px-4 mb-5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#5E6877] text-xs font-mono font-medium text-[#F5F7FA] transition-all flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"/>
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
            <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12.5s.7 2.8 1.9 5.2l3.7-2.9z"/>
            <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="relative mb-5 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#202936]"></div>
          </div>
          <span className="relative px-3 bg-[#0D1117] text-[10px] font-mono text-[#5E6877] uppercase">
            or with email
          </span>
        </div>

        {/* LOGIN FORM */}
        {mode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-[#8B95A5] mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#5E6877] absolute left-3 top-3" />
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="e.g. arjun@college.edu"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] placeholder-[#5E6877] transition-all"
                />
              </div>
              {errors.loginEmail && (
                <p className="mt-1 text-[11px] text-[#FF6B6B] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.loginEmail}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[#8B95A5] mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#5E6877] absolute left-3 top-3" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] placeholder-[#5E6877] transition-all"
                />
              </div>
              {errors.loginPassword && (
                <p className="mt-1 text-[11px] text-[#FF6B6B] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.loginPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-2 rounded-xl bg-[#65F58A] text-[#07090D] font-bold text-sm hover:bg-[#65F58A]/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#65F58A]/10"
            >
              <span>Log In to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-3 text-center text-[11px] text-[#8B95A5]">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => { setMode('signup'); setErrors({}); }}
                className="text-[#65F58A] underline font-bold hover:text-[#65F58A]/80 cursor-pointer"
              >
                Create one now
              </button>
            </div>
          </form>
        ) : (
          /* SIGNUP FORM - FIELDS START BLANK! */
          <form onSubmit={handleSignupSubmit} className="space-y-3 font-mono text-xs">
            
            {/* Full Name */}
            <div>
              <label className="block text-[#8B95A5] mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#5E6877] absolute left-3 top-3" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Arjun Sharma"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] placeholder-[#5E6877] transition-all"
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-[#FF6B6B] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-[#8B95A5] mb-1">Email Address *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#5E6877] absolute left-3 top-3" />
                <input
                  type="email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="e.g. arjun@college.edu"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] placeholder-[#5E6877] transition-all"
                />
              </div>
              {errors.signupEmail && (
                <p className="mt-1 text-[11px] text-[#FF6B6B] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.signupEmail}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#8B95A5] mb-1">Password * (Min 8 chars)</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#5E6877] absolute left-3 top-3" />
                <input
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] placeholder-[#5E6877] transition-all"
                />
              </div>
              {errors.signupPassword && (
                <p className="mt-1 text-[11px] text-[#FF6B6B] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.signupPassword}
                </p>
              )}
            </div>

            {/* College & Year Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[#8B95A5] mb-1">College / University *</label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-[#5E6877] absolute left-3 top-3" />
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. IIT Bombay, DTU..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] placeholder-[#5E6877] transition-all text-xs"
                  />
                </div>
                {errors.college && (
                  <p className="mt-1 text-[10px] text-[#FF6B6B] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.college}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[#8B95A5] mb-1">Year of Study *</label>
                <select
                  value={yearOfStudy}
                  onChange={(e) => setYearOfStudy(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] transition-all text-xs"
                >
                  <option value="" disabled>Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                  <option value="Graduated / Other">Graduated / Other</option>
                </select>
                {errors.yearOfStudy && (
                  <p className="mt-1 text-[10px] text-[#FF6B6B] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.yearOfStudy}
                  </p>
                )}
              </div>
            </div>

            {/* Track Selector */}
            <div>
              <label className="block text-[#8B95A5] mb-1">Choose Your Track *</label>
              <select
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value as TrackId)}
                className="w-full px-3 py-2 rounded-xl bg-[#07090D] border border-[#202936] focus:border-[#65F58A] focus:outline-none text-[#F5F7FA] transition-all text-xs"
              >
                {TRACKS.map(t => (
                  <option key={t.id} value={t.id}>{t.name} — ({t.popularFor})</option>
                ))}
              </select>
              {errors.selectedTrack && (
                <p className="mt-1 text-[10px] text-[#FF6B6B] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.selectedTrack}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-2 rounded-xl bg-[#65F58A] text-[#07090D] font-bold text-sm hover:bg-[#65F58A]/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#65F58A]/10"
            >
              <span>Create Account & Start Challenge</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 text-center text-[11px] text-[#8B95A5]">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => { setMode('login'); setErrors({}); }}
                className="text-[#65F58A] underline font-bold hover:text-[#65F58A]/80 cursor-pointer"
              >
                Log in
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
