import { useState } from 'react'
import { EQUIPMENT } from '../data/exercises'

const FALLBACK = 'https://cdn.shopify.com/s/files/1/0269/5551/3900/files/Containerwb-buuilder.jpg'

export default function EquipmentPage() {
  const [zoom, setZoom] = useState(null)

  return (
    <section className="section">
      <h2 className="section-title">Gym Equipment Guide</h2>
      <p className="section-subtitle">Learn how to operate each equipment with step-by-step instructions</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {EQUIPMENT.map((eq, i) => (
          <div key={i} className="exercise-card" style={{ flexDirection: i % 2 === 0 ? 'row' : 'row-reverse' }}>
            <div style={{ flex: '0 0 350px', maxWidth: 400 }}>
              <img
                src={eq.img}
                alt={eq.name}
                style={{ width: '100%', borderRadius: 12, background: '#111', padding: 16, objectFit: 'contain', height: 260, cursor: 'zoom-in' }}
                onClick={() => setZoom(eq.img)}
              />
            </div>

            <div className="exercise-info">
              <h3 style={{ fontSize: 24, marginBottom: 4 }}>{eq.name}</h3>
              <p style={{ color: '#bbb', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{eq.desc}</p>

              <h4 style={{ color: '#4fc3f7', fontSize: 15, marginBottom: 10 }}>How to Operate</h4>
              <ol style={{ color: '#aaa', fontSize: 13, lineHeight: 1.8, paddingLeft: 20, marginBottom: 16 }}>
                {eq.steps.map((s, si) => (
                  <li key={si} style={{ marginBottom: 4 }}>{s}</li>
                ))}
              </ol>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <div className="dos-column" style={{ flex: 1, minWidth: 180, padding: 14, borderRadius: 10 }}>
                  <h4 style={{ color: '#4fc3f7', fontSize: 13, marginBottom: 6 }}>&#10003; Tips</h4>
                  <ul style={{ listStyle: 'none', color: '#aaa', fontSize: 12, lineHeight: 1.8 }}>
                    {eq.tips.map((t, ti) => (
                      <li key={ti}><span style={{ color: '#4fc3f7' }}>&#10003;</span> {t}</li>
                    ))}
                  </ul>
                </div>
                <div className="donts-column" style={{ flex: 1, minWidth: 180, padding: 14, borderRadius: 10 }}>
                  <h4 style={{ color: '#ef5350', fontSize: 13, marginBottom: 6 }}>&#10007; Mistakes</h4>
                  <ul style={{ listStyle: 'none', color: '#aaa', fontSize: 12, lineHeight: 1.8 }}>
                    {eq.mistakes.map((m, mi) => (
                      <li key={mi}><span style={{ color: '#ef5350' }}>&#10007;</span> {m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {zoom && (
        <div className="zoom-overlay" onClick={() => setZoom(null)}>
          <div className="zoom-modal" onClick={e => e.stopPropagation()}>
            <button className="zoom-close" onClick={() => setZoom(null)}>&times;</button>
            <div className="zoom-img-wrap">
              <img src={zoom} alt="" />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
