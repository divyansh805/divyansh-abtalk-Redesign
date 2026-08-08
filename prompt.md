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

---

# ABTalks — AI Build Session

## Scene 2 — Student Dashboard (/dashboard)

### Objective
Build `/dashboard` as the authenticated student's daily command center on ABTalks.

### Requirements Implemented
- **Current Streak Card**: Prominent flame counter (`12 DAYS`), 7-day flame activity row (`✓ ✓ ✓ ✓ ✓ ✓ ✓`), and active status indicator. Supports 0-day flame state for new signups.
- **Today's Mission Card**: `MISSION_12` briefing for the student's enrolled track (Web Development), target deliverables checklist, build time (~45 min), difficulty badge (Intermediate), and direct `[ OPEN TODAY'S TASK → ]` CTA.
- **Dual Proof Portal**: Dedicated submission panel for GitHub Commit URL and LinkedIn Learning Log post with instant verification simulation.
- **Challenge Progress**: 12/60 days (20%) animated milestone progress bar with completed, remaining, and finish target metrics.
- **Daily Proof Health**: GitHub `12/12 VERIFIED ✓` and LinkedIn `11/12 1 PENDING ●` status cards.
- **Student Standing & Momentum**: National builder rank `#128` (Top 11% among 1,240 students) with momentum score `87%` and positive factors breakdown.
- **Achievements & Badges**: 6 achievement cards (`First Commit`, `7-Day Flame`, `Double Digits`, `Proof Master`, `30-Day Halfway`, `60-Day Finisher`).
- **Missed Day Recovery Mode**: Recovery banner allowing students facing college exams or power outages to complete a recovery task to preserve their streak momentum.
- **First-Day & Empty States**: Zero-streak adaptation for fresh signups and incomplete profile completion prompts.
- **Interactive State Simulator**: Live switcher allowing reviewers to test 3 student states:
  1. Day 12 Active (Devansh - 12D Streak)
  2. Day 1 New Student (0D Streak)
  3. Missed Day (Recovery Mode)

### Design Continuity
- Reused the exact dark-first developer platform aesthetic (`#07090D` canvas, `#0D1117` and `#121821` cards, `#65F58A` green accent, `#38BDF8` cyan accent, `#FFCC66` amber accent).
- Monospace technical labels (JetBrains Mono) paired with clean display headings (Plus Jakarta Sans).
- Background animated developer grid (`bg-grid-pattern`).

### Mobile Strategy
- 390px mobile-first layout with zero horizontal overflow.
- Fixed bottom mobile navigation bar (`HOME`, `TODAY`, `PROGRESS`, `YOU`) with active state highlights and smooth view switching.

### Mock Data Architecture
- Structured clean TypeScript data model in `src/data/mockDashboard.ts` decoupling data from UI components for easy future backend integration.

### Routing & Authentication Continuity
- Route hierarchy: `/` (Landing Page & Auth Modal) -> `/dashboard` (Student Command Center).
- Seamless login and signup persistence using `localStorage` (`abtalks_user`).

### Prompt History

### Prompt 04 — Scene 2 Dashboard

```text
# ABTalks — Scene 2: Student Dashboard (/dashboard)
Build /dashboard as the authenticated student's home screen after logging in or signing up. Reuses existing visual identity, dark background, green/cyan accents, and mobile-first 390px ergonomics. Displays current streak, today's mission, challenge progress, proof health, student standing, achievements, momentum score, and missed-day recovery mode.
```

### Files Changed
- `src/data/mockDashboard.ts`
- `src/components/StudentDashboard.tsx`
- `src/App.tsx`
- `prompt.md`

---

## Scene 2 Refinement — Fresh Student Dashboard

### Problem

The dashboard incorrectly displayed Day 12, a 12-day streak, fake ranking data, and a Demo Stat Simulator.

### Correction

The dashboard now represents a brand-new student starting at Day 0.

### Initial State

- Current day: 0
- Streak: 0
- Completed days: 0
- Completion: 0%
- GitHub proof: 0 / 0
- LinkedIn proof: 0 / 0
- Momentum: 0%
- Standing: Not ranked yet
- Achievements: None

