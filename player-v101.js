/* 웨딩산 v101 · 공용 재생기
   - 장면 이미지를 미리 풀어(ImageBitmap) 두어 넘기는 순간 멈칫하지 않게 하고
   - 움직이는 동안은 앞뒤 장을 섞어 부드럽게, 멈추면 또렷한 한 장으로 앉힙니다.
   - 종이 꽃잎과 색종이도 여기서 그립니다. */
(()=>{
'use strict';
const pad=n=>String(n).padStart(2,'0'),CAN=typeof createImageBitmap==='function';
// v92: pictures wait as small compressed files; only the few sheets around the current fold are ever unpacked.
let viaFetch=CAN&&/^https?:$/.test(location.protocol);
function frames({base,prefix,count,from=0,mids=0,firm=0,packs,changed}){
 // positions are in half steps: even = main sheet, odd = the sheet between two main ones
 const KEEP=10,N=count*2-1,file=new Array(N).fill(null),bmp=new Map(),busy=new Set();
 const exists=h=>h>=from*2&&(!(h&1)||h<mids*2),name=h=>base+prefix+pad(h>>1)+(h&1?'m':'')+'.webp';
 const have=h=>h>=0&&h<N&&!!file[h],ready=h=>bmp.has(h)||(!CAN&&have(h));
 const order=[];{const seen=new Set(),add=h=>{if(h>=0&&h<N&&exists(h)&&!seen.has(h)){seen.add(h);order.push(h)}};add(from*2);for(let i=1;i<6;i++)add((from+i)*2);add(N-1);for(let s=8;s>=1;s/=2)for(let i=0;i<count;i+=s)add(i*2);for(let h=1;h<N;h+=2)add(h)}
 let next=0,started=false,keys=0,dir=1,lastF=0,done=null,on=true,gap=1;const api={};
 function pull(){if(next>=order.length)return;const h=order[next++];
  const go=()=>{if(!(h&1)&&++keys===count-from)done?.();if(on)changed?.(Math.abs(h-lastF*2)<4);pull()};
  const plain=()=>{const i=new Image();i.decoding='async';i.onload=()=>{file[h]=i;go()};i.onerror=go;i.src=name(h)};
  if(!viaFetch)return plain();
  fetch(name(h)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{file[h]=b;go()},()=>{viaFetch=false;plain()})}
 // the pictures travel in parcels; each one is unwrapped only when its moment comes
 const parcel=i=>{if(i>=packs.length)return;let e=document.createElement('script'),nx=()=>{e.remove();if(++keys===packs.length)done?.();parcel(next++)};e.onload=()=>{const A=window.SanPack||{},P=A[prefix]||{};A[prefix]={};for(const h in P){if(CAN)file[h]=P[h];else{const im=new Image();im.onload=()=>{file[h]=im;changed?.(true)};im.src='data:image/webp;base64,'+P[h]}}if(on)changed?.(true);nx()};let again=0;const fetchIt=()=>{e.src=base+packs[i]+(again?'?r='+again:'');document.head.append(e)};e.onerror=()=>{if(again++<3){const n=document.createElement('script');n.onload=e.onload;n.onerror=e.onerror;e.remove();e=n;setTimeout(fetchIt,700*again)}else nx()};fetchIt()};
 const unwrap=f=>{if(typeof f!=='string')return f;const b=atob(f),u=new Uint8Array(b.length);for(let j=0;j<b.length;j++)u[j]=b.charCodeAt(j);return new Blob([u],{type:'image/webp'})};
 api.load=n=>{if(started)return;started=true;if(packs){parcel(next++);parcel(next++);return}for(let i=0;i<(n||4);i++)pull()};
 api.whenKeys=f=>{keys>=(packs?packs.length:count-from)?f():done=f};
 function warm(f){on=true;
  let h=Math.round(f*2);const v=Math.abs(f-lastF)*2;gap=v>3?4:v>1.4?2:1;   // a fast fling unpacks every second or fourth sheet, so none arrives late
  if(gap>1)h=Math.round(h/gap)*gap;if(Math.abs(f-lastF)>1e-4)dir=f>lastF?1:-1;lastF=f;if(!CAN)return;
  const want=[];for(let d=0;d<=6;d++){want.push(h+d*dir*gap);if(d&&d<3&&gap<2)want.push(h-d*dir)}
  if(!have(h)){let a=h,b=h;while(a>=0&&!have(a))a--;while(b<N&&!have(b))b++;want.unshift(a,b)}
  for(const w of want){if(busy.size>2)break;if(!have(w)||bmp.has(w)||busy.has(w))continue;
   busy.add(w);createImageBitmap(unwrap(file[w])).then(b=>{busy.delete(w);if(!on){b.close?.();return}bmp.set(w,b);
    while(bmp.size>KEEP){let far=null,fd=-1;for(const k of bmp.keys()){const d=Math.abs(k-lastF*2);if(d>fd){fd=d;far=k}}bmp.get(far).close?.();bmp.delete(far)}changed?.(true)},()=>busy.delete(w))}
 }
 api.free=()=>{on=false;for(const b of bmp.values())b.close?.();bmp.clear()};
 api.held=()=>bmp.size;
 const src=h=>bmp.get(h)||file[h];
 // returns [sheet, position, second sheet, mix, its position]
 api.pick=(f,moving)=>{
  if(!moving&&f<firm)f=Math.round(f);              // while things are being built, rest only on true sheets
  warm(f);const x=f*2,lo0=Math.floor(x+1e-6);let lo=lo0,hi=lo0+1;while(lo>=0&&!ready(lo))lo--;while(hi<N&&!ready(hi))hi++;
  if(lo<0&&hi>=N)return null;if(lo<0)return [src(hi),hi/2];if(hi>=N)return [src(lo),lo/2];
  const m=(x-lo)/(hi-lo);if(!moving||hi-lo>Math.max(2,gap)||m<.02||m>.98)return m<.5?[src(lo),lo/2]:[src(hi),hi/2];
  return [src(lo),lo/2,src(hi),m,hi/2]};
 // the last true sheet at or before f: the camera then carries it on, so nothing is ever cross-faded while walking
 api.at=f=>{warm(f);const x=Math.floor(f*2+1e-6);let lo=x;while(lo>=0&&!ready(lo))lo--;let hi=x+1;while(hi<N&&!ready(hi))hi++;const h=lo>=0&&x-lo<=8||hi>=N?lo:hi;return h<0||h>=N?null:[src(h),h/2]};
 api.started=()=>started;api.count=()=>file.filter(Boolean).length;api.total=order.length;return api;
}
/* cut-paper petals: every one is a pure function of time, so nothing accumulates or jumps */
const TONE=[['#fff6e8','#e3cdb0'],['#f7dccb','#dcb49c'],['#f3e6c8','#d2ba8c'],['#fdf1e6','#e6c8b4'],['#dfe3c4','#b3bb8c']];
let seed=77;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function petals(n,{edge=0,size=[11,21],speed=[70,120],confetti=false}={}){
 const L=[];for(let i=0;i<n;i++){let x=rnd();if(rnd()<edge)x=x<.5?x*.36:1-(1-x)*.36;L.push({x,y:rnd(),s:size[0]+rnd()*(size[1]-size[0]),v:speed[0]+rnd()*(speed[1]-speed[0]),a:18+rnd()*46,w:.35+rnd()*.5,r:.5+rnd()*1.3,k:rnd()*6.28,t:TONE[i%TONE.length],d:rnd()<.5?1:-1})}
 return (g,W,H,time,alpha,y0=0)=>{if(alpha<=0)return;
  for(const p of L){const span=H+120,y=y0+((p.y*span+time*p.v)%span)-60,x=p.x*W+Math.sin(time*p.w+p.k)*p.a,fl=Math.cos(time*p.r*1.5+p.k),s=p.s,lit=fl>0;
   g.save();g.translate(x,y);g.rotate(p.d*(time*p.r*.6+p.k));g.scale(1,Math.max(.14,Math.abs(fl)));
   g.globalAlpha=alpha*.20;g.fillStyle='#4a3324';shape(g,s,5,8,confetti);g.globalAlpha=alpha;g.fillStyle=lit?p.t[0]:p.t[1];shape(g,s,0,0,confetti);
   if(!confetti){g.globalAlpha=alpha*.5;g.strokeStyle=lit?p.t[1]:p.t[0];g.lineWidth=1;g.beginPath();g.moveTo(-s*.8,0);g.quadraticCurveTo(0,-s*.12,s*.7,0);g.stroke()}
   g.restore()}
 }}
function shape(g,s,x,y,c){g.beginPath();if(c)g.rect(x-s*.5,y-s*.32,s,s*.64);else{g.moveTo(x-s,y);g.bezierCurveTo(x-s*.5,y-s*.72,x+s*.55,y-s*.62,x+s,y);g.bezierCurveTo(x+s*.55,y+s*.62,x-s*.5,y+s*.72,x-s,y)}g.fill()}
let glint;function sparkle(g,x,y,r,a){if(a<=0)return;if(!glint){glint=document.createElement('canvas');glint.width=glint.height=96;const q=glint.getContext('2d'),d=q.createRadialGradient(48,48,0,48,48,48);d.addColorStop(0,'#fffaf0ff');d.addColorStop(.10,'#fff2d8c8');d.addColorStop(.35,'#ffe6b830');d.addColorStop(1,'#ffe6b800');q.fillStyle=d;q.fillRect(0,0,96,96);q.globalCompositeOperation='lighter';for(const [w,h] of [[92,1.6],[1.6,92]]){const e=q.createRadialGradient(48,48,0,48,48,46);e.addColorStop(0,'#fff8e8');e.addColorStop(1,'#fff8e800');q.fillStyle=e;q.fillRect(48-w/2,48-h/2,w,h)}}
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=Math.min(1,a);g.drawImage(glint,x-r,y-r,2*r,2*r);g.restore()}
// scroll easing shared by every scene: quick to follow, soft to land, identical at any refresh rate
const ease=(v,p,dt)=>{const n=v+(p-v)*(1-Math.exp(-Math.min(50,dt)/95));return Math.abs(p-n)<.0003?p:n};
// a light sheet of its own for anything that keeps moving while the page rests; the scene below stays untouched
function air(host,paint,room){
 const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';host.append(c);
 const g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)');let on=false,id=0;
 const loop=ms=>{id=0;if(!on||document.hidden||calm.matches){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);return}
  const r=Math.min(1.25,devicePixelRatio||1),w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);if(room){const v=view(w,h);g.setTransform(v.fit,0,0,v.fit,-v.x0*v.fit,-v.y0*v.fit);paint(g,ms/1000,v)}else{g.setTransform(w/941,0,0,w/941,0,0);paint(g,ms/1000,h/w*941)};id=requestAnimationFrame(loop)};
 const wake=()=>{if(on&&!id)id=requestAnimationFrame(loop)};
 new IntersectionObserver(([e])=>{on=e.isIntersecting;wake()}).observe(host);document.addEventListener('visibilitychange',wake);calm.addEventListener('change',wake);return c}
