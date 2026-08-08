import React, { useState } from 'react';
import { ArrowRight, GitCommit, Share2, Flame, Check, Shield, Code2, Sparkles, Terminal } from 'lucide-react';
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
    <section className="relative pt-8 sm:pt-14 pb-16 sm:pb-24 overflow-hidden bg-grid-pattern">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#65F58A]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5">
            {/* Audience Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1117] border border-[#202936] text-xs font-mono text-[#8B95A5]">
              <span className="w-2 h-2 rounded-full bg-[#65F58A] animate-pulse"></span>
              <span className="text-[#F5F7FA] font-medium">BUILT FOR STUDENT BUILDERS</span>
              <span className="text-[#5E6877]">|</span>
              <span className="text-[#55B8FF]">60 DAYS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#F5F7FA]">
              60 DAYS.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#65F58A] via-[#55B8FF] to-[#F5F7FA]">
                ONE COMMIT.
              </span><br />
              EVERY DAY.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#8B95A5] max-w-xl font-normal leading-relaxed">
              Build in public. Create a visible record of daily execution. Leave with a green GitHub graph and a portfolio recruiters can’t ignore.
            </p>

            {/* Call to Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onStartChallenge}
                className="px-6 py-3.5 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-bold text-sm sm:text-base hover:bg-[#65F58A]/90 transition-all shadow-lg shadow-[#65F58A]/20 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Start the 60-Day Challenge</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onLogIn}
                className="px-5 py-3.5 rounded-xl bg-[#0D1117] border border-[#202936] text-[#F5F7FA] font-mono text-sm hover:bg-[#121821] hover:border-[#5E6877] transition-all flex items-center justify-center gap-2"
              >
                <span>Already participating? Log in</span>
              </button>
            </div>

            {/* Micro proof badges */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#8B95A5] border-t border-[#202936]/60 w-full">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#65F58A]" />
                <span>GitHub Commit Proof</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#55B8FF]" />
                <span>LinkedIn Learning Record</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#FFCC66]" />
                <span>Supports Exam Missed Days</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual - Mini Streak Terminal */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 shadow-2xl relative overflow-hidden glow-soft">
              
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#65F58A]" />
                  <span className="font-mono text-xs font-bold text-[#F5F7FA] tracking-wide">
                    ABTALKS / TRACKER
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#65F58A] animate-ping"></span>
                  <span className="font-mono text-[10px] text-[#65F58A] bg-[#65F58A]/10 px-2 py-0.5 rounded border border-[#65F58A]/30 font-semibold">
                    LIVE DEMO
                  </span>
                </div>
              </div>

              {/* Track Selector Tabs inside Visual */}
              <div className="mb-4">
                <div className="text-[10px] font-mono text-[#5E6877] mb-1.5 uppercase tracking-wider">
                  Selected Track
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {TRACKS.slice(0, 3).map((track, idx) => (
                    <button
                      key={track.id}
                      onClick={() => setSelectedTrackIndex(idx)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all shrink-0 ${
                        selectedTrackIndex === idx
                          ? 'bg-[#121821] text-[#65F58A] border border-[#65F58A]/40 font-semibold'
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
                    <span className="text-[10px] text-[#8B95A5] block uppercase">Current Challenge</span>
                    <span className="text-sm font-bold text-[#F5F7FA]">DAY {demoStreak} OF 60</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#0D1117] px-2.5 py-1 rounded-lg border border-[#202936]">
                    <Flame className="w-4 h-4 text-[#FFCC66] fill-[#FFCC66]" />
                    <span className="text-xs font-bold text-[#F5F7FA]">{demoStreak} DAY STREAK</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-[#8B95A5]">
                    <span>TRACK PROGRESS</span>
                    <span>20% COMPLETE</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#07090D] rounded-full overflow-hidden p-0.5 border border-[#202936]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#55B8FF] to-[#65F58A] rounded-full transition-all duration-500 shadow-sm"
                      style={{ width: `${(demoStreak / 60) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Sample Day Task */}
                <div className="pt-2 border-t border-[#202936]/60">
                  <span className="text-[10px] font-mono text-[#5E6877] block">TODAY'S MISSION</span>
                  <p className="text-xs font-mono text-[#F5F7FA] font-medium mt-0.5">
                    {activeTrack.dayOneProject}
                  </p>
                </div>
              </div>

              {/* Daily Proof Checklist */}
              <div className="space-y-2 mb-4 font-mono text-xs">
                <div className={`p-2.5 rounded-lg border transition-all flex items-center justify-between ${
                  demoCommitted 
                    ? 'bg-[#65F58A]/10 border-[#65F58A]/40 text-[#65F58A]' 
                    : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
                }`}>
                  <div className="flex items-center gap-2">
                    <GitCommit className="w-4 h-4" />
                    <span>GitHub Commit</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#0D1117]">
                    {demoCommitted ? 'VERIFIED ✓' : 'PENDING'}
                  </span>
                </div>

                <div className={`p-2.5 rounded-lg border transition-all flex items-center justify-between ${
                  demoPosted 
                    ? 'bg-[#55B8FF]/10 border-[#55B8FF]/40 text-[#55B8FF]' 
                    : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
                }`}>
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    <span>LinkedIn Proof</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#0D1117]">
                    {demoPosted ? 'PUBLISHED ✓' : 'PENDING'}
                  </span>
                </div>
              </div>

              {/* Interactive Simulator Trigger */}
              <button
                onClick={toggleCommit}
                className="w-full py-2.5 rounded-xl bg-[#07090D] border border-[#202936] hover:border-[#65F58A]/50 text-xs font-mono text-[#8B95A5] hover:text-[#F5F7FA] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FFCC66]" />
                <span>{demoCommitted ? 'Toggle Streak Reset Demo' : 'Simulate Today\'s Submission'}</span>
              </button>

              <div className="mt-3 text-center">
                <span className="text-[10px] font-mono text-[#5E6877]">
                  Momentum Score: <span className="text-[#65F58A] font-bold">88%</span> (Top 5% Student Builders)
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