### Today's Mission

The first mission is Day 1 ("First Build").

### Removed

- Demo Stat Simulator
- Fake streak
- Fake ranking
- Fake completion
- Fake achievements
- Fake proof statistics

### Mobile Requirements

The dashboard is optimized for 390px mobile screens with clean single-column cards, zero horizontal scrolling, and a clear information hierarchy: Header -> Welcome / Day 0 -> Current Streak (0 Days) -> Today's Mission (Day 1) -> Challenge Progress (0%) -> Daily Proof -> Standing (Not Ranked Yet) -> Achievements -> Momentum (0%).

### Prompt — Fresh Student State + Remove Demo Simulator

```text
# ABTalks — Dashboard Correction: Fresh Student State + Remove Demo Simulator

Make a focused correction to the existing `/dashboard` implementation. The dashboard must represent a BRAND-NEW STUDENT who has just created an account and logged in.

1. Fresh Student State:
   - Current Day: DAY 0 / 60
   - Current Streak: 0 DAYS ("Your first build starts today.")
   - Completed Days: 0 / 60 (0%)
   - GitHub Proof: 0 / 0
   - LinkedIn Proof: 0 / 0
   - Overall Completion: 0%
   - Standing: NOT RANKED YET ("Complete your first build to enter the challenge leaderboard.")
   - Momentum: 0% ("Start building to create momentum.")
   - Today's Mission: DAY 1 - "First Build" ("Your first challenge is waiting. Build your first project and make your first public commit.") with primary button [ START DAY 1 → ].

2. Remove Demo Stat Simulator:
   - Remove the Demo Stat Simulator heading, buttons, controls, fake stat manipulation, and associated state completely from `/dashboard`.

3. Mobile-First (390px):
   - Optimized for 390px mobile viewports with zero horizontal scrolling and easy touch targets.
```

---

## Scene 3 — Challenge Day 3 (/day/3)

### Route

`/day/3`

### Objective

Build the complete Challenge Day experience where students can:
- Read the day's task
- Understand what needs to be built
- Review requirements
- Submit GitHub repository proof
- Submit GitHub commit proof
- Submit LinkedIn post proof
- Verify proof
- Submit the completed challenge
- See success state

### Day 3 Challenge

Document:
Build a Responsive Project Card

### UX Features

Document:
- Proof readiness (`0/2`, `1/2`, `2/2 PROOFS READY`)
- LinkedIn post helper & template generator (`NEED A POST?` template with copy feedback)
- "What Counts as Proof?" accordion helper
- Submission checklist
- Client-side URL validation for GitHub repo, commit, and LinkedIn
- Persistent completion state (`localStorage`)
- Disabled/Enabled submit states
- Success state celebration animation & streak ignition
- Route map preservation (`/`, `/dashboard`, `/day/3`, `/day/12`)

### Animation

Document:
- Page entry
- Card reveal & hover transitions
- Proof readiness updates
- Verification button spinner and success state
- Submission celebration banner & glowing checkmark

### Mobile Strategy

Document the 390px-first design:
- Full-width touch targets (minimum 44px)
- Zero horizontal scrolling
- Compact header & breadcrumbs
- Mobile sticky submit action drawer
- Vertical build workflow loop (01 BUILD → 02 COMMIT → 03 POST → 04 SUBMIT)

### Prompt History

### Prompt — Scene 3 Challenge Day 3

