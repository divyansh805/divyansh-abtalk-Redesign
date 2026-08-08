import React from 'react';
import { TRUST_SIGNALS } from '../data/trust';
import { ShieldCheck, GitCommit, Share2, Code2 } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'GitCommit': return GitCommit;
      case 'Share2': return Share2;
      case 'ShieldCheck': return ShieldCheck;
      default: return Code2;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#07090D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D1117] border border-[#202936] text-xs font-mono text-[#65F58A] mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>HONEST DEVELOPER PLATFORM</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            Built around genuine developer habits
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#8B95A5]">
            No fabricated metrics, no fake testimonials. Just real tools designed for students who want to build real software.
          </p>
        </div>

        {/* Trust Signals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_SIGNALS.map((signal, idx) => {
            const IconComp = getIcon(signal.iconName);
            return (
              <div 
                key={idx}
                className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 hover:border-[#65F58A]/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#121821] border border-[#202936] text-[#65F58A] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#F5F7FA] mb-2">
                    {signal.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8B95A5] leading-relaxed">
                    {signal.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#202936]/60 text-[11px] font-mono text-[#5E6877]">
                  <span>AUTHENTICITY GUARANTEED</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
