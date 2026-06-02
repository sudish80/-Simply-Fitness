# Simply Fitness — Gym Exercise Guide

A dark-themed React fitness application providing step-by-step exercise guides, equipment operation tutorials, form corrections, and fitness content. Built from content originally on simplyfitness.com.

## Live Demo

Open `http://localhost:5173` after running `npm run dev`.

---

## Features

### Exercise Library (29 Exercises)
- Covers: Chest, Back, Shoulders, Biceps, Triceps, Abs, Legs, Calves
- Each exercise has **5 detailed steps** with titles and instructions
- **Step carousel** with Prev/Next buttons and clickable dot navigation
- **3 images per exercise** — reference photo, setup phase (0.jpg), execution phase (1.jpg)
- Image changes per step as you navigate

### Equipment Guide (7 Equipment Types)
- Barbell, Dumbbells, Bench, Pull-Up Bar, Cable Machine, Leg Press, EZ Bar
- Each has: **description**, **5-step how-to-operate**, **tips** (green), **mistakes** (red)
- Equipment images are clickable for zoom

### Do's & Don'ts
- 10 blue-flagged **Do's** (proper warmup, form, progressive overload, hydration, etc.)
- 10 red-flagged **Don'ts** (skipping warmup, rounding back, ego lifting, etc.)

### Common Mistakes
- 6 exercises with side-by-side: **Don't** (what people do wrong) vs **Do** (correct form)
- Each has a detail explanation and exercise image

### Programs, Blog, Nutrition
- **Programs**: 3 training programs (Muscle & Power, Glutes & Legs, Lean & Mean)
- **Blog**: 8 articles on muscle gain, strength, sleep, testosterone, nutrition, supplements
- **Nutrition**: 6 pre/post-workout nutrition tips

### Image Zoom
- Click any exercise or equipment image to view in full-screen overlay
- Close by clicking the X or outside the image

---

## Tech Stack

| Tech | Version |
|------|---------|
| React | 19.2.7 |
| Vite | 8.0.16 |
| React Router DOM | 7.16.0 |
| Node.js | 24.15.0 |
| npm | 11.11.0 |

## Project Structure

```
gym-fitness-app/
├── public/
│   ├── refs/              # Local reference images (1.jfif — 12b.jpg)
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx     # Navigation bar
│   │   ├── Footer.jsx     # Site footer
│   │   ├── StepImage.jsx  # Image wrapper (legacy)
│   │   └── StepIllustration.jsx  # SVG figures (experimental, unused)
│   ├── data/
│   │   ├── exercises.js   # MUSCLES, EQUIPMENT, EXERCISES (29 items)
│   │   ├── content.js     # DOS, DONTS, COMMON_MISTAKES, PROGRAMS, BLOG_POSTS, NUTRITION_TIPS
│   │   ├── stepImages.js  # free-exercise-db URL mapping + ref image loader
│   │   └── annotations.js # Form cue markers (unused)
│   ├── pages/
│   │   ├── HomePage.jsx           # Hero, muscle groups, featured exercises
│   │   ├── ExerciseGuidesPage.jsx # Browse by muscle group
│   │   ├── ExerciseDetailPage.jsx # Step carousel + images
│   │   ├── DosDontsPage.jsx       # Do's & Don'ts grid
│   │   ├── CommonMistakesPage.jsx # Before/after comparisons
│   │   ├── ProgramsPage.jsx       # Training programs
│   │   ├── BlogPage.jsx           # Articles
│   │   ├── NutritionPage.jsx      # Nutrition tips
│   │   └── EquipmentPage.jsx      # Equipment operation guides
│   ├── App.jsx            # Router setup
│   ├── App.css            # All styles (dark theme, animations)
│   ├── main.jsx           # Entry point
│   └── index.css          # Base reset
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Image Sources

| Source | URL Pattern | Used For |
|--------|-------------|----------|
| free-exercise-db | `raw.githubusercontent.com/yuhonas/free-exercise-db` | Step images (0.jpg, 1.jpg) for exercises with DB matches |
| Simply Fitness CDN | `cdn.shopify.com/s/files/1/0269/5551/3900` | Main reference images + muscle SVGs |
| Local refs | `/refs/{n}.{ext}` | Desktop reference images for exercises 1-12 |

## Exercise Image Order

Each exercise shows images in this order as you step through:
1. **Step 1**: Local reference image (from `public/refs/`)
2. **Step 2**: free-exercise-db `0.jpg` (setup phase)
3. **Steps 3-5**: free-exercise-db `1.jpg` (execution phase)
4. **Bottom**: Simply Fitness CDN reference photo

## Color Scheme

- Background: `#0f0f0f` (dark)
- **Do's** accent: `#4fc3f7` (blue)
- **Don'ts** accent: `#ef5350` (red)
- Cards: `#1a1a1a` with `#2a2a2a` borders

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Notes

- The app uses client-side routing with React Router DOM
- All exercise data is static (no backend required)
- free-exercise-db provides 800+ exercises; this app uses a curated subset of 29
- Exercises without free-exercise-db matches show only the Simply Fitness reference image