```text
# ABTalks — Scene 3: Challenge Day 3 (/day/3)

Build the THIRD CORE EXPERIENCE: /day/3 for Day 3 of the ABTalks 60-Day Coding Challenge ("Build a Responsive Project Card").

Reuses the exact ABTalks visual language (dark obsidian #07090D canvas, green #65F58A accent, cyan #38BDF8 accent, JetBrains Mono labels, Plus Jakarta Sans typography).

Key Features:
1. Header & Context: Compact brand header with DAY 03 / 60 badge, breadcrumb navigation, and [← DASHBOARD] action.
2. Day Status & Hero Task: "DAY 03 OF 60 ● IN PROGRESS" badge, bold display title "Build a Responsive Project Card", description, and track metadata pills.
3. What You'll Build: Live interactive preview of a responsive project card component with tech stack tags (React, TypeScript, CSS) and live action buttons.
4. Build Requirements & Success Criteria: Detailed checklist with 7 specifications and 6 definition-of-done criteria.
5. Dual Proof Portal:
   - 01 // GITHUB PROOF (repo + commit URLs)
   - 02 // LINKEDIN PROOF (post URL)
   - LINKEDIN POST HELPER with template generator and copy-to-clipboard functionality.
   - WHAT COUNTS AS PROOF accordion helper.
   - PROOF READINESS badge (0/2, 1/2, 2/2 PROOFS READY).
6. Submission Flow:
   - Disabled submit button with helper text when proof is incomplete.
   - Enabled glowing green button [ SUBMIT DAY 03 → ] when both proofs are verified.
   - Celebratory success state with streak ignition ("1 DAY IGNITED") and localStorage state persistence.
7. Mobile First (390px): Full-width cards, touch targets ≥44px, sticky bottom action bar on mobile viewports.
```

---

## Scene 2 Enhancement — Progress, Tasks & Achievements

### Context & Objective

Enhance the student dashboard (`/dashboard`) with rich, interactive **Progress**, **Tasks**, and **Achievements** sections without breaking the fresh student baseline (Day 0 / 0% Completion / 0 Streak) or introducing fake stats simulators.

### Key Interactive Features Implemented

1. **Progress Panel**:
   - **Visual Completion Bar**: Animated progress bar moving smoothly from 0% to the student's active completion percentage in ABTalks green (`#65F58A`).
   - **Key Metrics Grid**: Current Streak (`0 DAYS`), Days Completed (`0 / 60`), GitHub Proofs (`0`), LinkedIn Posts (`0`).
   - **Today's Tasks Checklist**: Interactive 5-step daily checklist (`Open today's challenge`, `Complete the build`, `Create GitHub commit`, `Publish LinkedIn post`, `Submit proof`).
   - **Previously Accomplished Challenges**: Empty state message ("NO COMPLETED DAYS YET") for new signups; displays verified past challenges upon completion.
   - **Interactive 60-Day Contribution Graph**: Grid of 60 days with status coloring; clicking Day 3 navigates to `/day/3` and Day 12 navigates to `/day/12`.

2. **Achievements & Milestone Badges Panel**:
   - **Badge Cards Grid**: 6 milestone badges (`First Commit`, `7-Day Flame`, `10 Builds Shipped`, `Proof Master`, `30-Day Halfway`, `60-Day Finisher`).
   - **Badge Progress Indicators**: Shows exact requirements (e.g., `0 / 7 DAYS`) and status (`LOCKED` or `EARNED ✓`).
   - **Interactive Badge Detail Modal**: Tapping any badge opens a centered modal with badge icon, requirement breakdown, current progress, status tag, and close button.

3. **Tasks Panel (60-Day Challenge Timeline)**:
   - **Timeline View**: Vertical timeline connecting all 60 days of the challenge.
   - **Filter Controls**: Toggle between `ALL (60)`, `COMPLETED`, and `UPCOMING`.
   - **Status Indicators**: `AVAILABLE` (Day 01), `COMPLETED`, `LOCKED`, and `MISSED`.
   - **Action Triggers**:
     - Day 01: `[ START CHALLENGE → ]`
     - Day 03: `[ VIEW SPEC SPECIFICATION → ]` (navigates to `/day/3`)
     - Day 12: `[ VIEW SPEC SPECIFICATION → ]` (navigates to `/day/12`)
     - Missed Day: `[ RECOVER DAY → ]` button opening the Missed Challenge Recovery Portal dialog.

4. **Day 12 Challenge Route (`/day/12`)**:
   - Full implementation of Day 12 ("Build a Developer Dashboard") with complete requirements, proof submission form, LinkedIn post helper, and localStorage persistence.

### Responsive & Visual Constraints

- **Mobile First (390px)**: All components, cards, timeline items, and bottom sheets fit within 390px screens without horizontal overflow. Touch targets are at least 44px.
- **Fixed Mobile Navigation Bar**: Fixed bottom bar on 390px mobile screens with active tab highlighting (`HOME`, `TASKS`, `PROGRESS`, `BADGES`, `YOU`).
- **Color Consistency**: Strictly preserved ABTalks dark obsidian `#07090D` canvas, `#0D1117` and `#121821` cards, `#65F58A` green accent, and `#38BDF8` cyan accent.

