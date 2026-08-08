import React, { useState } from 'react';
import { UserProfile } from '../types';
import { TRACKS } from '../data/tracks';
import { FRESH_STUDENT_DASHBOARD_DATA, DashboardData } from '../data/mockDashboard';
import { 
  Flame, GitCommit, Share2, CheckCircle2, Clock, ArrowRight, ShieldCheck, 
  Activity, Trophy, Sparkles, Terminal, LogOut, ArrowLeft, User, Check, X
} from 'lucide-react';

interface StudentDashboardProps {
  user?: UserProfile | null;
  onLogout: () => void;
  onReturnToLanding: () => void;
  onNavigate?: (route: '/' | '/dashboard' | '/day/3' | '/day/12') => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  onLogout,
  onReturnToLanding,
  onNavigate
}) => {
  // Navigation tab state for mobile/desktop views
  const [activeTab, setActiveTab] = useState<'home' | 'mission' | 'progress' | 'achievements' | 'profile'>('home');

  // Fresh student base dashboard state
  const [dashData, setDashData] = useState<DashboardData>(() => {
    const base = { ...FRESH_STUDENT_DASHBOARD_DATA };
    if (user) {
      base.student = {
        ...base.student,
        fullName: user.fullName || 'Builder',
        email: user.email || 'builder@college.edu.in',
        college: user.college || '',
        yearOfStudy: user.yearOfStudy || '',
        track: user.track || 'web-dev',
        avatarInitials: user.fullName ? user.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'B',
        githubHandle: user.githubHandle || '',
        linkedinUrl: user.linkedinUrl || ''
      };
    }
    return base;
  });

  // Track active student profile
  const [studentProfile, setStudentProfile] = useState<UserProfile>(() => {
    if (user) return user;
    return {
      fullName: dashData.student.fullName,
      email: dashData.student.email,
      college: dashData.student.college,
      yearOfStudy: dashData.student.yearOfStudy,
      track: dashData.student.track,
      streak: 0,
      momentumScore: 0,
      joinedAt: 'Today',
      githubHandle: dashData.student.githubHandle,
      linkedinUrl: dashData.student.linkedinUrl
    };
  });

  // Proof submission states for Day 1
  const [githubInput, setGithubInput] = useState('');
  const [linkedinInput, setLinkedinInput] = useState('');
  const [submittedToday, setSubmittedToday] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);

  // Profile drawer state
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);

  // Active track details
  const activeTrackObj = TRACKS.find(t => t.id === (studentProfile.track || 'web-dev')) || TRACKS[0];

  // Handle local submission of Day 1 proof
  const handleSubmitProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubInput && !linkedinInput) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedToday(true);
      setDashData(prev => ({
        ...prev,
        challenge: {
          ...prev.challenge,
          currentDay: 1,
          streakDays: 1,
          completedDaysCount: 1,
          completionPercentage: 1.67
        },
        proofHealth: {
          ...prev.proofHealth,
          githubCount: 1,
          githubTotalNeeded: 1,
          githubStatus: 'VERIFIED',
          linkedinCount: 1,
          linkedinTotalNeeded: 1,
          linkedinStatus: 'VERIFIED',
          lastCommitHash: '8f2a9d1',
          lastCommitTime: 'Just now'
        },
        standing: {
          rank: 1240,
          totalBuilders: 1240,
          percentile: 'Day 1 Finisher',
          momentumScore: 25,
          momentumFactors: [
            'Day 1 GitHub commit verified',
            'Day 1 LinkedIn post published'
          ]
        },
        achievements: prev.achievements.map(ach => 
          ach.id === 'first-commit' ? { ...ach, unlocked: true, unlockedAt: 'Day 1' } : ach
        ),
        daysGrid: prev.daysGrid.map((day, idx) => 
          idx === 0 ? { ...day, status: 'completed' } : day
        )
      }));
    }, 600);
  };

  const studentFirstName = studentProfile.fullName ? studentProfile.fullName.trim().split(' ')[0] : 'BUILDER';

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F7FA] font-sans selection:bg-[#65F58A]/20 selection:text-[#65F58A] pb-24 md:pb-12 bg-grid-pattern">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#07090D]/95 backdrop-blur-md border-b border-[#202936]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          {/* Brand Lockup */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onReturnToLanding}
              className="flex items-center gap-2.5 group cursor-pointer"
              title="Return to ABTalks Landing Page"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0D1117] border-2 border-[#65F58A] flex items-center justify-center text-[#65F58A] shadow-md shadow-[#65F58A]/20 font-mono font-black text-sm shrink-0 group-hover:bg-[#65F58A]/10 transition-colors">
                AB
              </div>
              <div className="flex flex-col text-left">
                <span className="font-mono font-black text-base tracking-wider text-[#F5F7FA] leading-none">
                  ABTALKS<span className="text-[#65F58A]">.</span>
                </span>
                <span className="text-[9px] font-mono text-[#65F58A] tracking-widest uppercase font-bold mt-0.5">
                  60-DAY BUILD
                </span>
              </div>
            </button>

            {/* Day 0 / 60 Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#121821] border border-[#202936] font-mono text-xs text-[#8B95A5]">
              <span className="w-2 h-2 rounded-full bg-[#65F58A] animate-pulse"></span>
              <span className="text-[#F5F7FA] font-bold">DAY {dashData.challenge.currentDay}</span>
              <span className="text-[#5E6877]">/ 60</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 text-xs font-mono font-semibold text-[#8B95A5]">
            <button
              onClick={() => setActiveTab('home')}
              className={`py-1 transition-colors cursor-pointer ${activeTab === 'home' ? 'text-[#65F58A] border-b-2 border-[#65F58A]' : 'hover:text-[#F5F7FA]'}`}
            >
              01 // DASHBOARD
            </button>
            <button
              onClick={() => setActiveTab('mission')}
              className={`py-1 transition-colors cursor-pointer ${activeTab === 'mission' ? 'text-[#65F58A] border-b-2 border-[#65F58A]' : 'hover:text-[#F5F7FA]'}`}
            >
              02 // TODAY'S TASK
            </button>
            <button
              onClick={() => setActiveTab('progress')}
              className={`py-1 transition-colors cursor-pointer ${activeTab === 'progress' ? 'text-[#65F58A] border-b-2 border-[#65F58A]' : 'hover:text-[#F5F7FA]'}`}
            >
              03 // PROGRESS
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`py-1 transition-colors cursor-pointer ${activeTab === 'achievements' ? 'text-[#65F58A] border-b-2 border-[#65F58A]' : 'hover:text-[#F5F7FA]'}`}
            >
              04 // ACHIEVEMENTS
            </button>
          </nav>

          {/* User Profile Pill & Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setProfileDrawerOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D1117] border border-[#202936] hover:border-[#65F58A]/50 transition-all text-xs font-mono cursor-pointer"
            >
              <div className="w-6 h-6 rounded-lg bg-[#65F58A]/20 border border-[#65F58A]/40 text-[#65F58A] font-bold flex items-center justify-center text-[10px]">
                {dashData.student.avatarInitials}
              </div>
              <span className="text-[#F5F7FA] font-bold hidden xs:inline">
                {studentFirstName}
              </span>
              <span className="text-[10px] text-[#65F58A] bg-[#65F58A]/10 px-1.5 py-0.5 rounded border border-[#65F58A]/30 font-bold">
                {dashData.challenge.streakDays}D
              </span>
            </button>

            <button
              onClick={onReturnToLanding}
              title="Return to Landing Page"
              className="p-2 rounded-xl bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA] hover:bg-[#121821] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={onLogout}
              title="Log Out"
              className="p-2 rounded-xl bg-[#0D1117] border border-[#202936] text-[#8B95A5] hover:text-[#FF6B6B] hover:border-[#FF6B6B]/40 hover:bg-[#FF6B6B]/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">

        {/* Welcome Greeting Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0D1117] border border-[#202936] rounded-2xl p-4 sm:p-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#65F58A] animate-pulse"></span>
              <span className="text-[#65F58A] font-bold uppercase tracking-wider">
                {studentProfile.college ? `${studentProfile.college} • ${studentProfile.yearOfStudy || 'Enrolled Student'}` : 'READY TO BUILD'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-[#F5F7FA] tracking-tight uppercase">
              WELCOME, {studentFirstName}.
            </h1>
            <p className="text-xs text-[#8B95A5] font-mono">
              {studentProfile.track ? (
                <>ENROLLED TRACK: <span className="text-[#38BDF8] font-bold">{activeTrackObj.name.toUpperCase()}</span></>
              ) : (
                <span className="text-[#FFCC66] font-bold">TRACK NOT SELECTED &nbsp;
                  <button 
                    onClick={() => setProfileDrawerOpen(true)}
                    className="text-[#65F58A] underline cursor-pointer hover:text-white"
                  >
                    [ COMPLETE PROFILE → ]
                  </button>
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#202936]/60">
            <div className="bg-[#121821] border border-[#202936] px-3.5 py-2 rounded-xl text-left font-mono">
              <span className="text-[10px] text-[#5E6877] block font-semibold">DAY PROGRESS</span>
              <span className="text-sm font-extrabold text-[#F5F7FA]">
                DAY {dashData.challenge.currentDay} / 60
              </span>
            </div>

            <div className="bg-[#121821] border border-[#202936] px-3.5 py-2 rounded-xl text-left font-mono">
              <span className="text-[10px] text-[#5E6877] block font-semibold">MOMENTUM</span>
              <div className="flex items-center gap-1 text-sm font-extrabold text-[#65F58A]">
                <Activity className="w-3.5 h-3.5 text-[#65F58A]" />
                <span>{dashData.standing.momentumScore}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* TAB 1: OVERVIEW / HOME */}
        {activeTab === 'home' && (
          <div className="space-y-6">

            {/* Row 1: Current Streak & Today's Mission */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* 1. CURRENT STREAK CARD */}
              <div className="lg:col-span-5 bg-[#0D1117] border-2 border-[#65F58A]/50 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col justify-between glow-green">
                
                {/* Background Radial Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#65F58A]/10 rounded-full blur-2xl pointer-events-none"></div>

                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#202936] mb-4 font-mono">
                    <div className="flex items-center gap-2">
                      <Flame className="w-4 h-4 text-[#65F58A]" />
                      <span className="text-xs font-extrabold text-[#F5F7FA] tracking-wider uppercase">
                        CURRENT STREAK
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-[#65F58A] bg-[#65F58A]/10 px-2 py-0.5 rounded border border-[#65F58A]/30">
                      {dashData.challenge.streakDays > 0 ? `${dashData.challenge.streakDays}D ACTIVE ✓` : 'READY TO START'}
                    </span>
                  </div>

                  {/* Big Streak Number Display */}
                  <div className="py-2 flex items-baseline gap-3">
                    <span className="text-6xl sm:text-7xl font-black text-[#F5F7FA] font-mono tracking-tight leading-none">
                      {dashData.challenge.streakDays}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-mono font-black text-xl text-[#65F58A] leading-none">
                        DAYS
                      </span>
                      <span className="font-mono text-xs text-[#8B95A5] mt-1">
                        {dashData.challenge.streakDays > 0 ? '↗ Flame Active' : 'Start Day 1 to build streak'}
                      </span>
                    </div>
                  </div>

                  {/* Message */}
                  <p className="text-xs text-[#8B95A5] mt-3 font-mono leading-relaxed">
                    {dashData.challenge.streakDays > 0
                      ? 'Streak active! Keep shipping daily commits to build public momentum.'
                      : 'Your first build starts today.'}
                  </p>
                </div>

                {/* 7 Days Flame Record */}
                <div className="pt-5 mt-5 border-t border-[#202936] font-mono">
                  <div className="flex items-center justify-between text-[10px] text-[#5E6877] mb-2 font-bold uppercase">
                    <span>LAST 7 DAYS FLAME RECORD</span>
                    <span className="text-[#65F58A]">{dashData.challenge.streakDays > 0 ? `${dashData.challenge.streakDays}/7 VERIFIED` : '0/7 VERIFIED'}</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5 text-center">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((dayLetter, idx) => {
                      const isDone = dashData.challenge.streakDays > 0 && idx < dashData.challenge.streakDays;
                      const isToday = idx === 6 || idx === dashData.challenge.streakDays;
                      return (
                        <div key={idx} className="flex flex-col items-center gap-1">
                          <div 
                            className={`w-full h-8 rounded-lg flex items-center justify-center font-bold text-xs transition-all ${
                              isDone 
                                ? 'bg-[#65F58A] text-[#07090D] shadow-sm shadow-[#65F58A]/30' 
                                : isToday && submittedToday
                                ? 'bg-[#65F58A] text-[#07090D]'
                                : isToday
                                ? 'bg-[#38BDF8]/20 border border-[#38BDF8] text-[#38BDF8] animate-pulse'
                                : 'bg-[#121821] border border-[#202936] text-[#5E6877]'
                            }`}
                          >
                            {isDone || (isToday && submittedToday) ? '✓' : isToday ? '●' : '○'}
                          </div>
                          <span className="text-[9px] text-[#5E6877] font-bold">{dayLetter}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* 2. TODAY'S MISSION CARD */}
              <div className="lg:col-span-7 bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl flex flex-col justify-between space-y-4">
                
                {/* Header Tag */}
                <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#38BDF8]" />
                    <span className="font-extrabold text-[#F5F7FA] tracking-wide">
                      TODAY'S MISSION // DAY {dashData.todayMission.day}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded border border-[#38BDF8]/30 font-bold">
                    DAY 1
                  </span>
                </div>

                {/* Mission Title & Details */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2 py-0.5 rounded bg-[#121821] border border-[#202936] text-[#65F58A] font-bold">
                      BUILD TIME ~{dashData.todayMission.estimatedMinutes} MIN
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#121821] border border-[#202936] text-[#FFCC66] font-bold">
                      DIFFICULTY {dashData.todayMission.difficulty.toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#121821] border border-[#202936] text-[#38BDF8] font-bold">
                      TRACK {activeTrackObj.name.toUpperCase()}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-[#F5F7FA] font-sans leading-tight">
                    {dashData.todayMission.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#8B95A5] font-sans leading-relaxed">
                    {dashData.todayMission.description}
                  </p>
                </div>

                {/* Deliverables Preview */}
                <div className="bg-[#121821] border border-[#202936] rounded-xl p-3.5 space-y-2 font-mono text-xs">
                  <span className="text-[10px] text-[#5E6877] font-bold block uppercase tracking-wider">
                    TARGET DELIVERABLES
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#F5F7FA]">
                    {dashData.todayMission.keyDeliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#65F58A] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action Button */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="text-[11px] font-mono text-[#8B95A5]">
                    Status: {submittedToday ? (
                      <span className="text-[#65F58A] font-bold">COMPLETED ✓</span>
                    ) : (
                      <span className="text-[#FFCC66] font-bold">AWAITING FIRST BUILD ●</span>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-2">
                    {onNavigate && (
                      <button
                        onClick={() => onNavigate('/day/3')}
                        className="w-full sm:w-auto px-4 py-3.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#38BDF8] font-mono font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>DAY 3 SPEC →</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setActiveTab('mission');
                        setShowTaskModal(true);
                      }}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-extrabold text-xs sm:text-sm hover:bg-[#65F58A]/90 transition-all shadow-lg shadow-[#65F58A]/20 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                    >
                      <span>{submittedToday ? 'VIEW SUBMITTED PROOF' : 'START DAY 1 →'}</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Row 2: Challenge Progress & Daily Proof */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* 3. CHALLENGE PROGRESS CARD */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                    <Clock className="w-4 h-4 text-[#65F58A]" />
                    <span>CHALLENGE PROGRESS</span>
                  </div>
                  <span className="text-[#65F58A] font-bold">
                    {dashData.challenge.completedDaysCount} / 60 DAYS
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 font-mono">
                  <div className="flex justify-between text-xs text-[#8B95A5]">
                    <span>OVERALL COMPLETION</span>
                    <span className="text-[#65F58A] font-bold">{dashData.challenge.completionPercentage}%</span>
                  </div>
                  <div className="w-full h-3.5 bg-[#07090D] rounded-full overflow-hidden p-0.5 border border-[#202936]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#38BDF8] to-[#65F58A] rounded-full transition-all duration-1000"
                      style={{ width: `${dashData.challenge.completionPercentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Metrics Breakdown */}
                <div className="grid grid-cols-3 gap-2 pt-2 font-mono text-center">
                  <div className="bg-[#121821] border border-[#202936] p-2.5 rounded-xl">
                    <span className="text-[10px] text-[#5E6877] block font-bold">COMPLETED</span>
                    <span className="text-base font-extrabold text-[#65F58A]">{dashData.challenge.completedDaysCount}</span>
                  </div>
                  <div className="bg-[#121821] border border-[#202936] p-2.5 rounded-xl">
                    <span className="text-[10px] text-[#5E6877] block font-bold">REMAINING</span>
                    <span className="text-base font-extrabold text-[#F5F7FA]">{60 - dashData.challenge.completedDaysCount}</span>
                  </div>
                  <div className="bg-[#121821] border border-[#202936] p-2.5 rounded-xl">
                    <span className="text-[10px] text-[#5E6877] block font-bold">TARGET</span>
                    <span className="text-xs font-bold text-[#38BDF8] block mt-1">60 DAYS</span>
                  </div>
                </div>
              </div>

              {/* 4. DAILY PROOF HEALTH CARD */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                    <span>DAILY PROOF</span>
                  </div>
                  <span className="text-[10px] text-[#8B95A5] bg-[#121821] px-2 py-0.5 rounded border border-[#202936] font-bold">
                    VERIFICATION ENGINE
                  </span>
                </div>

                {/* Status List */}
                <div className="space-y-2.5 font-mono text-xs">
                  {/* GitHub */}
                  <div className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <GitCommit className="w-4 h-4 text-[#65F58A]" />
                      <div>
                        <span className="text-[#F5F7FA] font-bold block">GITHUB PROOF</span>
                        <span className="text-[10px] text-[#8B95A5]">{dashData.proofHealth.lastCommitTime}</span>
                      </div>
                    </div>
                    <span className={`text-[10px] font-extrabold px-2 py-1 rounded border ${
                      dashData.proofHealth.githubCount > 0
                        ? 'bg-[#65F58A]/10 border-[#65F58A]/30 text-[#65F58A]'
                        : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
                    }`}>
                      {dashData.proofHealth.githubCount} / {dashData.proofHealth.githubTotalNeeded}
                    </span>
                  </div>

                  {/* LinkedIn */}
                  <div className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Share2 className="w-4 h-4 text-[#38BDF8]" />
                      <div>
                        <span className="text-[#F5F7FA] font-bold block">LINKEDIN PROOF</span>
                        <span className="text-[10px] text-[#8B95A5]">Public learning log</span>
                      </div>
                    </div>
                    <span className={`text-[10px] font-extrabold px-2 py-1 rounded border ${
                      dashData.proofHealth.linkedinCount > 0
                        ? 'bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#38BDF8]'
                        : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
                    }`}>
                      {dashData.proofHealth.linkedinCount} / {dashData.proofHealth.linkedinTotalNeeded}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#07090D] border border-[#202936] font-mono text-[11px] text-[#8B95A5]">
                  Complete Day 1 build and submit commit & post links to record initial proof.
                </div>
              </div>

            </div>

            {/* Row 3: Student Standing & Achievements & Momentum */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* 5. STUDENT STANDING CARD */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                    <Trophy className="w-4 h-4 text-[#FFCC66]" />
                    <span>YOUR STANDING</span>
                  </div>
                  <span className="text-xs text-[#8B95A5] font-bold">
                    {dashData.standing.rank ? `#${dashData.standing.rank}` : 'UNRANKED'}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#121821] border border-[#202936] font-mono text-center space-y-1">
                  <span className="text-xl font-black text-[#FFCC66] block">
                    {dashData.standing.rank ? `#${dashData.standing.rank}` : 'NOT RANKED YET'}
                  </span>
                  <p className="text-xs text-[#8B95A5] font-sans">
                    Complete your first build to enter the challenge leaderboard.
                  </p>
                </div>
              </div>

              {/* 6. ACHIEVEMENTS CARD */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                    <Sparkles className="w-4 h-4 text-[#65F58A]" />
                    <span>ACHIEVEMENTS</span>
                  </div>
                  <button
                    onClick={() => setActiveTab('achievements')}
                    className="text-xs text-[#65F58A] hover:underline font-bold"
                  >
                    VIEW ALL →
                  </button>
                </div>

                <div className="space-y-1.5 font-mono text-xs">
                  {dashData.achievements.slice(0, 5).map((ach) => (
                    <div 
                      key={ach.id} 
                      className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${
                        ach.unlocked 
                          ? 'bg-[#121821] border-[#65F58A]/30 text-[#F5F7FA]' 
                          : 'bg-[#07090D] border-[#202936] text-[#5E6877]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={ach.unlocked ? 'text-[#65F58A] font-bold' : 'text-[#5E6877]'}>
                          {ach.unlocked ? '✓' : '○'}
                        </span>
                        <span className="font-bold text-[11px] uppercase tracking-wide">{ach.title}</span>
                      </div>
                      <span className="text-[9px] text-[#5E6877] uppercase font-bold">
                        {ach.unlocked ? 'UNLOCKED' : 'LOCKED'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. MOMENTUM CARD */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                    <Activity className="w-4 h-4 text-[#38BDF8]" />
                    <span>MOMENTUM</span>
                  </div>
                  <span className="text-xs text-[#38BDF8] font-bold">
                    {dashData.standing.momentumScore}%
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#121821] border border-[#202936] font-mono text-center space-y-1">
                  <span className="text-3xl font-black text-[#F5F7FA] block">
                    {dashData.standing.momentumScore}%
                  </span>
                  <p className="text-xs text-[#8B95A5] font-sans">
                    Start building to create momentum.
                  </p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: TODAY'S MISSION VIEW */}
        {(activeTab === 'mission' || showTaskModal) && (
          <div className="space-y-6">
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 shadow-2xl space-y-6 font-mono">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#202936]">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#38BDF8] font-bold">
                    <Terminal className="w-4 h-4" />
                    <span>DAY {dashData.todayMission.day} MISSION PORTAL</span>
                  </div>
                  <h1 className="text-2xl font-black text-[#F5F7FA] mt-1 font-sans">
                    {dashData.todayMission.title}
                  </h1>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-[#121821] border border-[#202936] text-xs text-[#65F58A] font-bold">
                    ~{dashData.todayMission.estimatedMinutes} MINS
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#121821] border border-[#202936] text-xs text-[#FFCC66] font-bold">
                    {dashData.todayMission.difficulty}
                  </span>
                </div>
              </div>

              {/* Mission Description & Instructions */}
              <div className="space-y-3 font-sans">
                <h3 className="font-mono font-bold text-xs text-[#5E6877] uppercase tracking-wider">
                  MISSION BRIEFING
                </h3>
                <p className="text-sm text-[#F5F7FA] leading-relaxed">
                  {dashData.todayMission.description}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="bg-[#121821] border border-[#202936] rounded-xl p-4 space-y-3 font-mono text-xs">
                <span className="text-[10px] text-[#5E6877] font-bold block uppercase">
                  REQUIRED DELIVERABLES
                </span>
                <div className="space-y-2">
                  {dashData.todayMission.keyDeliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[#F5F7FA]">
                      <CheckCircle2 className="w-4 h-4 text-[#65F58A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Terminal Code Hint */}
              <div className="bg-[#07090D] border border-[#202936] rounded-xl p-3.5 space-y-1">
                <span className="text-[10px] text-[#5E6877] block font-bold">SAMPLE COMMIT MESSAGE</span>
                <code className="text-xs text-[#65F58A] block font-mono">
                  {dashData.todayMission.codeHint}
                </code>
              </div>

              {/* Dual Proof Submission Form */}
              <div className="bg-[#121821] border-2 border-[#65F58A]/40 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#202936]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F5F7FA]">
                    <ShieldCheck className="w-4 h-4 text-[#65F58A]" />
                    <span>SUBMIT DAY 1 DUAL PROOF</span>
                  </div>
                  <span className="text-[10px] text-[#65F58A] bg-[#65F58A]/10 px-2 py-0.5 rounded font-bold">
                    DAY 1 SUBMISSION
                  </span>
                </div>

                <form onSubmit={handleSubmitProof} className="space-y-4">
                  {/* GitHub Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-[#8B95A5] font-bold flex items-center justify-between">
                      <span>1. GitHub Repository / Commit Link *</span>
                      <span className="text-[#65F58A] text-[10px]">VERIFIES ACTUAL CODE</span>
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/username/abtalks-60day-build"
                      value={githubInput}
                      onChange={(e) => setGithubInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-xs text-[#F5F7FA] focus:outline-none focus:border-[#65F58A]"
                    />
                  </div>

                  {/* LinkedIn Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-[#8B95A5] font-bold flex items-center justify-between">
                      <span>2. LinkedIn Public Post Link *</span>
                      <span className="text-[#38BDF8] text-[10px]">PUBLIC LEARNING LOG</span>
                    </label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/posts/username-day1-abtalks"
                      value={linkedinInput}
                      onChange={(e) => setLinkedinInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-xs text-[#F5F7FA] focus:outline-none focus:border-[#38BDF8]"
                    />
                  </div>

                  {submittedToday ? (
                    <div className="p-3 bg-[#65F58A]/10 border border-[#65F58A]/40 rounded-xl text-center text-xs text-[#65F58A] font-bold flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>DAY 1 PROOF SUBMITTED & STREAK IGNITED!</span>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-black text-xs hover:bg-[#65F58A]/90 transition-all shadow-md shadow-[#65F58A]/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>VERIFYING COMMIT & POST...</span>
                      ) : (
                        <>
                          <span>SUBMIT DUAL PROOF FOR DAY 1</span>
                          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                        </>
                      )}
                    </button>
                  )}
                </form>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: PROGRESS & GRID VIEW */}
        {activeTab === 'progress' && (
          <div className="space-y-6">
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 shadow-2xl space-y-6 font-mono">
              <div className="flex items-center justify-between pb-4 border-b border-[#202936]">
                <div>
                  <h2 className="text-xl font-bold text-[#F5F7FA]">60-DAY CONTRIBUTION GRAPH</h2>
                  <p className="text-xs text-[#8B95A5]">Visual record of every commit shipped across 60 days.</p>
                </div>
                <span className="text-xs text-[#65F58A] bg-[#65F58A]/10 px-2.5 py-1 rounded border border-[#65F58A]/30 font-bold">
                  {dashData.challenge.completedDaysCount} / 60 DAYS
                </span>
              </div>

              {/* 60 Days Contribution Grid */}
              <div className="space-y-2">
                <div className="grid grid-cols-10 sm:grid-cols-12 gap-1.5">
                  {dashData.daysGrid.map((day) => {
                    let cellBg = 'bg-[#121821] border-[#202936] text-[#5E6877]';
                    if (day.status === 'completed') {
                      cellBg = 'bg-[#65F58A] text-[#07090D] shadow-sm shadow-[#65F58A]/30 font-bold';
                    } else if (day.status === 'current') {
                      cellBg = 'bg-[#38BDF8] text-[#07090D] font-bold animate-pulse';
                    }

                    return (
                      <button
                        key={day.dayNumber}
                        onClick={() => {
                          if (day.dayNumber === 3) onNavigate?.('/day/3');
                          else if (day.dayNumber === 12) onNavigate?.('/day/12');
                        }}
                        className={`h-9 rounded-lg border flex flex-col items-center justify-center text-[10px] cursor-pointer transition-all hover:scale-105 ${cellBg}`}
                        title={`Day ${day.dayNumber}: ${day.status.toUpperCase()} ${day.dayNumber === 3 || day.dayNumber === 12 ? '(Click to view)' : ''}`}
                      >
                        <span>{day.dayNumber}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#202936] text-xs text-[#8B95A5]">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#65F58A]"></div>
                  <span>Verified Commit</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#38BDF8]"></div>
                  <span>Today's Target</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-[#121821] border border-[#202936]"></div>
                  <span>Upcoming Day</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ACHIEVEMENTS VIEW */}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 shadow-2xl space-y-6 font-mono">
              <div className="flex items-center justify-between pb-4 border-b border-[#202936]">
                <div>
                  <h2 className="text-xl font-bold text-[#F5F7FA]">ACHIEVEMENTS & MILESTONES</h2>
                  <p className="text-xs text-[#8B95A5]">Badges earned by shipping code consistently on ABTalks.</p>
                </div>
                <span className="text-xs text-[#FFCC66] font-bold">
                  {dashData.achievements.filter(a => a.unlocked).length} / {dashData.achievements.length} UNLOCKED
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {dashData.achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className={`p-4 rounded-xl border space-y-2 transition-all ${
                      ach.unlocked
                        ? 'bg-[#121821] border-[#65F58A]/40 text-[#F5F7FA] shadow-md'
                        : 'bg-[#07090D] border-[#202936] text-[#5E6877]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                        ach.unlocked ? 'bg-[#65F58A]/20 text-[#65F58A]' : 'bg-[#121821] text-[#5E6877]'
                      }`}>
                        {ach.unlocked ? '✓' : '🔒'}
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        ach.unlocked ? 'bg-[#65F58A]/10 text-[#65F58A]' : 'bg-[#202936] text-[#5E6877]'
                      }`}>
                        {ach.unlocked ? `UNLOCKED (${ach.unlockedAt})` : 'LOCKED'}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-[#F5F7FA]">{ach.title}</h3>
                    <p className="text-xs text-[#8B95A5] font-sans">{ach.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5 / DRAWER: PROFILE & SETTINGS */}
        {(activeTab === 'profile' || profileDrawerOpen) && (
          <div className="space-y-6">
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 shadow-2xl space-y-6 font-mono">
              <div className="flex items-center justify-between pb-4 border-b border-[#202936]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#65F58A]/20 border border-[#65F58A]/40 text-[#65F58A] font-bold flex items-center justify-center text-lg">
                    {dashData.student.avatarInitials}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#F5F7FA]">{studentProfile.fullName || 'New Student'}</h2>
                    <p className="text-xs text-[#8B95A5]">{studentProfile.email || 'builder@college.edu.in'}</p>
                  </div>
                </div>

                <button
                  onClick={() => setProfileDrawerOpen(false)}
                  className="p-2 rounded-xl bg-[#121821] border border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                  <span className="text-[10px] text-[#5E6877] block font-bold">COLLEGE / UNIVERSITY</span>
                  <span className="text-[#F5F7FA] font-bold text-sm">{studentProfile.college || 'Not specified'}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                  <span className="text-[10px] text-[#5E6877] block font-bold">YEAR OF STUDY</span>
                  <span className="text-[#F5F7FA] font-bold text-sm">{studentProfile.yearOfStudy || 'Not specified'}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                  <span className="text-[10px] text-[#5E6877] block font-bold">CODING TRACK</span>
                  <span className="text-[#65F58A] font-bold text-sm">{activeTrackObj.name}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                  <span className="text-[10px] text-[#5E6877] block font-bold">GITHUB HANDLE</span>
                  <span className="text-[#38BDF8] font-bold text-sm">@{studentProfile.githubHandle || 'builder'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#202936] flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={onReturnToLanding}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#121821] border border-[#202936] text-xs text-[#F5F7FA] font-bold flex items-center justify-center gap-2 hover:bg-[#121821]/80"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Landing Page</span>
                </button>

                <button
                  onClick={onLogout}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 text-xs text-[#FF6B6B] font-bold flex items-center justify-center gap-2 hover:bg-[#FF6B6B]/20"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out Session</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FIXED BOTTOM MOBILE NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#07090D]/95 backdrop-blur-lg border-t border-[#202936] px-2 py-2">
        <div className="grid grid-cols-4 gap-1 text-center font-mono">
          <button
            onClick={() => { setActiveTab('home'); setProfileDrawerOpen(false); }}
            className={`py-2 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'bg-[#65F58A]/10 text-[#65F58A] font-bold'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            <Flame className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] uppercase font-bold">HOME</span>
          </button>

          <button
            onClick={() => { setActiveTab('mission'); setProfileDrawerOpen(false); }}
            className={`py-2 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer relative ${
              activeTab === 'mission'
                ? 'bg-[#65F58A]/10 text-[#65F58A] font-bold'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            <Terminal className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] uppercase font-bold">TODAY</span>
            {!submittedToday && (
              <span className="absolute top-1.5 right-4 w-2 h-2 rounded-full bg-[#65F58A] animate-ping"></span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('progress'); setProfileDrawerOpen(false); }}
            className={`py-2 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer ${
              activeTab === 'progress'
                ? 'bg-[#65F58A]/10 text-[#65F58A] font-bold'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            <Activity className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] uppercase font-bold">PROGRESS</span>
          </button>

          <button
            onClick={() => { setActiveTab('profile'); setProfileDrawerOpen(true); }}
            className={`py-2 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer ${
              activeTab === 'profile' || profileDrawerOpen
                ? 'bg-[#65F58A]/10 text-[#65F58A] font-bold'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            <User className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] uppercase font-bold">YOU</span>
          </button>
        </div>
      </div>

    </div>
  );
};
