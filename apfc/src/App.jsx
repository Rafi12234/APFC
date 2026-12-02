import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
      </main>
    </>
  )
}