### Prompt History

```text
# ABTalks — Dashboard Enhancement: Progress, Achievements & Tasks

Implement interactive "Progress", "Achievements", and "Tasks" sections into the existing StudentDashboard.

1. Progress Panel:
   - Detailed progress stats (Day 0/60, 0% completion, streak, today's checklist).
   - Previously accomplished section ("NO COMPLETED DAYS YET" for fresh signups).
   - Interactive 60-day contribution graph connecting to /day/3 and /day/12.

2. Achievements Panel:
   - 6 milestone badge cards with requirements and progress counters.
   - Interactive badge detail modal with scale/glow animation.

3. Tasks Panel:
   - Full 60-day challenge timeline with ALL / COMPLETED / UPCOMING filters.
   - Status indicators (AVAILABLE, COMPLETED, LOCKED, MISSED).
   - Recovery portal modal for missed days.

4. Challenge Day 12 (/day/12):
   - Full implementation for "Build a Developer Dashboard".

5. Mobile First (390px):
   - Fixed bottom mobile navigation bar, touch targets ≥44px, zero horizontal overflow.
```

---

## Final Hackathon Integration — Route Map & Mobile QA

### Objective

Ensure the final ABTalks project satisfies the hackathon evaluator's required routes and mobile screenshot requirements.

### Required Routes

/
/dashboard
/day/12

### Day 12

Uses the reusable Challenge Day component architecture with Day 12 mock data ("Build a Developer Dashboard"). Features full proof submission interface (GitHub Repo URL, GitHub Commit URL, LinkedIn Post URL), requirement specifications, success criteria, post template generator, and localStorage completion persistence.

### Mobile Testing

All three routes (`/`, `/dashboard`, `/day/12`) were verified at 390px mobile viewport. Confirmed touch targets ≥44px, zero horizontal scrolling/overflow, responsive card layouts, mobile navigation, and accessible forms.

### Direct URL Testing

All three routes support direct URL entry and browser refresh via HTML5 popstate routing and window pathname initialization.

### Route Map

`ROUTE_MAP.md` was created at the project root containing the three required routes in exact order (`/`, `/dashboard`, `/day/12`).

### Implementation Files Modified/Verified

- `/src/App.tsx`: Verified direct route mapping for `/`, `/dashboard`, and `/day/12` (as well as `/day/3`).
- `/src/components/ChallengeDay12.tsx`: Full Challenge Day 12 UI implementation.
- `/src/data/mockDay12.ts`: Mock data for Day 12 challenge and LinkedIn post template.
- `/src/components/StudentDashboard.tsx`: Dashboard with Progress, Tasks, Achievements, and Day 12 links.
- `/src/components/Hero.tsx`, `/src/components/Navbar.tsx`: Landing page entry points.
- `/ROUTE_MAP.md`: Evaluator route map file.
- `/prompt.md`: Documentation and prompt history record.

### Verification

- `/` verified at 390px and desktop
- `/dashboard` verified at 390px and desktop
- `/day/12` verified at 390px and desktop
- Direct browser refresh verified across all routes
- Zero horizontal overflow confirmed
- Day 0 default new student state preserved (0 streak, 0/60 completed)

---

# Prompt — Final Hackathon Integration

# ABTalks — FINAL HACKATHON IMPLEMENTATION, ROUTE MAP & QA

This is the FINAL integration step for the existing ABTalks hackathon project.

