
/* ---------- buildings ---------- */
const DYN={};const LAMPS=[];let SHAFTS=null;const GLASSM=[];
const lan=(u,v0,v1,w=1.4)=>({u0:u-w/2,u1:u+w/2,v0,v1,arch:1});
const sq=(u,v0,v1,w=1.1)=>({u0:u-w/2,u1:u+w/2,v0,v1});
function twisted(r,h){const g=new THREE.CylinderGeometry(r,r,h,22,44);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),t=(y/h+.5);const rr2=Math.hypot(x,z);if(rr2<.001)continue;const k=1+.2*Math.sin(3*a+t*TAU*3.2);p.setX(i,x*k);p.setZ(i,z*k)}g.computeVertexNormals();g.translate(0,h/2,0);return g}
function candleStick(x,y,z,h,lit,big){const k=big?1:.7;const prof=[[0,0],[.13*k,0],[.13*k,.03],[.07*k,.08],[.05*k,.2*h/.6],[.085*k,.32*h/.6],[.04*k,.42*h/.6],[.035*k,h-.06],[.075*k,h-.03],[.075*k,h],[0,h]];
 add(MT.goldIn,tf(lathe(prof,12),x,y,z),0);const ch=big?.4:.22;add(MT.wax,cylG(.032*(big?1:.8),.032*(big?1:.8),ch,10,x,y+h,z),0);
 const fl=flame(x,y+h+ch+.04,z,big?1:.8);if(lit)lit.push(fl);return fl}
const FLAMES=[];
function flame(x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);const f=new THREE.Mesh(FLG,MT.flame);f.scale.set(s,s,s);g.add(f);
 const sp=new THREE.Sprite(GLOWM);sp.scale.setScalar(.42*s);g.add(sp);scene.add(g);FLAMES.push(g);g.userData.ph=rnd()*9;return g}
