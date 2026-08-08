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
    <header className="sticky top-0 z-40 bg-[#07090D]/90 backdrop-blur-md border-b border-[#202936]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#0D1117] border border-[#202936] group-hover:border-[#65F58A]/50 flex items-center justify-center text-[#65F58A] transition-colors shadow-sm">
              <span className="font-mono font-bold text-xs tracking-tighter">AB</span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-extrabold text-sm tracking-widest text-[#F5F7FA]">
                ABTALKS<span className="text-[#65F58A]">.</span>
              </span>
              <span className="text-[10px] font-mono text-[#8B95A5] -mt-1 hidden sm:inline">
                60-DAY BUILD
              </span>
            </div>
          </a>

          {/* Replay Intro trigger badge */}
          <button
            onClick={onReplayIntro}
            title="Replay developer launch terminal"
            className="hidden sm:flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-[#121821] border border-[#202936] text-[#8B95A5] hover:text-[#65F58A] hover:border-[#65F58A]/30 transition-all"
          >
            <Terminal className="w-3 h-3 text-[#65F58A]" />
            <span>v1.0</span>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-[#8B95A5]">
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-[#F5F7FA] transition-colors cursor-pointer"
          >
            01// HOW IT WORKS
          </button>
          <button
            onClick={() => scrollToSection('why-60-days')}
            className="hover:text-[#F5F7FA] transition-colors cursor-pointer"
          >
            02// WHY 60 DAYS
          </button>
          <button
            onClick={() => scrollToSection('tracks')}
            className="hover:text-[#F5F7FA] transition-colors cursor-pointer"
          >
            03// TRACKS
          </button>
          <button
            onClick={() => scrollToSection('proof-system')}
            className="hover:text-[#F5F7FA] transition-colors cursor-pointer"
          >
            04// DAILY PROOF
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {authState.isAuthenticated ? (
            <button
              onClick={onGoToDashboard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#65F58A]/10 border border-[#65F58A]/30 text-[#65F58A] hover:bg-[#65F58A]/20 text-xs font-mono font-medium transition-all"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
          ) : (
            <>
              <button
                onClick={onOpenLogin}
                className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#8B95A5] hover:text-[#F5F7FA] hover:bg-[#121821] border border-transparent hover:border-[#202936] transition-all flex items-center gap-1"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Log In</span>
              </button>

              <button
                onClick={onOpenSignup}
                className="px-3.5 py-1.5 rounded-lg bg-[#65F58A] text-[#07090D] font-mono font-bold text-xs hover:bg-[#65F58A]/90 transition-all shadow-md shadow-[#65F58A]/10 flex items-center gap-1 cursor-pointer"
              >
                <span>Start Challenge</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D1117] border-b border-[#202936] px-4 py-4 space-y-3 font-mono text-xs animate-fadeIn">
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="w-full text-left py-2 px-3 rounded bg-[#121821] text-[#8B95A5] hover:text-[#F5F7FA] hover:bg-[#121821]/80"
          >
            01 // How It Works
          </button>
          <button
            onClick={() => scrollToSection('why-60-days')}
            className="w-full text-left py-2 px-3 rounded bg-[#121821] text-[#8B95A5] hover:text-[#F5F7FA] hover:bg-[#121821]/80"
          >
            02 // Why 60 Days
          </button>
          <button
            onClick={() => scrollToSection('tracks')}
            className="w-full text-left py-2 px-3 rounded bg-[#121821] text-[#8B95A5] hover:text-[#F5F7FA] hover:bg-[#121821]/80"
          >
            03 // Coding Tracks
          </button>
          <button
            onClick={() => scrollToSection('proof-system')}
            className="w-full text-left py-2 px-3 rounded bg-[#121821] text-[#8B95A5] hover:text-[#F5F7FA] hover:bg-[#121821]/80"
          >
            04 // Daily Proof System
          </button>

          <div className="pt-2 border-t border-[#202936] flex items-center justify-between">
            <button
              onClick={onReplayIntro}
              className="flex items-center gap-1.5 text-xs text-[#8B95A5]"
            >
              <Terminal className="w-3.5 h-3.5 text-[#65F58A]" />
              <span>Replay Intro</span>
            </button>
            <span className="text-[10px] text-[#5E6877]">MOBILE VIEW MODE</span>
          </div>
        </div>
      )}
    </header>
  );
};