/* v92: one fixed measure for the whole page. Address bars sliding in and out no longer resize the scenes,
   and if the phone does reopen the page, it reopens where the guest left off. */
const root=document.documentElement,KEY='weddingsan-place-101';let W0=0,H0=0,S0=0,busyUntil=0,wait=0;
const tall=()=>{const d=document.createElement('div');d.style.cssText='position:fixed;top:0;width:0;height:100vh;height:100lvh;visibility:hidden';root.append(d);const h=Math.max(d.offsetHeight,innerHeight);d.style.height='100svh';const s=Math.min(d.offsetHeight||innerHeight,innerHeight);d.remove();return [h,s]};
const PARTS='.journey,#program,#location';
const place=()=>{const S=[...document.querySelectorAll(PARTS)];for(let i=S.length;i--;){const r=S[i].getBoundingClientRect();if(r.top<=1||!i)return {i,q:Math.max(0,-r.top/Math.max(1,r.height-(i?0:innerHeight)))}}};
const goTo=o=>{const e=document.querySelectorAll(PARTS)[o.i];if(e){const r=e.getBoundingClientRect();scrollTo({top:r.top+scrollY+o.q*Math.max(1,r.height-(o.i?0:innerHeight)),behavior:'instant'})}};
function pin(first){let [h,s]=tall();const w=innerWidth,same=!first&&w===W0;if(same&&h<=H0*1.02&&h>=H0*.75&&s>=S0*.98&&s<=S0*1.25)return;
 if(same&&s>S0&&s<=S0*1.25)s=S0;   // --u: the tallest the window gets, --s: what stays visible with the address bar showing
 const o=first||scrollY<2?null:place();W0=w;H0=h;S0=s;root.style.setProperty('--u',h/100+'px');root.style.setProperty('--s',s/100+'px');if(o)goTo(o)}
pin(true);
const later=()=>{clearTimeout(wait);wait=setTimeout(()=>{if(performance.now()<busyUntil)return later();pin()},180)};
addEventListener('resize',later);
let saved=0;const keep=()=>{saved=0;try{localStorage.setItem(KEY,JSON.stringify({...place(),t:Date.now()}))}catch{}};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&Date.now()-o.t<60000&&(o.i||o.q>.01)){history.scrollRestoration='manual';goTo(o)}}catch{}
addEventListener('scroll',()=>{busyUntil=performance.now()+220;if(!saved)saved=setTimeout(keep,400)},{passive:true});
// v94: every room is one sheet of 1140 x 1900 that always covers the whole screen; view() says which part shows
function view(w,h){const fit=Math.max(w/1140,h/1900),vw=w/fit,vh=h/fit,x0=471-vw/2,y0=-200+(1900-vh)*.74;return {fit,x0,y0,x1:x0+vw,y1:y0+vh,w:vw,h:vh}}
window.San={view,air,frames,petals,sparkle,ease};
})();