let FLG,GLOWM;
function buildChurch(){
 FLG=new THREE.SphereGeometry(.022,8,6);FLG.scale(1,2.3,1);FLG.translate(0,.02,0);
 GLOWM=new THREE.SpriteMaterial({map:TX.glow,color:new THREE.Color(1.5,.9,.4),blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
 const A=MT.ash,I=MT.ashi;
 MT.ashiD=mstd({map:TX.ashi,normalMap:TX.ashiN,roughness:.85,side:THREE.DoubleSide});MT.INT.push(MT.ashiD);
 /* outer walls */
 const nw=[2.25,6.75,11.25,15.75].map(u=>lan(u,3.3,7.7));
 wallZ(18,36,27,1.5,9,nw.map(o=>({...o,ch:1})),A);
 wallZ(7.5,18,27,1.5,14.5,[],A);
 wallZ(18,36,55.5,1.5,9,nw.map(o=>({...o,ch:1})),A);
 wallZ(7.5,18,55.5,1.5,14.5,[{u0:3,u1:6,v0:.75,v1:4.6,arch:1,door:1},{...lan(3.5,9,12.8),ch:1},{...lan(7.5,9,12.8),ch:1}],A);
 wallX(27,57,6,1.5,14.5,[...[5.25,8.25,21.75,24.75].map(u=>({...lan(u,8.6,12.8),ch:1})),{u:15,v:11.7,r:1.25,ch:1,oc:1}],A);
 wallX(27,57,36,1.5,0,[{u0:13.5,u1:16.5,v0:.3,v1:6,arch:1,door:1},...[5.25,8.25,21.75,24.75].map(u=>({...lan(u,3.3,7.8,1.3),ch:1})),{u:15,v:11.4,r:2.6,ch:1,rose:1},{...lan(11.2,14.6,17.4,.8),ch:1},{...lan(18.8,14.6,17.4,.8),ch:1}],A,
  {outline:[[0,0],[30,0],[30,14],[24,14],[24,17.6],[15,22.2],[6,17.6],[6,14],[0,14],[0,0]]});
 /* triumphal arch between nave and sanctuary, and the gable above the sanctuary roof */
 {const o=[[0,8],[0,14.5],[27,14.5],[27,8],[26.1,8]];for(let i=0;i<=24;i++){const a=i/24*PI;o.push([13.5+12.6*Math.cos(a),8+5.1*Math.sin(a)])}o.push([.9,8],[0,8]);wallX(28.5,55.5,17.4,.9,0,[],I,{outline:o});
  const s=new THREE.Shape([new V2(6.72,14.4),new V2(20.28,14.4),new V2(13.5,18.7)]);add(A,tf(new THREE.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false}),28.5,0,17.4),.5);
  const arc=new THREE.CurvePath();const pts=[];for(let i=0;i<=40;i++){const a=i/40*PI;pts.push(new V3(42+12.6*Math.cos(a),8+5.1*Math.sin(a),18.33))}
  add(MT.goldIn,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.12,6,false),0);const p2=pts.map(p=>new V3(p.x,p.y,17.37));add(MT.goldIn,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p2),60,.1,6,false),0)}
 /* floors and steps */
 add(MT.nave,bxg(28.5,0,18.3,55.5,.3,36),1/1.8);
 add(MT.marble,bxg(28.5,0,7.5,55.5,.72,17.925),.5);add(MT.sanct,bxg(28.5,.72,7.5,55.5,.75,17.925),1/4.5);
 add(MT.marble,bxg(28.5,0,17.925,55.5,.6,18.375),.5);add(MT.marble,bxg(28.5,0,18.375,55.5,.45,18.825),.5);
 add(MT.marble,bxg(38.7,.75,7.5,45.3,1.05,12.0),.5);add(MT.marble,bxg(38.4,.75,12.0,45.6,.9,12.525),.5);
 add(MT.marble,bxg(40.5,0,36,43.5,.3,37.5),.5);
 {const c=new THREE.PlaneGeometry(2,16.6);c.rotateX(-PI/2);c.translate(42,.305,27.25);const uv=c.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*8.3);add(MT.carpet,c,0,false);
  const c2=new THREE.PlaneGeometry(3.2,5.2);c2.rotateX(-PI/2);c2.translate(42,.757,15.3);const u2=c2.attributes.uv;for(let i=0;i<u2.count;i++)u2.setY(i,u2.getY(i)*2.6);add(MT.carpet,c2,0,false);
  const c3=new THREE.PlaneGeometry(4.6,2.0);c3.rotateX(-PI/2);c3.translate(42,1.057,11.0);add(MT.carpet,c3,0,false)}
 /* communion rail */
 {const bal=lathe([[0,0],[.06,0],[.06,.04],[.045,.08],[.085,.24],[.055,.44],[.03,.5],[.045,.54],[.055,.6],[0,.6]],8);
  for(const[a,b]of[[28.5,39],[45,55.5]]){add(MT.marble,bxg(a,.75,17.5,b,.9,17.9),.5);add(MT.marble,bxg(a,1.5,17.48,b,1.62,17.92),.5);add(MT.goldIn,bxg(a,1.62,17.62,b,1.64,17.78),.5);
   for(let x=a+.2;x<b-.1;x+=.3)add(MT.marble,tf(bal.clone(),x,.9,17.7),0)}
  for(const x of[39,45])add(MT.marble,bxg(x-.15,.75,17.45,x+.15,1.75,17.95),.5)}
 /* pews */
 for(const y of[13,15,17,19,21])for(const[a,b]of[[20,25],[31,36]]){const x0=a*U+.08,x1=b*U-.08,z=y*U,D=MT.dwood;
  add(D,bxg(x0,.72,z+.72,x1,.77,z+1.3),1);add(D,bxg(x0,.77,z+1.26,x1,1.32,z+1.34),1);add(D,bxg(x0,1.25,z+1.34,x1,1.3,z+1.55),1);
  add(D,bxg(x0,.38,z+.18,x1,.46,z+.42),1);add(MT.red,bxg(x0,.46,z+.2,x1,.49,z+.4),1);
  for(const x of[x0,x1]){add(D,bxg(x-.05,.3,z+.12,x+.05,1.36,z+1.5),1);add(D,tf(cylG(.08,.08,.1,10),x,1.34,z+1.38,0,0,PI/2),0)}}
 /* nave walls: pilasters, cornice, dado, stations */
 for(const[x0,x1,cx]of[[28.5,28.86,28.9],[55.14,55.5,55.1]]){
  for(const z of[18.55,22.5,27,31.5,35.6]){add(I,bxg(x0,.3,z-.4,x1,7.6,z+.4),.5);add(MT.goldIn,bxg(x0-.04,7.45,z-.48,x1+.04,7.9,z+.48),.5)}
  add(I,bxg(Math.min(x0,x1)-(cx<40?0:.12),7.9,18.3,Math.max(x0,x1)+(cx<40?.12:0),8.2,36),.5);
  add(MT.marbleR,bxg(Math.min(x0,x1),.3,18.3,Math.max(x0,x1),1.35,36),.5);
  for(const z of[20.25,24.75,29.25,33.75]){const xs=cx<40?28.5:55.4;add(MT.goldIn,bxg(xs,1.9,z-.36,xs+.1,2.75,z+.36),.5);add(MT.dark,bxg(xs+(cx<40?.06:-.02),2.0,z-.27,xs+(cx<40?.12:.04),2.65,z+.27),.5)}}
 add(MT.marbleR,bxg(28.5,.75,7.5,28.62,1.75,17.4),.5);add(MT.marbleR,bxg(55.38,.75,7.5,55.5,1.75,17.4),.5);add(MT.marbleR,bxg(28.5,.75,7.5,55.5,1.75,7.62),.5);
 for(const z of[7.5,17.4]){}add(I,bxg(28.5,13.05,7.5,28.9,13.5,17.4),.5);add(I,bxg(55.1,13.05,7.5,55.5,13.5,17.4),.5);add(I,bxg(28.5,13.05,7.5,55.5,13.5,7.9),.5);
 /* sanctuary side paintings */
 for(const x of[28.62,55.28]){const s=x<40?1:-1;add(MT.goldIn,bxg(x,5,11.2,x+.12*s,9.3,16.2),.5);add(MT.mosaic,bxg(x+.12*s,5.25,11.45,x+.14*s,9.05,15.95),.5)}
 /* barrel vault with gilded ribs */
 {const vg=new THREE.CylinderGeometry(13.5,13.5,17.7,56,1,true,PI/2,PI);vg.rotateX(PI/2);vg.scale(1,5.5/13.5,1);vg.translate(42,8.2,27.15);const uv=vg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*13,uv.getY(i)*7);add(MT.coffer,vg,0,true);
  for(const z of[18.45,22.5,27,31.5,35.7])add(MT.goldIn,tf(new THREE.TorusGeometry(13.3,.18,6,48,PI),42,8.2,z,0,0,0,1,5.4/13.3,1),0)}
 /* sanctuary ceiling with an opening for the dome */
 {const s=new THREE.Shape([new V2(28.5,7.5),new V2(55.5,7.5),new V2(55.5,17.4),new V2(28.5,17.4)]);s.holes.push(new THREE.Path().absarc(42,12.4,4.3,0,TAU,true));const g=new THREE.ShapeGeometry(s,32);g.rotateX(PI/2);g.translate(0,13.5,0);add(MT.coffer,g,1/3,true);
  add(MT.goldIn,tf(new THREE.TorusGeometry(4.3,.16,6,48),42,13.45,12.4,0,PI/2),0)}
 /* drum and dome */
 add(MT.ashiD,cylG(4.3,4.3,6.9,48,42,13.5,12.4,true),.5);
 for(let i=0;i<8;i++){const a=i/8*TAU+PI/8,x=42+Math.cos(a)*4.22,z=12.4+Math.sin(a)*4.22;const p=new THREE.PlaneGeometry(1.1,2.5);p.rotateY(-a-PI/2);p.translate(x,17,z);const pm=new THREE.Mesh(p,MT.glassSide.d);scene.add(pm);
  const xb=42+Math.cos(a+PI/8)*4.22,zb=12.4+Math.sin(a+PI/8)*4.22;add(MT.goldIn,bxg(xb-.06,13.6,zb-.06,xb+.06,20.3,zb+.06),.5)}
 {const dg=new THREE.SphereGeometry(4.3,40,16,0,TAU,0,PI/2);dg.translate(42,20.4,12.4);add(MT.domeIn,dg,0,false);add(MT.goldIn,tf(new THREE.TorusGeometry(4.28,.14,6,48),42,20.4,12.4,0,PI/2),0);
  const oc=new THREE.Mesh(new THREE.CircleGeometry(.55,24).rotateX(PI/2),MT.bulb);oc.position.set(42,24.62,12.4);scene.add(oc)}
 add(A,cylG(4.8,4.8,5.8,48,42,14.7,12.4,true),.5);add(A,cylG(5.15,5.15,.4,48,42,20.2,12.4),.5);add(A,cylG(5.0,5.0,.5,48,42,14.6,12.4),.5);
 for(let i=0;i<8;i++){const a=i/8*TAU;add(A,tf(bxg(-.3,0,-.25,.3,5.6,.25),42+Math.cos(a)*4.85,14.7,12.4+Math.sin(a)*4.85,-a),.5);
  const b=a+PI/8;const g=new THREE.PlaneGeometry(1.05,2.4);g.rotateY(-b+PI/2);g.translate(42+Math.cos(b)*4.83,17,12.4+Math.sin(b)*4.83);const m=new THREE.Mesh(g,MT.glassOut);scene.add(m)}
 add(MT.copper,tf(new THREE.SphereGeometry(5.05,48,16,0,TAU,0,PI/2),42,20.55,12.4),0);
 for(let i=0;i<12;i++)add(MT.bronze,tf(new THREE.TorusGeometry(5.08,.07,4,26,PI/2),42,20.55,12.4,i/12*TAU),0);
 add(A,cylG(.95,.95,1.7,16,42,25.3,12.4),.5);add(MT.copper,tf(new THREE.SphereGeometry(1.05,16,8,0,TAU,0,PI/2),42,27,12.4),0);
 add(MT.gold,cylG(.06,.06,1.6,6,42,27.9,12.4),0);add(MT.gold,bxg(41.55,28.9,12.35,42.45,29.02,12.45),.5);add(MT.gold,tf(new THREE.SphereGeometry(.16,10,8),42,28,12.4),0);
 /* sanctuary flat roof with parapet */
 {const s=new THREE.Shape([new V2(26.8,5.8),new V2(57.2,5.8),new V2(57.2,18.2),new V2(26.8,18.2)]);s.holes.push(new THREE.Path().absarc(42,12.4,4.75,0,TAU,true));const g=new THREE.ExtrudeGeometry(s,{depth:.35,bevelEnabled:false,curveSegments:32});g.rotateX(PI/2);g.translate(0,14.85,0);add(A,g,.5);
  add(A,bxg(26.8,14.85,5.8,57.2,15.7,6.25),.5);add(A,bxg(26.8,14.85,5.8,27.25,15.7,18.2),.5);add(A,bxg(56.75,14.85,5.8,57.2,15.7,18.2),.5)}
 /* nave roof */
 {const P=(x,y,z)=>new V3(x,y,z);add(MT.roof,roofF([P(26.4,8.85,17.4),P(42,18.9,17.4),P(42,18.9,37.3),P(26.4,8.85,37.3)],new V3(0,0,1),new V3(-15.6,-10.05,0).normalize()),0);
  add(MT.roof,roofF([P(57.6,8.85,37.3),P(42,18.9,37.3),P(42,18.9,17.4),P(57.6,8.85,17.4)],new V3(0,0,1),new V3(15.6,-10.05,0).normalize()),0);
  add(MT.roof,tf(cylG(.2,.2,19.9,8),42,18.85,17.4,0,PI/2),0);add(A,bxg(26.3,8.55,17.4,26.7,8.95,37.4),.5);add(A,bxg(57.3,8.55,17.4,57.7,8.95,37.4),.5)}
 /* exterior detail: plinth, buttresses, cornices */
 add(A,bxg(26.75,0,6,27,.6,37.5),.5);add(A,bxg(57,0,6,57.25,.6,37.5),.5);add(A,bxg(26.75,0,5.75,57.25,.6,6),.5);
 for(const z of[18.3,22.5,27,31.5,35.6]){add(A,bxg(26.45,0,z-.45,27,8.4,z+.45),.5);add(A,bxg(57,0,z-.45,57.55,8.4,z+.45),.5)}
 add(A,bxg(26.6,8.4,18,27,8.75,37.5),.5);add(A,bxg(57,8.4,18,57.4,8.75,37.5),.5);
 add(A,bxg(26.6,14.2,5.65,57.4,14.6,6),.5);add(A,bxg(26.6,14.2,5.65,27,14.6,18),.5);add(A,bxg(57,14.2,5.65,57.4,14.6,18),.5);
 for(const x of[30.5,36,48,53.5])add(A,bxg(x-.45,0,5.55,x+.45,13.8,6),.5);
 /* facade */
 add(A,bxg(26.8,0,37.5,57.2,.6,37.78),.5);
 for(const[a,b]of[[27,28.2],[32.4,33.4],[50.6,51.6],[55.8,57]])add(A,bxg(a,.6,37.5,b,13.75,37.95),.5);
 add(A,bxg(26.7,13.7,37.4,57.3,14.15,38.15),.5);add(A,bxg(26.7,12.9,37.5,57.3,13.15,37.9),.5);
 for(const[a,b]of[[33.1,33.8],[50.2,50.9]])add(A,bxg(a,14.15,37.5,b,17.5,37.85),.5);
 add(A,bxg(32.8,17.4,37.4,51.2,17.75,38.0),.5);
 for(const s of[-1,1]){add(A,tf(bxg(-5.2,-.16,-.3,5.2,.2,.32),42+s*4.6,19.98,37.72,0,0,-s*.473),.5)}
 add(A,bxg(39.5,.3,37.5,40.35,4.55,38.15),.5);add(A,bxg(43.65,.3,37.5,44.5,4.55,38.15),.5);
 for(const[r,z]of[[1.72,37.62],[2.05,37.75],[2.35,37.66]])add(A,tf(new THREE.TorusGeometry(r,.16,8,24,PI),42,4.5,z),0);
 add(A,tf(new THREE.TorusGeometry(2.75,.22,8,40),42,11.4,37.58),0);add(A,tf(new THREE.TorusGeometry(3.05,.12,6,40),42,11.4,37.6),0);
 for(const x of[36.6,47.4]){add(MT.dark,bxg(x-.75,5.5,37.5,x+.75,8.4,37.54),.5);add(A,tf(new THREE.TorusGeometry(.75,.1,6,16,PI),x,8.4,37.56),0);add(A,bxg(x-.6,5.3,37.5,x+.6,5.5,38),.5)}
 add(MT.iron,bxg(41.93,22.1,36.68,42.07,24.3,36.82),.5);add(MT.iron,bxg(41.4,23.4,36.68,42.6,23.54,36.82),.5);
 /* front steps */
 add(A,bxg(38.25,0,37.5,45.75,.225,37.95),.5);add(A,bxg(38.25,0,37.95,45.75,.15,38.4),.5);add(A,bxg(38.25,0,38.4,45.75,.075,38.85),.5);
 /* open doors */
 add(MT.dwood,bxg(40.5,.3,34.5,40.62,5.3,36),.7);add(MT.dwood,bxg(43.38,.3,34.5,43.5,5.3,36),.7);
 add(MT.dwood,bxg(54.0,.75,10.5,55.5,4.0,10.62),.7);
 for(const x of[39.1,44.9])wallLantern(x,3.6,37.95);
 /* side altars */
 for(const[sx,robe,mantle]of[[30,'#f1ede4','#3d6db0'],[54,'#8a6a4a','#c9a86a']]){
  add(MT.marble,bxg(sx-1.15,.75,7.6,sx+1.15,1.75,8.5),.5);add(MT.goldIn,bxg(sx-.95,.88,8.5,sx+.95,1.62,8.53),.5);add(sx<40?MT.marbleG:MT.marbleR,bxg(sx-.8,.95,8.53,sx+.8,1.55,8.55),.5);
  add(MT.linen,bxg(sx-1.18,1.75,7.58,sx+1.18,1.77,8.55),.5);add(MT.marble,bxg(sx-1.05,1.77,7.6,sx+1.05,1.98,7.95),.5);
  add(MT.marble,bxg(sx-1.4,1.75,7.5,sx+1.4,5.4,7.62),.5);add(MT.goldIn,bxg(sx-1.45,5.4,7.5,sx+1.45,5.65,7.75),.5);
  add(sx<40?mstd({color:'#294a86',roughness:.6}):MT.mosaic,bxg(sx-.7,2.05,7.62,sx+.7,4.6,7.64),.5);add(MT.goldIn,tf(new THREE.TorusGeometry(.7,.06,6,16,PI),sx,4.6,7.66),0);
  for(const s of[-1,1])add(MT.goldIn,bxg(sx+s*.85-.08,1.98,7.62,sx+s*.85+.08,5.3,7.75),.5);
  statue(sx,1.98,7.85,robe,mantle,sx<40);
  for(const s of[-1,1])candleStick(sx+s*.62,1.98,7.78,.34,null,false)}
 /* votive stand by Our Lady */
 add(MT.iron,bxg(28.9,.75,9.4,29.9,1.55,9.85),.5);add(MT.iron,bxg(28.85,1.55,9.35,29.95,1.6,9.9),.5);
 const vot=mstd({color:'#a01e2a',roughness:.2,emissive:'#ff3a1a',emissiveIntensity:.5});for(let i=0;i<10;i++){const x=29.0+(i%5)*.2,z=9.48+((i/5)|0)*.25;add(vot,cylG(.04,.05,.08,8,x,1.6,z),0);if(i%3!==1){const f=flame(x,1.7,z,.55);}}
 /* ambo */
 add(MT.marble,tf(cylG(.55,.6,1.05,8),33.75,.75,12.75,PI/8),0);add(MT.goldIn,tf(cylG(.62,.62,.08,8),33.75,1.78,12.75,PI/8),0);
 add(MT.dwood,tf(bxg(-.35,0,-.25,.35,.05,.25),33.75,1.88,12.75,0,-.35),.5);add(MT.red,tf(bxg(-.3,0,-.01,.3,.62,.01),33.75,1.2,13.32,0,.08),.5);add(MT.goldIn,bxg(33.72,1.32,13.36,33.78,1.7,13.38),.5);add(MT.goldIn,bxg(33.6,1.55,13.36,33.9,1.6,13.38),.5);
 /* Advent wreath */
 add(MT.iron,cylG(.03,.03,.95,6,30.75,.75,14.25),0);add(MT.iron,tf(cylG(.25,.05,.06,8),30.75,.75,14.25),0);
 add(MT.hedge,tf(new THREE.TorusGeometry(.36,.09,8,18),30.75,1.72,14.25,0,PI/2),0);
 DYN.wreath=[];[[MT.waxV,1],[MT.waxV,1],[MT.waxR,1],[MT.waxV,0]].forEach(([m,l],i)=>{const a=i*PI/2+.4,x=30.75+Math.cos(a)*.36,z=14.25+Math.sin(a)*.36;add(m,cylG(.035,.035,.32,10,x,1.75,z),0);if(l)DYN.wreath.push(flame(x,2.11,z,.85))});
 /* cross stand, crosier stand, credence, chair, bench */
 add(MT.brass,tf(cylG(.22,.16,.1,12),33.75,.75,9.75),0);add(MT.brass,cylG(.05,.04,.7,8,33.75,.85,9.75),0);
 DYN.xcross=procCross();DYN.xcross.position.set(33.75,1.0,9.75);scene.add(DYN.xcross);
 add(MT.brass,tf(cylG(.2,.14,.1,12),51.75,.75,9.75),0);add(MT.brass,cylG(.04,.035,.9,8,51.75,.85,9.75),0);
 DYN.crosier=crosier();DYN.crosier.position.set(51.75,.85,9.75);scene.add(DYN.crosier);
 add(MT.dwood,bxg(48.15,1.55,7.6,50.85,1.62,8.85),.6);for(const[x,z]of[[48.25,7.7],[50.75,7.7],[48.25,8.75],[50.75,8.75]])add(MT.dwood,bxg(x-.04,.75,z-.04,x+.04,1.55,z+.04),.6);
 add(MT.linen,bxg(48.1,1.62,7.58,50.9,1.635,8.9),.5);add(MT.linen,bxg(48.1,1.2,8.88,50.9,1.635,8.9),.5);
 add(MT.brass,tf(lathe([[0,0],[.1,0],[.18,.06],[.2,.07],[0,.07]],14),49.0,1.635,8.2),0);add(MT.linen,bxg(49.45,1.635,7.95,49.85,1.66,8.45),.5);
 DYN.cruets=new THREE.Group();for(const[x,c]of[[49.95,'#dfe9f0'],[50.25,'#8a2a3a']]){const b=new THREE.Mesh(lathe([[0,0],[.045,0],[.05,.1],[.03,.15],[.018,.2],[.025,.22],[0,.22]],10),mstd({color:c,roughness:.08,metalness:.1,transparent:true,opacity:.75}));b.position.set(x,1.635,8.2);DYN.cruets.add(b)}scene.add(DYN.cruets);
 DYN.mitreC=mitre();DYN.mitreC.position.set(48.6,1.64,8.25);DYN.mitreC.scale.setScalar(1.25);scene.add(DYN.mitreC);
 {const cx=50.25,cz=12.75;add(MT.goldIn,bxg(cx-.4,.75,cz-.38,cx+.38,1.22,cz+.38),.5);add(MT.red,bxg(cx-.36,1.22,cz-.34,cx+.3,1.3,cz+.34),.5);add(MT.goldIn,bxg(cx+.3,1.22,cz-.4,cx+.42,2.55,cz+.4),.5);add(MT.red,bxg(cx+.26,1.35,cz-.3,cx+.3,2.35,cz+.3),.5);
  add(MT.goldIn,tf(new THREE.SphereGeometry(.07,8,6),cx+.36,2.6,cz-.36),0);add(MT.goldIn,tf(new THREE.SphereGeometry(.07,8,6),cx+.36,2.6,cz+.36),0);for(const s of[-1,1])add(MT.goldIn,bxg(cx-.4,1.3,cz+s*.38-.04,cx+.3,1.62,cz+s*.38+.04),.5);
  add(MT.red,bxg(cx-1.2,.75,cz-.7,cx+.5,.77,cz+.7),.5)}
 add(MT.dwood,bxg(51.75,1.17,12.2,52.45,1.22,14.8),.6);add(MT.dwood,bxg(52.4,1.22,12.2,52.52,1.95,14.8),.6);for(const z of[12.25,14.75])add(MT.dwood,bxg(51.75,.75,z-.05,52.5,1.2,z+.05),.6);
 /* organ */
 add(MT.dwood,bxg(51.3,.3,33.0,53.7,1.25,33.8),.7);add(MT.linen,bxg(51.45,1.0,32.92,53.55,1.04,33.1),.5);add(MT.dark,bxg(51.45,1.04,32.92,53.55,1.06,33.0),.5);add(MT.dwood,bxg(51.6,.3,32.3,53.4,.8,32.65),.7);
 add(MT.dwood,bxg(50.5,.3,34.3,54.5,7.4,36),.7);add(MT.goldIn,bxg(50.4,7.4,34.2,54.6,7.7,36),.5);
 for(let i=0;i<15;i++){const x=50.75+i*.25,h=3.2+Math.sin(i/14*PI)*3.3;add(MT.brass,cylG(.09,.09,h,10,x,2.6,34.25),0);add(MT.brass,tf(new THREE.ConeGeometry(.09,.4,10),x,2.4,34.25,0,PI),0)}
 /* holy water font */
 add(MT.marble,tf(lathe([[0,0],[.25,0],[.25,.08],[.1,.15],[.08,.75],[.3,.85],[.38,1.0],[.36,1.02],[.3,.9],[0,.9]],16),38.25,.3,35.25),0);
 {const w=new THREE.Mesh(new THREE.CircleGeometry(.3,16).rotateX(-PI/2),MT.water);w.position.set(38.25,1.25,35.25);scene.add(w)}
 /* chandeliers */
 for(const z of[22.5,28,33.5]){add(MT.iron,cylG(.025,.025,6.5,4,42,7.2,z),0);add(MT.brass,tf(new THREE.TorusGeometry(.85,.04,6,24),42,6.9,z,0,PI/2),0);add(MT.brass,tf(new THREE.TorusGeometry(.45,.035,6,18),42,7.35,z,0,PI/2),0);
  add(MT.brass,tf(lathe([[0,-.3],[.09,-.25],[.12,0],[.05,.4],[.03,.6],[0,.6]],10),42,6.9,z),0);
  for(let i=0;i<10;i++){const a=i/10*TAU,x=42+Math.cos(a)*.85,zz=z+Math.sin(a)*.85;add(MT.wax,cylG(.025,.025,.18,6,x,6.92,zz),0);const b=new THREE.Mesh(FLG,MT.bulb);b.position.set(x,7.13,zz);b.scale.setScalar(1.3);scene.add(b)}
  const sp=new THREE.Sprite(GLOWM);sp.position.set(42,7.1,z);sp.scale.setScalar(2.4);scene.add(sp)}
 /* sanctuary lamp */
 add(MT.iron,cylG(.012,.012,9.6,4,46.6,3.9,11),0);add(MT.brass,tf(lathe([[0,0],[.1,.02],[.16,.12],[.14,.22],[0,.22]],12),46.6,3.6,11),0);
 {const g=new THREE.Mesh(new THREE.CylinderGeometry(.075,.06,.16,12),MT.redGlow);g.position.set(46.6,3.88,11);scene.add(g);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:TX.glow,color:new THREE.Color(1.6,.12,.06),blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));sp.position.copy(g.position);sp.scale.setScalar(.7);scene.add(sp)}
 /* the high altar */
 const GI=MT.goldIn;
 add(MT.marble,bxg(38.4,1.05,7.5,45.6,6.4,8.3),.5);add(MT.mosaic,bxg(40.3,2.7,8.3,43.7,6.0,8.32),.5);add(GI,bxg(40.15,2.6,8.3,40.3,6.1,8.36),.5);add(GI,bxg(43.7,2.6,8.3,43.85,6.1,8.36),.5);add(GI,bxg(40.15,6.0,8.3,43.85,6.12,8.36),.5);
 for(const x of[38.75,45.25])add(GI,bxg(x-.15,1.05,8.3,x+.15,6.3,8.42),.5);add(GI,bxg(38.2,6.3,7.5,45.8,6.6,8.55),.5);
 add(MT.marble,bxg(39.9,1.05,9.4,44.1,2.02,10.5),.5);add(MT.marble,bxg(39.8,2.02,9.35,44.2,2.1,10.6),.5);
 add(MT.rose,bxg(40.05,1.12,10.5,43.95,1.96,10.53),.5);for(const[a,b,c,d]of[[40.05,1.12,43.95,1.18],[40.05,1.9,43.95,1.96],[40.05,1.12,40.11,1.96],[43.89,1.12,43.95,1.96],[41.96,1.25,42.04,1.85],[41.75,1.6,42.25,1.66]])add(GI,bxg(a,b,10.53,c,d,10.545),.5);
 add(MT.linen,bxg(39.76,2.1,9.33,44.24,2.115,10.64),.5);add(MT.linen,bxg(39.76,1.86,10.62,44.24,2.115,10.64),.5);
 add(MT.marble,bxg(39.6,2.1,9.0,44.4,2.32,9.35),.5);add(GI,bxg(39.6,2.26,9.35,44.4,2.3,9.36),.5);add(MT.marble,bxg(39.6,2.1,8.6,44.4,2.55,9.0),.5);add(GI,bxg(39.6,2.5,9.0,44.4,2.54,9.01),.5);
 add(GI,bxg(41.58,2.32,8.6,42.42,3.12,9.32),.5);add(GI,bxg(41.5,3.08,8.55,42.5,3.16,9.38),.5);add(MT.linen,bxg(41.74,2.44,9.32,42.26,3.0,9.34),.5);add(GI,bxg(41.97,2.55,9.34,42.03,2.9,9.36),.5);add(GI,bxg(41.88,2.76,9.34,42.12,2.8,9.36),.5);
 for(const x of[41.62,42.38])add(GI,cylG(.035,.035,.76,8,x,2.34,9.3),0);
 add(GI,tf(new THREE.SphereGeometry(.42,20,8,0,TAU,0,PI/2),42,3.16,8.96,0,0,0,1,.85,.8),0);
 add(GI,bxg(41.86,3.5,8.82,42.14,3.62,9.1),.5);add(GI,bxg(41.965,3.62,8.92,42.035,4.95,8.99),.5);add(GI,bxg(41.67,4.45,8.92,42.33,4.52,8.99),.5);
 add(MT.statue,bxg(41.975,4.02,8.99,42.025,4.45,9.03),.5);add(MT.statue,tf(bxg(-.15,-.02,-.015,.15,.02,.015),42,4.44,9.01),.5);add(MT.statue,tf(new THREE.SphereGeometry(.035,8,6),42,4.53,9.01),0);
 DYN.altarL=[];DYN.altarR=[];
 for(const[dx,h]of[[.75,.62],[1.35,.55],[1.95,.48]]){candleStick(42-dx,2.55,8.8,h,DYN.altarL,true);candleStick(42+dx,2.55,8.8,h,DYN.altarR,true)}
 add(MT.brass,tf(bxg(-.18,0,-.14,.18,.03,.14),43.5,2.13,10.05,0,-.4),.5);add(MT.red,tf(bxg(-.15,.03,-.12,.15,.07,.12),43.5,2.13,10.05,0,-.4),.5);
 /* baldachin */
 for(const[cx,cz]of[[38.7,8.7],[45.3,8.7],[38.7,12.6],[45.3,12.6]]){const b=cz<12?1.05:.75;add(MT.marbleR,bxg(cx-.38,b,cz-.38,cx+.38,1.92,cz+.38),.5);add(GI,bxg(cx-.43,1.9,cz-.43,cx+.43,2.02,cz+.43),.5);add(GI,bxg(cx-.43,b,cz-.43,cx+.43,b+.1,cz+.43),.5);
  add(GI,tf(twisted(.2,4.3),cx,2.02,cz),0);add(GI,tf(new THREE.TorusGeometry(.24,.06,6,16),cx,2.08,cz,0,PI/2),0);add(GI,tf(lathe([[0,0],[.22,0],[.34,.28],[.36,.36],[0,.36]],12),cx,6.3,cz),0)}
 add(MT.marble,bxg(38.25,6.66,12.2,45.75,7.32,13.05),.5);add(MT.marble,bxg(38.25,6.66,8.25,45.75,7.32,9.1),.5);add(MT.marble,bxg(38.25,6.66,8.25,39.1,7.32,13.05),.5);add(MT.marble,bxg(44.9,6.66,8.25,45.75,7.32,13.05),.5);
 add(GI,bxg(38.2,6.92,13.05,45.8,7.02,13.08),.5);add(GI,bxg(38.2,6.92,8.22,38.25,7.02,13.08),.5);add(GI,bxg(45.75,6.92,8.22,45.8,7.02,13.08),.5);
 add(GI,bxg(38.05,7.32,8.1,45.95,7.48,13.2),.5);add(MT.mosaic,bxg(39.1,7.26,9.1,44.9,7.3,12.2),.5);
 {const d=new THREE.Mesh(new THREE.CircleGeometry(.55,24).rotateX(PI/2),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.7,.9),fog:false}));d.position.set(42,7.25,10.65);scene.add(d)}
 add(GI,tf(new THREE.SphereGeometry(1,32,12,0,TAU,0,PI/2),42,7.48,10.65,0,0,0,3.3,2.1,2.15),0);
 for(let i=0;i<8;i++)add(GI,tf(new THREE.TorusGeometry(1.02,.03,4,20,PI/2),42,7.48,10.65,i/8*TAU,0,0,3.3,2.1,2.15),0);
 add(GI,cylG(.28,.28,.55,12,42,9.5,10.65),0);add(GI,tf(new THREE.SphereGeometry(.3,12,8),42,10.15,10.65),0);add(GI,bxg(41.97,10.3,10.62,42.03,10.95,10.68),.5);add(GI,bxg(41.8,10.68,10.62,42.2,10.74,10.68),.5);
 for(const[cx,cz]of[[38.3,8.3],[45.7,8.3],[38.3,13.0],[45.7,13.0]]){add(GI,cylG(.14,.1,.35,10,cx,7.48,cz),0);add(GI,tf(new THREE.SphereGeometry(.16,10,8),cx,7.98,cz),0)}
 /* a soft column of light under the dome */
 {const m=new THREE.ShaderMaterial({uniforms:{k:{value:.05}},vertexShader:'varying vec2 vU;varying vec3 vN,vV;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'uniform float k;varying vec2 vU;varying vec3 vN,vV;void main(){float e=pow(abs(dot(normalize(vN),normalize(vV))),2.);float a=k*e*smoothstep(0.,.5,vU.y)*smoothstep(1.,.85,vU.y);gl_FragColor=vec4(vec3(1.,.9,.72)*a,1.);}',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  const c=new THREE.Mesh(new THREE.CylinderGeometry(4.0,2.6,12.4,32,1,true),m);c.position.set(42,7.3,12.4);c.renderOrder=5;scene.add(c);DYN.domeShaft=m}
 /* window glass */
 glazeAll()}
function wallLantern(x,y,z){add(MT.iron,bxg(x-.04,y-.05,z-.3,x+.04,y+.03,z),.5);const l=new THREE.Mesh(new THREE.CylinderGeometry(.13,.1,.36,6),MT.lantern);l.position.set(x,y-.22,z+.05);scene.add(l);add(MT.iron,tf(new THREE.ConeGeometry(.17,.16,6),x,y,z+.05),0);LAMPS.push(Object.assign(new THREE.Sprite(GLOWM),{}));const s=LAMPS[LAMPS.length-1];s.position.set(x,y-.22,z+.05);s.scale.setScalar(1);scene.add(s)}
function statue(x,y,z,robe,mantle,mary){const g=new THREE.Group();const m1=mstd({color:robe,roughness:.45}),m2=mstd({color:mantle,roughness:.45}),sk=mstd({color:'#efd8c4',roughness:.4});MT.INT.push(m1,m2,sk);
 g.add(mesh(lathe([[0,0],[.26,0],[.24,.1],[.2,.7],[.16,1.0],[.14,1.12],[0,1.15]],16),m1));g.add(mesh(lathe([[0,.15],[.29,.15],[.25,.6],[.19,1.05],[.16,1.2],[.08,1.3],[0,1.3]],16,PI*.15,PI*1.7),m2));
 g.add(mesh(tf(new THREE.SphereGeometry(.1,14,10),0,1.36,0,0,0,0,1,1.15,1),sk));if(mary)g.add(mesh(tf(new THREE.SphereGeometry(.13,14,8,0,TAU,0,PI*.65),0,1.37,-.01),m2));else g.add(mesh(tf(new THREE.SphereGeometry(.105,14,8,0,TAU,0,PI*.5),0,1.38,-.01),mstd({color:'#5a3c24'})));
 for(const s of[-1,1])g.add(mesh(tf(new THREE.CapsuleGeometry(.04,.22,4,8),s*.09,1.0,.12,0,-1.1,s*.3),sk));
 if(mary){const ring=new THREE.Mesh(new THREE.TorusGeometry(.17,.012,6,20),MT.goldIn);ring.position.set(0,1.42,-.06);g.add(ring)}else{g.add(mesh(tf(new THREE.CylinderGeometry(.012,.012,1.5,6),.22,.75,.08),MT.lwood))}
 g.position.set(x,y,z);g.scale.setScalar(1.25);scene.add(g);return g}
/* props that people carry or that sit in stands */
function procCross(){const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.022,.022,2.2,8).translate(0,1.1,0),MT.brass));g.add(mesh(tf(new THREE.SphereGeometry(.05,10,8),0,2.22,0),MT.gold));
 g.add(mesh(bxg(-.025,2.25,-.02,.025,2.75,.02),MT.gold));g.add(mesh(bxg(-.17,2.53,-.02,.17,2.58,.02),MT.gold));g.add(mesh(bxg(-.012,2.32,.02,.012,2.55,.035),MT.statue));return g}