The product has already been designed and implemented.

DO NOT rebuild the application.

DO NOT redesign the existing UI.

DO NOT replace the existing visual system.

DO NOT remove existing functionality.

Your job is to make the EXISTING PROJECT fully compliant with the hackathon requirements and ensure the evaluator can successfully open and screenshot the required routes.

============================================================
# 🚨 MOST IMPORTANT REQUIREMENT
============================================================

YOU MUST IMPLEMENT THE CHANGES DIRECTLY INTO THE ACTUAL PROJECT.

DO NOT ONLY GIVE ME CODE.

DO NOT ONLY SHOW ME CODE BLOCKS.

DO NOT ONLY EXPLAIN WHAT I SHOULD CHANGE.

DO NOT GIVE ME INSTRUCTIONS TO IMPLEMENT IT MYSELF.

YOU MUST:

1. Inspect the existing project.
2. Inspect the existing source files.
3. Inspect the current routing.
4. Modify the actual files.
5. Implement the required changes.
6. Create/update the required markdown files.
7. Run the application.
8. Test the actual routes.
9. Test them at 390px width.
10. Fix any errors.
11. Verify the final Preview.
12. Only then report completion.

THE TASK IS NOT COMPLETE UNTIL THE ACTUAL APPLICATION HAS BEEN MODIFIED AND VERIFIED.

============================================================
# 1. HACKATHON EVALUATOR REQUIREMENT
============================================================

The evaluator will automatically open these EXACT routes:

/
 /dashboard
 /day/12

The evaluator will capture screenshots at:

390px mobile viewport.

Therefore these three routes are the FINAL REQUIRED ROUTES.

They MUST work through direct URL navigation.

They MUST work after refresh.

They MUST render complete, polished screens.

============================================================
# 2. REQUIRED ROUTE MAP
============================================================

The final Route Map is:

/
 /dashboard
 /day/12

These routes must appear in this exact order.

Do not rename them.

Do not replace them.

Do not add another route between them.

============================================================
# 3. LANDING PAGE
============================================================

Verify:

/

Preserve the existing ABTalks landing page.

Do NOT redesign it.

It should retain the existing:

- ABTalks branding
- Large ABTalks logo
- 60-day coding challenge messaging
- "One commit every day" messaging
- GitHub proof
- LinkedIn proof
- Login experience
- Signup experience
- Coding-platform aesthetic
- Navigation
- Animations
- Existing color theory
- Existing responsive behavior

Make only technical fixes if required.

============================================================
# 4. DASHBOARD
============================================================

Verify:

/dashboard

Preserve the existing dashboard.

It should continue displaying the already implemented:

- Current streak
- Today's task
- Challenge progress
- Overall completion
- Student standing
- Achievements
- Progress interaction
- Progress bar
- Today's accomplished tasks
- Previously accomplished tasks
- Task list
- Achievement badges
- Day 0 state
- Empty profile state
- Missed-day state

Do NOT redesign the dashboard.

============================================================
# 5. IMPORTANT STUDENT STATE
============================================================

The default mock student is a NEW student.

Therefore the initial state must remain:

CURRENT DAY:
0

STREAK:
0 DAYS

COMPLETED:
0 / 60

COMPLETION:
0%

ACHIEVEMENTS:
0 earned

Do NOT show:

12 day streak

20% completion

fake completed days

fake rankings

fake achievements

fake activity

Do NOT reintroduce:

Demo Stat Simulator

============================================================
# 6. CRITICAL ROUTE — /day/12
============================================================

The evaluator will specifically open:

/day/12

Therefore this route MUST be fully implemented.

It must NOT be:

- Blank
- Broken
- Placeholder
- Coming Soon
- Generic error
- Missing route
- Redirect to `/day/3`
- Empty state

It must render the COMPLETE Challenge Day experience already created in the project.

============================================================
# 7. REUSE EXISTING CHALLENGE DAY COMPONENT
============================================================

If the existing Challenge Day UI currently exists at:

/day/3

DO NOT duplicate the entire component.

Reuse the existing Challenge Day architecture.

