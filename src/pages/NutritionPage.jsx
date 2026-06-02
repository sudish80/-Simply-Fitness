import { NUTRITION_TIPS } from '../data/content'

export default function NutritionPage() {
  return (
    <section className="section">
      <h2 className="section-title">Nutrition & Supplements</h2>
      <p className="section-subtitle">Fuel your body right for optimal performance, recovery, and muscle growth</p>

      <div className="exercise-card" style={{ marginBottom: 32 }}>
        <div style={{ flex: '0 0 300px' }}>
          <img
            src="//www.simplyfitness.com/cdn/shop/articles/AdobeStock_75484531_300x300.jpeg"
            alt="Nutrition"
            style={{ width: '100%', borderRadius: 8 }}
          />
        </div>
        <div className="exercise-info">
          <h3 style={{ color: '#fff', fontSize: 22, marginBottom: 12 }}>Nutrition Fundamentals</h3>
          <p style={{ color: '#bbb', fontSize: 14, lineHeight: 1.8 }}>
            Proper nutrition is the foundation of all fitness goals. Whether you're looking to build muscle,
            lose fat, or improve performance, what you eat plays a crucial role. Focus on whole foods,
            adequate protein, healthy fats, and complex carbohydrates.
          </p>
        </div>
      </div>

      <h3 style={{ color: '#fff', fontSize: 22, marginBottom: 20 }}>Key Nutrition Tips</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 48 }}>
        {NUTRITION_TIPS.map((tip, i) => (
          <div className="dos-column" key={i} style={{ padding: 20, borderRadius: 12 }}>
            <h4 style={{ color: '#4fc3f7', fontSize: 15, marginBottom: 6 }}>&#10003; {tip.title}</h4>
            <p style={{ color: '#aaa', fontSize: 13, lineHeight: 1.6 }}>{tip.text}</p>
          </div>
        ))}
      </div>

      <h3 style={{ color: '#fff', fontSize: 22, marginBottom: 20 }}>Popular Supplements</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
        <div className="mistake-card" style={{ flexDirection: 'column', textAlign: 'center' }}>
          <img src="//www.simplyfitness.com/cdn/shop/articles/AdobeStock_236741787_300x300.jpg" alt="Creatine"
            style={{ width: 120, height: 120, borderRadius: 60, objectFit: 'cover' }} />
          <div className="mistake-content" style={{ textAlign: 'center' }}>
            <h4 style={{ color: '#fff' }}>Creatine Monohydrate</h4>
            <p style={{ fontSize: 13, marginTop: 4 }}>The most researched supplement for strength and muscle gain. Improves ATP regeneration for more reps and faster recovery.</p>
          </div>
        </div>
        <div className="mistake-card" style={{ flexDirection: 'column', textAlign: 'center' }}>
          <img src="//www.simplyfitness.com/cdn/shop/articles/AdobeStock_75484531_300x300.jpeg" alt="Whey Protein"
            style={{ width: 120, height: 120, borderRadius: 60, objectFit: 'cover' }} />
          <div className="mistake-content" style={{ textAlign: 'center' }}>
            <h4 style={{ color: '#fff' }}>Whey & Casein Proteins</h4>
            <p style={{ fontSize: 13, marginTop: 4 }}>Whey is fast-digesting (ideal post-workout). Casein is slow-digesting (ideal before bed). Both support muscle protein synthesis.</p>
          </div>
        </div>
        <div className="mistake-card" style={{ flexDirection: 'column', textAlign: 'center' }}>
          <img src="//www.simplyfitness.com/cdn/shop/articles/AdobeStock_144334741_300x300.jpeg" alt="Amino Acids"
            style={{ width: 120, height: 120, borderRadius: 60, objectFit: 'cover' }} />
          <div className="mistake-content" style={{ textAlign: 'center' }}>
            <h4 style={{ color: '#fff' }}>EAAs & BCAAs</h4>
            <p style={{ fontSize: 13, marginTop: 4 }}>Essential amino acids (EAAs) and branched-chain amino acids (BCAAs) help reduce muscle breakdown and support recovery.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
