# ABTalks — 60-Day Coding Challenge Platform Documentation

## 1. Project Overview

ABTalks runs a **60-Day Coding Challenge** created specifically for Indian college students. 

Students select a specialized coding track (Web Development, Backend Engineering, AI/ML & Data, Mobile App Dev, Data Science, or Open Source), build something every day for 60 consecutive days, and maintain a public learning streak by submitting two forms of daily proof:
1. A **GitHub commit URL** verifying actual code shipped
2. A **LinkedIn post link** documenting what they learned

The purpose of ABTalks is to help college students:
- Dethrone passive "tutorial hell" through forced daily execution
- Build real-world full-stack projects that recruiters care about
- Turn their GitHub contribution graph dark green
- Develop a visible public proof-of-work learning record
- Build confidence and consistency through daily shipping

Most students access ABTalks on mobile devices late at night after college lectures, labs, and exams. The platform is designed with a mobile-first philosophy targeting a **390px viewport** with high-contrast developer platform ergonomics.

---

## 2. Original Product Requirements

The initial mandate called for building a polished, production-quality mobile-first experience with the following requirements:

- **Viewport Focus**: Optimized primarily for 390px mobile screens (smartphones) with touch targets of at least 44px, tight padding, and zero horizontal overflow.
- **Terminal Launch Sequence**: A fast 2–3s developer terminal intro sequence (`$ initialize_abtalks`) with skip controls and `prefers-reduced-motion` support.
- **Integrated Authentication**: Modal/slide-over authentication on `/` without full page reloads or external page jumps.
- **Blank Form Fields**: Signup form fields MUST start completely empty (no hardcoded pre-filled "John Doe" values) with real-time validation.
- **Student Profile Fields**: Name, email, password, college/university, year of study (1st to 4th year), and track selection.
- **Mock Authentication Engine**: Persistent `localStorage` state management (`abtalks_user`) simulating auth transitions to `/dashboard`.
- **Honest Trust Signals**: Direct product outcomes, concrete metrics, and verifiable proof mechanics instead of fake testimonials or placement claims.
- **Route Hierarchy**: `/` (Landing Page & Auth), `/dashboard` (Student Overview), and `/day/12` (Challenge Day view).

---

## 3. Current Scope

This iteration focuses on the **Landing Page & Authentication Experience** at route `/`:

- **Active Scope**:
  - Full mobile-first Landing Page (`/`) with polished branding, staggered hero animations, 6 coding track previews, 5-step daily proof workflow visualizer, outcome metrics, and developer dark theme.
  - Interactive Terminal Launch Experience (`IntroAnimation.tsx`).
  - Integrated Auth Modal (`AuthModal.tsx`) supporting both Login and blank-field Signup with inline validation.
  - Mock Auth State Engine (`localStorage` persistence).
  - Placeholder Dashboard (`/dashboard`) accessible upon successful login or signup.
- **Future Iterations**:
  - Full `/day/:dayNumber` daily prompt viewer and submission portal.
  - Real GitHub OAuth API verification and LinkedIn share webhook triggers.
  - Student leaderboard and peer code review feed.

---

## 4. Design Direction

ABTalks uses a **dark-first developer platform aesthetic** inspired by modern engineering tools like GitHub, Vercel, Linear, and Raycast.

- **Color Palette**:
  - Background Canvas: Dark obsidian `#07090D`
  - Container Surfaces: `#0D1117` and `#121821`
  - Primary Accent (Green Streak): `#65F58A`
  - Secondary Accent (Cyan Cyber): `#38BDF8` / `#55B8FF`
  - Highlight Accent (Amber Warning): `#FFCC66`
  - Text Hierarchy: `#F5F7FA` (Display Headings), `#8B95A5` (Subtitles/Labels), `#5E6877` (Muted/Terminal)
- **Typography**:
  - Display & Body: *Plus Jakarta Sans* (clean readability)
  - Technical UI & Code: *JetBrains Mono* (terminal prompts, system badges, metrics)
- **Grid Backgrounds**: Subtle 32px animated CSS developer grid overlay (`bg-grid-pattern`) moving diagonally at 25s loop duration.

---

## 5. Initial Build Prompt

```text
You are a senior product designer and frontend engineer. Build the ABTalks 60-Day Coding Challenge landing page as a polished, production-quality mobile-first web experience.

1. Product Context:
ABTalks runs a 60-day coding challenge for Indian college students. Students choose a track, build something daily, and submit a GitHub commit and LinkedIn post.

2. Target Viewport:
390px mobile primary. Desktop secondary.

3. Key Components Required:
- Terminal launch animation (2-3s max with skip option)
- Main landing page with clear value proposition and track previews
- Same-page Auth Modal (Login & Signup)
- Blank signup form (no pre-filled placeholder strings)
- Mock authentication with localStorage state
- Responsive navigation and footer
```

---

