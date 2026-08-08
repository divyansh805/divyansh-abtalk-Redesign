import { TrackId } from '../types';

export interface DailyMission {
  day: number;
  title: string;
  category: string;
  description: string;
  estimatedMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  techStack: string[];
  keyDeliverables: string[];
  codeHint: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
  requirement: number;
  currentProgress: number;
  unit: string;
}

export interface TaskItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface ChallengeDayItem {
  dayNumber: number;
  title: string;
  status: 'completed' | 'available' | 'locked' | 'missed';
  track: string;
  estimatedTime: string;
  route?: string;
}

export interface DashboardData {
  student: {
    fullName: string;
    email: string;
    college: string;
    yearOfStudy: string;
    track: TrackId;
    avatarInitials: string;
    githubHandle: string;
    linkedinUrl: string;
    joinedDate: string;
  };
  challenge: {
    currentDay: number;
    totalDays: number;
    streakDays: number;
    completedDaysCount: number;
    completionPercentage: number;
    missedDayNumber?: number;
    isRecoveryActive: boolean;
  };
  todayMission: DailyMission;
  todayTasks: TaskItem[];
  proofHealth: {
    githubCount: number;
    githubTotalNeeded: number;
    githubStatus: 'VERIFIED' | 'PENDING' | 'ACTION_REQUIRED';
    linkedinCount: number;
    linkedinTotalNeeded: number;
    linkedinStatus: 'VERIFIED' | 'PENDING' | 'ACTION_REQUIRED';
    lastCommitHash: string;
    lastCommitTime: string;
    lastLinkedinUrl: string;
  };
  standing: {
    rank: number | null;
    totalBuilders: number;
    percentile: string;
    momentumScore: number;
    momentumFactors: string[];
  };
  achievements: AchievementItem[];
  daysGrid: Array<{
    dayNumber: number;
    status: 'completed' | 'current' | 'missed' | 'upcoming';
    dateLabel: string;
    githubUrl?: string;
    linkedinUrl?: string;
  }>;
  challengeList: ChallengeDayItem[];
}

// Generate full 60-day challenge task list
const GENERATED_CHALLENGES: ChallengeDayItem[] = Array.from({ length: 60 }, (_, idx) => {
  const dayNum = idx + 1;
  let title = `Daily Challenge Day ${dayNum}`;
  let route: string | undefined = undefined;

  if (dayNum === 1) {
    title = 'First Build — Public Setup';
  } else if (dayNum === 2) {
    title = 'Responsive Navigation Bar';
  } else if (dayNum === 3) {
    title = 'Build a Responsive Project Card';
    route = '/day/3';
  } else if (dayNum === 4) {
    title = 'Interactive Modal & Drawer';
  } else if (dayNum === 5) {
    title = 'Form Validation & Error States';
  } else if (dayNum === 6) {
    title = 'Dark / Light Theme Engine';
  } else if (dayNum === 7) {
    title = 'Data Fetching & Loading Skeletons';
  } else if (dayNum === 12) {
    title = 'Build a Developer Dashboard';
    route = '/day/12';
  } else if (dayNum === 30) {
    title = 'Full Stack API Integration';
  } else if (dayNum === 60) {
    title = 'Final Portfolio & System Release';
  }

  // Default state for Day 0 student: Day 1 is available, rest are locked
  const status: 'completed' | 'available' | 'locked' | 'missed' = 
    dayNum === 1 ? 'available' : 'locked';

  return {
    dayNumber: dayNum,
    title,
    status,
    track: 'Web Development',
    estimatedTime: dayNum <= 10 ? '30-45 MIN' : '60-90 MIN',
    route
  };
});

