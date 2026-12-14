
/* ---------- geometry helpers ---------- */
const V3=THREE.Vector3,V2=THREE.Vector2;
const BAT=new Map();
function ni(g){return g.index?g.toNonIndexed():g}
function wuv(g,s){g=ni(g);if(!g.attributes.normal)g.computeVertexNormals();const p=g.attributes.position.array,n=p.length/3,uv=new Float32Array(n*2);const a=new V3(),b=new V3(),c=new V3(),e1=new V3(),e2=new V3();
 for(let i=0;i<n;i+=3){a.fromArray(p,i*3);b.fromArray(p,i*3+3);c.fromArray(p,i*3+6);e1.subVectors(b,a);e2.subVectors(c,a);e1.cross(e2);const ax=Math.abs(e1.x),ay=Math.abs(e1.y),az=Math.abs(e1.z);
  for(let k=0;k<3;k++){const j=(i+k)*3,x=p[j],y=p[j+1],z=p[j+2];let u,v;if(ay>=ax&&ay>=az){u=x;v=-z}else if(ax>=az){u=e1.x>0?-z:z;v=y}else{u=e1.z>0?x:-x;v=y}uv[(i+k)*2]=u*s;uv[(i+k)*2+1]=v*s}}
 g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g}
const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_eu=new THREE.Euler(),_sv=new V3(),_pv=new V3();
function tf(g,x=0,y=0,z=0,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1){_eu.set(rx,ry,rz,'YXZ');_q.setFromEuler(_eu);_m4.compose(_pv.set(x,y,z),_q,_sv.set(sx,sy,sz));g.applyMatrix4(_m4);return g}
function bxg(x0,y0,z0,x1,y1,z1){const g=new THREE.BoxGeometry(Math.abs(x1-x0)||.001,Math.abs(y1-y0)||.001,Math.abs(z1-z0)||.001);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return g}
/* add geometry to a per-material batch. s>0: world UVs at s per metre; s=0 keep own UVs */
function add(m,g,s=.5,cast=true){if(s)g=wuv(g,s);const k=m.uuid+(cast?'c':'n');let b=BAT.get(k);if(!b)BAT.set(k,b={m,g:[],c:cast});b.g.push(g);return g}
function merge(gs){let n=0;gs=gs.map(g=>{g=ni(g);if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));n+=g.attributes.position.count;return g});
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let o=0;
 for(const g of gs){const c=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);uv.set(g.attributes.uv.array,o*2);o+=c}
 const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(pos,3));r.setAttribute('normal',new THREE.BufferAttribute(nor,3));r.setAttribute('uv',new THREE.BufferAttribute(uv,2));r.computeBoundingSphere();return r}