## 6. Initial Implementation

The initial build established the foundational architecture:

- **App Architecture**: Modular React 19 + Vite 6 + TypeScript application.
- **Global CSS (`index.css`)**: Defined JetBrains Mono / Plus Jakarta Sans fonts, custom scrollbars, and grid background styles.
- **Component Breakdown**:
  - `IntroAnimation.tsx`: Simulated bash terminal boot screen with typing effect.
  - `Navbar.tsx`: Sticky navigation bar with logo, section links, replay intro button, and auth triggers.
  - `Hero.tsx`: Main hero section with headline, CTAs, and interactive streak terminal simulator.
  - `ExplainChallenge.tsx`: 3-step breakdown (Pick Track -> Build Daily -> Prove You Shipped).
  - `Why60Days.tsx`: College curriculum comparison vs ABTalks 60-day path.
  - `StudentBenefits.tsx`: Outcome metrics and 6 student coding track previews.
  - `HowDailyProofWorks.tsx`: 5-step daily proof workflow visualizer.
  - `ProductConcepts.tsx`: Explanations of Momentum Score and Recovery Mode.
  - `AuthModal.tsx`: Slide-over auth modal with blank signup inputs and inline validation.
  - `DashboardPlaceholder.tsx`: Student dashboard overview after mock login.

---

## 7. Visual Refinement Prompt

```text
# ABTalks — Landing Page Visual Refinement + AI Session Documentation

You are refining the EXISTING ABTalks landing page. Do NOT rebuild from scratch.

Current landing page feels visually compressed and generic. Make it feel like a premium, modern developer platform for ambitious Indian college students. Primary viewport: 390px mobile.

Key Refinements:
1. CRITICAL BRANDING IMPROVEMENT:
   - Make ABTalks identity significantly more prominent.
   - Strong brand lockup: AB mark (visually distinct) / ABTALKS. wordmark / 60-DAY BUILD (monospace).
2. HERO SECTION RESTRUCTURE:
   - Headline: "60 DAYS. ONE COMMIT. EVERY DAY."
   - Staggered sliding entrance animation (Line 1 from left, Line 2 from right, Line 3 from left).
   - High typography contrast at 390px mobile.
   - Micro technical details above headline ($ initialize_abtalks, STATUS: READY).
   - Clear CTA hierarchy: Primary [ START THE 60-DAY CHALLENGE → ], Secondary [ ALREADY PARTICIPATING? LOG IN ].
   - Visible proof indicators grid.
3. HERO VISUAL & PROOF VISUALIZATIONS:
   - Dedicated GitHub Proof Visual (60-day contribution grid).
   - Dedicated LinkedIn Proof Visual (proof post preview card).
4. NAVIGATION & MOBILE EXPERIENCE:
   - Visible desktop navigation links (01 // HOW IT WORKS, 02 // WHY 60 DAYS, 03 // TRACKS, 04 // DAILY PROOF).
   - Developer platform style mobile menu panel on 390px mobile.
5. BACKGROUND & DEVELOPER AESTHETIC:
   - Animated fine developer grid background with low opacity and green/cyan glow.
6. DOCUMENTATION:
   - Complete prompt.md at project root with 13 mandatory sections.
```

---

## 8. Visual Refinement Changes

The following updates were applied during the visual refinement pass:

1. **Brand Lockup Enhancement (`Navbar.tsx`)**:
   - Created a prominent brand lockup featuring a high-contrast square `AB` mark with a glowing green border (`#65F58A`), bold `ABTALKS.` wordmark, and monospace `60-DAY BUILD` subtitle tag.
   - Created a developer-styled mobile menu overlay for 390px screens with monospace route links (`01 // HOW IT WORKS`, etc.).
2. **Hero Staggered Slide-In Animations (`index.css` & `Hero.tsx`)**:
   - Defined `@keyframes heroSlideLeft` and `@keyframes heroSlideRight` in `index.css`.
   - Applied staggered slide-in entrance to the three headline lines (`60 DAYS.` from left, `ONE COMMIT.` from right, `EVERY DAY.` from left).
   - Added `prefers-reduced-motion` fallbacks.
3. **Hero Layout & Typography (`Hero.tsx`)**:
   - Upgraded mobile typography to `text-[46px]` with leading `0.94` for punchy 390px impact.
   - Added technical terminal tag `$ initialize_abtalks | STATUS: READY | TRACK: WEB DEV`.
   - Restructured CTA hierarchy with green primary button and dark bordered secondary button.
   - Added a 4-badge proof grid (`GITHUB COMMIT`, `LINKEDIN POST`, `DAILY PROOF`, `RECOVERY MODE`).
4. **GitHub & LinkedIn Proof Product Visuals (`Hero.tsx`)**:
   - Built a dedicated **GitHub Proof Visual** featuring a 28-cell interactive contribution grid representing 60 days of shipping.
   - Built a dedicated **LinkedIn Proof Visual** displaying a live proof post preview card with `#ABTalks60` tags.