// Default state: Fresh Student (Day 0 / 0 Streak)
export const FRESH_STUDENT_DASHBOARD_DATA: DashboardData = {
  student: {
    fullName: 'Builder',
    email: 'builder@college.edu.in',
    college: 'Your College',
    yearOfStudy: 'Enrolled Student',
    track: 'web-dev',
    avatarInitials: 'B',
    githubHandle: 'builder-dev',
    linkedinUrl: '',
    joinedDate: 'Today'
  },
  challenge: {
    currentDay: 0,
    totalDays: 60,
    streakDays: 0,
    completedDaysCount: 0,
    completionPercentage: 0,
    isRecoveryActive: false
  },
  todayMission: {
    day: 1,
    title: 'First Build',
    category: 'Environment & Setup',
    description: 'Your first challenge is waiting. Create your first project, set up your public repository, and make your first public commit.',
    estimatedMinutes: 35,
    difficulty: 'Beginner',
    techStack: ['Git', 'GitHub', 'HTML/CSS/JS', 'VS Code'],
    keyDeliverables: [
      'Public GitHub repository created for your 60-day challenge',
      'README.md configured with your track goals and college name',
      'First verified commit pushed to main branch'
    ],
    codeHint: '$ git commit -m "feat: initialize day 1 project"'
  },
  todayTasks: [
    { id: 'open-challenge', label: "Open today's challenge", completed: false },
    { id: 'complete-build', label: "Complete the build", completed: false },
    { id: 'github', label: "Create GitHub commit", completed: false },
    { id: 'linkedin', label: "Publish LinkedIn post", completed: false },
    { id: 'submit', label: "Submit proof", completed: false }
  ],
  proofHealth: {
    githubCount: 0,
    githubTotalNeeded: 0,
    githubStatus: 'PENDING',
    linkedinCount: 0,
    linkedinTotalNeeded: 0,
    linkedinStatus: 'PENDING',
    lastCommitHash: 'None yet',
    lastCommitTime: 'Awaiting Day 1 submission',
    lastLinkedinUrl: ''
  },
  standing: {
    rank: null,
    totalBuilders: 1240,
    percentile: 'Not Ranked Yet',
    momentumScore: 0,
    momentumFactors: [
      'Start building to create momentum',
      'Submit Day 1 proof to enter the leaderboard'
    ]
  },
  achievements: [
    {
      id: 'first-commit',
      title: 'First Commit',
      description: 'Push your Day 1 project setup & commit to GitHub',
      iconName: 'GitCommit',
      unlocked: false,
      requirement: 1,
      currentProgress: 0,
      unit: 'commit'
    },
    {
      id: 'streak-7',
      title: '7-Day Flame',
      description: 'Maintain 7 consecutive daily submissions',
      iconName: 'Flame',
      unlocked: false,
      requirement: 7,
      currentProgress: 0,
      unit: 'days'
    },
    {
      id: 'build-10',
      title: '10 Builds Shipped',
      description: 'Complete 10 daily challenge projects',
      iconName: 'CheckCircle2',
      unlocked: false,
      requirement: 10,
      currentProgress: 0,
      unit: 'builds'
    },
    {
      id: 'proof-master',
      title: 'Proof Master',
      description: 'Submit dual proof (GitHub + LinkedIn) for 10 days',
      iconName: 'ShieldCheck',
      unlocked: false,
      requirement: 10,
      currentProgress: 0,
      unit: 'proofs'
    },
    {
      id: 'streak-30',
      title: '30-Day Halfway',
      description: 'Reach the 30-day milestone of the challenge',
      iconName: 'Sparkles',
      unlocked: false,
      requirement: 30,
      currentProgress: 0,
      unit: 'days'
    },
    {
      id: 'finisher-60',
      title: '60-Day Finisher',
      description: 'Complete the entire 60-day coding challenge',
      iconName: 'Trophy',
      unlocked: false,
      requirement: 60,
      currentProgress: 0,
      unit: 'days'
    }
  ],
  daysGrid: Array.from({ length: 60 }, (_, idx) => ({
    dayNumber: idx + 1,
    status: idx === 0 ? 'current' : 'upcoming',
    dateLabel: `Day ${idx + 1}`
  })),
  challengeList: GENERATED_CHALLENGES
};

export const DEFAULT_DASHBOARD_DATA = FRESH_STUDENT_DASHBOARD_DATA;
