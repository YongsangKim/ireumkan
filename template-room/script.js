{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const byId=(list,id)=>list.find(x=>x.id===id)||list[0];
const still=matchMedia('(prefers-reduced-motion:reduce)');

const uri=(w,h,body)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)}")`;
const grain=(o,f)=>uri(180,180,`<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .24 0 0 0 0 .18 0 0 0 ${o} 0"/></filter><rect width="180" height="180" filter="url(#g)"/>`);
const wallPaint=w=>{
const b=w.base,a=w.accent;
if(w.kind==='stripe')return `${grain(.22,.8)},repeating-linear-gradient(90deg,${b} 0 30px,${a} 30px 48px,${b} 48px 53px,${a} 53px 56px,${b} 56px 62px)`;
if(w.kind==='sprig'){const leaf=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="${a}"><path d="M0 12V-8" stroke="${a}" stroke-width="1.6"/><path d="M0 -8q-6-6 0-12q6 6 0 12M0 2q-10 0-11-9q9-1 11 9M0 6q10 0 11-9q-9-1-11 9"/></g>`;return `${grain(.2,.8)},${uri(64,64,`<g opacity=".8">${leaf(16,22,-18)}${leaf(48,54,22)}<circle cx="47" cy="17" r="2.2" fill="${a}"/><circle cx="14" cy="52" r="2.2" fill="${a}"/></g>`)},linear-gradient(${b},${b})`}
if(w.kind==='plaster')return `${grain(.3,.75)},${uri(520,520,`<filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".011 .016" numOctaves="5" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .38 0 0 0 0 .28 0 0 0 1.5 -.55"/></filter><rect width="520" height="520" filter="url(#p)"/>`)},linear-gradient(${b},${b})`;
return `${grain(.2,.9)},linear-gradient(${b},${b})`;
};

const shade=(hex,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(hex.slice(i,i+2),16)*f))).toString(16).padStart(2,'0')).join('');
const floorShapes=(f,x0,x1,d0,d1,u)=>{
const out=[],n=f.colors.length,rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
if(f.kind==='plank'){const w=u*.62,L=u*4.2;for(let i=Math.floor(x0/w);i*w<x1;i++){const off=((i*7)%5+5)%5*L/5;for(let j=Math.floor((d0-off)/L);j*L+off<d1;j++)out.push({p:rect(i*w,(i+1)*w,j*L+off,(j+1)*L+off),c:f.colors[((i*3+j*5)%n+n)%n]})}}
else if(f.kind==='tile'){const w=u*1.5;for(let i=Math.floor(x0/w);i*w<x1;i++)for(let j=Math.floor(d0/w);j*w<d1;j++)out.push({p:rect(i*w,(i+1)*w,j*w,(j+1)*w),c:f.colors[((i+j*3)%n+n)%n]})}
else{const w=u*.42,N=4,k=Math.SQRT1_2,seen=new Set(),R=Math.ceil(Math.max(-x0,x1,d1)*1.5/w)+N;
for(let x=-R;x<=R;x++)for(let y=-R;y<=R;y++){const m=(((x-y)%(2*N))+2*N)%(2*N),flat=m<N,sx=flat?x-m:x,sy=flat?y:y-(2*N-1-m),key=sx+','+sy+flat;
if(seen.has(key))continue;seen.add(key);
const p=rect(sx*w,(sx+(flat?N:1))*w,sy*w,(sy+(flat?1:N))*w).map(([a,b])=>[(a-b)*k,(a+b)*k]);
if(p.every(q=>q[0]<x0)||p.every(q=>q[0]>x1)||p.every(q=>q[1]<d0)||p.every(q=>q[1]>d1))continue;
out.push({p,c:f.colors[flat?((sx+sy)%2+2)%2:2+((sx+sy)%2+2)%2]})}}
return out;
};
const poly=(pts,a)=>`<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" ${a}/>`;

let G=null;
const floorSvg=f=>{
const {W,H,line,proj,dmax}=G,u=G.mobile?44:70;
return floorShapes(f,-W*.62,W*.62,0,dmax,u).map(s=>poly(s.p.map(proj),`fill="${s.c}" stroke="${f.line}" stroke-width="${f.kind==='tile'?1.6:.9}"`)).join('')+`<rect y="${line}" width="${W}" height="${H-line}" fill="url(#depth)"/>`;
};

const contact=(x,y,rx,ry,o=.5)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#soft)" opacity="${o}"/>`;
const windowArt=()=>`<g><rect x="-14" y="-6" width="308" height="348" fill="#000" opacity=".14" transform="translate(-9 8)"/>
<rect x="-16" y="-16" width="312" height="352" rx="3" fill="#F4EBDD"/><rect width="280" height="320" fill="url(#sky)"/>
<circle class="sun" cx="204" cy="74" r="30"/>
<path class="far" d="M0 232q50-44 104-20t92-18q50-22 84 8v118H0z"/><path class="near" d="M0 276q62-38 130-8t150-22v74H0z"/>
<g class="houses"><path d="M36 270v-30l22-18 22 18v30zM182 264v-42h46v42z"/></g>
<g class="lit"><rect x="50" y="244" width="11" height="11"/><rect x="192" y="232" width="9" height="11"/><rect x="209" y="232" width="9" height="11"/></g>
<path d="M18 0h54L0 120V38zM120 0h20L0 240v-36z" fill="#fff" opacity=".2"/>
<path d="M0 0h280v10H10v310H0z" fill="#000" opacity=".2"/>
<rect x="134" width="12" height="320" fill="#F4EBDD"/><rect y="150" width="280" height="10" fill="#F4EBDD"/>
<rect x="146" width="3" height="320" fill="#000" opacity=".16"/><rect y="160" width="280" height="3" fill="#000" opacity=".16"/>
<rect x="-30" y="328" width="340" height="18" rx="2" fill="#FBF5EA"/><rect x="-30" y="346" width="340" height="9" fill="#C9BBA5"/>
<g transform="translate(232 328)"><path d="M-17 -30h34l-5 30h-24z" fill="#3F5E73"/><path d="M0-30q-4-30-26-38M0-30q6-34 24-46M0-30q-1-22 2-52" stroke="#4E6B45" stroke-width="3" fill="none"/><g fill="#6C8F55"><ellipse cx="-27" cy="-68" rx="10" ry="6" transform="rotate(30 -27 -68)"/><ellipse cx="25" cy="-77" rx="11" ry="6" transform="rotate(-40 25 -77)"/><ellipse cx="2" cy="-84" rx="7" ry="11"/></g></g></g>`;
const curtain=()=>`<g><rect x="-58" y="-42" width="396" height="9" rx="4" fill="#4A3426"/><circle cx="-60" cy="-37" r="9" fill="#4A3426"/><circle cx="340" cy="-37" r="9" fill="#4A3426"/>
<path d="M272 -34h58q-4 120 6 220t-2 232h-54q10-130-2-226t-6-226z" fill="#F1E3CB"/><path d="M286 -34q-6 130 6 228t-4 224h10q10-130-2-228t2-224zM312 -34q-6 130 8 226t-4 226h8q10-130-2-230t0-222z" fill="#CDB893"/></g>`;
const sofaArt=()=>`<g>${contact(-6,-9,268,17,.65)}${contact(-30,-2,300,22,.3)}${contact(-215,2,24,6,.95)}${contact(215,2,24,6,.95)}${contact(-142,-9,18,5,.9)}${contact(142,-9,18,5,.9)}
<g fill="#4B2F1D"><path d="M-228 -30h24l-7 32h-10zM204 -30h24l-7 32h-10zM-150 -30h16l-4 21h-8zM134 -30h16l-4 21h-8z"/></g><g transform="translate(0 8)">
<path d="M-214 -214q4-24 30-24h368q26 0 30 24v120h-428z" fill="url(#cloth)"/>
<path d="M-203 -208q2-16 20-16h174q9 0 9 12v100h-203zM203 -208q-2-16-20-16H9q-9 0-9 12v100h203z" fill="url(#cush)"/>
<rect x="-212" y="-122" width="424" height="24" fill="#000" opacity=".16"/>
<path d="M-206 -114q0-10 12-10h188q6 0 6 8v34h-206zM206 -114q0-10-12-10H6q-6 0-6 8v34h206z" fill="url(#seat)"/>
<rect x="-214" y="-86" width="428" height="54" rx="6" fill="url(#cloth)"/>
<path d="M0 -84v50" stroke="#000" stroke-opacity=".22" stroke-width="2"/>
<path d="M-258 -142q0-22 27-22t27 22v108q0 6-8 6h-38q-8 0-8-6zM204 -142q0-22 27-22t27 22v108q0 6-8 6h-38q-8 0-8-6z" fill="url(#cloth)"/>
<path d="M-252 -148q21-12 42 0M210 -148q21-12 42 0" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
<g transform="translate(-158 -150) rotate(-9)"><path d="M-42 -34q42 9 84 0q-9 34 0 68q-42-9-84 0q9-34 0-68z" fill="#EBC15F"/><path d="M-24 -27v54M0 -29v58M24 -27v54" stroke="#B9822E" stroke-width="5"/></g>
<g transform="translate(150 -144) rotate(11)"><path d="M-40 -32q40 8 80 0q-8 32 0 64q-40-8-80 0q8-32 0-64z" fill="#F2EADB"/><circle r="12" fill="#A8462E"/></g>
<path d="M188 -156q40-22 70 2q10 44 6 96q-32 12-66 2q-2-48-10-100z" fill="#EADFC6"/><path d="M196 -140q32-12 64 0M197 -122q32-10 65 0M198 -78q34 10 66-2" stroke="#9C4B34" stroke-width="5" fill="none"/><path d="M232 -163q10 50 8 108" stroke="#000" stroke-opacity=".1" stroke-width="10" fill="none"/><path d="M200 -59l-2 14M212 -56l-1 14M224 -55v14M236 -55l1 14M248 -57l2 14M260 -60l3 13" stroke="#EADFC6" stroke-width="4" stroke-linecap="round"/></g></g>`;
const tableArt=()=>`<g>${contact(-6,1,84,9,.6)}<g fill="#5A3A22"><path d="M-52 -62h9l-9 64h-7zM43 -62h9l7 64h-7zM-4 -60h8v52h-8z"/></g><ellipse cx="0" cy="-66" rx="72" ry="15" fill="#7A5030"/><ellipse cx="0" cy="-71" rx="72" ry="15" fill="#C08A55"/>
<rect x="-44" y="-84" width="48" height="8" rx="1" fill="#31506A"/><rect x="-40" y="-91" width="42" height="7" rx="1" fill="#EDE3CF"/><path d="M20 -98h24v20q-12 8-24 0z" fill="#F4EDE0"/><path d="M44 -94q12 2 0 12" stroke="#F4EDE0" stroke-width="4" fill="none"/></g>`;
const lampArt=()=>`<g>${contact(-14,3,70,12,.75)}<ellipse cx="0" cy="-3" rx="36" ry="8" fill="#231A14"/><ellipse cx="0" cy="-7" rx="36" ry="8" fill="#4A3A2C"/><rect x="-3.5" y="-318" width="7" height="312" fill="#3B2E23"/><rect x="-1" y="-318" width="2" height="312" fill="#A8865C"/>
<path class="shade" d="M-36 -386h72l24 76h-120z"/><path d="M8 -386h28l24 76H26z" fill="#000" opacity=".14"/><ellipse class="rim" cx="0" cy="-310" rx="60" ry="7"/><ellipse cx="0" cy="-386" rx="36" ry="4" fill="#000" opacity=".3"/></g>`;
const plantArt=()=>{
const leaf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-34 -14 -38 -62 0 -88C38 -62 34 -14 0 0Z" fill="${c}"/><path d="M0 0V-72" stroke="#A9C088" stroke-width="2" opacity=".7"/></g>`;
return `<g>${contact(-12,4,88,16,.75)}<path d="M0 -90C-4 -150 -28 -180 -42 -212M0 -90C6 -170 2 -220 6 -268M0 -90C14 -140 36 -160 50 -190" stroke="#3F5A34" stroke-width="5" fill="none"/>
${leaf(-42,-212,-42,.95,'#4C7140')}${leaf(6,-266,3,1,'#5E8A4A')}${leaf(50,-188,48,.9,'#466A3A')}${leaf(-16,-164,-78,.8,'#6A9653')}${leaf(16,-156,72,.75,'#587F45')}${leaf(-6,-222,-24,.75,'#6F9C57')}${leaf(10,-206,34,.7,'#4F7641')}
<path d="M-48 -92h96l-14 88q-34 10-68 0z" fill="#B4553A"/><path d="M14 -92h34l-14 88q-10 4-20 5z" fill="#000" opacity=".2"/><rect x="-54" y="-104" width="108" height="16" rx="3" fill="#CB6A4A"/></g>`;
};

const build=()=>{
const host=$('room'),scene=host.parentElement,mobile=innerWidth<=760,W=scene.clientWidth,H=scene.clientHeight;
const tray=document.querySelector('.tray'),seen=mobile?H:tray.offsetTop;
const line=Math.round(mobile?H-84:seen-Math.min(150,seen*.26)),k=line*.55,hz=line-k,F=W*.75,zmin=k/(H-hz),dmax=F*(1-zmin);
const proj=([X,d])=>{const z=1-Math.min(d,dmax*1.25)/F;return [W/2+X/z,hz+k/z]};
const unproj=(x,y)=>{const z=k/(y-hz);return [(x-W/2)*z,(1-z)*F]};
G={W,H,line,mobile,proj,dmax,unproj};
const h1=scene.querySelector('h1');
const titleEnd=h1.offsetTop+h1.offsetHeight;
const s=mobile?W/375*.43:Math.min(W/1360*1.08,(line+72-titleEnd-14)/240,1.15);
const sofaX=W*(mobile?.43:.36),feet=line+(mobile?36:72*Math.max(s,.75));
const ws=mobile?W/375*.3:Math.min(W/1360*1.05,(line-150)/360);
const wx=mobile?W-ws*340-8:W*.627,wy=mobile?76:Math.max(124,line-ws*420);
G.wallBottom=line;
document.documentElement.style.setProperty('--line',line+'px');
const lampFeet=line+(mobile?18:36),lampX=mobile?W-24:W-Math.max(80,W*.072),ls=mobile?s*.8:Math.min(s,(lampFeet-96)/400);
const ry0=line+(mobile?10:22),ry1=Math.min(H-4,feet+(mobile?34:74*s)),half=290*s;
const a=unproj(sofaX-half,ry0),b=unproj(sofaX+half,ry0),c=unproj(sofaX+half*1.16,ry1),d=unproj(sofaX-half*1.16,ry1);
const inset=(t,attr)=>{const L=(p,q,r)=>[p[0]+(q[0]-p[0])*r,p[1]+(q[1]-p[1])*r],pts=[L(L(a,b,t),L(d,c,t),t*1.6),L(L(b,a,t),L(c,d,t),t*1.6),L(L(c,d,t),L(b,a,t),t*1.6),L(L(d,c,t),L(a,b,t),t*1.6)];return poly(pts.map(proj),attr)};
const fringe=[[a,d],[b,c]].map(([p,q],i)=>Array.from({length:14},(_,j)=>{const t=j/13,P=proj([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);return `M${P[0].toFixed(1)} ${P[1].toFixed(1)}l${(i?1:-1)*11*s} ${2*s}`}).join('')).join('');
const sunDeep=Math.max(mobile?70:110,seen-line-6),sunX=wx+ws*(mobile?20:50),sunW=ws*280;
const lit=(u,v)=>[sunX+u*sunW-v*sunDeep*.75+v*u*sunW*.18,line+7+v*sunDeep];
const panes=[[0,.46],[.55,1]].flatMap(([u0,u1])=>[[0,.4],[.5,1]].map(([v0,v1])=>poly([lit(u0,v0),lit(u1,v0),lit(u1,v1),lit(u0,v1)],''))).join('');
host.innerHTML=`<svg class="art" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
<defs><radialGradient id="soft"><stop offset="0" stop-color="#1a0c05"/><stop offset=".55" stop-color="#1a0c05" stop-opacity=".65"/><stop offset="1" stop-color="#1a0c05" stop-opacity="0"/></radialGradient>
<linearGradient id="depth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#200e04" stop-opacity=".34"/><stop offset=".3" stop-color="#200e04" stop-opacity=".06"/><stop offset="1" stop-color="#fff0d8" stop-opacity=".08"/></linearGradient>
<linearGradient id="wallshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c0c05" stop-opacity=".16"/><stop offset=".3" stop-color="#1c0c05" stop-opacity="0"/><stop offset=".72" stop-color="#fff2d6" stop-opacity=".1"/><stop offset="1" stop-color="#1c0c05" stop-opacity=".1"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop class="sky1" offset="0"/><stop class="sky2" offset="1"/></linearGradient>
<linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1"><stop class="c1" offset="0"/><stop class="c2" offset="1"/></linearGradient>
<linearGradient id="cush" x1="0" y1="0" x2=".3" y2="1"><stop class="c3" offset="0"/><stop class="c1" offset="1"/></linearGradient>
<linearGradient id="seat" x1="0" y1="0" x2="0" y2="1"><stop class="c3" offset="0"/><stop class="c1" offset=".4"/><stop class="c2" offset="1"/></linearGradient>
<clipPath id="fc"><rect y="${line}" width="${W}" height="${H-line}"/></clipPath></defs>
<rect width="${W}" height="${line}" fill="url(#wallshade)"/>
<g id="floorG" clip-path="url(#fc)">${floorSvg(byId(S.floors,pick.floor))}</g>
<rect y="${line-(mobile?10:18)}" width="${W}" height="${mobile?10:18}" fill="#F3EADB"/><rect y="${line-(mobile?10:18)}" width="${W}" height="3" fill="#fff"/><rect y="${line-3}" width="${W}" height="3" fill="#B7A68C"/>
<rect y="${line}" width="${W}" height="7" fill="#1c0c05" opacity=".3"/>
<g transform="translate(${wx} ${wy}) scale(${ws})">${windowArt()}${curtain()}</g>
<g class="sunlight" fill="#FFE9B0">${panes}</g>
<g clip-path="url(#fc)">${inset(0,'fill="#1c0c05" opacity=".25" transform="translate(-6 4)"')}<path d="${fringe}" stroke="#EDE0C6" stroke-width="${2*s+.6}"/>${inset(0,'fill="#E9DCC0"')}${inset(.045,'fill="#2F5263"')}${inset(.085,'fill="#E9DCC0"')}${inset(.105,'fill="#A9503A"')}${inset(.19,'fill="#EFE5CF"')}</g>
<g transform="translate(${lampX} ${lampFeet}) scale(${ls})">${lampArt()}</g>
<g transform="translate(${mobile?26:Math.max(70,sofaX-360*s)} ${line+(mobile?24:44)}) scale(${s*(mobile?.82:.62)})">${plantArt()}</g>
<g transform="translate(${sofaX} ${feet}) scale(${s})">${sofaArt()}</g>
<g transform="translate(${mobile?sofaX+138*W/375:sofaX+372*s} ${feet+(mobile?14:30*s)}) scale(${s*(mobile?.9:1.05)})">${tableArt()}</g>
</svg><div class="dusk"></div>
<svg class="glow" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><radialGradient id="warm"><stop offset="0" stop-color="#FFD189" stop-opacity=".85"/><stop offset=".45" stop-color="#FFAE52" stop-opacity=".32"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="${lampX}" cy="${lampFeet-330*ls}" rx="${520*ls}" ry="${420*ls}" fill="url(#warm)"/><ellipse cx="${lampX}" cy="${lampFeet-350*ls}" rx="${210*ls}" ry="${190*ls}" fill="url(#warm)"/><ellipse cx="${lampX-60*ls}" cy="${lampFeet+14}" rx="${420*ls}" ry="${105*ls}" fill="url(#warm)"/><ellipse cx="${lampX-20*ls}" cy="${lampFeet+6}" rx="${190*ls}" ry="${44*ls}" fill="url(#warm)"/>
<g transform="translate(${lampX} ${lampFeet}) scale(${ls})"><path d="M-36 -386h72l24 76h-120z" fill="#FFDCA0"/><ellipse cx="0" cy="-310" rx="60" ry="7" fill="#FFF6DC"/></g>
<g transform="translate(${wx} ${wy}) scale(${ws})" fill="#FFD27A"><rect x="50" y="244" width="11" height="11"/><rect x="192" y="232" width="9" height="11"/><rect x="209" y="232" width="9" height="11"/></g></svg>`;
const l=$('light');
if(mobile){l.style.left='';l.style.top=''}else{const fits=lampX-62*ls-(wx+ws*340)>=76;
l.style.left=(fits?Math.min(lampX-70*ls-78,wx+ws*350):Math.min(W-70,lampX+10))+'px';l.style.top=(fits?wy+ws*120:lampFeet-270*ls)+'px'}
};

const photo=(src,alt)=>src?`<img src="${esc(src)}" alt="${esc(alt)}">`:'';
const guard=box=>box.querySelectorAll('img').forEach(img=>{const drop=()=>{img.remove();note()};img.addEventListener('error',drop,{once:true});if(img.complete&&!img.naturalWidth)drop()});
const note=()=>{$('photoNote').hidden=!(S.photoNote&&document.querySelector('.mini img,#leaderArt img'))};

const miniFloor=(f,W,H,line)=>{
const hz=line*.35,k=line-hz,F=W*.75,dmax=F*(1-k/(H-hz));
const proj=([X,d])=>{const z=1-Math.min(d,dmax*1.25)/F;return [W/2+X/z,hz+k/z]};
return floorShapes(f,-W*.62,W*.62,0,dmax,W/11).map(q=>poly(q.p.map(proj),`fill="${q.c}" stroke="${f.line}" stroke-width=".8"`)).join('');
};
const bare={kind:'tile',colors:['#A49F96','#9D988F','#A8A39A','#A09B92'],line:'#8F8A81'};
const lino={kind:'tile',colors:['#A7935F','#9C8A5A','#A59464','#998653'],line:'#76663F'};
const ladder=(x,y,h)=>`<g transform="translate(${x} ${y})">${contact(0,2,52,8,.6)}<g stroke="#8B5A2E" stroke-width="7" fill="none" stroke-linecap="round"><path d="M-34 0L-6 ${-h}M30 0L6 ${-h}"/></g><g stroke="#B57E46" stroke-width="5">${[.2,.4,.6,.8].map(t=>`<path d="M${-34+28*t} ${-h*t}H${30-24*t}"/>`).join('')}</g><rect x="-14" y="${-h-7}" width="28" height="9" rx="2" fill="#6F4524"/></g>`;
const bucket=(x,y,c)=>`<g transform="translate(${x} ${y})">${contact(0,1,30,6,.6)}<path d="M-19 -30h38l-5 30h-28z" fill="${c}"/><ellipse cy="-30" rx="19" ry="5" fill="#EDE6D6"/><path d="M-19 -30q19-26 38 0" stroke="#4A4038" stroke-width="2.5" fill="none"/></g>`;
const roll=(x,y,c)=>`<g transform="translate(${x} ${y})">${contact(20,3,44,6,.6)}<rect x="-8" y="-20" width="54" height="22" rx="4" fill="${c}"/><ellipse cx="46" cy="-9" rx="6" ry="11" fill="#F4EEE0"/><ellipse cx="46" cy="-9" rx="2" ry="4" fill="#8A7A66"/></g>`;
const skirting=(W,y)=>`<rect y="${y-9}" width="${W}" height="9" fill="#F3EADB"/><rect y="${y}" width="${W}" height="4" fill="#1c0c05" opacity=".28"/>`;
const win=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc})">${windowArt()}</g>`;

const stepArt=(i,w,f)=>{
const W=400,H=300,line=196;
let wall='',over='',floor=miniFloor(i<3?bare:f,W,H,line);
if(i===0){wall='<div class="mw" style="background:#B7AC9C"></div>';
over=`${win(236,42,.4)}<path d="M20 0h62l-8 70 12 26-30 16 6 42-28-18-14 10z" fill="#D8C48C"/><path d="M86 96l-12-26 8-70h10z" fill="#000" opacity=".16"/><path d="M150 0h46l-6 40-22 12-12-20z" fill="#D8C48C"/><path d="M132 70l14 22-8 20 18 30M300 150l-18 16 6 18" stroke="#6F655A" stroke-width="2.5" fill="none"/><g fill="#6F655A"><circle cx="112" cy="58" r="3"/><circle cx="208" cy="96" r="3"/></g>
<g>${contact(96,258,90,12,.6)}<path d="M26 258q14-40 44-24q10-30 44-6q34-12 50 30z" fill="#D8C48C"/><path d="M70 236l20 20M114 228l-6 28" stroke="#B29C62" stroke-width="3"/></g>${bucket(318,262,'#59636B')}`}
if(i===1){wall='<div class="mw" style="background:#CFC7B8"></div>';
over=`${[0,1,2,3].map(n=>`<rect x="${n*64}" width="66" height="${line}" fill="#F1EDE3" stroke="#C9C1B1" stroke-width="1.5"/>`).join('')}<rect x="258" width="66" height="96" fill="#F1EDE3" stroke="#C9C1B1"/>${win(284,46,.32)}${ladder(268,250,172)}${bucket(90,262,'#3E6A78')}<path d="M110 250l44-60" stroke="#7A5030" stroke-width="6"/><rect x="142" y="178" width="40" height="14" rx="3" fill="#D9A441" transform="rotate(-53 162 185)"/>`}
if(i===2){wall=`<div class="mw" style="background:#F1EDE3"></div><div class="mw half" style="background-image:${wallPaint(w).replace(/"/g,'&quot;')}"></div>`;
over=`<path d="M220 0v${line}" stroke="#000" stroke-opacity=".18" stroke-width="3"/><path d="M220 0h44v92q-22 14-44 0z" fill="${w.base}" stroke="#0002"/><path d="M220 92q22 14 44 0v10q-22 14-44 0z" fill="#F4EEE0"/>${win(290,46,.32)}${ladder(244,252,160)}${roll(52,258,w.base)}${roll(96,278,w.base)}${bucket(344,268,'#3E6A78')}`}
if(i===3){wall=`<div class="mw" style="background-image:${wallPaint(w).replace(/"/g,'&quot;')}"></div>`;
over=`${skirting(W,line)}${win(262,44,.36)}<g transform="translate(150 244) scale(.46)">${sofaArt()}</g><g transform="translate(362 236) scale(.42)">${lampArt()}</g><g transform="translate(34 232) scale(.42)">${plantArt()}</g>`}
return `${wall}<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g clip-path="url(#mc)">${floor}</g><defs><clipPath id="mc"><rect y="${line}" width="${W}" height="${H-line}"/></clipPath></defs>${i<3?`<rect y="${line}" width="${W}" height="4" fill="#1c0c05" opacity=".28"/>`:''}${over}</svg>`;
};

const roomArt=(after,w,f)=>{
const W=800,H=450,line=300;
const wall=after?`<div class="mw" style="background-image:${wallPaint(w).replace(/"/g,'&quot;')}"></div>`:`<div class="mw" style="background-image:${grain(.5,.5).replace(/"/g,'&quot;')},linear-gradient(#BFA96F,#AD9661)"></div>`;
const worn=after?'':`<g fill="#6B5326" opacity=".3"><path d="M40 0q30 40 4 90t18 70q-36-8-44-52t2-108z"/><ellipse cx="610" cy="262" rx="70" ry="34"/><ellipse cx="300" cy="40" rx="46" ry="24"/></g><path d="M800 0h-92l40 34-12 52 40-8 24 26z" fill="#D8CCAE"/><path d="M708 0l40 34-12 52" stroke="#000" stroke-opacity=".25" stroke-width="3" fill="none"/><path d="M196 96l22 40-10 30 26 52" stroke="#5E4A24" stroke-width="2.5" fill="none"/>`;
return `${wall}<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><clipPath id="rc${+after}"><rect y="${line}" width="${W}" height="${H-line}"/></clipPath></defs>
<g clip-path="url(#rc${+after})">${miniFloor(after?f:lino,W,H,line)}</g>${after?skirting(W,line):`<rect y="${line-6}" width="${W}" height="10" fill="#6E5A35"/>`}${worn}
<g${after?'':' style="filter:saturate(.25) brightness(.82)"'}>${win(508,70,.56)}<g transform="translate(300 374) scale(.82)">${sofaArt()}</g>${after?`<g transform="translate(732 362) scale(.72)">${lampArt()}</g><g transform="translate(62 352) scale(.66)">${plantArt()}</g><g transform="translate(590 392) scale(.82)">${tableArt()}</g>`:`${bucket(610,394,'#6C6256')}<path d="M716 40v330" stroke="#4C4234" stroke-width="5"/><path d="M688 34h56l12 46h-80z" fill="#A89C80"/>`}</g>
${after?'':`<rect width="${W}" height="${H}" fill="#3a2f18" opacity=".14"/>`}</svg>`;
};

const paintStory=()=>{
const w=byId(S.walls,pick.wall),f=byId(S.floors,pick.floor);
document.querySelectorAll('#stepList .draw').forEach((e,i)=>{e.innerHTML=stepArt(Math.max(0,['strip','base','paper','done'].indexOf(S.steps[i].art)),w,f)});
$('afterDraw').innerHTML=roomArt(true,w,f);
$('cmpNow').textContent=`후: ${w.name}, ${f.name}`;
};
const later=()=>{if($('stepList').firstChild)paintStory()};

const leaderSvg=()=>`<svg viewBox="0 0 320 380" role="img" aria-label="견본책을 든 현장 담당자 그림"><ellipse cx="160" cy="372" rx="120" ry="9" fill="#000" opacity=".22"/>
<path d="M54 380q0-150 56-178q50-22 100 0q56 28 56 178z" fill="#EFE6D4"/><path d="M110 236h100l18 144H92z" fill="#35576B"/><path d="M112 236l12-42M208 236l-12-42" stroke="#35576B" stroke-width="10"/><rect x="126" y="292" width="68" height="46" rx="4" fill="#2A4557"/><path d="M150 292l-6-30M164 292l6-36" stroke="#D9A441" stroke-width="6" stroke-linecap="round"/>
<rect x="141" y="150" width="38" height="48" rx="12" fill="#D89E78"/><path d="M141 172q19 16 38 0v-12h-38z" fill="#000" opacity=".12"/>
<ellipse cx="160" cy="112" rx="50" ry="58" fill="#EDB992"/><path d="M106 118q-14-76 50-80q70-6 62 82q-10-40-28-52q-34 24-78 20z" fill="#2B201B"/><path d="M134 116q8-6 16 0M170 116q8-6 16 0" stroke="#2B201B" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M142 140q18 16 36 0" stroke="#8A3E2A" stroke-width="4" fill="none" stroke-linecap="round"/>
<g transform="translate(232 322)">${S.walls.slice(0,5).map((x,i,a)=>`<g transform="rotate(${(i-(a.length-1)/2)*19})"><rect x="-17" y="-116" width="34" height="124" rx="4" fill="${x.base}" stroke="#2A1A10" stroke-opacity=".35"/><rect x="-17" y="-116" width="34" height="14" rx="4" fill="${x.accent}"/></g>`).join('')}<circle r="6" fill="#5A4632"/></g>
<path d="M76 262q10 74 64 70l80-6" stroke="#EFE6D4" stroke-width="34" fill="none" stroke-linecap="round"/><ellipse cx="226" cy="324" rx="19" ry="15" fill="#EDB992"/></svg>`;

const frontSvg=()=>{const n=[...S.name].length;return `<svg viewBox="0 0 560 360" role="img" aria-label="${esc(S.name)} 가게 앞 그림"><ellipse cx="280" cy="344" rx="262" ry="10" fill="#000" opacity=".3"/>
<rect x="34" y="24" width="492" height="318" fill="#E9DCC4"/><rect x="24" y="14" width="512" height="18" fill="#8E5A3A"/><rect x="62" y="50" width="436" height="62" rx="4" fill="#2A1A10"/>
<text x="280" y="93" text-anchor="middle" font-size="36" fill="#FBF2E6" style="font-family:'Gothic A1','Malgun Gothic',sans-serif;font-weight:900"${n>9?' textLength="400" lengthAdjust="spacingAndGlyphs"':''}>${esc(S.name)}</text>
<path d="M54 128h452l18 38H36z" fill="#B4553A"/>${Array.from({length:9},(_,i)=>`<path d="M${36+i*54.2} 166q27 22 54.2 0z" fill="${i%2?'#B4553A':'#F3E7D0'}"/>`).join('')}
<rect x="62" y="188" width="280" height="138" fill="#A9CDDC" stroke="#5A3A26" stroke-width="8"/>${S.walls.slice(0,6).map((x,i)=>`<g transform="translate(${84+i*42} 212)"><rect width="30" height="92" rx="3" fill="${x.base}" stroke="#2A1A10" stroke-opacity=".3"/><ellipse cx="15" rx="15" ry="6" fill="#F4EEE0"/></g>`).join('')}<path d="M66 192h70L70 300z" fill="#fff" opacity=".22"/>
<rect x="378" y="186" width="120" height="156" fill="#35576B"/><rect x="394" y="202" width="88" height="82" fill="#A9CDDC"/><circle cx="392" cy="298" r="6" fill="#E9C36A"/></svg>`};

const KEY_C='room-plan';
const th0=byId(S.themes,S.start);
let pick={theme:th0.id,wall:byId(S.walls,th0.wall).id,floor:byId(S.floors,th0.floor).id,size:byId(S.sizes,S.initialSize).id,scope:byId(S.scopes,S.initialScope).id,night:false};
let touched=false;
try{const o=JSON.parse(sessionStorage.getItem(KEY_C)||'null');if(o){touched=true;
for(const [key,list] of [['theme',S.themes],['wall',S.walls],['floor',S.floors],['size',S.sizes],['scope',S.scopes]])if(list.some(x=>x.id===o[key]))pick[key]=o[key];
pick.night=!!o.night;pick.ownWall=!!o.ownWall;pick.ownFloor=!!o.ownFloor}}catch{}
const save=()=>{touched=true;try{sessionStorage.setItem(KEY_C,JSON.stringify(pick))}catch{}};

const lum=c=>{const v=c.map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const inkFor=()=>{
let c=[1,3,5].map(i=>parseInt(byId(S.walls,pick.wall).base.slice(i,i+2),16));
if(pick.night)c=c.map((v,i)=>v*(.2+.8*[92,70,100][i]/255));
const L=lum(c),light=(lum([255,248,236])+.05)/(L+.05),dark=(L+.05)/(lum([28,14,8])+.05);
document.body.classList.toggle('dimwall',light>dark);
};

const paper=(animate)=>{
const box=$('walls'),layer=document.createElement('div');
layer.style.backgroundImage=wallPaint(byId(S.walls,pick.wall));
box.append(layer);
const done=()=>{while(box.firstChild&&box.firstChild!==layer&&layer.isConnected)box.firstChild.remove()};
if(!animate||still.matches||!layer.animate){done();inkFor();return}
layer.className='rolling';
layer.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],{duration:600,easing:'cubic-bezier(.45,.05,.35,1)'}).onfinish=()=>{layer.className='';done()};
const roll=document.createElement('i');roll.className='roll';box.append(roll);
roll.animate([{top:'0px'},{top:G.line+'px'}],{duration:600,easing:'cubic-bezier(.45,.05,.35,1)'}).onfinish=()=>roll.remove();
setTimeout(inkFor,160);
};

