import React from 'react';
import { Layers, Code2, GitCommit, Share2, CheckCircle, Sparkles } from 'lucide-react';

export const ExplainChallenge: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Pick a Track',
      subtitle: 'Targeted Curriculum',
      description: 'Select your track: Web Dev, Backend, AI/ML, App Dev, Data Science, or Open Source. You get a daily project blueprint tailored for college schedules.',
      icon: Layers,
      accentColor: 'text-[#55B8FF]',
      borderColor: 'border-[#55B8FF]/30',
      tag: 'Step 1'
    },
    {
      number: '02',
      title: 'Build Daily',
      subtitle: '1 Hour Execution',
      description: 'Write code every single day for 60 consecutive days. No passive 40-hour video watching—just direct, hands-on building and shipping.',
      icon: Code2,
      accentColor: 'text-[#FFCC66]',
      borderColor: 'border-[#FFCC66]/30',
      tag: 'Step 2'
    },
    {
      number: '03',
      title: 'Prove You Shipped',
      subtitle: 'GitHub + LinkedIn',
      description: 'Submit your GitHub commit link and a 2-sentence LinkedIn post sharing what you built. Public proof builds continuous accountability.',
      icon: GitCommit,
      accentColor: 'text-[#65F58A]',
      borderColor: 'border-[#65F58A]/30',
      tag: 'Step 3'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-[#0D1117] border-y border-[#202936] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121821] border border-[#202936] text-xs font-mono text-[#65F58A] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOW IT WORKS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            Three simple steps to build your daily coding habit
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#8B95A5]">
            Designed to fit around college lectures, assignments, and exams.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-[#07090D] border border-[#202936] hover:border-[#5E6877] rounded-2xl p-6 relative transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Step Top Bar */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-mono text-3xl font-extrabold ${step.accentColor}`}>
                      {step.number}
                    </span>
                    <div className={`p-2.5 rounded-xl bg-[#121821] border ${step.borderColor} ${step.accentColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-[#5E6877] uppercase tracking-wider block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-[#F5F7FA] mb-2 group-hover:text-[#65F58A] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8B95A5] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Step Bottom Proof Bar */}
                <div className="mt-6 pt-4 border-t border-[#202936] flex items-center justify-between text-xs font-mono text-[#5E6877]">
                  <span className="flex items-center gap-1 text-[#F5F7FA]">
                    <CheckCircle className={`w-3.5 h-3.5 ${step.accentColor}`} />
                    <span>{step.tag}</span>
                  </span>
                  <span className="text-[10px] bg-[#121821] px-2 py-0.5 rounded border border-[#202936]">
                    AUTOMATED CHECK
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Daily Proof Breakdown Highlight Banner */}
        <div className="mt-10 p-5 rounded-2xl bg-[#121821] border border-[#202936] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#07090D] border border-[#202936] text-[#65F58A] shrink-0">
              <GitCommit className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#F5F7FA]">The Daily Proof Formula</h4>
              <p className="text-xs text-[#8B95A5]">1 GitHub Commit URL + 1 LinkedIn Post Link submitted before midnight.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#65F58A] bg-[#65F58A]/10 px-3 py-1.5 rounded-lg border border-[#65F58A]/30 shrink-0">
            <Share2 className="w-3.5 h-3.5" />
            <span>Zero Cheating / Instant Verifier</span>
          </div>
        </div>

      </div>
    </section>
  );
};
