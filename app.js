/* 웨딩산 콘크리트 보석함 초대장
   스크롤 위치가 곧 장면입니다. 칸마다 담긴 물건이 스스로 장면을 완성하고, 되돌리면 그대로 되감깁니다. */
(()=>{'use strict';
const B=window.SAN_BASE||'',film=document.querySelector('.film'),stage=film.querySelector('.stage'),c=stage.querySelector('canvas'),g=c.getContext('2d',{alpha:false}),notes=[...stage.querySelectorAll('.note')],shade=stage.querySelector('.shade');
const clamp=x=>Math.max(0,Math.min(1,x)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t,seg=(q,a,b)=>clamp((q-a)/(b-a));
const AR=760/1296,WORLD=3.564,UP=4.95,LEN=/*L*/18.14,CAN=typeof createImageBitmap==='function';
/* the four compartments: centre x, y, width, height on the tray, in the units of the 3D scene */
const WELL=[[0,.835,1.24,.67],[-.3275,.005,.585,.85],[.3275,.005,.585,.85],[0,-.83,1.24,.68]];
/* ---- the script, in screens of scrolling */
const T={};{let t=.04;const at=(k,d)=>{T[k]=[t,t+=d]},wait=d=>{t+=d};
 at('untie',1.2);wait(.12);at('open',1.0);wait(.1);at('rise',.6);
 at('go0',.35);at('duo',1.1);at('dive',.5);at('hall',.95);at('side',1.55);at('gown',3.0);at('feast',.75);at('candle',.90);
 at('out',.45);at('table',1.0);wait(.1);at('go3',.4);at('model',.8);at('in3',.55);at('real3',1.0);wait(.1);
 at('back',.7);wait(.1);at('close',.85);at('tie',.6);at('bye',.6);wait(.15);T.end=t}
/* one length of silk leads the whole way: out of its compartment, through the ring, down the aisle, into the gown, around the box */
const Z={ring:[T.duo[0],T.duo[0]+.60],bx:[T.duo[0]+.34,T.dive[0]+.17],fw:[T.dive[0]+.20,T.hall[1]-.10],ai:[T.side[0]+.70,T.side[0]+1.45],gs:[T.gown[0]+.0,T.gown[0]+1.35],gw:[T.gown[0]+1.33,T.gown[0]+2.72],cd:T.candle};
/* ---- reels: every reel is a row of pictures along one movement. Files stay small; only the few around this moment are unpacked */
const REELS=/*R*/{"side":[0.48214,0.5,0.51786,0.53571,0.55357,0.57143,0.58929,0.60714,0.625,0.64286,0.66071,0.67857,0.69643,0.71429,0.73214,0.75,0.76786],"box":[0.0,0.025,0.05,0.075,0.1,0.1125,0.125,0.1375,0.15,0.1625,0.175,0.1875,0.2,0.2125,0.225,0.2375,0.25,0.2625,0.275,0.2875,0.3,0.3125,0.325,0.3375,0.35,0.3625,0.375,0.3875,0.4,0.4125,0.425,0.4375,0.45,0.4625,0.475,0.4875,0.5,0.5125,0.525,0.5375,0.55,0.5625,0.575,0.5875,0.6,0.6125,0.625,0.6375,0.65,0.6625,0.675,0.6875,0.7,0.7125,0.725,0.7375,0.75,0.7625,0.775,0.7875,0.8,0.8125,0.825,0.8375,0.85,0.8625,0.875,0.8875,0.9,0.9125,0.925,0.9375,0.95,0.9625,0.975,0.9875,1.0,1.01667,1.03333,1.05,1.06667,1.08333,1.1,1.11667,1.13333,1.15,1.16667,1.18333,1.2,1.21667,1.23333,1.25,1.26667,1.28333,1.3,1.31667,1.33333,1.35,1.36667,1.38333,1.4,1.41667,1.43333,1.45,1.46667,1.48333,1.5,1.51667,1.53333,1.55,1.56667,1.58333,1.6,1.61667,1.63333,1.65,1.66667,1.68333,1.7,1.71667,1.73333,1.75,1.76667,1.78333,1.8,1.81667,1.83333,1.85,1.86667,1.88333,1.9,1.91667,1.93333,1.95,1.96667,1.98333,2.0],"ring":[0.0,0.01515,0.0303,0.0455,0.06061,0.07576,0.0909,0.10606,0.12121,0.1364,0.15152,0.16667,0.1818,0.19697,0.21212,0.2273,0.24242,0.25758,0.2727,0.28788,0.30303,0.3182,0.33333,0.34848,0.3636,0.37879,0.39394,0.4091,0.42424,0.43939,0.4545,0.4697,0.48485,0.5,0.51515,0.5303,0.5455,0.56061,0.57576,0.5909,0.60606,0.62121,0.6364,0.65151,0.66667,0.6818,0.69697,0.71212,0.7273,0.74242,0.75758,0.7727,0.78788,0.80303,0.8182,0.83333,0.84849,0.8636,0.87879,0.89394,0.9091,0.92424,0.93939,0.9545,0.9697,0.98485,1.0],"model":[0.0,0.01923,0.0385,0.05769,0.0769,0.09615,0.1154,0.13462,0.1538,0.17308,0.1923,0.21154,0.2308,0.25,0.2692,0.28846,0.3077,0.32692,0.3462,0.36539,0.3846,0.40385,0.4231,0.44231,0.4615,0.48077,0.5,0.51923,0.5385,0.55769,0.5769,0.59615,0.6154,0.63462,0.6538,0.67308,0.6923,0.71154,0.7308,0.75,0.7692,0.78846,0.8077,0.82692,0.8462,0.86538,0.8846,0.90385,0.9231,0.94231,0.9615,0.98077,1.0],"close":[0.0,0.0179,0.0357,0.0536,0.0714,0.0893,0.1071,0.125,0.1429,0.1607,0.1786,0.1964,0.2143,0.2321,0.25,0.2679,0.2857,0.3036,0.3214,0.3393,0.3571,0.375,0.3929,0.4107,0.4286,0.4464,0.4643,0.4821,0.5,0.5179,0.5357,0.5536,0.5714,0.5893,0.6071,0.625,0.6429,0.6607,0.6786,0.6964,0.7143,0.7321,0.75,0.7679,0.7857,0.8036,0.8214,0.8393,0.8571,0.875,0.8929,0.9107,0.9286,0.9464,0.9643,0.9821,1.0],"hA":[0.0,0.0133,0.031,0.0442,0.0619,0.0752,0.0929,0.1062,0.1239,0.1372,0.1549,0.1681,0.1858,0.1991,0.2168,0.2301,0.2478,0.2611,0.2788,0.292,0.3097,0.323,0.3363,0.354,0.3673,0.385,0.3982,0.4159,0.4292,0.4469,0.4602,0.4779,0.4912,0.5088,0.5221,0.5398,0.5531,0.5708,0.5841,0.6018,0.615,0.6327,0.646,0.6637,0.677,0.6903,0.708,0.7212,0.7389,0.7522,0.7699,0.7832,0.8009,0.8142,0.8319,0.8451,0.8628,0.8761,0.8938,0.9071,0.9248,0.9381,0.9558,0.969,0.9867,1.0],"hB":[0.0,0.026,0.039,0.0649,0.0779,0.1039,0.1169,0.1429,0.1558,0.1818,0.1948,0.2208,0.2338,0.2597,0.2727,0.2987,0.3117,0.3377,0.3506,0.3766,0.3896,0.4156,0.4286,0.4545,0.4675,0.4935,0.5065,0.5325,0.5455,0.5714,0.5844,0.6104,0.6234,0.6494,0.6623,0.6883,0.7013,0.7273,0.7403,0.7662,0.7792,0.8052,0.8182,0.8442,0.8571,0.8831,0.8961,0.9221,0.9351,0.961,0.974,1.0],"st":[0.0,0.0354,0.0619,0.0973,0.1327,0.1593,0.1947,0.2301,0.2566,0.292,0.3186,0.354,0.3894,0.4159,0.4513,0.4867,0.5133,0.5487,0.5841,0.6106,0.646,0.6814,0.708,0.7434,0.7699,0.8053,0.8407,0.8673,0.9027,0.9381,0.9646,1.0],"bq":[0.0,0.0143,0.0429,0.0571,0.0714,0.1,0.1143,0.1286,0.1571,0.1714,0.1857,0.2143,0.2286,0.2429,0.2571,0.2857,0.3,0.3143,0.3429,0.3571,0.3714,0.4,0.4143,0.4286,0.4571,0.4714,0.4857,0.5143,0.5286,0.5429,0.5714,0.5857,0.6,0.6286,0.6429,0.6571,0.6857,0.7,0.7143,0.7429,0.7571,0.7714,0.7857,0.8143,0.8286,0.8429,0.8714,0.8857,0.9,0.9286,0.9429,0.9571,0.9857,1.0],"bx":[0.0,0.0175,0.0351,0.0526,0.0702,0.0877,0.1053,0.1228,0.1404,0.1579,0.1754,0.193,0.2105,0.2281,0.2456,0.2632,0.2807,0.2982,0.3158,0.3333,0.3509,0.3684,0.386,0.4035,0.4211,0.4386,0.4561,0.4737,0.4912,0.5088,0.5263,0.5439,0.5614,0.5789,0.5965,0.614,0.6316,0.6491,0.6667,0.6842,0.7018,0.7193,0.7368,0.7544,0.7719,0.7895,0.807,0.8246,0.8421,0.8596,0.8772,0.8947,0.9123,0.9298,0.9474,0.9649,0.9825],"fw":[0.0,0.0154,0.0385,0.0538,0.0769,0.0923,0.1154,0.1308,0.1538,0.1692,0.1923,0.2077,0.2308,0.2462,0.2692,0.2846,0.3077,0.3231,0.3462,0.3615,0.3846,0.4,0.4231,0.4385,0.4615,0.4769,0.5,0.5154,0.5385,0.5538,0.5769,0.5923,0.6154,0.6308,0.6538,0.6692,0.6923,0.7077,0.7308,0.7462,0.7692,0.7846,0.8077,0.8231,0.8462,0.8615,0.8846,0.9,0.9231,0.9385,0.9615,0.9769,1.0],"ai":[0.0,0.0208,0.0417,0.0625,0.0833,0.1042,0.125,0.1458,0.1667,0.1875,0.2083,0.2292,0.25,0.2708,0.2917,0.3125,0.3333,0.3542,0.375,0.3958,0.4167,0.4375,0.4583,0.4792,0.5,0.5208,0.5417,0.5625,0.5833,0.6042,0.625,0.6458,0.6667,0.6875,0.7083,0.7292,0.75,0.7708,0.7917,0.8125,0.8333,0.8542,0.875,0.8958,0.9167,0.9375,0.9583,0.9792,1.0],"gs":[0.0,0.0143,0.0286,0.0429,0.0571,0.0714,0.0857,0.1,0.1143,0.1286,0.1429,0.1571,0.1714,0.1857,0.2,0.2143,0.2286,0.2429,0.2571,0.2714,0.2857,0.3,0.3143,0.3286,0.3429,0.3571,0.3714,0.3857,0.4,0.4143,0.4286,0.4429,0.4571,0.4714,0.4857,0.5,0.5143,0.5286,0.5429,0.5571,0.5714,0.5857,0.6,0.6143,0.6286,0.6429,0.6571,0.6714,0.6857,0.7,0.7143,0.7286,0.7429,0.75,0.7571,0.7714,0.7857,0.8,0.8143,0.8286,0.8357,0.8429,0.8571,0.8714,0.8857,0.9,0.9143,0.9214,0.9571,1.0],"cd":[0.0,0.0256,0.0513,0.0769,0.1026,0.1282,0.1538,0.1795,0.2051,0.2308,0.2564,0.2821,0.3077,0.3333,0.359,0.3846,0.4103,0.4359,0.4615,0.4872,0.5128,0.5385,0.5641,0.5897,0.6154,0.641,0.6667,0.6923,0.7179,0.7436,0.7692,0.7949,0.8205,0.8462,0.8718,0.8974,0.9231,0.9487,0.9744,1.0],"gw":[0.0,0.0137,0.0274,0.0411,0.0548,0.0685,0.0822,0.0959,0.1096,0.1233,0.137,0.1507,0.1644,0.1781,0.1918,0.2055,0.2192,0.2329,0.2466,0.2603,0.274,0.2877,0.3014,0.3151,0.3288,0.3425,0.3562,0.3699,0.3836,0.3973,0.411,0.4247,0.4384,0.4521,0.4658,0.4795,0.4932,0.5068,0.5205,0.5342,0.5479,0.5616,0.5753,0.589,0.6027,0.6164,0.6301,0.6438,0.6575,0.6712,0.6849,0.726,0.7671,0.8082,0.8493,0.8904,0.9315,0.9726,1.0],"gl":[0.025,0.05,0.075,0.1,0.1125,0.125,0.1375,0.15,0.1625,0.175,0.1875,0.2,0.2125,0.225,0.2375,0.25,0.2625,0.275,0.2875,0.3,0.3125,0.325,0.3375,0.35,0.3625,0.375,0.3875,0.4,0.4125,0.425,0.4375,0.45,0.4625,0.475,0.4875,0.5,0.5125,0.525,0.5375,0.55,0.5625,0.575,0.5875,0.6,0.6125,0.625,0.6375,0.65,0.6625,0.675,0.6875,0.7,0.7125,0.725,0.7375,0.75,0.7625,0.775,0.7875,0.8,0.8125,0.825,0.8375,0.85,0.8625,0.875,0.8875,0.9,0.9125,0.925,0.9375,0.95]},reel={};let ask;
for(const k in REELS){const F=REELS[k],N=F.length,file=new Array(N).fill(null),bmp=new Map(),busy=new Set();let gen=0;
 const raw=t=>{if(typeof t!=='string')return t;const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Blob([u],{type:'image/webp'})};
 const unpack=i=>{if(i<0||i>=N||!file[i]||bmp.has(i)||busy.has(i)||busy.size>3)return;busy.add(i);const was=gen;createImageBitmap(raw(file[i])).then(b=>{busy.delete(i);if(was!==gen){b.close?.();return}bmp.set(i,b);ask()},()=>{busy.delete(i);file[i]=null})};
 const near=(i,d)=>{for(;i>=0&&i<N;i+=d)if(bmp.has(i))return i;return -1};
 reel[k]={N,add(i,v){if(CAN)file[i]=v;else{const m=new Image();m.onload=()=>{bmp.set(+i,m);ask()};m.src='data:image/webp;base64,'+v}},
  warm(s){let i=0;while(i<N-2&&F[i+1]<=s)i++;const a=i+(s-F[i]>(F[i+1]-F[i])/2?1:0);const dir=s<(this.was??s)?-1:s>(this.was??s)?1:this.dir||1;this.dir=dir;this.was=s;if(CAN){for(let d=0;d<4;d++){unpack(a+d*dir);unpack(a-d*dir)}for(let d=4;d<9;d++)unpack(a+d*dir)}
   if(CAN&&!bmp.size){let j=a,l=a;while(j>=0&&!file[j])j--;while(l<N&&!file[l])l++;unpack(j);unpack(l)}
   if(CAN&&bmp.size>16)for(const[j,b]of bmp)if(Math.abs(j-a)>9){b.close?.();bmp.delete(j)}},
  full(){return CAN?file.every(Boolean):bmp.size>=N},drop(){this.free();file.fill(null);bmp.clear();gen++},
  free(){if(CAN){for(const b of bmp.values())b.close?.();bmp.clear()}},
  /* draws position s with f(picture, alpha); at rest it settles on one crisp picture */
  show(s,rest,f,each){const go=Math.abs(s-(this.at??s));this.at=s;this.warm(s);let i=0;while(i<N-2&&F[i+1]<=s)i++;let w=seg(s,F[i],F[i+1]);if(rest>0)w=lerp(w,w<.5?0:1,ease(rest));let a=near(i,-1),b=near(i+1,1);if(a<0&&b<0)return false;if(a<0)a=b;if(b<0)b=a;
   /* a lid in motion: one picture at a time, or its edge is seen twice */if(k==='box'||k==='close'||k==='gl')w=clamp((w-.5)*6+.5);const gap=b-a;if(a!==i||b!==i+1)w=b>a?seg(s,F[a],F[b]):0;if(gap>2||go>(F[i+1]-F[i])*.9)w=w<.5?0:1;const at=n=>each?f(F[n]):f;if(w>.996){at(b)(bmp.get(b),1);return true}at(a)(bmp.get(a),1);if(w>.004&&b!==a)at(b)(bmp.get(b),w);return true}}}
const still={},img=(k,src,m)=>{const i=new Image();i.decoding='async';i.onload=()=>{(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>CAN?createImageBitmap(i).catch(()=>i):i).then(b=>{if(!m||m===mode)still[k]=b;ask()})};let n=0;i.onerror=()=>{if(n++<4)setTimeout(()=>i.src=B+src+'?r='+n,800*n)};i.src=B+src};
/* the pictures travel in a few parcels, the widest-spaced ones first; a dropped one is asked for again */
const META=/*M*/{"c0":[0,1.38],"c1":[1,1.36],"c2":[1,2.27],"c3":[1,2.93],"c4":[2,1.38],"c5":[2,1.95],"c6":[2,2.29],"c7":[2,2.68],"c8":[2,2.97],"c9":[3,3.41],"c10":[3,7.04],"c11":[3,10.23],"c12":[3,18.03],"c13":[4,3.42],"c14":[4,3.86],"c15":[4,5.04],"c16":[4,7.21],"c17":[4,8.42],"c18":[4,9.47],"c19":[4,14.56],"c20":[4,17.56],"c21":[4,17.88],"m0":[3,4.61],"m1":[3,5.66],"m2":[3,5.94],"m3":[3,6.28],"m4":[3,7.35],"m5":[3,7.85],"m6":[3,10.95],"m7":[3,12.16],"m8":[4,4.63],"m9":[4,5.15],"m10":[4,5.46],"m11":[4,5.69],"m12":[4,5.78],"m13":[4,5.88],"m14":[4,5.96],"m15":[4,6.11],"m16":[4,6.31],"m17":[4,6.47],"m18":[4,6.63],"m19":[4,7.41],"m20":[4,7.58],"m21":[4,7.74],"m22":[4,10.27],"m23":[4,10.66],"m24":[4,11.0],"m25":[4,11.4],"m26":[4,12.02],"s0":[3,17.77],"s1":[4,17.79],"w0":[3,4.61],"w1":[3,5.52],"w2":[3,5.82],"w3":[3,6.05],"w4":[3,6.44],"w5":[3,7.35],"w6":[3,7.76],"w7":[3,10.56],"w8":[3,11.26],"w9":[4,4.63],"w10":[4,5.05],"w11":[4,5.31],"w12":[4,5.54],"w13":[4,5.7],"w14":[4,5.78],"w15":[4,5.85],"w16":[4,5.93],"w17":[4,6.08],"w18":[4,6.19],"w19":[4,6.32],"w20":[4,6.47],"w21":[4,6.58],"w22":[4,7.32],"w23":[4,7.47],"w24":[4,7.62],"w25":[4,7.74],"w26":[4,7.89],"w27":[4,10.45],"w28":[4,10.67],"w29":[4,10.92],"w30":[4,11.19],"w31":[4,11.58],"w32":[4,12.07]};let mode='',queue=[],got={},line=0,begun=false;const LINES_=3;
const list=()=>{queue=Object.keys(META).filter(f=>!got[f]&&(f[0]==='c'||f[0]===mode||f[0]==='s'&&W/H>.55)).sort((a,b)=>META[a][0]-META[b][0]||META[a][1]-META[b][1])};
const pull=()=>{const f=queue.shift();if(!f){line--;return}got[f]=1;let again=0;const real=f[0]==='m'||f[0]==='w',go=()=>{const e=document.createElement('script');e.onload=()=>{const P=window.SanBox||{};window.SanBox={};if(!real||f[0]===mode)for(const k in P)for(const i in P[k])reel[k]?.add(+i,P[k][i]);e.remove();ask();pull()};e.onerror=()=>{e.remove();again++<3?setTimeout(go,700*again):(got[f]=0,pull())};e.src=(f[0]==='w'&&window.SAN_WIDE||B)+'f/'+f+'.js'+(again?'?r='+again:'');document.head.append(e)};go()};
const REALK=['hA','hB','st','bq'],STILLK=[...REALK,'cd','soft'],setMode=()=>{const m=W/H<.81?'m':'w';if(m===mode)return;const was=mode;mode=m;if(!begun)return;if(was)for(const k of STILLK){reel[k]?.drop();delete still[k]}for(const f in got)if(f[0]===was)got[f]=0;STILLK.forEach(k=>img(k,'img/'+k+'-'+m+'.webp',m));list();while(line<LINES_){line++;pull()}};
/* ---- drawing. a view says where the middle of the box picture goes on screen and how far it is enlarged */
let ready=false,W=1,H=1,D=1,q=0,then=0,id=0,rest=0,first=true,load=16,ran=0,cut=1;
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight,d=Math.min(1.8,devicePixelRatio||1,Math.max(1,Math.sqrt(2.7e6/(w*h))))*cut;if(w===W&&h===H&&d===D)return;W=w;H=h;D=d;c.width=Math.round(w*D);c.height=Math.round(h*D);setMode();if(ready)place6();if(begun&&W/H>.55&&!got.s0){list();while(line<LINES_){line++;pull()}}ask()};
const wd=i=>i.naturalWidth||i.width,ht=i=>i.naturalHeight||i.height;
const sides=(s,v)=>{const F=REELS.side;if(s<F[0]||s>F.at(-1))return;reel.side.show(s,rest,(e,al)=>{const E=wd(e)/2,eh=ht(e),h=H*v.z*D,w=h*AR,x=c.width/2-w/2+v.x*D,y=v.y*D-h/2,sw=h*E/eh;if(x<=0)return;g.globalAlpha=al;g.drawImage(e,0,0,E,eh,x-sw+1,y,sw,h);g.drawImage(e,E,0,E,eh,x+w-1,y,sw,h);if(x-sw>0){g.drawImage(e,0,0,2,eh,0,y,x-sw+2,h);g.drawImage(e,E*2-2,0,2,eh,x+w+sw-2,y,c.width-x-w-sw+3,h)}g.globalAlpha=1})};
const put=(im,v,a=1)=>{const iw=wd(im),ih=ht(im),h=H*v.z*D,w=h*AR,x=c.width/2-w/2+v.x*D,y=v.y*D-h/2;g.globalAlpha=a;
 if(x>0)g.drawImage(im,0,0,2,ih,0,y,x+1,h);if(x+w<c.width)g.drawImage(im,iw-2,0,2,ih,x+w-1,y,c.width-x-w+1,h);g.drawImage(im,x,y,w,h);if(y>0)g.drawImage(im,0,0,iw,2,Math.min(0,x),0,Math.max(w,c.width),y+1);if(y+h<c.height)g.drawImage(im,0,ih-2,iw,2,Math.min(0,x),y+h-1,Math.max(w,c.width),c.height-y-h+1);g.globalAlpha=1};
const X=(v,x)=>(W/2+v.x+x*H/WORLD*v.z)*D,Y=(v,y)=>(v.y-y*H/WORLD*v.z)*D;
/* where each close-up sits on the tray: centre and half size */
const AREA=/*A*/{ring:[0,.835,.70,.50],link:[0,.835,.70,.50],dress:[-.3275,.005,.40,.53],empty:[-.3275,.005,.40,.53],table:[.3275,.005,.325,.455],model:[0,-.83,.65,.37]};
const patch=(k,v)=>(im,a)=>{const[x,y,w,h]=AREA[k];g.globalAlpha=a;const l=X(v,x-w),t=Y(v,y+h);g.drawImage(im,l,t,X(v,x+w)-l,Y(v,y-h)-t);g.globalAlpha=1};
const whole=()=>{const z=Math.min(1,W/(H*.485));return{z,x:0,y:H*.463}};
/* on a screen taller than the film the lid must leave by the real top edge: the view moves up until the two meet */
const risen=k=>{const v=whole();return{...v,y:v.y-Math.max(0,v.y-H*v.z/2)*k}};
const shot=i=>{const[x,y,w,h]=WELL[i],p=H/WORLD,small=H<620,z=Math.min(W*.92/(w*p),H*(small?.45:.52)/(h*p),3.2),v={z,x:-x*p*z,y:H*(small?.30:.345)+y*p*z};v.y=Math.min(v.y,H*z/2);return v};
/* a move between two views keeps one point still while it grows or shrinks, like walking towards it */
const mix=(a,b,t)=>{const p=H/WORLD,z=Math.exp(lerp(Math.log(a.z),Math.log(b.z),t)),k=Math.abs(1/b.z-1/a.z)>.02?(1/z-1/a.z)/(1/b.z-1/a.z):t,u=Math.abs(Math.log(b.z/a.z))<.35?t:k;const cx=lerp(-a.x/(p*a.z),-b.x/(p*b.z),u),cy=lerp((a.y-H/2)/(p*a.z),(b.y-H/2)/(p*b.z),u);return{z,x:-cx*p*z,y:H/2+cy*p*z}};
const inside=i=>{const[x,y,w,h]=WELL[i],p=H/WORLD,z=Math.max(W/(w*p),H/(h*p))*1.16;return{z,x:-x*p*z,y:H/2+y*p*z}};
/* the first ring, once it faces us: its middle and the radius of its opening, as seen on the tray */
const HOLE=/*H*/[-.02245,.9484,.1452];
const throughRing=()=>{const p=H/WORLD,r=Math.hypot(W,H)/2*1.12,z=r/(HOLE[2]*p);return{z,x:-HOLE[0]*p*z,y:H/2+HOLE[1]*p*z}};
/* going through is a move towards one point, so that point must travel in a straight line while everything grows */
const dive=t=>{const a=shot(0),b=throughRing(),p=H/WORLD,z=Math.exp(lerp(Math.log(a.z),Math.log(b.z),t)),ax=a.x+HOLE[0]*p*a.z,ay=a.y-HOLE[1]*p*a.z,k=ease(t*1.25);return{z,x:lerp(ax,0,k)-HOLE[0]*p*z,y:lerp(ay,H/2,k)+HOLE[1]*p*z}};
function view(q){
 if(q<T.go0[0])return risen(ease(seg(q,T.rise[0]-.16,T.rise[0]+.20)));if(q>=T.back[1])return risen(1-ease(seg(q,T.close[1]-.25,T.close[1]+.15)));
 if(q<T.go0[1])return mix(risen(1),shot(0),ease(seg(q,...T.go0)));
 if(q<T.dive[0])return shot(0);if(q<T.dive[1])return dive(ease(seg(q,...T.dive)));if(q<T.gown[0])return dive(1);
 if(q<T.out[0])return inside(2);if(q<T.out[1])return mix(inside(2),shot(2),ease(seg(q,...T.out)));if(q<T.go3[0])return shot(2);
 if(q<T.go3[1])return mix(shot(2),shot(3),ease(seg(q,...T.go3)));if(q<T.in3[0])return shot(3);
 if(q<T.in3[1])return mix(shot(3),inside(3),ease(seg(q,...T.in3)));if(q<T.back[0])return inside(3);
 return mix(inside(3),risen(1),ease(seg(q,...T.back)))}
/* ---- the real Wedding San. One long walk: each shot covers one wide picture, 3840 x 1604, and the next one takes over
   behind something that passes close to us, so two places are never seen through each other */
const PATH={hA:[1866,1760],hB:[2560,680],st:[2050,1870],bq:[1250,2150]},SW=3840,SH=1604,FOOT=[[1889.2013, 1078.6395, 0.9939], [1887.9551, 1092.0127, 0.994], [1886.4889, 1105.6832, 0.9952], [1885.0555, 1118.932, 0.9959], [1883.2939, 1132.3485, 0.9959], [1882.0791, 1143.3908, 0.9962], [1880.3018, 1156.3773, 0.9962], [1878.783, 1169.1793, 0.9974], [1877.1023, 1181.7304, 0.9971], [1875.9293, 1192.3271, 0.9977], [1874.2198, 1204.4879, 0.9976], [1872.7908, 1216.5306, 0.9985], [1871.4198, 1228.2991, 0.9992], [1870.0, 1240.0, 1.0]],GOWN={x:1870.0,y:1240.0,k:0.45355,fx:400.0,fy:1063.0,w:800,h:1120};
const WALK=[['hA',T.dive[0]+.1,T.side[0]],['hB',T.side[0]-.3,T.side[0]+.70],['st',T.gown[0]-.25,T.gown[0]+.40],['bq',T.feast[0]-.25,T.candle[0]]];
const PASS=[['leaf',T.side[0],1],['column',T.gown[0],1],['veil',T.feast[0],-1]],HALF=.24;
let seen=0;
const OFF=document.createElement('canvas'),og=OFF.getContext('2d');
const pull4=(q)=>ease(seg(q,T.gown[0]+.42,T.gown[0]+1.25));
function clip(k,q,L,Tp,bw,bh,al){const w=WALK.find(x=>x[0]===k),u=seg(q,w[1],w[2]),span=mode==='w'?SW:1300,P=PATH[k];
 /* walking up to the gown, or towards the aisle beside the seats */
 const zg=k==='st'?pull4(q):0,za=k==='hB'?ease(seg(q,T.side[0]+.50,T.side[0]+1.25)):0,z=Math.exp((zg+.10*ease(seg(q,...Z.gw)))*Math.log(mode==='w'?1.9:1.95))*(1+.42*za)*(k==='bq'?1.16:1);
 const base=Math.max(bh/SH,bw/span)*1.012,sc=base*z,vw=bw/sc,vh=bh/sc,cen=n=>Math.min(SW-650,Math.max(650,lerp(P[0],P[1],n)));
 let cam=mode==='w'?lerp(P[0],P[1],u):cen(u),cy=SH/2;
 if(zg>0){cam=lerp(cam,GOWN.x,zg);cy=lerp(cy,GOWN.y-150,zg)}if(za>0){cam=lerp(cam,500,za);cy=lerp(cy,1010,za)}if(k==='bq')cy=SH;
 const lo=mode==='w'?0:Math.max(0,cen(u)-650),hi=mode==='w'?SW:Math.min(SW,cen(u)+650);cam=Math.min(hi-vw/2,Math.max(lo+vw/2,cam));if(hi-lo<vw)cam=(lo+hi)/2;cy=Math.min(SH-vh/2,Math.max(vh/2,cy));
 const px=x=>L+bw/2+(x-cam)*sc,py=y=>Tp+bh/2+(y-cy)*sc;
 const paint=n=>(im,x)=>{const W2=wd(im)/ht(im)>1.6,m=W2?SW/2:cen(n),w=W2?SW:1300;g.globalAlpha=al*x;g.drawImage(im,px(m-w/2),py(0),w*sc,SH*sc)};
 const night_=k==='bq'?seg(q,...T.candle):0;
 if(night_>0&&(night_>=1&&still.cd?(paint(1)(still.cd,1),true):reel.cd.show(night_,rest,paint(1)))){if(night_>.45)for(const[x,y]of[[1812,1129],[2052,1129],[2262,1129]])glow(px(x),py(y),150*sc,al*.5*seg(night_,.5,.7))}
 else if(u>=1&&still[k])paint(1)(still[k],1);else if(!reel[k].show(u,rest,paint,1)&&still[k])paint(1)(still[k],1);
 const lay=(k,t,B,dx=0,dy=0,f=1)=>{if(t>0&&t<1)reel[k].show(t,rest,(im,x)=>{g.globalAlpha=al*x*f;g.drawImage(im,px(B[0]+dx),py(B[1]+dy),(B[2]-B[0])*sc,(B[3]-B[1])*sc)})};
 if(k==='hA')lay('fw',seg(q,...Z.fw),[1216,0,2516,1604],0,0,ease((q-Z.fw[0])/.1)*(1-ease((q-Z.fw[1])/.1)));
 if(k==='hB'&&q>Z.ai[0])lay('ai',seg(q,...Z.ai),[0,300,1300,1604]);
 if(k==='st'){if(zg>0&&still.soft)paint(1)(still.soft,ease(zg*1.25));
  /* the silk comes down the steps, circles the figure and leaves a gown behind: one movement, one row of pictures */
  const n=FOOT.length-1,f=u*n,i=Math.min(n-1,Math.floor(f)),w=f-i,dx=lerp(FOOT[i][0],FOOT[i+1][0],w)-GOWN.x,dy=lerp(FOOT[i][1],FOOT[i+1][1],w)-GOWN.y;
  const tg=seg(q,...Z.gs),dress=(im,x)=>{g.globalAlpha=al*x;g.drawImage(im,px(1560+dx),py(330+dy),620*sc,1010*sc)};const tw=seg(q,...Z.gw);if(tw>=.996&&still.gown)dress(still.gown,1);else if(tw>0&&reel.gw.show(tw,rest,dress));else reel.gs.show(tg,rest,dress)}
 g.globalAlpha=1}
/* the night picture starts exactly on top of the little model, wall on wall, and grows from there */
const ORION={"Alnilam":[1949.6,351.5],"Alnitak":[1929.4,365.0],"Bellatrix":[1999.3,214.2],"Betelgeuse":[1861.5,195.7],"Mintaka":[1968.4,335.2],"Rigel":[2045.5,476.3],"Saiph":[1900.8,502.9]},LINES=[['Betelgeuse','Bellatrix','Mintaka','Alnilam','Alnitak','Betelgeuse'],['Alnitak','Saiph','Rigel','Mintaka']];
const TWIN={x:-.0526,top:-.4725,w:1.510};
function night(q,v,L,Tp,bw,bh,al){const im=still.night;if(!im)return;const inn=q<T.back[0]?ease(seg(q,...T.in3)):1-ease(seg(q,T.back[0],T.back[1]-.24)),u=seg(q,T.in3[0]+.38,T.real3[1]);
 const p=H/WORLD*v.z*D,s0=TWIN.w*p/SW,x0=X(v,TWIN.x),y0=Y(v,TWIN.top),s1=Math.max(bh/SH,bw/SW)*(1.01+.05*u),half=bw/s1/2,cam=Math.min(SW-half,Math.max(half,lerp(1760,3140,ease(seg(u,.55,1))))),k=q<T.back[0]?inn:inn;
 const sc=Math.exp(lerp(Math.log(s0),Math.log(s1),k)),fx=lerp(1430,cam,ease(k)),ax=lerp(x0+(1430-SW/2)*s0,L+bw/2,k),ay=lerp(y0+1300*s0,Tp+bh/2+(1300-SH/2)*s1-(mode==='w'?.17*bh:H<620?.15*bh:0)*(q<T.back[0]?ease(seg(q,T.real3[1]-.62,T.real3[1]-.15))*.8+.2:1),k),x=ax-fx*sc,y=ay-1300*sc;
 g.globalAlpha=al;if(y>0){g.fillStyle='rgb(28,33,46)';g.fillRect(L,y-bh*2,bw,bh*2+1)}g.drawImage(im,x,y,SW*sc,SH*sc);{const d=ease(seg(q,T.in3[1]-.08,T.in3[1]+.38)),f=1-ease(seg(q,T.real3[0]+.48,T.real3[0]+.68));if(d>0&&f>0){g.save();g.strokeStyle='#e8cc9a';g.lineWidth=Math.max(1,.9*D);g.globalAlpha=al*f*.75;for(const P of LINES){let n=d*(P.length-1);g.beginPath();P.forEach((k,i)=>{if(!i){g.moveTo(x+ORION[k][0]*sc,y+ORION[k][1]*sc);return}const m=clamp(n-i+1);if(m<=0)return;const a=ORION[P[i-1]],b=ORION[k];g.lineTo(x+lerp(a[0],b[0],m)*sc,y+lerp(a[1],b[1],m)*sc)});g.stroke()}g.restore()}}g.fillStyle='#05080a';if(y+SH*sc<Tp+bh*1.4)g.fillRect(L,y+SH*sc-1,bw,bh*1.5);if(x>L)g.fillRect(L,Tp,x-L+1,bh*1.3);if(x+SW*sc<L+bw)g.fillRect(x+SW*sc-1,Tp,bw,bh*1.3);g.globalAlpha=1}
function covers(q,v){if(q<Z.ring[1]+.18)return false;const p=H/WORLD*v.z*D;
 if(q<T.gown[0])return HOLE[2]*p*.988>Math.hypot(Math.abs(X(v,HOLE[0])-c.width/2)+c.width/2,Math.abs(Y(v,HOLE[1])-c.height/2)+c.height/2);
 const i=q<T.table[0]?2:q>T.in3[0]+.16&&q<T.back[1]-.24?3:-1;if(i<0)return false;const[x,y,w,h]=WELL[i];return X(v,x-w/2+.004)<=0&&X(v,x+w/2-.004)>=c.width&&Y(v,y+h/2-.004)<=0&&Y(v,y-h/2+.004)>=c.height&&(i<3||q>=T.in3[1]-.02&&q<=T.back[0]+.02)}
function real(q,v){
 const isNight=q>T.go3[0],i=isNight?3:q<T.gown[0]?0:2;let a;
 if(isNight)a=ease(seg(q,T.in3[0]-.02,T.in3[0]+.16))*(1-ease(seg(q,T.back[1]-.24,T.back[1]-.10)));else a=q<T.out[1]+.6?ease(seg(q,Z.ring[1]-.02,Z.ring[1]+.18)):0;if(a<=0)return;
 let l,t,r,b,rad;const p=H/WORLD*v.z*D;if(i){const[x,y,w,h]=WELL[i];l=X(v,x-w/2+.004);r=X(v,x+w/2-.004);t=Y(v,y+h/2-.004);b=Y(v,y-h/2+.004);rad=.024*p}else{rad=HOLE[2]*p*.988;const cx=X(v,HOLE[0]),cy=Y(v,HOLE[1]);l=cx-rad;r=cx+rad;t=cy-rad;b=cy+rad}
 const full=i?l<=0&&t<=0&&r>=c.width&&b>=c.height:rad>Math.hypot(c.width,c.height)/2;
 g.save();if(!full){g.beginPath();i?g.roundRect?g.roundRect(l,t,r-l,b-t,rad):g.rect(l,t,r-l,b-t):g.arc((l+r)/2,(t+b)/2,rad,0,7);g.clip()}
 const L=Math.max(0,l),RR=Math.min(c.width,r),TT=Math.max(0,t),BB=Math.min(c.height,b),bw=RR-L,big=clamp((BB-TT)/c.height*2.5-1.5),bh=(BB-TT)*(mode==='m'?1-.2*big:1);if(bw<=0||bh<=0){g.restore();return}
 if(isNight)night(q,v,L,TT,bw,bh,a);else{
  const at=PASS.find(([,m])=>Math.abs(q-m)<HALF),n=WALK.findIndex((w,j)=>j===WALK.length-1||q<PASS[j][1]);
  if(!at)clip(WALK[n][0],q,L,TT,bw,bh,a);
  else{const j=PASS.indexOf(at),e=(q-at[1]+HALF)/(2*HALF),im=still[at[0]],h=bh*1.12,w=Math.max(bw*(at[0]!=='column'?1.6:.62),h*(at[0]!=='column'?1.0:.40)),run=bw+w,cx=at[2]>0?L-w/2+run*e:L+bw+w/2-run*e;
   /* the seam between the two places is always behind the middle of what is passing */
   const old=[at[2]>0?cx:L,at[2]>0?L+bw:cx],neu=[at[2]>0?L:cx,at[2]>0?cx:L+bw];
   for(const[k,[x0,x1]]of[[WALK[j][0],old],[WALK[j+1][0],neu]])if(x1>x0){g.save();g.beginPath();g.rect(x0,TT,x1-x0,bh);g.clip();clip(k,q,L,TT,bw,bh,a);g.restore()}
   if(im){g.globalAlpha=a;g.drawImage(im,cx-w/2,TT-bh*.06,w,h);g.globalAlpha=1}}}
 if(mode==='m'){const f=lerp(1,.74,big),e=g.createLinearGradient(0,TT+bh*f,0,TT+bh+1);e.addColorStop(0,'rgba(5,20,15,0)');e.addColorStop(1,'rgb(5,20,15)');g.globalAlpha=a*(isNight?clamp(big*2):1);g.fillStyle=e;g.fillRect(L,TT+bh*f,bw,BB-TT-bh*f+1)}
 if(!full&&!i){g.globalAlpha=a;const x=(l+r)/2,y=(t+b)/2,e=g.createRadialGradient(x,y,rad*.80,x,y,rad);e.addColorStop(0,'rgba(6,18,13,0)');e.addColorStop(1,'rgba(6,18,13,.62)');g.fillStyle=e;g.fillRect(l,t,r-l,b-t)}
 g.restore();g.globalAlpha=1;seen=Math.max(seen,a*clamp((bw*(BB-TT)/(c.width*c.height)-.55)/.4))}
/* a compartment, wherever its story has got to; hi = the finished picture at full detail */
function cell(k,q,v){const t=seg(q,...T[k]);if(t<=0)return;if(t>=1&&still[k]){patch(k,v)(still[k],1);return}reel[k]?.show(t,rest,patch(k,v))}
/* evening falls in the banquet hall, and the same table is lit again by a candle */
const DUSK=.20;
/* a flame is never quite still */
const FL=document.createElement('canvas');{FL.width=FL.height=128;const c=FL.getContext('2d'),G=c.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,'rgba(255,214,140,.95)');G.addColorStop(.12,'rgba(255,184,96,.6)');G.addColorStop(.4,'rgba(255,146,60,.2)');G.addColorStop(1,'rgba(255,130,50,0)');c.fillStyle=G;c.fillRect(0,0,128,128)}
function glow(x,y,r,a){if(a<=0)return;const t=performance.now(),f=.80+.13*Math.sin(t*.0061+x)+.07*Math.sin(t*.0147+x*1.7);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=clamp(a*f);r*=.94+.08*f;g.drawImage(FL,x-r,y-r,r*2,r*2);g.restore()}
/* in the dark a flame catches, and its light finds the plate, the glass and the name on the card */
function candle(v,t){const[x,y,w,h]=WELL[2],p=H/WORLD*v.z*D,l=X(v,x-w/2+.004),tp=Y(v,y+h/2-.004),W_=(w-.008)*p,H_=(h-.008)*p,A=AREA.table,cx=X(v,A[0]-A[2]+2*A[2]*.324),cy=Y(v,A[1]+A[3]-2*A[3]*.197),k=.975*(1-ease((t-.62)/.38)),R=lerp(.03,1.25,ease(t*1.15))*p;
 if(k>0){g.save();g.beginPath();g.roundRect?g.roundRect(l,tp,W_,H_,.024*p):g.rect(l,tp,W_,H_);g.clip();const G=g.createRadialGradient(cx,cy,R*.12,cx,cy,R);G.addColorStop(0,`rgba(3,13,9,${k*(1-ease(t*9))})`);G.addColorStop(.5,`rgba(3,13,9,${k*.45})`);G.addColorStop(1,`rgba(3,13,9,${k})`);g.fillStyle=G;g.fillRect(l,tp,W_,H_);g.restore()}
 glow(cx,cy,(.10+.22*ease(t*1.6))*p,ease(t*8)*(1-.45*ease((t-.6)/.4)))}
function dusk(v,k){if(k<=0)return;const[x,y,w,h]=WELL[2],p=H/WORLD*v.z*D;g.fillStyle=`rgba(3,13,9,${k})`;g.beginPath();const l=X(v,x-w/2+.004),t=Y(v,y+h/2-.004),W_=(w-.008)*p,H_=(h-.008)*p;g.roundRect?g.roundRect(l,t,W_,H_,.024*p):g.rect(l,t,W_,H_);g.fill()}
/* pictures measured on the tray picture itself, 760 x 1296 */
const tray=(k,t,v,B,al=1)=>{const h=H*v.z*D,m=h/1296,x=c.width/2-380*m+v.x*D,y=v.y*D-h/2,f=(im,a)=>{g.globalAlpha=al*a;g.drawImage(im,x+B[0]*m,y+B[1]*m,(B[2]-B[0])*m,(B[3]-B[1])*m);g.globalAlpha=1};const ok=typeof t==='number'?reel[k].show(t,rest,f):(f(t,1),true);return{x,y,m,ok}};
/* inside the ring, where such things are written */
function engrave(q,v){const p=H/WORLD*v.z*D,r=(HOLE[2]+.0125)*p,al=ease(seg(q,T.dive[0]+.12,T.dive[0]+.30));if(al<=0||r>Math.hypot(c.width,c.height)*.75)return;const cx=X(v,HOLE[0]),cy=Y(v,HOLE[1]),t='WEDDING SAN  ·  2027. 02. 20.  ·  HYANN HALL',f=.0092*p;g.save();g.font=`${f}px Marc,serif`;g.textAlign='center';g.textBaseline='middle';const n=t.length,wi=[...t].map(k=>g.measureText(k).width+f*.16);let run=-wi.reduce((a,b)=>a+b)/2;for(let i=0;i<n;i++){const a=(run+wi[i]/2)/r;run+=wi[i];for(const[d,k]of[[.0006*p,'rgba(255,240,205,.55)'],[0,'rgba(74,45,12,.92)']]){g.save();g.globalAlpha=al;g.translate(cx+Math.sin(a)*(r-d),cy-Math.cos(a)*(r-d));g.rotate(a);g.fillStyle=k;g.fillText(t[i],0,0);g.restore()}}g.restore()}
/* a card with the guest's name waits on the plate */
let guest='';const LID=[[0.4107,0.1246],[0.4286,0.1246],[0.4464,0.1246],[0.4643,0.125],[0.4821,0.125],[0.5,0.1254],[0.5179,0.1258],[0.5357,0.1265],[0.5536,0.179],[0.5714,0.2986],[0.5893,0.4097],[0.6071,0.5085],[0.625,0.5941],[0.6429,0.6671],[0.6607,0.7276],[0.6786,0.777],[0.6964,0.816],[0.7143,0.8457],[0.7321,0.8681],[0.75,0.8839],[0.7679,0.8943],[0.7857,0.9005],[0.8036,0.9032],[0.8214,0.9051],[0.8393,0.9066]];
function place(q,v){const al=q<T.table[1]+.6?ease(seg(q,T.table[0]+.55,T.table[0]+.80)):1;if(al<=0)return;const p=H/WORLD*v.z*D,w=.262*p,h=.118*p,x=X(v,.3275),y=Y(v,-.118)-(1-al)*.05*p;g.save();g.translate(x,y);g.rotate(-.045);g.globalAlpha=al;g.shadowColor='rgba(0,8,4,.55)';g.shadowBlur=.03*p;g.shadowOffsetY=.012*p;const G=g.createLinearGradient(0,-h/2,0,h/2);G.addColorStop(0,'#fbf5e9');G.addColorStop(1,'#e9dfcc');g.fillStyle=G;g.fillRect(-w/2,-h/2,w,h);g.shadowColor='transparent';g.strokeStyle='#b98a4a';g.lineWidth=Math.max(.6,.0028*p);g.strokeRect(-w/2+.009*p,-h/2+.009*p,w-.018*p,h-.018*p);g.fillStyle='#143229';g.textAlign='center';g.textBaseline='middle';const t=guest?guest+' 님':'소중한 당신께';let f=.040*p;g.font=`${f}px Myeong,Guest,"Noto Serif KR",serif`;const m=g.measureText(t).width;if(m>w*.80){f*=w*.80/m;g.font=`${f}px Myeong,Guest,"Noto Serif KR",serif`}g.fillText(t,0,.002*p);const dim=.70*ease((seg(q,...T.model)-.46)/.5)*(1-ease(seg(q,T.back[1]-.22,T.back[1]+.12)));if(dim>0){g.fillStyle=`rgba(3,12,14,${dim})`;g.fillRect(-w/2-1,-h/2-1,w+2,h+2)}g.restore()}
/* the silk comes back as a ribbon, and the light passes over the gold once */
/* the box is opened by light: the mark is lit stroke by stroke, then the name, then the seam all round; what is inside shines out as the lid goes up */
let breath=0;const SOFT=document.createElement('canvas'),sg=SOFT.getContext('2d');SOFT.width=570;SOFT.height=972;
const lamp=(k,v,al,box,ang,t)=>{const im=still[k];if(!im||al<=.004||t<=0)return;let src=im;
 if(t<1){const[x0,y0,x1,y1]=box,dx=Math.cos(ang),dy=Math.sin(ang),L=Math.abs((x1-x0)*dx)+Math.abs((y1-y0)*dy),cx=(x0+x1)/2,cy=(y0+y1)/2,e=L*.55,p=-L/2-e+(L+2*e)*t;sg.globalCompositeOperation='copy';sg.drawImage(im,0,0,570,972);sg.globalCompositeOperation='destination-in';const G=sg.createLinearGradient(cx+dx*(p-e/2),cy+dy*(p-e/2),cx+dx*(p+e/2),cy+dy*(p+e/2));G.addColorStop(0,'#000');G.addColorStop(1,'rgba(0,0,0,0)');sg.fillStyle=G;sg.fillRect(0,0,570,972);src=SOFT}
 g.save();g.globalCompositeOperation='screen';tray(k,src,v,[0,0,760,1296],al);g.restore()};
function lights(q,v,s){const u=T.untie[0],o=T.open[0],dark=.40*(1-ease(seg(q,o+.12,o+.80)));if(dark>0){g.fillStyle=`rgba(3,12,9,${dark})`;g.fillRect(0,0,c.width,c.height)}
 const off=1-ease(seg(q,o-.10,o+.07)),f=.96+.04*Math.sin(performance.now()*.004);
 if(off>0){lamp('g-logo',v,off*f,[225,470,345,560],-Math.PI/2.6,ease(seg(q,u+.03,u+.52)));lamp('g-text',v,off*f,[150,550,425,582],0,seg(q,u+.40,u+.94))}
 const b=breath*(1-ease(seg(q,u,u+.30)));if(b>0){lamp('g-logo',v,b*.42,null,0,1);lamp('g-text',v,b*.30,null,0,1);lamp('g-seam',v,b*.75,null,0,1)}
 const e=seg(q,u+.78,u+1.24);if(e>0&&s<.13)lamp('g-seam',v,ease(e)*(1-ease(seg(s,.055,.12))),null,0,1);
 if(s>.02&&s<.95){const a=ease(seg(s,.03,.09))*(1-ease(seg(s,.42,.93)));if(a>.004){g.save();g.globalCompositeOperation='screen';tray('gl',s,v,[0,0,760,1296],a);g.restore()}}}
/* at the end the lid is shut, and the sign is lit */
function tie(q,v){const h=H*v.z*D,m=h/1296,x=c.width/2-380*m+v.x*D,y=v.y*D-h/2;
 const w=ease(seg(q,T.tie[0]-.02,T.tie[1]));if(w>0){g.fillStyle=`rgba(3,12,9,${.30*w})`;g.fillRect(0,0,c.width,c.height);lamp('g-end',v,1,[110,240,460,500],Math.PI/2,w)}
 const s=seg(q,T.bye[0]-.05,T.bye[1]);if(s>0&&s<1){g.save();g.beginPath();g.roundRect?g.roundRect(x+87*m,y+144*m,585*m,1009*m,22*m):g.rect(x+87*m,y+144*m,585*m,1009*m);g.clip();const u=x+lerp(-260,1020,ease(s))*m,G=g.createLinearGradient(u-150*m,y,u+150*m,y+90*m);G.addColorStop(0,'rgba(255,240,208,0)');G.addColorStop(.5,'rgba(255,244,220,.30)');G.addColorStop(1,'rgba(255,240,208,0)');g.fillStyle=G;g.fillRect(u-190*m,y,380*m,h);g.restore()}}
let used='';
function draw(q){const v=view(q);seen=0;
 if(q<T.rise[1]){const s=q<T.open[0]?0:q<T.rise[0]?seg(q,...T.open):1+seg(q,...T.rise),h=s<.0005?still.shut:s>1.9995?still.above:Math.abs(s-1)<.0005?still.open:null;h?put(h,v):reel.box.show(s,rest,(im,a)=>put(im,v,a));lights(q,v,s)}
 else if(q<T.close[0]||!reel.close){
  const all=covers(q,v)&&(q>=T.table[0]?still.night:still.hA&&still.hB&&still.st&&still.bq);if(all);else if(still.above)put(still.above,v);else reel.box.show(2,rest,(im,a)=>put(im,v,a));
  const n=ease((seg(q,...T.model)-.46)/.5),dim=.70*n*(1-ease(seg(q,T.back[1]-.22,T.back[1]+.12))),inside_=all;
  if(!inside_){
   if(q<T.table[0]-.3&&q<T.gown[0]){const t=seg(q,...Z.ring);if(t>0){if(t>=1&&still.ring)patch('ring',v)(still.ring,1);else reel.ring.show(t,rest,patch('ring',v))}}else if(still.link)patch('link',v)(still.link,1);
   if(q<T.gown[0]&&q>Z.bx[0]&&still.empty)patch('empty',v)(still.empty,ease(seg(q,Z.bx[0]+.10,Z.bx[0]+.42)));
   if(q>=T.out[0]&&still.dress)patch('dress',v)(still.dress,1);
   if(q>=T.table[0]+DUSK&&still.table){patch('table',v)(still.table,1);if(q<T.go3[1])candle(v,seg(q,T.table[0]+DUSK,T.table[1]))}
   if(dim>0){g.fillStyle=`rgba(3,12,14,${dim})`;g.fillRect(0,0,c.width,c.height)}
   cell('model',q,v)}
  if(q<T.table[0])real(q,v);else if(q>=T.in3[0]-.02)real(q,v);else if(q<T.table[0]+DUSK){const s=seen;real(T.table[0]-.001,v);seen=s;dusk(v,ease(seg(q,T.table[0],T.table[0]+DUSK*.95)))}
  if(q>Z.bx[0]&&q<Z.bx[1]+.05){engrave(q,v);tray('bx',seg(q,...Z.bx),v,[0,0,760,1296],ease((q-Z.bx[0])/.09)*(1-ease((q-Z.bx[1]+.03)/.06)))}else if(q>=T.dive[0]&&q<T.dive[1])engrave(q,v);
  const d=ease(seg(q,T.back[1]-.16,T.back[1]+.08));if(d>0)reel.close?.show(0,rest,(im,a)=>put(im,v,a*d));if(q>T.table[0]+DUSK*1.6)place(q,v)}
 else{const s=seg(q,...T.close);reel.close.show(s,rest,(im,a)=>{put(im,v,a)});if(W/H>.55)sides(s,v);{let y=0;for(let i=0;i<LID.length-1;i++)if(s>=LID[i][0])y=lerp(LID[i][1],LID[i+1][1],seg(s,LID[i][0],LID[i+1][0]));if(s<.8){g.save();g.beginPath();const t=(v.y+(y-.5)*H*v.z)*D;g.rect(0,t,c.width,c.height);g.clip();place(q,v);g.restore()}}if(s>=1)tie(q,v)}
 /* keep unpacked only what is on stage, and get the next one ready */
 const near=(a,b)=>q>a-.9&&q<b+.5,want={cd:q>T.feast[0]&&q<T.table[0]+.3,gl:q<T.rise[0],box:q<T.rise[1]+.4,ring:near(...T.duo),bx:q>T.rise[0]&&q<Z.bx[1]+.4,fw:q>T.duo[1]-.7&&q<Z.fw[1]+.4,ai:q>Z.ai[0]-.8&&q<T.gown[0]+.3,gs:q>T.gown[0]-.9&&q<Z.gw[0]+.4,gw:q>Z.gw[0]-.8&&q<T.feast[0]+.3,table:near(...T.table),model:near(...T.model),close:q>T.back[0]-.3,side:q>T.back[0]};
 for(const[k,a,b]of WALK)want[k]=q>(k==='hA'?T.duo[1]-.7:a-.45)&&q<b+.35;
 for(const k in reel){if(!want[k]){reel[k].free()}else if(Z[k]&&q<Z[k][0])reel[k].warm(0);else if(k==='gl'){if(q<T.open[0])reel[k].warm(0)}else if(Z[k]);else if(k!=='box'&&k!=='side'&&T[k]&&q<T[k][0])reel[k].warm(0);else if(REALK.includes(k)){if(q<WALK.find(x=>x[0]===k)[1])reel[k].warm(0)}}}
/* words come in once each scene has something to say, and leave before the next begins */
const SAY=[[-1,T.open[0]-.14],[T.hall[0]+.08,T.side[0]+.16],[T.side[0]+.46,T.gown[0]-.22],[T.gown[0]+1.75,T.feast[0]-.26],[T.feast[0]+.15,T.out[0]+.06],[T.table[0]+.52,T.table[1]+.05],[T.go3[0]+.2,T.back[0]],[T.tie[0]+.25,99]];
const over=stage.querySelector('.over'),cg=stage.querySelector('.cg'),sky=stage.querySelector('.sky'),bar=stage.querySelector('.bar');
const thread=stage.querySelector('.thread');
function words(q){thread.style.transform=`scaleX(${clamp(q/T.end).toFixed(4)})`;let top=0;notes.forEach((n,i)=>{const[a,b]=SAY[i],o=ease((q-a)/.22)*(1-ease((q-b)/.18));top=Math.max(top,o);n.style.opacity=o.toFixed(3);n.style.visibility=o>.01?'visible':'hidden';if(i<7)n.style.transform=`translateY(${((1-ease((q-a)/.3))*7).toFixed(1)}px)`});
 const o=Math.max(...[1,2,3,4,5,6].map(i=>+notes[i].style.opacity)),bed=Math.max(ease(seg(q,T.out[0]+.2,T.out[1]))*(1-ease(seg(q,T.in3[0]+.05,T.in3[1]))));
 shade.style.opacity=(bed*(1-seen)).toFixed(3);over.style.opacity=(o*(.8+.2*seen)).toFixed(3);cg.style.opacity=(seen*.9).toFixed(3);sky.style.opacity=(ease(seg(q,T.in3[1]+.05,T.in3[1]+.35))*(1-ease(seg(q,T.real3[0]+.46,T.real3[0]+.62)))).toFixed(3);bar.style.opacity=(1-.0*q).toFixed(2)}
const place6=()=>{const v=whole(),m=H*v.z/1296;notes[7].style.top=(v.y-H*v.z/2+236*m).toFixed(1)+'px';notes[7].style.fontSize=(m*1296/844*16).toFixed(2)+'px'};
/* places to stay and read, and for how long */
const STOP=[T.open[1]+.04,T.side[0]-.26,T.gown[0]+2.74,T.candle[1],T.table[1]+.04,T.real3[1]+.03,T.end],STAY=[1.9,.9,.7,.8,1.2,1.3,0];
/* screens per second, from here on */
const PACE=[[-1,.30],[T.open[0]-.02,.29],[T.rise[0],.33],[T.go0[0],.32],[T.duo[0],.34],[T.dive[0],.31],[T.hall[0],.36],[T.side[0],.38],[T.side[0]+.62,.32],[T.gown[0],.46],[T.gown[0]+1.33,.36],[T.feast[0]-.24,.46],[T.candle[0],.34],[T.out[0],.56],[T.table[0],.40],[T.go3[0],.50],[T.in3[0],.42],[T.real3[0],.32],[T.back[0],.50],[T.tie[0],.44]];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,NEED={gl:T.open,box:[T.open[0],T.rise[1]],ring:Z.ring,bx:Z.bx,fw:Z.fw,ai:Z.ai,gs:Z.gs,gw:Z.gw,cd:T.candle,model:T.model,close:T.close};for(const[k,a,b]of WALK)NEED[k]=[a,b];
const here=(a,b)=>{for(const k in NEED)if(NEED[k][0]<b&&NEED[k][1]>a&&!reel[k].full())return false;return true};
let state='idle',p=0,vel=0,dir=1,aim=0,stay=0,late=0,fast=1,held=null,since=0,peeked=false;
const nextStop=x=>{const i=STOP.findIndex(s=>s>x+.012);return i<0?STOP.length-1:i};
function ahead(skip){if(state==='end')return;if(state==='idle'||dir<0||stay>0||state==='wait'){dir=1;aim=nextStop(p);stay=0;late=skip?4500:0;fast=1}else if(skip){aim=nextStop(p);fast=2.4}state='play';if(calm){p=q=STOP[aim];arrive()}ask()}
function behind(){if(p<=.01)return;peeked=true;dir=-1;fast=1.7;stay=0;state='play';let i=STOP.length-1;while(i>=0&&STOP[i]>p-.08)i--;aim=i;if(calm){p=q=i<0?0:STOP[i];arrive()}ask()}
function arrive(){vel=0;fast=1;late=0;p=aim<0?0:STOP[aim];if(aim<0){state='idle';since=0;dir=1;return}
 if(aim===STOP.length-1){state='end';stage.classList.add('end');if(!peeked){peeked=true;setTimeout(()=>{if(state==='end'&&scrollY<3)scrollTo({top:film.offsetHeight-innerHeight+66,behavior:calm?'instant':'smooth'})},1300)}return}
 stay=(STAY[aim]+(dir<0?1.6:0))*1000;if(dir<0)dir=1;aim++;if(calm)state='wait'}
function play(dt){if(state!=='end')stage.classList.remove('end');if(held||scrollY>innerHeight*.5)return;
 if(state==='idle'){/* a little light is already behind the lid: it comes and goes, like breathing */
  p=0;if(!still.shut||!still['g-seam']||!reel.gl.full())return;since+=dt;breath=calm?.6:.5-.5*Math.cos(since*Math.PI*2/3600);if(since>13000&&!calm&&document.visibilityState==='visible')ahead();return}
 if(state!=='play')return;
 if(stay>0){stay-=dt;if(stay>0)return}
 const from=aim>0?STOP[aim-1]:0;if(dir>0&&vel===0&&late<6500&&!here(p,STOP[aim])){late+=dt;return}
 let w=.4;for(const[a,b]of PACE)if(p>=a)w=b*1.32;const to=aim<0?0:STOP[aim],far=Math.abs(to-p);w=Math.min(w*fast,far*2.6+.035);vel+=(w-vel)*(1-Math.exp(-dt/(w<vel?110:q<T.hall[0]?620:300)));const d=vel*dt/1000;if(d>=far)arrive();else p+=dir*d}
function step(ms){id=0;snd.tick(q);const real=then?ms-then:16,dt=Math.min(50,real);then=ms;play(dt);
 const d=p-q,tau=held?55:40;q+=d*(1-Math.exp(-dt/tau));if(Math.abs(p-q)<.0012)q=p;const moving=q!==p||vel>0;rest=clamp(rest+(moving?-dt/90:dt/160));
 if(moving&&real<400){load+=(real-load)*.06;ran++}
 const lit=state==='idle'||q<T.open[0]+.1||q>T.candle[0]+.4&&q<T.go3[1];if(moving||rest<1||lit||fresh){draw(q);words(q);fresh=false}
 if(!moving&&rest>=1&&ran>40){if(load>27&&cut>.62){cut*=.84;size()}ran=0;load=16}
 if(scrollY<innerHeight&&document.visibilityState==='visible'&&(moving||rest<1||lit||state==='play'||state==='idle'))id=requestAnimationFrame(step);else then=0}
let fresh=true;ask=()=>{fresh=true;if(!id)id=requestAnimationFrame(step)};
addEventListener('scroll',()=>{if(!id)ask()},{passive:true});addEventListener('resize',size);document.addEventListener('visibilitychange',ask);
/* the finger: it moves the film a little while it is down; holding it still holds the film */
{let y0=0,t0=0,p0=0,top=0,far=0;const isLink=e=>e.target.closest?.('a,button'),down=(y,e)=>{if(isLink(e))return false;y0=y;t0=performance.now();p0=p;top=scrollY;far=0;return true},
 move=y=>{const d=(y0-y)/innerHeight;far=Math.max(far,Math.abs(d));if(held&&far>.02){const lo=aim>1?STOP[aim-2]:0;p=Math.max(lo,Math.min(STOP[Math.min(STOP.length-1,Math.max(aim,0))]-.01,p0+d*.55));p=Math.max(0,p);ask()}return d},
 up=y=>{const d=(y0-y)/innerHeight,quick=performance.now()-t0<320;held=null;vel=0;if(far<.02){if(quick||state==='idle')ahead(stay>0);else ask()}else if(d>.035)ahead(true);else if(d<-.035)behind();else ask()};
 stage.addEventListener('touchstart',e=>{if(e.touches.length>1||scrollY>3&&state!=='end')return;if(!down(e.touches[0].clientY,e))return;if(state!=='end')held={}},{passive:true});
 stage.addEventListener('touchmove',e=>{if(!held)return;if(e.cancelable)e.preventDefault();move(e.touches[0].clientY)},{passive:false});
 const off=e=>{const y=e.changedTouches[0].clientY;if(held)up(y);else if(state==='end'&&top<3&&y-y0>innerHeight*.07)behind()};stage.addEventListener('touchend',off);stage.addEventListener('touchcancel',e=>{if(held){held=null;ask()}});
 stage.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button||scrollY>3||state==='end')return;if(down(e.clientY,e)){held={};stage.setPointerCapture?.(e.pointerId)}});
 stage.addEventListener('pointermove',e=>{if(held&&e.pointerType!=='touch')move(e.clientY)});stage.addEventListener('pointerup',e=>{if(held&&e.pointerType!=='touch')up(e.clientY)});
 let quiet=0;stage.addEventListener('wheel',e=>{if(scrollY>3||e.ctrlKey||state==='end'&&e.deltaY>0)return;e.preventDefault();const n=performance.now(),fresh_=n-quiet>260;quiet=n;if(!fresh_||Math.abs(e.deltaY)<3)return;e.deltaY>0?ahead(state!=='idle'):behind()},{passive:false});
 addEventListener('keydown',e=>{if(scrollY>3||e.target.closest?.('a,button')&&e.key!=='ArrowDown'&&e.key!=='ArrowUp'||e.metaKey||e.ctrlKey||e.altKey)return;if([' ','ArrowDown','ArrowRight','PageDown','Enter'].includes(e.key)){if(state==='end')return;e.preventDefault();ahead(state!=='idle')}else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();behind()}})}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const h=a.getAttribute('href');if(h==='#top'){p=q=0;state='idle';since=0;peeked=false;aim=0;dir=1;stay=0;vel=0;scrollTo({top:0,behavior:'instant'});ask();return}document.querySelector(h).scrollIntoView({behavior:calm?'instant':'smooth'})}));
