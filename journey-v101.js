/* 웨딩산 v101 · 하나로 이어진 종이 여행
   봉투 → 표지 → 외관 → 정문 → 문 안으로 → 하이안홀 → 연회장. 한 화면, 한 카메라, 끊기는 곳이 없습니다.
   스크롤을 되돌리면 모든 장면이 그대로 되감깁니다. */
(()=>{
'use strict';
const track=document.querySelector('.journey');if(!track)return;
const stage=track.querySelector('.stage95'),c=stage.querySelector('canvas'),front=stage.querySelector('.front95');
let g=c.getContext('2d',{alpha:false});
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),{frames,petals,sparkle,ease,air,view}=window.San;
const clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,t)=>a+(b-a)*t,E=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
const path=(P,s)=>{let i=1;while(i<P.length-1&&s>P[i][0])i++;const [a,x]=P[i-1],[b,y]=P[i];return x+(y-x)*clamp((s-a)/(b-a))};
const W=941,H=1672,LONG=2160,EYE=1085,END=10.6,OPEN=1.9;
/* the whole journey, in screens of scrolling */
/* before the cover: the envelope. sheet 29 is the cover itself, so the card that slides out simply becomes it */
const ENV=[[-1.9,0],[-1.84,.4],[-.3,28.4],[-.22,29],[0,29]],
 CAM=k=>{const z=E(k,13.5,28.2),s=Math.exp(lerp(Math.log(lerp(.575,.545,E(k,5,13))),0,z));return [s,.34*E(k,5.5,14)*(1-E(k,14,24.5))]};
