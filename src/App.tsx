import React, { useState, useEffect } from 'react';
import { IntroAnimation } from './components/IntroAnimation';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExplainChallenge } from './components/ExplainChallenge';
import { Why60Days } from './components/Why60Days';
import { StudentBenefits } from './components/StudentBenefits';
import { HowDailyProofWorks } from './components/HowDailyProofWorks';
import { ProductConcepts } from './components/ProductConcepts';
import { TrustSection } from './components/TrustSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { StudentDashboard } from './components/StudentDashboard';
import { ChallengeDay3 } from './components/ChallengeDay3';
import { DashboardPlaceholder } from './components/DashboardPlaceholder';
import { AuthState, UserProfile, TrackId } from './types';

export type AppRoute = '/' | '/dashboard' | '/day/3' | '/day/12';

export default function App() {
  // Check if intro has already played in this browser session
  const [showIntro, setShowIntro] = useState(() => {
    return !sessionStorage.getItem('abtalks_intro_played');
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('signup');
  const [initialTrack, setInitialTrack] = useState<TrackId>('web-dev');

  const [authState, setAuthState] = useState<AuthState>(() => {
    const saved = localStorage.getItem('abtalks_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { isAuthenticated: true, user: parsed };
      } catch {
        // invalid
      }
    }
    return { isAuthenticated: false, user: null };
  });

  // Route state initialized from window location or default
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => {
    const path = window.location.pathname;
    if (path === '/day/3' || path === '/day/3/') return '/day/3';
    if (path === '/day/12' || path === '/day/12/') return '/day/12';
    if (path === '/dashboard' || path === '/dashboard/') return '/dashboard';
    return '/';
  });

  const navigateTo = (route: AppRoute) => {
    setCurrentRoute(route);
    window.history.pushState({}, '', route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/day/3' || path === '/day/3/') setCurrentRoute('/day/3');
      else if (path === '/day/12' || path === '/day/12/') setCurrentRoute('/day/12');
      else if (path === '/dashboard' || path === '/dashboard/') setCurrentRoute('/dashboard');
      else setCurrentRoute('/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('abtalks_intro_played', 'true');
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  const handleOpenLogin = () => {
    setAuthModalMode('login');
    setAuthModalOpen(true);
  };

  const handleOpenSignup = (trackId?: TrackId) => {
    if (trackId) {
      setInitialTrack(trackId);
    }
    setAuthModalMode('signup');
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setAuthState({ isAuthenticated: true, user });
    setAuthModalOpen(false);
    navigateTo('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('abtalks_user');
    setAuthState({ isAuthenticated: false, user: null });
    navigateTo('/');
  };

  // Route 1: Challenge Day 3
  if (currentRoute === '/day/3') {
    return (
      <ChallengeDay3
        user={authState.user}
        onNavigate={navigateTo}
        onLogout={handleLogout}
      />
    );
  }

  // Route 2: Challenge Day 12 Placeholder (Preserved as per Route Map)
  if (currentRoute === '/day/12') {
    return (
      <DashboardPlaceholder
        user={authState.user || {
          fullName: 'Student Builder',
          email: 'builder@abtalks.dev',
          college: 'Indian Institute of Technology',
          yearOfStudy: '3rd Year',
          track: 'web-dev',
          streak: 0,
          momentumScore: 0,
          joinedAt: 'Today'
        }}
        onLogout={handleLogout}
        onReturnToLanding={() => navigateTo('/')}
      />
    );
  }

  // Route 3: Student Dashboard
  if (currentRoute === '/dashboard') {
    return (
      <StudentDashboard
        user={authState.user}
        onLogout={handleLogout}
        onReturnToLanding={() => navigateTo('/')}
        onNavigate={navigateTo}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F7FA] font-sans selection:bg-[#65F58A]/20 selection:text-[#65F58A] relative">
      
      {/* Intro Animation Modal / Overlay */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      {/* Primary Landing Page Layout */}
      {!showIntro && (
        <>
          <Navbar
            onOpenLogin={handleOpenLogin}
            onOpenSignup={() => handleOpenSignup()}
            onReplayIntro={handleReplayIntro}
            authState={authState}
            onGoToDashboard={() => setCurrentRoute('/dashboard')}
          />

          <main>
            {/* Hero Section */}
            <Hero
              onStartChallenge={() => handleOpenSignup()}
              onLogIn={handleOpenLogin}
            />

            {/* How It Works (01, 02, 03) */}
            <ExplainChallenge />

            {/* Why 60 Days */}
            <Why60Days />

            {/* Student Outcomes & Track Selector */}
            <StudentBenefits onSelectTrackForSignup={(trackId) => handleOpenSignup(trackId as TrackId)} />

            {/* 5-Step Daily Proof System */}
            <HowDailyProofWorks />

            {/* Thoughtful Product Concepts (Momentum & Recovery) */}
            <ProductConcepts />

            {/* Honest Product Trust Section */}
            <TrustSection />

            {/* Final Call To Action */}
            <FinalCTA
              onStartChallenge={() => handleOpenSignup()}
              onLogIn={handleOpenLogin}
            />
          </main>

          {/* Footer */}
          <Footer />

          {/* Login / Signup Modal */}
          <AuthModal
            isOpen={authModalOpen}
            initialMode={authModalMode}
            initialTrackId={initialTrack}
            onClose={() => setAuthModalOpen(false)}
            onAuthSuccess={handleAuthSuccess}
          />
        </>
      )}

    </div>
  );
}
