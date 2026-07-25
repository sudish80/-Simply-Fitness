# Simply Fitness — Gym Exercise Guide

![Simply Fitness Banner](simply-fitness-banner.svg)

A dark-themed React fitness application providing step-by-step exercise guides, equipment operation tutorials, form corrections, and fitness content.

![Hero](src/assets/hero.png)

---

## Features

| Feature | Details |
|---------|---------|
| **Exercise Library** | 29 exercises across 8 muscle groups — 5-step carousel, 3 images each |
| **Equipment Guide** | 7 equipment types — barbell, dumbbells, bench, pull-up bar, cable machine, leg press, EZ bar |
| **Do's & Don'ts** | 10 blue-flagged Do's and 10 red-flagged Don'ts with form explanations |
| **Common Mistakes** | 6 exercises with side-by-side correct vs incorrect form comparisons |
| **Training Programs** | Muscle & Power, Glutes & Legs, Lean & Mean |
| **Blog** | 8 articles on muscle gain, strength, sleep, testosterone, nutrition, supplements |
| **Nutrition** | 6 pre/post-workout nutrition tips |
| **Image Zoom** | Full-screen overlay on any exercise or equipment image |

## Reference Images

![Before](public/refs/12a.jpg) | ![After](public/refs/12b.jpg) | ![Form](public/refs/11.png)
:---:|:---:|:---:
Before | After | Form Comparison

![Exercise 1](public/refs/9.png) | ![Exercise 2](public/refs/10.png) | ![Exercise 3](public/refs/8.png)
:---:|:---:|:---:
Exercise Reference | Exercise Reference | Exercise Reference

## Tech Stack

| Tech | Version |
|------|---------|
| React | 19.2.7 |
| Vite | 8.0.16 |
| React Router DOM | 7.16.0 |
| Node.js | 24.15.0 |

## Project Structure

```
src/
├── components/     # Header, Footer, StepImage
├── data/           # exercises.js, content.js, stepImages.js
├── pages/          # HomePage, ExerciseGuides, ExerciseDetail, DosDonts, etc.
├── App.jsx         # Router setup
├── App.css         # All styles (dark theme, animations)
└── main.jsx        # Entry point
public/
├── refs/           # Reference images (1-12)
├── favicon.svg
└── icons.svg
```

## Color Scheme

- Background: `#0f0f0f` (dark)
- **Do's** accent: `#4fc3f7` (blue)
- **Don'ts** accent: `#ef5350` (red)
- Cards: `#1a1a1a` with `#2a2a2a` borders

## Getting Started

```bash
git clone https://github.com/sudish80/-Simply-Fitness.git
cd simply-fitness
npm install
npm run dev
```

Open `http://localhost:5173`.

### Build

```bash
npm run build
npm run preview
```

## Image Sources

| Source | Used For |
|--------|----------|
| free-exercise-db (GitHub) | Step images (0.jpg, 1.jpg) |
| Simply Fitness CDN | Main reference images + muscle SVGs |
| Local `/refs/` | Desktop reference images for exercises 1--12 |
