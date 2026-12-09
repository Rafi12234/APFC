// Runtime-loaded, pinned Three.js modules: no changes to the project's npm lockfile.
const VERSION = '0.180.0'
const CDN = 'https://esm.sh/three@'+VERSION
export const MODEL_URL = 'https://raw.githubusercontent.com/Charleeh/ecorche/320805e06aee51e2e6f6b22533eb2a59d43f2d4d/model/ecorche.meshopt.glb'
import { regions, meshName } from './anatomyRegions.js'

async function dependencies() {
  const [THREE, loader, orbit, decoder] = await Promise.all([
    import(/* @vite-ignore */ CDN),
    import(/* @vite-ignore */ CDN+'/examples/jsm/loaders/GLTFLoader.js'),
    import(/* @vite-ignore */ CDN+'/examples/jsm/controls/OrbitControls.js'),
    import(/* @vite-ignore */ CDN+'/examples/jsm/libs/meshopt_decoder.module.js')
  ])
  return {THREE, GLTFLoader:loader.GLTFLoader, OrbitControls:orbit.OrbitControls, MeshoptDecoder:decoder.MeshoptDecoder}
}

export async function mountAnatomy(host, overlay, callbacks, signal) {
  const {THREE, GLTFLoader, OrbitControls, MeshoptDecoder} = await dependencies()
  if(signal.aborted) return null
  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75))
  renderer.outputColorSpace=THREE.SRGBColorSpace
  renderer.toneMapping=THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.25
  renderer.domElement.className='anatomy-canvas'
  renderer.domElement.setAttribute('aria-label','Interactive three-dimensional anatomy. Use the region buttons for keyboard access.')
  host.appendChild(renderer.domElement)
  const scene=new THREE.Scene()
  const camera=new THREE.PerspectiveCamera(35,1,.005,50)
  camera.position.set(0,1,3.9)
  const controls=new OrbitControls(camera,renderer.domElement)
  controls.target.set(0,1,0)
  controls.enableDamping=true
  controls.dampingFactor=.1
  controls.minDistance=.11
  controls.maxDistance=6
  controls.enablePan=true
  controls.update()
  scene.add(new THREE.HemisphereLight(0xeaf8ef,0x263c31,2.3))
  const key=new THREE.DirectionalLight(0xfff5e8,2.5)
  key.position.set(3,5,4);scene.add(key)
  const rim=new THREE.DirectionalLight(0xa9e2db,2.1)
  rim.position.set(-3,2,-4);scene.add(rim)
  const fill=new THREE.DirectionalLight(0xf1e9ce,.7)
  fill.position.set(-4,0,3);scene.add(fill)
  const root=new THREE.Group()
  scene.add(root)
  const meshes=[], byName=new Map(), materialCache=new Map()
  const pointer=new THREE.Vector2(), raycaster=new THREE.Raycaster()
  const projected=new THREE.Vector3(), orbitPosition=new THREE.Spherical()
  let frame=0, disposed=false, modelReady=false, transition=null, markers=[], selected=null, layer='surface', regionId=null, side='left', pointerStart=null
  let width=1,height=1
  const anchorCache=new Map()
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  const resize=()=>{
    width=Math.max(1,host.clientWidth);height=Math.max(1,host.clientHeight)
    renderer.setSize(width,height,false)
    camera.aspect=width/height;camera.updateProjectionMatrix()
  }
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);resize()
  const originalMaterials=new Set(), createdMaterials=new Set()
  function dispose(){
    if(disposed)return
    disposed=true
    cancelAnimationFrame(frame);resizeObserver.disconnect();controls.dispose()
    renderer.domElement.removeEventListener('pointerdown',down)
    renderer.domElement.removeEventListener('pointerup',up)
    renderer.domElement.removeEventListener('webglcontextlost',lost)
    root.traverse(obj=>{if(obj.isMesh)obj.geometry.dispose()})
    originalMaterials.forEach(m=>m.dispose());createdMaterials.forEach(m=>m.dispose())
    renderer.dispose();renderer.domElement.remove()
  }
  function lost(event){event.preventDefault();callbacks.error('WebGL context lost. Retry the 3D viewer.');dispose()}
  renderer.domElement.addEventListener('webglcontextlost',lost)
  function fitDistance(h){
    const v=THREE.MathUtils.degToRad(camera.fov)
    return h/(2*Math.tan(v/2))*Math.max(1,.78/camera.aspect)
  }
  function anchor(name,fraction=[.5,.5,.5]){
    const cacheKey=name+':'+fraction.join(',')
    if(anchorCache.has(cacheKey))return anchorCache.get(cacheKey)
    const mesh=byName.get(name)
    if(!mesh)return null
    const box=new THREE.Box3().setFromObject(mesh)
    if(box.isEmpty())return null
    const value=new THREE.Vector3(...fraction.map((v,i)=>THREE.MathUtils.lerp(box.min.getComponent(i),box.max.getComponent(i),v)))
    anchorCache.set(cacheKey,value)
    return value
  }
  function regionAnchor(region,whichSide){
    return anchor(meshName(region.anchor,whichSide),region.anchorFrac)||new THREE.Vector3(0,1,0)
  }
  function moveCamera(target,viewHeight,angle=0){
    if(disposed)return
    const distance=fitDistance(viewHeight)
    const offset=camera.position.clone().sub(controls.target)
    const fromSpherical=new THREE.Spherical().setFromVector3(offset)
    const toPhi=Math.PI/2-Math.atan(.07)
    const deltaAngle=Math.atan2(Math.sin(angle-fromSpherical.theta),Math.cos(angle-fromSpherical.theta))
    transition={fromTarget:controls.target.clone(),toTarget:target.clone(),fromRadius:fromSpherical.radius,toRadius:distance*Math.sqrt(1+.07*.07),fromTheta:fromSpherical.theta,deltaAngle,fromPhi:fromSpherical.phi,toPhi,start:performance.now(),duration:motion.matches?0:1100}
    controls.enableDamping=false
    controls.enabled=false
  }
  function reset(){
    regionId=null;selected=null;setLayer('surface')
    if(modelReady)moveCamera(new THREE.Vector3(0,1,0),2.24,0)
  }
  function focusRegion(id,whichSide){
    regionId=id;side=whichSide;selected=null;setLayer('surface')
    const region=regions.find(r=>r.id===id)
    if(!region||!modelReady)return
    const angle=region.focus==='midline'?region.angle:region.angle*(side==='left'?1:-1)
    moveCamera(regionAnchor(region,side),region.height,angle)
  }
  function setLayer(next,clearSelection=false){
    if(clearSelection)selected=null
    layer=next
    for(const mesh of meshes){
      const type=mesh.userData.layer
      mesh.visible=type==='skeleton'||(layer!=='skeleton'&&type==='deep muscles')||(layer==='surface'&&type==='superficial muscles')
      const key=mesh.userData.anatomyOriginal
      if(key)mesh.material=key
    }
    if(selected){
      const match=byName.get(selected)
      if(match){
        match.visible=true
        const mat=match.userData.anatomyOriginal
        if(mat&&!Array.isArray(mat)){
          if(!materialCache.has(mat)){
            const highlight=mat.clone();highlight.emissive?.set(0xe5ae45);highlight.emissiveIntensity=.65;highlight.color?.set(0xffd66c)
            createdMaterials.add(highlight);materialCache.set(mat,highlight)
          }
          match.material=materialCache.get(mat)
        }
      }
    }
  }
  function focusPoint(region,index,whichSide){
    const point=region.points[index]
    if(!point)return
    selected=meshName(point[1],whichSide);setLayer(point[2])
    const target=anchor(selected,point[4])||regionAnchor(region,whichSide)
    const angle=region.focus==='midline'?region.angle:region.angle*(whichSide==='left'?1:-1)
    moveCamera(target,Math.max(.24,region.height*.79),angle)
  }
  function setMarkers(next){markers=next}
  function updateMarkers(){
    for(const marker of markers){
      const el=overlay.querySelector('[data-hotspot="'+marker.key+'"]')
      if(!el)continue
      const target=marker.position?.()
      if(!target){el.style.visibility='hidden';continue}
      projected.copy(target).project(camera)
      const visible=projected.z>-1&&projected.z<1&&Math.abs(projected.x)<1.08&&Math.abs(projected.y)<1.08
      el.style.visibility=visible?'visible':'hidden'
      el.style.left=((projected.x+1)*width/2)+'px'
      el.style.top=((1-projected.y)*height/2)+'px'
    }
  }
  function animate(now){
    if(disposed)return
    frame=requestAnimationFrame(animate)
    if(transition){
      const p=transition.duration?Math.min(1,(now-transition.start)/transition.duration):1
      const t=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2
      controls.target.lerpVectors(transition.fromTarget,transition.toTarget,t)
      orbitPosition.set(THREE.MathUtils.lerp(transition.fromRadius,transition.toRadius,t),THREE.MathUtils.lerp(transition.fromPhi,transition.toPhi,t),transition.fromTheta+transition.deltaAngle*t)
      camera.position.setFromSpherical(orbitPosition).add(controls.target)
      camera.lookAt(controls.target)
      if(p>=1){transition=null;controls.enabled=true;controls.enableDamping=true}
    }
    controls.update()
    renderer.render(scene,camera)
    if(modelReady)updateMarkers()
  }
  function down(event){pointerStart={x:event.clientX,y:event.clientY}}
  function up(event){
    if(!pointerStart||!modelReady||transition)return
    const delta=Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y)
    pointerStart=null
    if(delta>6)return
    const rect=renderer.domElement.getBoundingClientRect()
    pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1)
    raycaster.setFromCamera(pointer,camera)
    const hit=raycaster.intersectObjects(meshes.filter(mesh=>mesh.visible),false)[0]
    if(!hit)return
    const name=hit.object.userData.anatomyName
    const hitSide=hit.object.userData.side
    if(regionId){
      const region=regions.find(r=>r.id===regionId)
      const index=region?.points.findIndex(p=>meshName(p[1],side)===name)
      if(index>=0){callbacks.point(index);return}
      selected=name
      setLayer(layer)
      callbacks.structure(name,hit.object.userData.layer)
      return
    }
    const whichSide=hitSide==='right'||hitSide==='left'?hitSide:(hit.point.x>=0?'left':'right')
    const nearest=regions.map(region=>({region,distance:regionAnchor(region,whichSide).distanceToSquared(hit.point)})).sort((a,b)=>a.distance-b.distance)[0]
    if(nearest)callbacks.region(nearest.region.id,whichSide)
  }
  renderer.domElement.addEventListener('pointerdown',down)
  renderer.domElement.addEventListener('pointerup',up)
  signal.addEventListener('abort',dispose,{once:true})
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  try{
    const gltf=await new Promise((resolve,reject)=>loader.load(MODEL_URL,resolve,event=>{
      if(!disposed)callbacks.progress(event.total?Math.round(event.loaded/event.total*100):null)
    },reject))
    if(disposed||signal.aborted){
      gltf.scene.traverse(obj=>{if(obj.isMesh){obj.geometry.dispose();for(const mat of Array.isArray(obj.material)?obj.material:[obj.material])mat?.dispose()}})
      return null
    }
    root.add(gltf.scene);root.updateMatrixWorld(true)
    const bounds=new THREE.Box3().setFromObject(root),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3())
    if(size.y<=0)throw Error('Model has invalid dimensions')
    const scale=2/size.y
    root.scale.setScalar(scale)
    root.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale)
    root.updateMatrixWorld(true)
    root.traverse(obj=>{
      if(!obj.isMesh)return
      // GLTF extras may reside on the parent node; preserve source names.
      let meta=obj.userData
      if(!meta.layer&&obj.parent?.userData.layer)meta=obj.parent.userData
      const name=meta.name||obj.name
      obj.userData={...meta,anatomyName:name,anatomyOriginal:obj.material}
      for(const mat of Array.isArray(obj.material)?obj.material:[obj.material])if(mat)originalMaterials.add(mat)
      meshes.push(obj);byName.set(name,obj)
    })
    if(meshes.length<100)throw Error('Detailed anatomical meshes were not loaded')
    modelReady=true
    reset()
    frame=requestAnimationFrame(animate)
    callbacks.ready(meshes.length)
    return {focusRegion,focusPoint,reset,setLayer,setMarkers,anchor,regionAnchor,rotate:angle=>{const target=controls.target.clone();const distance=camera.position.distanceTo(target);moveCamera(target,distance/fitDistance(1),angle)},dispose}
  }catch(error){dispose();throw error}
}