function crosier(){const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.018,.022,1.75,8).translate(0,.875,0),MT.gold));
 const c=new THREE.TorusGeometry(.11,.02,6,16,PI*1.5);g.add(mesh(tf(c,.11,1.86,0,0,0,PI/2),MT.gold));g.add(mesh(tf(new THREE.SphereGeometry(.035,8,6),0,1.75,0),MT.gold));return g}
function mitre(){const g=new THREE.Group();const s=new THREE.Shape();s.moveTo(-.1,0);s.lineTo(.1,0);s.quadraticCurveTo(.115,.16,0,.3);s.quadraticCurveTo(-.115,.16,-.1,0);const ex=new THREE.ExtrudeGeometry(s,{depth:.13,bevelEnabled:true,bevelThickness:.012,bevelSize:.01,bevelSegments:2});ex.translate(0,0,-.065);
 const w=mstd({color:'#f3eee2',roughness:.7});g.add(mesh(ex,w));g.add(mesh(bxg(-.012,.02,.068,.012,.27,.08),MT.gold));g.add(mesh(bxg(-.103,.02,-.072,.103,.05,.08),MT.gold));return g}

function buildTower(){const A=MT.tower;
 wallZ(7.5,18,16.5,1.5,13,[{...lan(5.25,5,7.6,.5)},{...lan(5.25,9.6,11.6,.5)}],A);wallZ(7.5,18,25.5,1.5,13,[],A);
 wallX(18,25.5,7.5,1.5,13,[{...lan(3.75,6,8.6,.5)}],A);wallX(18,25.5,16.5,1.5,13,[{u0:3,u1:4.5,v0:0,v1:3,arch:1},{...lan(3.75,7.2,9.4,.5)}],A);
 add(MT.ash,bxg(18,0,9,25.5,.15,16.5),.5);add(MT.lwood,bxg(18,12.4,9,25.5,13,16.5),.5);
 for(const y of[13,18.35]){add(A,bxg(16.2,y-.1,7.2,27.3,y+.3,18.3),.5)}add(A,bxg(16.3,0,7.3,27.2,.5,18.2),.5);
 const ow=(ax,c,a0)=>{const hole=[{u0:2.1,u1:8.4,v0:13.7,v1:17.6,arch:1}];const g=wallG(10.5,18.3,hole,1.0);/*v from 0; trim below 13*/return g};
 for(const[ax,c]of[['x',7.5],['x',17]]){const s=new THREE.Shape([new V2(0,13.1),new V2(10.5,13.1),new V2(10.5,18.3),new V2(0,18.3)]);s.holes.push(holePath({u0:2.1,u1:8.4,v0:13.6,v1:17.6,arch:1}));add(A,tf(new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:12}),16.5,0,c),.5)}
 for(const c of[16.5,26]){const s=new THREE.Shape([new V2(0,13.1),new V2(10.5,13.1),new V2(10.5,18.3),new V2(0,18.3)]);s.holes.push(holePath({u0:2.1,u1:8.4,v0:13.6,v1:17.6,arch:1}));add(A,tf(new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:12}),c+1,0,7.5,-PI/2),.5)}
 const P=(x,y,z)=>new V3(x,y,z),ap=P(21.75,25,12.75);
 for(const[a,b,A2,D]of[[P(16.1,18.6,18.4),P(27.4,18.6,18.4),new V3(1,0,0),new V3(0,-.6,1)],[P(27.4,18.6,7.1),P(16.1,18.6,7.1),new V3(1,0,0),new V3(0,-.6,-1)],[P(16.1,18.6,7.1),P(16.1,18.6,18.4),new V3(0,0,1),new V3(-1,-.6,0)],[P(27.4,18.6,18.4),P(27.4,18.6,7.1),new V3(0,0,1),new V3(1,-.6,0)]])add(MT.roof,roofF([a,b,ap],A2,D.normalize()),0);
 add(MT.iron,bxg(21.69,25,12.69,21.81,26.6,12.81),.5);add(MT.iron,bxg(21.35,25.9,12.69,22.15,26.0,12.81),.5);
 add(MT.dwood,bxg(18,17.2,12.6,25.5,17.5,12.9),.6);
 DYN.bell=new THREE.Group();DYN.bell.position.set(21.75,17.15,12.75);scene.add(DYN.bell);
 DYN.bell.add(mesh(lathe([[0,-1.25],[.92,-1.25],[.95,-1.18],[.82,-1.0],[.6,-.55],[.5,-.15],[.42,-.02],[0,0]],24),MT.bronze));DYN.bell.add(mesh(tf(new THREE.SphereGeometry(.13,10,8),0,-1.15,0),MT.iron));DYN.bell.add(mesh(cylG(.03,.03,1.0,6,0,-1.12,0),MT.iron));
 DYN.rope=mesh(new THREE.CylinderGeometry(.025,.025,1,6).translate(0,-.5,0),MT.rope);DYN.rope.position.set(21.75,15.9,12.75);DYN.rope.scale.y=14.6;scene.add(DYN.rope);
 for(let y=.5;y<12.4;y+=.38)add(MT.lwood,bxg(18.9,y,9.05,19.7,y+.05,9.25),.5);for(const x of[18.9,19.7])add(MT.lwood,bxg(x-.04,0,9.05,x+.04,12.4,9.25),.5);
 add(MT.lwood,bxg(23,.15,14.6,24.2,.8,15.6),.6);add(MT.lwood,bxg(23.4,.8,14.8,24.1,1.3,15.4),.6)}

