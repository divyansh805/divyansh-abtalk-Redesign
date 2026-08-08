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
}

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
      description: 'Push your Day 1 project setup',
      iconName: 'GitCommit',
      unlocked: false
    },
    {
      id: 'streak-7',
      title: '7-Day Flame',
      description: 'Maintain 7 consecutive daily submissions',
      iconName: 'Flame',
      unlocked: false
    },
    {
      id: 'build-10',
      title: 'Double Digits',
      description: 'Complete 10 daily challenge missions',
      iconName: 'CheckCircle2',
      unlocked: false
    },
    {
      id: 'proof-master',
      title: 'Proof Master',
      description: 'Submit dual proof for 10 straight days',
      iconName: 'ShieldCheck',
      unlocked: false
    },
    {
      id: 'streak-30',
      title: '30-Day Halfway',
      description: 'Reach the 30-day milestone',
      iconName: 'Sparkles',
      unlocked: false
    },
    {
      id: 'finisher-60',
      title: '60-Day Finisher',
      description: 'Complete the full 60-day challenge',
      iconName: 'Trophy',
      unlocked: false
    }
  ],
  daysGrid: Array.from({ length: 60 }, (_, idx) => ({
    dayNumber: idx + 1,
    status: idx === 0 ? 'current' : 'upcoming',
    dateLabel: `Day ${idx + 1}`
  }))
};

export const DEFAULT_DASHBOARD_DATA = FRESH_STUDENT_DASHBOARD_DATA;