function flush(parent){const out=[];for(const b of BAT.values()){const m=new THREE.Mesh(merge(b.g),b.m);m.castShadow=b.c;m.receiveShadow=true;m.matrixAutoUpdate=false;m.updateMatrix();(parent||scene).add(m);out.push(m)}BAT.clear();return out}
function mesh(g,m,x=0,y=0,z=0,cast=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;return o}
function polyG(pts,uvs){const P=[],UV=[];for(let i=1;i<pts.length-1;i++)for(const k of[0,i,i+1]){P.push(pts[k].x,pts[k].y,pts[k].z);UV.push(uvs[k][0],uvs[k][1])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.computeVertexNormals();return g}
function roofF(pts,A,D,s=.5){const n=new V3().subVectors(pts[1],pts[0]).cross(new V3().subVectors(pts[2],pts[0]));if(n.y<0)pts=pts.slice().reverse();return polyG(pts,pts.map(p=>[p.dot(A)*s,-p.dot(D)*s]))}
/* hip roof over a rectangle (metres), eave height y0, rise h */
function hipRoof(m,x0,z0,x1,z1,y0,h){const wx=x1-x0,wz=z1-z0,xc=(x0+x1)/2,zc=(z0+z1)/2,top=y0+h;const P=(x,y,z)=>new V3(x,y,z);
 const slope=(dx,dz,half)=>new V3(dx,-h/half,dz).normalize();
 if(wx>=wz){const d=wz/2,r0=P(x0+d,top,zc),r1=P(x1-d,top,zc);
  add(m,roofF([P(x0,y0,z1),P(x1,y0,z1),r1,r0],new V3(1,0,0),slope(0,1,d)),0);add(m,roofF([P(x1,y0,z0),P(x0,y0,z0),r0,r1],new V3(1,0,0),slope(0,-1,d)),0);
  add(m,roofF([P(x0,y0,z0),P(x0,y0,z1),r0],new V3(0,0,1),slope(-1,0,d)),0);add(m,roofF([P(x1,y0,z1),P(x1,y0,z0),r1],new V3(0,0,1),slope(1,0,d)),0)}
 else{const d=wx/2,r0=P(xc,top,z0+d),r1=P(xc,top,z1-d);
  add(m,roofF([P(x1,y0,z0),P(x1,y0,z1),r1,r0],new V3(0,0,1),slope(1,0,d)),0);add(m,roofF([P(x0,y0,z1),P(x0,y0,z0),r0,r1],new V3(0,0,1),slope(-1,0,d)),0);
  add(m,roofF([P(x0,y0,z0),P(x1,y0,z0),r0],new V3(1,0,0),slope(0,-1,d)),0);add(m,roofF([P(x1,y0,z1),P(x0,y0,z1),r1],new V3(1,0,0),slope(0,1,d)),0)}}
/* walls with openings. holes: {u0,u1,v0,v1,arch} or {u,v,r}; v0<=0 makes a door notch */
function holePath(o,p){p=p||new THREE.Path();if(o.r){p.absarc(o.u,o.v,o.r,0,TAU,true);return p}const r=(o.u1-o.u0)/2;
 p.moveTo(o.u0,o.v0);p.lineTo(o.u1,o.v0);if(o.arch){p.lineTo(o.u1,o.v1-r);p.absarc((o.u0+o.u1)/2,o.v1-r,r,0,PI,false)}else{p.lineTo(o.u1,o.v1);p.lineTo(o.u0,o.v1)}p.lineTo(o.u0,o.v0);return p}
function outlinePts(o){return holePath(o).getPoints(14).map(p=>new V2(p.x,p.y))}
function wallG(len,h,holes,thick,outline){const s=new THREE.Shape();
 if(outline){s.moveTo(outline[0][0],outline[0][1]);for(let i=1;i<outline.length;i++)s.lineTo(outline[i][0],outline[i][1])}
 else{const doors=holes.filter(o=>o.v0<=.01).sort((a,b)=>a.u0-b.u0);s.moveTo(0,0);
  for(const o of doors){const r=(o.u1-o.u0)/2;s.lineTo(o.u0,0);if(o.arch){s.lineTo(o.u0,o.v1-r);s.absarc((o.u0+o.u1)/2,o.v1-r,r,PI,0,true)}else{s.lineTo(o.u0,o.v1);s.lineTo(o.u1,o.v1)}s.lineTo(o.u1,0)}
  s.lineTo(len,0);s.lineTo(len,h);s.lineTo(0,h);s.lineTo(0,0)}
 for(const o of holes)if(o.r||o.v0>.01)s.holes.push(holePath(o));
 return new THREE.ExtrudeGeometry(s,{depth:thick,bevelEnabled:false,curveSegments:12})}
const R=(x0,z0,x1,z1,m,ymax)=>Object.assign([x0,z0,x1,z1,ymax??99],{m});
let REG=[];
function splitAdd(g,ext,s=.5){g=wuv(g,s);const p=g.attributes.position.array,nn=g.attributes.normal.array,uv=g.attributes.uv.array,n=p.length/9,bins=new Map();
 for(let t=0;t<n;t++){const i=t*9,cx=(p[i]+p[i+3]+p[i+6])/3+nn[i]*.3,cy=(p[i+1]+p[i+4]+p[i+7])/3,cz=(p[i+2]+p[i+5]+p[i+8])/3+nn[i+2]*.3;let m=ext;
  for(const r of REG)if(cx>r[0]&&cx<r[2]&&cz>r[1]&&cz<r[3]&&cy<r[4]){m=r.m;break}let b=bins.get(m);if(!b)bins.set(m,b=[]);b.push(t)}
 for(const[m,ts]of bins){const P=new Float32Array(ts.length*9),N=new Float32Array(ts.length*9),UV=new Float32Array(ts.length*6);ts.forEach((t,k)=>{P.set(p.subarray(t*9,t*9+9),k*9);N.set(nn.subarray(t*9,t*9+9),k*9);UV.set(uv.subarray(t*6,t*6+6),k*6)});
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(P,3));q.setAttribute('normal',new THREE.BufferAttribute(N,3));q.setAttribute('uv',new THREE.BufferAttribute(UV,2));add(m,q,0)}}
const WINS=[];
/* wall along x from x0..x1, occupying z0..z0+t. inSide: +1 if the interior is at +z */
function wallX(x0,x1,z0,t,h,holes,ext,o={}){splitAdd(tf(wallG(x1-x0,h,holes||[],t,o.outline),x0,0,z0),ext,o.s||.5);
 for(const w of holes||[])if(!(w.v0<=.01)&&!w.door)WINS.push({pts:outlinePts(w),map:(u,v,d)=>new V3(x0+u,v,z0+d),t,ax:'x',w})}