function buildSacristy(){const A=MT.ash;
 wallX(57,69,6,1.5,5.4,[],A);wallZ(7.5,16.5,67.5,1.5,5.4,[sq(3.75,1.9,3.7,1.0)],A);wallX(57,69,16.5,1.5,5.4,[{u0:4.5,u1:6,v0:0,v1:2.9,arch:1}],A);
 /* skin on the church wall (sacristy side) */
 splitAdd(tf(wallG(9,4.6,[{u0:3,u1:6,v0:.75,v1:4.6,arch:1}],.02),57.02,0,7.5,-PI/2),MT.plaster);
 add(MT.ash,bxg(57,0,7.5,67.5,.72,16.5),.5);add(MT.wood,bxg(57,.72,7.5,67.5,.75,16.5),1/2.5);add(MT.plaster,bxg(57,4.6,7.5,67.5,4.65,16.5),.5);
 for(let i=0;i<4;i++)add(A,bxg(61.5,0,16.5+i*.375,63,.75-i*.1875,16.875+i*.375),.5);
 hipRoof(MT.roof,56.6,5.6,69.4,18.4,5.4,2.1);add(A,bxg(56.8,5.1,5.8,69.2,5.45,18.2),.5);
 add(MT.dwood,bxg(61.5,.75,16.3,61.62,3.4,16.5),.6);
 /* furniture */
 const D=MT.dwood;add(D,bxg(58.6,.75,7.55,61.4,3.6,8.35),.6);add(MT.dark,bxg(59.99,.9,8.35,60.01,3.45,8.36),.5);add(MT.brass,bxg(59.8,2.1,8.36,59.85,2.3,8.4),.5);add(MT.brass,bxg(60.15,2.1,8.36,60.2,2.3,8.4),.5);
 add(D,bxg(63.1,.75,7.55,65.9,1.75,8.4),.6);for(let i=0;i<3;i++)add(MT.brass,bxg(64.4,1.0+i*.3,8.4,64.6,1.04+i*.3,8.44),.5);
 add(MT.goldIn,bxg(64.47,2.2,7.52,64.53,3.1,7.56),.5);add(MT.goldIn,bxg(64.25,2.7,7.52,64.75,2.76,7.56),.5);
 add(D,bxg(60.1,1.7,12.1,62.9,1.78,13.4),.6);for(const[x,z]of[[60.2,12.2],[62.8,12.2],[60.2,13.3],[62.8,13.3]])add(D,bxg(x-.05,.75,z-.05,x+.05,1.7,z+.05),.6);
 add(MT.rose,bxg(60.4,1.78,12.3,61.9,1.82,13.2),.5);add(MT.goldIn,bxg(61.1,1.82,12.3,61.2,1.825,13.2),.5);add(MT.linen,bxg(62.0,1.78,12.4,62.7,1.83,13.1),.5);
 add(MT.marble,tf(lathe([[0,0],[.14,0],[.12,.75],[.3,.85],[.32,.95],[.25,.9],[0,.9]],14),66.75,.75,14.25),0);
 add(D,bxg(65.2,.75,11.2,66.0,1.3,11.8),.6);add(D,tf(bxg(-.4,0,-.18,.4,.06,.18),65.6,1.45,11.25,0,-.4),.6);
 lsrc(62,3.9,12,'#ffd4a0',1.3,11)}

