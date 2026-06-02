export const POSE_MAP = {
  'barbell-bench-press': 'lying-press',
  'dumbbell-bench-press': 'lying-press',
  'incline-dumbbell-bench-press': 'lying-press',
  'pec-deck': 'seated-press',
  'cable-crossover': 'stand-front',
  'push-ups': 'plank',
  'squat': 'squat',
  'leg-press': 'seated-press',
  'leg-extension': 'seated-press',
  'lunge': 'lunge',
  'lying-leg-curl': 'lying-curl',
  'barbell-deadlift': 'deadlift',
  'barbell-row': 'bent-row',
  'pull-up': 'pull-up',
  'dumbbell-bent-over-row': 'bent-row',
  'wide-grip-pulldown': 'wide-pull',
  'seated-cable-row': 'seated-pull',
  'dumbbell-shoulder-press': 'stand-reach',
  'dumbbell-lateral-raise': 'stand-side',
  'dumbbell-front-raise': 'stand-front',
  'barbell-curl': 'stand-curl',
  'hammer-curl': 'stand-curl',
  'triceps-pressdown': 'stand-press',
  'lying-triceps-extension': 'lying-press',
  'crunch': 'lying-crunch',
  'plank': 'plank',
  'hanging-leg-raise': 'pull-up',
  'seated-calf-raise': 'seated-press',
  'standing-calf-raise': 'calf-raise',
}

const C = '#888'
const D = '#666'
const E = '#555'

function Line({ x1, y1, x2, y2, color = C, w = 2.5, dash }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
}

function Joint({ x, y, color = C }) {
  return <circle cx={x} cy={y} r={3} fill={color} />
}

function mid(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
}

function Figure({ pose }) {
  const p = pose
  return (
    <g>
      <circle cx={p.head.x} cy={p.head.y} r={11} fill="none" stroke={C} strokeWidth={2} />
      <Line x1={p.head.x} y1={p.head.y + 11} x2={p.spine.x} y2={p.spine.y} />
      <Line x1={p.spine.x} y1={p.spine.y} x2={p.hip.x} y2={p.hip.y} />
      <Limb joints={[p.spine, mid(p.spine, p.left_hand), p.left_hand]} />
      <Limb joints={[p.spine, mid(p.spine, p.right_hand), p.right_hand]} />
      <Limb joints={[p.hip, mid(p.hip, p.left_foot), p.left_foot]} />
      <Limb joints={[p.hip, mid(p.hip, p.right_foot), p.right_foot]} />
    </g>
  )
}

function Limb({ joints }) {
  return (
    <g>
      <Line x1={joints[0].x} y1={joints[0].y} x2={joints[1].x} y2={joints[1].y} />
      <Line x1={joints[1].x} y1={joints[1].y} x2={joints[2].x} y2={joints[2].y} />
      <Joint x={joints[1].x} y={joints[1].y} />
      <Joint x={joints[2].x} y={joints[2].y} />
    </g>
  )
}

function BarbellBar({ x, y, w = 60 }) {
  return <rect x={x - w / 2} y={y - 3.5} width={w} height={7} rx={3.5} fill={E} />
}

function Bench({ x, y, w = 80, h = 12, angle = 0 }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${angle})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={E} opacity={0.4} />
    </g>
  )
}

function Equipment({ pose, poseName }) {
  switch (poseName) {
    case 'lying-press':
    case 'lying-fly':
      return <Bench x={100} y={115} w={90} h={14} />
    case 'lying-crunch':
      return null
    case 'leg-raise':
      return null
    case 'lying-curl':
      return <Bench x={100} y={68} w={80} h={12} />
    case 'squat':
      return <BarbellBar x={100} y={34} w={40} />
    case 'deadlift':
      return <BarbellBar x={88} y={96} w={70} />
    case 'bent-row':
      return <BarbellBar x={88} y={108} w={80} />
    case 'seated-press':
    case 'seated-pull':
      return <Bench x={100} y={95} w={70} h={14} />
    case 'stand-curl':
      return <BarbellBar x={100} y={76} w={50} />
    case 'stand-press':
      return <Line x1={100} y1={0} x2={100} y2={15} color={E} w={3} />
    case 'stand-reach':
      return <BarbellBar x={100} y={0} w={20} />
    case 'pull-up':
    case 'wide-pull':
      return <Line x1={40} y1={8} x2={160} y2={8} color={E} w={4} />
    case 'plank':
      return null
    case 'lunge':
      return null
    case 'calf-raise':
      return <rect x="70" y="175" width="60" height="6" rx="3" fill={E} opacity={0.4} />
    default:
      return null
  }
}

