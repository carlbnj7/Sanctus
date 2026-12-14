const cv=$('cv'),stage=$('stage');
const PI=Math.PI,TAU=PI*2,U=1.5;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sstep=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const hash=(x,y)=>{let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967296};
const hr=(x,y,i)=>hash(x*31+i*977,y*17+i*613);
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const rr=(a,b)=>a+(b-a)*rnd();
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* ---------- tile world (gameplay grid: 1 tile = 1.5 m) ---------- */
const W=56,H=40;
const G=0,P=1,WL=2,WD=3,ST=4,SA=5,WA=6,TR=7,FL=8,PW=9,CA=10,CO=11,RL=12,HG=13;
const map=new Uint8Array(W*H);
const at=(x,y)=>x<0||y<0||x>=W||y>=H?TR:map[y*W+x];
const rect=(a,b,c,d,t)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)if(x>=0&&y>=0&&x<W&&y<H)map[y*W+x]=t};
const set=(x,y,t)=>rect(x,y,x,y,t);
const box=(a,b,c,d,f)=>{rect(a,b,c,d,WL);rect(a+1,b+1,c-1,d-1,f)};
rect(3,26,50,27,P);rect(26,25,29,29,P);rect(18,30,38,37,CO);rect(27,32,29,34,WA);
rect(41,12,41,25,P);rect(14,12,14,25,P);rect(47,24,47,25,P);rect(8,28,8,29,P);rect(47,28,47,29,P);rect(6,14,7,25,P);
box(18,4,37,24,ST);box(37,4,45,11,WD);box(11,5,17,11,ST);box(42,15,52,23,WD);box(4,30,12,36,WD);box(43,30,51,36,WD);
rect(19,5,36,10,SA);for(let x=19;x<=36;x++)if(x<26||x>29)set(x,11,RL);rect(26,11,29,23,CA);
for(const y of[13,15,17,19,21]){rect(20,y,24,y,PW);rect(31,y,35,y,PW)}
for(const[x,y,t]of[[27,24,CA],[28,24,CA],[37,7,SA],[37,8,SA],[41,11,WD],[14,11,ST],[47,23,WD],[8,30,WD],[47,30,WD]])set(x,y,t);
rect(1,12,11,12,HG);rect(1,13,1,25,HG);rect(11,13,11,25,HG);rect(11,17,11,18,G);
rect(2,14,4,17,FL);rect(9,14,10,17,FL);rect(9,21,10,24,FL);rect(3,20,4,22,WA);
const SIGNS=[['St. Clare Church',23.4,25.75],['Sacristy',43.4,13],['Bell tower',16.2,13.2],['Rectory',49.8,25],['Mary garden',9.3,25.6],['Bakery',10.6,29],["Lola's house",50.2,29],['Town square',22.3,29.3]];
{let s=11;const rn=()=>(s=s*16807%2147483647)/2147483647;
 for(let x=0;x<W;x++){map[x]=TR;map[(H-1)*W+x]=TR}for(let y=0;y<H;y++){map[y*W]=TR;map[y*W+W-1]=TR}
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){let ok=true;for(let j=-1;j<=1&&ok;j++)for(let i=-1;i<=1;i++)if(at(x+i,y+j)!==G){ok=false;break}
  if(ok&&!SIGNS.some(q=>Math.abs(q[1]-x-.5)<2.5&&Math.abs(q[2]-y-.5)<1.6)&&rn()<.12)set(x,y,TR)}
 for(let x=1;x<W-1;x++)for(const y of[1,H-2])if(at(x,y)===G&&at(x,y===1?2:H-3)===G&&rn()<.45)set(x,y,TR);
 for(let y=1;y<H-1;y++)for(const x of[1,W-2])if(at(x,y)===G&&at(x===1?2:W-3,y)===G&&rn()<.45)set(x,y,TR);
}
const OB=[
 {id:'saltar1',x:19,y:5,w:2,h:1,n:'Altar of Our Lady'},{id:'saltar2',x:35,y:5,w:2,h:1,n:'Altar of St. Joseph'},
 {id:'altar',x:25,y:5,w:6,h:2,n:'High altar'},{id:'tab',x:27,y:5,w:2,h:1,n:'Tabernacle'},
 {id:'c1',x:24,y:6,w:1,h:1,s:0,n:'Light the left altar candles'},{id:'c2',x:31,y:6,w:1,h:1,s:0,n:'Light the right altar candles'},
 {id:'ambo',x:22,y:8,w:1,h:1,n:'Ambo'},{id:'wreath',x:20,y:9,w:1,h:1,n:'Advent wreath'},
 {id:'chair',x:33,y:8,w:1,h:1,n:"Presider's chair"},{id:'bench',x:35,y:8,w:1,h:2,n:"Servers' bench"},
 {id:'cred',x:32,y:5,w:2,h:1,n:'Credence table'},{id:'xstand',x:22,y:6,w:1,h:1,n:'Cross stand'},
 {id:'cstand',x:34,y:6,w:1,h:1,n:'Crosier stand'},{id:'organ',x:34,y:22,w:2,h:2,n:'Organ'},
 {id:'font',x:25,y:23,w:1,h:1,n:'Holy water'},{id:'ward',x:39,y:5,w:2,h:1,n:'Vestment wardrobe'},
 {id:'cab',x:42,y:5,w:2,h:1,n:'Sacristy cabinet'},{id:'vtable',x:40,y:8,w:2,h:1,n:'Vesting table'},
 {id:'sink',x:44,y:9,w:1,h:1,n:'Sacrarium'},{id:'rope',x:14,y:8,w:1,h:1,s:0,n:'Bell rope'},
 {id:'desk',x:43,y:16,w:2,h:1,n:"Father's desk"},{id:'shelf',x:48,y:16,w:3,h:1,n:'Bookshelf'},
 {id:'bed',x:51,y:20,w:1,h:2},{id:'rtable',x:45,y:19,w:2,h:1,n:'Dining table'},
 {id:'grotto',x:5,y:13,w:2,h:1,n:'Grotto of Our Lady'},{id:'gbench',x:8,y:19,w:2,h:1,n:'Garden bench'},
 {id:'stall1',x:20,y:31,w:2,h:1,n:'Fruit stall'},{id:'stall2',x:35,y:35,w:2,h:1,n:'Candle stall'},
 {id:'oven',x:5,y:31,w:2,h:1,n:'Bread oven'},{id:'counter',x:5,y:34,w:3,h:1,n:'Bakery counter'},
 {id:'ltable',x:45,y:32,w:2,h:1,n:'Nativity set'},{id:'lbed',x:50,y:33,w:1,h:2},
 {id:'fount',x:27,y:32,w:3,h:3,s:0,n:'Fountain'},
 {id:'lamp',x:19,y:30,w:1,h:1},{id:'lamp',x:37,y:30,w:1,h:1},{id:'lamp',x:19,y:37,w:1,h:1},{id:'lamp',x:37,y:37,w:1,h:1},
 {id:'sqb',x:24,y:36,w:2,h:1,n:'Bench'},{id:'sqb',x:31,y:31,w:2,h:1,n:'Bench'}
];
const SG=new Uint8Array(W*H);
for(let i=0;i<W*H;i++)SG[i]=[WL,WA,TR,PW,RL,HG].includes(map[i])?1:0;
for(const o of OB)if(o.s!==0)for(let y=o.y;y<o.y+o.h;y++)for(let x=o.x;x<o.x+o.w;x++)SG[y*W+x]=1;
const COLS=[[25.8,8.4,.42],[30.2,8.4,.42],[25.6,26.1,.2],[30.4,26.1,.2],[19.5,30.5,.16],[37.5,30.5,.16],[19.5,37.5,.16],[37.5,37.5,.16]];
const OBI=id=>OB.find(o=>o.id===id);
/* buildings: tile box, interior floor height (m), ceiling height (m), roof top (m) */
const BLD=[
 {id:'church',x0:18,y0:4,x1:37,y1:24,fl:.3,ceil:13,top:19},
 {id:'sacristy',x0:37,y0:4,x1:45,y1:11,fl:.75,ceil:4.6,top:7.4},
 {id:'tower',x0:11,y0:5,x1:17,y1:11,fl:.15,ceil:12.4,top:25},
 {id:'rectory',x0:42,y0:15,x1:52,y1:23,fl:.15,ceil:3.7,top:7.2},
 {id:'bakery',x0:4,y0:30,x1:12,y1:36,fl:.15,ceil:3.5,top:6.6},
 {id:'lola',x0:43,y0:30,x1:51,y1:36,fl:.15,ceil:3.5,top:6.6}];