function buildHouse(o){const{x0,z0,x1,z1,h,ext,int,door,wins,floor,ceil,roofH,shut,frontDoor}=o;const t=1.5;
 wallX(x0,x1,z0,t,h,wins.n||[],ext);wallX(x0,x1,z1-t,t,h,wins.s||[],ext);wallZ(z0+t,z1-t,x0,t,h,wins.w||[],ext);wallZ(z0+t,z1-t,x1-t,t,h,wins.e||[],ext);
 add(MT.ash,bxg(x0+t,0,z0+t,x1-t,.12,z1-t),.5);add(floor,bxg(x0+t,.12,z0+t,x1-t,.15,z1-t),1/2.5);add(MT.plaster,bxg(x0+t,ceil,z0+t,x1-t,ceil+.05,z1-t),.5);
 add(ext,bxg(x0-.15,0,z0-.15,x1+.15,.45,z1+.15),.5);add(MT.ash,bxg(x0-.2,h-.25,z0-.2,x1+.2,h+.05,z1+.2),.5);
 hipRoof(MT.roof,x0-.55,z0-.55,x1+.55,z1+.55,h+.05,roofH);
 if(o.chimney)add(MT.brick,bxg(...o.chimney),.8);
 /* window dressing (exterior frames, sills and shutters) */
 for(const w of WINS.slice(o.w0)){const c=w.pts.reduce((a,p)=>a.add(new V3(p.x,p.y,0)),new V3()).multiplyScalar(1/w.pts.length);const b=new THREE.Box2().setFromPoints(w.pts);
  const wd=b.max.x-b.min.x,ht=b.max.y-b.min.y;const pO=w.map(c.x,c.y,0),pI=w.map(c.x,c.y,t);const outIsD0=!inAnyReg(w.map(c.x,c.y,-.3));const dOut=outIsD0?0:t;const nOut=(outIsD0?pO.clone().sub(pI):pI.clone().sub(pO)).normalize();
  const along=w.ax==='x'?new V3(1,0,0):new V3(0,0,1);const base=w.map(c.x,b.min.y,dOut);
  const sill=bxg(-wd/2-.1,-.08,0,wd/2+.1,0,.18);const M=new THREE.Matrix4().makeBasis(along,new V3(0,1,0),nOut);sill.applyMatrix4(M);sill.translate(base.x,base.y,base.z);add(MT.ash,sill,.5);
  if(shut)for(const s of[-1,1]){const sh=bxg(-.28,0,0,.28,ht,.05);sh.applyMatrix4(M);const p=w.map(c.x+s*(wd/2+.3),b.min.y,dOut);sh.translate(p.x+nOut.x*.02,p.y,p.z+nOut.z*.02);add(shut,sh,1)}
  if(o.box&&nOut.z>.5){const bx=bxg(-wd/2,-.32,0,wd/2,-.08,.3);bx.applyMatrix4(M);bx.translate(base.x,base.y,base.z);add(MT.dwood,bx,1)}}
 if(frontDoor){const[dx,dz,ax,openTo]=frontDoor;const g=ax==='x'?bxg(dx,.15,dz,dx+.08,2.5,dz+1.3):bxg(dx,.15,dz,dx+1.3,2.5,dz+.08);add(MT.dwood,g,.7)}}
