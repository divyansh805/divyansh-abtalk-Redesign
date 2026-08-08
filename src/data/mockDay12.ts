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
}

export const DAY_12_CHALLENGE_DATA: DayChallengeData = {
  dayNumber: 12,
  totalDays: 60,
  title: "Build a Developer Dashboard",
  track: "Web Development",
  difficulty: "Intermediate",
  estimatedTime: "60–90 MIN",
  description: "Create a responsive developer dashboard showing project statistics, recent activity, and useful developer information with clear visual hierarchy.",
  detailedBrief: "In Day 12 of the ABTalks 60-Day Challenge, you'll design and build a multi-section developer dashboard interface. It should feature at least three core sections (e.g. project metrics, commit timeline/recent activity, and developer information), clean typography, and a mobile-friendly 390px-first design.",
  requirements: [
    "Responsive layout optimized for 390px mobile screens and desktop",
    "Clear information hierarchy with high contrast contrast colors",
    "At least three distinct dashboard sections (Metrics, Activity, Dev Profile)",
    "Mobile-friendly navigation and touch targets (≥44px)",
    "GitHub project links and commit status indicators",
    "Consistent visual system matching the ABTalks design language"
  ],
  successCriteria: [
    "Dashboard renders smoothly across mobile and desktop screen sizes",
    "All three sections contain structured, readable developer data",
    "Public GitHub repository updated with Day 12 code commit",
    "LinkedIn public post shared documenting your progress"
  ],
  workflowSteps: [
    { num: "01", title: "BUILD", subtitle: "Build dashboard UI" },
    { num: "02", title: "COMMIT", subtitle: "Push to GitHub" },
    { num: "03", title: "POST", subtitle: "Post on LinkedIn" },
    { num: "04", title: "SUBMIT", subtitle: "Verify dual proof" }
  ]
};

export const DAY_12_LINKEDIN_TEMPLATE = `DAY 12 / 60

Today I built a full Developer Dashboard component as part of the ABTalks 60-Day Coding Challenge! 🚀

Key features built today:
→ Multi-section responsive layout
→ Real-time commit timeline & project metrics
→ Dark obsidian visual system with high contrast

Takeaways from Day 12:
[Add 1-2 lessons learned or challenges solved]

#ABTalks60 #BuildInPublic #DeveloperDashboard #ReactJS #TypeScript`;