5. **Background Grid Animation (`index.css`)**:
   - Created an animated CSS grid background (`@keyframes gridMove`) that moves diagonally at 25s loop duration.

---

## 9. Authentication Flow

```text
               +----------------------------------+
               |       LANDING PAGE (/)           |
               +----------------------------------+
                                |
             +------------------+------------------+
             |                                     |
     [ Click "LOG IN" ]                 [ Click "START CHALLENGE" ]
             |                                     |
             v                                     v
+--------------------------+           +--------------------------+
|    Auth Modal (Login)    |           |   Auth Modal (Signup)    |
| - Email & Password       |           | - All Fields BLANK       |
| - Validation Rules       |           | - Name, Email, Password, |
+--------------------------+           |   College, Year, Track   |
             |                         +--------------------------+
             |                                     |
             +------------------+------------------+
                                |
                      [ Client-Side Auth ]
                                |
                                v
               +----------------------------------+
               |  Save User to localStorage       |
               |  (`abtalks_user` Key)            |
               +----------------------------------+
                                |
                                v
               +----------------------------------+
               |  Simulated Route Transition      |
               |  --> `/dashboard`                |
               +----------------------------------+
```

---

## 10. Edge Cases Considered

- **Blank Form Requirement**: All signup input fields start strictly empty with zero hardcoded default strings. Real-time error messages trigger on invalid email, short password (<8 chars), or unselected track.
- **Empty Profile / Zero Streak**: New users start with `streakCount: 0` and are welcomed with an encouraging "Day 01: Environment Setup & First Commit" orientation.
- **Missed Days & Exam Relief**: Addresses college exam pressure via the **Recovery Mode** concept rather than resetting student streaks to zero penalizing effort.
- **Reduced Motion Settings**: Respects `prefers-reduced-motion: reduce` by disabling intro animations and sliding hero keyframes automatically.

---

## 11. Product Improvements

1. **Momentum Score (88% Metric)**:
   - Evaluates consistency, daily proofs, and recovery tasks holistically rather than relying on a fragile binary streak counter.
2. **Recovery Mode**:
   - Allows college students facing semester exams or power outages to complete a small recovery challenge to regain momentum without quitting.
3. **Dual Verification System**:
   - Pair GitHub commit hashes with public LinkedIn post links to build verified accountability and recruiter credibility simultaneously.

---

## 12. Technical Decisions

- **Framework**: React 19 + Vite 6 + TypeScript.
- **Styling**: Tailwind CSS v4 with custom CSS keyframe animations, developer grid patterns, and JetBrains Mono / Plus Jakarta Sans fonts.
- **Icons**: Lucide React icon library.
- **State Management**: React `useState` hooks + `localStorage` for persistent mock user state + `sessionStorage` for intro sequence memory.
- **Performance**: Zero external UI framework overhead; custom lightweight Tailwind components optimized for fast mobile rendering on Cloud Run.

---

## 13. AI Prompt History

### Prompt 01 — Initial Landing Page & Auth Architecture

```text
You are a senior product designer and frontend engineer. Build the ABTalks 60-Day Coding Challenge landing page as a polished, production-quality mobile-first web experience.
[Full initial prompt containing mobile target, intro animation, same-page auth modal with blank signup form, 6 track previews, and prompt.md documentation requirement]
```

### Prompt 02 — Visual Refinement + AI Session Documentation

```text
# ABTalks — Landing Page Visual Refinement + AI Session Documentation
You are refining the EXISTING ABTalks landing page. Do NOT rebuild from scratch.
[Full visual refinement prompt requesting prominent brand lockup, staggered hero animation, visible navigation, GitHub and LinkedIn proof visuals, animated background grid, and prompt.md structure]
```

### Prompt 03 — Remove Hero Technical Status Line

```text
# ABTalks — Remove Hero Technical Status Line
Removed the technical status line ($ initialize_abtalks | STATUS: READY | TRACK: WEB DEV) above the main hero headline to streamline the visual transition from navigation directly to the primary 60 DAYS. ONE COMMIT. EVERY DAY. statement.
```

---

## Prompt — Remove Hero Technical Status Line

### Request
Removed the unnecessary technical metadata line:
`$ initialize_abtalks / STATUS: READY / TRACK: WEB DEV`

### Reason
The technical status line added visual clutter above the hero headline and separated the brand lockup from the primary value proposition. Removing it allows the animated hero headline to dominate the viewport immediately below the navbar.

### Changes Made
- Removed the technical status line tag from the hero component.
- Adjusted layout spacing for a clean, direct visual transition from navbar to headline.
- Preserved existing brand identity, typography, staggered slide animations, CTA hierarchy, proof badges, and authentication flow.

### Files Changed
- `src/components/Hero.tsx`
- `prompt.md`
