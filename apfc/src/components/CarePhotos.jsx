import { useState } from 'react'

export function CarePhoto({photo, alt='', eager=false}) {
  const [failed,setFailed]=useState(false)
  return failed ? <span className="care-photo-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined}><span aria-hidden="true">{photo.description}</span><small>Photo unavailable</small></span> :
    <img className="care-stock-photo" src={photo.url} alt={alt} loading={eager?'eager':'lazy'} decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>
}
