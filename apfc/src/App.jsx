import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Conditions from './components/Conditions.jsx'
import ClinicalTeam from './components/ClinicalTeam.jsx'
import Footer from './components/Footer.jsx'
import CareSections, { ClinicInfo } from './components/CareSections.jsx'
import AnatomyExplorer from './components/AnatomyExplorer.jsx'
import './App.css'
import './components/SiteMotion.css'
import { useSectionMotion } from './components/useSectionMotion.js'

export default function App() {
  const [lang, setLang] = useState('en')
  useSectionMotion()
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  return (
    <>
      <a className="skip-link" href="#main-content">{lang === 'bn' ? 'মূল বিষয়বস্তুতে যান' : 'Skip to content'}</a>
      <div className="apfc-page">
        <Navbar lang={lang} />
        <main id="main-content">
          <Hero lang={lang} />
          <ClinicInfo lang={lang} setLang={setLang} />
          <AnatomyExplorer lang={lang} />
          <About lang={lang} />
          <Services lang={lang} />
          <Conditions lang={lang} />
          <ClinicalTeam lang={lang}>
            <CareSections lang={lang} />
          </ClinicalTeam>
        </main>
        <Footer lang={lang} />
      </div>
    </>
  )
}