Create/use a reusable Challenge Day component.

Example conceptual architecture:

ChallengeDayPage
+
challenge data

Then:

/day/3
→ Day 3 data

/day/12
→ Day 12 data

Preserve the existing design.

Only the challenge content should change.

============================================================
# 8. DAY 12 CONTENT
============================================================

Create realistic mock data for Day 12.

Use:

DAY 12 / 60

BUILD A DEVELOPER DASHBOARD

Track:

WEB DEVELOPMENT

Difficulty:

INTERMEDIATE

Estimated time:

60–90 MIN

Description:

Build a responsive developer dashboard that presents useful project information, activity, and progress in a clear technical interface.

============================================================
# 9. DAY 12 TASK REQUIREMENTS
============================================================

The Day 12 page must allow the student to understand:

WHAT NEEDS TO BE BUILT

Include:

- Developer/project overview
- Project statistics
- Recent activity
- Technology information
- GitHub/project information
- Clear visual hierarchy
- Responsive mobile layout

============================================================
# 10. DAY 12 SUCCESS CRITERIA
============================================================

Show a clear completion checklist:

DONE WHEN

✓ Dashboard works on mobile

✓ Information hierarchy is clear

✓ Project statistics are visible

✓ Recent activity is visible

✓ Responsive layout works

✓ GitHub/project information is included

✓ Work has been committed

✓ LinkedIn learning post has been published

============================================================
# 11. PROOF OF WORK
============================================================

The complete proof-of-work interface MUST appear on:

/day/12

The student must be able to submit:

GITHUB PROOF

- GitHub repository URL
- GitHub commit URL
- Verification

LINKEDIN PROOF

- LinkedIn post URL
- Verification

FINAL SUBMISSION

- Submission status
- Submit Day 12 button

============================================================
# 12. EMPTY SUBMISSION FIELDS
============================================================

For the default/mock student:

GitHub repository:
EMPTY

GitHub commit:
EMPTY

LinkedIn post:
EMPTY

Do NOT hardcode fake URLs.

Use placeholders only.

Example:

https://github.com/username/project

The actual input value must remain empty.

============================================================
# 13. SUBMISSION STATES
============================================================

The Challenge Day interface should support:

GitHub:
Pending

LinkedIn:
Pending

Final Submission:
Not submitted

After interaction, mock states can become:

GitHub:
Verified

LinkedIn:
Verified

Final Submission:
Submitted

This can use local/mock state.

No production database is required.

============================================================
# 14. MOBILE-FIRST REQUIREMENT
============================================================

The PRIMARY evaluation viewport is:

390px width.

Everything must be designed and tested for 390px.

At 390px there must be:

NO horizontal scrolling.

NO clipped content.

NO overflowing cards.

NO overlapping elements.

NO broken navigation.

NO tiny text.

NO inaccessible controls.

NO buttons extending outside the viewport.

NO inputs extending outside the viewport.

NO modal overflow.

NO layout breakage.

============================================================
# 15. LANDING PAGE — 390PX QA
============================================================

At 390px verify:

- ABTalks logo visible
- Large branding visible
- 60-day challenge message visible
- One commit every day message visible
- GitHub proof visible
- LinkedIn proof visible
- Navigation usable
- Login usable
- Signup usable
- Main CTA usable
- Animations do not break layout
- No horizontal overflow

============================================================
# 16. DASHBOARD — 390PX QA
============================================================

At 390px verify:

- Header works
- Current streak visible
- Day 0 state correct
- Today's task visible
- Progress visible
- Progress panel opens
- Progress bar visible
- Today's checklist visible
- Previous task section works
- Achievements opens
- Badge cards fit screen
- Tasks opens
- Task list fits screen
- Navigation works
- No horizontal overflow

============================================================
# 17. DAY 12 — 390PX QA
============================================================

At 390px verify:

- DAY 12 / 60 visible
- Challenge title readable
- Track visible
- Difficulty visible
- Estimated time visible
- Description readable
- Requirements readable
- Success criteria readable
- GitHub repository input visible
- GitHub commit input visible
- LinkedIn post input visible
- Verification controls visible
- Submission status visible
- Submit button visible
- No horizontal overflow
- No clipped content