function inAnyReg(p){for(const r of REG)if(p.x>r[0]&&p.x<r[2]&&p.z>r[1]&&p.z<r[3])return true;return false}
function buildHouses(){
 let w0=WINS.length;buildHouse({x0:63,z0:22.5,x1:79.5,z1:36,h:4.6,ext:MT.stuR,floor:MT.wood,ceil:3.7,roofH:2.6,shut:MT.shutter,box:1,w0,
  wins:{n:[sq(4.5,1.3,2.9),sq(12,1.3,2.9)],s:[sq(2.6,1.3,2.9),sq(10.9,1.3,2.9),{u0:6,u1:7.5,v0:0,v1:2.6}],w:[sq(5.25,1.3,2.9)],e:[sq(3.75,1.3,2.9),sq(8.25,1.3,2.9)]},chimney:[74,6,25,74.9,8.2,25.9]});
 w0=WINS.length;buildHouse({x0:6,z0:45,x1:19.5,z1:55.5,h:4.2,ext:MT.stuB,floor:MT.wood,ceil:3.5,roofH:2.3,shut:null,w0,
  wins:{n:[sq(2.2,.9,2.7,2.2),sq(8.3,.9,2.7,2.2),{u0:4.5,u1:6,v0:0,v1:2.7,arch:1}],s:[sq(2.25,1.3,2.8),sq(8.25,1.3,2.8)],w:[sq(4.5,1.3,2.8)],e:[sq(4.5,1.3,2.8)]},chimney:[7.6,5,47,8.6,7.8,48]});
 w0=WINS.length;buildHouse({x0:64.5,z0:45,x1:78,z1:55.5,h:4.2,ext:MT.stuL,floor:MT.wood,ceil:3.5,roofH:2.3,shut:MT.shutterB,box:1,w0,
  wins:{n:[sq(1.8,1.3,2.8),sq(8.7,1.3,2.8),{u0:4.5,u1:6,v0:0,v1:2.6}],s:[sq(2.25,1.3,2.8),sq(8.25,1.3,2.8)],w:[sq(4.5,1.3,2.8)],e:[sq(4.5,1.3,2.8)]}});
 /* rectory furniture */
 const D=MT.dwood,L=MT.lwood;add(D,bxg(64.6,.95,24.1,67.4,1.02,25.1),.6);for(const[x,z]of[[64.7,24.2],[67.3,24.2],[64.7,25],[67.3,25]])add(D,bxg(x-.04,.15,z-.04,x+.04,.95,z+.04),.6);
 add(MT.linen,bxg(65.2,1.02,24.4,65.6,1.03,24.7),.5);add(MT.brass,cylG(.06,.08,.35,8,66.9,1.02,24.4),0);
 add(D,bxg(72,.15,24.05,76.5,2.8,24.5),.6);add(MT.books,bxg(72.1,.3,24.5,76.4,2.7,24.51),0.24);
 add(L,bxg(76.6,.15,30,78,.6,33),.6);add(MT.linen,bxg(76.7,.6,30.1,78,.75,32.9),.5);add(MT.red,bxg(76.7,.75,30.1,78,.8,32.0),.5);add(MT.linen,bxg(77.1,.75,32.2,77.9,.9,32.8),.5);add(L,bxg(77.9,.15,30,78,1.3,33),.6);
 add(D,bxg(67.6,.85,28.6,70.4,.92,29.9),.6);for(const[x,z]of[[67.7,28.7],[70.3,28.7],[67.7,29.8],[70.3,29.8]])add(D,bxg(x-.04,.15,z-.04,x+.04,.85,z+.04),.6);
 for(const[x,z]of[[67.2,29.25],[70.8,29.25]]){add(D,bxg(x-.25,.5,z-.25,x+.25,.55,z+.25),.6);add(D,bxg(x+(x<69?-.25:.21),.55,z-.25,x+(x<69?-.21:.25),1.15,z+.25),.6)}
 for(const x of[68.3,69.7])add(MT.linen,cylG(.16,.16,.015,16,x,.92,29.25),0);candleStick(69,.92,29.25,.2,null,false);
 add(MT.red,bxg(66,.15,27,74,.17,32),.5);add(MT.goldIn,bxg(70.95,2.2,24.0,71.05,2.9,24.05),.5);add(MT.goldIn,bxg(70.75,2.65,24.0,71.25,2.7,24.05),.5);
 lsrc(70,3.2,29,'#ffcf96',1.3,12);
 /* bakery */
 add(MT.brick,bxg(7.6,.15,46.6,10.6,2.6,48.4),.8);add(MT.brick,tf(new THREE.SphereGeometry(1.4,16,8,0,TAU,0,PI/2),9.1,2.6,47.5,0,0,0,1,.5,.65),0);
 {const g=new THREE.Mesh(new THREE.CircleGeometry(.5,16,0,PI),MT.ovenGlow);g.position.set(9.1,1.0,48.42);scene.add(g);add(MT.dark,bxg(8.55,1.0,48.3,9.65,1.5,48.41),.5)}
 add(L,bxg(7.6,.15,51,12.2,1.0,52.2),.6);add(mstd({color:'#cfe3ea',roughness:.05,metalness:.3,transparent:true,opacity:.35}),bxg(7.6,1.0,51,12.2,1.5,51.06),0);
 const loaf=new THREE.CapsuleGeometry(.07,.16,4,8).rotateZ(PI/2);for(let i=0;i<14;i++)add(MT.bread,tf(loaf.clone(),7.9+(i%7)*.6,1.07,51.3+((i/7)|0)*.5,rr(-.3,.3)),0);
 add(L,bxg(14,.15,53.6,18,2.6,54),.6);for(let r=0;r<3;r++){add(L,bxg(14,.7+r*.7,53.1,18,.74+r*.7,54),.6);for(let i=0;i<6;i++)add(MT.bread,tf(new THREE.SphereGeometry(.12,10,8),14.4+i*.6,.82+r*.7,53.5,0,0,0,1.2,.75,1),0)}
 for(const[x,z]of[[16.5,47.5],[17.2,48.2]])add(MT.cloth,tf(new THREE.CylinderGeometry(.28,.3,.7,10),x,.5,z),0);
 add(MT.awn,tf(new THREE.PlaneGeometry(4.2,1.4),12.75,3.0,44.4,0,-.9),0);
 lsrc(9.1,1.3,49.4,'#ff9a4a',1.6,8);lsrc(13,3.1,50,'#ffd6a8',1.0,10);
 /* Lola's house */
 add(L,bxg(67.4,.85,47.8,70.6,.92,49.3),.6);for(const[x,z]of[[67.5,47.9],[70.5,47.9],[67.5,49.2],[70.5,49.2]])add(L,bxg(x-.04,.15,z-.04,x+.04,.85,z+.04),.6);
 add(MT.lwood,bxg(68.4,.92,48.1,69.6,1.3,48.9),.6);add(MT.roof,tf(new THREE.ConeGeometry(.9,.35,4),69,1.48,48.5,PI/4,0,0,1,1,.65),0);
 for(const[x,c]of[[68.6,'#3d5a9a'],[68.9,'#8a5a3a'],[69.3,'#c9a86a'],[69.55,'#6a4a3a']])add(mstd({color:c,roughness:.6}),tf(new THREE.ConeGeometry(.06,.22,8),x,1.03,48.75),0);
 add(MT.lwood,bxg(68.9,.95,48.4,69.1,1.0,48.6),.6);
 add(L,bxg(75,.15,49.5,76.5,.55,52.5),.6);add(mstd({color:'#7a3d6b',roughness:.9}),bxg(75.05,.55,49.6,76.45,.7,52.4),.5);add(MT.linen,bxg(75.3,.7,52,76.2,.82,52.4),.5);
 add(mstd({color:'#2f5a7a',roughness:1}),bxg(68,.15,50,73,.17,53),.5);add(MT.cloth,tf(new THREE.CylinderGeometry(.25,.2,.45,10),66.6,.15,53.4),0);add(MT.hedge,tf(new THREE.IcosahedronGeometry(.42,1),66.6,.95,53.4),.6);
 lsrc(71,3.1,50,'#ffd2a0',1.1,10)}