function HandGripCloseup({ pose, poseName }) {
  const p = POSES[poseName]
  if (!p) return null

  let cx = (p.left_hand.x + p.right_hand.x) / 2
  let cy = (p.left_hand.y + p.right_hand.y) / 2
  let barW = 48

  if (['deadlift', 'bent-row', 'barbell-row'].includes(poseName)) {
    cx = 90; cy = 100; barW = 56
  }
  if (['squat'].includes(poseName)) {
    cx = 100; cy = 28; barW = 36
  }
  if (['lying-press', 'lying-fly'].includes(poseName)) {
    cx = 100; cy = 80; barW = 50
  }
  if (['pull-up', 'wide-pull'].includes(poseName)) {
    cx = 100; cy = 12; barW = 56
  }
  if (['seated-press', 'seated-pull', 'leg-press'].includes(poseName)) {
    cx = 100; cy = 55; barW = 48
  }

  if (['cable-crossover', 'stand-side', 'stand-front'].includes(poseName)) {
    return null
  }

  const bx = cx - barW / 2
  const by = cy - 4
  const hw = Math.min(barW * 0.2, 10)
  const hw2 = Math.min(barW * 0.25, 12)
  const hw3 = Math.min(barW * 0.22, 11)

  return (
    <g transform={`translate(${bx}, ${by})`}>
      <rect x="0" y="0" width={barW} height={8} rx={4} fill="#999" />

      <path d={`M${hw},0 C${hw - 2},-10 ${hw + 4},-10 ${hw + 2},0`} fill="none" stroke={C} strokeWidth="2" strokeLinecap="round" />
      <path d={`M${barW / 2 - hw / 2},0 C${barW / 2 - hw / 2 - 2},-11 ${barW / 2 + hw / 2 - 2},-11 ${barW / 2 + hw / 2},0`} fill="none" stroke={C} strokeWidth="2" strokeLinecap="round" />
      <path d={`M${barW - hw3},0 C${barW - hw3 - 2},-9 ${barW - hw3 + 3},-9 ${barW - hw3 + 1},0`} fill="none" stroke={C} strokeWidth="2" strokeLinecap="round" />

      <path d={`M${hw + 2},0 C${hw},5 ${hw + 4},6 ${hw + 3},0`} fill="none" stroke={C} strokeWidth="1.5" strokeLinecap="round" />
      <path d={`M${barW / 2 + hw / 2},0 C${barW / 2 + hw / 2 - 1},5 ${barW / 2 + hw / 2 + 2},6 ${barW / 2 + hw / 2 + 1},0`} fill="none" stroke={C} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  )
}

function BackPositionCue({ poseName }) {
  let x = 0, y = 0, label = ''

  switch (poseName) {
    case 'lying-press':
    case 'lying-fly':
      x = 100; y = 115; label = 'bench'
      break
    case 'squat':
      x = 100; y = 36; label = 'bar on back'
      break
    case 'deadlift':
      x = 82; y = 65; label = 'back straight'
      break
    case 'bent-row':
      x = 84; y = 72; label = 'back flat'
      break
    case 'seated-press':
    case 'seated-pull':
    case 'leg-press':
      x = 100; y = 95; label = 'back supported'
      break
    case 'lying-curl':
      x = 100; y = 60; label = 'hips down'
      break
    case 'pull-up':
    case 'wide-pull':
      x = 100; y = 82; label = 'engage lats'
      break
    case 'plank':
      x = 95; y = 70; label = 'body straight'
      break
    case 'lying-crunch':
      x = 100; y = 125; label = 'lower back to floor'
      break
    default:
      return null
  }

  if (!label) return null

  return (
    <g>
      <text x={x} y={y + 6} textAnchor="middle" fill={E} fontSize="8" fontStyle="italic">{label}</text>
    </g>
  )
}