if(scrollY>innerHeight*.4){p=q=T.end;state='end';peeked=true}
/* ---- sound. nothing is heard before the first touch; the music box plays while the lid is open */
const snd=(()=>{const A=window.AudioContext||window.webkitAudioContext,btn=stage.querySelector('.snd'),CUT=/*O*/{"light":[0.0,4.8],"open":[4.92,3.1],"ring":[8.14,5.2],"pass":[13.46,1.1],"gown":[14.68,4.4],"candle":[19.2,2.4],"close":[21.72,3.1],"end":[24.94,8.2]},AT=[[T.untie[0]+.03,'light'],[T.open[0]+.02,'open'],[T.duo[0]+.42,'ring'],[T.side[0]-.22,'pass'],[T.gown[0]-.22,'pass'],[Z.gw[0]-.04,'gown'],[T.feast[0]-.22,'pass'],[T.candle[0]+.10,'candle'],[T.close[1]-.16,'close'],[T.tie[0]+.02,'light'],[T.bye[0]-.10,'end']];
 let x=null,out,bed,fx,M=null,S=null,src=null,on=true,was=0,asked=false;if(!A){btn.remove();return{tick(){},wake(){},load(){}}}
 const un=t=>{const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer},dec=t=>new Promise((k,n)=>{const p=x.decodeAudioData(un(t),k,n);p&&p.then&&p.then(k,n)});
 const ready_=()=>{const P=window.SanSnd;if(!x||!P||M||M===0)return;M=0;dec(P.s).then(b=>S=b,()=>{});dec(P.m).then(b=>{M=b;ask()},()=>{});window.SanSnd=null};
 const load=()=>{if(asked)return;asked=true;const e=document.createElement('script');e.onload=ready_;e.onerror=()=>{asked=false};e.src=B+'f/snd.js';document.head.append(e)};
 const wake=()=>{if(!on)return;if(!x){try{x=new A()}catch(e){return}out=x.createGain();out.connect(x.destination);bed=x.createGain();bed.gain.value=0;bed.connect(out);fx=x.createGain();fx.connect(out);load();ready_()}if(x.state!=='running'&&document.visibilityState==='visible')x.resume?.()};
 const hit=k=>{if(!S||!on||x.state!=='running')return;const n=x.createBufferSource();n.buffer=S;n.connect(fx);n.start(0,CUT[k][0],CUT[k][1])};
 const tick=q=>{if(!x)return;const d=q-was;if(d>0&&d<.35&&state==='play')for(const[a,k]of AT)if(was<a&&q>=a)hit(k);was=q;
  const want=on&&M&&q>T.open[0]+.30&&q<T.close[1]-.22&&state!=='idle'?(scrollY>innerHeight*.5?.35:q>T.candle[0]&&q<T.go3[1]?.8:1):0;
  if(want&&!src){src=x.createBufferSource();src.buffer=M;src.loop=true;src.connect(bed);src.start(0,0)}
  if(want!==tick.w){tick.w=want;bed.gain.cancelScheduledValues(x.currentTime);bed.gain.setTargetAtTime(want*.62,x.currentTime,want?.5:.35)}
  if(!want&&src){const o=src;src=null;setTimeout(()=>{try{o.stop()}catch(e){}},1600)}};
 for(const e of['touchend','pointerup','keydown','click'])addEventListener(e,wake,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(!x)return;document.visibilityState==='visible'?on&&x.resume?.():x.suspend?.()});
 btn.addEventListener('click',e=>{e.stopPropagation();on=!on;btn.setAttribute('aria-pressed',on);btn.setAttribute('aria-label',on?'소리 끄기':'소리 켜기');if(on)wake();else x?.suspend?.();ask()});
 window.SanSound=()=>({on,ctx:x&&x.state,music:!!src,level:bed&&bed.gain.value,sfx:!!S,want:tick.w});return{tick,load}})();