const OUT=[[0,0],[.34,10],[1.25,32],[1.42,32],[2.5,56],[2.92,66],[3.42,66],[3.86,76],[4.72,90],[5.02,95],[5.74,108]];
const HALL=[[5.2,.1021],[6.5,.30],[6.74,.36],[8.6,1]],IN=5.72,GO=[8.45,9.4],BANQ=[[8.75,.1226],[9.3,.52],[9.9,.72],[10.38,.96],[10.53,1]];
const DOOR=[[470.0,1229.8,90.0],[470.0,1229.8,90.0],[470.0,1229.8,90.0],[469.4,1229.7,90.0],[467.8,1229.3,90.0],[465.2,1228.8,90.0],[461.9,1228.1,90.0],[457.8,1227.3,90.0],[453.3,1226.3,90.0],[448.3,1225.3,90.0],[443.1,1224.2,90.0],[437.7,1223.1,90.0],[432.4,1222.0,90.0],[427.2,1220.9,90.0],[422.2,1219.8,90.0],[417.6,1218.9,90.0],[413.7,1218.1,90.0],[410.4,1217.4,90.0],[407.9,1216.9,90.0],[406.4,1216.5,90.0],[405.9,1216.5,90.0],[406.4,1216.6,90.0],[407.1,1216.7,90.0],[407.8,1216.8,90.0],[408.7,1217.0,90.0],[409.8,1217.3,90.0],[411.0,1217.5,90.0],[412.2,1217.8,90.0],[413.6,1218.1,90.0],[415.1,1218.4,90.0],[416.7,1218.7,90.0],[418.4,1219.0,90.0],[420.2,1219.4,90.0],[422.0,1219.8,90.0],[423.9,1220.2,90.0],[425.8,1220.6,90.0],[427.8,1221.0,90.0],[429.8,1221.4,90.0],[431.8,1221.8,90.0],[433.9,1222.3,90.0],[436.0,1222.7,90.0],[438.1,1223.2,90.0],[440.1,1223.6,90.0],[442.2,1224.0,90.0],[444.3,1224.5,90.0],[446.3,1224.9,90.0],[448.3,1225.3,90.0],[450.3,1225.7,90.0],[452.2,1226.1,90.0],[454.1,1226.5,90.0],[455.9,1226.9,90.0],[457.6,1227.2,90.0],[459.2,1227.6,90.0],[460.8,1227.9,90.0],[462.3,1228.2,90.0],[463.6,1228.5,90.0],[464.9,1228.7,90.0],[466.0,1229.0,90.0],[467.0,1229.2,90.0],[467.9,1229.4,90.0],[468.6,1229.5,90.0],[469.2,1229.6,90.0],[469.6,1229.7,90.0],[469.9,1229.8,90.0],[470.0,1229.8,90.0],[470.0,1229.8,90.0],[470.0,1229.8,90.0],[470.0,1229.8,90.0],[470.0,1229.8,90.0],[470.0,1229.7,90.06],[470.0,1229.5,90.23],[470.0,1229.2,90.49],[470.0,1228.8,90.83],[470.0,1228.2,91.27],[470.0,1227.6,91.78],[470.0,1226.8,92.39],[470.0,1225.9,93.07],[470.0,1225.0,93.84],[470.0,1223.9,94.69],[470.0,1222.8,95.61],[469.9,1221.5,96.6],[469.9,1220.2,97.68],[469.8,1218.7,98.82],[469.8,1217.2,100.04],[469.7,1215.6,101.32],[469.6,1213.9,102.68],[469.5,1212.1,104.11],[469.3,1210.2,105.6],[469.2,1208.3,107.15],[469.0,1206.3,108.76],[468.8,1204.2,110.42],[468.7,1202.0,112.15],[468.5,1199.8,113.9],[468.3,1197.5,115.71],[468.0,1195.2,117.55],[467.8,1192.9,119.41],[467.6,1190.5,121.3],[467.4,1188.2,123.19],[467.1,1185.8,125.08],[466.9,1183.5,126.94],[466.6,1181.1,128.79],[466.4,1178.9,130.59],[466.2,1176.7,132.33],[466.0,1174.6,133.99],[465.7,1172.6,135.55],[465.5,1170.8,137.01],[465.4,1169.2,138.33],[465.2,1167.7,139.5],[465.1,1166.5,140.5],[465.0,1165.4,141.3],[464.9,1164.7,141.89],[464.8,1164.2,142.26],[464.8,1164.1,142.39],[464.8,1162.6,143.1],[464.8,1158.2,145.0],[464.9,1151.0,148.1],[464.9,1141.0,152.4],[465.0,1128.2,158.1],[465.1,1112.2,165.0],[465.2,1093.0,173.4],[465.4,1070.2,183.3],[465.6,1043.5,195.0],[465.8,1012.4,208.6],[466.0,976.7,224.2],[466.2,936.2,241.9],[466.5,890.8,261.7],[466.8,841.0,283.4],[467.1,788.0,306.6],[467.5,734.0,330.1],[467.8,682.6,352.6],[468.1,638.7,371.7],[468.3,608.4,384.9],[468.3,597.3,389.8],[468.3,597.3,389.8],[468.3,599.5,388.8],[468.2,622.1,378.9],[468.0,663.8,360.8],[467.8,716.4,337.8],[467.6,773.0,313.1],[467.5,828.5,288.8],[467.5,880.1,266.3],[467.6,926.1,246.1],[467.8,966.4,228.6],[468.1,1000.9,213.4],[468.4,1030.1,200.6],[468.7,1054.7,189.9],[469.1,1075.0,180.9],[469.4,1091.5,173.7],[469.8,1104.7,167.9],[470.1,1114.7,163.4],[470.3,1121.9,160.3],[470.4,1126.3,158.4],[470.5,1127.8,157.68],[470.5,1127.8,157.7],[470.5,1127.8,157.74],[470.5,1127.7,157.8],[470.5,1127.7,157.9],[470.5,1127.7,158.0],[470.5,1127.6,158.14],[470.5,1127.5,158.3],[470.5,1127.4,158.48],[470.5,1127.3,158.68],[470.5,1127.2,158.9],[470.5,1127.1,159.14],[470.5,1127.0,159.4],[470.5,1126.9,159.66],[470.5,1126.8,159.96],[470.5,1126.6,160.26],[470.5,1126.5,160.58],[470.5,1126.3,160.92],[470.5,1126.2,161.26],[470.5,1126.0,161.62],[470.5,1125.8,161.98],[470.5,1125.7,162.36],[470.5,1125.5,162.74],[470.5,1125.3,163.14],[470.5,1125.1,163.54],[470.5,1124.9,163.94],[470.5,1124.7,164.36],[470.5,1124.5,164.78],[470.5,1124.3,165.2],[470.5,1123.8,166.38],[470.5,1123.3,167.56],[470.5,1122.7,168.7],[470.5,1122.2,169.78],[470.5,1121.8,170.78],[470.5,1121.4,171.66],[470.5,1121.0,172.4],[470.5,1120.8,172.98],[470.5,1120.6,173.32],[470.5,1120.5,173.46],[470.5,1118.8,188.24],[470.5,1117.6,204.3],[470.5,1116.9,221.72],[470.5,1116.8,240.64],[470.5,1117.2,261.16],[470.5,1118.3,283.42],[470.5,1120.0,307.6],[470.5,1122.3,333.84],[470.5,1125.1,362.3],[470.5,1128.4,393.2],[470.5,1131.9,426.74],[470.5,1135.5,463.14],[470.5,1139.0,502.62],[470.5,1141.8,545.5],[470.5,1143.7,592.02],[470.5,1144.0,642.5],[470.5,1144.0,697.3],[470.5,1144.0,756.76],[470.5,1144.0,821.3],[470.5,1144.0,891.36],[470.5,1144.0,967.36],[470.5,1144.0,1049.86],[470.5,1144.0,1139.4],[470.5,1144.0,1236.58],[470.5,1144.0,1342.04],[470.5,1144.0,1456.48]];   // where the doorway lands on every sheet: [x, y, width]
const DUO=[[465.1,1387.2,1270.5],[465.1,1386.7,1277.0],[465.2,1385.2,1295.8],[465.2,1382.7,1326.7],[465.3,1379.2,1369.8],[465.4,1374.7,1425.8],[465.5,1369.0,1495.7],[465.7,1362.1,1581.0],[465.9,1353.7,1683.6],[466.1,1343.8,1805.8],[466.4,1332.1,1950.3],[466.7,1318.4,2119.9],[467.0,1302.3,2317.3],[467.5,1283.9,2544.6],[467.9,1263.1,2801.8],[468.5,1240.1,3085.2],[469.0,1215.8,3384.6],[469.6,1191.8,3680.2],[470.0,1170.7,3940.9],[470.4,1155.7,4126.0],[470.5,1150.1,4194.9],[470.5,1150.1,4194.9],[470.5,1151.2,4181.4],[470.2,1162.5,4041.9],[469.8,1182.8,3791.1],[469.4,1207.7,3484.4],[469.1,1233.4,3166.9],[468.8,1257.7,2866.9],[468.7,1279.4,2598.5],[468.7,1298.1,2365.9],[468.8,1314.0,2168.3],[469.0,1327.4,2002.7],[469.3,1338.4,1865.0],[469.7,1347.5,1751.5],[470.0,1354.9,1658.7],[470.4,1360.8,1583.9],[470.7,1365.5,1524.8],[471.0,1369.0,1479.9],[471.3,1371.5,1448.0],[471.4,1373.1,1428.6],[471.5,1373.6,1422.0],[471.5,1373.6,1422.2]],TALL_=1.6223;   // where the two stand while the camera rushes in and falls back (sheets 56-76)
const INNER=[[374.4,967.0,566.6,1278.7,471.4,1249.9,133.2,1249.7],[367.1,953.8,573.9,1289.2,471.5,1258.5,143.5,1258.0],[359.3,940.2,581.7,1301.0,471.5,1268.2,154.6,1267.5],[351.0,926.3,590.0,1314.1,471.6,1279.1,166.5,1278.1],[342.1,912.1,598.9,1328.6,471.7,1291.4,179.2,1289.9],[332.7,897.5,608.3,1344.5,471.8,1305.0,192.8,1303.0],[322.7,882.5,618.3,1361.9,471.9,1320.0,207.1,1317.3],[312.2,867.1,628.8,1380.7,472.0,1336.3,222.6,1333.0],[301.0,851.1,640.0,1401.0,472.1,1354.2,238.9,1349.9],[289.2,834.6,651.8,1422.7,472.2,1373.3,256.1,1368.0],[276.9,817.3,664.1,1445.6,472.3,1393.8,274.4,1387.2],[263.8,799.2,677.2,1469.7,472.5,1415.4,293.8,1407.4],[250.2,780.0,690.8,1494.9,472.6,1438.1,314.1,1428.4],[235.9,759.6,705.1,1520.7,472.7,1461.5,335.6,1449.9],[221.0,737.7,720.0,1547.1,472.9,1485.4,358.1,1471.8],[205.5,713.9,735.5,1573.6,473.0,1509.6,381.8,1493.7],[189.4,688.0,751.6,1600.0,473.2,1533.5,406.5,1515.2],[172.7,661.0,768.3,1627.0,473.4,1558.3,432.3,1537.2],[155.5,633.1,785.5,1654.9,473.6,1584.0,459.2,1559.9],[137.8,604.3,803.2,1683.7,473.7,1610.7,487.1,1583.3],[119.6,574.8,821.4,1713.2,473.9,1638.4,515.9,1607.3],[101.0,544.7,840.0,1743.3,474.1,1666.9,545.8,1631.8],[82.1,513.9,858.9,1774.1,474.3,1696.3,576.4,1656.9],[62.8,482.6,878.2,1805.4,474.6,1726.4,608.0,1682.4],[43.2,450.8,897.8,1837.2,474.8,1757.3,640.2,1708.2],[23.4,418.8,917.6,1869.2,475.0,1788.8,673.0,1734.3],[3.5,386.5,937.5,1901.5,475.2,1820.8,706.5,1760.6]];   // sheets 95-108: the picture behind the door, the two inside it, the floor line
const data=stage.dataset,redraw=q=>ask(!!q);
const env=frames({base:(window.SAN_BASE||'')+'s100/',prefix:'o',count:59,packs:/*O*/['o0.js','o1.js','o2.js','o3.js','o4.js'],changed:redraw}),out=frames({base:(window.SAN_BASE||'')+'s100/',prefix:'e',count:109,packs:/*E*/['e0.js','e1.js','e2.js','e3.js','e4.js','e5.js','e6.js','e7.js','e8.js','e9.js','e10.js','e11.js','e12.js','e13.js','e14.js','e15.js','e16.js','e17.js','e18.js','e19.js','e20.js','e21.js'],changed:redraw}),hall=frames({base:(window.SAN_BASE||'')+'s100/',prefix:'a',count:73,from:16,packs:/*A*/['a0.js','a1.js','a2.js','a3.js','a4.js','a5.js','a6.js','a7.js','a8.js','a9.js','a10.js'],firm:47,changed:redraw}),banq=frames({base:(window.SAN_BASE||'')+'s100/',prefix:'b',count:60,from:8,packs:/*B*/['b0.js','b1.js','b2.js','b3.js','b4.js','b5.js','b6.js','b7.js','b8.js','b9.js'],firm:47,changed:redraw});
let vw=1,vh=1,seen=1,q=1,shown=-9,then=0,raf=0,travel=1,dirty=true,live=true;
const at_=(f,L=DOOR,o=0)=>{const x=Math.max(0,Math.min(L.length-1,f*2-o)),i=Math.floor(x),t=x-i,a=L[i],b=L[Math.min(L.length-1,i+1)];return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),a[2]*Math.pow(b[2]/a[2],t)]};

