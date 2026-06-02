import { Link } from 'react-router-dom'
import { MUSCLES, EXERCISES } from '../data/exercises'

export default function ExerciseGuidesPage() {
  return (
    <section className="section">
      <h2 className="section-title">Exercise Guides</h2>
      <p className="section-subtitle">Browse 25+ exercises with detailed instructions, images, and form tips</p>

      {MUSCLES.map(muscle => {
        const groupExercises = EXERCISES.filter(ex => ex.muscleGroup === muscle.id)
        return (
          <div key={muscle.id} id={muscle.id} style={{ marginTop: 48 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <img src={muscle.img} alt={muscle.name} style={{ width: 40, height: 40 }} />
              <h3 style={{ color: '#fff', fontSize: 24 }}>{muscle.name}</h3>
              <span style={{ color: '#777', fontSize: 14 }}>({groupExercises.length} exercises)</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              {groupExercises.map(ex => (
                <Link to={`/exercise/${ex.id}`} key={ex.id} style={{ textDecoration: 'none' }}>
                  <div className="program-card">
                    <div style={{
                      height: 160, background: '#111',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 40, color: '#333',
                      overflow: 'hidden',
                    }}>
                      {ex.img ? (
                        <img src={ex.img} alt={ex.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                      ) : (
                        <img src={muscle.img} alt="" style={{ width: 48, height: 48, opacity: 0.3 }} />
                      )}
                    </div>
                    <div className="program-info">
                      <h3>{ex.name}</h3>
                      <p style={{ color: '#4fc3f7', fontSize: 13, marginBottom: 8 }}>{ex.tag}</p>
                      <p style={{ fontSize: 13, color: '#888' }}>Equipment: {ex.equipment}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}