const inB=(b,x,y)=>x>=b.x0+1&&x<b.x1&&y>=b.y0+1&&y<b.y1;
function bldAt(x,y){for(const b of BLD)if(inB(b,x,y))return b;return null}
/* floor height in metres at a tile position */
function hAt(x,y){
 if(x>=19&&x<37&&y>=5&&y<24){
  if(x>=25.8&&x<=30.2&&y>=5&&y<8)return 1.05;
  if(x>=25.6&&x<=30.4&&y>=8&&y<8.35)return .9;
  if(y<11.95)return .75;if(y<12.25)return .6;if(y<12.55)return .45;return .3}
 if(y>=24&&y<25&&x>=27&&x<29)return .3;
 if(x>=25.5&&x<=30.5&&y>=25&&y<25.9)return y<25.3?.225:y<25.6?.15:.075;
 if(x>=37&&x<38&&y>=7&&y<9)return .75;
 if(x>=38&&x<45&&y>=5&&y<11)return .75;
 if(x>=41&&x<42&&y>=11&&y<12)return .75*Math.ceil((12-y)*4-1e-6)/4;
 const b=bldAt(x,y);if(b)return b.fl;
 for(const[dx,dy]of[[14,11],[47,23],[8,30],[47,30]])if(x>=dx&&x<dx+1&&y>=dy&&y<dy+1)return .15;
 return 0}

