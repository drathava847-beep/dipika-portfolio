export type Visibility = boolean;

export interface ProfileData {
  name: string;
  headline: string;
  tagline: string;
  heroIntro: string;
  location: string;
  college: string;
  degree: string;
  field: string;
  specialization: string;
  academicStage: string;
  photoUrl: string | null;
  photoAlt: string;
  links: {
    github: string | null;
    linkedin: string | null;
    email: string | null;
    x?: string | null;
    kaggle?: string | null;
  };
  resume: {
    available: boolean;
    url: string | null;
    withPhotoUrl?: string | null;
    lastUpdated: string | null;
  };
  about: {
    visible: Visibility;
    story: string[];
    hometown: string | null;
    schoolingNote: string | null;
    values: string[];
    beyondAcademics: string[];
  };
}

export interface EducationEntry {
  id: string;
  visible: Visibility;
  institution: string;
  location: string;
  degree: string;
  field: string;
  specialization?: string;
  status: 'Currently pursuing' | 'Completed';
  duration: string | null;
  coursework: string[];
  highlights: string[];
}

export type SkillLevel =
  | 'Theoretical knowledge'
  | 'Currently learning'
  | 'Practical experience'
  | 'Demonstrated proficiency';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  context?: string;
}

export interface SkillCategory {
  id: string;
  visible: Visibility;
  title: string;
  description: string;
  items: SkillItem[];
}

export type ProjectStatus =
  | 'Concept'
  | 'Research phase'
  | 'Prototype'
  | 'In development'
  | 'Completed'
  | 'Actively maintained';

export interface ProjectItem {
  slug: string;
  visible: Visibility;
  featured: boolean;
  name: string;
  category:
    | 'AI Application'
    | 'Software Engineering'
    | 'Research Experiment'
    | 'Open Source'
    | 'Entrepreneurial Product';
  status: ProjectStatus;
  shortDescription: string;
  problemStatement: string;
  motivation: string;
  solution: string;
  techStack: string[];
  architecture: string;
  individualContribution: string;
  researchInvolved?: string;
  challenges?: string;
  experimentsAndFindings?: string;
  futureDevelopment?: string;
  githubUrl: string | null;
  liveUrl: string | null;
  docsUrl: string | null;
  thumbnailUrl: string | null;
}

export interface OpenSourceOrg {
  id: string;
  visible: Visibility;
  name: string;
  description: string;
  involvement: string;
  technologies: string[];
  status: 'Exploring' | 'Active contributor' | 'Past contributor';
  officialUrl: string;
  repoUrl?: string;
  contributionsUrl?: string;
}

export type PRStatus = 'Merged' | 'Open' | 'Draft' | 'Closed' | 'Work in progress';

export interface PullRequestItem {
  id: string;
  visible: Visibility;
  title: string;
  organization: string;
  repository: string;
  prNumber: string;
  description: string;
  problemAddressed: string;
  solutionImplemented: string;
  technologies: string[];
  submissionDate: string | null;
  mergeDate: string | null;
  prUrl: string | null;
  status: PRStatus;
}

export interface AchievementItem {
  id: string;
  visible: Visibility;
  title: string;
  category: string;
  date: string | null;
  description: string;
  issuer: string | null;
  verificationUrl: string | null;
}

export interface ResearchPaperNote {
  id: string;
  visible: Visibility;
  title: string;
  authors: string;
  year: string;
  paperUrl: string | null;
  mainProblem: string;
  keyFindings: string;
  myUnderstanding: string;
  relatedExperiments?: string;
}

export interface JourneyEntry {
  id: string;
  visible: Visibility;
  date: string;
  topic: string;
  conceptsStudied: string[];
  practicalImplementation: string;
  challengesAndLessons: string;
  nextObjective: string;
}
