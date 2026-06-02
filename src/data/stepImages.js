const CDN = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises'

const FREEDB = {
  'barbell-bench-press': 'Barbell_Bench_Press_-_Medium_Grip',
  'dumbbell-bench-press': 'Dumbbell_Bench_Press',
  'incline-dumbbell-bench-press': 'Incline_Dumbbell_Press',
  squat: 'Barbell_Squat',
  'leg-press': 'Leg_Press',
  'leg-extension': 'Leg_Extensions',
  lunge: 'Dumbbell_Lunges',
  'lying-leg-curl': 'Lying_Leg_Curls',
  'barbell-deadlift': 'Barbell_Deadlift',
  'barbell-row': 'Bent_Over_Barbell_Row',
  'dumbbell-bent-over-row': 'One-Arm_Dumbbell_Row',
  'dumbbell-shoulder-press': 'Dumbbell_Shoulder_Press',
  'dumbbell-front-raise': 'Front_Dumbbell_Raise',
  'barbell-curl': 'Barbell_Curl',
  'hammer-curl': 'Hammer_Curls',
  crunch: 'Crunches',
  plank: 'Plank',
  'hanging-leg-raise': 'Hanging_Leg_Raise',
  'seated-calf-raise': 'Seated_Calf_Raise',
  'cable-crossover': 'Cable_Crossover',
}

const REF_FILES = [
  ['/refs/1.jfif'],
  ['/refs/2.jfif'],
  ['/refs/3.jfif'],
  ['/refs/4.jfif'],
  ['/refs/5.png'],
  ['/refs/6.png'],
  ['/refs/7.png'],
  ['/refs/8.png'],
  ['/refs/9.png'],
  ['/refs/10.png'],
  ['/refs/11.png'],
  ['/refs/12a.jpg', '/refs/12b.jpg'],
]

export function getRefImages(exIndex) {
  if (exIndex < 0 || exIndex >= REF_FILES.length) return []
  return REF_FILES[exIndex]
}

export function getStepImages(exId) {
  const dbName = FREEDB[exId]
  const imgs = []

  if (dbName) {
    imgs.push(`${CDN}/${dbName}/0.jpg`)
    imgs.push(`${CDN}/${dbName}/1.jpg`)
  }

  while (imgs.length < 5) {
    imgs.push(imgs[1] || imgs[0])
  }

  return imgs
}
