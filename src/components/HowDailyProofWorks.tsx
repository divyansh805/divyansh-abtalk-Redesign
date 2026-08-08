import React, { useState } from 'react';
import { Code, GitCommit, Share2, Send, Flame, CheckCircle2, Play } from 'lucide-react';

export const HowDailyProofWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const proofSteps = [
    {
      id: 'build',
      title: '1. BUILD',
      short: 'Write Code',
      detail: 'Spend 30–60 minutes completing today’s prompt or feature in your local editor.',
      icon: Code,
      color: 'text-[#55B8FF]',
      bgColor: 'bg-[#55B8FF]/10',
      borderColor: 'border-[#55B8FF]/40',
      codeSnippet: '$ git add . && git commit -m "feat(day12): implemented auth modal"'
    },
    {
      id: 'commit',
      title: '2. COMMIT',
      short: 'Push to GitHub',
      detail: 'Push your changes to your public GitHub repo. Our verifier automatically checks your commit hash.',
      icon: GitCommit,
      color: 'text-[#FFCC66]',
      bgColor: 'bg-[#FFCC66]/10',
      borderColor: 'border-[#FFCC66]/40',
      codeSnippet: '$ git push origin main -> [remote] main -> main (verified)'
    },
    {
      id: 'post',
      title: '3. POST',
      short: 'LinkedIn Proof',
      detail: 'Post a 2-sentence update on LinkedIn with screenshot/code snippet to document your learning trail.',
      icon: Share2,
      color: 'text-[#65F58A]',
      bgColor: 'bg-[#65F58A]/10',
      borderColor: 'border-[#65F58A]/40',
      codeSnippet: 'Day 12/60 on @ABTalks: Built an inline auth modal with validation.'
    },
    {
      id: 'submit',
      title: '4. SUBMIT',
      short: 'Paste Links',
      detail: 'Paste your Commit URL & Post Link into your ABTalks daily portal before midnight.',
      icon: Send,
      color: 'text-[#A855F7]',
      bgColor: 'bg-[#A855F7]/10',
      borderColor: 'border-[#A855F7]/40',
      codeSnippet: 'POST /api/v1/streak/verify { commitUrl, linkedinPost } -> 200 OK'
    },
    {
      id: 'streak',
      title: '5. STREAK ON',
      short: 'Streak Maintained',
      detail: 'Your streak increments, momentum score updates, and your profile calendar fills green.',
      icon: Flame,
      color: 'text-[#FF6B6B]',
      bgColor: 'bg-[#FF6B6B]/10',
      borderColor: 'border-[#FF6B6B]/40',
      codeSnippet: 'STREAK INCREMENTED: 12 DAYS 🔥 | MOMENTUM: +2.5%'
    }
  ];

  return (
    <section id="proof-system" className="py-16 sm:py-24 bg-[#07090D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D1117] border border-[#202936] text-xs font-mono text-[#65F58A] mb-3">
            <GitCommit className="w-3.5 h-3.5" />
            <span>TRANSPARENT VERIFICATION</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            How your daily proof keeps you accountable
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#8B95A5]">
            No manual self-reporting tricks. Real commits and public proof.
          </p>
        </div>

        {/* Interactive Step Visualizer Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-4 no-scrollbar">
            {proofSteps.map((step, idx) => {
              const IconComp = step.icon;
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className={`flex-1 min-w-[130px] p-3 rounded-xl border font-mono text-left transition-all cursor-pointer relative ${
                    isActive 
                      ? `bg-[#0D1117] ${step.borderColor} shadow-lg shadow-[#000]/50`
                      : 'bg-[#0D1117]/50 border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-bold ${isActive ? step.color : 'text-[#5E6877]'}`}>
                      0{idx + 1}
                    </span>
                    <IconComp className={`w-4 h-4 ${isActive ? step.color : 'text-[#5E6877]'}`} />
                  </div>
                  <span className={`text-xs font-bold block ${isActive ? 'text-[#F5F7FA]' : 'text-[#8B95A5]'}`}>
                    {step.short}
                  </span>
                  
                  {/* Active Indicator Bar */}
                  {isActive && (
                    <div className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full ${step.bgColor.replace('/10', '')}`}></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Step Detail Window */}
        <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 sm:p-8 font-mono relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded text-xs font-bold ${proofSteps[activeStep].bgColor} ${proofSteps[activeStep].color} border ${proofSteps[activeStep].borderColor}`}>
                  STEP 0{activeStep + 1} // {proofSteps[activeStep].id.toUpperCase()}
                </span>
                <span className="text-xs text-[#5E6877]">AUTOMATED WORKFLOW</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                {proofSteps[activeStep].title}
              </h3>

              <p className="text-xs sm:text-sm text-[#8B95A5] leading-relaxed font-sans">
                {proofSteps[activeStep].detail}
              </p>

              <div className="pt-2 flex items-center gap-2 text-xs text-[#65F58A]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified in ABTalks Daily Portal</span>
              </div>
            </div>

            {/* Code / System output panel */}
            <div className="md:col-span-5 bg-[#07090D] border border-[#202936] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-[10px] text-[#5E6877]">
                <span>TERMINAL ECHO</span>
                <span>BASH / V1.0</span>
              </div>
              <div className="p-3 bg-[#0D1117] rounded border border-[#202936] text-xs text-[#65F58A] overflow-x-auto">
                <code>{proofSteps[activeStep].codeSnippet}</code>
              </div>
              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % proofSteps.length)}
                  className="text-xs text-[#55B8FF] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Next Step</span>
                  <Play className="w-3 h-3" />
                </button>
                <span className="text-[10px] text-[#8B95A5]">Step {activeStep + 1} of 5</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
