import React, { useState } from 'react';
import { UserProfile } from '../types';
import { DAY_12_CHALLENGE_DATA, DAY_12_LINKEDIN_TEMPLATE } from '../data/mockDay12';
import { 
  isValidGithubRepoUrl,
  isValidGithubCommitUrl,
  isValidLinkedinUrl,
  PROOF_GUIDANCE
} from '../data/mockDay3';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, Flame, 
  GitCommit, Github, Linkedin, Share2, ShieldCheck, Terminal, 
  ChevronDown, ChevronUp, Copy, Check, ExternalLink, Sparkles, AlertCircle
} from 'lucide-react';

interface ChallengeDay12Props {
  user?: UserProfile | null;
  onNavigate: (route: '/' | '/dashboard' | '/day/3' | '/day/12') => void;
  onLogout?: () => void;
}

export const ChallengeDay12: React.FC<ChallengeDay12Props> = ({
  user,
  onNavigate,
  onLogout
}) => {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(() => {
    return localStorage.getItem('abtalks_day12_completed') === 'true';
  });

  const [githubRepo, setGithubRepo] = useState<string>(() => {
    return localStorage.getItem('abtalks_day12_github_repo') || '';
  });
  const [githubCommit, setGithubCommit] = useState<string>(() => {
    return localStorage.getItem('abtalks_day12_github_commit') || '';
  });
  const [linkedinUrl, setLinkedinUrl] = useState<string>(() => {
    return localStorage.getItem('abtalks_day12_linkedin_url') || '';
  });

  const [githubVerified, setGithubVerified] = useState<boolean>(() => {
    return localStorage.getItem('abtalks_day12_github_verified') === 'true';
  });
  const [linkedinVerified, setLinkedinVerified] = useState<boolean>(() => {
    return localStorage.getItem('abtalks_day12_linkedin_verified') === 'true';
  });

  const [githubError, setGithubError] = useState<string>('');
  const [linkedinError, setLinkedinError] = useState<string>('');
  const [isVerifyingGithub, setIsVerifyingGithub] = useState<boolean>(false);
  const [isVerifyingLinkedin, setIsVerifyingLinkedin] = useState<boolean>(false);
  const [isSubmittingFinal, setIsSubmittingFinal] = useState<boolean>(false);

  const [showTemplate, setShowTemplate] = useState<boolean>(false);
  const [templateCopied, setTemplateCopied] = useState<boolean>(false);
  const [showProofGuidance, setShowProofGuidance] = useState<boolean>(false);

  const proofsReadyCount = (githubVerified ? 1 : 0) + (linkedinVerified ? 1 : 0);
  const isReadyToSubmit = proofsReadyCount === 2;

  const handleVerifyGithub = (e: React.FormEvent) => {
    e.preventDefault();
    setGithubError('');
    if (!githubRepo || !isValidGithubRepoUrl(githubRepo)) {
      setGithubError("Please enter a valid GitHub repository URL (e.g. https://github.com/username/repo)");
      return;
    }
    if (!githubCommit || !isValidGithubCommitUrl(githubCommit)) {
      setGithubError("Please enter a valid GitHub commit URL (e.g. https://github.com/username/repo/commit/abc123)");
      return;
    }

    setIsVerifyingGithub(true);
    setTimeout(() => {
      setIsVerifyingGithub(false);
      setGithubVerified(true);
      localStorage.setItem('abtalks_day12_github_repo', githubRepo);
      localStorage.setItem('abtalks_day12_github_commit', githubCommit);
      localStorage.setItem('abtalks_day12_github_verified', 'true');
    }, 600);
  };

  const handleVerifyLinkedin = (e: React.FormEvent) => {
    e.preventDefault();
    setLinkedinError('');
    if (!linkedinUrl || !isValidLinkedinUrl(linkedinUrl)) {
      setLinkedinError("Please enter a valid LinkedIn post URL (e.g. https://linkedin.com/posts/username-day12)");
      return;
    }

    setIsVerifyingLinkedin(true);
    setTimeout(() => {
      setIsVerifyingLinkedin(false);
      setLinkedinVerified(true);
      localStorage.setItem('abtalks_day12_linkedin_url', linkedinUrl);
      localStorage.setItem('abtalks_day12_linkedin_verified', 'true');
    }, 600);
  };

  const handleFinalSubmit = () => {
    if (!isReadyToSubmit) return;
    setIsSubmittingFinal(true);
    setTimeout(() => {
      setIsSubmittingFinal(false);
      setIsSubmitted(true);
      localStorage.setItem('abtalks_day12_completed', 'true');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(DAY_12_LINKEDIN_TEMPLATE);
    setTemplateCopied(true);
    setTimeout(() => setTemplateCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F7FA] font-sans selection:bg-[#65F58A]/20 selection:text-[#65F58A] pb-32 md:pb-16 bg-grid-pattern">
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#07090D]/95 backdrop-blur-md border-b border-[#202936]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('/dashboard')}
              className="flex items-center gap-2.5 group cursor-pointer"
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

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#121821] border border-[#202936] font-mono text-xs text-[#8B95A5]">
              <span className="w-2 h-2 rounded-full bg-[#65F58A] animate-pulse"></span>
              <span className="text-[#F5F7FA] font-bold">DAY 12</span>
              <span className="text-[#5E6877]">/ 60</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('/dashboard')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D1117] border border-[#202936] hover:border-[#65F58A] text-[#8B95A5] hover:text-[#F5F7FA] transition-all text-xs font-mono cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">DASHBOARD</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">

        {/* Hero Briefing Card */}
        <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between font-mono text-xs border-b border-[#202936] pb-3">
            <span className="text-[#65F58A] font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#65F58A] animate-pulse"></span>
              DAY 12 OF 60 • IN PROGRESS
            </span>
            <span className="text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded border border-[#38BDF8]/30 font-bold">
              {DAY_12_CHALLENGE_DATA.track.toUpperCase()}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-[#F5F7FA] font-sans tracking-tight">
            {DAY_12_CHALLENGE_DATA.title}
          </h1>

          <p className="text-xs sm:text-sm text-[#8B95A5] font-sans leading-relaxed">
            {DAY_12_CHALLENGE_DATA.detailedBrief}
          </p>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs pt-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#121821] border border-[#202936] text-[#65F58A] font-bold">
              EST. TIME: {DAY_12_CHALLENGE_DATA.estimatedTime}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#121821] border border-[#202936] text-[#FFCC66] font-bold">
              DIFFICULTY: {DAY_12_CHALLENGE_DATA.difficulty.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-6 shadow-2xl space-y-4">
          <h2 className="text-sm font-mono font-bold text-[#F5F7FA] flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#38BDF8]" />
            <span>BUILD SPECIFICATIONS & REQUIREMENTS</span>
          </h2>

          <div className="space-y-2 font-mono text-xs">
            {DAY_12_CHALLENGE_DATA.requirements.map((req, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#121821] border border-[#202936] flex items-start gap-2.5 text-[#F5F7FA]">
                <CheckCircle2 className="w-4 h-4 text-[#65F58A] shrink-0 mt-0.5" />
                <span>{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Proof Section */}
        <div className="bg-[#0D1117] border-2 border-[#65F58A]/30 rounded-2xl p-6 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#202936] font-mono text-xs">
            <div className="flex items-center gap-2 font-bold text-[#F5F7FA]">
              <ShieldCheck className="w-4 h-4 text-[#65F58A]" />
              <span>DAY 12 DUAL PROOF PORTAL</span>
            </div>

            <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold ${
              isReadyToSubmit 
                ? 'bg-[#65F58A]/10 border-[#65F58A]/40 text-[#65F58A]' 
                : 'bg-[#121821] border-[#202936] text-[#8B95A5]'
            }`}>
              {proofsReadyCount}/2 PROOFS READY
            </span>
          </div>

          {/* GitHub Form */}
          <form onSubmit={handleVerifyGithub} className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <Github className="w-4 h-4 text-[#65F58A]" />
                <span>01 // GITHUB PROOF</span>
              </span>
              {githubVerified && (
                <span className="text-[#65F58A] font-bold text-[10px] bg-[#65F58A]/10 px-2 py-0.5 rounded">
                  VERIFIED ✓
                </span>
              )}
            </div>

            <input
              type="url"
              placeholder="GitHub Repository URL (e.g. https://github.com/user/dev-dashboard)"
              value={githubRepo}
              onChange={(e) => setGithubRepo(e.target.value)}
              disabled={githubVerified}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-xs text-[#F5F7FA] focus:outline-none focus:border-[#65F58A]"
            />

            <input
              type="url"
              placeholder="GitHub Commit URL (e.g. https://github.com/user/dev-dashboard/commit/abc123)"
              value={githubCommit}
              onChange={(e) => setGithubCommit(e.target.value)}
              disabled={githubVerified}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-xs text-[#F5F7FA] focus:outline-none focus:border-[#65F58A]"
            />

            {githubError && <p className="text-[#FF6B6B] text-[11px]">{githubError}</p>}

            {!githubVerified && (
              <button
                type="submit"
                disabled={isVerifyingGithub}
                className="w-full py-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#65F58A] text-[#65F58A] font-bold cursor-pointer transition-all"
              >
                {isVerifyingGithub ? 'VERIFYING CODE...' : 'VERIFY GITHUB PROOF'}
              </button>
            )}
          </form>

          {/* LinkedIn Form */}
          <form onSubmit={handleVerifyLinkedin} className="space-y-3 font-mono text-xs pt-4 border-t border-[#202936]">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#F5F7FA] flex items-center gap-1.5">
                <Linkedin className="w-4 h-4 text-[#38BDF8]" />
                <span>02 // LINKEDIN PROOF</span>
              </span>
              {linkedinVerified && (
                <span className="text-[#38BDF8] font-bold text-[10px] bg-[#38BDF8]/10 px-2 py-0.5 rounded">
                  VERIFIED ✓
                </span>
              )}
            </div>

            <input
              type="url"
              placeholder="LinkedIn Public Post URL (e.g. https://linkedin.com/posts/user-day12)"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              disabled={linkedinVerified}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-xs text-[#F5F7FA] focus:outline-none focus:border-[#38BDF8]"
            />

            {linkedinError && <p className="text-[#FF6B6B] text-[11px]">{linkedinError}</p>}

            {!linkedinVerified && (
              <button
                type="submit"
                disabled={isVerifyingLinkedin}
                className="w-full py-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#38BDF8] font-bold cursor-pointer transition-all"
              >
                {isVerifyingLinkedin ? 'VERIFYING POST...' : 'VERIFY LINKEDIN PROOF'}
              </button>
            )}
          </form>

          {/* Template helper toggle */}
          <div className="pt-2">
            <button
              onClick={() => setShowTemplate(!showTemplate)}
              className="text-xs font-mono text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{showTemplate ? 'Hide Post Helper' : 'Need a Post Template?'}</span>
              {showTemplate ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showTemplate && (
              <div className="mt-3 p-4 rounded-xl bg-[#07090D] border border-[#202936] space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[#8B95A5]">
                  <span>LINKEDIN TEMPLATE</span>
                  <button
                    onClick={handleCopyTemplate}
                    className="text-[#65F58A] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {templateCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{templateCopied ? 'COPIED!' : 'COPY TEMPLATE'}</span>
                  </button>
                </div>
                <pre className="text-[11px] text-[#F5F7FA] whitespace-pre-wrap font-mono leading-relaxed">
                  {DAY_12_LINKEDIN_TEMPLATE}
                </pre>
              </div>
            )}
          </div>

          {/* Submit Final */}
          <div className="pt-4 border-t border-[#202936]">
            {isSubmitted ? (
              <div className="p-4 rounded-xl bg-[#65F58A]/10 border border-[#65F58A]/40 text-center space-y-2">
                <div className="flex items-center justify-center gap-2 text-[#65F58A] font-bold font-mono text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>DAY 12 COMPLETED & PROOF VERIFIED!</span>
                </div>
                <button
                  onClick={() => onNavigate('/dashboard')}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-bold text-xs hover:bg-[#65F58A]/90 transition-all cursor-pointer"
                >
                  RETURN TO DASHBOARD →
                </button>
              </div>
            ) : (
              <button
                onClick={handleFinalSubmit}
                disabled={!isReadyToSubmit || isSubmittingFinal}
                className={`w-full py-4 rounded-xl font-mono font-black text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isReadyToSubmit
                    ? 'bg-[#65F58A] text-[#07090D] shadow-lg shadow-[#65F58A]/20 hover:bg-[#65F58A]/90'
                    : 'bg-[#121821] text-[#5E6877] border border-[#202936] cursor-not-allowed'
                }`}
              >
                {isSubmittingFinal ? (
                  <span>RECORDING DAY 12 SUBMISSION...</span>
                ) : (
                  <>
                    <span>SUBMIT DAY 12 PROOF</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

      </main>
    </div>
  );
};
