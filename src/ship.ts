import * as T from 'three'

// Local +Y points toward the nose. Cross sections describe the keel and shoulder.
export function buildShip(halo:T.Texture) {
  const craft=new T.Group()
  const metal=(color:number,metalness=.55,roughness=.36)=>
    new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
  const titanium=metal(0xb6cbd6)
  const silver=metal(0xe3ebed,.38)
  const obsidian=metal(0x192738,.38)
  const bronze=metal(0xb47a47)
  const glass=new T.MeshPhysicalMaterial({color:0x147595,roughness:.14,metalness:.36,clearcoat:1,
    iridescence:.6,emissive:0x063650})
  const ion=new T.MeshBasicMaterial({color:0x91faff})
  const red=new T.MeshBasicMaterial({color:0xff7659})
  function part(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0){
    const mesh=new T.Mesh(g,m)
    mesh.position.set(x,y,z)
    craft.add(mesh)
    return mesh
  }
  function hull(rows:number[][],m:T.Material){
    const points:number[]=[],indices:number[]=[]
    rows.forEach(([y,x,width,z,height],i)=>{
      for(let k=0;k<8;k++){
        const a=k*Math.PI/4
        points.push(x+width*Math.cos(a),y,z+height*Math.sin(a))
        if(i){
          const j=i*8+k,l=i*8+(k+1)%8
          indices.push(j-8,j,l,l,l-8,j-8)
        }
      }
    })
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    return part(geometry,m)
  }
  hull([[-.81,0,.02,0,.01],[-.78,0,.22,0,.15],[-.29,0,.32,0,.21],
    [.34,0,.2,.035,.16],[1.08,0,.012,.04,.012]],titanium)
  hull([[-.37,0,.15,.18,.03],[.03,0,.21,.15,.15],[.69,0,.01,.11,.01]],obsidian)
  const dome=part(new T.SphereGeometry(1,24,16),glass,0,.13,.205)
  dome.scale.set(.155,.39,.132)
  dome.rotation.x=-.16
  for(let j=0;j<4;j++) part(new T.BoxGeometry(.23,.036,.035),obsidian,0,-.39-j*.088,.18-j*.009)
  const jets:T.Group[]=[]
  for(const s of [-1,1]){
    hull([[-.83,.51*s,.36,-.045,.01],[-.58,.54*s,.43,0,.06],
      [-.26,.38*s,.28,.01,.086],[.41,.13*s,.045,.025,.03]],obsidian)
    hull([[-.72,.53*s,.36,.03,.02],[-.55,.54*s,.41,.06,.055],
      [-.22,.37*s,.24,.075,.063],[.36,.13*s,.035,.07,.014]],silver)
    hull([[-.79,.69*s,.046,.05,.02],[-.64,.72*s,.036,.38,.1],
      [-.28,.55*s,.03,.09,.018]],titanium)
    const x=.355*s
    hull([[-.77,x,.105,.09,.09],[-.36,x,.138,.09,.14],[.14,x,.015,.1,.015]],titanium)
    for(const [y,r,len,m] of [[-.75,.115,.19,obsidian],[-.81,.12,.043,bronze],
      [-.86,.096,.065,ion]] as const){
      part(new T.CylinderGeometry(r,r*.93,len,16),m,x,y,.09)
    }
    part(new T.SphereGeometry(.034,8,6),s<0?red:ion,.945*s,-.55,.065)
    const jet=new T.Group()
    jet.position.set(x,-.88,.09)
    craft.add(jet)
    jets.push(jet)
    // Nested tapered plumes fade from a white-hot throat into blue exhaust.
    for(const [r,length,alpha] of [[.064,.49,.98],[.094,.81,.57]]){
      const material=new T.ShaderMaterial({
        transparent:true,depthWrite:false,blending:T.AdditiveBlending,
        uniforms:{opacity:{value:alpha}},
        vertexShader:'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader:`varying vec2 v; uniform float opacity;
          void main(){
            float t=v.y;
            vec3 col=mix(vec3(1.,.96,.84),vec3(.12,.8,1.),smoothstep(.0,.34,t));
            col=mix(col,vec3(.23,.22,1.),smoothstep(.24,1.,t));
            float shock=.77+.23*cos(42.*t);
            gl_FragColor=vec4(col,opacity*shock*(1.-smoothstep(.05,1.,t)));
          }`
      })
      const plume=new T.Mesh(new T.ConeGeometry(r,length,20,1,true),material)
      plume.rotation.z=Math.PI
      plume.position.y=-length/2
      jet.add(plume)
    }
    const glow=new T.Sprite(new T.SpriteMaterial({map:halo,color:0x41daff,
      blending:T.AdditiveBlending,depthWrite:false,transparent:true}))
    glow.position.set(0,-.11,.1)
    glow.scale.set(.85,1.4,1)
    jet.add(glow)
  }
  return {craft,jets}
}
