import React, { useState } from 'react';
import { 
  ArrowRight, GitCommit, Share2, Flame, Check, Sparkles, Terminal, 
  ExternalLink, Calendar, CheckCircle2, ShieldAlert 
} from 'lucide-react';
import { TRACKS } from '../data/tracks';

interface HeroProps {
  onStartChallenge: () => void;
  onLogIn: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartChallenge, onLogIn }) => {
  const [selectedTrackIndex, setSelectedTrackIndex] = useState(0);
  const [demoStreak, setDemoStreak] = useState(12);
  const [demoCommitted, setDemoCommitted] = useState(true);
  const [demoPosted, setDemoPosted] = useState(true);

  const activeTrack = TRACKS[selectedTrackIndex];

  const toggleCommit = () => {
    if (demoCommitted && demoPosted) {
      setDemoCommitted(false);
      setDemoStreak(11);
    } else {
      setDemoCommitted(true);
      setDemoPosted(true);
      setDemoStreak(12);
    }
  };

  return (
    <section className="relative pt-6 sm:pt-12 pb-16 sm:pb-24 overflow-hidden bg-grid-pattern">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] bg-[#65F58A]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Headline, CTAs, and Proof */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5">
            
            {/* Main Animated Headline */}
            <div className="overflow-hidden py-1">
              <h1 className="text-[46px] sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.94] text-[#F5F7FA] font-sans">
                {/* Line 1: Enters from LEFT */}
                <span className="block animate-hero-slide-1">
                  60 DAYS.
                </span>

                {/* Line 2: Enters from RIGHT */}
                <span className="block animate-hero-slide-2 text-transparent bg-clip-text bg-gradient-to-r from-[#65F58A] via-[#38BDF8] to-[#65F58A]">
                  ONE COMMIT.
                </span>

                {/* Line 3: Enters from LEFT */}
                <span className="block animate-hero-slide-3">
                  EVERY DAY.
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-[#8B95A5] max-w-xl font-normal leading-relaxed">
              Build in public for 60 consecutive days. Prove every build with a public GitHub commit and LinkedIn post. Exit with a recruiter-ready portfolio.
            </p>

            {/* Prominent Call to Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onStartChallenge}
                className="px-6 py-4 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-extrabold text-sm sm:text-base hover:bg-[#65F58A]/90 transition-all shadow-xl shadow-[#65F58A]/25 flex items-center justify-center gap-2 group cursor-pointer active:scale-[0.99]"
              >
                <span>START THE 60-DAY CHALLENGE</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
              </button>

              <button
                onClick={onLogIn}
                className="px-5 py-4 rounded-xl bg-[#0D1117] border border-[#202936] text-[#F5F7FA] font-mono text-xs sm:text-sm hover:bg-[#121821] hover:border-[#5E6877] transition-all flex items-center justify-center gap-2 font-bold"
              >
                <span>ALREADY PARTICIPATING? LOG IN</span>
              </button>
            </div>

            {/* Proof Indicators Grid (2 Rows on Mobile) */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono text-[#8B95A5] border-t border-[#202936]/60 w-full">
              <div className="flex items-center gap-1.5 bg-[#0D1117] px-2.5 py-1.5 rounded-lg border border-[#202936]">
                <Check className="w-3.5 h-3.5 text-[#65F58A] shrink-0" />
                <span className="text-[#F5F7FA] font-semibold text-[11px]">GITHUB COMMIT</span>
              </div>

              <div className="flex items-center gap-1.5 bg-[#0D1117] px-2.5 py-1.5 rounded-lg border border-[#202936]">
                <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span className="text-[#F5F7FA] font-semibold text-[11px]">LINKEDIN POST</span>
              </div>

              <div className="flex items-center gap-1.5 bg-[#0D1117] px-2.5 py-1.5 rounded-lg border border-[#202936]">
                <Check className="w-3.5 h-3.5 text-[#65F58A] shrink-0" />
                <span className="text-[#F5F7FA] font-semibold text-[11px]">DAILY PROOF</span>
              </div>

              <div className="flex items-center gap-1.5 bg-[#0D1117] px-2.5 py-1.5 rounded-lg border border-[#202936]">
                <Check className="w-3.5 h-3.5 text-[#FFCC66] shrink-0" />
                <span className="text-[#F5F7FA] font-semibold text-[11px]">RECOVERY MODE</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual - Developer Interface & Proof Demonstrations */}
          <div className="lg:col-span-5 w-full space-y-4">
            
            {/* Primary Interactive Terminal Tracker */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl relative overflow-hidden glow-soft">
              
              {/* Terminal Header Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#65F58A]" />
                  <span className="font-mono text-xs font-extrabold text-[#F5F7FA] tracking-wide">
                    ABTALKS / WEB DEVELOPMENT
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#65F58A] animate-ping"></span>
                  <span className="font-mono text-[10px] text-[#65F58A] bg-[#65F58A]/10 px-2 py-0.5 rounded border border-[#65F58A]/30 font-bold">
                    DAY 12 / 60
                  </span>
                </div>
              </div>

              {/* Track Selector Tabs inside Visual */}
              <div className="mb-4">
                <div className="text-[10px] font-mono text-[#5E6877] mb-1.5 uppercase tracking-wider font-semibold">
                  Select Track Preview
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {TRACKS.slice(0, 3).map((track, idx) => (
                    <button
                      key={track.id}
                      onClick={() => setSelectedTrackIndex(idx)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all shrink-0 ${
                        selectedTrackIndex === idx
                          ? 'bg-[#121821] text-[#65F58A] border border-[#65F58A]/50 font-bold'
                          : 'bg-[#07090D] text-[#8B95A5] border border-[#202936] hover:text-[#F5F7FA]'
                      }`}
                    >
                      {track.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Day & Progress Display */}
              <div className="bg-[#121821] border border-[#202936] rounded-xl p-4 mb-4 space-y-3">
                <div className="flex items-center justify-between font-mono">
                  <div>
                    <span className="text-[10px] text-[#8B95A5] block uppercase">CURRENT PROGRESS</span>
                    <span className="text-sm font-extrabold text-[#F5F7FA]">DAY {demoStreak} OF 60</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#0D1117] px-2.5 py-1 rounded-lg border border-[#202936]">
                    <Flame className="w-4 h-4 text-[#FFCC66] fill-[#FFCC66]" />
                    <span className="text-xs font-bold text-[#F5F7FA]">{demoStreak} DAY STREAK</span>
                  </div>
                </div>

                {/* Visual Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-[#8B95A5]">
                    <span>CHALLENGE MOMENTUM</span>
                    <span>20% COMPLETED</span>
                  </div>
                  <div className="w-full h-3 bg-[#07090D] rounded-full overflow-hidden p-0.5 border border-[#202936]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#38BDF8] to-[#65F58A] rounded-full transition-all duration-500 shadow-sm"
                      style={{ width: `${(demoStreak / 60) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Sample Day Mission */}
                <div className="pt-2 border-t border-[#202936]/60">
                  <span className="text-[10px] font-mono text-[#5E6877] block font-semibold">TODAY'S MISSION</span>
                  <p className="text-xs font-mono text-[#F5F7FA] font-medium mt-0.5">
                    {activeTrack.dayOneProject}
                  </p>
                </div>
              </div>

              {/* Interactive Verification Simulator */}
              <button
                onClick={toggleCommit}
                className="w-full py-2.5 rounded-xl bg-[#07090D] border border-[#202936] hover:border-[#65F58A]/50 text-xs font-mono text-[#8B95A5] hover:text-[#F5F7FA] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FFCC66]" />
                <span>{demoCommitted ? 'Toggle Verification State Demo' : 'Simulate Today\'s Commit Proof'}</span>
              </button>

              <div className="mt-3 text-center">
                <span className="text-[10px] font-mono text-[#5E6877]">
                  MOMENTUM SCORE: <span className="text-[#65F58A] font-bold">88%</span> (Top 5% Student Builders)
                </span>
              </div>

            </div>

            {/* Proof Product Visuals Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* GitHub Contribution Grid Preview Card */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-xl p-3.5 font-mono">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#F5F7FA] font-bold">
                    <GitCommit className="w-3.5 h-3.5 text-[#65F58A]" />
                    <span>GITHUB PROOF</span>
                  </div>
                  <span className="text-[9px] text-[#65F58A] bg-[#65F58A]/10 px-1.5 py-0.5 rounded border border-[#65F58A]/30">
                    60-DAY GRAPH
                  </span>
                </div>

                {/* Mini 60-Day Contribution Cells Grid */}
                <div className="space-y-1 mb-2">
                  <div className="grid grid-cols-7 gap-1 text-[8px] text-[#5E6877] text-center font-bold">
                    <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-3 rounded-[2px] transition-all ${
                          i < 12 
                            ? 'bg-[#65F58A] shadow-sm shadow-[#65F58A]/30' 
                            : i === 12 && demoCommitted
                            ? 'bg-[#38BDF8] animate-pulse'
                            : 'bg-[#121821] border border-[#202936]'
                        }`}
                        title={`Day ${i + 1}`}
                      ></div>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] text-[#8B95A5] flex items-center justify-between pt-1 border-t border-[#202936]/60">
                  <span>60 DAYS OF SHIPPING</span>
                  <span className="text-[#65F58A] font-bold">12/60 VERIFIED</span>
                </div>
              </div>

              {/* LinkedIn Proof Post Preview Card */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-xl p-3.5 font-mono">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#F5F7FA] font-bold">
                    <Share2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>LINKEDIN PROOF</span>
                  </div>
                  <span className="text-[9px] text-[#38BDF8] bg-[#38BDF8]/10 px-1.5 py-0.5 rounded border border-[#38BDF8]/30">
                    DAY 12
                  </span>
                </div>

                <div className="bg-[#121821] border border-[#202936] rounded-lg p-2.5 text-[11px] space-y-1.5 text-[#8B95A5]">
                  <p className="text-[#F5F7FA] font-sans italic text-[11px]">
                    "Day 12/60 on @ABTalks: Shipped an interactive auth modal with real-time validation!"
                  </p>
                  <div className="flex flex-wrap gap-1 text-[9px] text-[#38BDF8]">
                    <span>✓ Project link</span>
                    <span>✓ What I learned</span>
                    <span>#ABTalks60</span>
                  </div>
                </div>

                <div className="text-[10px] text-[#5E6877] mt-2 flex items-center justify-between">
                  <span>PUBLIC RECORD</span>
                  <span className="text-[#38BDF8]">RECRUITER READY ✓</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

