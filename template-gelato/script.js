{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const byId=(list,id)=>list.find(x=>x.id===id);
const flavor=id=>byId(S.flavors,id);
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let uid=0;

const seeded=key=>{let h=2166136261;for(const c of key)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296}};
const f1=n=>n.toFixed(1);

const blob=(r,x,y,s,n)=>{let d='';for(let i=0;i<n;i++){const a=i/n*6.283,k=s*(.6+r()*.6);d+=(i?'L':'M')+f1(x+Math.cos(a)*k)+' '+f1(y+Math.sin(a)*k*.8)}return d+'Z'};
const spot=r=>{for(;;){const x=r()*220-110,y=r()*150-88;if((x*x)/(110*110)+((y+6)*(y+6))/(86*86)<1)return[x,y]}};

const bits=(f,r)=>{
const [a,b,c]=f.bit;let o='';
const each=(n,fn)=>{for(let i=0;i<n;i++){const[x,y]=spot(r);o+=fn(x,y,i)}};
const chunk=(x,y,s,col,n)=>`<path d="${blob(r,x+1.5,y+2,s,n)}" fill="${f.dark}" opacity=".55"/><path d="${blob(r,x,y,s,n)}" fill="${col}"/>`;
if(f.bits==='bean')each(90,(x,y)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.7+r()*1.3)}" fill="${r()>.5?a:b}" opacity=".85"/>`);
if(f.bits==='sesame')each(150,(x,y)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(1+r()*2)}" ry="${f1(.8+r())}" transform="rotate(${Math.round(r()*180)} ${f1(x)} ${f1(y)})" fill="${r()>.4?a:b}"/>`);
if(f.bits==='seed'){each(12,(x,y)=>chunk(x,y,5+r()*6,a,8));each(46,(x,y)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="1.6" ry="2.4" transform="rotate(${Math.round(r()*120-60)} ${f1(x)} ${f1(y)})" fill="${b}" stroke="${a}" stroke-width=".8"/>`)}
if(f.bits==='chip')each(30,(x,y)=>chunk(x,y,3+r()*8,r()>.5?a:b,4));
if(f.bits==='nut'){each(26,(x,y,i)=>chunk(x,y,4+r()*7,i%3===0?b:a,6));each(36,(x,y)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1+r()*1.8)}" fill="${c}"/>`)}
if(f.bits==='cookie'){each(17,(x,y)=>{const s=6+r()*9;return chunk(x,y,s,a,7)+`<circle cx="${f1(x-s*.2)}" cy="${f1(y-s*.2)}" r="${f1(s*.18)}" fill="${b}"/>`});each(50,(x,y)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.8+r()*1.8)}" fill="${b}"/>`)}
if(f.bits==='fiber')each(34,(x,y,i)=>`<path d="M${f1(x)} ${f1(y)}q${f1(6+r()*8)} ${f1(-5-r()*5)} ${f1(16+r()*14)} ${f1(r()*5)}" fill="none" stroke="${i%2?a:b}" stroke-width="${f1(1.5+r()*3)}" stroke-linecap="round" opacity=".75"/>`);
if(f.bits==='swirl')o+=[['M-112 8C-70 -34 -30 24 16 -8S84 -50 114 -22',13],['M-84 -52C-52 -34 -34 -80 8 -66S52 -44 80 -66',7],['M-96 40C-60 16 -30 56 10 34S78 14 100 36',8]].map(([d,w])=>`<path d="${d}" fill="none" stroke="${a}" stroke-width="${w}" stroke-linecap="round" opacity=".88"/><path d="${d}" transform="translate(-1 -3)" fill="none" stroke="${b}" stroke-width="${f1(w*.35)}" stroke-linecap="round"/>`).join('');
return o};

const DOME='M-110 32C-128 14-124-16-108-36C-100-70-70-90-36-92C-14-104 30-102 50-90C86-84 106-62 108-34C126-18 130 14 112 34C122 50 106 62 90 54C84 68 62 70 52 58C42 58 40 84 27 86C13 87 16 64 5 62C-12 72-34 70-44 58C-58 70-82 66-88 52C-106 62-126 48-110 32Z';
const SKIRT='M-114 30C-102 16-86 32-70 24C-54 14-42 36-22 28C-4 18 12 38 30 28C48 18 62 36 78 26C92 18 106 22 116 32C122 50 106 62 90 54C84 68 62 70 52 58C42 58 40 84 27 86C13 87 16 64 5 62C-12 72-34 70-44 58C-58 70-82 66-88 52C-106 62-126 48-114 30Z';