function buildSquare(){
 const fx=42.75,fz=50.25;/* fountain centre: tiles 27..29, 32..34 */
 add(MT.ash,tf(new THREE.CylinderGeometry(2.25,2.35,.6,8,1),fx,.3,fz,PI/8),0);add(MT.ash,tf(new THREE.CylinderGeometry(2.4,2.4,.12,8,1),fx,.66,fz,PI/8),0);
 const wtr=new THREE.Mesh(new THREE.CircleGeometry(2.0,8).rotateX(-PI/2),MT.water);wtr.position.set(fx,.55,fz);wtr.rotation.y=PI/8;scene.add(wtr);DYN.water=wtr;
 add(MT.ash,cylG(.32,.4,1.6,12,fx,.3,fz),0);add(MT.ash,tf(lathe([[0,0],[.25,0],[.9,.28],[.95,.36],[.85,.34],[0,.3]],18),fx,1.9,fz),0);
 add(MT.ash,cylG(.14,.18,.7,10,fx,2.2,fz),0);
 const dv=new THREE.Group();dv.add(mesh(tf(new THREE.SphereGeometry(.22,12,10),0,0,0,0,0,0,1.5,.85,.9),MT.ash));dv.add(mesh(tf(new THREE.SphereGeometry(.11,10,8),.24,.14,0),MT.ash));dv.add(mesh(tf(new THREE.ConeGeometry(.12,.35,6),-.36,.05,0,0,0,PI/2,1,1,.3),MT.ash));
 for(const s of[-1,1])dv.add(mesh(tf(new THREE.ConeGeometry(.12,.5,4),-.05,.18,s*.15,0,s*.9,PI/2,1,1,.25),MT.ash));dv.position.set(fx,3.05,fz);scene.add(dv);
 /* water streams */
 const sm=new THREE.MeshBasicMaterial({color:new THREE.Color(.6,.75,.85),transparent:true,opacity:.35,depthWrite:false,fog:true});
 for(let i=0;i<6;i++){const a=i/6*TAU;const c=new THREE.QuadraticBezierCurve3(new V3(fx+Math.cos(a)*.9,2.15,fz+Math.sin(a)*.9),new V3(fx+Math.cos(a)*1.25,2.05,fz+Math.sin(a)*1.25),new V3(fx+Math.cos(a)*1.45,.56,fz+Math.sin(a)*1.45));scene.add(new THREE.Mesh(new THREE.TubeGeometry(c,10,.025,5,false),sm))}
 /* stalls */
 stall(31.5,47.25,MT.awn,'fruit');stall(54,53.25,MT.awn2,'candle');
 /* benches */
 for(const[x,z]of[[37.5,54.75],[48,47.25]])bench(x,z,0);
 /* lamps */
 for(const[x,z]of[[29.25,45.75],[56.25,45.75],[29.25,56.25],[56.25,56.25],[38.4,39.15],[45.6,39.15]])lampPost(x,z);
 /* signs */
 SIGNS.forEach(([t,x,y],i)=>{const X=x*U,Z=y*U;add(MT.dwood,bxg(X-.06,0,Z-.06,X+.06,2.15,Z+.06),.6);const g=new THREE.PlaneGeometry(1.7,.21);const uv=g.attributes.uv;for(let k=0;k<uv.count;k++)uv.setY(k,1-(i+1-uv.getY(k))/8);
  const a=g.clone().translate(0,0,.035);const b=g.clone().rotateY(PI).translate(0,0,-.035);for(const q of[a,b]){q.translate(X,1.95,Z);add(MT.signs,q,0)}add(MT.dwood,bxg(X-.88,1.83,Z-.03,X+.88,2.07,Z+.03),.6)});
 /* garden: grotto, pond, bench */
 {const gx=9,gz=20;for(let i=0;i<16;i++){const a=rr(PI*1.05,PI*1.95),r=rr(1.1,1.8);add(MT.rock,tf(new THREE.DodecahedronGeometry(rr(.45,.8),0),gx+Math.cos(a)*r*1.1,rr(.2,2.2),gz+.3+Math.sin(a)*r*.6,rr(0,6),rr(0,6)),.6)}
  add(MT.rock,tf(new THREE.DodecahedronGeometry(1.3,0),gx,1.1,gz-.6,0,0,0,1.5,1.4,.7),.6);add(mstd({color:'#2a2622',roughness:1}),tf(new THREE.SphereGeometry(.75,12,8,0,PI),gx,1.0,gz-.05,0,0,0,1,1.6,.6),0);
  statue(gx,.9,gz+.05,'#f4f1ea','#4a7ac0',true);for(const s of[-1,1])add(MT.hedge,tf(new THREE.IcosahedronGeometry(.35,1),gx+s*.8,.4,gz+.6),.6);
  for(let i=0;i<5;i++)add(mstd({color:'#c8283c',roughness:.6}),tf(new THREE.IcosahedronGeometry(.07,0),gx+rr(-.5,.5),.32,gz+.75+rr(-.1,.1)),0)}
 {const px=6,pz=32.25;const w=new THREE.Mesh(new THREE.CircleGeometry(1.25,20).rotateX(-PI/2),MT.water);w.position.set(px,.06,pz);w.scale.set(1.15,1,1.6);scene.add(w);add(MT.soil,tf(new THREE.CircleGeometry(1.25,20).rotateX(-PI/2),px,.03,pz,0,0,0,1.2,1,1.65),0,false);
  for(let i=0;i<22;i++){const a=i/22*TAU;add(MT.rock,tf(new THREE.DodecahedronGeometry(rr(.14,.24),0),px+Math.cos(a)*1.45,.06,pz+Math.sin(a)*2.0,rr(0,6)),.8)}
  for(let i=0;i<4;i++)add(mstd({color:'#3f7d38',roughness:.7,side:THREE.DoubleSide}),tf(new THREE.CircleGeometry(.18,10).rotateX(-PI/2),px+rr(-.6,.6),.075,pz+rr(-1,1)),0,false)}
 bench(13.5,29.25,0);
 /* parish noticeboard and planters by the church */
 for(const x of[37.2,46.8])add(MT.ash,cylG(.4,.32,.55,10,x,0,38.6),0);
}
function stall(x,z,awn,kind){const L=MT.lwood;for(const[dx,dz]of[[-1.4,-.5],[1.4,-.5],[-1.4,.5],[1.4,.5]])add(L,bxg(x+dx-.05,0,z+dz-.05,x+dx+.05,2.4,z+dz+.05),.6);
 add(L,bxg(x-1.45,.85,z-.55,x+1.45,.95,z+.55),.6);add(L,bxg(x-1.45,.1,z+.45,x+1.45,.85,z+.55),.6);add(awn,tf(new THREE.PlaneGeometry(3.3,1.6),x,2.45,z+.1,0,-1.25),0);
 if(kind==='fruit'){for(let i=0;i<36;i++)add(MT.orange,tf(new THREE.SphereGeometry(.07,8,6),x-1.2+(i%12)*.2,1.0+((i/12)|0)*.06,z-.35+((i/12)|0)*.25),0);for(let i=0;i<10;i++)add(MT.bread,tf(new THREE.SphereGeometry(.05,6,5),x+.5+(i%5)*.15,1.0,z+.3),0)}
 else{for(let i=0;i<18;i++)add(MT.wax,cylG(.04,.04,rr(.18,.4),8,x-1.2+(i%9)*.28,.95,z-.25+((i/9)|0)*.35),0);for(let i=0;i<4;i++)add(mstd({color:['#b23a33','#2f6b6a','#c9a86a','#5a3c7a'][i],roughness:.9}),bxg(x+.4+i*.25,.95,z+.1,x+.6+i*.25,1.02,z+.45),.5)}}