const calc=()=>{
const w=byId(S.walls,pick.wall),f=byId(S.floors,pick.floor),z=byId(S.sizes,pick.size),sc=byId(S.scopes,pick.scope);
const useW=sc.id!=='floor',useF=sc.id!=='wall';
const total=Math.round(((useW?w.rate:0)+(useF?f.rate:0))*z.pyeong/10000)*10000;
const days=(useW?z.wallDays+w.addDays:0)+(useF?z.floorDays+f.addDays:0);
return {w,f,z,sc,total,days,useW,useF};
};
const press=(id,attr,val)=>$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset[attr]===val));
const update=()=>{
const {w,f,z,sc,total,days,useW,useF}=calc();
press('wallBtns','wall',pick.wall);press('floorBtns','floor',pick.floor);press('wallRates','wall',pick.wall);press('floorRates','floor',pick.floor);press('sizeBtns','size',pick.size);press('scopeBtns','scope',pick.scope);press('themes','theme',pick.theme);
$('total').textContent=won(total);
$('days').textContent=`공사 ${days}일`;
$('wallLbl').textContent=`벽지 ${w.name}${useW?'':' (금액 제외)'}`;
$('floorLbl').textContent=`바닥 ${f.name}${useF?'':' (금액 제외)'}`;
$('light').setAttribute('aria-pressed',pick.night);$('lightName').textContent=pick.night?'저녁':'낮';
$('light').setAttribute('aria-label',`조명 바꾸기, 지금 ${pick.night?'저녁':'낮'}`);
document.body.classList.toggle('night',pick.night);
$('room').setAttribute('aria-label',`${w.name} 벽지와 ${f.name}을 깐 ${pick.night?'저녁':'낮'}의 거실 그림`);
};

