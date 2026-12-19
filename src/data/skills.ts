import type { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    id: 'languages-core',
    visible: true,
    title: 'Languages & Core Tools',
    description: 'Technologies used across coursework, personal projects, and open-source PRs.',
    items: [
      { name: 'Python', level: 'Practical experience', context: 'Terminal tooling, scripting, and problem solving' },
      { name: 'HTML & CSS', level: 'Practical experience', context: 'Web interfaces and open-source UI fixes' },
      { name: 'JavaScript', level: 'Currently learning' },
      { name: 'Git & GitHub', level: 'Practical experience', context: 'Branching, pull requests, and collaborative workflows' },
      { name: 'UNIX / Command Line', level: 'Practical experience' },
    ],
  },
  {
    id: 'interests-focus',
    visible: true,
    title: 'Technical & Professional Interests',
    description: 'Areas I am actively exploring and building toward.',
    items: [
      { name: 'Open-Source Software Development', level: 'Practical experience' },
      { name: 'Artificial Intelligence & Machine Learning', level: 'Currently learning', context: 'B.Tech specialization' },
      { name: 'Web Development & API Integration', level: 'Currently learning' },
      { name: 'Business & Entrepreneurship', level: 'Currently learning' },
    ],
  },
];
