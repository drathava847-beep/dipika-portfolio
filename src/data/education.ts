import type { EducationEntry } from '../types/portfolio';

export const educationData: EducationEntry[] = [
  {
    id: 'nst-bengaluru',
    visible: true,
    institution: 'Newton School of Technology',
    location: 'Bengaluru, Karnataka, India',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning (AI & ML)',
    status: 'Currently pursuing',
    duration: null, // Add enrollment–graduation years when ready
    coursework: [
      'Python Programming & Problem Solving',
      'Computer Science Fundamentals',
      'Foundations of Artificial Intelligence',
      'Web Development Fundamentals',
    ],
    highlights: [
      'First-year undergraduate building a strong foundation in algorithms, software engineering, and AI mechanics.',
    ],
  },
  {
    id: 'schooling-placeholder',
    visible: false, // Set to true once schooling details are added
    institution: 'Higher Secondary / Secondary Education',
    location: 'To be updated',
    degree: 'Schooling',
    field: 'Science & Mathematics',
    status: 'Completed',
    duration: null,
    coursework: [],
    highlights: [],
  },
];
