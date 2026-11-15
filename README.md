# 🚀 ABTalks — 60-Day Coding Challenge

**Build Consistency. Ship Real Projects. Prove Your Progress.**

ABTalks is a 60-day coding challenge platform designed for Indian college students and aspiring developers who want to turn daily coding practice into measurable progress.

The platform encourages students to build software consistently, maintain coding streaks, publish their work on GitHub, and share their achievements on LinkedIn — creating a public, recruiter-ready record of their development journey.

Instead of just learning to code, ABTalks encourages students to **build, commit, share, and grow every single day.**

---

## ✨ Key Features

### 💻 Developer Terminal Intro
- Interactive terminal-style initialization screen.
- Short 2.5-second startup experience.
- Skip option for faster navigation.
- Supports reduced-motion accessibility preferences.

### 📊 Interactive Hero & Progress Tracker
- Live-style coding streak visualization.
- Coding track selection.
- GitHub commit verification demonstration.
- Momentum score visualization.
- Engaging dashboard-inspired interface.

### 🎯 Why 60 Days?
Explains how consistent daily development can help students:
- Build discipline and coding consistency.
- Develop practical software-building skills.
- Create meaningful GitHub contributions.
- Establish a professional LinkedIn presence.
- Build a portfolio that showcases actual work.

### 🔥 How It Works — The 3-Step Proof System

1. **Pick Your Track:** Choose your preferred coding or development track.
2. **Build Daily:** Work on real projects and maintain your daily coding streak.
3. **Prove Your Progress:** Showcase your work through GitHub commits and LinkedIn posts.

### 🔐 Integrated Login & Signup
- Login and signup through an integrated modal.
- Clean, initially blank signup fields.
- Inline form validation.
- Email format validation.
- Minimum 8-character password requirement.
- Mandatory coding track selection during signup.
- Client-side user persistence using localStorage.

### 🧭 Dashboard Navigation
- Successful authentication redirects users to `/dashboard`.
- Dashboard placeholder experience for the next development iteration.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend framework |
| Vite 6 | Development server and build tooling |
| TypeScript | Type-safe development |
| Tailwind CSS v4 | Styling and responsive UI |
| Lucide React | Icons |
| CSS Keyframes & Motion Utilities | Animations and transitions |
| localStorage | Client-side authentication persistence |

---

## 📁 Application Routes

| Route | Description |
|---|---|
| `/` | Landing page with integrated authentication |
| `/dashboard` | Dashboard placeholder |
| `/day/12` | Reserved daily challenge route |

---

## ⚙️ Getting Started

Follow these steps to run ABTalks locally.

### Prerequisites
- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd <PROJECT_FOLDER_NAME>
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Your Browser

Visit:

```text
http://localhost:3000
```

---

## 🔑 Authentication & Data Handling

This iteration uses mock client-side authentication.

- User information is stored in browser `localStorage` under the key `abtalks_user`.
- Login and signup interactions are handled on the client side.
- No external database or production authentication API is currently required.

**Note:** This authentication implementation is intended for prototyping and demonstration purposes. It is not suitable for production use without secure backend authentication and proper password handling.

---

## 🗺️ Development Scope

The current iteration focuses on establishing the core landing page and integrated authentication experience.

**Implemented:**
- Landing page UI.
- Terminal initialization animation.
- Interactive tracker demonstration.
- 60-day challenge explanation.
- Login and signup modal.
- Inline validation.
- Local authentication persistence.
- Dashboard transition placeholder.

**Planned Development:**
- Fully functional student dashboard.
- Daily coding challenge system.
- GitHub integration and commit verification.
- LinkedIn progress sharing.
- Streak and consistency tracking.
- Personal progress analytics.
- Day-wise challenge pages.

---

## 🌟 Our Vision

ABTalks aims to help students move beyond tutorials and passive learning.

The goal is simple: build something meaningful every day for 60 days and create visible proof of your growth.

**Don't just learn to code. Build something. Commit something. Prove something.**

---

### 🤝 Built for Student Builders

Made with ❤️ for developers who believe consistency creates opportunities.

**ABTalks — 60 Days. Real Code. Real Progress.**