============================================================
# 18. DIRECT URL TEST
============================================================

Do NOT test only by clicking links.

Directly open:

/

Then refresh.

Directly open:

/dashboard

Then refresh.

Directly open:

/day/12

Then refresh.

ALL THREE MUST WORK.

This is important because the evaluator may directly navigate to `/day/12`.

============================================================
# 19. ROUTING
============================================================

Inspect the routing system already used by the project.

Do NOT introduce a second routing system.

Use the existing routing architecture.

Ensure:

/
→ Landing Page

/dashboard
→ Student Dashboard

/day/12
→ Complete Challenge Day using Day 12 data

If `/day/3` already exists:

/day/3
→ Existing Challenge Day using Day 3 data

PRESERVE `/day/3`.

Do NOT break it.

============================================================
# 20. ROUTE DATA
============================================================

The Challenge Day implementation must be data-driven.

Do NOT create a completely separate hardcoded Day 12 page.

Use the existing challenge data structure wherever possible.

The architecture should support:

Day 1

Day 2

Day 3

...

Day 12

...

Day 60

This allows the same Challenge Day component to be reused.

============================================================
# 21. PRESERVE EXISTING DESIGN SYSTEM
============================================================

Do NOT change the existing ABTalks color theory.

Continue using the existing:

- Dark background
- Green accent
- Cyan accent
- Technical borders
- Monospace labels
- Existing typography
- Existing card system
- Existing animations
- Existing hover effects

The three required routes must feel like one cohesive product.

============================================================
# 22. DO NOT REINTRODUCE REMOVED UI
============================================================

Make sure the final application does NOT contain:

Demo Stat Simulator

Fake stat controls

Manual streak controls

Testing controls

Developer simulator

Fake 12-day streak

Fake completion statistics

============================================================
# 23. ERROR HANDLING
============================================================

If a route has a technical problem:

DO NOT leave a blank screen.

Investigate the actual error.

Check:

- Imports
- Exports
- Route definitions
- Components
- Data
- Hooks
- CSS
- Assets
- Undefined variables
- Runtime exceptions

Fix the root cause.

Do NOT simply hide the error.

============================================================
# 24. ROUTE_MAP.md — MUST BE CREATED
============================================================

Create this file in the actual project root:

ROUTE_MAP.md

The file MUST contain:

# ABTalks Route Map

/
 /dashboard
 /day/12

The three routes must appear one per line and in EXACTLY this order.

Do NOT put other routes between them.

Do NOT change the route formatting.

============================================================
# 25. prompt.md — MUST BE UPDATED
============================================================

The project MUST contain:

prompt.md

If it already exists:

DO NOT DELETE IT.

DO NOT OVERWRITE PREVIOUS PROMPTS.

Preserve all previous session history.

This includes previous prompts for:

- Landing page
- Login/signup
- Dashboard
- Progress
- Achievements
- Tasks
- Challenge Day
- Mobile design
- Previous fixes

APPEND a final section.

Use:

# Final Hackathon Integration — Route Map & Mobile QA

Then include:

## Objective

Ensure the final ABTalks project satisfies the hackathon evaluator's required routes and mobile screenshot requirements.

## Required Routes

/
 /dashboard
 /day/12

## Day 12

Document that `/day/12` uses the reusable Challenge Day component with Day 12 mock data.

## Mobile Testing

Document that all three routes were tested at:

390px width.

## Direct URL Testing

Document that all three routes were opened directly and refreshed.

## Route Map

Document that `ROUTE_MAP.md` was created.

## Implementation

Document the actual files changed.

DO NOT INVENT FILE NAMES.

Use the actual project files.

## Verification

Document:

- `/` verified
- `/dashboard` verified
- `/day/12` verified
- 390px verified
- No horizontal overflow
- Direct refresh verified

============================================================
# 26. COMPLETE PROMPT HISTORY
============================================================

