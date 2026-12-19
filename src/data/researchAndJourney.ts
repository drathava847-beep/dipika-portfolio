import type { AchievementItem, JourneyEntry, ResearchPaperNote } from '../types/portfolio';

export const aiTopicsStudied = [
  {
    group: 'Foundations of Computing & AI History',
    topics: [
      'Alan Turing & Turing Machines',
      'The Turing Test',
      'Information Theory',
      'Dartmouth Conference',
      'Perceptrons & Their Limitations',
      'AI Winters',
    ],
  },
  {
    group: 'Modern Architectures & Language Models',
    topics: [
      'Neural Network Fundamentals',
      'Transformer Architecture',
      'Large Language Models (LLMs)',
      'Large Multimodal Models (LMMs)',
      'Base Models, Pretraining & Fine-tuning',
      'Training Data & Model Behaviour',
    ],
  },
  {
    group: 'Context, Retrieval & Reliability',
    topics: [
      'Tokenization & Token Prediction',
      'Vector Representations & Embeddings',
      'Contextual Embeddings & Context Windows',
      'Hallucinations & Their Causes',
      'AI Model Evaluation Methodologies',
      'Memory, Context Intelligence & Personalized AI',
      'Information Retrieval & Source Verification',
    ],
  },
];

/**
 * Add specific research papers you have studied here.
 * Note: This section documents papers studied and personal notes—never authorship.
 */
export const researchPapersData: ResearchPaperNote[] = [];

/**
 * Add achievements, certifications, or competition milestones here.
 */
export const achievementsData: AchievementItem[] = [];

/**
 * Engineering & Learning Journey entries.
 * Toggle `visible: true` to publish an entry.
 */
export const journeyEntriesData: JourneyEntry[] = [
  {
    id: 'first-year-foundations',
    visible: true,
    date: 'First Year — Ongoing',
    topic: 'Building First-Principles Foundations in Python, UNIX & AI Mechanics',
    conceptsStudied: [
      'Python control flow, recursion, and core data structures',
      'Command-line workflows, Git branching, and GitHub collaboration',
      'How tokenization, embeddings, and attention shape LLM outputs',
    ],
    practicalImplementation:
      'Practicing algorithmic problem-solving in Python, navigating open-source repositories locally, and building structured web interfaces.',
    challengesAndLessons:
      'Learning to read unfamiliar codebases without relying on AI-generated shortcuts—focusing on tracing execution step by step.',
    nextObjective:
      'Submit and merge my first open-source pull request and deepen my JavaScript and API integration skills.',
  },
];

export const visionAndEntrepreneurship = {
  entrepreneurialInterests: [
    {
      title: 'Problem-First Product Building',
      description:
        'Identifying genuine, everyday friction points and designing software that solves them cleanly rather than building technology for its own sake.',
    },
    {
      title: 'Improving Existing Systems',
      description:
        'Innovation is not limited to inventing something from scratch—making existing tools significantly more reliable, intelligent, and accessible is equally impactful.',
    },
    {
      title: 'Research-Driven Products',
      description:
        'Bridging theoretical AI concepts—like retrieval, evaluation, and memory—with practical user requirements and sustainable business strategy.',
    },
  ],
  ambitions: [
    'Develop independent, first-principles software engineering capabilities',
    'Contribute meaningfully to open-source software and pursue Google Summer of Code',
    'Explore competitive programming and ICPC',
    'Deepen quantitative research skills (including WorldQuant BRAIN)',
    'Build practical AI systems and meaningful technology products',
  ],
};