/* ── outside ── */
let strip=null;
function outside(S,moving){
 const f=path(OUT,S),fit=Math.min(vw/W,seen/H),full=Math.max(fit,vw/W,(vh-seen/2)/(LONG-EYE-2)),s=fit*Math.pow(full/fit,vw/W>fit*1.004?E(f,31.5,35.5):E(f,33,46)),x0=vw/2-W/2*s,y0=seen/2-EYE*s;
 const pre=S<0,ek=pre?path(ENV,S):29,k=pre?env.pick(ek*2,ek>5||moving)||out.pick(0,false):f<32?out.pick(f,moving):out.at(f);data.frame=pre?'env '+ek.toFixed(2):f.toFixed(2);
 const base=[x0,y0,s];if(!k)return [f,base,false];
 g.fillStyle='#efdac3';g.fillRect(0,0,vw,vh);
 const put=(im,a)=>{const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,w=W*s,h=LONG*s;g.globalAlpha=a;g.drawImage(im,x0,y0,w,h);
  // the mount simply runs on past the sheet on tall or wide screens
  const flip=(sx,sy,sw,sh,x,y,dw,dh,mx,my)=>{g.save();g.translate(mx?x+dw:x,my?y+dh:y);g.scale(mx?-1:1,my?-1:1);g.drawImage(im,sx,sy,sw,sh,0,0,dw,dh);g.restore()};
  if(y0>0){const n=ih*(y0+1)/h;flip(0,0,iw,n,x0,0,w,y0+1,0,1)}const e=y0+h;if(e<vh){const n=ih*(vh-e+1)/h;flip(0,ih-n,iw,n,x0,e-1,w,vh-e+1,0,1)}
  g.globalAlpha=1};
 if(pre)envelope(k,ek,put,x0,y0,s);
 else if(f<32){put(k[0],1);if(k[2])put(k[2],k[3])}
 else{const near=f>56&&f<76,L=near?DUO:DOOR,o=near?112:0,b=at_(f,L,o);let kk=k,a=at_(kk[1],L,o),z=b[2]/a[2];
  // falling back, the next sheet is the wider one: never let the edge of a sheet come into view
  if(z<.9999){const n=out.at(Math.min(108,Math.ceil(f*2-1e-6)/2));if(n&&n[1]>=f-1e-6){kk=n;a=at_(kk[1],L,o);z=b[2]/a[2]}}
  z=Math.max(1,z);g.save();g.translate(x0+b[0]*s,y0+b[1]*s);g.scale(z,z);g.translate(-x0-a[0]*s,-y0-a[1]*s);put(kk[0],1);g.restore()}
 if(x0>.5&&k[0]){   // wider screens: the same mount paper carries on to both sides, with no seam
  const th=vw*.16,soft=30*s;
  // the strip of paper is taken once, from a sheet that is still all mount; later sheets show sky and wall there
  if(!strip&&f<28){const p=k[0],pw=p.naturalWidth||p.width,ph=p.naturalHeight||p.height;strip=document.createElement('canvas');strip.width=pw;strip.height=Math.round(ph*.05);strip.getContext('2d').drawImage(p,0,ph*.006,pw,ph*.05,0,0,pw,strip.height)}
  const im=strip,iw=im?im.width:1;g.fillStyle='#f7e0c8';g.fillRect(0,0,x0+1,vh);g.fillRect(x0+W*s-1,0,x0+1,vh);
  for(const L of [0,1]){const X=L?x0+W*s-1:0,wd=x0+1;for(let y=0,n=0;im&&y<vh;y+=th,n++){g.save();g.translate(X,y+(n&1?th:0));g.scale(1,n&1?-1:1);g.drawImage(im,iw*.06+(L?iw*.4:0),0,iw*Math.min(.5,wd/(W*s)),im.height,0,0,wd,th+1);g.restore()}
   const a=L?x0+W*s-soft:x0+soft,b=L?x0+W*s:x0,l=g.createLinearGradient(a,0,b,0);l.addColorStop(0,'#f7e0c800');l.addColorStop(1,'#f7e0c8');g.fillStyle=l;g.fillRect(Math.min(a,b),0,soft,vh)}}
 return [f,base,true];
}
/* every sheet is laid exactly where the camera, and the envelope itself, are at this moment: nothing ever shows a double edge */
const DN=k=>{const u=clamp((k-13.2)/12.3);return 2.95*Math.pow(u,1.7)*(1-.18*u)/.82};
function envelope(K,k,put,x0,y0,s){
 const [sb,pb]=CAM(k),db=DN(k),X=x0+470.5*s,Y=y0+1144*s,near=s_=>1/(1-.04*s_/3.1),KF=3.06/3.1;
 const lay=(im,n,own,a=1,f=0)=>{const [sa,pa]=CAM(n),fb=f?near(sb):1,fa=f?near(sa):1,r=sb*fb/(sa*fa),d=own?db-DN(n):0;g.save();g.translate(X,Y+1000*sb*fb*(pb-pa+d)*s);g.scale(r,r);g.translate(-X,-Y);put(im,a);g.restore()};
 const at=(x,y,own,f)=>{const z=sb*(f?near(sb):1),e=f?KF:1;return [X+z*e*(x-470.5)*s,Y+1000*z*((y-900)/1000*e+pb+(own?db:0))*s]};
 const poly=(P,own,f)=>{P.forEach(([x,y],i)=>{const q_=at(x,y,own,f);i?g.lineTo(...q_):g.moveTo(...q_)});g.closePath()};
 const lo=K[0],ln=K[1]/2,hi=K[2]||lo,hn=K[2]?K[4]/2:ln,m=K[2]?K[3]:0;
 if(k<5){lay(lo,ln,false);if(K[2])lay(hi,hn,false,m);return}
 if(k<13.3||k>25.6||(!K[2]&&Math.abs(ln-k)<.02)){m<.5?lay(lo,ln,false):lay(hi,hn,false);return}
 const L=-69.5,T=-62,R=L+1080,B=T+1800,big=1e5,box=(y1,y2)=>{g.beginPath();g.rect(-big,y1,2*big,y2-y1);g.clip()},mid=at(0,T+1100,true)[1],home=at(0,841,false)[1];
 lay(hi,hn,false);g.save();box(mid,big);lay(lo,ln,false);g.restore();
 // back and opened flap, everywhere the card does not cover them
 for(const [im,n,a,b] of [[lo,ln,-big,home],[hi,hn,home,big]]){g.save();box(a,b);g.beginPath();poly([[L-4,T-2],[L+470,T-744],[L+484,T-758],[L+500,T-769],[L+520,T-777],[L+540,T-780],[L+560,T-777],[L+580,T-769],[L+596,T-758],[L+610,T-744],[R+4,T-2],[R+13,T+8],[R+13,B+14],[L-2,B+14]],true);g.clip();
  g.beginPath();g.rect(-big,-big,2*big,2*big);poly(EDGE,false);poly([[930,455],[930,655],[900,655],[900,455]],false);g.clip('evenodd');lay(im,n,true);g.restore()}
 // the pocket is in front of everything
 g.save();g.beginPath();poly([[L-2,T+4],[L+6,T+2],[L+509,T+608],[L+520,T+605],[L+530,T+600.5],[L+540,T+599],[L+550,T+600.5],[L+560,T+605],[L+571,T+608],[R-6,T+2],[R+2,T+4],[R+2,B+2],[L-2,B+2]],true,1);g.clip();lay(m<.5?lo:hi,m<.5?ln:hn,true,1,1);g.restore();
}
/* outline of the card, a hair wider than its edge */
const EDGE=(()=>{const q=(a,b,c,d,o)=>{for(let i=0;i<24;i++){const t=i/24,u=1-t;o.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]))}},o=[];q([24,386],[24,163],[220,21],[471,21],o);q([471,21],[721,21],[916,164],[916,386],o);q([916,1416],[916,1575],[827,1659],[471,1662],o);q([471,1662],[114,1659],[24,1575],[24,1416],o);return o.map(([x,y])=>[470.5+(x-470.5)*1.001,841+(y-841)*1.001])})();
outside.s=()=>{const fit=Math.min(vw/W,seen/H);return Math.max(fit,vw/W,(vh-seen/2)/(LONG-EYE-2))};
/* ── a room fills the screen, or the doorway while we are still walking in ── */
function room(reel,f,moving,v,wipe='#f1dfcd'){const k=reel.pick(f,moving);if(!k){return false}g.drawImage(k[0],-99,-200,1140,1900);if(k[2]){g.globalAlpha*=k[3];g.drawImage(k[2],-99,-200,1140,1900);g.globalAlpha=1}return true}
 const HZ=1010,F=1500,D=3.1,at=z=>F/z,MODEL=1.72,Z0=15.1,Z1=3.9;
 const PRO=[[-.03,1720],[.02,1640],[.10,1500],[.19,1365],[.30,1245],[.42,1188],[.60,1155],[.80,1128],[1.02,1104]];
 const depth=y=>{for(let i=0;i<PRO.length-1;i++){const [a,b]=PRO[i],[c,e]=PRO[i+1];if(y<=b&&y>=e)return a+(c-a)*(b-y)/(b-e)}return y<1104?1.02:-.03};
 const A1=.30,A2=.36;                                   // built · lights down · drift
 const cam=p=>clamp((p-A2)/(1-A2));
 const shift=(p,d)=>{const c=cam(p);return [240*c*d/(D+d),-30*c*d/(D+d)]};   // the same eye that rendered the room
 const axis={model:[.496,.485],walkA:[.483,.437],walkB:[.481,.508],passing:[.483,.46],turn:[.376,.2],honor:[.507,.53],finish:[.472,.477]};
 const PAD=/*PAD*/14,TALL=980,STARS=/*STARS*/[[525.6,579.5,0.64,0.875],[623.0,581.6,0.88,0.875],[537.2,589.1,0.64,0.875],[413.1,587.1,1.68,0.875],[490.1,569.5,0.64,0.875],[574.1,559.5,0.88,0.875],[657.0,581.0,0.88,0.875],[587.8,539.4,1.68,0.875],[303.3,535.2,0.64,0.875],[340.3,548.0,0.88,0.875],[637.3,552.4,0.88,0.875],[488.1,575.7,0.88,0.875],[327.9,593.1,0.88,0.875],[679.5,588.6,1.2,0.875],[256.2,559.9,0.88,0.875],[364.7,555.0,0.64,0.875],[513.5,577.5,0.64,0.875],[385.4,584.1,1.68,0.875],[558.5,546.2,1.68,0.875],[562.2,538.5,0.64,0.875],[671.8,556.5,1.68,0.875],[254.6,582.3,1.2,0.875],[407.9,509.7,1.85,0.76],[240.8,466.7,0.97,0.76],[277.5,470.9,1.85,0.76],[391.6,478.0,1.32,0.76],[610.1,461.9,1.32,0.76],[652.8,457.3,0.7,0.76],[322.8,488.3,1.32,0.76],[682.3,477.0,0.7,0.76],[375.5,475.5,0.97,0.76],[621.9,495.7,1.32,0.76],[722.2,465.4,0.7,0.76],[258.2,494.0,1.85,0.76],[233.3,503.2,1.32,0.76],[635.8,484.6,1.85,0.76],[290.9,518.7,0.7,0.76],[623.4,476.7,0.97,0.76],[283.3,502.6,0.97,0.76],[536.6,506.3,0.7,0.76],[302.7,479.2,0.7,0.76],[645.2,474.1,1.85,0.76],[684.3,495.3,0.97,0.76],[711.7,484.4,1.85,0.76],[566.2,475.6,1.32,0.76],[364.6,481.2,0.97,0.76],[274.2,508.5,0.97,0.76],[534.8,487.4,1.32,0.76],[286.4,405.7,1.44,0.645],[219.0,426.1,1.44,0.645],[582.5,417.3,1.44,0.645],[391.9,420.0,1.44,0.645],[663.5,390.4,1.44,0.645],[733.5,395.4,1.06,0.645],[516.9,373.3,1.44,0.645],[370.3,391.0,1.44,0.645],[652.8,416.1,1.44,0.645],[382.9,415.9,2.02,0.645],[384.2,429.3,2.02,0.645],[744.5,436.9,1.06,0.645],[487.4,383.7,1.44,0.645],[722.2,404.7,0.77,0.645],[596.9,421.7,1.06,0.645],[537.7,435.6,2.02,0.645],[356.9,409.8,1.44,0.645],[597.4,374.4,1.06,0.645],[520.3,414.6,1.06,0.645],[308.8,418.7,0.77,0.645],[750.5,438.5,1.06,0.645],[213.9,381.5,1.44,0.645],[739.9,405.0,0.77,0.645],[421.9,396.2,0.77,0.645],[522.4,388.6,1.44,0.645],[183.1,399.8,1.44,0.645],[675.3,430.9,1.44,0.645],[737.8,409.6,1.44,0.645],[237.3,409.3,1.44,0.645],[730.1,392.3,1.44,0.645],[677.2,317.6,1.56,0.53],[449.4,299.6,2.18,0.53],[511.9,354.6,1.14,0.53],[541.0,312.9,0.83,0.53],[393.8,311.2,1.14,0.53],[357.2,349.1,2.18,0.53],[424.6,355.9,2.18,0.53],[335.2,355.6,2.18,0.53],[395.2,347.6,1.14,0.53],[532.7,306.7,1.56,0.53],[468.1,317.4,1.56,0.53],[759.4,309.9,1.56,0.53],[239.0,290.4,2.18,0.53],[305.4,291.6,1.14,0.53],[682.6,289.7,1.56,0.53],[304.0,321.4,0.83,0.53],[305.5,307.2,1.14,0.53],[614.2,308.4,2.18,0.53],[540.6,321.4,0.83,0.53],[156.5,297.5,1.56,0.53],[492.2,311.9,1.56,0.53],[620.6,290.6,1.56,0.53],[380.3,340.0,1.14,0.53],[169.7,306.2,2.18,0.53],[591.0,296.2,1.14,0.53],[155.5,342.3,2.18,0.53],[532.1,336.2,2.18,0.53],[703.3,346.6,2.18,0.53],[400.3,347.4,1.14,0.53],[729.3,320.8,0.83,0.53],[343.1,289.0,2.18,0.53],[523.8,333.4,2.18,0.53],[737.0,298.6,2.18,0.53],[597.2,349.9,1.56,0.53],[498.0,233.7,0.9,0.415],[157.5,220.1,0.9,0.415],[682.1,250.3,0.9,0.415],[349.4,234.0,0.9,0.415],[831.9,252.9,0.9,0.415],[197.3,212.5,0.9,0.415],[624.6,213.4,1.68,0.415],[619.7,234.6,1.23,0.415],[550.7,232.9,1.23,0.415],[156.6,218.9,0.9,0.415],[586.7,256.0,1.68,0.415],[149.6,244.2,2.35,0.415],[745.0,213.4,2.35,0.415],[174.2,251.8,2.35,0.415],[462.9,269.5,1.68,0.415],[771.3,213.6,1.68,0.415],[217.5,248.1,1.68,0.415],[768.2,242.7,1.23,0.415],[298.8,242.5,1.68,0.415],[711.7,223.8,1.23,0.415],[693.9,264.3,2.35,0.415],[642.2,216.5,0.9,0.415],[582.9,210.0,0.9,0.415],[174.0,212.7,2.35,0.415],[280.9,265.2,2.35,0.415],[806.5,211.5,0.9,0.415],[501.0,230.8,1.23,0.415],[793.0,234.0,1.23,0.415],[651.5,209.8,2.35,0.415],[703.0,213.8,2.35,0.415],[364.8,220.4,1.68,0.415],[782.8,253.2,2.35,0.415],[382.1,254.4,1.68,0.415],[577.8,260.2,2.35,0.415],[805.0,229.3,0.9,0.415],[537.7,244.0,1.23,0.415],[394.7,210.8,0.9,0.415],[243.0,217.7,2.35,0.415],[783.5,126.2,1.8,0.3],[68.9,124.9,2.52,0.3],[328.4,123.9,1.32,0.3],[192.9,87.2,1.8,0.3],[767.2,173.1,2.52,0.3],[190.8,98.7,1.8,0.3],[726.5,158.8,1.32,0.3],[95.2,176.5,1.8,0.3],[811.8,112.6,0.96,0.3],[621.4,149.5,2.52,0.3],[750.9,86.9,1.8,0.3],[302.5,149.6,1.32,0.3],[95.5,154.5,1.32,0.3],[596.3,142.7,1.8,0.3],[615.6,90.3,1.8,0.3],[296.1,156.6,2.52,0.3],[199.8,97.1,1.32,0.3],[824.6,146.2,2.52,0.3],[652.5,100.8,2.52,0.3],[117.4,162.3,2.52,0.3],[205.0,72.0,1.8,0.3],[823.9,154.7,1.32,0.3],[791.1,127.4,2.52,0.3],[111.7,97.5,0.96,0.3],[468.4,162.6,0.96,0.3],[273.9,117.3,1.8,0.3],[583.5,173.9,1.32,0.3],[212.7,129.5,2.52,0.3],[219.7,96.3,1.8,0.3],[704.3,78.5,1.32,0.3],[549.5,171.7,1.32,0.3],[571.0,121.4,1.8,0.3],[459.7,137.1,2.52,0.3],[488.4,84.1,0.96,0.3],[802.6,105.2,2.52,0.3],[785.3,189.0,0.96,0.3],[180.0,126.5,1.8,0.3],[727.3,105.9,1.32,0.3],[500.1,125.1,0.96,0.3],[710.7,185.1,1.32,0.3],[290.3,127.6,1.32,0.3],[107.1,92.2,1.8,0.3],[859.3,-0.2,1.02,0.185],[389.8,-266.0,1.02,0.185],[872.9,-107.8,1.41,0.185],[546.4,-206.4,1.02,0.185],[702.2,-86.0,1.92,0.185],[70.7,-37.6,1.41,0.185],[288.9,-269.5,1.41,0.185],[229.3,-97.7,1.92,0.185],[-2.9,-159.8,1.02,0.185],[-9.6,-388.5,1.41,0.185],[802.2,-209.3,1.92,0.185],[926.9,-127.4,1.41,0.185],[498.4,-353.7,1.41,0.185],[298.2,-406.2,1.41,0.185],[701.0,-367.7,1.41,0.185],[603.2,-345.0,2.69,0.185],[770.0,-357.0,1.92,0.185],[415.5,-305.8,2.69,0.185],[136.8,-389.5,1.41,0.185],[503.6,38.9,1.02,0.185],[67.7,-33.4,2.69,0.185],[659.0,-315.5,1.02,0.185],[-4.1,-143.7,2.69,0.185],[678.8,-247.3,2.69,0.185],[181.6,-283.2,1.41,0.185],[270.6,-172.1,1.41,0.185],[335.0,-35.9,1.02,0.185],[590.5,-225.6,1.41,0.185],[107.6,-301.2,2.69,0.185],[0.8,-333.2,1.02,0.185],[728.2,-281.1,1.41,0.185],[771.7,-60.9,2.69,0.185],[656.3,-10.6,1.02,0.185],[775.7,-237.0,1.02,0.185],[67.7,-130.5,1.41,0.185],[788.8,-401.7,1.02,0.185],[582.5,-173.2,2.69,0.185],[516.9,-90.9,2.69,0.185],[960.6,-32.8,1.02,0.185],[507.8,-40.6,1.92,0.185],[936.1,-402.6,1.41,0.185],[251.2,-375.8,1.02,0.185],[748.6,-128.0,2.69,0.185],[274.2,20.1,1.92,0.185],[906.6,-303.0,1.02,0.185],[727.9,-100.5,1.92,0.185]];
 const shades={},casts={};let glow;
 function ink(T,k,fill,scale,store){if(store[k])return store[k];const i=T.im[k];if(!T.ok(k))return null;const c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*scale);c.height=Math.round(i.naturalHeight*scale);const q=c.getContext('2d');q.drawImage(i,0,0,c.width,c.height);q.globalCompositeOperation='source-atop';q.fillStyle=fill;q.fillRect(0,0,c.width,c.height);return store[k]=c}
 const place=(T,k,s,ax)=>{const i=T.im[k],u=MODEL*s/TALL;return {w:i.naturalWidth*u,h:i.naturalHeight*u,x:-((i.naturalWidth-2*PAD)*ax[0]+PAD)*u,y:-(TALL+PAD)*u}};
 function doll(T,k,s,x,foot,roll,a,dark,turn=1){
  if(!T.ok(k)||a<=0)return;const g=T.g,r=place(T,k,s,axis[k]);
  g.save();g.translate(x,foot);g.rotate(roll);g.scale(turn,1);g.globalAlpha=a;g.drawImage(T.im[k],r.x,r.y,r.w,r.h);
  if(dark>0){const d=ink(T,k,'#241a1cb8',.5,shades);if(d){g.globalAlpha=a*dark;g.drawImage(d,r.x,r.y,r.w,r.h)}}g.restore();
 }
 function cast(T,k,s,x,foot,a,turn=1){ // the card's own shadow falls back and to the right, like every other sheet in the box
  if(!T.ok(k)||a<=0)return;const g=T.g,r=place(T,k,s,axis[k]);let c=casts[k];
  if(!c){const b=ink(T,k,'#1c1210',.06,{}),o=document.createElement('canvas');o.width=b.width+8;o.height=b.height+8;const q=o.getContext('2d');q.imageSmoothingQuality='high';for(const [u,v] of [[3,4],[5,4],[4,3],[4,5],[4,4]]){q.globalAlpha=.3;q.drawImage(b,u,v)}c=casts[k]={o,px:4/b.width,py:4/b.height}}
  g.save();g.beginPath();g.rect(-99,-200,1140,foot+.01*s+200);g.clip();g.globalAlpha=a*.42;g.translate(x+.055*s,foot+.012*s);g.scale(turn,1);g.drawImage(c.o,r.x-r.w*c.px,r.y-r.h*c.py,r.w*(1+2*c.px),r.h*(1+2*c.py));g.restore();
  const h=MODEL*s,w=r.w;for(const [X,Y,rx,ry,al] of [[x+w*(.52-axis[k][0]),foot-h*.016,w*.56,h*.036,.44],[x+w*(.5-axis[k][0]),foot-h*.022,w*.46,h*.020,.55],[x+w*(axis[k][1]-axis[k][0]),foot-h*.004,h*.060,h*.0075,.8]]){
   g.save();g.translate(X,Y);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(30,20,15,'+al*a+')');q.addColorStop(.5,'rgba(30,20,15,'+al*a*.5+')');q.addColorStop(1,'rgba(30,20,15,0)');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}
 }
 const W0=.385,STOP=.70,POSES=[['model',.70],['turn',.775],['honor',.855],['finish',.93]];
 function model(T,p){
  const on=E(p,.335,.38);if(on<=0||!T.ok('model'))return;
  const u=clamp((p-W0)/(STOP-W0)),STEPS=15,put=(z,x)=>{const s=at(z),fy=HZ+1.15*s,[dx,dy]=shift(p,depth(fy));return {s,x:x+dx,foot:fy-22+dy}};
  if(u<1){
   const settle=1-E(u,.93,1),t=clamp(u-.7/(STEPS*2*Math.PI)*Math.sin(u*STEPS*2*Math.PI)*E(u,0,.05)*settle),z=lerp(Z0,Z1,t),beat=u*STEPS,n=Math.floor(beat),f=beat-n;
   const q=put(z,470.5+Math.sin(beat*Math.PI)*.022*at(z)*settle),roll=.006*Math.sin(beat*Math.PI-.4)*settle,dark=.6*(1-on)+.08*(1-t);
   let a=n%2?'walkB':'walkA',b=null,m=0;const next=n%2?'walkA':'walkB';
   if(u>.955){b='model';m=E(u,.955,.985)}else if(f<.42);else if(f<.58){b='passing';m=(f-.42)/.16}else if(f<.86)a='passing';else{a='passing';b=next;m=(f-.86)/.14}
   if(!T.ok(a))a='model';if(b&&!T.ok(b))b=null;
   {const k=b&&m>.5?b:a,hop=Math.abs(Math.sin(beat*Math.PI))*.012*q.s*settle;cast(T,k,q.s,q.x,q.foot,on);doll(T,k,q.s,q.x,q.foot-hop,roll,on,dark)}
   T.data.pose=b&&m>.5?b:a;T.data.walk=u.toFixed(3);
  }else{
   let n=0;for(let i=0;i<POSES.length;i++)if(p>=POSES[i][1])n=i;const k=POSES[n][0],prev=n?POSES[n-1][0]:null,mm=n?E(p,POSES[n][1],POSES[n][1]+.032):1,m=T.moving?mm:Math.round(mm),q=put(Z1,470.5);
   {const kk=m>.5||!prev?k:prev,turn=prev?Math.max(.05,Math.abs(Math.cos(Math.PI*m))):1;cast(T,kk,q.s,q.x,q.foot,1,turn);doll(T,kk,q.s,q.x,q.foot,0,1,.45*(1-turn),turn)}   // she turns like a paper doll
   T.data.pose=m>.5||!prev?k:prev;T.data.walk='1.000';
  }
 }
 function twinkle(T,p,time){
  const k=E(p,A1+.02,A2+.02);if(k<=0)return;const g=T.g;
  if(!glow){glow=document.createElement('canvas');glow.width=glow.height=48;const q=glow.getContext('2d'),r=q.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'#fff4dcff');r.addColorStop(.12,'#ffe9c2b0');r.addColorStop(.4,'#f6d9a52c');r.addColorStop(1,'#f6d9a500');q.fillStyle=r;q.fillRect(0,0,48,48)}
  g.save();g.globalCompositeOperation='screen';
  STARS.forEach(([x,y,r,d],i)=>{const [dx,dy]=shift(p,d),t=.5+.5*Math.sin(time*(.35+(i*37%50)/90)+i*2.4),z=r*(9+7*t);g.globalAlpha=k*(.10+.62*t*t);g.drawImage(glow,x+dx-z/2,y+dy-z/2,z,z)});g.restore();
 }