const flip=d=>{let i=0;return d.replace(/([MC])([^MCZ]+)/g,(m,c,body)=>c+body.match(/-?\d+/g).map(v=>i++%2?v:-v).join(' '))};
const scoopArt=(id,v)=>{
const f=flavor(id),n='s',seed=v*29+7,r=seeded(id+seed);
const m=v%2,dome=m?flip(DOME):DOME,skirt=m?flip(SKIRT):SKIRT;
let lips='',folds='';
for(let x=-104;x<80;x+=62){const a=x+r()*14,w=28+r()*26,y=30+r()*12;lips+=`M${f1(a)} ${f1(y)}c${f1(w*.3)} ${f1(-4-r()*9)} ${f1(w*.6)} ${f1(2+r()*9)} ${f1(w)} ${f1(r()*8-4)}`;folds+=`M${f1(a+r()*24)} ${f1(y+14+r()*8)}c${f1(w*.25)} ${f1(-4-r()*7)} ${f1(w*.5)} ${f1(3+r()*6)} ${f1(w*.8)} ${f1(r()*6-3)}`}
let ridges='';
[[-56,-58,70],[-6,-72,54],[46,-50,62],[-78,-10,50],[-22,-22,96],[58,-2,52],[14,12,74],[-50,26,46]].forEach(([x,y,w],i)=>{
x+=r()*18-9;y+=r()*14-7;
const d=`M${f1(x-w/2)} ${f1(y+w*.18)}C${f1(x-w*.3)} ${f1(y-w*.28)} ${f1(x+w*.16)} ${f1(y-w*.34)} ${f1(x+w/2)} ${f1(y+w*.02)}`;
const lip=`${d}C${f1(x+w*.18)} ${f1(y-w*.16)} ${f1(x-w*.2)} ${f1(y-w*.12)} ${f1(x-w/2)} ${f1(y+w*.18)}Z`;
ridges+=`<path d="${d}" transform="translate(3 8)" fill="none" stroke="${f.dark}" stroke-width="${9+i%3*2}" stroke-linecap="round" opacity=".5" filter="url(#soft2)"/><path d="${lip}" fill="${f.light}" opacity=".85" stroke="${f.light}" stroke-width="2" stroke-linejoin="round"/>`});
let crumbs='';for(let i=0;i<60;i++){const[x,y]=spot(r);crumbs+=`<path d="${blob(r,x,y,1.6+r()*3.4,5)}" fill="${r()>.5?f.light:f.dark}" opacity=".5"/>`}
return `<defs><radialGradient id="${n}g" gradientUnits="userSpaceOnUse" cx="-44" cy="-60" r="205"><stop offset="0" stop-color="${f.light}"/><stop offset=".42" stop-color="${f.color}"/><stop offset="1" stop-color="${f.dark}"/></radialGradient><clipPath id="${n}c"><path d="${dome}"/></clipPath>
<filter id="${n}r" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".05 .085" numOctaves="3" seed="${seed+3}" result="g"/><feDiffuseLighting in="g" surfaceScale="4" diffuseConstant=".68" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting><feBlend in="l" in2="d" mode="soft-light" result="m"/><feComposite in="m" in2="d" operator="in"/></filter></defs>
<ellipse cx="8" cy="72" rx="98" ry="18" fill="#2a0d05" opacity=".34" filter="url(#soft8)"/>
<g transform="scale(1.08 1.04)"><g filter="url(#${n}r)"><path d="${dome}" fill="url(#${n}g)"/>
<g clip-path="url(#${n}c)">${crumbs}${ridges}${bits(f,r)}
<ellipse cx="54" cy="56" rx="112" ry="44" fill="${f.dark}" opacity=".45" filter="url(#soft8)"/>
<path d="${skirt}" transform="translate(0 -9)" fill="${f.dark}" opacity=".75" filter="url(#soft2)"/>
<path d="${skirt}" fill="url(#${n}g)"/>
<path d="${lips}" fill="none" stroke="${f.light}" stroke-width="6" stroke-linecap="round" opacity=".75"/>
<path d="${folds}" fill="none" stroke="${f.dark}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
<ellipse cx="-54" cy="-58" rx="30" ry="14" transform="rotate(-32 -54 -58)" fill="#fff" opacity=".35" filter="url(#soft8)"/>
<path d="M-88 -40C-82 -56-72 -68-56 -74" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/></g></g></g>`};

const softDefs='<filter id="soft8" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter><filter id="soft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>';
const baked=new Map();
const bake=(id,v)=>{
const key=id+v;
if(!baked.has(key))baked.set(key,new Promise(done=>{
const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -128 320 256" width="640" height="512"><defs>${softDefs}</defs>${scoopArt(id,v)}</svg>`);
const img=new Image();
img.onload=()=>{try{const c=document.createElement('canvas');c.width=640;c.height=512;c.getContext('2d').drawImage(img,0,0,640,512);done(c.toDataURL())}catch{done(src)}};
img.onerror=()=>done(src);
img.src=src}));
return baked.get(key)};
const scoopNode=(id,v)=>{
const f=flavor(id),m=v%2;
return `<path class="hit" transform="scale(1.08 1.04)" d="${m?flip(DOME):DOME}" fill="transparent"/><path class="drip" transform="scale(${m?-1.08:1.08} 1.04)" d="M-70 44C-68 70-72 92-62 94C-52 94-56 68-50 44ZM66 46C68 64 64 78 72 80C81 80 78 62 82 46Z" fill="${f.color}"/><image x="-160" y="-128" width="320" height="256"/>`};