/* ---------- renderer, scene, post ---------- */
let touch=matchMedia('(pointer:coarse)').matches;
let Q=LS.get('altar3d-q')||(touch?'low':'high');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
THREE.ColorManagement.legacyMode=false;
renderer.shadowMap.enabled=true;
const ANI=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const canHDR=renderer.capabilities.isWebGL2&&(renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float'));
if(!canHDR&&Q==='high')Q='low';
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(55,1.6,.08,1800);
scene.add(camera);
const GRADE={uniforms:{tDiffuse:{value:null},exposure:{value:1},time:{value:0},vig:{value:.85},sat:{value:1.1},tint:{value:new THREE.Vector3(1.03,1,.96)}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float exposure,time,vig,sat;uniform vec3 tint;varying vec2 vUv;
 vec3 aces(vec3 v){v*=.6;return clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);}
 vec3 srgb(vec3 c){return mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031308)));}
 void main(){vec3 c=texture2D(tDiffuse,vUv).rgb*exposure;c=aces(c);c=srgb(c);
  float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
  c*=mix(vec3(.96,.99,1.05),tint,smoothstep(.1,.7,l));
  c=mix(c,c*c*(3.-2.*c),.18);
  vec2 q=vUv-.5;c*=1.-dot(q,q)*vig;
  float n=fract(sin(dot(vUv*vec2(1271.3,1713.7)+fract(time),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.018;
  gl_FragColor=vec4(c,1.);}`};
let composer=null,bloom=null,grade=null,sunSize=0;
function setupPost(){
 if(composer){composer.renderTarget1.dispose();composer.renderTarget2.dispose();composer=null}
 if(Q!=='high'){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.82;renderer.outputEncoding=THREE.sRGBEncoding;renderer.shadowMap.type=THREE.PCFShadowMap}
 else{renderer.toneMapping=THREE.NoToneMapping;renderer.outputEncoding=THREE.LinearEncoding;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});
  composer=new THREE.EffectComposer(renderer,rt);composer.addPass(new THREE.RenderPass(scene,camera));
  bloom=new THREE.UnrealBloomPass(new THREE.Vector2(256,256),.5,.6,.92);
  for(const t of[bloom.renderTargetBright,...bloom.renderTargetsHorizontal,...bloom.renderTargetsVertical])t.texture.type=THREE.HalfFloatType;
  composer.addPass(bloom);grade=new THREE.ShaderPass(GRADE);composer.addPass(grade)}
 const ns=Q==='high'?2048:1024;if(sun&&ns!==sunSize){sunSize=ns;sun.shadow.mapSize.set(ns,ns);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 for(const m of ALLM)m.needsUpdate=true;
 if(GRASS)GRASS.count=Math.floor(GRASS.userData.n*(Q==='high'?1:.45));
 resize()}
let cssW=1,cssH=1;
function resize(){const r=stage.getBoundingClientRect();cssW=Math.max(1,Math.round(r.width));cssH=Math.max(1,Math.round(r.height));
 let pr=Math.min(devicePixelRatio||1,Q==='high'?1.75:1.5);pr=Math.min(pr,Math.sqrt((Q==='high'?2.6e6:1.5e6)/(cssW*cssH)));
 renderer.setPixelRatio(pr);renderer.setSize(cssW,cssH,false);camera.aspect=cssW/cssH;camera.fov=camera.aspect<1?68:55;camera.updateProjectionMatrix();
 if(composer){composer.setPixelRatio(pr);composer.setSize(cssW,cssH)}}

/* ---------- procedural textures ---------- */
const ALLM=[];
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h||w;return [c,c.getContext('2d')]}
function T(c,srgb,rx,ry){const t=new THREE.CanvasTexture(c);if(srgb)t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANI;if(rx)t.repeat.set(rx,ry||rx);return t}
const NS=256,NZ=new Float32Array(NS*NS);
{const tn=(x,y,p)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);const h=(a,b)=>hash(((a%p)+p)%p,((b%p)+p)%p);const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){let s=0,a=.5,f=4/NS;for(let o=0;o<5;o++){s+=a*tn(x*f,y*f,4<<o);a*=.5;f*=2}NZ[y*NS+x]=s/.97}}
const nz=(x,y)=>NZ[((y|0)&255)*NS+((x|0)&255)];
const nzb=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;return lerp(lerp(nz(xi,yi),nz(xi+1,yi),fx),lerp(nz(xi,yi+1),nz(xi+1,yi+1),fx),fy)};
function nrm(hc,k){const w=hc.width,h=hc.height,src=hc.getContext('2d').getImageData(0,0,w,h).data;const[c,g]=cnv(w,h);const im=g.createImageData(w,h),d=im.data;
 const Hh=(x,y)=>src[((((y+h)%h)*w)+((x+w)%w))*4]/255;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(Hh(x+1,y)-Hh(x-1,y))*k,dy=(Hh(x,y+1)-Hh(x,y-1))*k,l=Math.hypot(dx,dy,1),i=(y*w+x)*4;d[i]=(-dx/l*.5+.5)*255;d[i+1]=(dy/l*.5+.5)*255;d[i+2]=(1/l*.5+.5)*255;d[i+3]=255}
 g.putImageData(im,0,0);return c}
/* fill a canvas per pixel: f(x,y) -> [r,g,b] (0-255) */
function px(g,w,h,f){const im=g.createImageData(w,h),d=im.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=f(x,y),i=(y*w+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=c[3]==null?255:c[3]}g.putImageData(im,0,0)}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const mulc=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const TX={};
function makeTextures(){
 const S=512;
 /* grass */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);const A=hex('#4f6e2b'),B=hex('#7a9540'),C=hex('#98a052'),D=hex('#6b6a3a');
  px(g,S,S,(x,y)=>{const n=nzb(x*.5,y*.5),m=nz(x*2+50,y*2+90);let col=mixc(A,B,clamp(n*1.6-.3,0,1));col=mixc(col,C,clamp((m-.62)*3,0,1));col=mixc(col,D,clamp((nz(x+130,y+70)-.68)*3,0,.6));return mulc(col,.9+hash(x,y)*.18)});
  px(hg,S,S,(x,y)=>{const v=90+nz(x*2,y*2)*60;return[v,v,v]});
  g.lineCap=hg.lineCap='round';
  for(let i=0;i<5200;i++){const x=rnd()*S,y=rnd()*S,a=rnd()*TAU,l=3+rnd()*7,t=rnd();g.strokeStyle=t<.4?'#3f5f22':t<.8?'#86a54a':'#a9b866';g.lineWidth=1+rnd();
   for(const[gg,col]of[[g,null],[hg,'#d8d8d8']]){if(col)gg.strokeStyle=col;gg.beginPath();for(const ox of[-S,0,S])for(const oy of[-S,0,S]){gg.moveTo(x+ox,y+oy);gg.lineTo(x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l)}gg.stroke()}}
  TX.grass=T(c,1);TX.grassN=T(nrm(hc,2.2))}
 /* dirt path */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);const A=hex('#9b8463'),B=hex('#c2ab85'),C=hex('#7a6447');
  px(g,S,S,(x,y)=>{const n=nzb(x*.6+20,y*.6),m=nz(x*3,y*3);let col=mixc(A,B,n);col=mixc(col,C,clamp((m-.6)*2.5,0,.7));return mulc(col,.92+hash(x+3,y)*.16)});
  px(hg,S,S,(x,y)=>{const v=110+nz(x*3+40,y*3)*50;return[v,v,v]});
  for(let i=0;i<900;i++){const x=rnd()*S,y=rnd()*S,r=1.5+rnd()*rnd()*7,t=rnd();const col=t<.5?'#a69a8a':t<.8?'#8a7a68':'#cfc2ad';
   for(const ox of[-S,0,S])for(const oy of[-S,0,S]){const X=x+ox,Y=y+oy;if(X<-10||Y<-10||X>S+10||Y>S+10)continue;
    g.fillStyle='rgba(50,35,20,.35)';g.beginPath();g.ellipse(X+1,Y+1.4,r,r*.75,0,0,TAU);g.fill();g.fillStyle=col;g.beginPath();g.ellipse(X,Y,r,r*.75,0,0,TAU);g.fill();
    const q=hg.createRadialGradient(X-r*.2,Y-r*.2,0,X,Y,r);q.addColorStop(0,'#fff');q.addColorStop(1,'#888');hg.fillStyle=q;hg.beginPath();hg.ellipse(X,Y,r,r*.75,0,0,TAU);hg.fill()}}
  TX.dirt=T(c,1);TX.dirtN=T(nrm(hc,3))}
 /* cobblestone */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);g.fillStyle='#6d6355';g.fillRect(0,0,S,S);hg.fillStyle='#202020';hg.fillRect(0,0,S,S);
  const n=8,cs=S/n;for(let j=0;j<n;j++)for(let i=0;i<n*1.0;i++){const off=(j&1)*cs*.5,x=i*cs+off+rr(-3,3),y=j*cs+rr(-3,3),w=cs-rr(5,9),h=cs-rr(5,9);const v=rnd();const base=v<.3?'#a39a8c':v<.6?'#8f8678':v<.85?'#b5aa98':'#7d7468';
   for(const ox of[-S,0,S]){const X=x+ox;if(X>S+cs||X<-cs)continue;g.fillStyle=base;g.beginPath();g.roundRect?g.roundRect(X+4,y+4,w,h,cs*.28):g.rect(X+4,y+4,w,h);g.fill();
    const q=g.createLinearGradient(X,y,X+w,y+h);q.addColorStop(0,'rgba(255,255,255,.16)');q.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=q;g.fill();
    const hq=hg.createRadialGradient(X+4+w*.45,y+4+h*.4,2,X+4+w/2,y+4+h/2,w*.62);hq.addColorStop(0,'#fff');hq.addColorStop(.7,'#c0c0c0');hq.addColorStop(1,'#404040');hg.fillStyle=hq;hg.beginPath();hg.roundRect?hg.roundRect(X+4,y+4,w,h,cs*.28):hg.rect(X+4,y+4,w,h);hg.fill()}}
  const im=g.getImageData(0,0,S,S),d=im.data;for(let i=0;i<S*S;i++){const k=.86+nz(i%S*3,(i/S|0)*3)*.26;d[i*4]*=k;d[i*4+1]*=k;d[i*4+2]*=k}g.putImageData(im,0,0);
  TX.cob=T(c,1);TX.cobN=T(nrm(hc,4))}
 /* marble: nave checker */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);const A=hex('#e8e1d4'),B=hex('#a8958e'),VA=hex('#9d958a'),VB=hex('#6f5d57');
  px(g,S,S,(x,y)=>{const ck=((x>>8)+(y>>8))&1,t=nzb(x*.7+ck*90,y*.7),v=Math.abs(Math.sin((x+y*.6)*.018+t*9));const vein=Math.pow(1-v,14);let col=ck?B:A;col=mixc(col,ck?VB:VA,vein*.8+(t-.5)*.25);
   const gx=x&255,gy=y&255;if(gx<2||gy<2)col=mulc(col,.72);return col});
  px(hg,S,S,(x,y)=>{const gx=x&255,gy=y&255;const v=gx<2||gy<2?60:200;return[v,v,v]});
  TX.marble=T(c,1);TX.marbleN=T(nrm(hc,1.2))}
 /* marble: sanctuary inlay */
 {const[c,g]=cnv(S);const A=hex('#ece5d8');px(g,S,S,(x,y)=>{const t=nzb(x*.8,y*.8),v=Math.abs(Math.sin((x*.7-y)*.02+t*8));return mixc(A,hex('#a59c90'),Math.pow(1-v,16)*.7)});
  g.strokeStyle='#b8902f';g.lineWidth=6;g.strokeRect(10,10,S-20,S-20);g.fillStyle='#7d2430';g.beginPath();g.arc(S/2,S/2,120,0,TAU);g.fill();g.strokeStyle='#c9a246';g.lineWidth=8;g.stroke();
  g.fillStyle='#e9e1d2';g.beginPath();g.arc(S/2,S/2,74,0,TAU);g.fill();g.fillStyle='#2f5a4a';for(let i=0;i<8;i++){const a=i*TAU/8;g.save();g.translate(S/2+Math.cos(a)*97,S/2+Math.sin(a)*97);g.rotate(a+PI/4);g.fillRect(-11,-11,22,22);g.restore()}
  for(const[x,y]of[[60,60],[S-60,60],[60,S-60],[S-60,S-60]]){g.fillStyle='#7d2430';g.beginPath();g.arc(x,y,28,0,TAU);g.fill();g.strokeStyle='#c9a246';g.lineWidth=5;g.stroke()}
  g.fillStyle='#c9a246';g.beginPath();g.arc(S/2,S/2,30,0,TAU);g.fill();TX.sanct=T(c,1)}
 /* wood floor */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);const A=hex('#8a5a33'),B=hex('#b07a47');
  px(g,S,S,(x,y)=>{const pl=y>>6,o=hash(pl,3)*S,t=nzb((x+o)*.08,y*1.6+pl*40),k=.82+hash(pl,9)*.3;let col=mulc(mixc(A,B,t),k);const e=(x+o+pl*97)%256;if((y&63)<2||e<2)col=mulc(col,.5);return col});
  px(hg,S,S,(x,y)=>{const pl=y>>6,o=hash(pl,3)*S,e=(x+o+pl*97)%256;const v=(y&63)<2||e<2?40:180+nzb(x*.1,y*1.6)*40;return[v,v,v]});TX.wood=T(c,1);TX.woodN=T(nrm(hc,1.5))}
 /* ashlar stone (exterior + interior) */
 const ashlar=(base,mort,var1,k)=>{const[c,g]=cnv(S),[hc,hg]=cnv(S);const B=hex(base),M=hex(mort);const rows=4,rh=S/rows;const bt=[];for(let j=0;j<rows;j++)for(let i=0;i<3;i++)bt.push(.84+hash(i,j+k)*.22);
  px(g,S,S,(x,y)=>{const j=Math.floor(y/rh),off=(j&1)*S/6,xx=(x+off)%S,i=Math.floor(xx/(S/3)),bx=xx%(S/3),by=y%rh;const e=Math.min(bx,S/3-bx,by,rh-by);
   if(e<3)return mulc(M,.95+hash(x,y)*.1);let col=mulc(B,bt[j*3+i]*(.9+nz(x*2+i*40,y*2)*.2));col=mixc(col,hex(var1),clamp((nz(x*.5+70,y*.5+j*30)-.55)*2,0,.5));
   const streak=nz(x*4,y*.25)*clamp(1-by/rh,0,1);col=mulc(col,1-streak*.12);if(e<7)col=mulc(col,.82+e*.025);return col});
  px(hg,S,S,(x,y)=>{const j=Math.floor(y/rh),off=(j&1)*S/6,xx=(x+off)%S,bx=xx%(S/3),by=y%rh;const e=Math.min(bx,S/3-bx,by,rh-by);const v=e<3?30:e<8?90+e*12:190+nz(x*3,y*3)*50;return[v,v,v]});
  return[T(c,1),T(nrm(hc,2.5))]};
 [TX.ash,TX.ashN]=ashlar('#cfc3ad','#a69c8c','#9a8f7d',0);
 [TX.ashi,TX.ashiN]=ashlar('#e6dccb','#cfc4b2','#c2b49b',5);
 /* stucco */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);px(g,S,S,(x,y)=>{const n=nzb(x*.6,y*.6),m=nz(x*3,y*3);const v=226+(n-.5)*26+(m-.5)*14;const st=clamp((nz(x*1.5+100,y*.4)-.6)*1.5,0,.25);return mulc([v,v-3,v-9],1-st)});
  px(hg,S,S,(x,y)=>{const v=128+(nz(x*3,y*3)-.5)*140;return[v,v,v]});TX.stucco=T(c,1);TX.stuccoN=T(nrm(hc,1.6))}
 /* clay roof tiles */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);const cols=8,rows=8,cw=S/cols,rh=S/rows;
  px(g,S,S,(x,y)=>{const i=Math.floor(x/cw),j=Math.floor(y/rh),u=(x%cw)/cw,v=(y%rh)/rh;const tone=.78+hash(i,j)*.32;const sh=.55+.45*Math.sin(u*PI);let col=mulc(hex('#b2593a'),tone*sh*(1-.25*v));col=mixc(col,hex('#6b6a4a'),clamp((nz(x*.8,y*.8)-.62)*2,0,.45));return col});
  px(hg,S,S,(x,y)=>{const u=(x%cw)/cw,v=(y%rh)/rh;const val=40+Math.sin(u*PI)*160+(1-v)*40;return[val,val,val]});TX.roof=T(c,1);TX.roofN=T(nrm(hc,3))}
 /* copper patina */
 {const[c,g]=cnv(S);px(g,S,S,(x,y)=>{const n=nzb(x*.7,y*.5),s=nz(x*5,y*.3);let col=mixc(hex('#4f8a76'),hex('#86b9a3'),n);col=mixc(col,hex('#2f4f45'),clamp((s-.55)*2,0,.6));if((x%64)<3)col=mulc(col,.7);return col});TX.copper=T(c,1)}
 /* coffered vault */
 {const[c,g]=cnv(S),[hc,hg]=cnv(S);const n=2,cs=S/n;g.fillStyle='#efe6d2';g.fillRect(0,0,S,S);hg.fillStyle='#fff';hg.fillRect(0,0,S,S);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i*cs,y=j*cs;for(let k=0;k<3;k++){const m=26+k*16;g.fillStyle=['#e2d6bd','#d3c4a5','#c3b08c'][k];g.fillRect(x+m,y+m,cs-m*2,cs-m*2);hg.fillStyle=['#c0c0c0','#808080','#404040'][k];hg.fillRect(x+m,y+m,cs-m*2,cs-m*2)}
   g.fillStyle='#2d4f7a';g.fillRect(x+74,y+74,cs-148,cs-148);g.fillStyle='#d9ad4a';g.beginPath();for(let p=0;p<8;p++){const a=p*TAU/8;g.ellipse(x+cs/2+Math.cos(a)*16,y+cs/2+Math.sin(a)*16,10,6,a,0,TAU)}g.fill();g.beginPath();g.arc(x+cs/2,y+cs/2,9,0,TAU);g.fillStyle='#f3d27a';g.fill();
   g.strokeStyle='#c8a04a';g.lineWidth=3;g.strokeRect(x+26,y+26,cs-52,cs-52)}
  TX.coffer=T(c,1);TX.cofferN=T(nrm(hc,3))}
 /* dome interior: blue with gold stars */
 {const[c,g]=cnv(S);const q=g.createLinearGradient(0,0,0,S);q.addColorStop(0,'#1c2f63');q.addColorStop(1,'#2f4f8f');g.fillStyle=q;g.fillRect(0,0,S,S);
  for(let i=0;i<260;i++){const x=rnd()*S,y=rnd()*S*.92,r=1.5+rnd()*3.5;g.fillStyle='#f0cd72';g.beginPath();for(let p=0;p<10;p++){const a=p*PI/5,rad=p&1?r*.4:r;g.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad)}g.fill()}
  g.fillStyle='#caa04a';for(let i=0;i<8;i++)g.fillRect(i*S/8-3,0,6,S);g.fillRect(0,S-26,S,12);TX.domeIn=T(c,1)}
 /* red carpet runner (u across, v along) */
 {const[c,g]=cnv(256);px(g,256,256,(x,y)=>{const n=nz(x*3,y*3);let col=mulc(hex('#8e1f24'),.85+n*.3);if(x<14||x>241)col=mulc(hex('#5e1116'),.9+n*.2);if((x>=16&&x<24)||(x>231&&x<=239))col=hex('#c9a046');return col});TX.carpet=T(c,1)}
 /* bark */
 {const[c,g]=cnv(256),[hc,hg]=cnv(256);px(g,256,256,(x,y)=>{const n=nz(x*4,y*.6),m=nz(x*2+60,y*2);return mulc(mixc(hex('#5a4a3c'),hex('#8f8070'),m),.7+n*.5)});
  px(hg,256,256,(x,y)=>{const v=nz(x*4,y*.6)*255;return[v,v,v]});TX.bark=T(c,1);TX.barkN=T(nrm(hc,3))}
 /* leaves (alpha) */
 {const[c,g]=cnv(S);const greens=['#3d6b2a','#4f7d33','#5f8f3c','#2f5a24','#6f9a45','#476f2e'];
  for(let i=0;i<620;i++){const x=rr(30,S-30),y=rr(30,S-30),dd=Math.hypot(x-S/2,y-S/2)/(S/2);if(dd>1||rnd()<dd*dd*.8)continue;const a=rnd()*TAU,l=rr(14,26),w=l*rr(.34,.46);
   g.save();g.translate(x,y);g.rotate(a);g.fillStyle=greens[(rnd()*6)|0];g.beginPath();g.ellipse(0,0,l,w,0,0,TAU);g.fill();g.strokeStyle='rgba(20,40,15,.45)';g.lineWidth=1.4;g.beginPath();g.moveTo(-l,0);g.lineTo(l,0);g.stroke();
   g.fillStyle='rgba(255,255,220,.12)';g.beginPath();g.ellipse(-l*.2,-w*.3,l*.6,w*.4,0,0,TAU);g.fill();g.restore()}
  TX.leaf=T(c,1);TX.leaf.wrapS=TX.leaf.wrapT=THREE.ClampToEdgeWrapping}
 /* palm frond (alpha) */
 {const[c,g]=cnv(128,512);g.strokeStyle='#6b7a3a';g.lineWidth=5;g.beginPath();g.moveTo(64,512);g.lineTo(64,0);g.stroke();
  for(let y=20;y<500;y+=9){const l=58*Math.sin(clamp(y/512,0,1)*PI)*.95+6;for(const s of[-1,1]){g.strokeStyle=['#3f6a2a','#557f34','#4a7430'][(y/9|0)%3];g.lineWidth=6;g.beginPath();g.moveTo(64,y);g.quadraticCurveTo(64+s*l*.6,y+6,64+s*l,y+22);g.stroke()}}
  TX.frond=T(c,1);TX.frond.wrapS=TX.frond.wrapT=THREE.ClampToEdgeWrapping}
 /* grass tuft (alpha) */
 {const[c,g]=cnv(256);for(let i=0;i<46;i++){const x=128+rr(-70,70),h=rr(110,240),b=rr(-50,50),wdt=rr(5,9);const t=rnd();g.fillStyle=t<.3?'#4d6d2a':t<.7?'#6f8e3c':'#93a453';
   g.beginPath();g.moveTo(x-wdt,256);g.quadraticCurveTo(x+b*.3,256-h*.6,x+b,256-h);g.quadraticCurveTo(x+b*.3+wdt*.3,256-h*.6,x+wdt,256);g.fill()}
  TX.tuft=T(c,1);TX.tuft.wrapS=TX.tuft.wrapT=THREE.ClampToEdgeWrapping}
 /* water ripples (normal) */
 {const[hc,hg]=cnv(256);px(hg,256,256,(x,y)=>{const v=128+Math.sin((x+nz(x*2,y*2)*40)*.1)*30+Math.sin((y*.7+x*.3+nz(x,y+60)*50)*.13)*30+(nz(x*4,y*4)-.5)*60;return[v,v,v]});TX.waterN=T(nrm(hc,2))}
 /* stained glass atlas: 6 lancets side by side */
 {const w=96,h=320,[c,g]=cnv(w*6,h);const pal=[['#c0283c','#e9b63b','#2b5fb8','#3f9a5a'],['#2b5fb8','#7f3fb0','#e9b63b','#c0283c'],['#3f9a5a','#e9b63b','#c0283c','#2b5fb8'],['#7f3fb0','#2b5fb8','#e0708f','#e9b63b'],['#e9b63b','#c0283c','#2b5fb8','#2f8f9a'],['#2b5fb8','#e9b63b','#7f3fb0','#3f9a5a']];
  for(let k=0;k<6;k++){const X=k*w,pp=pal[k];g.fillStyle='#101418';g.fillRect(X,0,w,h);
   for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=16){const v=hash(x+k*31,y);g.fillStyle=v<.55?pp[0]:v<.75?pp[1]:v<.9?pp[2]:pp[3];g.globalAlpha=.75+hash(y,x+k)*.25;g.fillRect(X+x+1.5,y+1.5,13,13)}
   g.globalAlpha=1;for(const cy of[96,210]){g.fillStyle='#101418';g.beginPath();g.arc(X+w/2,cy,38,0,TAU);g.fill();g.fillStyle=pp[1];g.beginPath();g.arc(X+w/2,cy,34,0,TAU);g.fill();g.fillStyle='#f3e6c4';g.beginPath();g.arc(X+w/2,cy-8,12,0,TAU);g.fill();g.fillStyle=pp[2];g.beginPath();g.moveTo(X+w/2-18,cy+28);g.lineTo(X+w/2+18,cy+28);g.lineTo(X+w/2+9,cy+2);g.lineTo(X+w/2-9,cy+2);g.fill();
    g.strokeStyle='#e9c25a';g.lineWidth=3;g.beginPath();g.arc(X+w/2,cy-8,17,PI,0);g.stroke()}
   g.strokeStyle='#14181c';g.lineWidth=4;g.strokeRect(X+2,2,w-4,h-4)}
  TX.glass=T(c,1);TX.glass.wrapS=TX.glass.wrapT=THREE.ClampToEdgeWrapping}
 /* rose window */
 {const[c,g]=cnv(S);const C=S/2;g.fillStyle='#101418';g.fillRect(0,0,S,S);const cols=['#c0283c','#2b5fb8','#e9b63b','#7f3fb0','#3f9a5a'];
  for(let ring=0;ring<4;ring++){const r0=40+ring*52,r1=r0+48,n=8+ring*4;for(let i=0;i<n;i++){const a0=i*TAU/n+.02,a1=(i+1)*TAU/n-.02;g.fillStyle=cols[(i+ring*2)%5];g.beginPath();g.arc(C,C,r1,a0,a1);g.arc(C,C,r0,a1,a0,true);g.closePath();g.fill()}}
  g.fillStyle='#e9b63b';g.beginPath();g.arc(C,C,34,0,TAU);g.fill();g.fillStyle='#c0283c';g.beginPath();g.arc(C,C,16,0,TAU);g.fill();
  g.strokeStyle='#14181c';g.lineWidth=5;for(let i=0;i<16;i++){const a=i*TAU/16;g.beginPath();g.moveTo(C+Math.cos(a)*36,C+Math.sin(a)*36);g.lineTo(C+Math.cos(a)*250,C+Math.sin(a)*250);g.stroke()}
  TX.rose=T(c,1);TX.rose.wrapS=TX.rose.wrapT=THREE.ClampToEdgeWrapping}
 /* awning stripes */
 {const[c,g]=cnv(256);for(let i=0;i<8;i++){g.fillStyle=i&1?'#efe6d0':'#b23a33';g.fillRect(i*32,0,32,256)}TX.awn=T(c,1);
  const[c2,g2]=cnv(256);for(let i=0;i<8;i++){g2.fillStyle=i&1?'#efe6d0':'#2f6b6a';g2.fillRect(i*32,0,32,256)}TX.awn2=T(c2,1)}
 /* dark wood grain */
 {const[c,g]=cnv(256);px(g,256,256,(x,y)=>{const t=nzb(x*.15,y*2),r=Math.sin((t*12+x*.02))*.5+.5;return mulc(mixc(hex('#3b2414'),hex('#6b4426'),r*.6+nz(x,y*3)*.4),1)});TX.dwood=T(c,1)}
 /* light wood */
 {const[c,g]=cnv(256);px(g,256,256,(x,y)=>{const t=nzb(x*.12,y*2+40),r=Math.sin(t*10)*.5+.5;return mixc(hex('#8a5b34'),hex('#c08a55'),r*.6+nz(x*2,y*3)*.4)});TX.lwood=T(c,1)}
 /* gold mosaic */
 {const[c,g]=cnv(256);for(let y=0;y<256;y+=8)for(let x=0;x<256;x+=8){const v=hash(x,y);g.fillStyle=v<.5?'#c99a3a':v<.8?'#e0b555':'#a77c2a';g.fillRect(x+.5,y+.5,7,7)}TX.mosaic=T(c,1)}
 /* books on shelves */
 {const[c,g]=cnv(256);g.fillStyle='#2a1a10';g.fillRect(0,0,256,256);const bc=['#7a2a2a','#2a4a6a','#3a5a2a','#6a5a2a','#4a2a5a','#8a6a3a','#2a2a2a'];for(let r=0;r<4;r++){let x=4;while(x<250){const w=rr(6,14),h=rr(40,58);g.fillStyle=bc[(rnd()*7)|0];g.fillRect(x,r*64+62-h,w,h);g.fillStyle='rgba(230,200,120,.5)';g.fillRect(x+1,r*64+62-h+8,w-2,2);x+=w+1}g.fillStyle='#5a3a20';g.fillRect(0,r*64+60,256,4)}TX.books=T(c,1)}
 /* soft glow sprite */
 {const[c,g]=cnv(64);const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);TX.glow=T(c,1)}
 /* sign boards atlas: 8 rows */
 {const[c,g]=cnv(512,512);for(let i=0;i<8;i++){const y=i*64;g.fillStyle='#5a3a22';g.fillRect(0,y,512,64);const q=g.createLinearGradient(0,y,0,y+64);q.addColorStop(0,'rgba(255,220,170,.18)');q.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=q;g.fillRect(0,y,512,64);
   g.strokeStyle='#d9b45a';g.lineWidth=3;g.strokeRect(5,y+5,502,54);g.fillStyle='#f3e2b6';g.font='700 34px Cinzel, Georgia, serif';g.textAlign='center';g.textBaseline='middle';g.fillText(SIGNS[i][0],256,y+34,480)}
  TX.signs=T(c,1);TX.signs.wrapS=TX.signs.wrapT=THREE.ClampToEdgeWrapping}
 /* splat map for the ground: r=path, g=cobble, b=soil */
 {const[c,g]=cnv(W,H);const im=g.createImageData(W,H),d=im.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=at(x,y),i=(y*W+x)*4;d[i]=(t===P||t===CA||t===ST||t===WD||t===SA||t===WL)?255:0;d[i+1]=(t===CO||(t===WA&&x>=18&&x<=38&&y>=30))?255:0;d[i+2]=t===FL?255:0;d[i+3]=255}
  g.putImageData(im,0,0);TX.splat=new THREE.CanvasTexture(c);TX.splat.magFilter=TX.splat.minFilter=THREE.LinearFilter;TX.splat.generateMipmaps=false}
 /* low-frequency noise for macro variation */
 {const[c,g]=cnv(256);px(g,256,256,(x,y)=>{const v=nz(x,y)*255;return[v,v,v]});TX.noise=T(c,0)}
}
