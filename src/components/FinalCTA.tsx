import React from 'react';
import { ArrowRight, Terminal, Sparkles, LogIn } from 'lucide-react';

interface FinalCTAProps {
  onStartChallenge: () => void;
  onLogIn: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartChallenge, onLogIn }) => {
  return (
    <section className="py-20 sm:py-28 bg-[#0D1117] border-t border-[#202936] relative overflow-hidden bg-grid-pattern">
      {/* Glow highlight behind CTA */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[250px] sm:h-[350px] bg-[#65F58A]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        
        {/* Terminal Header Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#07090D] border border-[#202936] text-xs font-mono text-[#65F58A] mb-6 shadow-sm">
          <Terminal className="w-4 h-4 text-[#65F58A]" />
          <span>$ abtalks --start-challenge</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F7FA] tracking-tight leading-tight">
          You don't need 10 tutorial certificates.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#65F58A] to-[#55B8FF]">
            You need to start shipping.
          </span>
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-base sm:text-lg text-[#8B95A5] max-w-xl mx-auto">
          60 days. One commit every day. Build a visible record of consistency that recruiters and peers can actually trust.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStartChallenge}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-bold text-base hover:bg-[#65F58A]/90 transition-all shadow-xl shadow-[#65F58A]/20 flex items-center justify-center gap-2.5 group cursor-pointer"
          >
            <span>Start My 60-Day Challenge</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onLogIn}
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#07090D] border border-[#202936] text-[#F5F7FA] font-mono text-sm hover:bg-[#121821] hover:border-[#5E6877] transition-all flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4 text-[#8B95A5]" />
            <span>Log in to Existing Profile</span>
          </button>
        </div>

        {/* Footer micro note */}
        <p className="mt-6 text-xs font-mono text-[#5E6877]">
          Free student registration • 100% project-based • Mobile optimized
        </p>

      </div>
    </section>
  );
};
