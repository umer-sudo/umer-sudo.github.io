import * as T from 'three';
const cv=document.getElementById('cv'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:location.hash==='#shot'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene(),C=new T.PerspectiveCamera(24,1,10,3000);
// what the metal sees: a dark room, one long window, a low warm one, and the lime bench coming back up
{const e=new T.Scene();e.background=new T.Color(.035,.037,.04);const b=(x,y,z,w,h,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 b(-10,70,60,150,9,'#fff',9);b(20,40,95,130,3.5,'#fff',6);b(90,-30,45,20,70,'#ffe2bd',2.6);b(-95,-10,40,14,90,'#dfe9ff',3);b(0,0,-40,600,600,'#AFE304',.5);b(-34,44,92,34,150,'#ffffff',2.1);b(12,40,96,10,150,'#ffffff',1.1);b(58,40,80,26,150,'#cfe0ff',.8);b(0,-95,14,230,42,'#ffffff',4.2);b(-95,-60,18,60,50,'#fff',5);
 S.environment=new T.PMREMGenerator(R).fromScene(e,.012).texture}
const LIME=new T.Color('#AFE304');
const sun=new T.DirectionalLight('#fffaf0',2.75);sun.position.set(-120,150,150);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-190,right:190,top:190,bottom:-190,near:10,far:600});sun.shadow.radius=2.2;sun.shadow.bias=-.0004;sun.shadow.normalBias=.12;S.add(sun);
// ---- pictures drawn for the bump and the colour
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const bench=mk(1024,1024,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=110+rnd()*40|0;g.fillStyle=`rgba(${v},${v},${v},.35)`;g.beginPath();g.arc(rnd()*w,rnd()*h,1+rnd()*3,0,7);g.fill()}for(let i=0;i<70;i++){g.strokeStyle=`rgba(${rnd()<.5?60:190},0,0,.25)`;g.strokeStyle=rnd()<.5?'rgba(70,70,70,.35)':'rgba(180,180,180,.3)';g.lineWidth=.6+rnd();g.beginPath();const x=rnd()*w,y=rnd()*h,a=rnd()*6.3,l=20+rnd()*150;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}});
const bt=new T.CanvasTexture(bench);bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(9,9);bt.anisotropy=8;
const floor=new T.Mesh(new T.PlaneGeometry(2400,2400),new T.MeshStandardMaterial({color:LIME,roughness:.95,envMapIntensity:1.15,bumpMap:bt,bumpScale:.8}));floor.receiveShadow=true;S.add(floor);
// ---- the key. The D is the brand file's own path (y down), used as it is
const X0=-150,X1=92,SC=16,W=(X1-X0)*SC,H=100*SC;            // face drawing: 16 px per unit
const px=x=>(x-X0)*SC,py=y=>y*SC;
const cCol=mk(W,H,()=>{}),cBmp=mk(W,H,()=>{}),cRgh=mk(W,H,()=>{});
const tex=[cCol,cBmp,cRgh].map((c,i)=>{const t=new T.CanvasTexture(c);t.anisotropy=16;if(!i)t.colorSpace=T.SRGBColorSpace;t.repeat.set(1/(X1-X0),1/100);t.offset.set(-X0/(X1-X0),1);return t});
// the name gets the big spot: one to three lines, whichever lets it be largest
function lay(t){const g=cCol.getContext('2d');g.font='900 100px "Schibsted Grotesk",Arial,sans-serif';const w=t.split(/\s+/);let best={s:0};const go=(i,l)=>{if(i===w.length){const m=Math.max(...l.map(x=>g.measureText(x).width))/100,s=Math.min(10.5,46/m,21/(l.length*.96));if(s>best.s)best={s,l};return}if(l.length)go(i+1,[...l.slice(0,-1),l[l.length-1]+' '+w[i]]);if(l.length<3)go(i+1,[...l,w[i]])};go(0,[]);return best}
function face(name){
 const g=cCol.getContext('2d'),b=cBmp.getContext('2d'),r=cRgh.getContext('2d');sd=11;
 g.fillStyle='#0b0b0d';g.fillRect(0,0,W,H);b.fillStyle='#b4b4b4';b.fillRect(0,0,W,H);r.fillStyle='#5c5c5c';r.fillRect(0,0,W,H);
 for(let i=0;i<5200;i++){const y=rnd()*H,x=rnd()*W,l=60+rnd()*700,v=rnd()<.5?60:135;r.strokeStyle=`rgba(${v},${v},${v},.22)`;r.lineWidth=.6+rnd()*1.6;r.beginPath();r.moveTo(x,y);r.lineTo(x+l,y+(rnd()-.5)*5);r.stroke();if(i%4==0){b.strokeStyle=v<100?'rgba(150,150,150,.3)':'rgba(205,205,205,.25)';b.lineWidth=.8;b.beginPath();b.moveTo(x,y);b.lineTo(x+l,y+(rnd()-.5)*5);b.stroke()}}
 for(let i=0;i<46;i++){const x=rnd()*W,y=rnd()*H,a=rnd()*6.3,l=30+rnd()*200;g.strokeStyle='rgba(150,150,152,.35)';g.lineWidth=.7+rnd();g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 for(const[y,h]of[[43.6,3.1],[51.2,1.7]]){const G=b.createLinearGradient(0,py(y-h/2),0,py(y+h/2));G.addColorStop(0,'#b4b4b4');G.addColorStop(.16,'#1c1c1c');G.addColorStop(.84,'#1c1c1c');G.addColorStop(1,'#b4b4b4');b.fillStyle=G;b.fillRect(px(-150),py(y-h/2),px(-3)-px(-150),h*SC);g.fillStyle='#060607';g.fillRect(px(-150),py(y-h/2+.2),px(-3)-px(-150),(h-.4)*SC)}
 const say=(t,x,y,s,max,al='left')=>{for(const[k,col]of[[b,'#000'],[g,'#AFE304']]){k.font=`900 ${s*SC}px "Schibsted Grotesk",Arial,sans-serif`;k.textAlign=al;k.textBaseline='alphabetic';k.fillStyle=col;k.save();k.translate(px(x),py(y));const w=k.measureText(t).width;if(w>max*SC)k.scale(max*SC/w,1);k.fillText(t,0,0);k.restore()}};
 if(!name){say('DO NOT',18.6,24.6,6.3,40);say('DUPLICATE',18.6,31,6.3,40)}
 else{const f=lay(name.toUpperCase());f.l.forEach((t,i)=>say(t,18.6,15.2+f.s*(.8+i*.96),f.s,46));if(!(document.getElementById('open')&&innerWidth<700))say('DO NOT DUPLICATE',18.6,85,4.7,40)}
 const q=mk(W,H,()=>{});const u=q.getContext('2d');u.filter='blur(2.5px)';u.drawImage(cBmp,0,0);b.drawImage(q,0,0);tex.forEach(t=>t.needsUpdate=true)}
const black=new T.MeshPhysicalMaterial({map:tex[0],bumpMap:tex[1],bumpScale:2.2,roughnessMap:tex[2],roughness:1,metalness:.35,envMapIntensity:1.1,clearcoat:1,clearcoatRoughness:.17});
const edge=new T.MeshStandardMaterial({color:'#1b1b1e',roughness:.32,metalness:.6,envMapIntensity:.9});
const steel=new T.MeshStandardMaterial({color:'#f4f4f2',roughness:.2,metalness:1,envMapIntensity:1.7});
const bare=new T.MeshStandardMaterial({color:'#ffffff',roughness:.5,metalness:.55,envMapIntensity:1.1,emissive:'#d9dcde',emissiveIntensity:.5});
// five to eight teeth; how many, how wide, how deep and how flat all come from the name
const LEN=115;let cut=[];
const teeth=n=>{let h=2166136261;for(const c of n.toUpperCase()||'DRIFTED')h=Math.imul(h^c.codePointAt(0),16777619)>>>0;const q=()=>{h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 const m=5+Math.floor(q()*4),w=Array.from({length:m},()=>.6+q()*.9),sum=w.reduce((a,b)=>a+b);let x=0,was=9;return w.map(v=>{const wd=v/sum*LEN,c=-4-x-wd/2;x+=wd;let d=3.5+q()*13;if(Math.abs(d-was)<3)d=d>10?d-6:d+6;was=d;return{c,wd,d,f:1.4+q()*Math.max(0,wd*.2-1)}})};
const key=new T.Group();S.add(key);const body=new T.Mesh(new T.BufferGeometry(),[black,edge,bare]);body.castShadow=body.receiveShadow=true;key.add(body);
const tipX=-4-LEN-9;
function build(){
 const s=new T.Shape(),y=v=>-v;s.moveTo(14,y(10));s.lineTo(48,y(10));s.bezierCurveTo(74,y(10),88,y(26),88,y(50));s.bezierCurveTo(88,y(74),74,y(90),48,y(90));s.lineTo(14,y(90));s.lineTo(14,y(73));s.lineTo(3,y(73));s.lineTo(3,y(66));
 for(const{c,wd,d,f}of cut){const k=Math.min(d*.6,wd/2-f-.4);if(d>.05){s.lineTo(c+f+k,y(66));s.lineTo(c+f,y(66-d));s.lineTo(c-f,y(66-d));s.lineTo(c-f-k,y(66))}}
 s.lineTo(tipX+9,y(66));s.lineTo(tipX,y(54));s.lineTo(tipX+4,y(45));s.lineTo(tipX+11,y(37));s.lineTo(3,y(37));s.lineTo(3,y(29));s.lineTo(14,y(29));s.closePath();
 const h=new T.Path();h.moveTo(46,y(40));h.lineTo(54,y(40));h.bezierCurveTo(64,y(40),70,y(47),70,y(58));h.bezierCurveTo(70,y(69),64,y(76),54,y(76));h.lineTo(46,y(76));h.closePath();s.holes.push(h);
 const g=new T.ExtrudeGeometry(s,{depth:7,bevelEnabled:true,bevelThickness:.7,bevelSize:.6,bevelOffset:-.6,bevelSegments:3,curveSegments:40});
 const p=g.attributes.position,n=g.attributes.normal;const side=g.groups[1];g.clearGroups();g.addGroup(0,side.start,0);
 let m0=-1,st=side.start;for(let i=side.start;i<side.start+side.count;i+=3){const cx=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,cy=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,m=cx<-4&&cx>tipX+10&&cy>-65.3&&cy<-46?2:1;if(m!==m0){if(m0>=0)g.addGroup(st,i-st,m0);st=i;m0=m}}g.addGroup(st,side.start+side.count-st,m0);
 body.geometry.dispose();body.geometry=g}
body.position.set(28,50,0);                                          // middle of the key on the pivot
// ---- the wheel, seen edge on, and the filings
const wheel=new T.Group();{const sh=new T.Shape();for(let i=0;i<72;i++){const a=i/72*6.2832,r=i%2?27:24.6;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const w=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:5,bevelEnabled:true,bevelSize:.3,bevelThickness:.5,bevelSegments:1}),steel);w.position.z=-2.5;const spin=new T.Group();spin.add(w);const hub=new T.Mesh(new T.CylinderGeometry(9,9,17,48),edge);hub.rotation.x=Math.PI/2;spin.add(hub);w.castShadow=hub.castShadow=true;wheel.add(spin);wheel.spin=spin;wheel.rotation.y=Math.PI/2;wheel.visible=false;key.add(wheel)}
const M=420,curl=(()=>{const v=[],f=[],n=18;for(let i=0;i<=n;i++){const a=i/n*4.4,r=1.25-.35*i/n;v.push(Math.cos(a)*r,Math.sin(a)*r,i/n*.5,Math.cos(a)*r,Math.sin(a)*r,i/n*.5+.55);if(i<n){const k=i*2;f.push(k,k+1,k+2,k+1,k+3,k+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(f);g.computeVertexNormals();return g})();
const chipM=steel.clone();chipM.side=T.DoubleSide;const chips=new T.InstancedMesh(curl,chipM,M);chips.castShadow=true;chips.frustumCulled=false;S.add(chips);
const P=[];let nx=0;const D=new T.Object3D();for(let i=0;i<M;i++)P.push({x:0,y:0,z:-50,vx:0,vy:0,vz:0,a:0,b:0,c:0,w:0,s:0});
function toss(n,x,y,fast=1){key.updateMatrixWorld();for(let i=0;i<n;i++){const p=P[nx=(nx+1)%M],v=key.localToWorld(new T.Vector3(x+(Math.random()-.5)*7,y,4)),a=key.rotation.z-Math.PI/2+(Math.random()-.5)*1.5,q=(40+Math.random()**2*230)*fast;Object.assign(p,{x:v.x,y:v.y,z:6,vx:Math.cos(a)*q,vy:Math.sin(a)*q,vz:30+Math.random()*120,a:Math.random()*6,b:Math.random()*6,c:Math.random()*6,w:(Math.random()-.5)*30,s:.45+Math.random()**3*1.9})}}
function step(dt){for(let i=0;i<M;i++){const p=P[i];if(p.s&&(p.z>p.s*.7||p.vz>0)){p.vz-=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.a+=p.w*dt;p.b+=p.w*.7*dt;if(p.z<=p.s*.7){p.z=p.s*.7;if(p.vz<-45){p.vz*=-.28;p.vx*=.5;p.vy*=.5}else p.vz=0}}D.position.set(p.x,p.y,p.z);D.rotation.set(p.a,p.b,p.c);D.scale.setScalar(p.s||.0001);D.updateMatrix();chips.setMatrixAt(i,D.matrix)}chips.instanceMatrix.needsUpdate=true}
// ---- framing, hand, cutting
let ang=.6,wide=true,up=0;function fit(){const w=cv.clientWidth,h=cv.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);C.aspect=w/h;wide=w/h>1;ang=wide?.42:1.12;const need0=wide?Math.max(262/(w/h),164):Math.max(168/(w/h),250);let need=need0;up=0;const box=document.querySelector('.b');if(box&&!wide){const low=box.offsetHeight+22,top=88;need=Math.max(need0,206/((h-low-top)/h));up=(low-top)/2/h*need}C.userData.d=need/2/Math.tan(C.fov*Math.PI/360);C.updateProjectionMatrix()}
let hx=0,hy=0,tx=0,ty=0;addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();tx=(e.clientX-b.left)/b.width*2-1;ty=(e.clientY-b.top)/b.height*2-1});
let job=null;const ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2;
const fm=document.getElementById('fm'),who=document.getElementById('who'),lab=document.querySelector('label')||{},go=document.getElementById('open');
function start(name){face(name);const to=teeth(name);lab.textContent='Cutting';if(calm){cut=to;build();done(name);return}job={to,t:0,name};cut=to.map(o=>({...o,d:0}));build();wheel.visible=true}
fm&&fm.addEventListener('submit',e=>{e.preventDefault();const n=who.value.trim();if(!n){lab.textContent='Type a company name first';who.focus();return}document.activeElement.blur();start(n)});
// the finished key goes to the checkout below: one square picture, taken between two frames
const pic=document.querySelector('.c');
function photo(){const v=wheel.visible;wheel.visible=false;R.setPixelRatio(1);R.setSize(1000,1000,false);const a=C.aspect;C.aspect=1;C.updateProjectionMatrix();key.rotation.set(.05,-.03,.76);key.position.set(-7,3,5);const d=246/2/Math.tan(C.fov*Math.PI/360);C.position.set(0,-d*.36,d*.933);C.lookAt(0,0,0);R.render(S,C);const u=cv.toDataURL('image/jpeg',.9);wheel.visible=v;C.aspect=a;fit();return u}
function done(name){if(!pic)return;pic.src=photo();pic.alt='The key cut for '+name;lab.textContent='Done. Scroll down to see it at the checkout'}
let last=performance.now(),ask=0;
function tick(now){const real=Math.min(.25,(now-last)/1000),dt=Math.min(.033,real);last=now;hx+=(tx-hx)*.07;hy+=(ty-hy)*.07;
 let lift=0;if(job){job.t+=real;const per=2.6/job.to.length,i=Math.floor(job.t/per),was=cut.findIndex((o,j)=>j<i&&o.d<job.to[j].d),f=job.t/per-i;lift=1;if(was>=0){cut.forEach((o,j)=>{if(j<i)o.d=job.to[j].d});build()}
  if(i>=job.to.length){const o=job.t-2.6;wheel.position.y-=dt*260;if(o>.5){const n=job.name;job=null;wheel.visible=false;ask=n}}
  else{const J=job.to[i],c=J.c+28,g=Math.sin(Math.min(1,f*1.15)*Math.PI);cut[i].d=Math.max(cut[i].d,J.d*Math.min(1,ease(Math.min(1,f*2.1))));build();wheel.position.set(c+(f>.86?-(f-.86)/.14*J.wd:0),-16-28+ (f<.86?J.d*g:0)-(1-g)*3,4);wheel.spin.rotation.z-=dt*46;if(f>.06&&f<.6)toss(5,c,-15+cut[i].d)}}
 key.rotation.set((calm?0:-hy*.09)+.05,(calm?0:hx*.13)-.03,ang);if(turning)turn=Math.min(1,turn+real*2.1);if(turn)key.rotateX(-ease(turn)*Math.PI/2);key.position.z=5+ease(turn)*40+lift*.6+Math.abs(hx)*6+Math.abs(hy)*3;
 key.position.x=wide?4:0;key.position.y=wide?(go?7:-2):up||14;C.position.set(hx*7,-C.userData.d*.36-hy*5,C.userData.d*.933);C.lookAt(0,wide?0:-6,0);S.environmentRotation.set(hy*.25,-hx*.3,0);step(dt);if(ask){done(ask);ask=0;C.position.set(hx*7,-C.userData.d*.36-hy*5,C.userData.d*.933);C.lookAt(0,wide?0:-6,0);key.rotation.set((calm?0:-hy*.09)+.05,(calm?0:hx*.13)-.03,ang);key.position.set(wide?4:0,wide?-2:14,5)}R.render(S,C);requestAnimationFrame(tick)}