function wallZ(z0,z1,x0,t,h,holes,ext,o={}){splitAdd(tf(wallG(z1-z0,h,holes||[],t,o.outline),x0+t,0,z0,-PI/2),ext,o.s||.5);
 for(const w of holes||[])if(!(w.v0<=.01)&&!w.door)WINS.push({pts:outlinePts(w),map:(u,v,d)=>new V3(x0+t-d,v,z0+u),t,ax:'z',w})}
/* a flat polygon in a wall opening: d = depth into the wall (0..t), nrm = facing direction */
function paneG(win,d,nrm,uvf){const pts=win.pts,tri=THREE.ShapeUtils.triangulateShape(pts,[]),P=[],UV=[];const b=new THREE.Box2().setFromPoints(pts);
 for(const f of tri)for(const k of f){const q=win.map(pts[k].x,pts[k].y,d);P.push(q.x,q.y,q.z);const uu=(pts[k].x-b.min.x)/(b.max.x-b.min.x),vv=(pts[k].y-b.min.y)/(b.max.y-b.min.y);const r=uvf?uvf(uu,vv):[uu,vv];UV.push(r[0],r[1])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.computeVertexNormals();
 const n=g.attributes.normal;if(n.getX(0)*nrm.x+n.getY(0)*nrm.y+n.getZ(0)*nrm.z<0){const p=g.attributes.position.array,u=g.attributes.uv.array;for(let i=0;i<p.length;i+=9)for(let c=0;c<3;c++){const t=p[i+3+c];p[i+3+c]=p[i+6+c];p[i+6+c]=t}for(let i=0;i<u.length;i+=6)for(let c=0;c<2;c++){const t=u[i+2+c];u[i+2+c]=u[i+4+c];u[i+4+c]=t}g.computeVertexNormals()}
 return g}
function lathe(prof,seg=16,phiS=0,phiL=TAU){return new THREE.LatheGeometry(prof.map(p=>new V2(p[0],p[1])),seg,phiS,phiL)}
function cylG(r0,r1,h,seg=12,x=0,y=0,z=0,open=false){const g=new THREE.CylinderGeometry(r1,r0,h,seg,1,open);g.translate(x,y+h/2,z);return g}

/* ---------- materials ---------- */
function mstd(o){const env=o.envMapIntensity??1;const m=new THREE.MeshStandardMaterial(o);m.userData.env=env;ALLM.push(m);return m}
let MT={},envIn=null,envOut=null;
function makeMaterials(){const D=THREE.DoubleSide;
 const hedgeC=(()=>{const[c,g]=cnv(256);g.fillStyle='#24401c';g.fillRect(0,0,256,256);for(let i=0;i<3;i++)g.drawImage(TX.leaf.image,-40+i*30,-40+i*20,340,340);return T(c,1)})();
 Object.assign(MT,{
  ash:mstd({map:TX.ash,normalMap:TX.ashN,roughness:.92,color:'#f4efe6'}),
  ashi:mstd({map:TX.ashi,normalMap:TX.ashiN,roughness:.85}),
  tower:mstd({map:TX.ash,normalMap:TX.ashN,roughness:.92,color:'#d9d0c2'}),
  stuR:mstd({map:TX.stucco,normalMap:TX.stuccoN,roughness:.95,color:'#f3e3c4'}),
  stuB:mstd({map:TX.stucco,normalMap:TX.stuccoN,roughness:.95,color:'#ecc98e'}),
  stuL:mstd({map:TX.stucco,normalMap:TX.stuccoN,roughness:.95,color:'#cfdde0'}),
  stuS:mstd({map:TX.stucco,normalMap:TX.stuccoN,roughness:.95,color:'#eadcc4'}),
  plaster:mstd({map:TX.stucco,normalMap:TX.stuccoN,roughness:.95,color:'#f6efe2'}),
  plasterB:mstd({map:TX.stucco,normalMap:TX.stuccoN,roughness:.95,color:'#f1dcb8'}),
  plasterL:mstd({map:TX.stucco,normalMap:TX.stuccoN,roughness:.95,color:'#e9eedf'}),
  roof:mstd({map:TX.roof,normalMap:TX.roofN,roughness:.78,side:D}),
  copper:mstd({map:TX.copper,roughness:.5,metalness:.4}),
  gold:mstd({color:'#d9a944',roughness:.3,metalness:1}),
  goldIn:mstd({color:'#e0ae48',roughness:.26,metalness:1}),
  brass:mstd({color:'#c99f4f',roughness:.32,metalness:1}),
  iron:mstd({color:'#2b2b2e',roughness:.55,metalness:.7}),
  marble:mstd({color:'#efe9de',roughness:.2,map:TX.ashi,normalScale:new V2(.2,.2)}),
  marbleR:mstd({color:'#b77f86',roughness:.2}),
  marbleG:mstd({color:'#3f6656',roughness:.2}),
  nave:mstd({map:TX.marble,normalMap:TX.marbleN,roughness:.16}),
  sanct:mstd({map:TX.sanct,roughness:.16}),
  wood:mstd({map:TX.wood,normalMap:TX.woodN,roughness:.62}),
  dwood:mstd({map:TX.dwood,roughness:.5}),
  lwood:mstd({map:TX.lwood,roughness:.62}),
  carpet:mstd({map:TX.carpet,roughness:1}),
  coffer:mstd({map:TX.coffer,normalMap:TX.cofferN,roughness:.8,side:D}),
  domeIn:mstd({map:TX.domeIn,roughness:.6,side:THREE.BackSide,emissive:'#ffffff',emissiveMap:TX.domeIn,emissiveIntensity:.12}),
  linen:mstd({color:'#f5f2ea',roughness:.92}),
  rose:mstd({color:'#cf6f8c',roughness:.7}),
  red:mstd({color:'#8a1d22',roughness:.7}),
  wax:mstd({color:'#f4efe0',roughness:.45,emissive:'#ffb070',emissiveIntensity:.05}),
  waxV:mstd({color:'#6b3f8f',roughness:.5}),waxR:mstd({color:'#e48fae',roughness:.5}),
  rock:mstd({map:TX.dirt,normalMap:TX.dirtN,color:'#a7a092',roughness:.95}),
  hedge:mstd({map:hedgeC,normalMap:TX.grassN,roughness:.92}),
  leaf:mstd({map:TX.leaf,alphaTest:.5,side:D,roughness:.82,color:'#ffffff'}),
  frond:mstd({map:TX.frond,alphaTest:.45,side:D,roughness:.8}),
  bark:mstd({map:TX.bark,normalMap:TX.barkN,roughness:.95}),
  palmBark:mstd({map:TX.bark,normalMap:TX.barkN,roughness:.95,color:'#c9b59a'}),
  glassOut:mstd({map:TX.glass,color:'#3a4450',roughness:.12,metalness:.5,emissive:'#ffffff',emissiveMap:TX.glass,emissiveIntensity:.12}),
  hglass:mstd({color:'#27333d',roughness:.05,metalness:.7,emissive:'#ffb766',emissiveIntensity:0}),
  water:mstd({color:'#3d6c76',roughness:.04,metalness:.25,normalMap:TX.waterN,transparent:true,opacity:.86}),
  awn:mstd({map:TX.awn,roughness:.9,side:D}),awn2:mstd({map:TX.awn2,roughness:.9,side:D}),
  shutter:mstd({color:'#2f5e4e',roughness:.7}),shutterB:mstd({color:'#7a3a2c',roughness:.7}),
  brick:mstd({map:TX.roof,normalMap:TX.roofN,color:'#d8a080',roughness:.9}),
  cloth:mstd({color:'#e9e3d6',roughness:.95,side:D}),
  bread:mstd({color:'#c98a45',roughness:.7}),
  orange:mstd({color:'#e5801f',roughness:.6}),
  books:mstd({map:TX.books,roughness:.8}),
  mosaic:mstd({map:TX.mosaic,roughness:.35,metalness:.85,color:'#ffffff'}),
  dark:mstd({color:'#1a1614',roughness:.9}),
  rope:mstd({color:'#b59a6a',roughness:.95}),
  bronze:mstd({color:'#8a6a3a',roughness:.35,metalness:1}),
  statue:mstd({color:'#f1ece2',roughness:.4}),
  signs:mstd({map:TX.signs,roughness:.7}),
  soil:mstd({color:'#4a3626',roughness:1}),
 });
 MT.glassSide={};for(const s of['n','s','e','w','d'])MT.glassSide[s]=new THREE.MeshBasicMaterial({map:TX.glass,color:new THREE.Color(1,1,1),toneMapped:true,fog:false});
 MT.roseIn=new THREE.MeshBasicMaterial({map:TX.rose,fog:false});
 MT.flame=new THREE.MeshBasicMaterial({color:new THREE.Color(4,2.4,.9),fog:false});
 MT.glow=new THREE.MeshBasicMaterial({map:TX.glow,color:new THREE.Color(1.6,1,.45),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
 MT.redGlow=new THREE.MeshBasicMaterial({color:new THREE.Color(3,.25,.15),fog:false});
 MT.bulb=new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.1,1.2),fog:false});
 MT.ovenGlow=new THREE.MeshBasicMaterial({color:new THREE.Color(3.2,1.3,.35),fog:false});
 MT.marker=new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.7,.55),transparent:true,opacity:.95,depthTest:false,depthWrite:false,fog:false});
 MT.markerRing=new THREE.MeshBasicMaterial({map:TX.glow,color:new THREE.Color(2,1.4,.4),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
 MT.smoke=new THREE.MeshBasicMaterial({map:TX.glow,color:new THREE.Color(.9,.9,.95),transparent:true,opacity:.5,depthWrite:false,fog:true});
 MT.lantern=new THREE.MeshBasicMaterial({color:new THREE.Color(.25,.22,.18),fog:true});
 /* interior-only materials reflect a warm interior instead of the sky */
 MT.INT=[MT.ashi,MT.goldIn,MT.marble,MT.marbleR,MT.marbleG,MT.nave,MT.sanct,MT.wood,MT.dwood,MT.lwood,MT.carpet,MT.coffer,MT.linen,MT.rose,MT.red,MT.plaster,MT.plasterB,MT.plasterL,MT.books,MT.mosaic,MT.brass,MT.wax,MT.waxV,MT.waxR,MT.statue,MT.bronze,MT.cloth,MT.bread]}

/* ---------- light, sky, environment ---------- */
const hemi=new THREE.HemisphereLight('#c4d6ee','#6b5a42',.32);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff1dc',2.6);sun.castShadow=true;sun.shadow.camera.left=-34;sun.shadow.camera.right=34;sun.shadow.camera.top=34;sun.shadow.camera.bottom=-34;sun.shadow.camera.near=1;sun.shadow.camera.far=220;sun.shadow.bias=-.00035;sun.shadow.normalBias=.035;
scene.add(sun);scene.add(sun.target);
const SD=new V3(0,1,0);
const sky=new THREE.Sky();sky.scale.setScalar(1500);sky.material.uniforms.skyGain={value:1};
sky.material.fragmentShader=sky.material.fragmentShader.replace('uniform vec3 up;','uniform vec3 up;\nuniform float skyGain;').replace('gl_FragColor = vec4( retColor, 1.0 );','gl_FragColor = vec4( retColor*skyGain, 1.0 );');
scene.add(sky);
const envSky=new THREE.Sky();envSky.scale.setScalar(900);envSky.material.uniforms.skyGain={value:1};
envSky.material.fragmentShader=sky.material.fragmentShader.replace('L0 += ( vSunE * 19000.0 * Fex ) * sundisk;','');
const envScene=new THREE.Scene();envScene.add(envSky);
{const g=new THREE.Mesh(new THREE.CircleGeometry(800,32).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:new THREE.Color(.09,.1,.06)}));g.position.y=-2;envScene.add(g)}
const pmrem=new THREE.PMREMGenerator(renderer);
function interiorEnv(){const s=new THREE.Scene();const bm=c=>new THREE.MeshBasicMaterial({color:new THREE.Color(...c),side:THREE.BackSide});
 const room=new THREE.Mesh(new THREE.BoxGeometry(30,16,30),[bm([.5,.44,.36]),bm([.5,.44,.36]),bm([.42,.38,.32]),bm([.16,.12,.09]),bm([.55,.47,.38]),bm([.48,.42,.34])]);room.position.y=6;s.add(room);
 const win=new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.5,1.9)});for(const[x,z,r]of[[-14.8,0,PI/2],[14.8,-6,-PI/2],[0,-14.8,0],[0,14.8,PI],[14.8,6,-PI/2]]){const p=new THREE.Mesh(new THREE.PlaneGeometry(3,5),win);p.position.set(x,7,z);p.rotation.y=r;s.add(p)}
 const cnd=new THREE.Mesh(new THREE.SphereGeometry(1.2,12,8),new THREE.MeshBasicMaterial({color:new THREE.Color(4,2.4,1)}));cnd.position.set(0,3,-12);s.add(cnd);
 return pmrem.fromScene(s,.02,.1,100).texture}