document.title=S.name;
document.querySelector('.logo').classList.toggle('long',[...S.name].length>7);
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
$('priceNote').textContent=$('priceNote2').textContent=S.priceNote;
$('photoNote').textContent=S.photoNote||'';
$('wallRates').innerHTML=S.walls.map(w=>`<li><button type="button" data-wall="${w.id}"><i></i><span class="r-name">${esc(w.name)}</span><span class="r-price">평당 ${won(w.rate)}</span><span class="r-note">${esc(w.note)}</span></button></li>`).join('');
$('wallRates').querySelectorAll('i').forEach((e,i)=>e.style.backgroundImage=wallPaint(S.walls[i]));
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="화면 색 ${esc(t.name)}" title="${esc(t.name)}"><i style="background:${byId(S.walls,t.wall).base}"></i></button>`).join('');
const mid=(S.walls.length-1)/2;
$('wallBtns').innerHTML=S.walls.map((w,i)=>`<button type="button" data-wall="${w.id}" aria-label="${esc(w.name)}" style="--r:${((i-mid)*2.6).toFixed(1)}deg;--y:${(Math.abs(i-mid)**2*1.3).toFixed(1)}px"><i></i><span>${esc(w.short)}</span></button>`).join('');
$('wallBtns').querySelectorAll('i').forEach((e,i)=>e.style.backgroundImage=wallPaint(S.walls[i]));
const chip=f=>`<svg viewBox="0 0 64 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${floorShapes(f,-32,32,0,40,f.kind==='tile'?14:17).map(s=>poly(s.p.map(([x,y])=>[x+32,y]),`fill="${s.c}" stroke="${f.line}" stroke-width=".8"`)).join('')}</svg>`;
$('floorBtns').innerHTML=S.floors.map(f=>`<button type="button" data-floor="${f.id}">${chip(f)}<span>${esc(f.name)}</span></button>`).join('');
$('floorRates').innerHTML=S.floors.map(f=>`<li><button type="button" data-floor="${f.id}">${chip(f)}<span class="r-name">${esc(f.name)}</span><span class="r-note">${esc(f.note)}</span><span class="r-price">평당 ${won(f.rate)}</span></button></li>`).join('');
$('stepList').innerHTML=S.steps.map(t=>`<li><div class="mini"><div class="draw"></div>${photo(t.image,t.title)}</div><div class="step-text"><b>${esc(t.day)}</b><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></li>`).join('');
$('before').innerHTML=roomArt(false)+photo(S.compare.beforeImage,'시공 전');
$('after').innerHTML='<div id="afterDraw"></div>'+photo(S.compare.afterImage,'시공 후');
$('leaderArt').innerHTML=leaderSvg()+photo(S.leader.image,S.leader.name);
$('leaderBio').innerHTML=`<p class="role">${esc(S.leader.role)}</p><h2>${esc(S.leader.name)}</h2><p>${esc(S.leader.bio)}</p>`;
$('front').innerHTML=frontSvg();
$('sizeBtns').innerHTML=S.sizes.map(z=>`<button type="button" data-size="${z.id}">${esc(z.name)}</button>`).join('');
$('scopeBtns').innerHTML=S.scopes.map(s=>`<button type="button" data-scope="${s.id}">${esc(s.name)}</button>`).join('');

