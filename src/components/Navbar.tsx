import React, { useState } from 'react';
import { Terminal, Menu, X, ArrowUpRight, LogIn, UserCheck, ShieldAlert } from 'lucide-react';
import { AuthState } from '../types';

interface NavbarProps {
  onOpenLogin: () => void;
  onOpenSignup: () => void;
  onReplayIntro: () => void;
  authState: AuthState;
  onGoToDashboard: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenLogin,
  onOpenSignup,
  onReplayIntro,
  authState,
  onGoToDashboard,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#07090D]/95 backdrop-blur-md border-b border-[#202936]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        {/* Brand Lockup */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-3 group">
            {/* Visually Distinct AB Mark */}
            <div className="w-10 h-10 rounded-xl bg-[#0D1117] border-2 border-[#65F58A] flex items-center justify-center text-[#65F58A] shadow-md shadow-[#65F58A]/20 font-mono font-black text-base tracking-tighter shrink-0 group-hover:bg-[#65F58A]/10 transition-colors">
              AB
            </div>
            {/* Wordmark & Subtitle */}
            <div className="flex flex-col">
              <span className="font-mono font-black text-base sm:text-lg tracking-wider text-[#F5F7FA] leading-none">
                ABTALKS<span className="text-[#65F58A]">.</span>
              </span>
              <span className="text-[10px] font-mono text-[#65F58A] tracking-widest uppercase font-bold mt-1">
                60-DAY BUILD
              </span>
            </div>
          </a>

          {/* Replay Intro trigger badge */}
          <button
            onClick={onReplayIntro}
            title="Replay developer launch terminal"
            className="hidden sm:flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#121821] border border-[#202936] text-[#8B95A5] hover:text-[#65F58A] hover:border-[#65F58A]/40 transition-all ml-2"
          >
            <Terminal className="w-3.5 h-3.5 text-[#65F58A]" />
            <span>v1.0</span>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono font-semibold text-[#8B95A5]">
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-[#65F58A] transition-colors cursor-pointer py-1"
          >
            01 // HOW IT WORKS
          </button>
          <button
            onClick={() => scrollToSection('why-60-days')}
            className="hover:text-[#65F58A] transition-colors cursor-pointer py-1"
          >
            02 // WHY 60 DAYS
          </button>
          <button
            onClick={() => scrollToSection('tracks')}
            className="hover:text-[#65F58A] transition-colors cursor-pointer py-1"
          >
            03 // TRACKS
          </button>
          <button
            onClick={() => scrollToSection('proof-system')}
            className="hover:text-[#65F58A] transition-colors cursor-pointer py-1"
          >
            04 // DAILY PROOF
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {authState.isAuthenticated ? (
            <button
              onClick={onGoToDashboard}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#65F58A]/10 border border-[#65F58A]/40 text-[#65F58A] hover:bg-[#65F58A]/20 text-xs font-mono font-bold transition-all shadow-sm"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
          ) : (
            <>
              <button
                onClick={onOpenLogin}
                className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold text-[#8B95A5] hover:text-[#F5F7FA] hover:bg-[#121821] border border-transparent hover:border-[#202936] transition-all flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>LOG IN</span>
              </button>

              <button
                onClick={onOpenSignup}
                className="px-4 py-2 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-black text-xs hover:bg-[#65F58A]/90 transition-all shadow-md shadow-[#65F58A]/20 flex items-center gap-1.5 cursor-pointer"
              >
                <span>START CHALLENGE</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </>
          )}

          {/* Mobile menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden px-3 py-2 rounded-xl bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA] flex items-center gap-1.5 font-mono text-xs font-bold"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-4 h-4 text-[#65F58A]" />
                <span>CLOSE</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4 text-[#65F58A]" />
                <span>MENU</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel - Developer Platform Style */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07090D] border-b border-[#202936] px-4 py-6 space-y-4 font-mono text-xs shadow-2xl relative">
          <div className="flex items-center justify-between text-[11px] text-[#5E6877] pb-2 border-b border-[#202936]">
            <span>DEVELOPER NAVIGATION</span>
            <span className="text-[#65F58A]">$ select_route</span>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="w-full text-left py-3 px-4 rounded-xl bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#65F58A] hover:border-[#65F58A]/40 flex items-center justify-between transition-all"
            >
              <span className="font-bold text-[#F5F7FA]">01 // HOW IT WORKS</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#5E6877]" />
            </button>

            <button
              onClick={() => scrollToSection('why-60-days')}
              className="w-full text-left py-3 px-4 rounded-xl bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#65F58A] hover:border-[#65F58A]/40 flex items-center justify-between transition-all"
            >
              <span className="font-bold text-[#F5F7FA]">02 // WHY 60 DAYS</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#5E6877]" />
            </button>

            <button
              onClick={() => scrollToSection('tracks')}
              className="w-full text-left py-3 px-4 rounded-xl bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#65F58A] hover:border-[#65F58A]/40 flex items-center justify-between transition-all"
            >
              <span className="font-bold text-[#F5F7FA]">03 // TRACKS</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#5E6877]" />
            </button>

            <button
              onClick={() => scrollToSection('proof-system')}
              className="w-full text-left py-3 px-4 rounded-xl bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#65F58A] hover:border-[#65F58A]/40 flex items-center justify-between transition-all"
            >
              <span className="font-bold text-[#F5F7FA]">04 // DAILY PROOF</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#5E6877]" />
            </button>
          </div>

          {!authState.isAuthenticated && (
            <div className="pt-2 grid grid-cols-2 gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
                className="w-full py-3 rounded-xl bg-[#0D1117] border border-[#202936] text-[#F5F7FA] font-bold text-center hover:bg-[#121821]"
              >
                LOG IN
              </button>

              <button
                onClick={() => { setMobileMenuOpen(false); onOpenSignup(); }}
                className="w-full py-3 rounded-xl bg-[#65F58A] text-[#07090D] font-black text-center hover:bg-[#65F58A]/90 shadow-md shadow-[#65F58A]/20"
              >
                START CHALLENGE
              </button>
            </div>
          )}

          <div className="pt-3 border-t border-[#202936] flex items-center justify-between">
            <button
              onClick={() => { setMobileMenuOpen(false); onReplayIntro(); }}
              className="flex items-center gap-1.5 text-xs text-[#8B95A5] hover:text-[#65F58A]"
            >
              <Terminal className="w-3.5 h-3.5 text-[#65F58A]" />
              <span>Replay Launch Terminal</span>
            </button>
            <span className="text-[10px] text-[#5E6877]">ABTALKS BUILD v1.0</span>
          </div>
        </div>
      )}
    </header>
  );
};
