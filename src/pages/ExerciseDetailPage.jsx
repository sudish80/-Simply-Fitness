import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { EXERCISES, MUSCLES } from '../data/exercises'
import { getStepImages, getRefImages } from '../data/stepImages'

const FALLBACK_IMG = 'https://cdn.shopify.com/s/files/1/0269/5551/3900/files/Containerwb-buuilder.jpg'

export default function ExerciseDetailPage() {
  const { id } = useParams()
  const ex = EXERCISES.find(e => e.id === id)
  const muscle = MUSCLES.find(m => m.id === ex?.muscleGroup)
  const [currentStep, setCurrentStep] = useState(0)
  const [zoomImg, setZoomImg] = useState(null)

  const goNext = () => {
    if (currentStep < ex.steps.length - 1) setCurrentStep(s => s + 1)
  }

  const goPrev = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1)
  }

  if (!ex) {
    return (
      <section className="section" style={{ textAlign: 'center' }}>
        <h2 className="section-title">Exercise Not Found</h2>
        <p className="section-subtitle">The exercise you're looking for doesn't exist.</p>
        <Link to="/exercises" className="hero-btn" style={{ background: 'linear-gradient(135deg, #4fc3f7, #0288d1)' }}>Back to Exercises</Link>
      </section>
    )
  }

  const step = ex.steps[currentStep]
  const stepImages = getStepImages(ex.id).filter((url, i, a) => a.indexOf(url) === i)
  const exIndex = EXERCISES.findIndex(e => e.id === ex.id)
  const refImages = getRefImages(exIndex)

  return (
    <section className="section">
      <div style={{ marginBottom: 24 }}>
        <Link to="/exercises" style={{ color: '#4fc3f7', textDecoration: 'none', fontSize: 14 }}>&larr; Back to Exercise Guides</Link>
      </div>

      <div className="exercise-card">
        <div className="exercise-image" style={{ flex: '0 0 400px', maxWidth: 500 }}>
          <div key={'img-' + currentStep} className="img-fade">
            {currentStep === 0 && refImages.length > 0 ? (
              <div className="ref-gallery">
                {refImages.map((url, i) => (
                  <img key={i} src={url} alt={`${ex.name} ref ${i + 1}`} className="ref-img" onClick={() => setZoomImg(url)} style={{ cursor: 'zoom-in' }} />
                ))}
              </div>
            ) : (
              <img src={stepImages[currentStep - 1] || FALLBACK_IMG} alt={`${ex.name} step ${currentStep + 1}`} className="step-img" onClick={() => setZoomImg(stepImages[currentStep - 1])} style={{ cursor: 'zoom-in' }} />
            )}
          </div>

          <img src={ex.img || FALLBACK_IMG} alt={ex.name} className="step-img" onClick={() => setZoomImg(ex.img)} style={{ cursor: 'zoom-in', marginTop: 16 }} />

          {muscle && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, justifyContent: 'center' }}>
              <img src={muscle.img} alt="" style={{ width: 28, height: 28 }} />
              <span style={{ color: '#777', fontSize: 13 }}>{muscle.name}</span>
            </div>
          )}

        </div>

        <div className="exercise-info">
          <h3 style={{ fontSize: 28, marginBottom: 8 }}>{ex.name}</h3>
          <span className="exercise-tag">{ex.tag}</span>

          <div className="step-counter">{currentStep + 1} / {ex.steps.length}</div>

          <div key={currentStep} className="step-content">
            {currentStep === 2 ? (
              ex.steps.slice(0, 3).map((s, i) => (
                <div className="exercise-step" key={i} style={i > 0 ? { marginTop: 16, paddingTop: 16, borderTop: '1px solid #2a2a2a' } : {}}>
                  <h4>
                    <span style={{ color: '#4fc3f7', marginRight: 8 }}>Step {i + 1}</span>
                    {s.title}
                  </h4>
                  <p>{s.text}</p>
                </div>
              ))
            ) : (
              <div className="exercise-step">
                <h4>
                  <span style={{ color: '#4fc3f7', marginRight: 8 }}>Step {currentStep + 1}</span>
                  {step.title}
                </h4>
                <p>{step.text}</p>
              </div>
            )}
          </div>

          <div className="step-nav">
            <button className="step-btn" onClick={goPrev} disabled={currentStep === 0}>
              &larr; Prev
            </button>
            <div className="step-dots">
              {ex.steps.map((_, i) => (
                <span
                  key={i}
                  className={`step-dot${i === currentStep ? ' active' : ''}`}
                  onClick={() => setCurrentStep(i)}
                />
              ))}
            </div>
            <button className="step-btn" onClick={goNext} disabled={currentStep === ex.steps.length - 1}>
              Next &rarr;
            </button>
          </div>

          <div className="exercise-meta">
            <span>Equipment: {ex.equipment}</span>
            <span>Main: {ex.mainMuscles}</span>
            <span>Secondary: {ex.secondaryMuscles}</span>
          </div>

          {ex.tips && ex.tips.length > 0 && (
            <div className="dos-column" style={{ padding: 16, borderRadius: 12, marginTop: 20 }}>
              <h4 style={{ color: '#4fc3f7', marginBottom: 8, fontSize: 15 }}>&#10003; Form Tips</h4>
              <ul style={{ listStyle: 'none', color: '#aaa', fontSize: 13, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {ex.tips.map((tip, i) => (
                  <li key={i}><span style={{ color: '#4fc3f7' }}>&#10003;</span> {tip}</li>
                ))}
              </ul>
            </div>
          )}

          {ex.commonMistakes && ex.commonMistakes.length > 0 && (
            <div className="donts-column" style={{ padding: 16, borderRadius: 12, marginTop: 12 }}>
              <h4 style={{ color: '#ef5350', marginBottom: 8, fontSize: 15 }}>&#10007; Common Mistakes</h4>
              <ul style={{ listStyle: 'none', color: '#aaa', fontSize: 13, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {ex.commonMistakes.map((m, i) => (
                  <li key={i}><span style={{ color: '#ef5350' }}>&#10007;</span> {m}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {zoomImg && (
        <div className="zoom-overlay" onClick={() => setZoomImg(null)}>
          <div className="zoom-modal" onClick={e => e.stopPropagation()}>
            <button className="zoom-close" onClick={() => setZoomImg(null)}>&times;</button>
            <div className="zoom-img-wrap">
              <img src={zoomImg} alt={ex.name} />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