window.SanGo=x=>{state='hold';p=q=x;vel=0;ask()};window.SanState=()=>({state,p,q,stay,aim});
/* the invitation can be addressed: add ?to=이름 (or #to=이름) to the link */
{let n='';try{n=new URLSearchParams(location.search).get('to')||new URLSearchParams(location.hash.slice(1)).get('to')||''}catch(e){}n=n.replace(/[\u0000-\u001f<>]/g,'').trim().replace(/\s*님$/,'').slice(0,14);if(n){guest=n;document.querySelectorAll('[data-you]').forEach(e=>e.textContent=n+' 님');try{const f=new FontFace('Guest',`url(${B}font/guest.woff2)`);f.load().then(x=>{document.fonts.add(x);ask()},()=>{})}catch(e){}}
const now=new Date(Date.now()+324e5),d=Math.round((Date.UTC(2027,1,20)-Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()))/864e5),e=document.querySelector('.dday');e.textContent=d>0?`오늘부터 ${d}일 뒤`:d===0?'바로 오늘입니다':'';document.fonts?.load?.('20px Myeong','소중한당신께님').then(ask,()=>{})}
ready=true;size();img('shut','img/shut.webp');for(const k of['g-seam','g-logo','g-text'])img(k,'img/'+k+'.webp');
const more=()=>{begun=true;list();while(line<LINES_){line++;pull()}img('night','img/night.webp');STILLK.forEach(k=>img(k,'img/'+k+'-'+mode+'.webp',mode));for(const k of['leaf','veil','column','empty','gown'])img(k,'img/'+k+'.webp');img('g-end','img/g-end.webp');img('open','img/open.webp');img('above','img/above.webp');for(const k of /*S*/["ring","link","dress","table","model"])img(k,'img/'+k+'.webp')};
setTimeout(()=>snd.load(),3500);document.readyState==='complete'?more():addEventListener('load',more,{once:true});ask();
window.SanT=T})();
