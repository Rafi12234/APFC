import { useEffect } from 'react'

// Observe stable section boundaries; animate only their headings once per page visit.
// Content stays visible without JavaScript or IntersectionObserver.
export function useSectionMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sections = Array.from(document.querySelectorAll('#main-content > section:not(.hero), #main-content > apfc-body-map, .apfc-footer'))
    const revealed = new Set()
    let observer
    function setup() {
      observer?.disconnect()
      observer = undefined
      if (preference.matches) {
        sections.forEach(section => revealed.add(section))
        return
      }
      observer = new IntersectionObserver((entries, source) => {
        if (source !== observer || preference.matches) return
        entries.forEach(entry => {
          if (!entry.isIntersecting || revealed.has(entry.target)) return
          revealed.add(entry.target)
          source.unobserve(entry.target)
          entry.target.classList.add('site-scroll-in')
        })
      }, { threshold: 0, rootMargin: '0px 0px -40px 0px' })
      sections.forEach(section => {
        if (!revealed.has(section)) observer.observe(section)
      })
    }
    setup()
    preference.addEventListener('change', setup)
    return () => {
      observer?.disconnect()
      observer = undefined
      preference.removeEventListener('change', setup)
      sections.forEach(section => section.classList.remove('site-scroll-in'))
    }
  }, [])
}
