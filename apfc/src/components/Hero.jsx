import { useEffect, useRef, useState } from 'react'
import { Arrow, PlaybackIcon } from './Icons.jsx'

const VIDEO_URL = 'https://res.cloudinary.com/oejkoyoi/video/upload/v1796207315/Untitled_video_7.mp4'
const POSTER_URL = 'https://res.cloudinary.com/oejkoyoi/video/upload/so_0,w_1600,q_auto,f_jpg/v1796207315/Untitled_video_7.jpg'
const APPOINTMENT_URL = 'mailto:apfc.gazipur@gmail.com?subject=Appointment%20enquiry%20%E2%80%94%20APFC'

export default function Hero() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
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

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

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
          onPlaying={() => { setPlaying(true); setReady(true) }}
          onPause={() => setPlaying(false)}
          onError={() => { setFailed(true); setPlaying(false) }}
        />
        <div className="hero-shade" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow reveal" style={{ '--delay': '80ms' }}>
            <span className="eyebrow-line" />
            Advanced Physiotherapy &amp; Fitness Care
          </div>
          <h1 id="hero-title">
            <span className="headline-mask"><span className="headline-line" style={{ '--delay': '150ms' }}>Life is made</span></span>
            <span className="headline-mask"><span className="headline-line headline-accent" style={{ '--delay': '300ms' }}>for movement.</span></span>
          </h1>
          <p className="hero-description reveal" style={{ '--delay': '470ms' }}>Personalized physiotherapy, rehabilitation and fitness care to help you move with greater confidence.</p>
          <div className="hero-actions reveal" style={{ '--delay': '620ms' }}>
            <a href={APPOINTMENT_URL} className="hero-cta">Request an appointment <Arrow /></a>
            <a className="hero-location" href="https://www.google.com/maps/search/?api=1&query=Advanced+Physiotherapy+and+Fitness+Care+Joydebpur+Gazipur" target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" width="19" height="22" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M18 10c0 6-8 12-8 12S2 16 2 10a8 8 0 1 1 16 0Z"/><circle cx="10" cy="10" r="2.6"/></svg>
              Visit us in Gazipur
            </a>
          </div>
        </div>

        <div className="hero-bottom reveal" style={{ '--delay': '780ms' }}>
          <div className="hero-services" aria-label="Our care areas">
            <span className="service-index">01 — CARE</span>
            <span className="service-name">Physiotherapy</span>
            <span className="service-divider" />
            <span className="service-name">Rehabilitation</span>
            <span className="service-divider" />
            <span className="service-name">Fitness &amp; wellness</span>
          </div>
          <div className="hero-controls">
            <span className="video-disclosure">AI-generated service illustrations</span>
            {!failed && <button type="button" className="video-toggle" aria-label={playing ? 'Pause background video' : 'Play background video'} onClick={togglePlayback}>
              <PlaybackIcon playing={playing} />
            </button>}
          </div>
        </div>
      </div>
    </section>
  )
}