At the END of `prompt.md`, append:

# Prompt — Final Hackathon Integration

Then include the COMPLETE prompt from this session.

Do NOT summarize it.

Do NOT shorten it.

Do NOT write:

"See previous prompt."

Actually append the complete prompt.

The purpose is to maintain a full Markdown record of the AI-assisted development session.

============================================================
# 27. PROMPT.MD FORMAT
============================================================

Keep `prompt.md` valid Markdown.

Use headings such as:

# ABTalks AI Development Prompts

## Scene 1 — Landing Page

## Scene 2 — Dashboard

## Scene 2 Enhancement — Progress, Tasks & Achievements

## Scene 3 — Challenge Day

## Debugging Sessions

## Final Hackathon Integration — Route Map & Mobile QA

## Prompt — Final Hackathon Integration

Keep the existing prompt history intact.

============================================================
# 28. IMPLEMENTATION REQUIREMENT — AGAIN
============================================================

THIS IS NON-NEGOTIABLE.

DO NOT JUST GIVE ME THE CODE.

YOU MUST IMPLEMENT THE CODE.

DO NOT RESPOND WITH:

"Here is the code you can add."

DO NOT RESPOND WITH:

"You need to create ROUTE_MAP.md."

DO NOT RESPOND WITH:

"Add this route to your router."

DO NOT RESPOND WITH:

"Here is how to fix it."

YOU MUST ACTUALLY:

- Modify the source files
- Modify routing
- Add Day 12 data
- Add/update ROUTE_MAP.md
- Update prompt.md
- Run the project
- Test the routes
- Fix errors

The final Preview must actually work.

============================================================
# 29. FINAL VERIFICATION
============================================================

Before finishing, test:

ROUTE 1:

/

Expected:

ABTalks Landing Page

ROUTE 2:

/dashboard

Expected:

Student Dashboard

ROUTE 3:

/day/12

Expected:

Complete Day 12 Challenge Experience

============================================================
# 30. FINAL 390PX CHECKLIST
============================================================

At exactly 390px:

[ ] / loads

[ ] / has no horizontal overflow

[ ] /dashboard loads

[ ] /dashboard has no horizontal overflow

[ ] /day/12 loads

[ ] /day/12 has no horizontal overflow

[ ] Landing page looks polished

[ ] Dashboard looks polished

[ ] Day 12 looks polished

[ ] All text is readable

[ ] All buttons fit the screen

[ ] All inputs fit the screen

[ ] Navigation works

[ ] Existing animations work

[ ] Existing visual design is preserved

============================================================
# 31. FINAL FILE CHECKLIST
============================================================

Before completion verify:

[ ] Existing application files preserved

[ ] `/` works

[ ] `/dashboard` works

[ ] `/day/12` works

[ ] Day 12 uses existing Challenge Day architecture

[ ] Day 12 proof-of-work interface exists

[ ] GitHub repository input exists

[ ] GitHub commit input exists

[ ] LinkedIn post input exists

[ ] Submission interface exists

[ ] `ROUTE_MAP.md` exists

[ ] `prompt.md` exists

[ ] Previous prompt history preserved

[ ] Final prompt appended to `prompt.md`

[ ] No Demo Stat Simulator

[ ] No fake 12-day streak

[ ] Day 0 new-user state preserved

[ ] 390px mobile QA completed

============================================================
# 32. CONTEXT-AWARE GEMINI COACH INTERVENTIONS
============================================================

Implemented context-aware Gemini AI Coach module in Student Dashboard (`/dashboard`).
- State derivation based on student progress & profile:
  1. FIRST_BUILD (Day 01 / Zero Streak)
  2. RECOVERY (Missed Day / Momentum Check)
  3. PROFILE_INCOMPLETE (Empty Profile Setup)
  4. ACTIVE (Normal Daily Coaching)
- Interactive Gemini Coach UI with context-aware quick actions, instant interactive responses, and custom query input.
- Embedded naturally inside the student dashboard without intrusive popups or overlays.
- Tested mobile responsiveness at 390px viewport.






