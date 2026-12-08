import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Icons.jsx'

const VIDEO_URL = 'https://res.cloudinary.com/oejkoyoi/video/upload/v1796207315/Untitled_video_7.mp4'
const POSTER_URL = 'https://res.cloudinary.com/oejkoyoi/video/upload/so_0,w_1600,q_auto,f_jpg/v1796207315/Untitled_video_7.jpg'
const APPOINTMENT_URL = '#contact'

export default function Hero({ lang = 'en' }) {
  const bn = lang === 'bn'
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    function respectMotion() {
      if (motion.matches) video.pause()
      else video.play().catch(() => {})
    }
    respectMotion()
    motion.addEventListener('change', respectMotion)
    return () => motion.removeEventListener('change', respectMotion)
  }, [])

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <div className="hero-poster" style={{ backgroundImage: 'url("' + POSTER_URL + '")' }} />
        <video
          ref={videoRef}
          className={ready && !failed ? 'hero-video is-ready' : 'hero-video'}
          src={VIDEO_URL}
          poster={POSTER_URL}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setReady(true)}
          onError={() => setFailed(true)}
        />
        <div className="hero-shade" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow reveal" style={{ '--delay': '80ms' }}>
            <span className="eyebrow-line" />
            {bn ? 'অ্যাডভান্সড ফিজিওথেরাপি ও ফিটনেস কেয়ার' : 'Advanced Physiotherapy & Fitness Care'}
          </div>
          <h1 id="hero-title">
            <span className="headline-mask"><span className="headline-line" style={{ '--delay': '150ms' }}>{bn ? 'জীবন মানেই' : 'Life is made'}</span></span>
            <span className="headline-mask"><span className="headline-line headline-accent" style={{ '--delay': '300ms' }}>{bn ? 'চলতে থাকা।' : 'for movement.'}</span></span>
          </h1>
          <p className="hero-description reveal" style={{ '--delay': '470ms' }}>{bn ? 'আত্মবিশ্বাসের সঙ্গে চলাফেরার জন্য ব্যক্তিকেন্দ্রিক ফিজিওথেরাপি, পুনর্বাসন ও ফিটনেস সেবা।' : 'Personalized physiotherapy, rehabilitation and fitness care to help you move with greater confidence.'}</p>
          <div className="hero-actions reveal" style={{ '--delay': '620ms' }}>
            <a href={APPOINTMENT_URL} className="hero-cta">{bn ? 'অ্যাপয়েন্টমেন্টের অনুরোধ' : 'Request an appointment'} <Arrow /></a>
            <a className="hero-location" href="https://www.google.com/maps/search/?api=1&query=Advanced+Physiotherapy+and+Fitness+Care+Joydebpur+Gazipur" target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" width="19" height="22" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M18 10c0 6-8 12-8 12S2 16 2 10a8 8 0 1 1 16 0Z"/><circle cx="10" cy="10" r="2.6"/></svg>
              {bn ? 'গাজীপুরে আমাদের ঠিকানা' : 'Visit us in Gazipur'}
            </a>
          </div>
        </div>

        <div className="hero-bottom reveal" style={{ '--delay': '780ms' }}>
          <div className="hero-services" aria-label="Our care areas">
            <span className="service-index">01 — CARE</span>
            <span className="service-name">{bn ? 'ফিজিওথেরাপি' : 'Physiotherapy'}</span>
            <span className="service-divider" />
            <span className="service-name">{bn ? 'পুনর্বাসন' : 'Rehabilitation'}</span>
            <span className="service-divider" />
            <span className="service-name">{bn ? 'ফিটনেস ও সুস্থতা' : 'Fitness & wellness'}</span>
          </div>
          <div className="hero-controls">
            <span className="video-disclosure">{bn ? 'এআই-নির্মিত সেবার চিত্র' : 'AI-generated service illustrations'}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
