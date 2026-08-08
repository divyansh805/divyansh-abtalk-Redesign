# ABTalks — AI Build Session

## Project

ABTalks 60-Day Coding Challenge Landing Page & Authentication Experience

## Goal

Build the first polished, production-quality mobile-first web experience for ABTalks, a 60-day coding challenge for Indian college students. The landing page must introduce the challenge, explain why 60 days matter, highlight student outcomes, feature an integrated login/signup workflow, and project a credible developer platform visual identity.

## Initial Requirements

- **Mobile-First Design**: Optimized primarily for 390px viewport (smartphones) with comfortable touch targets (44px min), tight horizontal constraints, and zero horizontal scroll overflow.
- **Initial Intro Experience**: Short, polished developer terminal animation (2–3s max) showing `$ initialize_abtalks`, code matrix ambience, and transition into the landing page. Includes skip controls and respects `prefers-reduced-motion`.
- **Integrated Authentication**: Login and Signup exist as a slide-over/modal panel on `/` without redirecting to a separate `/login` route.
- **Blank Form Requirement**: Signup fields start strictly blank (no hardcoded prefilled John Doe text!). Includes full name, email, password, college/university, year of study, and track selection.
- **Validation**: Real-time inline field validation for email format, password minimum length (8+ chars), required fields, and track choice.
- **Mock State**: Uses `localStorage` (`abtalks_user`) for authentication state persistence and simulates transition toward `/dashboard`.
- **Visual Identity**: Dark-first developer platform aesthetic (`#07090D` canvas, `#0D1117` surfaces, monospace technical accents, `#65F58A` green streak accent, `#55B8FF` secondary accent).
- **No Fabricated Stats**: Avoids fake testimonials, fake recruiter logos, or fake company placement percentages. Uses honest product-level trust signals instead.

## Design Direction

- **Developer Tool Aesthetic**: Inspired by modern developer platforms (GitHub, Vercel, Linear, Raycast) with technical precision, monospace labels, system status tags, and subtle grid overlays.
- **Typography**: Plus Jakarta Sans for UI body text and JetBrains Mono for terminal code, challenge metrics, and technical badges.
- **Micro-Interactions**: Hover states, interactive hero streak simulator, 5-step daily proof workflow visualizer, and animated track selection tabs.

## UX Decisions

- **Same-Page Auth Panel**: Login and signup take over as a focused modal overlay on mobile and desktop, providing a frictionless entry path without breaking context.
- **Interactive Hero Visual**: Rather than a static mockup image, the hero includes an interactive terminal tracker card where visitors can test track switching and toggle commit verification states in real time.
- **Clear Route Hierarchy**: Keeps `/` focused on conversion and introduction, with a smooth transition to a `/dashboard` developer placeholder view upon authentication.

## Authentication Flow

```text
LANDING PAGE (/)
    │
    ├──► Existing User ─► Click "Log In" ─► Enter Email & Password ─► Auth Success ─► Dashboard Placeholder
    │
    └──► New Student  ─► Click "Start Challenge" ─► Fill Blank Signup Form ─► Select Track ─► Auth Success ─► Dashboard Placeholder
```

## Edge Cases Considered

- **Empty Profile / Newly Created User**: A 0-day streak is cleanly represented in state with encouraging messaging ("Day 01: Setup & First Commit").
- **Missed Days**: Addressed through the Recovery Mode concept rather than penalizing or resetting student effort.
- **Reduced Motion**: Intro animation detects `prefers-reduced-motion` and skips automatically.

## Product Improvements

1. **Momentum Score (87% Metric)**:
   - Evaluates consistency, daily proofs, and recovery tasks holistically rather than using a fragile binary streak counter.
2. **Recovery Mode**:
   - Allows college students facing semester exams or power outages to complete a small recovery challenge to regain momentum without quitting.

## Technical Decisions

- **Framework**: React 19 + Vite 6 + TypeScript.
- **Styling**: Tailwind CSS v4 with custom background grid utilities, glowing shadows, and monospace fonts.
- **Icons**: Lucide React for consistent technical icon set.
- **State Management**: React state hooks + `localStorage` for user profile persistence + `sessionStorage` for intro session memory.

## Prompts

### Prompt 01 — Initial Build

```text
You are a senior product designer and frontend engineer. Build the ABTalks 60-Day Coding Challenge landing page as a polished, production-quality mobile-first web experience.
[Full prompt instructions including 390px mobile target, 2-3s terminal intro animation, integrated login/signup modal with blank fields, 6 coding tracks, Momentum Score & Recovery Mode concepts, and prompt.md documentation requirement]
```

## Changes Made

- Created `metadata.json` with descriptive app title and description.
- Updated `index.html` to include Google Fonts (Plus Jakarta Sans & JetBrains Mono) and mobile viewport settings.
- Configured `index.css` with developer grid backgrounds, custom scrollbars, and terminal cursor animation keyframes.
- Built `IntroAnimation.tsx` for terminal startup simulation with skip button and `prefers-reduced-motion` support.
- Built `Navbar.tsx` with logo, section scroll links, replay intro option, and auth triggers.
- Built `Hero.tsx` featuring headline, CTAs, and an interactive daily streak terminal visualizer.
- Built `ExplainChallenge.tsx`, `Why60Days.tsx`, `StudentBenefits.tsx`, `HowDailyProofWorks.tsx`, `ProductConcepts.tsx`, `TrustSection.tsx`, `FinalCTA.tsx`, and `Footer.tsx`.
- Built `AuthModal.tsx` with login and blank-field signup forms, inline error validation, and `localStorage` mock authentication.
- Built `DashboardPlaceholder.tsx` for smooth simulated auth transition.

## Known Limitations

- Real GitHub OAuth & LinkedIn API integrations are mocked on the frontend per specification for this landing page iteration.
- Challenge Day pages (`/day/12`) are planned for subsequent route implementations.

## Route Map

```text
/
/dashboard
/day/12
```
