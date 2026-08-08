import React, { useState } from 'react';
import { STUDENT_BENEFITS } from '../data/trust';
import { TRACKS } from '../data/tracks';
import { 
  Globe, Server, Cpu, Smartphone, BarChart3, GitPullRequest, 
  Check, ArrowRight, Code2 
} from 'lucide-react';

interface StudentBenefitsProps {
  onSelectTrackForSignup: (trackId: string) => void;
}

export const StudentBenefits: React.FC<StudentBenefitsProps> = ({ onSelectTrackForSignup }) => {
  const [activeTrackId, setActiveTrackId] = useState(TRACKS[0].id);

  const activeTrack = TRACKS.find(t => t.id === activeTrackId) || TRACKS[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return Globe;
      case 'Server': return Server;
      case 'Cpu': return Cpu;
      case 'Smartphone': return Smartphone;
      case 'BarChart3': return BarChart3;
      case 'GitPullRequest': return GitPullRequest;
      default: return Code2;
    }
  };

  return (
    <section id="tracks" className="py-16 sm:py-24 bg-[#0D1117] border-y border-[#202936] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Outcome Metrics Grid */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121821] border border-[#202936] text-xs font-mono text-[#FFCC66] mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>CONCRETE OUTCOMES</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            What you actually leave with after 60 days
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {STUDENT_BENEFITS.map((benefit, idx) => (
            <div 
              key={idx}
              className="bg-[#07090D] border border-[#202936] hover:border-[#65F58A]/40 rounded-2xl p-5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline gap-1 font-mono mb-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#65F58A]">
                    {benefit.metric}
                  </span>
                  <span className="text-xs font-bold text-[#8B95A5] uppercase">
                    {benefit.unit}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#F5F7FA] mb-1.5">
                  {benefit.title}
                </h3>
                <p className="text-xs text-[#8B95A5] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#202936]/60 flex items-center gap-1 text-[11px] font-mono text-[#55B8FF]">
                <Check className="w-3.5 h-3.5 text-[#65F58A]" />
                <span>Verified by ABTalks</span>
              </div>
            </div>
          ))}
        </div>

        {/* Track Selector Section */}
        <div className="bg-[#07090D] border border-[#202936] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#202936]">
            <div>
              <span className="text-xs font-mono text-[#65F58A] block uppercase mb-1">
                CHOOSE YOUR PATH
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                6 Focused Student Coding Tracks
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#8B95A5] max-w-md">
              Pick the track matching your tech interest. Daily project prompts scale from fundamental building blocks to advanced deployment.
            </p>
          </div>

          {/* Track Buttons horizontal list */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {TRACKS.map((t) => {
              const IconComp = getIcon(t.iconName);
              const isActive = t.id === activeTrackId;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTrackId(t.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#121821] border-[#65F58A] text-[#F5F7FA] shadow-lg shadow-[#65F58A]/10'
                      : 'bg-[#0D1117] border-[#202936] text-[#8B95A5] hover:text-[#F5F7FA] hover:border-[#5E6877]'
                  }`}
                >
                  <IconComp className={`w-5 h-5 ${isActive ? 'text-[#65F58A]' : 'text-[#8B95A5]'}`} />
                  <span className="font-mono text-xs font-bold truncate">{t.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Track Preview Detail Card */}
          <div className="bg-[#0D1117] border border-[#202936] rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-[#65F58A]/10 text-[#65F58A] border border-[#65F58A]/30 font-mono text-xs font-bold">
                  {activeTrack.name}
                </span>
                <span className="text-xs font-mono text-[#8B95A5]">
                  {activeTrack.popularFor}
                </span>
              </div>

              <p className="text-sm text-[#F5F7FA]">
                {activeTrack.description}
              </p>

              {/* Tech Stack Pills */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-[#5E6877] block uppercase">Tech Stack Covered</span>
                <div className="flex flex-wrap gap-2">
                  {activeTrack.techStack.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-1 rounded-md bg-[#121821] border border-[#202936] text-xs font-mono text-[#8B95A5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Trajectory */}
            <div className="lg:col-span-5 bg-[#07090D] border border-[#202936] rounded-xl p-4 space-y-3 font-mono text-xs">
              <div className="text-[#55B8FF] font-bold flex items-center justify-between">
                <span>DAY 01 START TARGET</span>
                <span className="text-[10px] bg-[#55B8FF]/10 px-2 py-0.5 rounded">BEGINNER</span>
              </div>
              <p className="text-[#F5F7FA] font-medium pl-2 border-l-2 border-[#55B8FF]">
                {activeTrack.dayOneProject}
              </p>

              <div className="pt-2 border-t border-[#202936] text-[#65F58A] font-bold flex items-center justify-between">
                <span>DAY 60 CAPSTONE TARGET</span>
                <span className="text-[10px] bg-[#65F58A]/10 px-2 py-0.5 rounded">ADVANCED</span>
              </div>
              <p className="text-[#F5F7FA] font-medium pl-2 border-l-2 border-[#65F58A]">
                {activeTrack.daySixtyProject}
              </p>

              <button
                onClick={() => onSelectTrackForSignup(activeTrack.id)}
                className="w-full mt-2 py-2.5 rounded-lg bg-[#65F58A] text-[#07090D] font-bold hover:bg-[#65F58A]/90 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Enroll in {activeTrack.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
