import { CodingTrack } from '../types';

export const TRACKS: CodingTrack[] = [
  {
    id: 'web-dev',
    name: 'Web Development',
    description: 'Master modern frontend & fullstack web development with React, Next.js, and TypeScript.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vite'],
    dayOneProject: 'Interactive Developer Portfolio Header',
    daySixtyProject: 'Full-Stack Collaborative Workspace App',
    popularFor: 'High job demand & fast visual output',
    iconName: 'Globe'
  },
  {
    id: 'backend',
    name: 'Backend & Systems',
    description: 'Build robust REST APIs, microservices, databases, and high-performance server architectures.',
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'Redis'],
    dayOneProject: 'RESTful URL Shortener API with Rate Limiting',
    daySixtyProject: 'Distributed Task Queue with WebSocket Updates',
    popularFor: 'Core computer science & backend roles',
    iconName: 'Server'
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    description: 'Harness LLMs, neural networks, PyTorch, and AI APIs to build intelligent software.',
    techStack: ['Python', 'PyTorch', 'Gemini API', 'LangChain', 'FastAPI'],
    dayOneProject: 'CLI AI Summarizer & Sentiment Analyzer',
    daySixtyProject: 'Multimodal AI Research Agent with RAG',
    popularFor: 'Cutting-edge innovation & AI engineer roles',
    iconName: 'Cpu'
  },
  {
    id: 'app-dev',
    name: 'App Development',
    description: 'Craft beautiful cross-platform native mobile apps for iOS and Android.',
    techStack: ['React Native', 'Flutter', 'Expo', 'Firebase', 'Supabase'],
    dayOneProject: 'Habit Tracker Mobile Screen with Local State',
    daySixtyProject: 'Real-time Peer Messaging & Fitness App',
    popularFor: 'Mobile-first product creators & app startups',
    iconName: 'Smartphone'
  },
  {
    id: 'data-science',
    name: 'Data Science & Analytics',
    description: 'Extract actionable insights, build predictive models, and create interactive data dashboards.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Streamlit'],
    dayOneProject: 'Exploratory Data Analysis of Tech Salary Trends',
    daySixtyProject: 'Automated Stock Sentiment & Prediction Pipeline',
    popularFor: 'Data analyst & ML research pathways',
    iconName: 'BarChart3'
  },
  {
    id: 'open-source',
    name: 'Open Source Engineering',
    description: 'Learn to contribute to major global repositories, debug production code, and submit PRs.',
    techStack: ['Git', 'GitHub Workflows', 'CI/CD', 'Jest', 'Rust/Go/TS'],
    dayOneProject: 'Fix First-Timers Issue & Submit Pull Request',
    daySixtyProject: 'Maintainer of a Starred Developer CLI Tool',
    popularFor: 'Global remote work & high-credibility profile',
    iconName: 'GitPullRequest'
  }
];
