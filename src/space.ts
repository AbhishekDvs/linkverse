import { buildShip } from './ship'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

// Seamless, layered noise sampled on a sphere, with latitude bands for gas giants.
function surface(index: number, random: () => number) {
  const palettes = [
    ['#ff6925','#ffad43','#ffedaa','#fffbea'],
    ['#20163e','#643ba2','#c599fc','#fff0ff'],
    ['#703c2c','#bd7848','#fbc792','#fff3cf'],
    ['#491d31','#a63839','#ee785d','#ffc593'],
    ['#11383d','#337376','#91cdb6','#e2fff3'],
    ['#12416d','#207c97','#77ac60','#e7e4bc'],
    ['#372b75','#914d92','#ff9674','#ffe2a8'],
    ['#142c6d','#236acc','#7ce0ff','#ffdf98'],
  ][index].map(c => new T.Color(c))
  const data = new Uint8Array(512*256*4)
  const grid = Float32Array.from({length:65536}, random)
  const at = (x:number,y:number) => grid[(x&255)+256*(y&255)]
  function noise(x:number,y:number) {
    const i=Math.floor(x), j=Math.floor(y)
    const a=T.MathUtils.smoothstep(x-i,0,1), b=T.MathUtils.smoothstep(y-j,0,1)
    return (1-b)*(at(i,j)*(1-a)+a*at(i+1,j))+b*(at(i,j+1)*(1-a)+a*at(i+1,j+1))
  }
  const color = new T.Color()
  for(let y=0;y<256;y++) for(let x=0;x<512;x++){
    const u=x/512, v=y/256
    let n=0
    for(let f=4;f<=128;f*=2){
      const a=v*f+2*n
      n+=(noise(u*f,a)*(1-u)+noise((u-1)*f,a)*u-.5)*Math.pow(4/f,.55)
    }
    let h=.5+n*.72
    if([1,2,6,7].includes(index)) h=.5+.32*n+.18*Math.sin(v*43+n*3)+.09*Math.sin(v*183+n*6)
    if(index===5) h=.47+n*.95+Math.pow(Math.abs(v*2-1),6)
    // Fine-scale turbulence and sweeping storm bands.
    const grain=noise(x*.46,y*.46)-.5
    const curl=noise(32*u+2*n,24*v+n)
    h+=grain*.075+(curl-.5)*.13
    if([1,2,6,7].includes(index)){
      const storm=Math.hypot((u-.68)*7,(v-.57)*13)
      h+=.045*Math.sin(v*330+curl*4+n*10)
      h+=Math.exp(-storm*storm*2)*(.24*Math.cos(storm*22+curl*3)-.1)
    }else if(index===5){
      h+=.35*Math.max(0,Math.abs(v-.5)*12-4)
    }else if(index===3 || index===4){
      const crater=Math.hypot((x%32)-16,(y%32)-16)/(4+6*at(x>>5,y>>5))
      h+=.13*Math.exp(-((crater-1)**2)*32)-.1*Math.max(0,1-crater)
    }
    const t=T.MathUtils.clamp(h*3,0,2.999), k=Math.floor(t)
    color.copy(palettes[k]).lerp(palettes[k+1],t-k).convertLinearToSRGB()
    const p=(y*512+x)*4
    data[p]=255*color.r; data[p+1]=255*color.g; data[p+2]=255*color.b; data[p+3]=255
  }
  const map=new T.DataTexture(data,512,256)
  map.colorSpace=T.SRGBColorSpace
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
}

