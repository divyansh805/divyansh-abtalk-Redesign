export interface DayChallengeData {
  dayNumber: number;
  totalDays: number;
  title: string;
  track: string;
  difficulty: string;
  estimatedTime: string;
  description: string;
  detailedBrief: string;
  requirements: string[];
  successCriteria: string[];
  workflowSteps: Array<{
    num: string;
    title: string;
    subtitle: string;
  }>;
  exampleProjectCard: {
    title: string;
    description: string;
    tags: string[];
    demoUrl: string;
    githubUrl: string;
  };
}

export const DAY_3_CHALLENGE_DATA: DayChallengeData = {
  dayNumber: 3,
  totalDays: 60,
  title: "Build a Responsive Project Card",
  track: "Web Development",
  difficulty: "Beginner",
  estimatedTime: "45–60 MIN",
  description: "Create a responsive project card for a developer portfolio that presents key project details with clear typography and visual hierarchy.",
  detailedBrief: "Your challenge today is to design and code a responsive project card component. It should showcase a project name, a concise description, tech stack tags (e.g. React, TypeScript, CSS), direct GitHub repository link, live demo link, and a prominent primary action button. Ensure it fits naturally on 390px mobile screens without overflowing.",
  requirements: [
    "Responsive layout on mobile (390px) and desktop",
    "Project title is clearly visible with display typography",
    "Short project description is easily readable",
    "Technology stack tags included (e.g., React, TypeScript, CSS)",
    "GitHub repository link included",
    "Live demo link included",
    "Clear primary call-to-action button"
  ],
  successCriteria: [
    "Your project works seamlessly on mobile screens",
    "The card maintains clear visual hierarchy and spacing",
    "Public GitHub repository is published with today's commit",
    "Live deployment URL or demo link is functional",
    "You have committed and pushed your work to GitHub",
    "You have posted your learning log publicly on LinkedIn"
  ],
  workflowSteps: [
    { num: "01", title: "BUILD", subtitle: "Code project card" },
    { num: "02", title: "COMMIT", subtitle: "Push to GitHub" },
    { num: "03", title: "POST", subtitle: "Share on LinkedIn" },
    { num: "04", title: "SUBMIT", subtitle: "Verify dual proof" }
  ],
  exampleProjectCard: {
    title: "ABTalks Portfolio Showcase",
    description: "A sleek, responsive project card component with clear typographic hierarchy, tech stack pills, and direct repository actions built for developer portfolios.",
    tags: ["React 18", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://abtalks.dev/demo",
    githubUrl: "https://github.com/builder/project-card"
  }
};

export const DAY_3_LINKEDIN_TEMPLATE = `DAY 03 / 60

Today I built a responsive project card as part of the ABTalks 60-Day Coding Challenge! 🚀

What I practiced today:
→ Responsive layout & fluid container design
→ Clean component structure in React & TypeScript
→ Visual hierarchy & typography scaling

What I learned:
[Add 1-2 key takeaways or challenges you overcame here]

Check out my GitHub commit & live demo below!
#ABTalks60 #BuildInPublic #100DaysOfCode #WebDevelopment`;

export const PROOF_GUIDANCE = [
  {
    title: "01 // GitHub Proof",
    description: "Submit a valid GitHub repository link AND the specific commit URL containing today's code changes. We inspect your repository to verify public activity."
  },
  {
    title: "02 // LinkedIn Proof",
    description: "Submit a direct URL to a public LinkedIn post where you share what you built today, what you learned, and your #ABTalks60 tag. Building in public creates accountability."
  }
];

// Lightweight URL validators
export function isValidGithubRepoUrl(url: string): boolean {
  if (!url) return false;
  const trimmed = url.trim().toLowerCase();
  return (trimmed.startsWith("https://github.com/") || trimmed.startsWith("github.com/")) && trimmed.length > 20;
}

export function isValidGithubCommitUrl(url: string): boolean {
  if (!url) return false;
  const trimmed = url.trim().toLowerCase();
  return (trimmed.includes("github.com/") && (trimmed.includes("/commit/") || trimmed.includes("/commits/"))) || (isValidGithubRepoUrl(url) && trimmed.length > 25);
}

export function isValidLinkedinUrl(url: string): boolean {
  if (!url) return false;
  const trimmed = url.trim().toLowerCase();
  return (trimmed.startsWith("https://www.linkedin.com/") || trimmed.startsWith("https://linkedin.com/") || trimmed.startsWith("linkedin.com/")) && trimmed.length > 20;
}
