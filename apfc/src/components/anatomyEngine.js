// Independent APFC renderer using the licensed, version-pinned Anatomy Explorer geometry.
// Upstream asset credits: apfc/ANATOMY_ATTRIBUTION.md.
import { regions, meshName } from './anatomyRegions.js'

const CDN='https://esm.sh/three@0.180.0'
const BASE='https://raw.githubusercontent.com/ArianArsenal/anatomy-explorer/8375d6ce7fec36e677c0eda66cae829ba55a4717/public/models/'
const FILES={skeleton:3725408,arteries:1734356,veins:904764,muscles:4003932,nerves:2666148}
const TOTAL=Object.values(FILES).reduce((a,b)=>a+b,0)
const PALETTE={skin:0xc99679,nail:0xe8c9b9,hair:0x493427,bone:0xe9dcc2,tooth:0xf6eee0,tooth_root:0xd7c3a5,cartilage:0xc8d8d2,tendon:0xe8e1d0,muscle:0xa5413d,artery:0xb82e36,vein:0x4760ad,nerve:0xf1d9a0,brain:0xd5a29b,brain_white:0xe8dac9,eye:0xf3ede4,iris:0x594635,cornea:0xe7eeeb,fat:0xe3be79,heart:0x9c3739,lung:0xdba4a2,liver:0x783f3b,kidney:0x8c4444,organ:0xc08c7f}
const VISIBLE_LAYERS=new Set(['skeleton','arteries','veins'])
const displayName=name=>name.replace(/\.([lr])$/,(_,s)=>s==='l'?' (left)':' (right)')
// Upstream circulation file names and several vessel names do not consistently agree.
// Keep both sets together and classify explicit vessel names for color rather than asserting one file is purely arterial.
function tissueFor(layer,kind,name){
  if(layer==='arteries'||layer==='veins'){
    if(/\bvein\b|\bvenous\b|\bvena\b/i.test(name))return 'vein'
    if(/\bartery\b|\barterial\b|\baorta\b|pulmonary trunk/i.test(name))return 'artery'
    return 'vessel'
  }
  return kind||({skeleton:'bone',muscles:'muscle',nerves:'nerve',skin:'skin',organs:'organ'}[layer]||'organ')
}
async function dependencies(){
  const [THREE,loader,orbit,decoder]=await Promise.all([
    import(/* @vite-ignore */ CDN),
    import(/* @vite-ignore */ CDN+'/examples/jsm/loaders/GLTFLoader.js'),
    import(/* @vite-ignore */ CDN+'/examples/jsm/controls/OrbitControls.js'),
    import(/* @vite-ignore */ CDN+'/examples/jsm/libs/meshopt_decoder.module.js')
  ])
  return {THREE,GLTFLoader:loader.GLTFLoader,OrbitControls:orbit.OrbitControls,MeshoptDecoder:decoder.MeshoptDecoder}
}

