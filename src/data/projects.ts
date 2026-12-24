import type { ProjectItem } from '../types/portfolio';

/**
 * Projects curated from verified public GitHub repositories.
 * Additional project details can be added here as they are developed.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: 'llm-pipeline-explorer',
    visible: true,
    featured: true,
    name: 'LLM-Pipeline-explorer',
    category: 'AI Application',
    status: 'In development',
    shortDescription:
      'An interactive web-based explorer for visualizing and understanding the stages of an LLM pipeline.',
    problemStatement:
      'Understanding how inputs move through tokenization, context handling, and model generation can be abstract when read only in text.',
    motivation:
      'Built to explore LLM concepts visually using web technologies.',
    solution:
      'A lightweight HTML-based interactive interface hosted on GitHub.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    architecture: 'Static client-side web application.',
    individualContribution: 'Designed and built the repository.',
    githubUrl: 'https://github.com/drathava847-beep/LLM-Pipeline-explorer',
    liveUrl: null,
    docsUrl: null,
    thumbnailUrl: null,
  },
  {
    slug: 'apex-ops',
    visible: true,
    featured: true,
    name: 'ApexOps',
    category: 'Software Engineering',
    status: 'In development',
    shortDescription:
      'A web project exploring clean interface structure and operational workflows.',
    problemStatement:
      'Practicing structured front-end layout and web development workflows.',
    motivation:
      'Developing hands-on familiarity with HTML and web project organization.',
    solution:
      'Modular HTML-based web project.',
    techStack: ['HTML'],
    architecture: 'Static web project.',
    individualContribution: 'Author and maintainer.',
    githubUrl: 'https://github.com/drathava847-beep/ApexOps',
    liveUrl: 'https://apexops-seven.vercel.app/',
    docsUrl: null,
    thumbnailUrl: null,
  },
  {
    slug: 'digital-detective-8465',
    visible: true,
    featured: false,
    name: 'digital-detective-8465',
    category: 'Software Engineering',
    status: 'Completed',
    shortDescription:
      'A Python-based project built while practicing problem-solving and Git/GitHub workflows.',
    problemStatement:
      'Applying Python fundamentals in a structured repository.',
    motivation:
      'Hands-on Python practice and version control workflow.',
    solution:
      'Python scripts and documentation.',
    techStack: ['Python'],
    architecture: 'Standalone Python repository.',
    individualContribution: 'Author.',
    githubUrl: 'https://github.com/drathava847-beep/digital-detective-8465',
    liveUrl: null,
    docsUrl: null,
    thumbnailUrl: null,
  },
];
