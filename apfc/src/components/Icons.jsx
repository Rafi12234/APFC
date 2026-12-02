export function Arrow({ diagonal = true }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {diagonal ? <path d="M6 18 18 6M7 6h11v11" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
  </svg>
}

export function MenuIcon({ open }) {
  return <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    {open ? <path d="m5 5 16 16M21 5 5 21" /> : <path d="M4 8h18M4 18h18" />}
  </svg>
}

export function PlaybackIcon({ playing }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
    {playing ? <path d="M5 4h3v12H5zm7 0h3v12h-3z" /> : <path d="m6 3 11 7-11 7z" />}
  </svg>
}