const grid=(x0,y0,x1,y1,step,w,color,op)=>{let d='';const h=y1-y0;for(let x=x0-h;x<x1+h;x+=step)d+=`M${x} ${y0}l${h} ${h}M${x} ${y0}l${-h} ${h}`;return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" opacity="${op}"/>`};

const holderBack=`<ellipse cx="236" cy="614" rx="112" ry="13" fill="#2a0d05" opacity=".34" filter="url(#soft8)"/><path d="M148 604C148 592 292 592 292 604V610C292 624 148 624 148 610Z" fill="url(#steel)"/><ellipse cx="220" cy="603" rx="72" ry="10" fill="#EDF1F3"/><path d="M160 602L172 520H184L176 602ZM280 602L268 520H256L264 602Z" fill="url(#steel)"/>`;
const holderFront=(y,rx)=>`<path d="M${220-rx} ${y}a${rx} 13 0 0 0 ${rx*2} 0" fill="none" stroke="url(#steel)" stroke-width="11" stroke-linecap="round"/><path d="M${224-rx} ${y+1}a${rx-4} 12 0 0 0 ${rx*2-8} 0" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8" transform="translate(0 -3)"/>`;

const coneArt=()=>{
const body='M118 418L322 418L229 594Q220 608 211 594Z';
return `${holderBack}<path d="M${220-52} 522a52 13 0 0 1 104 0" fill="none" stroke="#7E8A92" stroke-width="9"/>
<clipPath id="coneClip"><path d="${body}"/></clipPath><path d="${body}" fill="#D99A4E"/><g clip-path="url(#coneClip)">${grid(110,452,330,610,26,6,'#8A4E16',.55)}<g transform="translate(-2 -3)">${grid(110,452,330,610,26,2,'#FFDFA6',.9)}</g><rect x="110" y="410" width="220" height="200" fill="url(#side)"/><ellipse cx="220" cy="428" rx="120" ry="30" fill="#3a1b05" opacity=".35" filter="url(#soft8)"/></g>
<path d="M112 408Q220 436 328 408L319 450Q220 478 121 450Z" fill="#E5AC61"/><path d="M116 426Q220 454 324 426M119 440Q220 468 321 440" fill="none" stroke="#9A5A1E" stroke-width="3" opacity=".7"/><path d="M112 408Q220 436 328 408L319 450Q220 478 121 450Z" fill="url(#side)"/>
${holderFront(522,52)}`};

const waffleArt=()=>{
const body='M98 414Q220 444 342 414C318 470 262 540 231 596Q220 612 211 596C186 540 122 470 98 414Z';
return `${holderBack}<path d="M162 524a58 13 0 0 1 116 0" fill="none" stroke="#7E8A92" stroke-width="9"/>
<clipPath id="wafClip"><path d="${body}"/></clipPath><path d="${body}" fill="#C27A2E"/><g clip-path="url(#wafClip)">${grid(90,400,350,612,42,10,'#73380B',.62)}<g transform="translate(-3 -5)">${grid(90,400,350,612,42,3,'#F7C372',.95)}</g><rect x="90" y="400" width="260" height="212" fill="url(#side)"/><path d="M340 416C290 470 214 500 190 556" fill="none" stroke="#6B330A" stroke-width="5" opacity=".75"/><path d="M350 424C300 480 224 508 198 566L250 590L350 470Z" fill="#D08A3C" opacity=".35"/><ellipse cx="220" cy="434" rx="130" ry="28" fill="#3a1b05" opacity=".35" filter="url(#soft8)"/></g>
<path d="M98 414Q220 444 342 414" fill="none" stroke="#E7A552" stroke-width="10" stroke-linecap="round"/><path d="M100 412Q220 440 340 412" fill="none" stroke="#FFD595" stroke-width="3"/>
${holderFront(524,58)}`};

const cupArt=()=>{
const body='M104 418L336 418L307 590Q305 602 290 604Q220 616 150 604Q135 602 133 590Z';
let bands='';for(let i=0;i<7;i++)bands+=`<path d="M${104+i*37} 414h19L${146+i*24.6} 620h-13Z" fill="var(--cup)"/>`;
return `<ellipse cx="238" cy="608" rx="120" ry="15" fill="#2a0d05" opacity=".36" filter="url(#soft8)"/>
<clipPath id="cupClip"><path d="${body}"/></clipPath><path d="${body}" fill="#FFFAF3"/><g clip-path="url(#cupClip)">${bands}<rect x="100" y="410" width="240" height="210" fill="url(#side)"/><ellipse cx="220" cy="436" rx="124" ry="22" fill="#3a1b05" opacity=".25" filter="url(#soft8)"/></g>
<path d="M102 418Q220 446 338 418" fill="none" stroke="#FFFDF9" stroke-width="12" stroke-linecap="round"/><path d="M106 425Q220 451 334 425" fill="none" stroke="#8b6a55" stroke-width="2" opacity=".5"/>
<circle cx="220" cy="522" r="42" fill="#FFFAF3" stroke="var(--cup)" stroke-width="4"/><g fill="var(--cup)"><circle cx="220" cy="501" r="12"/><circle cx="220" cy="523" r="12"/><circle cx="220" cy="545" r="12"/></g>`};

const topArt={
syrup:()=>`<path d="M-72-58C-52-98 40-112 80-66C92-52 88-36 80-36C70-36 76-54 62-54C52-54 58-6 44-4C30-2 40-52 24-56C10-60 14-30 2-30C-10-30-4-60-20-58C-34-56-28 10-42 12C-58 14-46-46-60-46C-68-46-78-44-72-58Z" fill="#4A2011"/><path d="M-72-58C-52-98 40-112 80-66C92-52 88-36 80-36C70-36 76-54 62-54C52-54 58-6 44-4C30-2 40-52 24-56C10-60 14-30 2-30C-10-30-4-60-20-58C-34-56-28 10-42 12C-58 14-46-46-60-46C-68-46-78-44-72-58Z" fill="url(#syrup)"/><path d="M-52-74C-30-92 10-98 42-86" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/><path d="M-43-8v10M45-24v10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`,
stick:()=>`<g transform="translate(46 -72) rotate(34)"><rect x="-11" y="-72" width="22" height="100" rx="5" fill="#4A2313"/><path d="M-11-58l22 12M-11-36l22 12M-11-14l22 12M-11 8l22 12" stroke="#8A4F2E" stroke-width="6"/><rect x="-7" y="-68" width="4" height="90" rx="2" fill="#fff" opacity=".35"/><ellipse cy="-72" rx="11" ry="4" fill="#C9914F"/></g><path d="M22-66q14 14 40 4" fill="none" stroke="#2a0d05" stroke-width="6" stroke-linecap="round" opacity=".3"/>`,
nuts:()=>{const r=seeded('nuts');let o='';for(let i=0;i<34;i++){const a=r()*2-1,x=a*80,y=-86+a*a*42+r()*30,s=4+r()*6;o+=`<path d="${blob(r,x+2,y+3,s,6)}" fill="#3a1b05" opacity=".35"/><path d="${blob(r,x,y,s,6)}" fill="${['#C98F4E','#E8C185','#9C6230','#8FA548'][i%4]}"/><circle cx="${f1(x-s*.25)}" cy="${f1(y-s*.3)}" r="${f1(s*.2)}" fill="#fff" opacity=".55"/>`}return o}
};

const Y=i=>370-i*112;
const svg=$('stack');
svg.innerHTML=`<defs><filter id="soft8" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter><filter id="soft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
<linearGradient id="side" x1="0" x2="1"><stop offset="0" stop-color="#3a1b05" stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1b05" stop-opacity=".48"/></linearGradient>
<linearGradient id="steel" gradientUnits="userSpaceOnUse" x1="150" x2="290" y1="0" y2="0"><stop offset="0" stop-color="#8C989F"/><stop offset=".25" stop-color="#F5F8F9"/><stop offset=".55" stop-color="#AAB5BB"/><stop offset=".8" stop-color="#E3E9EC"/><stop offset="1" stop-color="#6F7B83"/></linearGradient>
<linearGradient id="syrup" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B86A28" stop-opacity=".75"/><stop offset=".5" stop-color="#6A2E12" stop-opacity=".2"/><stop offset="1" stop-color="#1e0a03" stop-opacity=".5"/></linearGradient></defs>
<g id="vessel"></g><g id="ghost"><path d="${DOME}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 10" stroke-linecap="round"/><path d="M-22-6h44M0-28v44" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/></g><g id="scoops"></g><g id="tops"></g>`;

const KEY_C='gelato-plan';
const places=[{id:'here',name:'가게에서'},{id:'go',name:'포장'}];
let themeId=byId(S.themes,S.start)?S.start:S.themes[0].id;
let stack=S.initialScoops.filter(flavor).slice(0,S.scoopPrices.length).map(id=>({id,k:++uid}));
let container=byId(S.containers,S.initialContainer)?S.initialContainer:S.containers[0].id;
let toppings=[],place='here',pack=S.packs[0].id,touched=false;
const MAX=S.scoopPrices.length;

try{
const o=JSON.parse(sessionStorage.getItem(KEY_C)||'null');
if(o){
if(byId(S.themes,o.themeId))themeId=o.themeId;
if(Array.isArray(o.scoops))stack=o.scoops.filter(flavor).slice(0,MAX).map(id=>({id,k:++uid}));
if(byId(S.containers,o.container))container=o.container;
if(Array.isArray(o.toppings))toppings=o.toppings.filter(id=>byId(S.toppings,id));
if(byId(places,o.place))place=o.place;
if(byId(S.packs,o.pack))pack=o.pack;
touched=!!o.touched;
}
}catch{}
const savePlan=()=>{try{sessionStorage.setItem(KEY_C,JSON.stringify({themeId,scoops:stack.map(s=>s.id),container,toppings,place,pack,touched}))}catch{}};

const calc=()=>{
const n=stack.length;
let total=n?S.scoopPrices[n-1]+stack.reduce((s,x)=>s+flavor(x.id).price,0):0;
if(n){total+=byId(S.containers,container).price+S.toppings.filter(t=>toppings.includes(t.id)).reduce((s,t)=>s+t.price,0);if(place==='go')total+=byId(S.packs,pack).price}
const al=new Set(n?[...stack.flatMap(x=>flavor(x.id).allergens),...byId(S.containers,container).allergens,...S.toppings.filter(t=>toppings.includes(t.id)).flatMap(t=>t.allergens)]:[]);
return {n,total,al}};

const nodes=new Map();
let vesselShown='';
const drawStack=fresh=>{
if(vesselShown!==container){vesselShown=container;$('vessel').innerHTML=container==='cup'?cupArt():container==='waffle'?waffleArt():coneArt()}
for(const [k,g] of nodes)if(!stack.some(s=>s.k===k)){g.remove();nodes.delete(k)}
stack.forEach((s,i)=>{
let g=nodes.get(s.k);
if(!g){
g=document.createElementNS('http://www.w3.org/2000/svg','g');
g.setAttribute('class','scoop');g.setAttribute('tabindex','0');g.setAttribute('role','button');g.dataset.k=s.k;
g.innerHTML=`<g class="body">${scoopNode(s.id,s.k%6)}</g>`;
const body=g.firstChild,drop=fresh===s.k;
if(drop)body.style.opacity=0;
bake(s.id,s.k%6).then(url=>{body.querySelector('image').setAttribute('href',url);if(drop){body.style.opacity='';body.classList.add('drop')}});
nodes.set(s.k,g);
const next=stack.slice(i+1).map(x=>nodes.get(x.k)).find(Boolean);
$('scoops').insertBefore(g,next||null)}
g.style.transform=`translate(220px,${Y(i)}px)`;
g.setAttribute('aria-label',`${flavor(s.id).name} 덩이 빼기, 아래에서 ${i+1}번째`)});
$('ghost').style.transform=`translate(220px,${Y(stack.length)}px)`;
$('ghost').style.display=stack.length<MAX?'':'none';
$('tops').style.transform=`translate(220px,${Y(Math.max(0,stack.length-1))}px)`;
S.toppings.forEach(t=>{
let g=$('tops').querySelector(`[data-t="${t.id}"]`);
const on=stack.length>0&&toppings.includes(t.id)&&topArt[t.id];
if(on&&!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.dataset.t=t.id;g.innerHTML=topArt[t.id]();const order=['syrup','stick','nuts'];const after=order.slice(order.indexOf(t.id)+1).map(id=>$('tops').querySelector(`[data-t="${id}"]`)).find(Boolean);$('tops').insertBefore(g,after||null)}
if(!on&&g)g.remove()})};

const press=(box,attr,test)=>document.querySelectorAll(`#${box} button`).forEach(b=>b.setAttribute('aria-pressed',test(b.dataset[attr])));
const updateUI=fresh=>{
const {n,total,al}=calc();
drawStack(fresh);
const stripes=document.querySelectorAll('.awning i');
stripes.forEach((e,i)=>{const s=stack[stripes.length-1-i];e.classList.toggle('has',!!s);if(s){e.style.setProperty('--tint',flavor(s.id).tint);e.style.setProperty('--shade',flavor(s.id).shade)}});
$('picked').innerHTML=Array.from({length:MAX},(_,j)=>{const i=MAX-1-j,s=stack[i];if(!s)return `<li><span class="empty">빈 자리</span></li>`;const f=flavor(s.id);return `<li><button type="button" data-k="${s.k}" aria-label="${esc(f.name)} 빼기"><i style="background:${f.color}"></i><span>${esc(f.name)}</span>${f.price?`<small>+${won(f.price)}</small>`:''}<em aria-hidden="true">빼기</em></button></li>`}).join('');
$('count').textContent=n?`${n}덩이 합계`:'맛을 골라 주세요';
$('total').textContent=won(total);
$('allergens').innerHTML=S.allergens.map(a=>`<li class="${al.has(a.id)?'on':''}">${esc(a.name)}<span class="sr">${al.has(a.id)?' 들어 있음':' 없음'}</span></li>`).join('');
press('containers','id',v=>v===container);
press('toppings','id',v=>toppings.includes(v));
press('places','id',v=>v===place);
press('packs','id',v=>place==='go'&&Number(v)===pack);
press('themes','theme',v=>v===themeId);
$('packGroup').classList.toggle('off',place!=='go');
$('packGroup').querySelectorAll('button').forEach(b=>b.disabled=place!=='go');
document.querySelectorAll('#flavors button').forEach(b=>{const c=stack.filter(s=>s.id===b.dataset.id).length;b.classList.toggle('in',c>0);b.querySelector('.n').textContent=c||''});
syncForm();
savePlan()};

let hush;
const say=t=>{$('say').textContent=t;clearTimeout(hush);hush=setTimeout(()=>$('say').textContent='',3500)};
const add=id=>{
touch();
let msg=`${flavor(id).name} 한 덩이 올렸습니다`;
if(stack.length>=MAX){const top=stack.pop();msg=`가득 차서 맨 위를 바꿨습니다: ${flavor(id).name}`}
const k=++uid;stack.push({id,k});updateUI(k);say(msg)};
const remove=k=>{
const i=stack.findIndex(s=>s.k===k);if(i<0)return;
const [s]=stack.splice(i,1);touch();updateUI();say(`${flavor(s.id).name} 덩이를 뺐습니다`)};

const tub=(f,i)=>{
const r=seeded('tub'+f.id),kind=i%4;let o='',dots='';
const groove=(d,w)=>`<path d="${d}" transform="translate(0 4)" fill="none" stroke="${f.dark}" stroke-width="${w+2}" stroke-linecap="round" opacity=".48"/><path d="${d}" fill="none" stroke="${f.light}" stroke-width="${w}" stroke-linecap="round"/>`;
if(kind===0)for(let j=0;j<4;j++){const y=20+j*14+r()*5,a=6+r()*10,m=44+r()*34;o+=groove(`M10 ${y}C28 ${y-a-4} ${m-18} ${y+a-4} ${m} ${y-4}S96 ${y-a-4} 112 ${y-2}`,4)}
if(kind===1)for(let j=0;j<6;j++){const x=-20+j*27+r()*6;o+=groove(`M${x} 74Q${x+8} 36 ${x+44} 4`,6)}
if(kind===2){let d='M62 38';for(let j=1;j<54;j++){const a=j*.36,k=j*.95;d+='L'+f1(62+Math.cos(a)*k*1.35)+' '+f1(38+Math.sin(a)*k*.8)}o+=groove(d,4)}
if(kind===3)[[34,26],[76,22],[54,50],[94,48],[22,56]].forEach(([x,y])=>{x+=r()*8-4;o+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="19" ry="13" fill="${f.dark}" opacity=".42"/><ellipse cx="${f1(x+2)}" cy="${f1(y+3)}" rx="15" ry="9" fill="${f.color}"/>`+groove(`M${f1(x-14)} ${f1(y+9)}Q${f1(x)} ${f1(y+18)} ${f1(x+15)} ${f1(y+6)}`,3)});
for(let j=0;j<20;j++){const x=16+r()*90,y=14+r()*48,c=f.bit[j%f.bit.length];dots+=`<path d="${blob(r,x,y,f.bits==='sesame'||f.bits==='bean'?1.6:3.6,6)}" fill="${c}"/>`}
return `<svg viewBox="0 0 122 76" aria-hidden="true"><rect x="1" y="1" width="120" height="74" rx="14" fill="#DCE3E7"/><rect x="5" y="5" width="112" height="66" rx="11" fill="#6B767D"/><clipPath id="t-${f.id}"><rect x="8" y="8" width="106" height="61" rx="9"/></clipPath><g clip-path="url(#t-${f.id})"><rect width="122" height="76" fill="${f.color}"/>${o}${dots}<path d="M8 8H114V18C80 12 40 12 14 22V69H8Z" fill="#000" opacity=".2"/></g></svg>`};

const pan=f=>{
const r=seeded('pan'+f.id),left=Math.max(0,Math.min(100,f.left)),top=148-left*.92;
let surf=`M24 ${top}`,dots='';
for(let x=24;x<216;x+=32)surf+=`q16 ${f1(-7-r()*9)} 32 ${f1(r()*4-2)}`;
for(let i=0;i<left*.5;i++){const x=34+r()*172,y=top+4+r()*(150-top-8);dots+=`<path d="${blob(r,x,y,f.bits==='sesame'||f.bits==='bean'?1.8:4,6)}" fill="${f.bit[i%f.bit.length]}"/>`}
return `<svg viewBox="0 0 240 180" role="img" aria-label="${esc(f.name)} 통, 남은 양 ${left}퍼센트"><ellipse cx="120" cy="164" rx="112" ry="10" fill="#000" opacity=".3"/><path d="M14 44L40 24H200L226 44Z" fill="#8C989F"/><path d="M28 43L46 29H194L212 43Z" fill="#4E5A61"/>
<clipPath id="p-${f.id}"><path d="M20 46H220L206 160Q205 164 200 164H40Q35 164 34 160Z"/></clipPath><path d="M20 46H220L206 160Q205 164 200 164H40Q35 164 34 160Z" fill="#EEF4F6"/>
<g clip-path="url(#p-${f.id})"><path d="${surf}V170H20Z" fill="${f.color}"/><path d="${surf}" transform="translate(0 9)" fill="none" stroke="${f.light}" stroke-width="8"/><path d="${surf}" transform="translate(0 20)" fill="none" stroke="${f.dark}" stroke-width="5" opacity=".4"/>${dots}<rect x="160" y="46" width="70" height="120" fill="#000" opacity=".16"/><path d="M42 46L58 46L66 164H54Z" fill="#fff" opacity=".45"/><path d="M66 46H71L78 164H74Z" fill="#fff" opacity=".35"/></g>
<rect x="12" y="40" width="216" height="11" rx="5" fill="#E4EAED"/><rect x="12" y="47" width="216" height="4" rx="2" fill="#8C989F"/></svg>`};

const ball=(x,y,c,dark,light)=>`<path d="M${x-30} ${y+10}C${x-36} ${y-14} ${x-18} ${y-28} ${x} ${y-28}S${x+36} ${y-14} ${x+30} ${y+10}q-4 10 -11 6q-3 10 -12 5q-4 9 -11 3q-6 8 -13 1q-8 4 -12-4q-12 3-11-11Z" fill="${c}"/><path d="M${x-28} ${y+8}q9-7 18 0t19 0t19-2" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M${x-20} ${y-10}q6-11 17-12" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round"/>`;
const mini=(ids,label)=>{
let o='';ids.forEach((id,i)=>{const f=flavor(id),y=112-i*30;o+=ball(50,y,f.color,f.dark,f.light)});
return `<svg viewBox="8 20 84 158" role="img" aria-label="${esc(label)}"><path d="M25 122H75L52 174Q50 177 48 174Z" fill="#DB9D51"/><path d="M31 126L60 158M43 126L65 148M69 126L40 158M57 126L35 148" stroke="#8A4E16" stroke-width="2.5" opacity=".6"/><path d="M22 118H78L74 128H26Z" fill="#E9B46C"/>${o}</svg>`};

const stepArt=i=>{
const a=[
'<path d="M46 30h28v18l12 18v48a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6V66l12-18Z" fill="#fff"/><rect x="44" y="20" width="32" height="12" rx="3" fill="#C8274A"/><path d="M34 76h52v30H34Z" fill="#8EC9F0"/><path d="M42 68v46" stroke="#DCEFFB" stroke-width="5" stroke-linecap="round"/>',
'<path d="M24 58h72v34a18 18 0 0 1-18 18H42a18 18 0 0 1-18-18Z" fill="#B9C4CA"/><rect x="18" y="52" width="84" height="10" rx="5" fill="#E7EDF0"/><path d="M8 66h16v10H8zM96 66h16v10H96z" fill="#7D8A92"/><path d="M44 40q-8-9 0-18M62 40q-8-9 0-18M80 40q-8-9 0-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M42 128q-8-12 4-16q0 8 8 6q4 8-12 10M70 128q-8-12 4-16q0 8 8 6q4 8-12 10" fill="#FF7A1F"/>',
'<rect x="30" y="14" width="60" height="112" rx="10" fill="#EDF3F6"/><path d="M30 56h60" stroke="#9BAAB3" stroke-width="4"/><path d="M40 28v18M40 68v30" stroke="#7D8A92" stroke-width="6" stroke-linecap="round"/><circle cx="68" cy="96" r="17" fill="#2F6FB5"/><path d="M68 83v26M57 90l22 13M79 90l-22 13" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
'<rect x="26" y="40" width="68" height="84" rx="10" fill="#B9C4CA"/><path d="M40 18h40l-6 22H46Z" fill="#E7EDF0"/><circle cx="60" cy="70" r="20" fill="#48545B"/><path d="M60 56a14 14 0 1 1-13 18" fill="none" stroke="#FFF3C8" stroke-width="7" stroke-linecap="round"/><path d="M46 104h28v12H46Z" fill="#48545B"/><path d="M54 112q6 10 0 16h14q-8-8-2-16Z" fill="#F4889B"/>',
'<path d="M14 66h92l-9 52a6 6 0 0 1-6 5H29a6 6 0 0 1-6-5Z" fill="#E7EDF0"/><path d="M20 68q10-22 24-10q10-20 28-6q18-10 28 16Z" fill="#B9CD7C"/><path d="M34 62q10-10 20-2M62 56q10-6 20 4" fill="none" stroke="#DFEBB0" stroke-width="5" stroke-linecap="round"/><rect x="10" y="64" width="100" height="9" rx="4" fill="#8C989F"/><rect x="36" y="86" width="48" height="24" rx="4" fill="#fff"/><path d="M44 95h32M44 102h22" stroke="#6A0D20" stroke-width="3" stroke-linecap="round"/>'];
return `<svg viewBox="0 0 120 140" aria-hidden="true">${a[i%a.length]}</svg>`};

const iceBox=grams=>{
const n=Math.max(1,Math.round(grams/300));let o='';
for(let i=0;i<n;i++){const x=58+i*(n>3?250/n:86),y=152;o+=`<path d="M${x} ${y}l14-16h58l-14 16Z" fill="#fff"/><path d="M${x+58} ${y}l14-16v36l-14 18Z" fill="#9CC3E0"/><rect x="${x}" y="${y}" width="58" height="38" fill="#D5ECFA"/><path d="M${x+10} ${y+9}l14 8M${x+32} ${y+22}l15 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M${x+18} ${y-20}q-16-16 2-30t0-30M${x+48} ${y-24}q16-14 0-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`}
return `<svg viewBox="0 0 400 270" role="img" aria-label="보냉 상자 안의 드라이아이스 ${grams}그램"><ellipse cx="200" cy="254" rx="180" ry="12" fill="#000" opacity=".3"/><path d="M36 118L70 68H352L364 118Z" fill="#8FA6B5"/><path d="M50 114L78 76H342L350 114Z" fill="#3D5566"/>${o}<path d="M28 168H372L356 244Q354 252 344 252H56Q46 252 44 244Z" fill="#F4F8FA"/><path d="M28 168H372L368 190H32Z" fill="#C9D6DE"/><rect x="160" y="202" width="80" height="30" rx="6" fill="#C8274A"/><circle cx="182" cy="217" r="7" fill="#fff"/><circle cx="200" cy="217" r="7" fill="#fff"/><circle cx="218" cy="217" r="7" fill="#fff"/></svg>`};

const makerArt=()=>`<svg viewBox="0 0 420 460" role="img" aria-label="아이스크림을 푸고 있는 ${esc(S.maker.name)} 그림"><circle cx="210" cy="232" r="196" fill="var(--card)"/><ellipse cx="210" cy="430" rx="176" ry="16" fill="#000" opacity=".18"/>
<path d="M90 428C92 300 130 248 208 248S326 300 330 428Z" fill="#fff"/><path d="M150 290H270L288 428H132Z" fill="var(--cup)"/><path d="M164 254L156 292M254 254L266 292" stroke="var(--cup)" stroke-width="12" stroke-linecap="round"/><rect x="176" y="340" width="68" height="40" rx="8" fill="#000" opacity=".16"/>
<rect x="186" y="208" width="46" height="48" fill="#E0AD8C"/><ellipse cx="208" cy="162" rx="62" ry="70" fill="#F4CBA9"/><path d="M140 176C124 80 190 66 230 76C286 84 292 140 280 196C272 170 270 148 260 130C226 148 180 146 156 132C148 146 144 160 140 176Z" fill="#35241E"/><path d="M142 110C146 54 270 50 278 112Q210 90 142 110Z" fill="#fff"/><path d="M142 104Q210 84 278 106V122Q210 100 142 122Z" fill="var(--cup)"/>
<path d="M176 166q9-8 18 0M224 166q9-8 18 0" fill="none" stroke="#35241E" stroke-width="5" stroke-linecap="round"/><path d="M188 200q20 16 40 0" fill="none" stroke="#8C3B36" stroke-width="5" stroke-linecap="round"/><circle cx="170" cy="190" r="11" fill="#F29C92" opacity=".55"/><circle cx="248" cy="190" r="11" fill="#F29C92" opacity=".55"/>
<path d="M112 320C96 372 128 392 180 374" fill="none" stroke="#fff" stroke-width="38" stroke-linecap="round"/><circle cx="186" cy="372" r="19" fill="#F4CBA9"/><path d="M308 320C330 366 312 390 268 384" fill="none" stroke="#fff" stroke-width="38" stroke-linecap="round"/><circle cx="262" cy="383" r="19" fill="#F4CBA9"/>
<path d="M186 372L122 298" stroke="#8C989F" stroke-width="12" stroke-linecap="round"/><g transform="translate(112 278) scale(1.1)">${ball(0,0,'#F4889B','#C94A66','#FFC1CB')}</g><path d="M222 392h92l-12 40h-68Z" fill="#E7EDF0"/><path d="M230 394q12-24 30-10q18-18 44 10Z" fill="#B9CD7C"/></svg>`;

const frontArt=()=>{
let aw='';for(let i=0;i<10;i++){const x=50+i*54;aw+=`<path d="M${x+6} 130H${x+60}L${x+54} 196a27 20 0 0 1-54 0Z" fill="${i%2?'#FFFDF8':'var(--cup)'}"/>`}
const size=Math.min(52,440/Math.max(1,[...S.name].length));
return `<svg viewBox="0 0 640 460" role="img" aria-label="${esc(S.name)} 가게 앞모습"><ellipse cx="320" cy="440" rx="300" ry="14" fill="#000" opacity=".2"/><rect x="60" y="40" width="520" height="398" fill="var(--card)" stroke="var(--ink)" stroke-width="4"/><rect x="110" y="54" width="420" height="66" rx="33" fill="var(--ink)"/><text x="320" y="88" text-anchor="middle" dominant-baseline="central" font-size="${size}" style="font-family:'Bagel Fat One','Malgun Gothic',sans-serif;fill:var(--bg)">${esc(S.name)}</text>
<rect x="90" y="190" width="310" height="200" fill="#BFE3EE" stroke="var(--ink)" stroke-width="6"/><path d="M130 190H180L110 390H90V320Z" fill="#fff" opacity=".5"/><rect x="104" y="300" width="282" height="74" rx="8" fill="#E7EDF0"/><path d="M112 318h52v26h-52z" fill="#F4889B"/><path d="M168 318h52v26h-52z" fill="#F8E6AE"/><path d="M224 318h52v26h-52z" fill="#B9CD7C"/><path d="M280 318h52v26h-52z" fill="#7A4A34"/><path d="M336 318h42v26h-42z" fill="#AE9BD6"/>
<rect x="426" y="210" width="126" height="228" fill="var(--cup)" stroke="var(--ink)" stroke-width="5"/><rect x="442" y="228" width="94" height="112" rx="47" fill="#BFE3EE"/><circle cx="442" cy="366" r="7" fill="#FFF3C8"/>${aw}<rect x="50" y="122" width="548" height="12" rx="6" fill="var(--ink)"/>
<g transform="translate(64 340)"><path d="M10 98L2 46h38L32 98Z" fill="#B9743A"/><path d="M20 52C4 30 6 4 22 0C40 8 38 34 22 52ZM18 52C2 50-10 36-8 22C10 22 18 34 18 52Z" fill="#3E8A5C"/></g></svg>`};

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
if([...S.name].length>6)document.body.classList.add('longname');
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
const buttons=(list,attr)=>list.map(x=>`<button type="button" data-${attr}="${x.id}" aria-pressed="false"><span>${esc(x.name)}</span>${x.price?`<small>+${x.price.toLocaleString('ko-KR')}</small>`:''}</button>`).join('');
$('containers').innerHTML=buttons(S.containers,'id');
$('toppings').innerHTML=buttons(S.toppings,'id');
$('places').innerHTML=buttons(places,'id');
$('packs').innerHTML=buttons(S.packs,'id');
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-pressed="false" aria-label="${esc(t.name)} 색" title="${esc(t.name)}"><i></i></button>`).join('');
$('flavors').innerHTML=S.flavors.map((f,i)=>`<button type="button" data-id="${f.id}" aria-label="${esc(f.name)} 올리기">${tub(f,i)}<span>${esc(f.name)}</span><b class="n"></b></button>`).join('');

const flavorNames=()=>stack.map(x=>flavor(x.id).name).join(', ');
const pickedNames=(list,ids)=>list.filter(x=>ids.includes(x.id)).map(x=>x.name).join(', ');
const orderInfo=()=>{
const {n,total,al}=calc(),c=byId(S.containers,container),p=byId(S.packs,pack);
return {n,total,scoops:n?flavorNames():'고른 맛 없음',vessel:c.name,top:pickedNames(S.toppings,toppings)||'없음',place:place==='go'?`포장, 드라이아이스 ${p.name}`:'가게에서',al:S.allergens.filter(a=>al.has(a.id)).map(a=>a.name).join(', ')||'없음'}};
const summary=()=>{const o=orderInfo();return o.n?`[고른 것] ${o.scoops} (아래부터) / ${o.vessel} / 토핑 ${o.top} / ${o.place} / 합계 ${won(o.total)}`:''};
const syncText=()=>{
const ta=$('f-text');
const rest=ta.value.replace(/^\[고른 것\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=summary();
ta.value=line?(rest?`${line}\n\n${rest}`:`${line}\n`):rest;
save()};
const syncForm=()=>{
const o=orderInfo();
$('f-scoops').value=o.scoops;$('f-vessel').value=o.vessel;$('f-top').value=o.top;$('f-pack').value=o.place;$('f-al').value=o.al;$('f-won').value=won(o.total);
$('slipArt').innerHTML=mini(stack.map(x=>x.id),'고른 '+o.scoops);
$('slip').innerHTML=`<strong>${won(o.total)}</strong><dl><dt>맛(아래부터)</dt><dd>${esc(o.scoops)}</dd><dt>담는 곳</dt><dd>${esc(o.vessel)}</dd><dt>올리는 것</dt><dd>${esc(o.top)}</dd><dt>드시는 곳</dt><dd>${esc(o.place)}</dd><dt>알레르기</dt><dd>${esc(o.al)}</dd></dl>`;
if(touched)syncText()};
const touch=()=>{touched=true};

const paint=id=>{themeId=(byId(S.themes,id)||S.themes[0]).id;document.body.dataset.d=themeId;updateUI()};
window.paintShop=paint;

const on=(box,fn)=>$(box).addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!b.disabled)fn(b.dataset)});
on('themes',d=>paint(d.theme));
on('flavors',d=>add(d.id));
on('picked',d=>{remove(Number(d.k));$('picked').querySelector('button')?.focus()});
on('containers',d=>{container=d.id;touch();updateUI()});
on('toppings',d=>{touch();toppings=toppings.includes(d.id)?toppings.filter(x=>x!==d.id):[...toppings,d.id];updateUI()});
on('places',d=>{place=d.id;touch();updateUI()});
on('packs',d=>{pack=Number(d.id);touch();updateUI()});
svg.addEventListener('click',e=>{const g=e.target.closest?.('.scoop');if(g)remove(Number(g.dataset.k))});
svg.addEventListener('keydown',e=>{
if(e.ctrlKey||e.altKey||e.metaKey)return;
const g=e.target.closest?.('.scoop');
if(g&&['Enter',' ','Delete','Backspace'].includes(e.key)){e.preventDefault();remove(Number(g.dataset.k));(svg.querySelector('.scoop')||$('flavors').querySelector('button')).focus()}});

let idle;
const wake=()=>{svg.classList.remove('melt');clearTimeout(idle);if(!calm.matches)idle=setTimeout(()=>svg.classList.add('melt'),30000)};
['pointerdown','keydown','pointermove','scroll'].forEach(t=>addEventListener(t,wake,{passive:true}));
wake();

const nav=$('nav'),more=$('more'),menu=v=>{nav.classList.toggle('on',v);more.setAttribute('aria-expanded',v);more.textContent=v?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

$('tubList').innerHTML=S.flavors.map((f,i)=>`<li class="${f.image?'photo':''}"><div class="pic">${f.image?`<img src="${esc(f.image)}" alt="${esc(f.name)}" data-i="${i}">`:pan(f)}</div><h3>${esc(f.name)}</h3><p>${esc(f.ingredients)}</p><div class="left"><span>남은 양 ${f.left}%</span><i><b style="width:${f.left}%;background:${f.color}"></b></i></div><button type="button" data-id="${f.id}">위 콘에 올리기</button></li>`).join('');
$('tubList').querySelectorAll('img').forEach(img=>{
const fall=()=>{const li=img.closest('li');li.classList.remove('photo');img.parentElement.innerHTML=pan(S.flavors[img.dataset.i])};
img.addEventListener('error',fall,{once:true})});
$('tubList').addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b)return;add(b.dataset.id);$('top').scrollIntoView();$('flavors').querySelector(`[data-id="${b.dataset.id}"]`)?.focus({preventScroll:true})});
$('caseTitle').textContent=S.case.title;$('caseNote').textContent=S.case.note;

const sample=S.flavors.map(f=>f.id);
$('priceStacks').innerHTML=S.scoopPrices.map((p,i)=>`<li>${mini(Array.from({length:i+1},(_,j)=>sample[(j*3+1)%sample.length]),`${i+1}덩이 그림`)}<b>${i+1}덩이</b><strong>${won(p)}</strong></li>`).join('');
$('priceNote').textContent=S.priceNote;
const plus=n=>n?'+'+won(n):'추가 없음';
const flavorExtra=S.flavors.filter(f=>f.price).map(f=>[f.name+' 맛',f.price]);
$('priceList').innerHTML=[['맛 추가 금액',flavorExtra],['담는 곳',S.containers.map(c=>[c.name,c.price])],['올리는 것',S.toppings.map(t=>[t.name,t.price])],['드라이아이스',S.packs.map(p=>[p.name,p.price])]].filter(g=>g[1].length).map(([t,rows])=>`<div><h3>${t}</h3><ul>${rows.map(([n,p])=>`<li><span>${esc(n)}</span><span>${plus(p)}</span></li>`).join('')}</ul></div>`).join('');

$('steps').innerHTML=S.making.map((m,i)=>`<li>${stepArt(i)}<time>${esc(m.time)}</time><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></li>`).join('');

const range=$('minutes'),maxMin=Math.max(...S.packs.map(p=>p.id))*60;
range.max=maxMin;range.value=Math.min(60,maxMin);
const packFor=m=>S.packs.find(p=>p.id*60>=m)||S.packs[S.packs.length-1];
const showPack=()=>{
const m=Number(range.value),p=packFor(m),h=Math.floor(m/60),r=m%60;
const label=h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`;
$('minLabel').textContent=label;range.setAttribute('aria-valuetext',label);
$('grams').textContent=`${p.dryIce.toLocaleString('ko-KR')}g`;
$('packPrice').textContent=p.price?`포장 추가 ${won(p.price)}`:'추가 금액 없음';
$('iceArt').innerHTML=iceBox(p.dryIce)};
range.addEventListener('input',showPack);
$('usePack').addEventListener('click',()=>{place='go';pack=packFor(Number(range.value)).id;touch();updateUI();$('packSay').textContent=`포장, 드라이아이스 ${byId(S.packs,pack).name}으로 골랐습니다. 합계 ${won(calc().total)}`});
showPack();

$('makerArt').innerHTML=S.maker.image?`<img src="${esc(S.maker.image)}" alt="${esc(S.maker.name)}">`:makerArt();
$('makerArt').querySelector('img')?.addEventListener('error',()=>{$('makerArt').innerHTML=makerArt()},{once:true});
$('makerRole').textContent=S.maker.role;$('makerName').textContent=S.maker.name;$('makerBio').textContent=S.maker.bio;
$('front').innerHTML=frontArt();

const form=$('form'),KEY='gelato-ask',kinds=S.kinds,result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" name="종류" value="${esc(k)}"${i?'':' checked'}>${esc(k)}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}}
try{
const old=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}
$('orderGo').addEventListener('click',()=>{touch();syncText();savePlan()});

document.body.dataset.d=themeId;
updateUI();

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
