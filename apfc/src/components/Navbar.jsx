import { useEffect, useRef, useState } from 'react'
import { Arrow, MenuIcon } from './Icons.jsx'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Specialists', href: '#specialists' },
  { label: 'Contact', href: '#contact' },
]

const appointmentUrl = '#contact'

export default function Navbar({ lang = 'en', setLang }) {
  const bn = lang === 'bn'
  const labels = { Home:'হোম', About:'পরিচিতি', Services:'সেবাসমূহ', Specialists:'বিশেষজ্ঞ', Contact:'যোগাযোগ' }
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    function closeOutside(event) {
      if (!navRef.current?.contains(event.target)) setOpen(false)
    }
    function closeOnDesktop(event) {
      if (event.matches) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1060px)')
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  function renderLink(link) {
    return link.future ? (
      <span className="nav-link nav-link--pending" aria-disabled="true" title="This section will be added soon">{bn ? labels[link.label] : link.label}</span>
    ) : (
      <a className="nav-link" href={link.href} aria-current={link.href === '#home' ? 'page' : undefined} onClick={() => setOpen(false)}>{bn ? labels[link.label] : link.label}</a>
    )
  }

  return (
    <header className="site-header" ref={navRef}>
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="APFC home" onClick={() => setOpen(false)}>
          <span className="brand-symbol" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <path d="M9 32C13 13 26 7 39 8C37 23 27 34 9 32Z" stroke="currentColor" strokeWidth="1.6"/>
              <path d="M8 39C15 25 24 20 37 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M18 27L15 19M24 22L30 23M29 17L27 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="12" cy="10" r="3" fill="currentColor"/>
            </svg>
          </span>
          <span className="brand-type">
            <span className="brand-name">APFC<span>.</span></span>
            <span className="brand-caption">Physiotherapy &amp; Fitness Care</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(link => <div key={link.label}>{renderLink(link)}</div>)}
        </nav>
        <div className="nav-actions">
          <div className="nav-language" data-lang={lang} role="group" aria-label={bn ? 'ওয়েবসাইটের ভাষা' : 'Website language'}>
            <span className="nav-language-indicator" aria-hidden="true" />
            <button type="button" lang="en" aria-label="English" aria-pressed={!bn} onClick={() => setLang('en')}>EN</button>
            <button type="button" lang="bn" aria-label="বাংলা" aria-pressed={bn} onClick={() => setLang('bn')}>বাংলা</button>
          </div>
          <a className="nav-appointment" href={appointmentUrl}>{bn ? 'অ্যাপয়েন্টমেন্ট' : 'Book a visit'} <Arrow /></a>
          <button type="button" className="menu-toggle" ref={toggleRef} aria-label={open ? (bn ? 'মেনু বন্ধ করুন' : 'Close menu') : (bn ? 'মেনু খুলুন' : 'Open menu')} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>
            <MenuIcon open={open} />
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        {links.map(link => <div key={link.label}>{renderLink(link)}</div>)}
        <a className="mobile-appointment" href={appointmentUrl} onClick={() => setOpen(false)}>{bn ? 'অ্যাপয়েন্টমেন্ট' : 'Book a visit'} <Arrow /></a>
      </nav>
    </header>
  )
}
