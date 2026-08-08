import React from 'react';
import { Calendar, Target, Award, ShieldAlert, Sparkles } from 'lucide-react';

export const Why60Days: React.FC = () => {
  const milestones = [
    {
      days: 'DAYS 01 – 15',
      title: 'Dethrone Tutorial Hell',
      description: 'Stop passively watching 10-hour course videos. Switch to building small standalone features daily. Establish your streak habit.',
      tag: 'Habit Formation',
      tagColor: 'text-[#55B8FF] bg-[#55B8FF]/10 border-[#55B8FF]/30'
    },
    {
      days: 'DAYS 16 – 40',
      title: 'Deep Architecture & Bugs',
      description: 'Progress from single components to real-world full-stack logic, API handling, databases, and debugging real deployment failures.',
      tag: 'Project Depth',
      tagColor: 'text-[#FFCC66] bg-[#FFCC66]/10 border-[#FFCC66]/30'
    },
    {
      days: 'DAYS 41 – 60',
      title: 'Public Record & Recruiter Proof',
      description: 'Your GitHub contribution grid turns dark green. You graduate with a 60-day verifiable trail of work that speaks louder than any CV.',
      tag: 'Undeniable Record',
      tagColor: 'text-[#65F58A] bg-[#65F58A]/10 border-[#65F58A]/30'
    }
  ];

  return (
    <section id="why-60-days" className="py-16 sm:py-24 bg-[#07090D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D1117] border border-[#202936] text-xs font-mono text-[#55B8FF] mb-3">
            <Target className="w-3.5 h-3.5" />
            <span>REALITY VS ACADEMICS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            College gives you assignments.<br />
            <span className="text-[#65F58A]">ABTalks gives you a shipping habit.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#8B95A5] leading-relaxed">
            Most computer science graduates have degrees but zero public proof of execution. 
            60 days of daily building creates something your resume can't fake: a live, publicly verifiable trail of work.
          </p>
        </div>

        {/* Comparison Callout Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Traditional Way */}
          <div className="bg-[#0D1117] border border-[#FF6B6B]/20 rounded-2xl p-6 relative">
            <div className="flex items-center gap-2 text-[#FF6B6B] font-mono text-xs font-bold mb-3 uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              <span>Traditional College Path</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#8B95A5]">
              <li className="flex items-start gap-2">
                <span className="text-[#FF6B6B] font-bold">✕</span>
                <span>Tutorial hell: watching courses without coding independently.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF6B6B] font-bold">✕</span>
                <span>Empty GitHub profile with no recent commits or projects.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF6B6B] font-bold">✕</span>
                <span>Generic PDF resumes that blend in with 100,000 other applicants.</span>
              </li>
            </ul>
          </div>

          {/* ABTalks Way */}
          <div className="bg-[#0D1117] border border-[#65F58A]/30 rounded-2xl p-6 relative glow-green">
            <div className="flex items-center gap-2 text-[#65F58A] font-mono text-xs font-bold mb-3 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>The 60-Day ABTalks Path</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#F5F7FA]">
              <li className="flex items-start gap-2">
                <span className="text-[#65F58A] font-bold">✓</span>
                <span>Daily hands-on coding habit that sticks long after college.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#65F58A] font-bold">✓</span>
                <span>Green GitHub commit grid proving real-world execution discipline.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#65F58A] font-bold">✓</span>
                <span>Public LinkedIn portfolio with 60 proof posts to share with recruiters.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 60-Day Arc Timeline */}
        <div className="space-y-4">
          <div className="text-xs font-mono text-[#5E6877] uppercase tracking-wider text-center">
            THE 60-DAY EVOLUTION ARC
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {milestones.map((m, idx) => (
              <div 
                key={idx}
                className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 hover:border-[#55B8FF]/40 transition-all"
              >
                <div className="flex items-center justify-between mb-3 font-mono text-xs">
                  <span className="text-[#55B8FF] font-bold">{m.days}</span>
                  <span className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${m.tagColor}`}>
                    {m.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#F5F7FA] mb-2">{m.title}</h3>
                <p className="text-xs text-[#8B95A5] leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
