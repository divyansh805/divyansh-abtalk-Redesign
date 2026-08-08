import React from 'react';
import { UserProfile } from '../types';
import { TRACKS } from '../data/tracks';
import { Terminal, LogOut, Flame, Activity, ArrowLeft, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

interface DashboardPlaceholderProps {
  user: UserProfile;
  onLogout: () => void;
  onReturnToLanding: () => void;
}

export const DashboardPlaceholder: React.FC<DashboardPlaceholderProps> = ({
  user,
  onLogout,
  onReturnToLanding,
}) => {
  const userTrack = TRACKS.find(t => t.id === user.track) || TRACKS[0];

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F7FA] p-4 sm:p-8 bg-grid-pattern font-mono">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Navigation Bar inside Dashboard Placeholder */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#0D1117] border border-[#202936]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#121821] border border-[#202936] text-[#65F58A] flex items-center justify-center font-bold text-xs">
              AB
            </div>
            <div>
              <span className="font-extrabold text-sm text-[#F5F7FA] block">
                ABTALKS STUDENT PORTAL
              </span>
              <span className="text-[10px] text-[#55B8FF]">
                SIMULATED SESSION ACTIVE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onReturnToLanding}
              className="px-3 py-1.5 rounded-lg bg-[#121821] border border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA] text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Landing Page</span>
            </button>

            <button
              onClick={onLogout}
              className="px-3 py-1.5 rounded-lg bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 text-[#FF6B6B] hover:bg-[#FF6B6B]/20 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Development Placeholder Banner */}
        <div className="p-4 rounded-xl bg-[#55B8FF]/10 border border-[#55B8FF]/30 text-[#55B8FF] text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 shrink-0" />
            <span>
              <strong>Route Map /dashboard</strong>: Full Dashboard & Day 12 challenge views are planned for subsequent iterations.
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#0D1117] text-[10px] uppercase font-bold">
            Development Placeholder
          </span>
        </div>

        {/* Student Profile Overview Card */}
        <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#202936]">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#65F58A] animate-pulse"></span>
                <span className="text-xs text-[#65F58A] uppercase font-bold">AUTHENTICATED USER</span>
              </div>
              <h1 className="text-2xl font-bold text-[#F5F7FA] mt-1">
                {user.fullName}
              </h1>
              <p className="text-xs text-[#8B95A5] mt-0.5">
                {user.email} • {user.college} ({user.yearOfStudy})
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3 py-2 rounded-xl bg-[#121821] border border-[#202936] text-center">
                <span className="text-[10px] text-[#5E6877] block">CURRENT STREAK</span>
                <div className="flex items-center justify-center gap-1 text-sm font-bold text-[#F5F7FA]">
                  <Flame className="w-4 h-4 text-[#FFCC66] fill-[#FFCC66]" />
                  <span>{user.streak} DAYS</span>
                </div>
              </div>

              <div className="px-3 py-2 rounded-xl bg-[#121821] border border-[#202936] text-center">
                <span className="text-[10px] text-[#5E6877] block">MOMENTUM</span>
                <div className="flex items-center justify-center gap-1 text-sm font-bold text-[#65F58A]">
                  <Activity className="w-4 h-4 text-[#65F58A]" />
                  <span>{user.momentumScore}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Enrolled Track Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#121821] border border-[#202936] space-y-2">
              <span className="text-[10px] text-[#5E6877] uppercase block">Selected Coding Track</span>
              <h3 className="text-sm font-bold text-[#65F58A]">{userTrack.name}</h3>
              <p className="text-xs text-[#8B95A5] font-sans">{userTrack.description}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#121821] border border-[#202936] space-y-2">
              <span className="text-[10px] text-[#5E6877] uppercase block">Next Target Mission</span>
              <h3 className="text-sm font-bold text-[#55B8FF]">
                {user.streak === 0 ? 'Day 01: Setup & First Commit' : `Day ${user.streak + 1}: Daily Challenge`}
              </h3>
              <p className="text-xs text-[#F5F7FA]">
                {user.streak === 0 ? userTrack.dayOneProject : userTrack.daySixtyProject}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#07090D] border border-[#202936] text-xs text-[#8B95A5] space-y-2">
            <div className="flex items-center gap-2 text-[#65F58A] font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Session saved locally in browser (localStorage)</span>
            </div>
            <p>
              Your account details and track selection have been registered. You can log out anytime to test the login or signup flows on the landing page.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