const POSES = {
  'stand': {
    head: { x: 100, y: 22 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 60, y: 75 }, right_hand: { x: 140, y: 75 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
  'stand-reach': {
    head: { x: 100, y: 18 }, spine: { x: 100, y: 44 }, hip: { x: 100, y: 88 },
    left_hand: { x: 92, y: 5 }, right_hand: { x: 108, y: 2 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
  'stand-front': {
    head: { x: 100, y: 22 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 40, y: 60 }, right_hand: { x: 160, y: 60 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
  'stand-side': {
    head: { x: 100, y: 22 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 28, y: 60 }, right_hand: { x: 172, y: 60 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
  'stand-curl': {
    head: { x: 100, y: 22 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 74, y: 80 }, right_hand: { x: 126, y: 80 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
  'stand-press': {
    head: { x: 100, y: 22 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 70, y: 82 }, right_hand: { x: 130, y: 82 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
  'bent-row': {
    head: { x: 80, y: 55 }, spine: { x: 88, y: 70 }, hip: { x: 90, y: 100 },
    left_hand: { x: 50, y: 110 }, right_hand: { x: 130, y: 110 },
    left_foot: { x: 78, y: 175 }, right_foot: { x: 130, y: 175 },
  },
  'lying-press': {
    head: { x: 100, y: 165 }, spine: { x: 100, y: 130 }, hip: { x: 100, y: 88 },
    left_hand: { x: 78, y: 90 }, right_hand: { x: 122, y: 90 },
    left_foot: { x: 85, y: 25 }, right_foot: { x: 115, y: 25 },
  },
  'lying-fly': {
    head: { x: 100, y: 165 }, spine: { x: 100, y: 130 }, hip: { x: 100, y: 88 },
    left_hand: { x: 45, y: 115 }, right_hand: { x: 155, y: 115 },
    left_foot: { x: 85, y: 25 }, right_foot: { x: 115, y: 25 },
  },
  'lying-crunch': {
    head: { x: 100, y: 150 }, spine: { x: 100, y: 120 }, hip: { x: 100, y: 88 },
    left_hand: { x: 85, y: 105 }, right_hand: { x: 115, y: 105 },
    left_foot: { x: 80, y: 35 }, right_foot: { x: 120, y: 35 },
  },
  'leg-raise': {
    head: { x: 100, y: 28 }, spine: { x: 100, y: 55 }, hip: { x: 100, y: 80 },
    left_hand: { x: 65, y: 70 }, right_hand: { x: 135, y: 70 },
    left_foot: { x: 85, y: 22 }, right_foot: { x: 115, y: 22 },
  },
  'lying-curl': {
    head: { x: 100, y: 28 }, spine: { x: 100, y: 55 }, hip: { x: 100, y: 88 },
    left_hand: { x: 75, y: 65 }, right_hand: { x: 125, y: 65 },
    left_foot: { x: 95, y: 125 }, right_foot: { x: 105, y: 125 },
  },
  'squat': {
    head: { x: 100, y: 18 }, spine: { x: 100, y: 40 }, hip: { x: 100, y: 65 },
    left_hand: { x: 68, y: 48 }, right_hand: { x: 132, y: 48 },
    left_foot: { x: 78, y: 175 }, right_foot: { x: 122, y: 175 },
  },
  'lunge': {
    head: { x: 95, y: 18 }, spine: { x: 95, y: 40 }, hip: { x: 90, y: 75 },
    left_hand: { x: 70, y: 55 }, right_hand: { x: 125, y: 55 },
    left_foot: { x: 55, y: 165 }, right_foot: { x: 140, y: 175 },
  },
  'seated-press': {
    head: { x: 100, y: 22 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 68, y: 65 }, right_hand: { x: 132, y: 65 },
    left_foot: { x: 70, y: 170 }, right_foot: { x: 130, y: 170 },
  },
  'seated-pull': {
    head: { x: 100, y: 22 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 52, y: 75 }, right_hand: { x: 148, y: 75 },
    left_foot: { x: 70, y: 170 }, right_foot: { x: 130, y: 170 },
  },
  'plank': {
    head: { x: 105, y: 24 }, spine: { x: 100, y: 48 }, hip: { x: 100, y: 88 },
    left_hand: { x: 68, y: 65 }, right_hand: { x: 108, y: 58 },
    left_foot: { x: 100, y: 175 }, right_foot: { x: 130, y: 175 },
  },
  'deadlift': {
    head: { x: 68, y: 52 }, spine: { x: 78, y: 65 }, hip: { x: 82, y: 80 },
    left_hand: { x: 48, y: 100 }, right_hand: { x: 132, y: 100 },
    left_foot: { x: 75, y: 175 }, right_foot: { x: 125, y: 175 },
  },
  'pull-up': {
    head: { x: 100, y: 55 }, spine: { x: 100, y: 78 }, hip: { x: 100, y: 100 },
    left_hand: { x: 78, y: 15 }, right_hand: { x: 122, y: 15 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
  'calf-raise': {
    head: { x: 100, y: 18 }, spine: { x: 100, y: 44 }, hip: { x: 100, y: 88 },
    left_hand: { x: 72, y: 65 }, right_hand: { x: 128, y: 65 },
    left_foot: { x: 80, y: 168 }, right_foot: { x: 120, y: 168 },
  },
  'wide-pull': {
    head: { x: 100, y: 55 }, spine: { x: 100, y: 78 }, hip: { x: 100, y: 100 },
    left_hand: { x: 55, y: 20 }, right_hand: { x: 145, y: 20 },
    left_foot: { x: 80, y: 175 }, right_foot: { x: 120, y: 175 },
  },
}

export default function StepIllustration({ pose, size, title, text }) {
  const data = POSES[pose]
  if (!data) return null
  const s = size || 260

  return (
    <svg viewBox="0 0 200 195" width={s} height={s * 0.975} style={{ display: 'block', borderRadius: 12, background: '#1a1a1a' }}>
      <rect width="200" height="195" rx="12" fill="#1a1a1a" />

      <line x1="12" y1="183" x2="188" y2="183" stroke="#333" strokeWidth="1" />

      <Equipment pose={data} poseName={pose} />
      <Figure pose={data} />
      <HandGripCloseup pose={data} poseName={pose} />
      <BackPositionCue poseName={pose} />
    </svg>
  )
}
