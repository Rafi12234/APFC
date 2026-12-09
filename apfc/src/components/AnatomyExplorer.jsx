import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Icons.jsx'
import { regions, meshName, textFor } from './anatomyRegions.js'
import { mountAnatomy } from './anatomyEngine.js'
import './AnatomyExplorer.css'

const layers=[['surface',['Muscles','পেশি']],['deep',['Deep muscles','গভীর পেশি']],['skeleton',['Skeleton','কঙ্কাল']]]
const license='https://github.com/Charleeh/ecorche'
export default function AnatomyExplorer({lang='en'}){
  const t=pair=>textFor(pair,lang)
  const host=useRef(null),overlay=useRef(null),engine=useRef(null),actions=useRef({})
  const [regionId,setRegionId]=useState(null),[side,setSide]=useState('left'),[point,setPoint]=useState(null),[layer,setLayer]=useState('surface')
  const [status,setStatus]=useState('idle'),[progress,setProgress]=useState(null),[count,setCount]=useState(0),[attempt,setAttempt]=useState(0)
  const [picked,setPicked]=useState(null)
  const region=regions.find(item=>item.id===regionId)
  const selected=region?.points[point]
  const ready=status==='ready'
  const view=useRef(null)
  function chooseRegion(id,whichSide=side){
    setRegionId(id);setSide(whichSide);setPoint(null);setPicked(null);setLayer('surface')
    engine.current?.focusRegion(id,whichSide)
  }
  function choosePoint(index){
    if(!region)return
    setPoint(index);setPicked(null);setLayer(region.points[index][2])
    engine.current?.focusPoint(region,index,side)
  }
  function chooseSide(value){
    if(region){chooseRegion(region.id,value)}
    else setSide(value)
  }
  function reset(){setRegionId(null);setPoint(null);setPicked(null);setLayer('surface');engine.current?.reset()}
  function changeLayer(value){setLayer(value);setPoint(null);setPicked(null);engine.current?.setLayer(value,true)}
  // Latest React actions are used by the imperative WebGL event handlers.
  useEffect(()=>{actions.current={region:chooseRegion,point:choosePoint,structure:(name,type)=>{setPoint(null);setPicked({name,type})}}})
  useEffect(()=>{
    const node=view.current
    if(!node)return
    let started=false
    const controller=new AbortController()
    let observer
    function start(){
      if(started||controller.signal.aborted)return
      started=true;observer?.disconnect()
      setStatus('loading');setProgress(null)
      mountAnatomy(host.current,overlay.current,{
        progress:setProgress,
        ready:setCount,
        error:()=>setStatus('error'),
        region:(id,whichSide)=>actions.current.region?.(id,whichSide),
        point:index=>actions.current.point?.(index),
        structure:(name,type)=>actions.current.structure?.(name,type),
      },controller.signal).then(value=>{
        if(controller.signal.aborted){value?.dispose();return}
        engine.current=value
        if(value)setStatus('ready')
      }).catch(()=>{if(!controller.signal.aborted)setStatus('error')})
    }
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))start()},{rootMargin:'250px'})
      observer.observe(node)
    }else start()
    return()=>{observer?.disconnect();controller.abort();engine.current=null}
  },[attempt])
  const markers=region?region.points.map((p,index)=>({key:'p'+index,label:p[0],index,selected:point===index})):regions.map(r=>({key:r.id,label:r.name,id:r.id}))
  useEffect(()=>{
    if(!ready||!engine.current)return
    const api=engine.current
    api.setMarkers(region?region.points.map((p,index)=>({key:'p'+index,position:()=>api.anchor(meshName(p[1],side),p[4])})):regions.map(r=>({key:r.id,position:()=>api.regionAnchor(r,side)})))
  },[ready,region,side])
  // Restore requested selection when the deferred model finishes downloading.
  useEffect(()=>{
    if(!ready||!engine.current)return
    if(region){engine.current.focusRegion(region.id,side);if(point!==null)engine.current.focusPoint(region,point,side);else engine.current.setLayer(layer)}
    else engine.current.setLayer(layer)
    // Run on readiness only; regular state changes drive the scene via event handlers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[ready])
  return <section className="anatomy-section" id="body-map" aria-labelledby="anatomy-title">
    <div className="anatomy-heading"><div><p className="anatomy-kicker">{t(['06 / Interactive anatomy','০৬ / ইন্টারঅ্যাকটিভ অ্যানাটমি'])}</p><h2 id="anatomy-title">{t(['Explore the','ঘুরে দেখুন'])} <em>{t(['human body.','মানবদেহ।'])}</em></h2></div><p>{t(['Select a region, rotate the model and zoom into individual bones and muscles. Explore locations to discuss with your physiotherapist.','অংশ নির্বাচন, মডেল ঘোরানো এবং হাড় ও পেশির বিস্তারিত দেখুন। ফিজিওথেরাপিস্টের সঙ্গে আলোচনার স্থানগুলো জানুন।'])}</p></div>
    <div className="anatomy-layout">
      <div className="anatomy-viewer" ref={view}>
        <div className="anatomy-toolbar"><div><span className="anatomy-live-dot"/>{t(['3D ANATOMY EXPLORER','থ্রিডি অ্যানাটমি এক্সপ্লোরার'])}</div><button type="button" onClick={reset}>{t(['Full body','সম্পূর্ণ শরীর'])} ↺</button></div>
        <div className="anatomy-layer" role="group" aria-label={t(['Anatomical layers','অ্যানাটমির স্তর'])}>{layers.map(([value,label])=><button type="button" key={value} aria-pressed={layer===value} onClick={()=>changeLayer(value)}>{t(label)}</button>)}</div>
        <div className="anatomy-stage">
          <div ref={host} className="anatomy-renderer"/>
          <div ref={overlay} className="anatomy-overlay">{ready&&markers.map(marker=><button type="button" className={'anatomy-hotspot '+(marker.selected?'is-selected':'')} data-hotspot={marker.key} key={marker.key} onClick={()=>region?choosePoint(marker.index):chooseRegion(marker.id)} aria-label={t(marker.label)} title={t(marker.label)}><span className="anatomy-pin"/><span className="anatomy-pin-label">{region?marker.index+1:t(marker.label)}</span></button>)}</div>
          {!ready&&<div className="anatomy-load" role="status"><span className={status==='error'?'anatomy-load-symbol':'anatomy-load-spinner'}>{status==='error'?'!':''}</span><strong>{status==='error'?t(['3D viewer unavailable','থ্রিডি ভিউয়ার পাওয়া যাচ্ছে না']):t(['Loading detailed anatomy','বিস্তারিত অ্যানাটমি লোড হচ্ছে'])}</strong><p>{status==='error'?t(['Check your connection or WebGL support. Region descriptions are still available.','ইন্টারনেট বা WebGL সমর্থন পরীক্ষা করুন। অংশের বিবরণ পড়া যাবে।']):t(['Loading the open-source model (about 5.7 MB).','ওপেন-সোর্স মডেল লোড হচ্ছে (প্রায় ৫.৭ এমবি)।'])}</p>{progress!==null&&status==='loading'&&<progress max="100" value={progress}/>}{status==='error'&&<button type="button" onClick={()=>{setStatus('idle');setAttempt(n=>n+1)}}>{t(['Retry 3D viewer','আবার চেষ্টা করুন'])}</button>}</div>}
          <div className="anatomy-orbit"><button type="button" disabled={!ready} onClick={()=>engine.current?.rotate(0)}>{t(['Front','সামনে'])}</button><button type="button" disabled={!ready} onClick={()=>engine.current?.rotate(Math.PI)}>{t(['Back','পেছনে'])}</button></div>
        </div>
        <div className="anatomy-viewer-bottom"><span>{t(['Drag to rotate · Scroll / pinch to zoom','ঘোরাতে টানুন · জুম করতে স্ক্রল / পিঞ্চ করুন'])}</span>{ready&&<span>{count} {t(['meshes','মেশ'])}</span>}</div>
      </div>
      <div className="anatomy-details">
        <div className="anatomy-detail-top"><p className="anatomy-kicker">{region?t(['Selected body region','নির্বাচিত অংশ']):t(['Choose a body region','শরীরের অংশ বেছে নিন'])}</p><div className="anatomy-side" role="group" aria-label={t(['Body side','শরীরের দিক'])}><button type="button" aria-pressed={side==='left'} onClick={()=>chooseSide('left')}>{t(['Left','বাম'])}</button><button type="button" aria-pressed={side==='right'} onClick={()=>chooseSide('right')}>{t(['Right','ডান'])}</button></div></div>
        <div className="anatomy-region-grid">{regions.map(item=><button type="button" key={item.id} className="anatomy-region" aria-pressed={regionId===item.id} onClick={()=>chooseRegion(item.id)}>{t(item.name)} <Arrow diagonal={false}/></button>)}</div>
        {region?<div className="anatomy-region-detail" key={region.id}>
          <h3>{t(region.name)} <em>{region.focus==='midline'?'':side==='left'?t(['Left','বাম']):t(['Right','ডান'])}</em></h3>
          <p>{t(['Explore the marked anatomical locations. Select a point to highlight its structure and change the visible layer.','চিহ্নিত অ্যানাটমির স্থানগুলো দেখুন। একটি পয়েন্ট বেছে নিলে গঠনটি হাইলাইট ও দৃশ্যমান স্তর বদলাবে।'])}</p>
          <div className="anatomy-point-list">{region.points.map((p,index)=><button key={p[1]} type="button" aria-pressed={point===index} onClick={()=>choosePoint(index)}><span className="anatomy-point-number">{String(index+1).padStart(2,'0')}</span><span><strong>{t(p[0])}</strong><small>{t(layers.find(l=>l[0]===p[2])[1])}</small></span><Arrow/></button>)}</div>
          {selected&&<article className="anatomy-selection" aria-live="polite" key={selected[1]}><p className="anatomy-kicker">{t(['Highlighted structure','হাইলাইট করা গঠন'])}</p><h4>{t(selected[0])}</h4><p>{t(selected[3])}</p><small lang="en">{meshName(selected[1],side)}</small></article>}
          {picked&&<article className="anatomy-selection" aria-live="polite"><p className="anatomy-kicker">{t(['Selected mesh','নির্বাচিত মেশ'])}</p><h4 lang="en">{picked.name}</h4><p lang="en">{picked.type}</p></article>}
        </div>:<div className="anatomy-welcome"><span className="anatomy-welcome-icon">◎</span><h3>{t(['Start with a region.','একটি অংশ দিয়ে শুরু করুন।'])}</h3><p>{t(['Choose a label on the body or use the buttons above to explore detailed anatomical locations.','শরীরের লেবেল বা ওপরের বাটন থেকে বিস্তারিত স্থান বেছে নিন।'])}</p></div>}
        <div className="anatomy-disclaimer">{t(['Educational reference, not a diagnosis or a map of your personal pain. Actual causes and treatment require clinical assessment.','শিক্ষামূলক রেফারেন্স, রোগ নির্ণয় বা ব্যক্তিগত ব্যথার মানচিত্র নয়। প্রকৃত কারণ ও চিকিৎসার জন্য মূল্যায়ন প্রয়োজন।'])}</div>
        <button type="button" className="team-primary anatomy-book" onClick={()=>window.dispatchEvent(new CustomEvent('apfc:appointment',{detail:{service:'Physiotherapy'}}))}>{t(['Discuss with a physiotherapist','ফিজিওথেরাপিস্টের সঙ্গে আলোচনা করুন'])} <Arrow/></button>
      </div>
    </div>
    <p className="anatomy-credit">{t(['Model: adult male anatomical reference (bones and muscles; no nerves or organs).','মডেল: প্রাপ্তবয়স্ক পুরুষের অ্যানাটমি রেফারেন্স (হাড় ও পেশি; স্নায়ু বা অঙ্গ নেই)।'])} <a href={license} target="_blank" rel="noopener noreferrer">Écorché</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · BodyParts3D © DBCLS (CC BY 4.0), Z-Anatomy by Gauthier Kervyn (CC BY-SA 4.0).</p>
  </section>
}