const TIME={1:{el:30,az:58,tur:5,ray:1.4,mie:.004,g:.8,sun:'#fff0dc',si:2.7,fog:'#cfd6dc',fd:.0042,hemi:.34,gain:1,exp:1},
 2:{el:38,az:-38,tur:6,ray:1.2,mie:.005,g:.82,sun:'#fff4e4',si:2.9,fog:'#d4d6d2',fd:.0042,hemi:.36,gain:1,exp:1},
 3:{el:7.5,az:-74,tur:9,ray:2.6,mie:.007,g:.9,sun:'#ffbe7d',si:2.3,fog:'#d9b292',fd:.005,hemi:.26,gain:1,exp:1.12}};
let TI=TIME[1],curT=0;
function setTime(ch){const t=TIME[ch]||TIME[3];if(curT===ch)return;curT=ch;TI=t;
 const el=t.el*PI/180,az=t.az*PI/180;SD.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
 for(const s of[sky,envSky]){const u=s.material.uniforms;u.turbidity.value=t.tur;u.rayleigh.value=t.ray;u.mieCoefficient.value=t.mie;u.mieDirectionalG.value=t.g;u.sunPosition.value.copy(SD).multiplyScalar(1000);u.skyGain.value=t.gain}
 sun.color.set(t.sun);sun.intensity=t.si;hemi.intensity=t.hemi;
 scene.fog=new THREE.FogExp2(t.fog,t.fd);
 if(envOut)envOut.dispose();envOut=pmrem.fromScene(envScene,.03,.1,1000).texture;scene.environment=envOut;
 if(!envIn){envIn=interiorEnv();for(const m of MT.INT){m.envMap=envIn;m.needsUpdate=true}}
 const eve=ch>=3;MT.hglass.emissiveIntensity=eve?1.1:0;for(const l of LAMPS)l.visible=eve;MT.lantern.color.setRGB(...(eve?[3,2,1]:[.25,.22,.18]));
 updateGlass();if(SHAFTS)buildShafts()}