const paintFloor=()=>{$('floorG').innerHTML=floorSvg(byId(S.floors,pick.floor))};
const on=(id,attr,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest(`[data-${attr}]`);if(b)fn(b.dataset[attr])});
const chooseWall=v=>{const changed=v!==pick.wall,was=pick.scope;pick.wall=v;pick.ownWall=true;if(was==='floor')pick.scope='both';save();update();apply(was!==pick.scope);if(changed){paper(true);later()}};
const chooseFloor=v=>{const changed=v!==pick.floor,was=pick.scope;pick.floor=v;pick.ownFloor=true;if(was==='wall')pick.scope='both';save();update();apply(was!==pick.scope);if(changed){paintFloor();later()}};
on('wallBtns','wall',chooseWall);on('floorBtns','floor',chooseFloor);
on('wallRates','wall',chooseWall);on('floorRates','floor',chooseFloor);
on('sizeBtns','size',v=>{pick.size=v;save();update();apply(false)});
on('scopeBtns','scope',v=>{pick.scope=v;save();update();apply(true)});
$('light').addEventListener('click',()=>{pick.night=!pick.night;save();update();inkFor();apply(false)});

const paintTheme=id=>{
const t=byId(S.themes,id);
pick.theme=t.id;if(!pick.ownWall)pick.wall=byId(S.walls,t.wall).id;if(!pick.ownFloor)pick.floor=byId(S.floors,t.floor).id;
document.body.dataset.d=t.id;update();paper(false);if(G)paintFloor();later();
};
window.paintShop=paintTheme;
on('themes','theme',v=>{paintTheme(v);save()});

