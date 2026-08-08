import React from 'react';
import { Activity, RefreshCw, Flame, Shield, CheckCircle, ArrowRight } from 'lucide-react';

export const ProductConcepts: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#0D1117] border-y border-[#202936] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121821] border border-[#202936] text-xs font-mono text-[#55B8FF] mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>THOUGHTFUL PRODUCT CONCEPTS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            Built to handle real college student lives
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#8B95A5]">
            We designed ABTalks with smart psychological mechanics that prevent burnout and encourage long-term resilience.
          </p>
        </div>

        {/* 2 Feature Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Concept 1: Momentum Score */}
          <div className="bg-[#07090D] border border-[#202936] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#65F58A]/10 text-[#65F58A] border border-[#65F58A]/30 text-xs font-mono font-bold">
                  CONCEPT 01 // MOMENTUM SCORE
                </span>
                <Activity className="w-5 h-5 text-[#65F58A]" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                Beyond a Rigid Streak Counter
              </h3>

              <p className="text-xs sm:text-sm text-[#8B95A5] leading-relaxed">
                Raw streak counters can feel binary and demotivating if broken once. Your <strong>ABTalks Momentum Score</strong> measures overall velocity and recovery resilience over time.
              </p>

              {/* Momentum Card Mockup */}
              <div className="bg-[#0D1117] border border-[#202936] rounded-xl p-4 space-y-3 font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#8B95A5]">CURRENT MOMENTUM</span>
                  <span className="text-xl font-extrabold text-[#65F58A]">87%</span>
                </div>
                
                <div className="w-full h-2 bg-[#121821] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#55B8FF] to-[#65F58A] w-[87%] rounded-full"></div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-[#5E6877]">
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-[#65F58A]" />
                    <span>Days Shipped: 12/14</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-[#55B8FF]" />
                    <span>LinkedIn Posts: 100%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#202936] text-xs font-mono text-[#5E6877]">
              <span>Result: Rewards consistent effort even if an emergency occurs.</span>
            </div>
          </div>

          {/* Concept 2: Recovery Mode */}
          <div className="bg-[#07090D] border border-[#202936] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#FFCC66]/10 text-[#FFCC66] border border-[#FFCC66]/30 text-xs font-mono font-bold">
                  CONCEPT 02 // RECOVERY MODE
                </span>
                <RefreshCw className="w-5 h-5 text-[#FFCC66]" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                Missed a Day? Don't Quit
              </h3>

              <p className="text-xs sm:text-sm text-[#8B95A5] leading-relaxed">
                Semester exams, power outages, or late college events happen. Instead of wiping out 25 days of hard work, ABTalks offers a <strong>Recovery Task</strong> to help you bounce back smoothly.
              </p>

              {/* Recovery Mode Card Mockup */}
              <div className="bg-[#0D1117] border border-[#FFCC66]/30 rounded-xl p-4 space-y-3 font-mono">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#FFCC66] font-bold">MISSED DAY DETECTED (EXAM)</span>
                  <span className="text-[10px] bg-[#FFCC66]/20 px-2 py-0.5 rounded text-[#FFCC66]">
                    RECOVERY READY
                  </span>
                </div>

                <div className="p-2.5 bg-[#121821] rounded border border-[#202936] text-xs text-[#F5F7FA]">
                  <span className="text-[10px] text-[#5E6877] block">RECOVERY TASK</span>
                  <span>Document & refactor 1 bug from your previous submission + submit code review note.</span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#65F58A]">
                  <span>Completing task restores streak flow</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#202936] text-xs font-mono text-[#5E6877]">
              <span>Result: Eliminates "all-or-nothing" guilt and keeps students building.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
