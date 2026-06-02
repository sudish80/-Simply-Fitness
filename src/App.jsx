import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ExerciseGuidesPage from './pages/ExerciseGuidesPage'
import ExerciseDetailPage from './pages/ExerciseDetailPage'
import DosDontsPage from './pages/DosDontsPage'
import CommonMistakesPage from './pages/CommonMistakesPage'
import ProgramsPage from './pages/ProgramsPage'
import BlogPage from './pages/BlogPage'
import NutritionPage from './pages/NutritionPage'
import EquipmentPage from './pages/EquipmentPage'

export default function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/exercises" element={<ExerciseGuidesPage />} />
          <Route path="/exercise/:id" element={<ExerciseDetailPage />} />
          <Route path="/dos-donts" element={<DosDontsPage />} />
          <Route path="/mistakes" element={<CommonMistakesPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/nutrition" element={<NutritionPage />} />
          <Route path="/equipment" element={<EquipmentPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}
