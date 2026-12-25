window.Ink=(()=>{
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,p=u*u*(3-2*u),q=v*v*(3-2*v);return (hash(a,b)*(1-p)+hash(a+1,b)*p)*(1-q)+(hash(a,b+1)*(1-p)+hash(a+1,b+1)*p)*q};
const fbm=(x,y)=>{let s=0,a=.5;for(let i=0;i<5;i++){s+=a*noise(x,y);x=x*2.03+7;y=y*2.03+3;a*=.5}return s};
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const blob=k=>{const n=220,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),d=g.createImageData(n,n);
for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*2-1,v=y/n*2-1,r=Math.hypot(u,v)+(fbm(u*2.4+k*9,v*2.4+k*5)-.5)*.75+(fbm(u*9+k,v*9)-.5)*.16,edge=1-ss(.6,.68,r),rim=ss(.38,.62,r)*edge,a=edge*(.4+.3*fbm(u*3+k,v*3+k))+rim*.32,o=(y*n+x)*4;d.data[o]=20;d.data[o+1]=24;d.data[o+2]=28;d.data[o+3]=Math.min(1,a)*(1-ss(.9,1,Math.hypot(u,v)))*255}
g.putImageData(d,0,0);return c};
const blobs=[1,2,3,4,5].map(blob),ink=a=>`rgba(20,25,29,${a})`;
const fit=(c,w,h)=>{const D=Math.min(devicePixelRatio||1,2);c.width=w*D;c.height=h*D;const g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);return g};
const moon=(L,x,y,r)=>{const g=L.createRadialGradient(x,y,r*.96,x,y,r*2.6);g.addColorStop(0,'rgba(30,36,40,.2)');g.addColorStop(1,'rgba(30,36,40,0)');L.fillStyle=g;L.beginPath();L.arc(x,y,r*2.6,0,Math.PI*2);L.moveTo(x+r,y);L.arc(x,y,r,0,Math.PI*2,true);L.fill()};
const land=(L,W,H,rows,paper,s=Math.max(W,700))=>rows.forEach(([base,amp,f,al,sd])=>{
const p=new Path2D();p.moveTo(-5,H+5);
for(let x=-5;x<=W+5;x+=2){const u=x/s*f+sd,n=fbm(u*1.6,sd),r=1-Math.abs(2*fbm(u*2.2,sd+4)-1);p.lineTo(x,H*(base-amp*(1.5*n*r-.35))+fbm(u*26,2)*H*.011)}
p.lineTo(W+5,H+5);p.closePath();
const y0=H*(base-amp*.75),y1=H*(base+.2),w=L.createLinearGradient(0,y0,0,y1);w.addColorStop(0,`rgba(${paper},.95)`);w.addColorStop(1,`rgba(${paper},.75)`);L.fillStyle=w;L.fill(p);
const g=L.createLinearGradient(0,y0,0,y1);g.addColorStop(0,ink(al));g.addColorStop(.45,ink(al*.5));g.addColorStop(1,ink(.02));L.fillStyle=g;L.fill(p);
L.save();L.clip(p);for(let i=0;i<12;i++){const z=H*(.2+.3*hash(i,sd));L.globalAlpha=al*.22;L.drawImage(blobs[i%5],hash(i,sd+1)*W-z/2,y0+hash(i,sd+2)*H*.16-z/3,z*1.5,z)}L.restore()});
const stroke=(g,a,b,c,w,al,shape=t=>Math.sin(Math.PI*Math.min(1,t*.9+.1)))=>{const l=[],r=[];for(let i=0;i<=30;i++){const t=i/30,u=1-t,x=u*u*a[0]+2*u*t*b[0]+t*t*c[0],y=u*u*a[1]+2*u*t*b[1]+t*t*c[1],dx=2*u*(b[0]-a[0])+2*t*(c[0]-b[0]),dy=2*u*(b[1]-a[1])+2*t*(c[1]-b[1]),m=Math.hypot(dx,dy)||1,h=w*shape(t)*(.85+.3*noise(i*.6,a[0]))/2;l.push([x-dy/m*h,y+dx/m*h]);r.unshift([x+dy/m*h,y-dx/m*h])}
g.fillStyle=ink(al);g.beginPath();l.concat(r).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()};
const wash=(g,W,H,n,al,sd)=>{for(let i=0;i<n;i++){const z=W*(.5+.5*hash(i,sd));g.globalAlpha=al;g.drawImage(blobs[(i+sd)%5],hash(i,sd+1)*W-z/2,H*(.45+.5*hash(i,sd+2))-z/2,z,z)}g.globalAlpha=1};
const art={
mountain(g,W,H){moon(g,W*.26,H*.2,W*.09);land(g,W,H,[[.62,.2,1.6,.22,3],[.74,.22,2,.42,11],[.9,.18,2.6,.9,37]],'251,251,249',W*1.1)},
moon(g,W,H){wash(g,W,H,3,.12,2);moon(g,W*.36,H*.56,W*.2);land(g,W,H,[[.96,.12,1.7,.5,23]],'251,251,249',W*1.1)},
bamboo(g,W,H){wash(g,W,H,2,.1,4);[[.16,.055,.85],[.34,.035,.5],[.5,.022,.24]].forEach(([x,w,al],k)=>{for(let i=0;i<6;i++){const y=H*(1.02-i*.17)+k*18,q=W*(x+i*.008);stroke(g,[q,y],[q+2,y-H*.08],[q+3,y-H*.158],W*w,al,t=>.86+.3*Math.abs(2*t-1)**4)}
for(let i=0;i<8;i++){const y=H*(.4+.06*i)+k*20,q=W*(x+.02),d=i%2?-1:1,a=W*(.16+.08*hash(i,k));stroke(g,[q,y],[q+d*a*.6,y+4],[q+d*a,y+a*(.35+.5*hash(k,i))],W*.05,al*.9,t=>Math.sin(Math.PI*t**.7))}})},
orchid(g,W,H){wash(g,W,H,2,.1,1);for(let i=0;i<13;i++){const d=(i-6)/6,x=W*(.36+d*.05),L=H*(.3+.22*hash(i,5));stroke(g,[x,H*.92],[x+d*W*.1,H*.92-L],[x+d*W*.46+W*.05,H*.92-L*(.55+.4*(1-Math.abs(d)))],W*.034,.35+.6*hash(i,2),t=>Math.sin(Math.PI*Math.min(1,t*.96+.04))**.7)}
[[.5,.56],[.24,.5]].forEach(([x,y])=>{for(let k=0;k<5;k++){const a=k*1.257-1.4;stroke(g,[W*x,H*y],[W*x+Math.cos(a)*W*.05,H*y+Math.sin(a)*W*.03],[W*x+Math.cos(a)*W*.1,H*y+Math.sin(a)*W*.09],W*.036,.5)}})},
plum(g,W,H){wash(g,W,H,2,.1,3);const th=t=>1-t*.75,tw=t=>Math.min(1,t*7+.15)*(1-t*.75);stroke(g,[-6,H*.98],[W*.34,H*.86],[W*.3,H*.56],W*.11,.9,th);stroke(g,[W*.31,H*.62],[W*.36,H*.46],[W*.2,H*.32],W*.045,.85,tw);stroke(g,[W*.29,H*.72],[W*.42,H*.68],[W*.66,H*.74],W*.05,.8,tw);stroke(g,[W*.45,H*.7],[W*.52,H*.64],[W*.54,H*.57],W*.024,.7,tw);
[[.3,.55],[.2,.33],[.27,.42],[.54,.57],[.66,.74],[.56,.715],[.41,.7],[.13,.36]].forEach(([x,y],i)=>{const r=W*(.022+.012*hash(i,8));for(let k=0;k<5;k++){const a=k*1.257+i;g.fillStyle=`rgba(179,38,30,${.6+.3*hash(i,k)})`;g.beginPath();g.arc(W*x+Math.cos(a)*r,H*y+Math.sin(a)*r,r*.82,0,7);g.fill()}g.fillStyle=ink(.85);g.beginPath();g.arc(W*x,H*y,r*.32,0,7);g.fill()})}};
const paint=(c,kind)=>{const w=c.clientWidth,h=c.clientHeight;if(w&&h)art[kind](fit(c,w,h),w,h)};
const hero=(box,back,front)=>{const calm=matchMedia('(prefers-reduced-motion: reduce)');let W=0,H=0,D=1,I,drops=[],lx=-999,ly=-999,next=0,raf=0,seen=true;const now=()=>performance.now()/1000;
const kick=()=>{if(!raf&&seen&&!calm.matches)raf=requestAnimationFrame(loop)};
const add=(x,y,r,a,life)=>{drops.push({x,y,r,a,life,t:now(),b:blobs[Math.random()*5|0],q:Math.random()*6.28});if(drops.length>70)drops.shift()};
function loop(){raf=0;const t=now();I.setTransform(D,0,0,D,0,0);I.clearRect(0,0,W,H);
if(t>next){add(W*(.1+.8*Math.random()),H*(.12+.5*Math.random()),60+Math.random()*90,.16,7);next=t+2.2}
drops=drops.filter(d=>t-d.t<d.life);
for(const d of drops){const e=t-d.t,s=d.r*(.2+.8*(1-Math.exp(-e*1.5)));I.save();I.globalAlpha=d.a*Math.min(1,e*6)*(1-e/d.life)**1.3;I.translate(d.x,d.y);I.rotate(d.q);I.drawImage(d.b,-s,-s,s*2,s*2);I.restore()}
kick()}
const at=e=>{const b=box.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
box.addEventListener('pointermove',e=>{const [x,y]=at(e);if(calm.matches||Math.hypot(x-lx,y-ly)<26)return;lx=x;ly=y;add(x,y,26+Math.random()*34,.42,3.4)});
box.addEventListener('pointerdown',e=>{if(!calm.matches)add(...at(e),130+Math.random()*70,.7,6)});
const ro=new ResizeObserver(()=>{W=box.clientWidth;H=box.clientHeight;D=Math.min(devicePixelRatio||1,2);const L=fit(back,W,H);I=fit(front,W,H);moon(L,W*.4,H*.24,Math.min(W,H)*.1);land(L,W,H,[[.56,.2,1.5,.2,3],[.66,.24,2,.36,11],[.78,.22,2.6,.62,23],[.92,.16,3.2,.92,37]],'241,242,240');kick()});ro.observe(box);
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()});io.observe(box)};
return {paint,hero}})();
