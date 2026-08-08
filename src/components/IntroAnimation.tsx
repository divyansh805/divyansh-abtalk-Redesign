import React, { useEffect, useState } from 'react';
import { Terminal, Shield, CheckCircle2, ArrowRight } from 'lucide-react';

interface IntroAnimationProps {
  onComplete: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [typedText, setTypedText] = useState('');
  const fullCommand = '$ initialize_abtalks --mode=60day-challenge';

  useEffect(() => {
    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      onComplete();
      return;
    }

    // Typing effect for initial command line
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex < fullCommand.length) {
        setTypedText(fullCommand.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setStep(1);
      }
    }, 30);

    return () => clearInterval(typingInterval);
  }, [onComplete]);

  useEffect(() => {
    if (step === 1) {
      const timer1 = setTimeout(() => setStep(2), 500);
      return () => clearTimeout(timer1);
    }
    if (step === 2) {
      const timer2 = setTimeout(() => setStep(3), 600);
      return () => clearTimeout(timer2);
    }
    if (step === 3) {
      const timer3 = setTimeout(() => {
        onComplete();
      }, 900);
      return () => clearTimeout(timer3);
    }
  }, [step, onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#07090D] flex flex-col items-center justify-center p-4 bg-grid-pattern overflow-hidden select-none">
      {/* Background glow spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#65F58A]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Skip Button */}
      <button 
        onClick={onComplete}
        className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-[#121821] border border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA] text-xs font-mono transition-colors flex items-center gap-1.5"
      >
        <span>Skip intro</span>
        <ArrowRight className="w-3 h-3" />
      </button>

      {/* Terminal Card */}
      <div className="w-full max-w-md bg-[#0D1117] border border-[#202936] rounded-xl shadow-2xl p-5 relative overflow-hidden font-mono text-xs sm:text-sm">
        {/* Top window controls bar */}
        <div className="flex items-center justify-between pb-4 border-b border-[#202936] mb-4 text-[#5E6877]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF6B6B]/80"></div>
            <div className="w-3 h-3 rounded-full bg-[#FFCC66]/80"></div>
            <div className="w-3 h-3 rounded-full bg-[#65F58A]/80"></div>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <Terminal className="w-3.5 h-3.5 text-[#65F58A]" />
            <span>abtalks-v1.0.sh</span>
          </div>
          <div className="text-[10px] text-[#55B8FF]">ONLINE</div>
        </div>

        {/* Command typing output */}
        <div className="space-y-3 min-h-[160px]">
          <div className="text-[#65F58A] flex items-center gap-2 font-medium">
            <span>{typedText}</span>
            {step === 0 && <span className="inline-block w-2 h-4 bg-[#65F58A] animate-cursor"></span>}
          </div>

          {step >= 1 && (
            <div className="space-y-1.5 text-[#8B95A5] text-xs animate-fadeIn">
              <div className="flex items-center gap-2 text-[#F5F7FA]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#65F58A] shrink-0" />
                <span>Initializing 60-Day Student Challenge Engine...</span>
              </div>
              <div className="flex items-center gap-2 text-[#8B95A5] pl-5">
                <span>[1/3] Mounting Git contribution verifier</span>
              </div>
              <div className="flex items-center gap-2 text-[#8B95A5] pl-5">
                <span>[2/3] Configuring LinkedIn proof pipeline</span>
              </div>
            </div>
          )}

          {step >= 2 && (
            <div className="mt-3 pt-3 border-t border-[#202936]/60 text-[#65F58A] font-bold text-sm tracking-wide flex items-center justify-between animate-fadeIn">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#65F58A]" />
                <span>ABTALKS / 60 DAYS</span>
              </div>
              <span className="text-xs font-mono text-[#55B8FF] bg-[#55B8FF]/10 px-2 py-0.5 rounded border border-[#55B8FF]/20">READY</span>
            </div>
          )}

          {step >= 3 && (
            <div className="text-center py-2 text-[#F5F7FA] font-sans font-extrabold text-base tracking-tight text-[#65F58A]">
              ONE COMMIT. EVERY DAY.
            </div>
          )}
        </div>

        {/* Bottom progress bar */}
        <div className="mt-4 pt-3 border-t border-[#202936] flex items-center justify-between text-[11px] text-[#5E6877]">
          <span>SYSTEM READY</span>
          <div className="w-24 h-1 bg-[#202936] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#55B8FF] to-[#65F58A] transition-all duration-500 ease-out"
              style={{ width: step === 0 ? '25%' : step === 1 ? '60%' : step === 2 ? '85%' : '100%' }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
