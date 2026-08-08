import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { 
  DAY_3_CHALLENGE_DATA, 
  DAY_3_LINKEDIN_TEMPLATE, 
  PROOF_GUIDANCE,
  isValidGithubRepoUrl,
  isValidGithubCommitUrl,
  isValidLinkedinUrl
} from '../data/mockDay3';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, Flame, 
  GitCommit, Github, Linkedin, Share2, ShieldCheck, Terminal, 
  ChevronDown, ChevronUp, Copy, Check, ExternalLink, Sparkles, AlertCircle
} from 'lucide-react';

interface ChallengeDay3Props {
  user?: UserProfile | null;
  onNavigate: (route: '/' | '/dashboard' | '/day/3' | '/day/12') => void;
  onLogout?: () => void;
}

export const ChallengeDay3: React.FC<ChallengeDay3Props> = ({
  user,
  onNavigate,
  onLogout
}) => {
  // Check if Day 3 was previously submitted in localStorage
  const [isSubmitted, setIsSubmitted] = useState<boolean>(() => {
    return localStorage.getItem('abtalks_day3_completed') === 'true';
  });

  // Form Inputs
  const [githubRepo, setGithubRepo] = useState<string>(() => {
    return localStorage.getItem('abtalks_day3_github_repo') || '';
  });
  const [githubCommit, setGithubCommit] = useState<string>(() => {
    return localStorage.getItem('abtalks_day3_github_commit') || '';
  });
  const [linkedinUrl, setLinkedinUrl] = useState<string>(() => {
    return localStorage.getItem('abtalks_day3_linkedin_url') || '';
  });

  // Verification States
  const [githubVerified, setGithubVerified] = useState<boolean>(() => {
    return localStorage.getItem('abtalks_day3_github_verified') === 'true';
  });
  const [linkedinVerified, setLinkedinVerified] = useState<boolean>(() => {
    return localStorage.getItem('abtalks_day3_linkedin_verified') === 'true';
  });

  // UI Helper States
  const [githubError, setGithubError] = useState<string>('');
  const [linkedinError, setLinkedinError] = useState<string>('');
  const [isVerifyingGithub, setIsVerifyingGithub] = useState<boolean>(false);
  const [isVerifyingLinkedin, setIsVerifyingLinkedin] = useState<boolean>(false);
  const [isSubmittingFinal, setIsSubmittingFinal] = useState<boolean>(false);

  // Template Modal / Drawer / Accordion States
  const [showTemplate, setShowTemplate] = useState<boolean>(false);
  const [templateCopied, setTemplateCopied] = useState<boolean>(false);
  const [showProofGuidance, setShowProofGuidance] = useState<boolean>(false);

  // Calculate Readiness
  const proofsReadyCount = (githubVerified ? 1 : 0) + (linkedinVerified ? 1 : 0);
  const isReadyToSubmit = proofsReadyCount === 2;

  // Handle Verify GitHub Proof
  const handleVerifyGithub = (e: React.FormEvent) => {
    e.preventDefault();
    setGithubError('');

    if (!githubRepo) {
      setGithubError('Enter a valid GitHub repository URL.');
      return;
    }
    if (!isValidGithubRepoUrl(githubRepo)) {
      setGithubError('GitHub repository URL doesn\'t look valid. Example: https://github.com/username/project');
      return;
    }
    if (!githubCommit) {
      setGithubError('Enter a valid GitHub commit URL.');
      return;
    }
    if (!isValidGithubCommitUrl(githubCommit)) {
      setGithubError('GitHub commit URL doesn\'t look valid. Example: https://github.com/username/project/commit/abc123');
      return;
    }

    setIsVerifyingGithub(true);
    setTimeout(() => {
      setIsVerifyingGithub(false);
      setGithubVerified(true);
      localStorage.setItem('abtalks_day3_github_repo', githubRepo);
      localStorage.setItem('abtalks_day3_github_commit', githubCommit);
      localStorage.setItem('abtalks_day3_github_verified', 'true');
    }, 600);
  };

  // Handle Verify LinkedIn Proof
  const handleVerifyLinkedin = (e: React.FormEvent) => {
    e.preventDefault();
    setLinkedinError('');

    if (!linkedinUrl) {
      setLinkedinError('Enter a valid LinkedIn post URL.');
      return;
    }
    if (!isValidLinkedinUrl(linkedinUrl)) {
      setLinkedinError('LinkedIn post URL doesn\'t look valid. Example: https://www.linkedin.com/posts/username-day3');
      return;
    }

    setIsVerifyingLinkedin(true);
    setTimeout(() => {
      setIsVerifyingLinkedin(false);
      setLinkedinVerified(true);
      localStorage.setItem('abtalks_day3_linkedin_url', linkedinUrl);
      localStorage.setItem('abtalks_day3_linkedin_verified', 'true');
    }, 600);
  };

  // Handle Final Submission
  const handleFinalSubmit = () => {
    if (!isReadyToSubmit) return;

    setIsSubmittingFinal(true);
    setTimeout(() => {
      setIsSubmittingFinal(false);
      setIsSubmitted(true);
      localStorage.setItem('abtalks_day3_completed', 'true');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  // Copy Template to Clipboard
  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(DAY_3_LINKEDIN_TEMPLATE);
    setTemplateCopied(true);
    setTimeout(() => setTemplateCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F7FA] font-sans selection:bg-[#65F58A]/20 selection:text-[#65F58A] pb-32 md:pb-16 bg-grid-pattern">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#07090D]/95 backdrop-blur-md border-b border-[#202936]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          {/* Brand Lockup */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2.5 group cursor-pointer"
              title="Return to ABTalks Landing Page"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0D1117] border-2 border-[#65F58A] flex items-center justify-center text-[#65F58A] shadow-md shadow-[#65F58A]/20 font-mono font-black text-sm shrink-0 group-hover:bg-[#65F58A]/10 transition-colors">
                AB
              </div>
              <div className="flex flex-col text-left">
                <span className="font-mono font-black text-base tracking-wider text-[#F5F7FA] leading-none">
                  ABTALKS<span className="text-[#65F58A]">.</span>
                </span>
                <span className="text-[9px] font-mono text-[#65F58A] tracking-widest uppercase font-bold mt-0.5">
                  60-DAY BUILD
                </span>
              </div>
            </button>

            {/* Day 03 Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#121821] border border-[#202936] font-mono text-xs text-[#8B95A5]">
              <span className={`w-2 h-2 rounded-full ${isSubmitted ? 'bg-[#65F58A]' : 'bg-[#38BDF8] animate-pulse'}`}></span>
              <span className="text-[#F5F7FA] font-bold">DAY 03</span>
              <span className="text-[#5E6877]">/ 60</span>
            </div>
          </div>

          {/* Navigation Action */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('/dashboard')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D1117] border border-[#202936] hover:border-[#65F58A]/50 transition-all text-xs font-mono text-[#8B95A5] hover:text-[#F5F7FA] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#65F58A]" />
              <span className="hidden xs:inline">DASHBOARD</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
        
        {/* Breadcrumb Context */}
        <div className="flex items-center justify-between text-xs font-mono text-[#5E6877]">
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate('/')} className="hover:text-[#F5F7FA] transition-colors">
              ABTALKS
            </button>
            <span>/</span>
            <button onClick={() => onNavigate('/dashboard')} className="hover:text-[#F5F7FA] transition-colors">
              CHALLENGE
            </button>
            <span>/</span>
            <span className="text-[#65F58A] font-bold">DAY 03</span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px]">
            <span>STREAK:</span>
            <span className="text-[#65F58A] font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-[#65F58A]" />
              {isSubmitted ? '1 DAY' : '0 DAYS'}
            </span>
          </div>
        </div>

        {/* SUCCESS BANNER IF SUBMITTED */}
        {isSubmitted && (
          <div className="bg-[#0D1117] border-2 border-[#65F58A] rounded-2xl p-6 shadow-2xl space-y-4 animate-fade-in relative overflow-hidden glow-green">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#65F58A]/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#202936] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#65F58A]/20 border border-[#65F58A] flex items-center justify-center text-[#65F58A] shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#65F58A] font-extrabold uppercase tracking-wider">
                    <span>✓ DAY 03 COMPLETE</span>
                    <span>•</span>
                    <span>VERIFIED PROOF RECORDED</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#F5F7FA] font-sans tracking-tight mt-0.5">
                    YOU SHIPPED IT!
                  </h1>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => onNavigate('/dashboard')}
                  className="px-5 py-2.5 rounded-xl bg-[#65F58A] text-[#07090D] font-black hover:bg-[#65F58A]/90 transition-all shadow-md shadow-[#65F58A]/20 flex items-center gap-2 cursor-pointer"
                >
                  <span>RETURN TO DASHBOARD</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                <span className="text-[10px] text-[#5E6877] font-bold block">GITHUB PROOF</span>
                <span className="text-[#65F58A] font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                <span className="text-[10px] text-[#5E6877] font-bold block">LINKEDIN PROOF</span>
                <span className="text-[#38BDF8] font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                <span className="text-[10px] text-[#5E6877] font-bold block">STREAK STATUS</span>
                <span className="text-[#FFCC66] font-bold flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 fill-[#FFCC66]" /> 1 DAY IGNITED
                </span>
              </div>
            </div>
          </div>
        )}

        {/* HERO TASK HEADER */}
        <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#202936]">
            
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="px-2.5 py-1 rounded-md bg-[#65F58A]/10 border border-[#65F58A]/30 text-[#65F58A] font-black tracking-wider uppercase">
                  DAY {DAY_3_CHALLENGE_DATA.dayNumber} OF {DAY_3_CHALLENGE_DATA.totalDays}
                </span>

                <span className={`px-2.5 py-1 rounded-md font-mono text-xs font-extrabold flex items-center gap-1.5 border ${
                  isSubmitted 
                    ? 'bg-[#65F58A]/10 border-[#65F58A]/30 text-[#65F58A]' 
                    : 'bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#38BDF8]'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${isSubmitted ? 'bg-[#65F58A]' : 'bg-[#38BDF8] animate-pulse'}`}></span>
                  <span>{isSubmitted ? '✓ COMPLETED' : '● IN PROGRESS'}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-[#F5F7FA] tracking-tight leading-tight uppercase font-sans">
                {DAY_3_CHALLENGE_DATA.title}
              </h1>

              <p className="text-sm sm:text-base text-[#8B95A5] font-sans leading-relaxed">
                {DAY_3_CHALLENGE_DATA.detailedBrief}
              </p>
            </div>

            {/* Metadata Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-3 font-mono shrink-0">
              <div className="bg-[#121821] border border-[#202936] p-3 rounded-xl">
                <span className="text-[10px] text-[#5E6877] font-bold block">TRACK</span>
                <span className="text-xs font-black text-[#38BDF8]">{DAY_3_CHALLENGE_DATA.track}</span>
              </div>

              <div className="bg-[#121821] border border-[#202936] p-3 rounded-xl">
                <span className="text-[10px] text-[#5E6877] font-bold block">DIFFICULTY</span>
                <span className="text-xs font-black text-[#FFCC66]">{DAY_3_CHALLENGE_DATA.difficulty}</span>
              </div>

              <div className="bg-[#121821] border border-[#202936] p-3 rounded-xl">
                <span className="text-[10px] text-[#5E6877] font-bold block">ESTIMATED TIME</span>
                <span className="text-xs font-black text-[#65F58A]">{DAY_3_CHALLENGE_DATA.estimatedTime}</span>
              </div>

              <div className="bg-[#121821] border border-[#202936] p-3 rounded-xl">
                <span className="text-[10px] text-[#5E6877] font-bold block">DAY</span>
                <span className="text-xs font-black text-[#F5F7FA]">03 / 60</span>
              </div>
            </div>

          </div>

          {/* BUILD WORKFLOW STEPS */}
          <div className="space-y-3 font-mono">
            <span className="text-[10px] text-[#5E6877] font-bold block uppercase tracking-wider">
              DAILY BUILD LOOP
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {DAY_3_CHALLENGE_DATA.workflowSteps.map((step) => (
                <div 
                  key={step.num}
                  className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex flex-col justify-between space-y-1"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-[#65F58A] font-black">{step.num}</span>
                    <span className="text-[#5E6877]">// LOOP</span>
                  </div>
                  <span className="text-[#F5F7FA] font-bold text-xs">{step.title}</span>
                  <span className="text-[10px] text-[#8B95A5]">{step.subtitle}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* TWO COLUMN CONTENT LAYOUT (DESKTOP) / STACKED (MOBILE) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT / MAIN COLUMN: TASK DETAILS & WHAT YOU'LL BUILD */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* "WHAT YOU'LL BUILD" - LIVE INTERACTIVE PREVIEW */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                  <Terminal className="w-4 h-4 text-[#38BDF8]" />
                  <span>WHAT YOU'LL BUILD // VISUAL REFERENCE</span>
                </div>
                <span className="text-[10px] text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded border border-[#38BDF8]/30 font-bold">
                  TARGET SPEC
                </span>
              </div>

              <p className="text-xs text-[#8B95A5] font-sans">
                Below is an interactive reference implementation of the responsive project card component you will construct today.
              </p>

              {/* DEMO RESPONSIVE PROJECT CARD COMPONENT */}
              <div className="p-4 sm:p-6 bg-[#07090D] border border-[#202936] rounded-xl space-y-4">
                <div className="p-5 bg-[#0D1117] border-2 border-[#38BDF8]/40 hover:border-[#65F58A]/60 rounded-2xl space-y-3.5 transition-all shadow-lg group">
                  
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#38BDF8] uppercase tracking-wider block">
                        PORTFOLIO COMPONENT #03
                      </span>
                      <h3 className="text-lg font-black text-[#F5F7FA] font-sans group-hover:text-[#65F58A] transition-colors">
                        {DAY_3_CHALLENGE_DATA.exampleProjectCard.title}
                      </h3>
                    </div>

                    <span className="px-2 py-1 rounded-md bg-[#65F58A]/10 border border-[#65F58A]/30 text-[#65F58A] text-[10px] font-mono font-bold shrink-0">
                      LIVE DEMO
                    </span>
                  </div>

                  <p className="text-xs text-[#8B95A5] font-sans leading-relaxed">
                    {DAY_3_CHALLENGE_DATA.exampleProjectCard.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-[11px]">
                    {DAY_3_CHALLENGE_DATA.exampleProjectCard.tags.map((tag, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#121821] border border-[#202936] text-[#F5F7FA] font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 font-mono text-xs">
                    <a 
                      href={DAY_3_CHALLENGE_DATA.exampleProjectCard.demoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#65F58A] text-[#07090D] font-extrabold flex items-center justify-center gap-1.5 hover:bg-[#65F58A]/90 transition-all text-center"
                      onClick={(e) => e.preventDefault()}
                    >
                      <span>VIEW PROJECT</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a 
                      href={DAY_3_CHALLENGE_DATA.exampleProjectCard.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#121821] border border-[#202936] text-[#F5F7FA] font-bold flex items-center justify-center gap-1.5 hover:bg-[#202936] transition-all text-center"
                      onClick={(e) => e.preventDefault()}
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GITHUB REPO</span>
                    </a>
                  </div>

                </div>
              </div>

            </div>

            {/* BUILD REQUIREMENTS CHECKLIST */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                  <CheckCircle2 className="w-4 h-4 text-[#65F58A]" />
                  <span>BUILD REQUIREMENTS</span>
                </div>
                <span className="text-xs text-[#8B95A5] font-bold">
                  {DAY_3_CHALLENGE_DATA.requirements.length} SPECIFICATIONS
                </span>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                {DAY_3_CHALLENGE_DATA.requirements.map((req, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex items-center gap-3">
                    <div className="w-5 h-5 rounded-md bg-[#65F58A]/10 border border-[#65F58A]/40 text-[#65F58A] flex items-center justify-center font-bold shrink-0">
                      ✓
                    </div>
                    <span className="text-[#F5F7FA] font-sans text-xs leading-normal">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SUCCESS CRITERIA ("DONE WHEN") */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                <div className="flex items-center gap-2 text-[#65F58A] font-extrabold">
                  <Sparkles className="w-4 h-4" />
                  <span>DONE WHEN // SUCCESS CRITERIA</span>
                </div>
                <span className="text-xs text-[#65F58A] font-bold">DEFINITION OF DONE</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                {DAY_3_CHALLENGE_DATA.successCriteria.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#65F58A] shrink-0 mt-0.5" />
                    <span className="text-[#8B95A5] font-sans text-xs">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* "WHAT COUNTS AS PROOF?" ACCORDION HELPER */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl overflow-hidden shadow-xl">
              <button
                onClick={() => setShowProofGuidance(!showProofGuidance)}
                className="w-full p-5 flex items-center justify-between text-left font-mono text-xs hover:bg-[#121821] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 text-[#F5F7FA] font-bold">
                  <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                  <span>WHAT COUNTS AS PROOF?</span>
                </div>
                <div className="flex items-center gap-2 text-[#8B95A5]">
                  <span className="text-[10px] font-bold uppercase">{showProofGuidance ? 'COLLAPSE' : 'EXPAND'}</span>
                  {showProofGuidance ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {showProofGuidance && (
                <div className="p-5 pt-0 border-t border-[#202936] space-y-3 font-sans text-xs text-[#8B95A5]">
                  {PROOF_GUIDANCE.map((guide, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#121821] border border-[#202936] space-y-1">
                      <span className="font-mono font-bold text-[#F5F7FA] block">{guide.title}</span>
                      <p className="leading-relaxed">{guide.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN / SIDEBAR: DUAL PROOF SUBMISSION FORM */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* PROOF READINESS & STATUS OVERVIEW */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                <div className="flex items-center gap-2 text-[#F5F7FA] font-extrabold">
                  <ShieldCheck className="w-4 h-4 text-[#65F58A]" />
                  <span>PROOF READINESS</span>
                </div>

                <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-black border ${
                  isReadyToSubmit || isSubmitted
                    ? 'bg-[#65F58A]/10 border-[#65F58A]/30 text-[#65F58A]'
                    : proofsReadyCount === 1
                    ? 'bg-[#FFCC66]/10 border-[#FFCC66]/30 text-[#FFCC66]'
                    : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
                }`}>
                  {isSubmitted ? '✓ SUBMITTED' : `${proofsReadyCount} / 2 PROOFS READY`}
                </span>
              </div>

              {/* Status Checklist Items */}
              <div className="space-y-2 font-mono text-xs">
                <div className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitCommit className="w-4 h-4 text-[#65F58A]" />
                    <span className="text-[#F5F7FA] font-bold">GITHUB PROOF</span>
                  </div>
                  <span className={`text-[10px] font-bold ${githubVerified ? 'text-[#65F58A]' : 'text-[#8B95A5]'}`}>
                    {githubVerified ? '✓ VERIFIED' : '● PENDING'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-[#38BDF8]" />
                    <span className="text-[#F5F7FA] font-bold">LINKEDIN PROOF</span>
                  </div>
                  <span className={`text-[10px] font-bold ${linkedinVerified ? 'text-[#38BDF8]' : 'text-[#8B95A5]'}`}>
                    {linkedinVerified ? '✓ VERIFIED' : '● PENDING'}
                  </span>
                </div>
              </div>
            </div>

            {/* 01 // GITHUB PROOF CARD */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                <div className="flex items-center gap-2 font-extrabold text-[#F5F7FA]">
                  <Github className="w-4 h-4 text-[#65F58A]" />
                  <span>01 // GITHUB PROOF</span>
                </div>

                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                  githubVerified 
                    ? 'bg-[#65F58A]/10 border-[#65F58A]/30 text-[#65F58A]' 
                    : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
                }`}>
                  {githubVerified ? '✓ VERIFIED' : '● NOT SUBMITTED'}
                </span>
              </div>

              <form onSubmit={handleVerifyGithub} className="space-y-3 font-mono text-xs">
                
                {/* Repository URL Input */}
                <div className="space-y-1">
                  <label className="text-[11px] text-[#8B95A5] font-bold block">
                    GITHUB REPOSITORY URL *
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/username/project"
                    value={githubRepo}
                    onChange={(e) => {
                      setGithubRepo(e.target.value);
                      setGithubVerified(false);
                      setGithubError('');
                    }}
                    disabled={isSubmitted}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-[#F5F7FA] focus:outline-none focus:border-[#65F58A] disabled:opacity-60 transition-colors"
                  />
                </div>

                {/* Commit URL Input */}
                <div className="space-y-1">
                  <label className="text-[11px] text-[#8B95A5] font-bold block">
                    GITHUB COMMIT URL *
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/username/project/commit/abc123"
                    value={githubCommit}
                    onChange={(e) => {
                      setGithubCommit(e.target.value);
                      setGithubVerified(false);
                      setGithubError('');
                    }}
                    disabled={isSubmitted}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-[#F5F7FA] focus:outline-none focus:border-[#65F58A] disabled:opacity-60 transition-colors"
                  />
                </div>

                {/* Error Message */}
                {githubError && (
                  <div className="p-2.5 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 text-[#FF6B6B] text-[11px] flex items-center gap-1.5 font-sans">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{githubError}</span>
                  </div>
                )}

                {!isSubmitted && (
                  <button
                    type="submit"
                    disabled={isVerifyingGithub}
                    className={`w-full py-2.5 rounded-xl font-mono font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      githubVerified
                        ? 'bg-[#121821] border border-[#65F58A]/50 text-[#65F58A]'
                        : 'bg-[#121821] border border-[#202936] text-[#F5F7FA] hover:border-[#65F58A]/50'
                    }`}
                  >
                    {isVerifyingGithub ? (
                      <span>VERIFYING GITHUB COMMIT...</span>
                    ) : githubVerified ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>GITHUB PROOF SAVED ✓</span>
                      </>
                    ) : (
                      <span>SAVE GITHUB PROOF →</span>
                    )}
                  </button>
                )}
              </form>
            </div>

            {/* 02 // LINKEDIN PROOF CARD */}
            <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                <div className="flex items-center gap-2 font-extrabold text-[#F5F7FA]">
                  <Linkedin className="w-4 h-4 text-[#38BDF8]" />
                  <span>02 // LINKEDIN PROOF</span>
                </div>

                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                  linkedinVerified 
                    ? 'bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#38BDF8]' 
                    : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
                }`}>
                  {linkedinVerified ? '✓ VERIFIED' : '● NOT SUBMITTED'}
                </span>
              </div>

              <form onSubmit={handleVerifyLinkedin} className="space-y-3 font-mono text-xs">
                
                {/* LinkedIn URL Input */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] text-[#8B95A5] font-bold block">
                      LINKEDIN POST URL *
                    </label>

                    <button
                      type="button"
                      onClick={() => setShowTemplate(!showTemplate)}
                      className="text-[10px] text-[#38BDF8] underline font-bold cursor-pointer hover:text-white"
                    >
                      NEED A POST? TEMPLATE →
                    </button>
                  </div>

                  <input
                    type="url"
                    placeholder="https://www.linkedin.com/posts/username-day3"
                    value={linkedinUrl}
                    onChange={(e) => {
                      setLinkedinUrl(e.target.value);
                      setLinkedinVerified(false);
                      setLinkedinError('');
                    }}
                    disabled={isSubmitted}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-[#F5F7FA] focus:outline-none focus:border-[#38BDF8] disabled:opacity-60 transition-colors"
                  />
                </div>

                {/* Error Message */}
                {linkedinError && (
                  <div className="p-2.5 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 text-[#FF6B6B] text-[11px] flex items-center gap-1.5 font-sans">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{linkedinError}</span>
                  </div>
                )}

                {/* LINKEDIN POST TEMPLATE DRAWER */}
                {showTemplate && (
                  <div className="p-3.5 rounded-xl bg-[#07090D] border border-[#202936] space-y-2 text-[11px]">
                    <div className="flex items-center justify-between text-[#38BDF8] font-bold">
                      <span>LINKEDIN POST TEMPLATE</span>
                      <button
                        type="button"
                        onClick={handleCopyTemplate}
                        className="flex items-center gap-1 text-[10px] text-[#65F58A] bg-[#65F58A]/10 px-2 py-0.5 rounded border border-[#65F58A]/30 cursor-pointer"
                      >
                        {templateCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{templateCopied ? 'COPIED!' : 'COPY TEMPLATE'}</span>
                      </button>
                    </div>

                    <pre className="text-[10px] text-[#8B95A5] whitespace-pre-wrap font-mono leading-relaxed bg-[#121821] p-2.5 rounded-lg border border-[#202936]">
                      {DAY_3_LINKEDIN_TEMPLATE}
                    </pre>
                  </div>
                )}

                {!isSubmitted && (
                  <button
                    type="submit"
                    disabled={isVerifyingLinkedin}
                    className={`w-full py-2.5 rounded-xl font-mono font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      linkedinVerified
                        ? 'bg-[#121821] border border-[#38BDF8]/50 text-[#38BDF8]'
                        : 'bg-[#121821] border border-[#202936] text-[#F5F7FA] hover:border-[#38BDF8]/50'
                    }`}
                  >
                    {isVerifyingLinkedin ? (
                      <span>VERIFYING LINKEDIN POST...</span>
                    ) : linkedinVerified ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>LINKEDIN PROOF SAVED ✓</span>
                      </>
                    ) : (
                      <span>SAVE LINKEDIN PROOF →</span>
                    )}
                  </button>
                )}
              </form>
            </div>

            {/* FINAL SUBMISSION ACTION CARD */}
            <div className="bg-[#0D1117] border-2 border-[#202936] rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
                <span className="font-extrabold text-[#F5F7FA]">READY TO SUBMIT?</span>
                <span className="text-[10px] text-[#8B95A5] font-bold">DAY 03 LOCK IN</span>
              </div>

              <p className="text-xs text-[#8B95A5] font-sans">
                {isSubmitted
                  ? 'Day 3 challenge proof has been verified and recorded.'
                  : 'Add and verify both GitHub and LinkedIn proof above to complete Day 3.'}
              </p>

              {!isSubmitted ? (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={!isReadyToSubmit || isSubmittingFinal}
                    className={`w-full py-3.5 rounded-xl font-mono font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
                      isReadyToSubmit
                        ? 'bg-[#65F58A] text-[#07090D] shadow-lg shadow-[#65F58A]/20 hover:bg-[#65F58A]/90 cursor-pointer active:scale-[0.99]'
                        : 'bg-[#121821] border border-[#202936] text-[#5E6877] cursor-not-allowed opacity-70'
                    }`}
                  >
                    {isSubmittingFinal ? (
                      <span>SUBMITTING DAY 03...</span>
                    ) : (
                      <>
                        <span>SUBMIT DAY 03 →</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </>
                    )}
                  </button>

                  {!isReadyToSubmit && (
                    <p className="text-[10px] text-[#FFCC66] font-mono text-center">
                      * Add both GitHub and LinkedIn proof to continue.
                    </p>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => onNavigate('/dashboard')}
                  className="w-full py-3.5 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-black text-xs sm:text-sm hover:bg-[#65F58A]/90 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>RETURN TO DASHBOARD</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              )}

            </div>

          </div>

        </div>

      </main>

      {/* MOBILE STICKY SUBMIT ACTION BAR (390px) */}
      {!isSubmitted && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#07090D]/95 backdrop-blur-lg border-t border-[#202936] p-3 px-4 shadow-2xl">
          <div className="max-w-md mx-auto flex items-center justify-between gap-3 font-mono">
            <div>
              <span className="text-[10px] text-[#8B95A5] block font-bold">READINESS</span>
              <span className={`text-xs font-black ${isReadyToSubmit ? 'text-[#65F58A]' : 'text-[#FFCC66]'}`}>
                {proofsReadyCount} / 2 PROOFS READY
              </span>
            </div>

            <button
              onClick={handleFinalSubmit}
              disabled={!isReadyToSubmit || isSubmittingFinal}
              className={`px-5 py-3 rounded-xl font-mono font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 ${
                isReadyToSubmit
                  ? 'bg-[#65F58A] text-[#07090D] shadow-md shadow-[#65F58A]/20 hover:bg-[#65F58A]/90 cursor-pointer'
                  : 'bg-[#121821] border border-[#202936] text-[#5E6877] cursor-not-allowed'
              }`}
            >
              <span>{isSubmittingFinal ? 'SUBMITTING...' : 'SUBMIT DAY 03 →'}</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
