import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Conditions from './components/Conditions.jsx'
import ClinicalTeam from './components/ClinicalTeam.jsx'
import Footer from './components/Footer.jsx'
import './components/body-map.js'
import './App.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <apfc-body-map id="body-map" />
        <About />
        <Services />
        <Conditions />
        <ClinicalTeam />
      </main>
      <Footer />
    </>
  )
}
