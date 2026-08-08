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
import { DashboardPlaceholder } from './components/DashboardPlaceholder';
import { AuthState, UserProfile, TrackId } from './types';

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

  const [currentRoute, setCurrentRoute] = useState<'/' | '/dashboard'>('/');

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
    setCurrentRoute('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('abtalks_user');
    setAuthState({ isAuthenticated: false, user: null });
    setCurrentRoute('/');
  };

  // If user is viewing dashboard route
  if (currentRoute === '/dashboard' && authState.isAuthenticated && authState.user) {
    return (
      <DashboardPlaceholder
        user={authState.user}
        onLogout={handleLogout}
        onReturnToLanding={() => setCurrentRoute('/')}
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
