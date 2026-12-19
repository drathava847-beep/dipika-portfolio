# Dipika Rathava — Personal Portfolio

Personal portfolio website built with **React, TypeScript, and Vite**, designed around the **Editorial Technologist** visual identity with light/dark themes and centralized content management.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Centralized Content Management

All portfolio content is managed in `src/data/` without touching UI components:

- `src/data/profile.ts` — Name, headline, bio, photo, GitHub/LinkedIn/email links, and resume availability (`resume.available`).
- `src/data/education.ts` — Academic timeline entries (toggle `visible: true/false`).
- `src/data/skills.ts` — Categorized skills distinguishing *Theoretical knowledge*, *Currently learning*, *Practical experience*, and *Demonstrated proficiency*.
- `src/data/projects.ts` — Project cards and full case-study pages (`/projects/:slug`).
- `src/data/openSource.ts` — Open-source organizations, GSoC preparation notes, and pull requests.
- `src/data/researchAndJourney.ts` — AI topics studied, research paper notes, engineering journey log, achievements, and entrepreneurial vision.

## Adding Your Photo & Updating Your Resume

1. **Photo:** Place your image in `public/profile.jpg` and set `photoUrl: '/profile.jpg'` in `src/data/profile.ts`.
2. **Resume:**
   - Edit `resume/Dipika_Rathava_Resume.html` and re-export to `public/Dipika_Rathava_Resume.pdf` (or replace `public/Dipika_Rathava_Resume.pdf` directly).
   - Update `resume.lastUpdated` (and `resume.url` if you rename the file) in `src/data/profile.ts`.

## Deployment

This is a static Vite application and can be deployed directly to **Vercel** or **GitHub Pages** (`npm run build` outputs to `dist/`).