let grain=null;{const i=new Image();i.onload=()=>{grain=g.createPattern(i,'repeat')};i.src=(window.SAN_BASE||'')+'img/grain.png'}
const im={};for(const k of ['model','walkA','walkB','passing','turn','honor','finish','pair']){const i=new Image();im[k]=i;i.onload=()=>{if(typeof createImageBitmap!=='function')return ask(true);createImageBitmap(i).then(b=>{b.naturalWidth=i.naturalWidth;b.naturalHeight=i.naturalHeight;im[k]=b;ask(true)},()=>ask(true))};i.dataset.src=(window.SAN_BASE||'')+'img/m-'+k+'.webp'}
const T={g,im,data,ok:k=>im[k]?.naturalWidth>0};
/* the two stop just inside the door; we walk on past them, so they grow, slip below the edge of the screen and leave the hall to the guest */
const PASS=[5.46,5.96];
function passBy(S,x,y,h){const u=clamp((S-PASS[0])/(PASS[1]-PASS[0])),k=h*Math.exp(1.5*u*u);if(u<1)pair(x,y+u*u*(1.35-.35*u)*(vh+k+40-y),k,0,0,1)}
function pair(x,y,h,n,on,turn=1){const i=im.pair;if(!(i?.naturalWidth))return;const w=h*(i.naturalWidth-28)/(i.naturalHeight-28),e=14/900*h;
 g.save();g.translate(x,y);for(const [cx,cy,rx,ry,a] of [[-.17,-.004,.36,.026,.34],[-.17,-.004,.25,.012,.40],[.235,-.034,.17,.016,.36],[.235,-.034,.11,.008,.46]]){g.save();g.translate(w*cx,h*cy);g.scale(w*rx,h*ry);const q_=g.createRadialGradient(0,0,0,0,0,1);q_.addColorStop(0,'rgba(48,32,20,'+a+')');q_.addColorStop(1,'rgba(48,32,20,0)');g.fillStyle=q_;g.fillRect(-1,-1,2,2);g.restore()}
 g.translate(0,-Math.abs(Math.sin(n))*.007*h*on);g.rotate(Math.sin(n)*.013*on);g.scale(turn,1);g.drawImage(i,-w/2-e,-h-e,w+2*e,h+2*e);g.restore()}