export async function mountAnatomy(host,overlay,callbacks,signal){
  const {THREE,GLTFLoader,OrbitControls,MeshoptDecoder}=await dependencies()
  if(signal.aborted)return null
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))
  renderer.outputColorSpace=THREE.SRGBColorSpace
  renderer.toneMapping=THREE.AgXToneMapping
  renderer.toneMappingExposure=1.18
  const canvas=renderer.domElement
  canvas.className='anatomy-canvas'
  canvas.setAttribute('aria-label','Interactive educational anatomy. Use the region buttons for keyboard access.')
  host.appendChild(canvas)
  const tooltip=document.createElement('div');tooltip.className='anatomy-mesh-tooltip';tooltip.setAttribute('aria-hidden','true');host.appendChild(tooltip)
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.005,40),root=new THREE.Group()
  scene.add(root)
  camera.position.set(0,1,4.1)
  const controls=new OrbitControls(camera,canvas)
  controls.target.set(0,1,0);controls.enableDamping=true;controls.dampingFactor=.095;controls.minDistance=.12;controls.maxDistance=7;controls.update()
  scene.add(new THREE.HemisphereLight(0xf8f5e9,0x283c34,1.5))
  for(const [color,intensity,position] of [[0xfff0de,2.5,[3,5,4]],[0xcceaff,1.7,[-3,2,-4]],[0xffe8d3,.8,[-4,1,3]]]){
    const light=new THREE.DirectionalLight(color,intensity);light.position.set(...position);scene.add(light)
  }
  const batches=[],parts=new Map(),temporary=new Set(),markerCache=new Map(),pointCache=new Map()
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(),projected=new THREE.Vector3(),spherical=new THREE.Spherical()
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  let disposed=false,ready=false,frame=0,transition=null,dirty=true,width=1,height=1,visible=true
  let selected=null,regionId=null,side='left',markers=[],downAt=null,lastHover=0,pendingPoint=null
  let resizeObserver,viewObserver
  function request(){dirty=true;if(!disposed&&visible&&!frame)frame=requestAnimationFrame(draw)}
  function resize(){width=Math.max(1,host.clientWidth);height=Math.max(1,host.clientHeight);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();request()}
  function dispose(){
    if(disposed)return
    disposed=true;cancelAnimationFrame(frame);frame=0
    resizeObserver?.disconnect();viewObserver?.disconnect();controls.removeEventListener('change',request);controls.dispose()
    canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointermove',hover);canvas.removeEventListener('pointerleave',hideTooltip);canvas.removeEventListener('wheel',wheel,true);canvas.removeEventListener('webglcontextlost',lost)
    temporary.forEach(g=>g.dispose())
    for(const b of batches){b.material.dispose();b.dispose()}
    renderer.dispose();canvas.remove();tooltip.remove()
  }
  function lost(event){event.preventDefault();callbacks.error('WebGL context lost');dispose()}
  function wheel(event){if(!event.ctrlKey&&!event.metaKey){event.stopImmediatePropagation();return}}
  function hideTooltip(){tooltip.style.display='none'}
  controls.addEventListener('change',request)
  canvas.addEventListener('wheel',wheel,{capture:true,passive:true})
  canvas.addEventListener('webglcontextlost',lost)
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointermove',hover);canvas.addEventListener('pointerleave',hideTooltip)
  signal.addEventListener('abort',dispose,{once:true})
  resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);resize()
  if('IntersectionObserver' in window){viewObserver=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(visible)request()});viewObserver.observe(host)}
  function fit(h){return h/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2))*Math.max(1,.78/camera.aspect)}
  function anchor(name,fraction=[.5,.5,.5]){
    const part=parts.get(name);if(!part)return null
    const key=name+':'+fraction.join(',')
    if(!markerCache.has(key))markerCache.set(key,new THREE.Vector3(...fraction.map((v,i)=>THREE.MathUtils.lerp(part.box.min.getComponent(i),part.box.max.getComponent(i),v))))
    return markerCache.get(key)
  }
  function regionAnchor(region,whichSide){return anchor(meshName(region.anchor,whichSide),region.anchorFrac)||new THREE.Vector3(0,1,0)}
  function pointAnchor(region,index,whichSide){
    const p=region.points[index],name=meshName(p[1],whichSide)
    return pointCache.get(region.id+':'+index+':'+whichSide)||anchor(name,p[4]||undefined)
  }
  function angleFor(region,whichSide){return region.focus==='midline'?region.angle:region.angle*(whichSide==='left'?1:-1)}
  function move(target,dist,angle){
    const from=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
    const delta=Math.atan2(Math.sin(angle-from.theta),Math.cos(angle-from.theta))
    transition={start:performance.now(),duration:motion.matches?0:1100,from:controls.target.clone(),to:target.clone(),radius:from.radius,endRadius:THREE.MathUtils.clamp(dist,controls.minDistance,controls.maxDistance),phi:from.phi,theta:from.theta,delta}
    controls.enableDamping=false;controls.enabled=false;hideTooltip();request()
  }
  function moveCamera(target,h,angle){move(target,fit(h),angle)}
  const gold=new THREE.Color(0xffd16b)
  function refresh(){
    for(const batch of batches){
      const {layer,records}=batch.userData
      const baseVisible=VISIBLE_LAYERS.has(layer)
      batch.visible=baseVisible||records.some(r=>r.name===selected)
      for(const r of records){
        const active=r.name===selected
        batch.setVisibleAt(r.instanceId,baseVisible||active)
        batch.setColorAt(r.instanceId,active?gold:r.color)
      }
    }
    request()
  }
  function reset(){pendingPoint=null;regionId=null;selected=null;refresh();if(ready)moveCamera(new THREE.Vector3(0,1,0),2.24,0)}
  function focusRegion(id,whichSide){
    pendingPoint=null;regionId=id;side=whichSide
    const region=regions.find(r=>r.id===id)
    selected=region?meshName(region.anchor,side):null
    refresh()
    if(region&&ready)moveCamera(regionAnchor(region,side),region.height,angleFor(region,side))
  }
  function focusPoint(region,index,whichSide){
    const p=region.points[index];if(!p)return
    selected=meshName(p[1],whichSide);refresh()
    const target=pointAnchor(region,index,whichSide)
    pendingPoint=target?null:{region,index,whichSide,name:selected}
    if(ready&&target)moveCamera(target,Math.max(.26,region.height*.88),angleFor(region,whichSide))
  }
  function focusPicked(record,hit,region){
    pendingPoint=null;selected=record.name;refresh()
    const angle=region?angleFor(region,side):new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)).theta
    moveCamera(hit.point,Math.max(.26,region?region.height*.88:.45),angle)
    callbacks.structure(displayName(record.name),record.layer)
  }
  function setMarkers(next){markers=next;request()}
  function updateMarkers(){
    for(const marker of markers){
      const el=overlay.querySelector('[data-hotspot="'+marker.key+'"]');if(!el)continue
      const target=marker.position?.();if(!target){el.style.visibility='hidden';continue}
      projected.copy(target).project(camera)
      const inside=projected.z>-1&&projected.z<1&&Math.abs(projected.x)<1.04&&Math.abs(projected.y)<1.04
      el.style.visibility=inside?'visible':'hidden'
      el.style.left=((projected.x+1)*width/2)+'px';el.style.top=((1-projected.y)*height/2)+'px'
    }
  }
  function draw(now){
    frame=0;if(disposed||!visible)return
    const wasDirty=dirty;dirty=false
    if(transition){
      const p=transition.duration?Math.min(1,(now-transition.start)/transition.duration):1
      const e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2
      controls.target.lerpVectors(transition.from,transition.to,e)
      spherical.set(THREE.MathUtils.lerp(transition.radius,transition.endRadius,e),THREE.MathUtils.lerp(transition.phi,Math.PI/2-.05,e),transition.theta+transition.delta*e)
      camera.position.setFromSpherical(spherical).add(controls.target);camera.lookAt(controls.target)
      if(p===1){transition=null;controls.enabled=true;controls.enableDamping=true}
    }
    const moving=controls.update()
    if(wasDirty||moving||transition||dirty){renderer.render(scene,camera);if(ready)updateMarkers()}
    if((moving||transition||dirty)&&!frame)frame=requestAnimationFrame(draw)
  }
  function pick(event){
    if(!ready||transition)return null
    const rect=canvas.getBoundingClientRect()
    pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1)
    raycaster.setFromCamera(pointer,camera)
    const hits=raycaster.intersectObjects(batches.filter(b=>b.visible),false)
    for(const hit of hits){
      const record=hit.object.userData.recordsById.get(hit.batchId)
      if(record&&hit.object.getVisibleAt(hit.batchId))return {record,hit}
    }
    return null
  }
  function down(event){downAt={x:event.clientX,y:event.clientY};hideTooltip()}
  function up(event){
    if(!downAt)return
    const delta=Math.hypot(event.clientX-downAt.x,event.clientY-downAt.y);downAt=null
    if(delta>6)return
    const result=pick(event);if(!result)return
    const {record,hit}=result,name=record.name
    if(regionId){
      const region=regions.find(r=>r.id===regionId)
      const index=region?.points.findIndex(p=>meshName(p[1],side)===name)
      if(index>=0){callbacks.point(index);return}
      focusPicked(record,hit,region);return
    }
    const whichSide=name.endsWith('.l')?'left':name.endsWith('.r')?'right':hit.point.x>=0?'left':'right'
    const nearest=regions.map(region=>({region,distance:regionAnchor(region,whichSide).distanceToSquared(hit.point)})).sort((a,b)=>a.distance-b.distance)[0]
    if(nearest)callbacks.region(nearest.region.id,whichSide)
    focusPicked(record,hit,nearest?.region)
  }
  function hover(event){
    if(event.pointerType!=='mouse'||event.buttons||transition||!ready){hideTooltip();return}
    const now=performance.now();if(now-lastHover<120)return;lastHover=now
    const result=pick(event);if(!result){hideTooltip();return}
    const rect=host.getBoundingClientRect();tooltip.textContent=displayName(result.record.name);tooltip.style.display='block'
    tooltip.style.left=Math.max(4,Math.min(width-tooltip.offsetWidth-4,event.clientX-rect.left+12))+'px'
    tooltip.style.top=Math.max(4,Math.min(height-tooltip.offsetHeight-4,event.clientY-rect.top+12))+'px'
  }
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const loaded={}
  const entries=[]
  // Copy quantized position/normal attributes through their accessors before world transforms.
  function bake(mesh){
    const src=mesh.geometry,p=src.attributes.position,n=src.attributes.normal
    const geo=new THREE.BufferGeometry(),positions=new Float32Array(p.count*3),normals=new Float32Array(p.count*3)
    for(let i=0;i<p.count;i++){positions.set([p.getX(i),p.getY(i),p.getZ(i)],i*3);if(n)normals.set([n.getX(i),n.getY(i),n.getZ(i)],i*3)}
    geo.setAttribute('position',new THREE.BufferAttribute(positions,3))
    if(n)geo.setAttribute('normal',new THREE.BufferAttribute(normals,3))
    geo.setIndex(src.index?Array.from(src.index.array):Array.from({length:p.count},(_,i)=>i))
    geo.applyMatrix4(mesh.matrixWorld);if(!n)geo.computeVertexNormals();geo.computeBoundingBox()
    temporary.add(geo);return geo
  }
  async function loadLayer(layer){
    const gltf=await loader.loadAsync(BASE+layer+'.glb',event=>{
      loaded[layer]=Math.min(FILES[layer],event.loaded)
      if(!disposed)callbacks.progress(Math.min(98,Math.round(Object.values(loaded).reduce((a,b)=>a+b,0)/TOTAL*100)))
    })
    loaded[layer]=FILES[layer]
    if(!disposed)callbacks.progress(Math.min(98,Math.round(Object.values(loaded).reduce((a,b)=>a+b,0)/TOTAL*100)))
    try{
      if(disposed||signal.aborted)return
      const json=gltf.parser.json;gltf.scene.updateMatrixWorld(true)
      for(const node of gltf.scene.children){
        const association=gltf.parser.associations.get(node)
        const name=association?.nodes!==undefined?json.nodes[association.nodes].name:node.name
        node.traverse(mesh=>{if(mesh.isMesh&&mesh.geometry?.attributes.position){
          const kind=tissueFor(layer,mesh.material?.name?.replace(/^k:/,''),name)
          entries.push({name,layer,kind,geometry:bake(mesh)})
        }})
      }
    }finally{
      const mats=new Set(),geos=new Set()
      gltf.scene.traverse(mesh=>{if(mesh.isMesh){geos.add(mesh.geometry);for(const mat of Array.isArray(mesh.material)?mesh.material:[mesh.material])if(mat)mats.add(mat)}})
      geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose())
    }
  }
  let transform
  function buildEntries(){
    const buckets=new Map(),byPart=new Map()
    for(const e of entries){
      e.geometry.applyMatrix4(transform);e.geometry.computeBoundingBox()
      if(!parts.has(e.name))parts.set(e.name,{box:new THREE.Box3(),layer:e.layer})
      parts.get(e.name).box.union(e.geometry.boundingBox)
      const key=e.layer+':'+e.kind
      if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(e)
      if(!byPart.has(e.name))byPart.set(e.name,[]);byPart.get(e.name).push(e.geometry)
    }
    // Snap regional markers to a nearby actual vertex, not a guessed screen coordinate.
    const vertex=new THREE.Vector3()
    for(const region of regions)for(const whichSide of ['left','right'])for(let index=0;index<region.points.length;index++){
      const p=region.points[index],name=meshName(p[1],whichSide)
      const target=p[5]?regionAnchor(region,whichSide):anchor(name,p[4]||undefined)
      if(!target||!byPart.has(name))continue
      let best=Infinity,bestPoint=null
      for(const geo of byPart.get(name)||[]){
        const attr=geo.attributes.position,step=Math.max(1,Math.floor(attr.count/20000))
        for(let i=0;i<attr.count;i+=step){vertex.fromBufferAttribute(attr,i);const distance=vertex.distanceToSquared(target);if(distance<best){best=distance;bestPoint=vertex.clone()}}
      }
      if(bestPoint)pointCache.set(region.id+':'+index+':'+whichSide,bestPoint)
    }
    // Pack same-tissue pieces into batches, rather than thousands of individual draw calls.
    for(const list of buckets.values()){
      const {layer,kind}=list[0]
      const material=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:kind==='bone'?.68:kind==='muscle'?.47:.43,metalness:0,clearcoat:kind==='muscle'?.22:.08,clearcoatRoughness:.5,side:THREE.DoubleSide})
      const verts=list.reduce((sum,e)=>sum+e.geometry.attributes.position.count,0),indices=list.reduce((sum,e)=>sum+e.geometry.index.count,0)
      const batch=new THREE.BatchedMesh(list.length,verts,indices,material)
      batch.perObjectFrustumCulled=true
      batch.userData={layer,records:[],recordsById:new Map()}
      for(const e of list){
        const id=batch.addInstance(batch.addGeometry(e.geometry))
        const color=new THREE.Color(PALETTE[kind]??(kind==='vessel'?0x926d8a:0xc58e7a))
        let hash=0;for(const c of e.name)hash=(hash*31+c.charCodeAt(0))|0
        color.offsetHSL(0,0,((hash>>>0)%17-8)/200)
        const record={name:e.name,layer,instanceId:id,color}
        batch.userData.records.push(record);batch.userData.recordsById.set(id,record);batch.setColorAt(id,color)
        e.geometry.dispose();temporary.delete(e.geometry)
      }
      batches.push(batch);root.add(batch)
    }

    entries.length=0;byPart.clear()
    refresh()
    callbacks.ready(parts.size)
    if(pendingPoint&&selected===pendingPoint.name&&parts.has(pendingPoint.name)){
      const {region,index,whichSide}=pendingPoint
      focusPoint(region,index,whichSide)
    }
  }
  async function loadRemaining(){
    try{
      // Prioritize the actual circulation view; hidden detail meshes come afterwards.
      await Promise.all([loadLayer('arteries'),loadLayer('veins')])
      if(disposed||signal.aborted)return
      buildEntries()
      callbacks.stage('circulation')
      await Promise.all([loadLayer('muscles'),loadLayer('nerves')])
      if(disposed||signal.aborted)return
      buildEntries()
    // Fail rather than silently aim at the wrong part if the catalog ever changes.
    const missing=regions.flatMap(r=>[r.anchor,...r.points.map(p=>p[1])]).flatMap(n=>['left','right'].map(s=>meshName(n,s))).filter(n=>!parts.has(n))
    if(missing.length)throw Error('Missing named anatomical structures: '+missing.join(', '))

      callbacks.progress(100)
      callbacks.stage('complete')
    }catch(error){
      if(!disposed&&!signal.aborted)callbacks.detailError?.()
    }
  }
  try{
    // Use the skeleton as the shared coordinate reference for every source layer.
    // Render it immediately, without waiting for unrelated geometry.
    await loadLayer('skeleton')
    if(disposed||signal.aborted)return null
    const box=new THREE.Box3()
    for(const e of entries)box.union(e.geometry.boundingBox)
    if(box.isEmpty())throw Error('Skeleton reference bounds missing')
    const size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3())
    if(!Number.isFinite(size.y)||size.y<=0)throw Error('Invalid anatomy bounds')
    const scale=2/size.y
    transform=new THREE.Matrix4().makeScale(scale,scale,scale)
    transform.setPosition(-center.x*scale,-box.min.y*scale,-center.z*scale)
    buildEntries()
    ready=true
    camera.position.set(0,1,fit(2.24))
    controls.target.set(0,1,0);controls.update()
    refresh()
    callbacks.stage('skeleton')
    void loadRemaining()
    return {focusRegion,focusPoint,reset,setMarkers,anchor,pointAnchor,regionAnchor,rotate:angle=>move(controls.target,camera.position.distanceTo(controls.target),angle),zoom:factor=>{const offset=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));move(controls.target,offset.radius*factor,offset.theta)},dispose}
  }catch(error){dispose();throw error}
}