document.fonts.load('900 60px "Schibsted Grotesk"').catch(()=>{}).then(()=>{face('');cut=teeth('');build();addEventListener('resize',fit);fit();key.rotation.z=ang;for(const t of cut)toss(20,t.c+28,-22,.75);for(let k=0;k<90;k++)step(.02);if(pic)pic.src=photo();requestAnimationFrame(tick);
 // the page after payment: a blank key, then theirs. The name comes after the # and never leaves the browser
 if(go){let n='';try{n=decodeURIComponent(location.hash.slice(1)).replace(/[-_+]+/g,' ').replace(/[^\p{L}\p{N}&.' ]/gu,'').trim().slice(0,48)}catch{}face('');cut=[];build();setTimeout(()=>start(n||'Drifted client'),calm?0:500)}});
// opening the invoices: the key turns, the bench goes black, then the door
let turn=0,turning=false;
if(go){go.addEventListener('click',e=>{if(calm||turning===2||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();if(turning)return;turning=1;setTimeout(()=>document.body.classList.add('dark'),430);setTimeout(()=>{turning=2;go.click();setTimeout(reset,1200)},900)});
 const reset=()=>{turning=false;turn=0;document.body.classList.remove('dark')};addEventListener('pageshow',e=>e.persisted&&reset())}
// for making product pictures by hand: await keyPicture('Name')
window.keyPicture=(n,filings=true)=>{face(n);cut=teeth(n);build();chips.visible=filings;const u=photo();chips.visible=true;return u};
