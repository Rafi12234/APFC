import { useEffect } from 'react'

// Content stays visible without JavaScript or IntersectionObserver.
export function useSectionMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)')
    const sections=Array.from(document.querySelectorAll('#main-content > section:not(.hero), #main-content > apfc-body-map, .apfc-footer'))
    let observer
    function setup() {
      observer?.disconnect()
      sections.forEach(section=>section.classList.remove('site-scroll-in'))
      if (preference.matches) return
      observer=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if (entry.isIntersecting) entry.target.classList.add('site-scroll-in')
          else entry.target.classList.remove('site-scroll-in')
        })
      },{threshold:0,rootMargin:'-5% 0px -9% 0px'})
      sections.forEach(section=>observer.observe(section))
    }
    setup()
    preference.addEventListener('change',setup)
    return ()=>{
      observer?.disconnect()
      preference.removeEventListener('change',setup)
      sections.forEach(section=>section.classList.remove('site-scroll-in'))
    }
  },[])
}
