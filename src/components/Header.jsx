import { Link } from 'react-router-dom'
const LOGO = '//www.simplyfitness.com/cdn/shop/t/17/assets/logo-simplyfitness.svg'

export default function Header() {
  return (
    <header className="header">
      <Link to="/"><img src={LOGO} alt="Simply Fitness" className="header-logo" /></Link>
      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/exercises">Exercises</Link>
        <Link to="/dos-donts">Do's & Don'ts</Link>
        <Link to="/mistakes">Mistakes</Link>
        <Link to="/programs">Programs</Link>
        <Link to="/equipment">Equipment</Link>
        <Link to="/nutrition">Nutrition</Link>
        <Link to="/blog">Blog</Link>
      </nav>
    </header>
  )
}
