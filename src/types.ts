export type TrackId = 
  | 'web-dev' 
  | 'app-dev' 
  | 'ai-ml' 
  | 'data-science' 
  | 'backend' 
  | 'open-source';

export interface CodingTrack {
  id: TrackId;
  name: string;
  description: string;
  techStack: string[];
  dayOneProject: string;
  daySixtyProject: string;
  popularFor: string;
  iconName: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  college: string;
  yearOfStudy: string;
  track: TrackId;
  streak: number;
  momentumScore: number;
  joinedAt: string;
  githubHandle?: string;
  linkedinUrl?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
}

export interface ProofStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  codeSnippet: string;
  actionTag: string;
}
