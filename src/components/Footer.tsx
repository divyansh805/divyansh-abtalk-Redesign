import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#07090D] border-t border-[#202936] py-12 text-xs font-mono text-[#8B95A5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left branding */}
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#0D1117] border border-[#202936] text-[#65F58A] flex items-center justify-center font-bold text-[10px]">
              AB
            </div>
            <span className="font-extrabold text-sm tracking-widest text-[#F5F7FA]">
              ABTALKS<span className="text-[#65F58A]">.</span>
            </span>
          </div>
          <p className="text-[#5E6877] max-w-sm">
            60 days of daily building in public for Indian student developers.
          </p>
        </div>

        {/* Center Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[#8B95A5]">
          <a href="#how-it-works" className="hover:text-[#F5F7FA] transition-colors">How It Works</a>
          <a href="#why-60-days" className="hover:text-[#F5F7FA] transition-colors">Why 60 Days</a>
          <a href="#tracks" className="hover:text-[#F5F7FA] transition-colors">Tracks</a>
          <a href="#proof-system" className="hover:text-[#F5F7FA] transition-colors">Daily Proof</a>
        </div>

        {/* Right copyright & route map indicator */}
        <div className="flex flex-col items-center md:items-end gap-1 text-[11px] text-[#5E6877]">
          <span>© {new Date().getFullYear()} ABTalks. All rights reserved.</span>
          <span className="text-[10px] text-[#202936] uppercase tracking-wider">
            Route: / (Landing & Auth)
          </span>
        </div>

      </div>
    </footer>
  );
};