function bench(x,z,r,skip){const g=[];const L=MT.lwood;const parts=[bxg(-.9,.44,-.22,.9,.48,.22),bxg(-.9,.5,.2,.9,.85,.25)];for(const s of[-1,1])parts.push(bxg(s*.78-.04,0,-.2,s*.78+.04,.48,.22));for(const p of parts){tf(p,x,0,z,r);add(L,p,1)}}
function lampPost(x,z){add(MT.iron,cylG(.09,.06,3.1,8,x,0,z),0);add(MT.iron,cylG(.16,.16,.3,8,x,0,z),0);const l=new THREE.Mesh(new THREE.CylinderGeometry(.17,.12,.45,6),MT.lantern);l.position.set(x,3.32,z);scene.add(l);add(MT.iron,tf(new THREE.ConeGeometry(.24,.22,6),x,3.65,z),0);
 const s=new THREE.Sprite(GLOWM);s.position.set(x,3.32,z);s.scale.setScalar(1.6);scene.add(s);LAMPS.push(s);lsrc(x,3.2,z,'#ffbf7a',1.2,9,()=>curT>=3)}
function buildDistant(){seed=99;const ms=[MT.stuR,MT.stuB,MT.stuL,MT.stuS];
 for(let i=0;i<46;i++){const a=rr(0,TAU),d=rr(70,170),x=42+Math.cos(a)*d*1.2,z=30+Math.sin(a)*d;const y=terrainH(x,z),w=rr(5,9),dd=rr(5,8),h=rr(3.5,6.5),r=rr(0,PI);
  const g=bxg(-w/2,-.5,-dd/2,w/2,h,dd/2);tf(g,x,y,z,r);add(ms[i%4],g,.5);const c=new THREE.ConeGeometry(Math.hypot(w,dd)/2*1.05,rr(1.6,2.6),4,1);c.rotateY(PI/4);c.scale(w/Math.hypot(w,dd)*1.414,1,dd/Math.hypot(w,dd)*1.414);c.translate(0,h+1,0);tf(c,x,y,z,r);add(MT.roof,c,.5)}}

/* window glass and light shafts */
function glazeAll(){let k=0;for(const w of WINS){if(w.glazed)continue;w.glazed=1;const c=w.pts.reduce((a,p)=>a.add(new V3(p.x,p.y,0)),new V3()).multiplyScalar(1/w.pts.length);
  const p0=w.map(c.x,c.y,0),p1=w.map(c.x,c.y,w.t);const in0=inAnyReg(w.map(c.x,c.y,-.3))&&!inAnyReg(w.map(c.x,c.y,w.t+.3));const dIn=in0?.32:w.t-.32,dOut=in0?w.t-.2:.2;const nOut=(in0?p1.clone().sub(p0):p0.clone().sub(p1)).normalize();
  w.n=nOut;w.dIn=in0?0:w.t;w.cy=c.y;w.church=!!w.w.ch;w.side=Math.abs(nOut.x)>Math.abs(nOut.z)?(nOut.x>0?'e':'w'):(nOut.z>0?'s':'n');
  const nIn=nOut.clone().negate();
  if(w.church){const kk=(k++)%6;const ig=paneG(w,dIn,nIn,w.w.rose||w.w.oc?null:(u,v)=>[(kk+u)/6,v]);const m=new THREE.Mesh(ig,w.w.rose||w.w.oc?MT.roseIn:MT.glassSide[w.side]);scene.add(m);
   const og=paneG(w,dOut,nOut);const om=new THREE.Mesh(og,MT.glassOut);scene.add(om)}
  else{const g=paneG(w,w.t/2,nOut);scene.add(new THREE.Mesh(g,MT.hglass));const g2=paneG(w,w.t/2,nIn);scene.add(new THREE.Mesh(g2,MT.hglass))}}}
function updateGlass(){const hq=Q==='high';for(const s of['n','s','e','w']){const n={n:[0,0,-1],s:[0,0,1],e:[1,0,0],w:[-1,0,0]}[s];const d=n[0]*SD.x+n[2]*SD.z;const v=d>.05?(hq?2.0+d*3.2:1.35+d*1.2):(hq?.95:.8);MT.glassSide[s].color.setRGB(v,v,v)}
 const dv=hq?1.9:1.3;MT.glassSide.d.color.setRGB(dv,dv*.97,dv*.9);const r=MT.glassSide.s.color.r*1.05;MT.roseIn.color.setRGB(r,r,r)}
const shaftMat=new THREE.ShaderMaterial({uniforms:{col:{value:new THREE.Color(1,.84,.62)},k:{value:.05},time:UT},
 vertexShader:'attribute float aT;varying float vT;varying vec3 vN,vV,vP;void main(){vT=aT;vec4 wp=modelMatrix*vec4(position,1.);vP=wp.xyz;vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-wp.xyz);gl_Position=projectionMatrix*viewMatrix*wp;}',
 fragmentShader:'uniform vec3 col;uniform float k,time;varying float vT;varying vec3 vN,vV,vP;void main(){float e=abs(dot(normalize(vN),normalize(vV)));float a=k*pow(1.-vT,1.3)*smoothstep(0.,.05,vT)*pow(e,1.3);a*=.8+.2*sin(vP.y*2.3+vP.x*1.7+vP.z*1.1+time*.5);gl_FragColor=vec4(col*a,1.);}',
 transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
function buildShafts(){if(SHAFTS){scene.remove(SHAFTS);SHAFTS.geometry.dispose();SHAFTS=null}const P=[],N=[],TT=[];const dir=SD.clone().negate();
 for(const w of WINS){if(!w.church||!w.n)continue;const d=w.n.dot(SD);if(d<.1||SD.y<.04)continue;const L=Math.min(24,(w.cy-.3)/Math.max(.1,SD.y)*1.1);
  let pts=w.pts.map(p=>w.map(p.x,p.y,w.dIn));pts=pts.filter((p,i)=>i===0||p.distanceTo(pts[i-1])>1e-3);if(pts.length>2&&pts[0].distanceTo(pts[pts.length-1])<1e-3)pts.pop();
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];const a2=a.clone().addScaledVector(dir,L),b2=b.clone().addScaledVector(dir,L);const n=new V3().subVectors(b,a).cross(dir).normalize();
   for(const[p,t]of[[a,0],[b,0],[b2,1],[a,0],[b2,1],[a2,1]]){P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);TT.push(t)}}}
 if(!P.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(TT,1));
 SHAFTS=new THREE.Mesh(g,shaftMat);SHAFTS.frustumCulled=false;SHAFTS.renderOrder=5;scene.add(SHAFTS);shaftMat.uniforms.k.value=Q==='high'?.055:.035}

/* light sources, served by a small pool of point lights near the camera */
const LSRC=[],POOL=[];
function lsrc(x,y,z,c,i,d,on){LSRC.push({p:new V3(x,y,z),c:new THREE.Color(c),i,d,on:on||(()=>true),fl:0})}
function makePool(n){for(const l of POOL)scene.remove(l);POOL.length=0;for(let i=0;i<n;i++){const l=new THREE.PointLight('#ffffff',0,10,2);scene.add(l);POOL.push(l)}}
let lightT=0,ORDER=[];
function updLights(dt,flick){lightT-=dt;const cp=camera.position;
 if(lightT<=0){lightT=.25;for(const s of LSRC)s.dist=s.p.distanceTo(cp)-s.d*.4;ORDER=LSRC.filter(s=>s.on()).sort((a,b)=>a.dist-b.dist).slice(0,POOL.length)}
 POOL.forEach((l,i)=>{const s=ORDER[i];if(!s){l.intensity=0;return}l.position.copy(s.p);l.color.copy(s.c);l.distance=s.d;l.intensity=s.i*(s.fl?flick:1)*clamp(1-(s.dist-26)/18,0,1)})}
function churchLights(){
 lsrc(40.2,3.0,9.7,'#ffb46b',1.5,9,()=>litC(1));lsrc(43.8,3.0,9.7,'#ffb46b',1.5,9,()=>litC(2));
 lsrc(46.6,3.6,11,'#ff3b24',.9,4.5);lsrc(42,10.5,12.4,'#ffe3bf',1.7,17);
 lsrc(42,6.5,22.5,'#ffc98d',1.4,15);lsrc(42,6.5,31,'#ffc98d',1.4,15);
 lsrc(30,2.6,9.2,'#ffb46b',.8,6);lsrc(54,2.6,9.2,'#ffb46b',.6,6);
 lsrc(21.75,6,12.75,'#ffe2c0',.9,13);
 for(const s of LSRC)if(s.c.r>.99&&s.c.g<.8)s.fl=1}