function hyann(S,moving,v,door=false){T.moving=moving;
 const p=path(HALL,S),f=p<A1?47*p/A1:p<A2?47+(p-A1)/(A2-A1):48+24*cam(p);
 if(door){g.save();g.beginPath();g.rect(-99,-1100,1140,901);g.clip();g.translate(0,-400);g.scale(1,-1);room(hall,f,moving||(f>47&&f<48),v);g.restore()}   // the ceiling carries on upwards, so nothing dark shows above the hall
 if(!room(hall,f,moving||(f>47&&f<48),v)){g.fillStyle='#e9d6bf';g.fillRect(-99,-200,1140,1900);return p}
 const l=E(p,.33,.40);if(l>0){const u=clamp((p-W0)/(STOP-W0)),s=at(lerp(Z0,Z1,u)),fy=HZ+1.15*s,[dx,dy]=shift(p,depth(fy));g.save();g.globalCompositeOperation='screen';g.globalAlpha=l;g.translate(470.5+dx,fy-22+dy);g.scale(s,.21*s);const r=g.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,'#ffe3b866');r.addColorStop(.55,'#ffdca82b');r.addColorStop(1,'#ffdca800');g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore()}
 model(T,p);return p;
}
function feast(S,moving){const p=path(BANQ,S),f=p<.72?47*p/.72:47+12*Math.min(1,(p-.72)/.24);if(!room(banq,f,moving)){g.fillStyle='#ecd9c0';g.fillRect(-99,-200,1140,1900)}return p}
let hidden=null;
const set=v=>g.setTransform(q*v.fit,0,0,q*v.fit,-v.x0*v.fit*q,-v.y0*v.fit*q);
/* the arch from the cover returns: it opens in the middle of the hall and the banquet comes forward through it */
const ARCH=new Path2D('M-447 -455C-447 -678 -251 -820 0 -820S445 -677 445 -455V575C445 734 356 818 0 821C-357 818 -447 734 -447 575Z');
function draw(S,moving){
 const v=view(vw,vh);g.setTransform(q,0,0,q,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality=moving?'low':'high';
 if(S<IN){
  const [f,[x0,y0,s],ok]=outside(S,moving);
  if(f>98.2){   // the picture behind the door becomes the real hall. Same place, same size, same light, so nobody sees it happen
   const [cx,cy,w]=at_(f),dw=w*s,dh=dw*TALL_,X=x0+cx*s,Y=y0+cy*s,t=Math.min(26,(f-95)*2),n=Math.floor(t),M=INNER[n].map((a,i)=>lerp(a,INNER[Math.min(26,n+1)][i],t-n));
   const a=E(f,98.2,99.8),B=E(f,99.3,102),z0=Math.exp(lerp(Math.log((M[2]-M[0])*s/1140),Math.log(dw/1140),B)),z=Math.min(v.fit,z0),far=E(z0/v.fit,.6,1),yc=lerp(750,v.y0+v.h/2,far);
   const tx=lerp(lerp(x0+(M[0]+M[2])/2*s,X,B),vw/2,far),ty=lerp(lerp(y0+(M[1]+M[3])/2*s,Y,B),vh/2,far),tone=1-E(f,100,104.6),main=g;
   if(!hidden){hidden=document.createElement('canvas')}if(hidden.width!==c.width||hidden.height!==c.height){hidden.width=c.width;hidden.height=c.height}
   g=hidden.getContext('2d');T.g=g;g.setTransform(q,0,0,q,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingQuality=moving?'low':'high';
   g.save();g.beginPath();g.rect(X-dw/2-1,Y-dh/2-1,dw+2,dh+2);g.clip();
   g.save();g.setTransform(q*z,0,0,q*z,q*(tx-471*z),q*(ty-yc*z));const p=hyann(S,moving,v,true);g.restore();
   const fl=y0+M[7]*s,bare=1-E(f,100.6,104);if(bare>0){const l=g.createLinearGradient(0,fl-dh*.03,0,fl+dh*.02);l.addColorStop(0,'#dac3a900');l.addColorStop(1,'#dac3a9');g.globalAlpha=bare;g.fillStyle=l;g.fillRect(X-dw/2,fl-dh*.03,dw,Y+dh/2-fl+dh*.03);g.globalAlpha=1}
   passBy(S,x0+M[4]*s,y0+M[5]*s,M[6]*s);
   if(tone>0){g.globalCompositeOperation='multiply';g.globalAlpha=tone;g.fillStyle='#b89c7a';g.fillRect(X-dw/2-1,Y-dh/2-1,dw+2,dh+2);g.globalCompositeOperation='source-over';g.globalAlpha=1}
   const e=Math.max(3,dw*.03);for(const [x,y,u,o,W_,H_] of [[X-dw/2,0,e,0,e,0],[X+dw/2,0,-e,0,-e,0],[0,Y-dh/2,0,e*1.6,0,e*1.6]]){const l=g.createLinearGradient(x,y,x+u,y+o);l.addColorStop(0,'rgba(58,40,26,.36)');l.addColorStop(1,'rgba(58,40,26,0)');g.fillStyle=l;W_?g.fillRect(Math.min(x,x+W_),Y-dh/2,Math.abs(W_),dh):g.fillRect(X-dw/2,y,dw,H_)}
   g.restore();g=main;T.g=g;
   g.save();g.beginPath();g.rect(X-dw/2,Y-dh/2,dw,dh);g.clip();g.globalAlpha=a;g.setTransform(1,0,0,1,0,0);g.drawImage(hidden,0,0);g.restore();
  }
 }else if(S<GO[1]){
  set(v);hyann(S,moving,v);
  if(S<PASS[1]){const M=INNER[26],s=outside.s(1),x0=vw/2-W/2*s,y0=seen/2-EYE*s;g.setTransform(q,0,0,q,0,0);passBy(S,x0+M[4]*s,y0+M[5]*s,M[6]*s);set(v)}
  const t=clamp((S-GO[0])/(GO[1]-GO[0]));
  if(t>0){
   // the mount closes in around her, the picture folds down like the cover did, and the arch opens out again
   const rest=Math.min(vw/980,seen/1800),far=Math.max(vw/700,vh/1180)*1.12,k=t<.36?far*Math.pow(rest/far,E(t,0,.34)):rest*Math.pow(far/rest,E(t,.60,1)),X=vw/2,Y=lerp(vh/2,seen/2,E(t,0,.3)*(1-E(t,.7,1))),fold=E(t,.36,.62);
   const plain=()=>g.setTransform(q,0,0,q,0,0),put=()=>{plain();g.translate(X,Y);g.scale(k,k)};
   if(fold>0){
    g.save();put();g.clip(ARCH);set(v);feast(S,moving);
    if(fold<1){const h=Math.cos(fold*Math.PI/2),bot=Y+821*k;plain();
     // the falling picture: hinged along the foot of the arch
     g.fillStyle='rgba(48,32,20,'+.30*(1-fold)+')';g.fillRect(0,0,vw,vh);g.translate(0,bot);g.scale(1+.10*fold,Math.max(.001,h));g.translate(-vw/2*(.10*fold)/(1+.10*fold),-bot);g.save();g.translate(X,Y);g.scale(k,k);g.clip(ARCH);
     {const m=g.getTransform();g.setTransform(m.a/k,0,0,m.d/k,m.e-X*m.a/k,m.f-Y*m.d/k);g.scale(v.fit,v.fit);g.translate(-v.x0,-v.y0);hyann(S,moving,v)}
     g.restore();g.translate(X,Y);g.scale(k,k);g.fillStyle='rgba(52,34,20,'+.55*fold+')';g.fill(ARCH);g.lineWidth=14;g.strokeStyle='#fffaf0';g.stroke(ARCH)}
    g.restore();
   }
   // the board itself: cream card, thick cut edge, soft shade falling on the scene
   g.save();put();g.clip(ARCH);g.translate(6,14);for(const [w,al] of [90,82,74,66,58,50,42,34,26,18,10].map(w=>[w,.026])){g.lineWidth=w;g.strokeStyle='rgba(46,30,18,'+al+')';g.stroke(ARCH)}g.restore();
   g.save();put();g.beginPath();const big=new Path2D();big.rect(-6000,-9000,12000,18000);big.addPath(ARCH);g.fillStyle='#f5dfca';g.fill(big,'evenodd');if(grain){g.globalCompositeOperation='multiply';g.fillStyle=grain;g.fill(big,'evenodd');g.globalCompositeOperation='source-over'}
   g.lineJoin='round';g.lineWidth=20;g.strokeStyle='#bfa587';g.stroke(ARCH);g.lineWidth=9;g.strokeStyle='#e7cfb4';g.stroke(ARCH);g.restore();plain();
  }
 }else{set(v);feast(S,moving)}
 data.s=S.toFixed(3);front.classList.toggle('away',(S>.03||S<-.3)&&!reduce.matches);hang(S);jump.classList.toggle('on',S>.12);
}
/* the words hang from cords, exactly like the plate on the cover */
const jump=stage.querySelector('.jump100');
const signs=[...stage.querySelectorAll('.sign95')].map((e,i)=>({e,a:[[2.72,3.0,3.40,3.60],[5.62,5.96,8.32,8.55],[9.26,9.56,99,100]][i],v:-1}));
function hang(S){for(const s of signs){const [a,b,c0,d]=s.a,k=E(S,a,b)*(1-E(S,c0,d));if(k===s.v)continue;s.v=k;s.e.style.transform='translate(-50%,'+((k-1)*114).toFixed(2)+'%)';s.e.style.visibility=k>0?'visible':'hidden'}}
const target=()=>reduce.matches?1.42:clamp(-track.getBoundingClientRect().top/travel)*(END+OPEN)-OPEN;
let load=16,ease_=1,ran=0;
function tick(ms){raf=0;const p=target(),dt=then?ms-then:16;if(then&&dt<400){load+=(dt-load)*.06;ran++}let v=shown;v=v<-8||reduce.matches||Math.abs(p-v)>3?p:ease(v/END,p/END,dt)*END;if(Math.abs(p-v)<.0015)v=p;
 const moving=v!==p;if(dirty||v!==shown){dirty=moving;const jump=v-shown;shown=v;draw(v,moving);tidy()}then=ms;if(moving)raf=requestAnimationFrame(tick);else{then=0;if(ran>40){if(load>27&&ease_>.62){ease_*=.84;size()}ran=0;load=16}}}
function ask(f){if(f)dirty=true;if(!raf&&live)raf=requestAnimationFrame(tick)}
// only the scene on screen stays unpacked; the next one starts loading while we walk
function tidy(){if(shown>.15)env.free();if(shown>IN+.2||shown<-.6)out.free();if(shown<4.4||shown>GO[1]+.2)hall.free();if(shown<GO[0]-.15)banq.free();
 if(shown>-1.86&&!out.started()&&env.done)out.load(6);if(shown>.9&&!hall.go){hall.go=1;hall.load(4);for(const i of Object.values(im))if(!i.src)i.src=i.dataset.src}if(shown>4.4&&!banq.go){banq.go=1;banq.load(4)}}
new IntersectionObserver(([e])=>{live=e.isIntersecting;if(live)ask(true);else{env.free();out.free();hall.free();banq.free()}},{rootMargin:'15% 0px'}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&live)ask(true)});
function size(){const b=stage.querySelector('.view95').getBoundingClientRect();if(!b.width||!b.height)return;vw=b.width;vh=b.height;seen=Math.min(vh,parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s'))*100||vh);
 q=Math.min(2.5,devicePixelRatio||1,880/vw)*ease_;data.q=q.toFixed(2);const w=Math.round(vw*q),h=Math.round(vh*q);travel=Math.max(1,track.offsetHeight-stage.offsetHeight);
 const s=Math.min(vw/W,seen/H),l=front.querySelector('a');l.style.cssText='left:'+(vw/2-125*s)+'px;top:'+(seen/2+(942-841)*s-Math.max(22,44*s))+'px;width:'+250*s+'px;height:'+Math.max(44,88*s)+'px';
 if(c.width!==w||c.height!==h){c.width=w;c.height=h;if(shown>-8)draw(shown,false)}ask(true)}
new ResizeObserver(size).observe(stage);addEventListener('scroll',()=>ask(false),{passive:true});reduce.addEventListener('change',size);size();env.load(6);env.whenKeys(()=>{env.done=1;ask(true)});
/* petals, stars, camera flashes and confetti keep the paper world alive while the finger rests */
const drift=petals(14,{edge:.45}),shy=petals(6,{edge:1}),rain=petals(26,{confetti:true,size:[9,16],speed:[90,170]});
air(stage.querySelector('.view95'),(g,t,v)=>{const S=Math.max(0,shown);
 g.save();g.translate(v.x0,v.y0);const o=1-E(S,5.0,5.3);shy(g,v.w,v.h,t,.95*(1-E(S,.1,.4)));drift(g,v.w,v.h,t,.95*E(S,.1,.4)*o);
 const cheers=E(S,10.2,10.45);drift(g,v.w,v.h,t,.8*E(S,9.4,9.6)*(1-cheers));rain(g,v.w,v.h,t,cheers);g.restore();
 if(S>IN-.05&&S<GO[0]+.1){const p=path(HALL,S);twinkle({g},p,t);
  if(p>.66)for(let i=0;i<4;i++){const u=t*.55+i*.27,n=Math.floor(u),f=u-n,h=Math.sin((n*7+i)*127.1)*43758.5453,r=h-Math.floor(h),w=r*13.7%1;if(f<.16&&r>.25){const side=i%2,x=side?735+150*w:45+165*w;sparkle(g,x,985+80*r,46,(1-f/.16)*.62*E(p,.66,.71)*(1-E(S,GO[0]-.1,GO[0])))}}}
 if(cheers>0){const u=t*.8%1;sparkle(g,468,1062,70+30*Math.sin(t*2.6),cheers*(.55+.35*Math.sin(t*2.6)));sparkle(g,436,1040,34,cheers*Math.max(0,Math.sin(u*6.28))*.7);sparkle(g,503,1034,28,cheers*Math.max(0,Math.sin(u*6.28+2.4))*.7)}
},true);
/* below the journey: every card swings up on its fold when it comes into sight */
/* the road up to Wedding SAN rises as the last card comes into view, and folds away again on the way back */
(()=>{const box=document.querySelector('.scene95');if(!box)return;const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');box.append(c);const g=c.getContext('2d'),N=29;let v=-1,id=0,last=0,on=false;
 const road=San.frames({base:(window.SAN_BASE||'')+'s100/',prefix:'w',count:N,packs:/*W*/['w0.js', 'w1.js', 'w2.js', 'w3.js', 'w4.js'],changed:()=>wake()});
 /* the car is its own piece: it follows the scroll at first, then drives itself up the bends to the door */
 const CAR=[[223.9,716.7,1.0,0.99,-0.077],[243.7,715.1,1.0,0.99,-0.085],[260.0,713.6,1.0,0.98,-0.092],[276.3,712.0,1.0,0.98,-0.099],[292.8,710.2,1.0,0.98,-0.105],[309.4,708.4,1.0,0.98,-0.111],[322.6,706.8,1.0,0.98,-0.116],[335.8,705.2,1.0,0.97,-0.12],[352.2,703.1,1.0,0.97,-0.125],[362.0,701.8,1.0,0.97,-0.128],[373.2,700.3,1.0,0.97,-0.132],[386.0,698.5,1.0,0.97,-0.136],[400.1,696.5,1.0,0.97,-0.141],[415.7,694.2,1.0,0.96,-0.146],[432.7,691.6,1.0,0.96,-0.15],[451.1,688.6,1.0,0.96,-0.158],[470.7,685.3,1.0,0.95,-0.167],[491.6,681.6,1.0,0.95,-0.178],[513.7,677.4,1.0,0.94,-0.191],[536.9,672.6,1.0,0.93,-0.206],[561.1,667.1,1.0,0.92,-0.225],[585.4,661.1,1.0,0.91,-0.24],[609.1,654.7,1.0,0.89,-0.24],[632.3,647.8,1.0,0.87,-0.24],[654.7,639.8,0.996,0.81,-0.24],[675.4,629.4,0.978,0.68,-0.24],[691.1,613.4,0.949,0,0],[688.5,593.5,0.914,0,0],[671.1,583.1,0.896,-0.8,-0.24],[652.4,576.5,0.884,-0.87,-0.24],[633.7,571.2,0.874,-0.9,-0.24],[615.2,566.4,0.866,-0.91,-0.236],[596.8,562.2,0.858,-0.93,-0.198],[578.5,558.7,0.852,-0.95,-0.169],[560.4,555.7,0.846,-0.96,-0.154],[542.3,552.8,0.841,-0.96,-0.148],[524.5,550.1,0.836,-0.96,-0.148],[506.8,547.3,0.831,-0.96,-0.156],[489.2,544.4,0.826,-0.96,-0.164],[471.9,541.6,0.82,-0.96,-0.154],[454.7,538.9,0.815,-0.96,-0.149],[437.6,536.2,0.811,-0.96,-0.15],[420.7,533.5,0.806,-0.96,-0.155],[404.0,530.8,0.801,-0.95,-0.166],[387.4,527.8,0.795,-0.94,-0.182],[371.1,524.5,0.789,-0.93,-0.213],[355.2,520.7,0.783,-0.91,-0.24],[339.5,516.6,0.775,-0.9,-0.24],[324.2,512.2,0.766,-0.88,-0.24],[309.2,507.4,0.758,-0.85,-0.24],[294.8,501.9,0.748,-0.8,-0.24],[281.3,495.1,0.735,-0.68,-0.24],[272.0,484.2,0.715,0,0],[275.9,471.0,0.691,0,0],[285.2,461.3,0.673,0,0],[295.7,454.0,0.66,0.74,-0.24],[307.3,449.2,0.65,0.85,-0.24],[319.0,445.6,0.643,0.89,-0.24],[330.6,442.4,0.638,0.9,-0.24],[342.2,439.3,0.632,0.89,-0.24],[353.4,435.9,0.626,0.86,-0.24],[364.3,431.9,0.618,0.82,-0.24],[374.8,427.5,0.61,0.8,-0.24],[384.9,422.8,0.602,0.76,-0.24],[394.5,417.7,0.593,0.71,-0.24],[403.3,411.6,0.582,0,0],[409.5,405.1,0.57,0,0],[412.6,399.5,0.56,0,0],[414.4,394.7,0.551,0,0],[415.6,390.8,0.545,0,0],[416.3,387.5,0.539,0,0],[416.9,384.8,0.534,0,0],[417.3,382.7,0.53,0,0],[417.6,380.9,0.527,0,0],[417.7,379.6,0.525,0,0],[417.9,378.4,0.523,0,0],[417.9,377.5,0.522,0,0],[417.9,376.8,0.52,0,0],[417.9,376.3,0.52,0,0],[417.9,375.9,0.519,0,0],[417.9,375.8,0.519,0,0]],C0=17,LAST=C0+(CAR.length-1)/2,pic=n=>{const i=new Image();i.onload=()=>{v=v<0?v:v+1e-3;wake()};i.dataset.src=(window.SAN_BASE||'')+'img/'+n+'.webp';return i},side=pic('car-side'),rear=pic('car-back'),front=pic('road-front');
 const drive=v=>{const t=(v-C0)*2;if(t<0||!side.naturalWidth||!rear.naturalWidth||!front.naturalWidth)return;const i=Math.min(CAR.length-1,Math.floor(t)),f=Math.min(1,t-i),a=CAR[i],b=CAR[Math.min(CAR.length-1,i+1)],m=k=>a[k]+(b[k]-a[k])*f,n=f<.5?a:b,K=c.width/900,s=m(2),x=m(0)*K,y=(m(1)-Math.abs(Math.sin(t*1.7))*1.1*s*(v<LAST-.6?1:0))*K,same=a[3]*b[3]>0,fx=n[3]===0?1:same?m(3):n[3],k=K*s/1.5;
  const L=x-100*K*s,Tp=y-140*K*s,w=200*K*s,h=160*K*s;g.save();g.beginPath();g.rect(L,Tp,w,h);g.clip();
  g.save();g.translate(x,y+1*K*s);g.scale(1,.17);const r=(n[3]===0?40:62*Math.abs(fx))*K*s,q=g.createRadialGradient(0,0,r*.35,0,0,r*1.15);q.addColorStop(0,'rgba(66,52,28,.42)');q.addColorStop(1,'rgba(66,52,28,0)');g.fillStyle=q;g.fillRect(-r*1.2,-r*1.2,r*2.4,r*2.4);g.restore();
  g.save();g.translate(x,y);g.rotate(n[3]===0?0:(n[3]<0?-1:1)*Math.abs(m(4))*Math.sign(n[4]||1));g.scale(fx*k,k);g.drawImage(n[3]===0?rear:side,-162,-213.5);g.restore();
  g.drawImage(front,L*front.width/c.width,Tp*front.height/c.height,w*front.width/c.width,h*front.height/c.height,L,Tp,w,h);g.restore()};
 const goal=()=>{let top=0;for(let n=box;n;n=n.offsetParent)top+=n.offsetTop;const h=innerHeight,end=Math.min(top-h*.24,document.documentElement.scrollHeight-h-16),a=Math.min(top-h*.70,end-h*.38);return Math.max(0,Math.min(1,(scrollY-a)/(end-a)))*(N-1)};
 const step=ms=>{id=0;if(!on||reduce.matches)return;const p0=goal(),p=p0>N-2.5?LAST:p0,dt=Math.min(50,ms-last||16);last=ms;
  if(v<0)v=Math.min(p,p0);else if(p===LAST&&v>=20)v=Math.min(LAST,v+dt*.0098);else if(v>N-1&&p<v)v=Math.max(p,v-dt*.05);else{const e=Math.min(p,N-1);v=San.ease(v/(N-1),e/(N-1),dt*.55)*(N-1)}
  const moving=Math.abs(v-p)>.004,sv=Math.min(v,N-1),k=road.pick(sv,moving&&v<N-1);
  if(k&&k[0]){const w=k[0].naturalWidth||k[0].width,h=k[0].naturalHeight||k[0].height;if(c.width!==w){c.width=w;c.height=h}g.globalAlpha=1;g.drawImage(k[0],0,0,w,h);if(k[2]){g.globalAlpha=k[3];g.drawImage(k[2],0,0,w,h);g.globalAlpha=1}drive(v)}
  if(moving)wake()},wake=()=>{if(!id&&on)id=requestAnimationFrame(step)};
 new IntersectionObserver(([e])=>{if(e.isIntersecting){road.load();for(const i of[side,rear,front])if(!i.src)i.src=i.dataset.src}},{rootMargin:'250% 0px'}).observe(box);
 new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on){last=0;wake()}else road.free()},{rootMargin:'10% 0px'}).observe(box);
 addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake)})();
const seenCards=new IntersectionObserver(L=>L.forEach(e=>e.target.classList.toggle('up',e.isIntersecting||e.boundingClientRect.top<0)),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.fold95').forEach(e=>seenCards.observe(e));
})();