/* ---------- ground ---------- */
const UT={value:0};
function terrainH(x,z){const cx=clamp(x,-4,88),cz=clamp(z,-4,64),d=Math.hypot(x-cx,z-cz);if(d<=0)return 0;const n=nzb(x*.4+300,z*.4+120);return Math.pow(d/70,1.35)*26*(.45+n*1.1)}
function buildGround(){const g=new THREE.PlaneGeometry(900,900,180,180);g.rotateX(-PI/2);g.translate(42,0,30);const p=g.attributes.position,uv=g.attributes.uv;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,terrainH(x,z));uv.setXY(i,x/4,-z/4)}g.computeVertexNormals();
 const m=mstd({map:TX.grass,normalMap:TX.grassN,roughness:.96,normalScale:new V2(.9,.9)});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tDirt:{value:TX.dirt},tCob:{value:TX.cob},tDirtN:{value:TX.dirtN},tCobN:{value:TX.cobN},tSplat:{value:TX.splat},tNoise:{value:TX.noise}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform sampler2D tDirt,tCob,tDirtN,tCobN,tSplat,tNoise;float gP,gC,gS;')
   .replace('#include <map_fragment>',`vec2 sp=vW.xz/vec2(${W*U}.,${H*U}.);vec3 spl=texture2D(tSplat,sp).rgb;if(sp.x<0.||sp.y<0.||sp.x>1.||sp.y>1.)spl=vec3(0.);
    float nA=texture2D(tNoise,vW.xz*.045).r,nB=texture2D(tNoise,vW.xz*.23).r;
    gP=smoothstep(.42,.6,spl.r+(nA-.5)*.5+(nB-.5)*.28);gC=smoothstep(.44,.56,spl.g+(nB-.5)*.3);gS=smoothstep(.4,.6,spl.b+(nA-.5)*.4);
    vec4 cg=texture2D(map,vUv),cd=texture2D(tDirt,vUv*.9),cc=texture2D(tCob,vUv*1.3);
    float far=smoothstep(30.,140.,length(vW.xz-vec2(42.,30.)));cg.rgb=mix(cg.rgb,cg.rgb*vec3(.86,.92,.8),far);
    vec4 col=mix(cg,cd,gP);col=mix(col,vec4(.2,.14,.09,1.),gS);col=mix(col,cc,gC);
    float mac=texture2D(tNoise,vW.xz*.011).r;col.rgb*=.8+mac*.4;
    float edge=gP*(1.-gP)*4.;col.rgb*=1.-edge*.12;
    diffuseColor*=col;`)
   .replace('#include <normal_fragment_maps>',`vec3 mapN=texture2D(normalMap,vUv).xyz*2.-1.;vec3 nD=texture2D(tDirtN,vUv*.9).xyz*2.-1.,nC=texture2D(tCobN,vUv*1.3).xyz*2.-1.;
    mapN=mix(mapN,nD,gP);mapN=mix(mapN,nC,gC);mapN.xy*=normalScale;normal=perturbNormal2Arb(-vViewPosition,normal,mapN,faceDirection);`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.72,gC);')};
 const gm=new THREE.Mesh(g,m);gm.receiveShadow=true;gm.matrixAutoUpdate=false;scene.add(gm)}

