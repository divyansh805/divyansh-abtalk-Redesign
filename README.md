# ABTalks — 60-Day Coding Challenge for Student Builders

ABTalks runs a 60-day coding challenge for Indian college students to build consistency, ship real software daily, and create a public, recruiter-ready record of work on GitHub and LinkedIn.

## Run Locally

Follow these commands to start the application locally:

```bash
# 1. Install dependencies (if needed)
npm install

# 2. Start dev server on port 3000
npm run dev
```

The application will run on `http://localhost:3000`.

## Route Map

```text
/
/dashboard
/day/12
```

## Current Scope

This iteration implements the **Landing Page (`/`)** and **Integrated Authentication Experience**:
- **Developer Terminal Intro**: Short 2.5s terminal initialization screen (`$ initialize_abtalks`) with skip option and reduced motion support.
- **Hero & Interactive Tracker Visual**: Demonstrates live streak tracking, track selection, commit verification, and momentum score.
- **Why 60 Days & How It Works**: Explains the 3-step proof system (Pick Track, Build Daily, Prove via GitHub Commit + LinkedIn Post).
- **Integrated Login & Signup**: Modal panel on `/` with strictly blank signup fields, inline validation (email format, 8+ char password, track choice), and `localStorage` persistence.
- **Simulated Dashboard Transition**: Smoothly redirects to `/dashboard` placeholder view upon successful login/signup.

## Mock Authentication

Authentication is client-side using `localStorage` (`abtalks_user`). No external database or production backend API is required for this landing page iteration.

## Tech Stack

- **Framework**: React 19 + Vite 6
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: CSS Keyframe & Motion utilities
