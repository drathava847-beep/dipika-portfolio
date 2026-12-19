import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Dipika Rathava',
  headline:
    'B.Tech CSE (AI & ML) Undergraduate · Open-Source Contributor',
  tagline:
    'Learning software engineering from first principles and contributing to open-source projects.',
  heroIntro:
    "I'm Dipika Rathava, a first-year B.Tech Computer Science and Engineering (AI & ML) student at Newton School of Technology, Bengaluru. I'm building my foundation in Python, web development, and software engineering while actively contributing to open-source projects and exploring business and entrepreneurship.",
  location: 'Bengaluru, Karnataka, India',
  college: 'Newton School of Technology, Bengaluru',
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science and Engineering (CSE)',
  specialization: 'Artificial Intelligence and Machine Learning (AI & ML)',
  academicStage: 'First-year undergraduate student',
  photoUrl: '/profile.jpg',
  photoAlt: 'Portrait of Dipika Rathava',
  links: {
    github: 'https://github.com/drathava847-beep',
    linkedin: 'https://www.linkedin.com/in/dipika-rathava-89260b42b/',
    email: 'drathava847@gmail.com',
  },
  resume: {
    available: true,
    url: '/resume/Dipika_Rathava_Resume.pdf',
    withPhotoUrl: '/resume/Dipika_Rathava_Resume_With_Photo.pdf',
    lastUpdated: '2026-12-19',
  },
  about: {
    visible: true,
    story: [
      'I am a first-year Computer Science and Engineering (AI & ML) undergraduate at Newton School of Technology, Bengaluru. Right now, my focus is on building strong, independent engineering fundamentals—writing clean code, reading real codebases, and learning how software systems work under the hood.',
      'Beyond coursework, I enjoy contributing to open-source repositories, where I have worked on Python terminal tooling, web bug fixes, and documentation. I am also genuinely interested in business and entrepreneurship and hope to explore how technology can solve practical problems over time.',
    ],
    hometown: null, // To be added later
    schoolingNote: null, // To be added later
    values: [
      'First-principles learning & curiosity',
      'Clean, maintainable engineering',
      'Collaborative open-source development',
    ],
    beyondAcademics: [
      'Open-source software contributions',
      'Exploring business & entrepreneurship',
      'Building personal web and Python projects',
    ],
  },
};