export function mountSpace(host: HTMLElement, colors: string[]) {
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context) return
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.12
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(43,1,.1,450)
  const controls=new OrbitControls(camera,canvas)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  controls.enableDamping=!motion.matches
  controls.enablePan=true
  controls.minDistance=2.6
  controls.maxDistance=60
  controls.maxTargetRadius=14
  controls.zoomSpeed=1.15
  controls.rotateSpeed=.52
  const buttons=Array.from(host.querySelectorAll<HTMLButtonElement>('.planet-destination'))
  let seed=856
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const textures:T.Texture[]=[]
  const glow=document.createElement('canvas')
  glow.width=glow.height=256
  const ctx=glow.getContext('2d')!
  const gradient=ctx.createRadialGradient(128,128,0,128,128,128)
  for(const [r,a] of [[0,1],[.16,.84],[.22,.36],[.44,.09],[1,0]]) gradient.addColorStop(r,'rgba(255,255,255,'+a+')')
  ctx.fillStyle=gradient
  ctx.fillRect(0,0,256,256)
  const halo=new T.CanvasTexture(glow)
  textures.push(halo)
  function flare(parent:T.Object3D,size:number,color:string,opacity:number){
    const light=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
    light.scale.setScalar(size)
    parent.add(light)
  }
  // Distant stellar shells and inclined logarithmic arms.
  function cluster(count:number,size:number,spiral:boolean,stellarNursery=false) {
    const positions=[], shades=[]
    for(let i=0;i<count;i++){
      const r=random()**1.6, a=random()*6.283
      if(spiral){
        const angle=i%3*2.094+Math.log(.08+r)*3+(random()-.5)*1.1
        positions.push(r*Math.cos(angle), (random()-.5)*.08,r*Math.sin(angle))
      }else{
        const h=random()*2-1, s=Math.sqrt(1-h*h)
        const radius=stellarNursery?185*Math.sqrt(r):150
        positions.push(s*Math.cos(a)*radius,h*radius,s*Math.sin(a)*radius)
      }
      const c=new T.Color(spiral && r<.17?'#ffd5ae':random()<.55?'#82caff':'#c3abff')
      c.multiplyScalar((.18+random()**4)*(spiral?1-r:1))
      shades.push(c.r,c.g,c.b)
    }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3))
    const cloud=new T.Points(geometry,new T.PointsMaterial({size,vertexColors:true,transparent:true,opacity:spiral?.44:.82,blending:T.AdditiveBlending,depthWrite:false}))
    scene.add(cloud)
    return cloud
  }
  cluster(12500,.38,false)
  // Bake wisps once. Separate translucent layers give the clouds parallax.
  function nebulaTexture(shape:number){
    const sheet=document.createElement('canvas')
    sheet.width=512
    sheet.height=256
    const brush=sheet.getContext('2d')!
    for(let i=0;i<1100;i++){
      const u=random()
      const spread=random()+random()-1
      let x=50+410*u
      let y=128
      if(shape===0){
        // Branching emission filaments.
        const branch=i%3-1
        y+=24*Math.sin(9*u)+branch*76*u*u+spread*(12+32*u)
      }else if(shape===1){
        // An asymmetric supernova shell with a broken rim.
        const a=u*5.25+.44
        const r=1+spread*.23+.08*Math.sin(5*a)
        x=256+152*r*Math.cos(a)
        y+=78*r*Math.sin(a)+10*Math.sin(3*a)
      }else if(shape===2){
        // A turbulent plume with a dense head and tapered tail.
        x=70+365*u*u
        y+=spread*105*(1-u)+22*Math.cos(11*u)
      }else{
        // Two opposing lobes seen from the far side of the system.
        y+=Math.sign(spread)*Math.sin(2*Math.PI*u)*68+spread*45
      }
      const radius=4+random()**3*50
      brush.globalAlpha=(1-Math.abs(spread))*.16*Math.sin(u*Math.PI)
      brush.drawImage(glow,x-radius,y-radius,radius*2,radius*2)
    }
    const texture=new T.CanvasTexture(sheet)
    textures.push(texture)
    return texture
  }
  const sky=new T.Group()
  sky.rotation.x=-1.07
  scene.add(sky)
  for(const [shape,x,y,z,tilt,tint,width,height] of [
    [0,-26,6,-73,.72,0x467cdf,68,37],
    [1,29,-19,-66,-.42,0xaf4569,45,39],
    [2,-4,-24,-84,.21,0x308f94,54,27],
    [3,54,20,48,.9,0x9266c7,70,59]
  ]){
    const cloudsMap=nebulaTexture(shape)
    for(let i=0;i<2;i++){
      const wisp=new T.Sprite(new T.SpriteMaterial({
        map:cloudsMap,color:i===1?0xabbfff:tint,rotation:tilt+i*.12,
        transparent:true,opacity:i===1?.19:.48,depthWrite:false,blending:T.AdditiveBlending
      }))
      wisp.position.set(x+i*2,y+i,z+i*4)
      wisp.scale.set(width-i*8,height-i*4,1)
      sky.add(wisp)
    }
    if(shape!==0) continue
    const nursery=cluster(320,.22,false,true)
    sky.add(nursery)
    nursery.position.set(x,y,z+8)
    nursery.scale.set(.042,.023,.035)
    flare(nursery,62,'#bcdfff',.8)
  }
  // A single instanced draw for the irregular outer belt.
  const belt=new T.InstancedMesh(new T.DodecahedronGeometry(1),
    new T.MeshStandardMaterial({color:0x706b69,roughness:1}),380)
  const rock=new T.Object3D()
  for(let i=0;i<belt.count;i++){
    const a=random()*Math.PI*2,r=14+random()*2.6,s=.016+.071*random()**4
    rock.position.set(Math.cos(a)*r,(random()-.5)*.8,Math.sin(a)*r*.84)
    rock.rotation.set(a,random()*6,random()*6)
    rock.scale.set(s,s*.66,s*1.45)
    rock.updateMatrix()
    belt.setMatrixAt(i,rock.matrix)
  }
  scene.add(belt)
  const comet=new T.Group()
  comet.position.set(-12,16.56,-42)
  sky.add(comet)
  flare(comet,2.4,'#ddfbff',1)
  for(let i=1;i<=36;i++){
    const dust=new T.Group()
    dust.position.set(-i*.31,i*.12+i*i*.001,0)
    flare(dust,.76+i*.063,'#7ccaff',.34*(1-i/37)**2)
    comet.add(dust)
  }
  const galaxies:T.Points[]=[]
  for(const [x,y,z,r,tilt] of [[0,0,-62,12,-.46],[12,30,94,30,.3]]){
    const galaxy=cluster(14500,.31,true)
    if(!galaxies.length) sky.add(galaxy)
    galaxies.push(galaxy)
    galaxy.position.set(x,y,z)
    galaxy.scale.setScalar(r)
    galaxy.rotation.set(z<0?.74:.6,.2,tilt,'ZXY')
    flare(galaxy,1.65,'#bea4ff',.47)
    flare(galaxy,.42,'#ffe2ae',.95)
  }
  scene.add(new T.HemisphereLight(0xcaddff,0x766083,.73),new T.PointLight(0xffdeb1,105))
  const edge=new T.DirectionalLight(0xadddff,1.15)
  edge.position.set(-6,6,-7)
  scene.add(edge)
  const sphere=new T.SphereGeometry(1,64,40)
  const worlds=colors.map((color,i)=>{
    const body=new T.Group()
    scene.add(body)
    const radius=[1.14,.84,1.02,.64,.59,.91,.76,.74][i]
    const map=surface(i,random)
    textures.push(map)
    const mesh=new T.Mesh(sphere,i?new T.MeshStandardMaterial({map,roughness:.81,bumpMap:map,bumpScale:[3,4,5].includes(i)?.035:.008}):new T.MeshBasicMaterial({map,toneMapped:false}))
    mesh.scale.setScalar(radius)
    mesh.rotation.z=(i-3)*.14
    body.add(mesh)
    flare(body,radius*6,i?color:'#ff9c44',i?.28:.98)
    if(!i) flare(body,16,'#ff7c28',.32)
    if(i){
      const air=new T.Mesh(sphere,new T.ShaderMaterial({
        uniforms:{tint:{value:new T.Color(color)}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
        vertexShader:'varying float rim; void main(){vec4 p=modelViewMatrix*vec4(position,1.); rim=1.-max(0.,dot(normalMatrix*normal/length(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}',
        fragmentShader:'varying float rim; uniform vec3 tint; void main(){gl_FragColor=vec4(tint,0.78*pow(rim,3.));}'
      }))
      air.scale.setScalar(radius*1.007)
      body.add(air)
    }
    if(i===5 || i===7){
      const clouds=new T.Mesh(sphere,new T.MeshStandardMaterial({
        alphaMap:map,color:0xe2f6ff,transparent:true,opacity:.32,depthWrite:false
      }))
      clouds.scale.setScalar(radius*1.016)
      clouds.rotation.z=.48
      body.add(clouds)
      clouds.onBeforeRender=()=>{ clouds.rotation.y=time*.26 }
    }
    if(i===2 || i===6){
      for(const [inner,outer,opacity] of [[1.21,1.36,.24],[1.38,1.73,.55],[1.78,1.84,.4],[1.89,1.92,.22]]){
        const ring=new T.Mesh(new T.RingGeometry(radius*inner,radius*outer,128),new T.MeshBasicMaterial({color,side:T.DoubleSide,transparent:true,opacity,depthWrite:false}))
        ring.rotation.set(1.18,i===2?.46:-.55,0)
        body.add(ring)
      }
    }
    const distance=[0,6.1,9.7,10,8,6.9,10.7,5.6][i]
    const phase=[0,4.92,5.94,2.85,.45,2.08,3.73,1.06][i]
    const orbit=(a:number)=>new T.Vector3(distance*Math.cos(a),Math.sin(a+i)*distance*.13,distance*.68*Math.sin(a))
    if(i){
      const path=new T.BufferGeometry().setFromPoints(Array.from({length:160},(_,k)=>orbit(k*Math.PI/80)))
      scene.add(new T.LineLoop(path,new T.LineBasicMaterial({color,transparent:true,opacity:.095,depthWrite:false})))
    }
    return {body,mesh,radius,phase,orbit,distance}
  })
  const {craft,jets}=buildShip(halo)
  scene.add(craft)
  const hangar=new T.Vector3(-2,1.2,4)
  craft.position.copy(hangar)
  const departure=new T.Vector3()
  const velocity=new T.Vector3()
  const up=new T.Vector3(0,1,0)
  const forward=new T.Vector3()
  const offset=new T.Vector3()
  const aim=new T.Quaternion()
  const localLight=new T.PointLight(0xcceeff,1,3)
  scene.add(localLight)
  let yaw=0,manual=false,progress=0
  const screen=new T.Vector2(-.14,-.18)
  const drift=new T.Vector2()
  const input=new T.Vector2()
  let turnRate=0
  let heading=0
  function reset(){
    screen.set(-.14,-.18)
    drift.setScalar(0)
    turnRate=0
    heading=0
    manual=false
    auto=true
    yaw=0
    velocity.setScalar(0)
  }
  host.prepend(canvas)
  host.classList.add('spatial')
  let w=0,h=0,time=0,focus=-1,auto=true
  const home=new T.Vector3()
  function resize(){
    w=host.clientWidth; h=host.clientHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
    renderer.setSize(w,h)
    camera.setViewOffset(w,h,w>900?-w*.065:0,-h*.015,w,h)
    home.set(0,.88,.48).setLength(Math.max(28,30*h/w))
    // Place the spiral inside the overview frustum, then leave it in world space.
    const span=2*(home.length()+62)*Math.tan(T.MathUtils.degToRad(camera.fov/2))
    galaxies[0].position.set(span*w/h*(w>900?.225:.28),span*(w<500?.245:.29),-62)
    galaxies[0].scale.setScalar(span*Math.min(1,w/h)*.155)
    if(focus<0) camera.position.copy(home)
  }
  resize()
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  controls.addEventListener('start',()=>{auto=false})
  const origin=new T.Vector3()
  const direction=new T.Vector3()
  let framing=0
  function update(dt:number,index:number,keys:Set<string>,threeD:boolean){
    if(index!==focus){
      departure.copy(craft.position)
      if(!threeD && focus<0) departure.lerp(camera.position,-2)
      focus=index
      progress=0
      reset()
    }
    if(threeD && keys.size && index<0) manual=true
    controls.enabled=!manual && index<0
    host.classList.toggle('piloting',manual)
    const goal=index<0?0:1
    framing=motion.matches?goal:T.MathUtils.damp(framing,goal,4,dt)
    const portrait=w<=650
    const offsetX=T.MathUtils.lerp(w>900?-.065*w:0,portrait?0:Math.min(204,w*.24),framing)
    const offsetY=T.MathUtils.lerp(-.015*h,portrait?.255*h:.045*h,framing)
    camera.setViewOffset(w,h,offsetX,offsetY,w,h)
    if(!motion.matches){
      galaxies.forEach((g,i)=>g.rotateY(dt*(i===1?-.065:.048)))
      belt.rotation.y+=dt*.012
      comet.position.x+=dt*1.75
      if(comet.position.x>62) comet.position.x=-62
      comet.position.y=12-comet.position.x*.38
      comet.position.z=-42
      if(!host.querySelector('button:hover')) time+=dt
    }
    // Keep angular lanes separated. A shared revolution plus bounded drift
    // keeps even the closest pair clear along the compressed axis.
    worlds.forEach(({mesh,body,phase,orbit},i)=>{
      mesh.rotation.y=time*(.11+i*.017)
      body.position.copy(orbit(phase+time*.023+.04*Math.sin(time*.11+i)))
    })
    const dest=worlds[focus]
    const ease=motion.matches?1:1-Math.exp(-dt*4)
    // Exponential response in seconds keeps handling consistent across frame rates.
    const response=(thrust:boolean)=>1-Math.exp(-dt/(thrust?.36:.54))
    const desiredScale=portrait?.31:.4
    let scale=desiredScale
    let power=.16
    if(dest){
      // Approach from the illuminated upper hemisphere, then flare for touchdown.
      progress=motion.matches?1:Math.min(1,progress+dt/3.5)
      const t=T.MathUtils.smootherstep(progress,0,1)
      const center=dest.body.position
      const normal=offset.set(-.25,.93,.27).normalize()
      scale=T.MathUtils.lerp(desiredScale,.115,t)
      const landing=direction.copy(center).addScaledVector(normal,dest.radius+(focus===0?.32:.036))
      craft.position.lerpVectors(departure,landing,t)
      craft.position.y+=Math.sin(t*Math.PI)*3.4
      craft.position.z+=Math.sin(t*Math.PI)*1.8
      aim.setFromEuler(new T.Euler(-Math.PI/2-.3*t,.25,-.24,'ZXY'))
      const look=craft.position.clone().lerp(center,.21*t)
      controls.target.lerp(look,ease)
      const distance=portrait?Math.max(3.5,1.95*h/w):Math.max(2.8,3*h/w)
      direction.set(.16,.42,.9).normalize().multiplyScalar(distance+9*(1-t)).add(look)
      camera.position.lerp(direction,ease)
      power=1-t
    }else if(manual){
      const axis=(positive:string,negative:string)=>Number(keys.has(positive))-Number(keys.has(negative))
      const turn=axis('a','d')+axis('arrowleft','arrowright')
      const speed=axis('w','s')+axis('arrowup','arrowdown')
      const lift=axis('c','z')
      turnRate=T.MathUtils.damp(turnRate,turn,turn?5:3.8,dt)
      if(Math.abs(turnRate)<.002) turnRate=0
      yaw+=turnRate*dt*1.05
      forward.set(-Math.sin(yaw),0,-Math.cos(yaw))
      velocity.lerp(direction.copy(forward).multiplyScalar(speed*2).addScaledVector(up,lift*1.5),response(!!(speed||lift)))
      if(velocity.lengthSq()<.0001) velocity.setScalar(0)
      craft.position.addScaledVector(velocity,dt).clampLength(0,32)
      for(const {body,radius} of worlds){
        offset.subVectors(craft.position,body.position)
        if(offset.length()<radius+.39) craft.position.copy(body.position).add(offset.setLength(radius+.39))
      }
      aim.setFromEuler(new T.Euler(-Math.PI/2+velocity.y*.14,yaw,turnRate*.42,'YXZ'))
      controls.target.lerp(direction.copy(craft.position).addScaledVector(forward,1.1),ease)
      camera.position.lerp(direction.copy(craft.position).addScaledVector(forward,-3.6).addScaledVector(up,1.45),ease)
      scale=.32
      power=.22+velocity.length()*.22
    }else{
      craft.position.lerp(hangar,ease)
      aim.setFromEuler(new T.Euler(-1.32,.32,.12,'YXZ'))
      if(auto){
        controls.target.lerp(origin,ease)
        camera.position.lerp(home,ease)
      }
    }
    craft.scale.setScalar(scale)
    craft.quaternion.slerp(aim,ease)

    localLight.position.copy(craft.position).addScaledVector(up,scale*1.6)
    localLight.intensity=scale*scale*3
    if(controls.enabled) controls.update()
    else camera.lookAt(controls.target)
    if(!threeD && !dest){
      const pressed=(a:string,b:string)=>Number(keys.has(a)||keys.has(b))
      const x=pressed('d','arrowright')-pressed('a','arrowleft')
      const y=pressed('w','arrowup')-pressed('s','arrowdown')
      input.set(x,y).normalize().multiplyScalar(220)
      drift.lerp(input,response(!!(x||y)))
      if(drift.lengthSq()<1) drift.setScalar(0)
      screen.x=T.MathUtils.clamp(screen.x+drift.x*dt/w,-.88,.88)
      screen.y=T.MathUtils.clamp(screen.y+drift.y*dt/h,-.64,.68)
      if(Math.abs(screen.x)===.88) drift.x=0
      if(Math.abs(screen.y)===.68) drift.y=0
      if(x||y){
        const delta=Math.atan2(-x,y)-heading
        heading+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-10*dt))
      }
      camera.updateMatrixWorld()
      craft.position.set(screen.x,screen.y,0).unproject(camera)
      craft.position.sub(camera.position).setLength(3).add(camera.position)
      craft.scale.setScalar(Math.min(portrait?25:38,Math.min(w,h)*.039)*3/(camera.projectionMatrix.elements[5]*h))
      aim.setFromEuler(new T.Euler(-.44,0,heading,'ZXY')).premultiply(camera.quaternion)
      craft.quaternion.copy(aim)
      localLight.position.copy(craft.position).lerp(camera.position,.06)
      localLight.intensity=.04
      power=.18+drift.length()/220*(x||y?.82:.26)
    }
    jets.forEach((jet,i)=>{
      const flicker=motion.matches?1:1+.05*Math.sin(51*time+i)+.035*Math.sin(81*time)
      jet.scale.y=T.MathUtils.damp(jet.scale.y,power*flicker,13,dt)
      jet.visible=jet.scale.y>.015
    })
    renderer.clear()
    renderer.render(scene,camera)
    const used:{x:number,y:number}[]=[]
    const silhouettes:{x:number,y:number,r:number}[]=[]
    let nearby=-1
    let nearest=Infinity
    worlds.map(({body,radius},i)=>{
      const p=body.position.clone().project(camera)
      const depth=-body.position.clone().applyMatrix4(camera.matrixWorldInverse).z
      return {i,x:(1+p.x)*w/2,y:(1-p.y)*h/2,size:Math.max(30,radius*h*camera.projectionMatrix.elements[5]/depth),depth}
    }).sort((a,b)=>a.depth-b.depth).forEach(({i,x,y,size,depth})=>{
      const b=buttons[i]
      const obscured=silhouettes.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+size*.28)
      if(depth>0) silhouettes.push({x,y,r:size/2})
      const hide=obscured || (focus>=0 && i===focus) || depth<.2 || x<0 || x>w || y<0 || y>h
      b.style.visibility=hide?'hidden':'visible'
      if(hide)return
      // In chart mode proximity is measured on screen. Free flight uses surface clearance.
      if(!dest){
        const world=worlds[i]
        const gap=threeD
          ? (craft.position.distanceTo(world.body.position)-world.radius)/2.1
          : (Math.hypot(x-(1+screen.x)*w/2,y-(1-screen.y)*h/2)-size/2)/48
        if(gap<1 && gap<nearest){nearest=gap;nearby=i}
      }
      const labelY=y+size/2
      b.classList.toggle('crowded',used.some(p=>Math.abs(x-p.x)<(w<700?94:145)&&Math.abs(labelY-p.y)<46))
      used.push({x,y:labelY})
      Object.assign(b.style,{left:x+'px',top:y+'px',width:size+'px',height:size+'px',zIndex:String(Math.max(1,Math.round(500-depth*5)))})
    })
    const coasting=threeD?velocity.lengthSq()>0 || turnRate!==0:drift.lengthSq()>0
    return {nearby,landed:!!dest && progress>=1,moving:dest?progress<1:coasting}
  }
  return {update,reset,dispose(){
    observer.disconnect()
    belt.dispose()
    controls.dispose()
    scene.traverse(obj=>{
      if(obj instanceof T.Mesh || obj instanceof T.Line || obj instanceof T.Points || obj instanceof T.Sprite){
        obj.geometry.dispose()
        obj.material.dispose()
      }
    })
    textures.forEach(t=>t.dispose())
    renderer.dispose()
    canvas.remove()
    host.classList.remove('spatial')
  }}
}
