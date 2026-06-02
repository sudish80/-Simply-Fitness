import { PROGRAMS } from '../data/content'

export default function ProgramsPage() {
  return (
    <section className="section">
      <h2 className="section-title">Workout Programs</h2>
      <p className="section-subtitle">Structured training plans designed for real, measurable results</p>

      <div className="program-grid">
        {PROGRAMS.map((p, i) => (
          <div className="program-card" key={i} style={{ display: 'flex', flexDirection: 'column' }}>
            <img src={p.img} alt={p.name} style={{ height: 280, objectFit: 'cover' }} />
            <div className="program-info" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {p.badge && <img src={p.badge} alt="badge" style={{ height: 36, marginBottom: 8, alignSelf: 'flex-start' }} />}
              <h3 style={{ fontSize: 20 }}>{p.name}</h3>
              <p style={{ marginBottom: 16, flex: 1 }}>{p.desc}</p>
              {p.features && (
                <ul style={{ listStyle: 'none', marginTop: 'auto' }}>
                  {p.features.map((f, j) => (
                    <li key={j} style={{ color: '#888', fontSize: 13, padding: '4px 0', borderTop: '1px solid #222' }}>
                      <span style={{ color: '#4fc3f7' }}>&#10003;</span> {f}
                    </li>
                  ))}
                </ul>
              )}
              {p.comingSoon && <span className="coming-soon" style={{ marginTop: 12, display: 'inline-block' }}>Coming Soon</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