/* ---------- vegetation ---------- */
let GRASS=null;const WINDM=[];
function windify(m,amt,useUv){m.onBeforeCompile=s=>{s.uniforms.uTime=UT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;').replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
 vec3 ip=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2]);
 #else
 vec3 ip=vec3(0.);
 #endif
 float wk=${useUv?'uv.y':'clamp(position.y/6.,0.,1.)'};float ph=ip.x*.37+ip.z*.29;
 transformed.x+=sin(uTime*1.6+ph)*${amt}*wk+sin(uTime*3.7+ph*2.)*${amt*.3}*wk;transformed.z+=cos(uTime*1.3+ph)*${amt*.7}*wk;`)};m.customProgramCacheKey=()=>'wind'+amt+(useUv?'u':'p');WINDM.push(m)}
function canopy(n,rx,ry,rz,cy,card){const pos=[],nor=[],uv=[],c=new V3(0,cy,0),v=new V3(),nn=new V3();
 for(let i=0;i<n;i++){let x,y,z;do{x=rr(-1,1);y=rr(-1,1);z=rr(-1,1)}while(x*x+y*y+z*z>1);const p=new V3(x*rx,cy+y*ry,z*rz);const s=card*rr(.75,1.2);
  const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rr(-PI,PI),rr(-PI,PI),rr(-PI,PI)));const corners=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,-1,0,0],[1,1,1,1],[-1,1,0,1]];
  for(const[a,b,u,w]of corners){v.set(a*s/2,b*s/2,0).applyQuaternion(q).add(p);pos.push(v.x,v.y,v.z);nn.subVectors(v,c);nn.y*=.7;nn.normalize();nor.push(nn.x,nn.y+.15,nn.z);uv.push(u,w)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return g}
function palmGeo(){const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push(new V3(Math.sin(t*1.4)*.9,t*7,0))}const curve=new THREE.CatmullRomCurve3(pts);const trunk=new THREE.TubeGeometry(curve,10,.17,7,false);
 const top=curve.getPoint(1);const fr=[],fn=[],fu=[];
 for(let k=0;k<9;k++){const a=k/9*TAU+rr(-.2,.2),droop=rr(.5,.9),len=rr(2.8,3.5);const dir=new V3(Math.cos(a),0,Math.sin(a)),side=new V3(-dir.z,0,dir.x);
  for(let i=0;i<8;i++){const t0=i/8,t1=(i+1)/8;const P=t=>top.clone().addScaledVector(dir,t*len).add(new V3(0,Math.sin(t*1.2)*.6-t*t*droop*2.2,0));const w0=.55*Math.sin(clamp(t0*1.1+.08,0,1)*PI)+.05,w1=.55*Math.sin(clamp(t1*1.1+.08,0,1)*PI)+.05;
   const a0=P(t0),a1=P(t1);const q=[a0.clone().addScaledVector(side,-w0),a0.clone().addScaledVector(side,w0),a1.clone().addScaledVector(side,w1),a1.clone().addScaledVector(side,-w1)];
   const U=[[0,t0],[1,t0],[1,t1],[0,t1]];for(const j of[0,1,2,0,2,3]){fr.push(q[j].x,q[j].y+.02*Math.abs(j%2*2-1),q[j].z);fn.push(0,1,0);fu.push(U[j][0],1-U[j][1])}}}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(fr,3));fg.setAttribute('normal',new THREE.Float32BufferAttribute(fn,3));fg.setAttribute('uv',new THREE.Float32BufferAttribute(fu,2));
 const nut=new THREE.SphereGeometry(.14,8,6);const nuts=merge([0,1,2].map(i=>tf(nut.clone(),top.x+Math.cos(i*2.1)*.2,top.y-.25,top.z+Math.sin(i*2.1)*.2)));
 return{trunk,fr:fg,nuts}}
function inst(geo,mat,list,cast=true,colors){const m=new THREE.InstancedMesh(geo,mat,list.length);const o=new THREE.Object3D();
 list.forEach((t,i)=>{o.position.set(t[0],t[1],t[2]);o.rotation.set(t[5]||0,t[3]||0,t[6]||0);o.scale.setScalar(t[4]||1);if(t[7])o.scale.y*=t[7];o.updateMatrix();m.setMatrixAt(i,o.matrix);if(colors)m.setColorAt(i,colors[i])});
 m.castShadow=cast;m.receiveShadow=true;m.instanceMatrix.needsUpdate=true;scene.add(m);return m}
function buildVegetation(){seed=21;
 const broad=[],cyp=[],palm=[],tint=[];const C=new THREE.Color();
 const push=(x,z,kind)=>{const y=terrainH(x,z)-.05,r=rr(0,TAU),s=rr(.85,1.25);if(kind===0){broad.push([x,y,z,r,s]);tint.push(new THREE.Color().setHSL(rr(.22,.3),rr(.35,.55),rr(.42,.6)))}else if(kind===1)cyp.push([x,y,z,r,s*.95]);else palm.push([x,y,z,r,s*.95])};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(map[y*W+x]===TR){const h=hash(x,y);push((x+.5+(hr(x,y,1)-.5)*.5)*U,(y+.5+(hr(x,y,2)-.5)*.5)*U,h<.16?2:h<.36?1:0)}
 for(let i=0;i<(Q==='high'?560:320);i++){const a=rr(0,TAU),d=rr(12,190),x=42+Math.cos(a)*(46+d),z=30+Math.sin(a)*(36+d);if(x>-6&&x<90&&z>-6&&z<66)continue;push(x,z,rnd()<.12?2:rnd()<.25?1:0)}
 /* broadleaf */
 const trunk=merge([cylG(.26,.16,3.6,8),tf(cylG(.11,.05,1.6,6),0,2.6,0,0,0,.7),tf(cylG(.1,.05,1.5,6),0,2.8,0,2,0,-.6)].map(g=>g));
 const tm=MT.bark;inst(trunk,tm,broad);
 const leafA=canopy(52,2.5,1.9,2.5,4.7,1.6);const lm=MT.leaf.clone();ALLM.push(lm);lm.userData.env=1;windify(lm,.07);const lf=inst(leafA,lm,broad,true,tint);
 const fill=mstd({color:'#2d4a22',roughness:.95});inst(tf(new THREE.IcosahedronGeometry(1,1),0,4.6,0,0,0,0,2.0,1.45,2.0),fill,broad,false);
 /* cypress */
 inst(cylG(.2,.12,2,6),tm,cyp);const cm=MT.leaf.clone();cm.color.set('#9fbf8a');ALLM.push(cm);cm.userData.env=1;windify(cm,.05);inst(canopy(40,.95,3.3,.95,4.4,1.2),cm,cyp);
 inst(tf(new THREE.IcosahedronGeometry(1,1),0,4.3,0,0,0,0,.75,3,.75),mstd({color:'#24401f',roughness:.95}),cyp,false);
 /* palms */
 const pg=palmGeo();inst(pg.trunk,MT.palmBark,palm);const fm=MT.frond.clone();ALLM.push(fm);fm.userData.env=1;windify(fm,.1);inst(pg.fr,fm,palm);inst(pg.nuts,mstd({color:'#5a4a2a',roughness:.8}),palm);
 /* grass tufts */
 const tuft=(()=>{const a=new THREE.PlaneGeometry(.55,.38);a.translate(0,.19,0);const b=a.clone().rotateY(PI/2);const g=merge([a,b]);const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);return g})();
 const tl=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const t=map[y*W+x];if(t!==G&&t!==TR)continue;let nearP=false;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const q=at(x+i,y+j);if(q===P||q===CO||q===WL||q===CA)nearP=true}
  const k=nearP?2:7;for(let i=0;i<k;i++){const px=(x+rnd())*U,pz=(y+rnd())*U;tl.push([px,0,pz,rr(0,TAU),rr(.7,1.35)])}}
 for(let i=0;i<tl.length;i++){const j=(rnd()*tl.length)|0;[tl[i],tl[j]]=[tl[j],tl[i]]}
 const gmat=mstd({map:TX.tuft,alphaTest:.5,side:THREE.DoubleSide,roughness:1,color:'#d8e0b0'});windify(gmat,.06,true);
 GRASS=inst(tuft,gmat,tl,false);GRASS.userData.n=tl.length;
 /* flowers and shrubs in beds and along the church */
 const fl=[],fc=[],sh=[];const FC=['#e0566e','#f6f1e4','#f2c94c','#a989d6','#f08a4b','#e88fb4'];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(map[y*W+x]===FL){for(let i=0;i<5;i++){const px=(x+rnd())*U,pz=(y+rnd())*U;sh.push([px,0,pz,rr(0,TAU),rr(.35,.55)]);for(let k=0;k<7;k++){fl.push([px+rr(-.35,.35),rr(.32,.5),pz+rr(-.35,.35),0,rr(.8,1.2)]);fc.push(new THREE.Color(FC[(x*3+y+i)%6]))}}}
 for(const[x0,x1,z]of[[27.4,38.6,38.4],[45.4,56.6,38.4]])for(let x=x0;x<x1;x+=.7){sh.push([x,0,z,rr(0,TAU),rr(.4,.55)]);if(rnd()<.6){fl.push([x,rr(.4,.55),z+.1,0,1]);fc.push(new THREE.Color(FC[(x*7|0)%6]))}}
 inst(tf(new THREE.IcosahedronGeometry(1,1),0,.5,0,0,0,0,1,.75,1),MT.hedge,sh);
 inst(new THREE.IcosahedronGeometry(.07,0),mstd({color:'#ffffff',roughness:.6}),fl,false,fc);
 /* hedges */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(map[y*W+x]===HG){const h=1.25+hash(x,y)*.1;add(MT.hedge,bxg(x*U+.15,0,y*U+.15,x*U+U-.15,h,y*U+U-.15),.6);if(at(x+1,y)===HG)add(MT.hedge,bxg(x*U+U-.2,0,y*U+.15,x*U+U+.2,h,y*U+U-.15),.6);if(at(x,y+1)===HG)add(MT.hedge,bxg(x*U+.15,0,y*U+U-.2,x*U+U-.15,h,y*U+U+.2),.6)}
}