const form=$('form'),KEY='shop-ask',kinds=['도배','바닥','도배와 바닥','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i===2?' checked':''}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const line=()=>{const {w,f,z,total,days,useW,useF,sc}=calc();return `[공사 문의] ${z.name} ${sc.kind}${useW?' / 벽지 '+w.name:''}${useF?' / 바닥 '+f.name:''} / 예상 ${won(total)}, ${days}일`};
const hidden=()=>{const {w,f,z,sc,total,days,useW,useF}=calc();
$('f-size').value=z.name;$('f-scope').value=sc.kind;$('f-wall').value=useW?w.name:'해당 없음';$('f-floor').value=useF?f.name:'해당 없음';$('f-won').value=won(total);$('f-days').value=`${days}일`;
$('slip').innerHTML=`<div class="slip-art">${useW?'<i class="s-wall"></i>':''}${useF?chip(f):''}</div><p><strong>${esc(z.name)} ${esc(sc.kind)}</strong>${useW?`<span>벽지 ${esc(w.name)}</span>`:''}${useF?`<span>바닥 ${esc(f.name)}</span>`:''}<b>${won(total)} · 공사 ${days}일</b></p>`;
const sw=$('slip').querySelector('.s-wall');if(sw)sw.style.backgroundImage=wallPaint(w)};
const syncText=()=>{const ta=$('f-text'),rest=ta.value.replace(/^\[공사 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');ta.value=rest?`${line()}\n\n${rest}`:line();keep()};
const apply=kindToo=>{hidden();if(kindToo)setKind(calc().sc.kind);syncText()};
document.body.dataset.d=pick.theme;
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);}catch{}
update();hidden();if(touched)syncText();
build();paper(false);paintStory();
guard(document);note();
$('cta').addEventListener('click',()=>{save();apply(true)});
const cmp=$('cmpRange'),slide=v=>{v=Math.max(0,Math.min(100,+v));cmp.value=v;$('cmpBox').style.setProperty('--cut',v+'%');cmp.setAttribute('aria-valuetext',`전 ${v}%, 후 ${100-v}%`);document.querySelectorAll('[data-cut]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cut===v))};
cmp.addEventListener('input',()=>slide(cmp.value));
document.querySelectorAll('[data-cut]').forEach(b=>b.addEventListener('click',()=>slide(b.dataset.cut)));
slide(50);
let raf=0;
const rebuild=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(build)};
addEventListener('resize',rebuild);
if(document.fonts)document.fonts.ready.then(rebuild);

const header=document.querySelector('header'),onScroll=()=>header.classList.toggle('solid',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const nav=$('nav'),more=$('more'),menu=open=>{nav.classList.toggle('on',open);more.setAttribute('aria-expanded',open);more.textContent=open?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';keep()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);keep()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
