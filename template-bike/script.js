{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);

const KEY_C='bike-plan';
const find=(list,id)=>list.find(x=>x.id===id)||list[0];
const groups=[
{key:'saddle',label:'안장',list:S.saddles,side:'l'},
{key:'color',label:'뼈대 색',list:S.colors,side:'l'},
{key:'wheel',label:'바퀴',list:S.wheels,side:'l'},
{key:'bar',label:'손잡이',list:S.bars,side:'r'},
{key:'extras',label:'더할 것',list:S.extras,side:'r'}
];
const pick={...S.start_pick,extras:[...S.start_pick.extras]};
for(const g of groups)if(g.key==='extras')pick.extras=pick.extras.filter(i=>g.list.some(x=>x.id===i));else pick[g.key]=find(g.list,pick[g.key]).id;
let tall=S.height.start,themeId=find(S.themes,S.start).id,tab='color',touched=false,repair=S.repairs[0]?S.repairs[0].id:'',repairOn=false,ready=false;
try{
const o=JSON.parse(sessionStorage.getItem(KEY_C)||'null');
if(o){
for(const g of groups)if(g.key!=='extras'&&g.list.some(x=>x.id===o[g.key]))pick[g.key]=o[g.key];
if(Array.isArray(o.extras))pick.extras=o.extras.filter(i=>S.extras.some(e=>e.id===i));
if(o.tall>=S.height.min&&o.tall<=S.height.max)tall=o.tall;
if(S.themes.some(t=>t.id===o.theme))themeId=o.theme;
touched=!!o.touched;
if(S.repairs.some(x=>x.id===o.repair)){repair=o.repair;repairOn=!!o.repairOn}
}
}catch{}

const R=190,RA=[200,400],FA=[800,400],BB=[445,438];
const f=n=>Math.round(n*10)/10;
const P=p=>`${f(p[0])} ${f(p[1])}`;
const add=(p,x,y)=>[p[0]+x,p[1]+y];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const toward=(a,b,d)=>mix(a,b,d/Math.hypot(b[0]-a[0],b[1]-a[1]));
const sizeOf=h=>S.sizes.find(s=>h>=s.from&&h<=s.to)||(h<S.sizes[0].from?S.sizes[0]:S.sizes[S.sizes.length-1]);

const geo=()=>{
const i=S.sizes.indexOf(sizeOf(tall)),k=S.sizes.length>1?i/(S.sizes.length-1):.5;
const seatLen=238+k*92,headLen=54+k*66,dir=[-.292,-.956];
const st=add(BB,dir[0]*seatLen,dir[1]*seatLen);
const hb=[730,194],ht=add(hb,-.31*headLen,-.951*headLen);
const sh=(tall*.45*.883)*5.7;
const sd=add(BB,dir[0]*sh,dir[1]*sh);
const stemTop=add(ht,-9,-28),clamp=add(stemTop,48,-8);
const bk=[Math.min(ht[0]+46,752),Math.min(ht[1]+2,112)];
const tt=toward(st,BB,16),th=mix(ht,hb,.2);
return {st,hb,ht,sd,stemTop,clamp,bk,tt,th};
};

const tube=(a,b,w,extra='')=>{
const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
let n=[-(b[1]-a[1])/L,(b[0]-a[0])/L];
if(n[1]>0||(n[1]===0&&n[0]>0))n=[-n[0],-n[1]];
const off=(d)=>`M${P(add(a,n[0]*d,n[1]*d))} L${P(add(b,n[0]*d,n[1]*d))}`;
return `<path d="M${P(a)} L${P(b)}" class="rim-line" stroke-width="${w+5}"/><path d="M${P(a)} L${P(b)}" class="paint" stroke-width="${w}"${extra}/><path d="${off(-w*.27)}" stroke="#000" stroke-opacity=".28" stroke-width="${w*.36}"/><path d="${off(w*.2)}" stroke="#fff" stroke-opacity=".55" stroke-width="${w*.2}"/>`;
};
const metal=(d,w)=>`<path d="${d}" fill="none" stroke="#17181c" stroke-width="${w+3}"/><path d="${d}" fill="none" stroke="#b9bec6" stroke-width="${w}"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${f(w*.3)}"/>`;

const tireW={road:13,city:24,trail:36};
const wheelSvg=(c,type)=>{
const [x,y]=c,w=tireW[type]||24,rt=R-w/2,rim=R-w-7,n=28;
let sp='';
for(let i=0;i<n;i++){
const a=i/n*Math.PI*2,h=a+(i%2?1.15:-1.15);
sp+=`M${f(x+Math.cos(h)*17)} ${f(y+Math.sin(h)*17)}L${f(x+Math.cos(a)*(rim-4))} ${f(y+Math.sin(a)*(rim-4))}`;
}
const knob=type==='trail'?`<circle cx="${x}" cy="${y}" r="${R-4}" fill="none" stroke="#15161a" stroke-width="8" stroke-dasharray="11 9"/>`:'';
const body=type==='trail'?`<circle cx="${x}" cy="${y}" r="${R-7-(w-8)/2}" fill="none" stroke="#1c1d22" stroke-width="${w-8}"/>`:`<circle cx="${x}" cy="${y}" r="${rt}" fill="none" stroke="#1c1d22" stroke-width="${w}"/>`;
const wall=type==='city'?`<circle cx="${x}" cy="${y}" r="${R-w+6}" fill="none" stroke="#c99a5c" stroke-width="7"/>`:'';
return `${knob}${body}${wall}<circle cx="${x}" cy="${y}" r="${R-w*.45}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="3"/>
<circle cx="${x}" cy="${y}" r="${rim}" fill="none" stroke="#c3c8cf" stroke-width="13"/><circle cx="${x}" cy="${y}" r="${rim+6}" fill="none" stroke="#202126" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${rim-7}" fill="none" stroke="#202126" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${rim+1}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.5"/>
<path d="${sp}" stroke="#2a2b31" stroke-width="3.2" fill="none"/><path d="${sp}" stroke="#d9dde3" stroke-width="1.4" fill="none"/>
<path d="M${x} ${y-rim+6}v17" stroke="#17181c" stroke-width="5"/><rect x="${x-6}" y="${y+rim-48}" width="12" height="28" rx="3" fill="#ffb21c" stroke="#17181c" stroke-width="2"/>
<circle cx="${x}" cy="${y}" r="21" fill="#8c929b" stroke="#17181c" stroke-width="3"/><circle cx="${x-4}" cy="${y-4}" r="9" fill="#e4e7ec"/><circle cx="${x}" cy="${y}" r="6" fill="#2a2b31"/>`;
};

const cogPath=(c,r,n,d)=>{
let p='';
for(let i=0;i<n;i++){
const a=i/n*Math.PI*2,s=Math.PI*2/n;
[[a,r-d],[a+s*.3,r],[a+s*.55,r],[a+s*.82,r-d]].forEach(([t,q],j)=>p+=`${i||j?'L':'M'}${f(c[0]+Math.cos(t)*q)} ${f(c[1]+Math.sin(t)*q)}`);
}
return p+'Z';
};
const ringSvg=()=>{
let holes='';
for(let i=0;i<5;i++){const a=i/5*Math.PI*2-.3;holes+=`<circle cx="${f(BB[0]+Math.cos(a)*28)}" cy="${f(BB[1]+Math.sin(a)*28)}" r="11" fill="#3b3e46"/>`}
return `<path d="${cogPath(BB,57,38,7)}" fill="#c7ccd3" stroke="#17181c" stroke-width="2.5"/><circle cx="${BB[0]}" cy="${BB[1]}" r="44" fill="#9aa0a9"/>${holes}<circle cx="${BB[0]}" cy="${BB[1]}" r="44" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`;
};
const crank=(to)=>metal(`M${P(BB)} L${P(to)}`,13)+`<rect x="${to[0]-28}" y="${to[1]-8}" width="56" height="17" rx="4" fill="#23242a" stroke="#000" stroke-width="2"/><path d="M${to[0]-22} ${to[1]-2}h44" stroke="#8a8f99" stroke-width="3" stroke-dasharray="6 5"/><circle cx="${to[0]}" cy="${to[1]}" r="6" fill="#cfd3da"/>`;
const chainD=`M${RA[0]} ${RA[1]-26} L${BB[0]} ${BB[1]-54} A54 54 0 0 1 ${BB[0]} ${BB[1]+54} L${RA[0]} ${RA[1]+26} A26 26 0 0 1 ${RA[0]} ${RA[1]-26}Z`;

const frameSvg=g=>{
const drop=[776,330];
const fork=`M${P(add(g.hb,4,10))} C ${f(g.hb[0]+28)} ${f(g.hb[1]+92)} ${drop[0]-8} ${drop[1]} ${FA[0]} ${FA[1]}`;
return `<g fill="none" stroke-linecap="round">
${tube(RA,g.tt,11)}${tube(RA,BB,13)}
<path d="${fork}" class="rim-line" stroke-width="22"/><path d="${fork}" class="paint" stroke-width="17"/><path d="${fork}" stroke="#fff" stroke-opacity=".45" stroke-width="4" transform="translate(4 -1)"/>
${tube(BB,g.st,25)}${tube(g.tt,g.th,21)}${tube(BB,mix(g.hb,g.ht,.18),30)}${tube(add(g.hb,3,9),add(g.ht,-2,-6),34)}
<path d="M${P(add(g.hb,-8,9))} L${P(add(g.hb,15,2))}" stroke="#d7dbe1" stroke-width="7"/><path d="M${P(add(g.ht,-14,-3))} L${P(add(g.ht,10,-10))}" stroke="#d7dbe1" stroke-width="8"/>
<circle cx="${BB[0]}" cy="${BB[1]}" r="23" class="paint-fill"/><circle cx="${BB[0]}" cy="${BB[1]}" r="23" fill="none" class="rim-line" stroke-width="3"/>
</g>`;
};

const brakeAt=(axle,to,r)=>{const p=toward(axle,to,r);return `<g transform="translate(${P(p)})"><path d="M-9-13 C14-16 20 6 8 20 L-2 16 C8 4 4-4-9-3Z" fill="#c4c9d0" stroke="#17181c" stroke-width="3"/><rect x="-7" y="14" width="18" height="8" rx="2" fill="#17181c"/><circle r="5" fill="#17181c"/></g>`};
const cableSvg=g=>{
const lv=add(g.clamp,12,8),rb=toward(RA,g.tt,188),fb=toward(FA,g.hb,188);
return `<g fill="none" stroke="#17181c" stroke-width="3.6" stroke-linecap="round">
<path d="M${P(lv)} C ${f(g.ht[0]+80)} ${f(g.ht[1]-44)} ${f(g.ht[0]-6)} ${f(g.ht[1]-22)} ${P(add(g.th,-18,-6))} L ${P(add(g.tt,26,-4))} C ${f(g.tt[0]-10)} ${f(g.tt[1]-6)} ${f(rb[0]+40)} ${f(rb[1]-40)} ${P(add(rb,4,-10))}"/>
<path d="M${P(lv)} C ${f(g.ht[0]+110)} ${f(g.ht[1]+10)} ${f(g.hb[0]+66)} ${f(g.hb[1]-18)} ${P(add(fb,6,-8))}"/></g>${brakeAt(RA,g.tt,185)}${brakeAt(FA,g.hb,185)}`;
};

const saddleSvg=g=>{
const [x,y]=g.sd,post=metal(`M${P(add(g.st,2,8))} L${f(x+5)} ${f(y+18)}`,13);
const clampR=`<path d="M${P(add(g.st,-4,-4))} L${P(add(g.st,3,16))}" stroke="#17181c" stroke-width="31"/>`;
if(pick.saddle==='spring')return `${post}${clampR}<g transform="translate(${P(g.sd)})"><path d="M-44 14q14 5 0 10q-14 5 0 10M-22 14q14 5 0 10q-14 5 0 10" fill="none" stroke="#d5d9df" stroke-width="5"/><path d="M-52 36H30" stroke="#8c929b" stroke-width="6"/><path d="M-66-4 C-70-30-34-34-6-20 C16-10 46-14 66-8 C80-4 74 9 56 9 C28 10 14 8-4 14 C-30 24-63 20-66-4Z" fill="url(#leather)" stroke="#2c140a" stroke-width="3.5"/><path d="M-58-6 C-56-24-30-24-8-12 C14-2 40-6 62-3" fill="none" stroke="#f0c690" stroke-width="2" stroke-dasharray="5 4"/><path d="M-52-18C-42-25-28-23-16-18" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/><circle cx="-50" cy="5" r="3.5" fill="#e8c46a"/><circle cx="-34" cy="9" r="3.5" fill="#e8c46a"/></g>`;
return `${post}${clampR}<g transform="translate(${P(g.sd)})"><path d="M-30 14 C-6 24 28 22 48 7" fill="none" stroke="#b9bec6" stroke-width="5"/><path d="M-58-10 C-48-18-28-14-8-8 C20-2 52-8 76-6 C86-5 86 6 72 7 C40 9 18 10-2 14 C-28 20-56 12-58-10Z" fill="url(#leather)" stroke="#2c140a" stroke-width="3.5"/><path d="M-51-7 C-38-8-22-4-6-1 C22 4 52-1 76-1" fill="none" stroke="#f0c690" stroke-width="2" stroke-dasharray="5 4"/><path d="M-46-11C-36-12-24-9-14-7" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><circle cx="-44" cy="3" r="3" fill="#e8c46a"/></g>`;
};

const barPath=g=>{
const c=g.clamp;
if(pick.bar==='drop')return {tube:`M${P(c)} C${f(c[0]+36)} ${f(c[1]-6)} ${f(c[0]+64)} ${f(c[1]+2)} ${f(c[0]+56)} ${f(c[1]+34)} C${f(c[0]+50)} ${f(c[1]+62)} ${f(c[0]+22)} ${f(c[1]+66)} ${f(c[0]-6)} ${f(c[1]+60)}`,grip:`M${P(add(c,30,63))} L${P(add(c,-10,59))}`,lever:`M${P(add(c,46,0))} q22 8 18 46`,hand:add(c,30,-2)};
if(pick.bar==='high')return {tube:`M${P(c)} C${f(c[0]+30)} ${f(c[1]-10)} ${f(c[0]+16)} ${f(c[1]-58)} ${f(c[0]-4)} ${f(c[1]-66)} L${f(c[0]-46)} ${f(c[1]-62)}`,grip:`M${P(add(c,-28,-64))} L${P(add(c,-70,-60))}`,lever:`M${P(add(c,-10,-60))} q4 26 -30 30`,hand:add(c,6,-50)};
return {tube:`M${P(c)} C${f(c[0]+12)} ${f(c[1]-10)} ${f(c[0]+2)} ${f(c[1]-20)} ${f(c[0]-30)} ${f(c[1]-18)}`,grip:`M${P(add(c,-10,-20))} L${P(add(c,-56,-15))}`,lever:`M${P(add(c,4,-12))} q18 14 -6 38`,hand:add(c,-20,-18)};
};
const barSvg=g=>{
const b=barPath(g);
return `<g fill="none" stroke-linecap="round">${metal(`M${P(g.ht)} L${P(g.stemTop)} L${P(g.clamp)}`,14)}${metal(b.tube,11)}<path d="${b.lever}" stroke="#17181c" stroke-width="8"/><path d="${b.grip}" stroke="#3a1d10" stroke-width="22"/><path d="${b.grip}" stroke="#8a5432" stroke-width="16"/><path d="${b.grip}" stroke="#f0c690" stroke-width="2.5" stroke-dasharray="3 6" transform="translate(0 -4)"/><circle cx="${f(g.clamp[0])}" cy="${f(g.clamp[1])}" r="13" fill="#3b3e46" stroke="#17181c" stroke-width="3"/><circle cx="${f(g.clamp[0]-22)}" cy="${f(g.clamp[1]+1)}" r="10" fill="#e4c15c" stroke="#17181c" stroke-width="3"/></g>`;
};

const has=id=>pick.extras.includes(id);
const basketD=g=>{const [x,y]=g.bk;return `M${x} ${y} L${x+142} ${y} L${x+124} ${y+76} Q${x+122} ${y+82} ${x+114} ${y+82} L${x+26} ${y+82} Q${x+18} ${y+82} ${x+16} ${y+76}Z`};
const basketSvg=g=>{
if(!has('basket'))return '';
const [x,y]=g.bk;
let weave='';
for(let i=1;i<9;i++)weave+=`M${x+i*15.8} ${y} L${x+16+i*12.2} ${y+82}`;
return `${metal(`M${x+30} ${y+80} L${P(g.hb)}`,6)}<path d="${basketD(g)}" fill="#b9793a" stroke="#2c140a" stroke-width="4"/><path d="${basketD(g)}" fill="url(#shade)"/><path d="${weave}" stroke="#5d3414" stroke-width="4"/><path d="M${x+4} ${y+22}H${x+137}M${x+9} ${y+42}H${x+132}M${x+13} ${y+62}H${x+128}" stroke="#e9b974" stroke-width="7" stroke-dasharray="14 9"/><rect x="${x-6}" y="${y-8}" width="154" height="14" rx="7" fill="#d79a55" stroke="#2c140a" stroke-width="3.5"/>`;
};
const rackSvg=g=>{
if(!has('rack'))return '';
const seat=toward(BB,g.st,238);
return `${metal(`M70 187 L${RA[0]} ${RA[1]} L188 187 M300 187 L${P(seat)}`,7)}${metal('M54 187 H310',10)}<path d="M70 175 H286" stroke="#17181c" stroke-width="6" fill="none"/><path d="M84 175 V187 M270 175 V187" stroke="#17181c" stroke-width="5"/><rect x="46" y="190" width="20" height="30" rx="4" fill="#e0262a" stroke="#17181c" stroke-width="3"/>`;
};
const fenderSvg=()=>{
if(!has('fender'))return '';
const arc=(c,a,b)=>{const r=R+10,pt=d=>[c[0]+Math.cos(d*Math.PI/180)*r,c[1]+Math.sin(d*Math.PI/180)*r];return `M${P(pt(a))} A${r} ${r} 0 ${b-a>180?1:0} 1 ${P(pt(b))}`};
const d=`${arc(RA,172,338)} ${arc(FA,215,335)}`;
return `<g fill="none" stroke-linecap="round"><path d="${d}" class="rim-line" stroke-width="19"/><path d="${d}" class="paint" stroke-width="14"/><path d="${d}" stroke="#fff" stroke-opacity=".5" stroke-width="3" transform="translate(0 -3)"/><path d="M200 400 L12 368 M200 400 L62 262 M800 400 L962 282" stroke="#2a2b31" stroke-width="2.5"/></g>`;
};
const lightSvg=g=>{
if(!has('light'))return '';
const x=g.hb[0]+40,y=has('basket')?g.hb[1]+6:g.hb[1]-26;
return `<path d="M${x+18} ${y-10} L${x+160} ${y-14} L${x+160} ${y+58} L${x+18} ${y+10}Z" fill="url(#beam)"/>${metal(`M${g.hb[0]+4} ${g.hb[1]-4} L${x-6} ${y}`,6)}<path d="M${x-18} ${y-11} Q${x-8} ${y-18} ${x+14} ${y-16} L${x+14} ${y+16} Q${x-8} ${y+18} ${x-18} ${y+11}Z" fill="#2b2d34" stroke="#0c0c0e" stroke-width="3"/><ellipse cx="${x+15}" cy="${y}" rx="7" ry="16" fill="#fff6b8" stroke="#17181c" stroke-width="3"/><path d="M${x-12} ${y-11}h18" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`;
};
const haloSvg=g=>{
const w=tireW[pick.wheel]||24,b=barPath(g),[sx,sy]=g.sd;
const wheels=[RA,FA].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${R-w/2}" stroke-width="${w+10}"/>`).join('');
const fr=`<path d="M${P(RA)}L${P(g.tt)}L${P(BB)}Z" stroke-width="21"/><path d="M${P(g.tt)}L${P(g.th)}M${P(BB)}L${P(g.hb)}M${P(BB)}L${P(g.st)}" stroke-width="37"/><path d="M${P(g.hb)}L${P(g.ht)}M${P(g.hb)}Q${FA[0]-22} 300 ${P(FA)}" stroke-width="36"/><path d="M${P(g.st)}L${f(sx)} ${f(sy)}L${P(g.st)}M${f(sx-50)} ${f(sy)}H${f(sx+66)}" stroke-width="40"/><path d="M${P(g.ht)}L${P(g.stemTop)}L${P(g.clamp)}${b.tube.replace('M','M')}" stroke-width="30"/><path d="${b.grip}" stroke-width="34"/>`;
return `<g class="halo" fill="none" stroke-linecap="round" stroke-linejoin="round">${wheels}${fr}${has('basket')?`<path d="${basketD(g)}" stroke-width="30"/>`:''}</g>`;
};

const layers=['shadow','halo','wheelR','wheelF','fender','rack','drive','frame','cable','cring','chain','saddle','basket','light','bar'];
$('bike').innerHTML=`<svg id="bikeSvg" viewBox="-10 -30 1040 640" preserveAspectRatio="xMidYMax meet" role="img"><defs>
<linearGradient id="leather" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c07b42"/><stop offset=".5" stop-color="#8a4a22"/><stop offset="1" stop-color="#4f2510"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6b8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></linearGradient>
<radialGradient id="floor"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".6" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs><g id="bikeAll">${layers.map(n=>`<g id="g-${n}"></g>`).join('')}</g></svg>`;
const cache={};
const layer=(n,html)=>{if(cache[n]!==html){cache[n]=html;$('g-'+n).innerHTML=html}};
const spinner=(c,inner)=>`<g class="spin" style="transform-origin:${c[0]}px ${c[1]}px">${inner}</g>`;
const wheelLayer=(n,c)=>{
const host=$('g-'+n);
if(!host.firstChild)host.innerHTML=spinner(c,'');
if(cache[n]!==pick.wheel){cache[n]=pick.wheel;host.firstChild.innerHTML=wheelSvg(c,pick.wheel)}
};

layer('shadow',`<ellipse cx="500" cy="592" rx="500" ry="16" fill="url(#floor)" opacity=".6"/><ellipse cx="200" cy="591" rx="130" ry="13" fill="url(#floor)"/><ellipse cx="800" cy="591" rx="130" ry="13" fill="url(#floor)"/>`);
layer('drive',crank([BB[0]-74,BB[1]-62])+`<path d="M${RA[0]} ${RA[1]} l10 42 l-8 30" fill="none" stroke="#17181c" stroke-width="9" stroke-linecap="round"/><path d="M${RA[0]-6} ${RA[1]+6} q34 6 28 40 l-14 30" fill="none" stroke="#3b3e46" stroke-width="13" stroke-linecap="round"/><circle cx="${RA[0]+10}" cy="${RA[1]+42}" r="12" fill="#c7ccd3" stroke="#17181c" stroke-width="3"/><circle cx="${RA[0]+2}" cy="${RA[1]+72}" r="12" fill="#c7ccd3" stroke="#17181c" stroke-width="3"/>`);
$('g-cring').innerHTML=spinner(BB,ringSvg())+spinner(BB,crank([BB[0]+74,BB[1]+62])+`<circle cx="${BB[0]}" cy="${BB[1]}" r="14" fill="#e4e7ec" stroke="#17181c" stroke-width="3"/><circle cx="${BB[0]}" cy="${BB[1]}" r="5" fill="#2a2b31"/>`);
layer('chain',`<g fill="none"><path d="${cogPath(RA,29,18,6)}" fill="#8c929b" stroke="#17181c" stroke-width="2"/><path d="${chainD}" stroke="#17181c" stroke-width="9"/><path class="links" d="${chainD}" stroke="#c7ccd3" stroke-width="4" stroke-dasharray="7 5"/><circle cx="${RA[0]}" cy="${RA[1]}" r="11" fill="#d7dbe1" stroke="#17181c" stroke-width="3"/></g>`);

const calc=()=>{
const c=find(S.colors,pick.color),w=find(S.wheels,pick.wheel),b=find(S.bars,pick.bar),s=find(S.saddles,pick.saddle),ex=S.extras.filter(e=>has(e.id)),sz=sizeOf(tall);
const total=S.basePrice+c.price+w.price+b.price+s.price+ex.reduce((a,e)=>a+e.price,0);
const days=S.baseDays+c.days+w.days+b.days+s.days+(ex.length>=S.extraDayFrom?1:0);
return {c,w,b,s,ex,sz,total,days};
};

const drawLeads=()=>{
const stage=$('stage').getBoundingClientRect(),svg=$('bikeSvg').getBoundingClientRect(),leads=$('leads');
if(getComputedStyle(leads).display==='none')return;
const k=Math.min(svg.width/1040,svg.height/640),ox=svg.left-stage.left+(svg.width-1040*k)/2,oy=svg.top-stage.top+(svg.height-640*k);
const g=geo(),b=barPath(g);
const to={saddle:add(g.sd,-44,0),color:mix(RA,g.tt,.45),wheel:[52,480],bar:b.hand,extras:has('basket')?add(g.bk,120,70):has('light')?[g.hb[0]+52,has('basket')?g.hb[1]+6:g.hb[1]-26]:[938,262]};
leads.innerHTML=groups.map(gr=>{
const el=$('tag-'+gr.key).querySelector('b').getBoundingClientRect();
const x1=(gr.side==='l'?el.right:el.left)-stage.left,y1=el.top+el.height/2-stage.top;
const x2=ox+(to[gr.key][0]+10)*k,y2=oy+(to[gr.key][1]+30)*k,mx=x1+(gr.side==='l'?14:-14);
const d=`M${f(x1)} ${f(y1)}H${f(mx)}L${f(x2)} ${f(y2)}`;
return `<path class="under" d="${d}"/><path d="${d}"/><circle cx="${f(x2)}" cy="${f(y2)}" r="5.5"/>`;
}).join('');
};

const isOn=(key,id)=>key==='extras'?has(id):pick[key]===id;
const save=()=>{try{sessionStorage.setItem(KEY_C,JSON.stringify({...pick,tall,theme:themeId,touched,repair,repairOn}))}catch{}};

const update=()=>{
const g=geo(),r=calc();
document.documentElement.style.setProperty('--frame',r.c.hex);
layer('halo',haloSvg(g));
wheelLayer('wheelR',RA);wheelLayer('wheelF',FA);
layer('rack',rackSvg(g));layer('fender',fenderSvg());layer('frame',frameSvg(g));layer('cable',cableSvg(g));
layer('saddle',saddleSvg(g));layer('bar',barSvg(g));layer('basket',basketSvg(g));layer('light',lightSvg(g));
$('bikeSvg').setAttribute('aria-label',`${r.c.name} 뼈대 ${r.sz.id} 크기, ${r.w.name} 바퀴, ${r.b.name} 손잡이, ${r.s.name} 안장 자전거 옆모습${r.ex.length?', '+r.ex.map(e=>e.name).join(', '):''}`);
$('price').textContent=won(r.total);$('size').textContent=r.sz.id;$('days').textContent=r.days+'일';
$('tallOut').textContent=tall+'cm';
document.querySelectorAll('#tags [data-id]').forEach(b=>b.setAttribute('aria-pressed',isOn(b.dataset.key,b.dataset.id)));
document.querySelectorAll('#scale span').forEach(s=>s.classList.toggle('on',s.dataset.id===r.sz.id));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));
drawLeads();
drawRepair();drawSizes();drawRoads();
syncForm(r);
if(ready){save();keep()}
};

const roll=(turns,sec)=>{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
document.querySelectorAll('#bikeSvg .spin,#bikeSvg .links').forEach(e=>{
e.getAnimations().forEach(a=>a.cancel());
e.animate(e.classList.contains('links')?[{strokeDashoffset:0},{strokeDashoffset:-120*turns}]:[{transform:'rotate(0deg)'},{transform:`rotate(${360*turns}deg)`}],{duration:sec*1000,easing:'cubic-bezier(.2,.6,.3,1)'});
});
};

$('tags').innerHTML=['l','r'].map(side=>`<div class="col col-${side}">${groups.filter(g=>g.side===side).map(g=>`<div class="tag tag-${g.key}${g.key!=='color'&&g.key!=='saddle'&&g.list.length>(g.key==='extras'?4:3)?' many':''}" id="tag-${g.key}" role="group" aria-label="${g.label} 고르기"><b>${g.label}</b><div>${g.list.map(o=>`<button type="button" data-key="${g.key}" data-id="${o.id}"${g.key==='color'?` class="dot" style="--c:${o.hex}" aria-label="${esc(o.name)}" title="${esc(o.name)}"`:''}>${g.key==='color'?'<i></i>':''}<span>${esc(o.name)}</span></button>`).join('')}</div></div>`).join('')}</div>`).join('');
$('tabs').innerHTML=groups.map(g=>`<button type="button" data-tab="${g.key}">${g.label}</button>`).join('');
const showTab=k=>{tab=k;document.querySelectorAll('#tags .tag').forEach(t=>t.classList.toggle('on',t.id==='tag-'+k));document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===k))};
showTab(tab);
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)showTab(b.dataset.tab)});
$('tags').addEventListener('click',e=>{
const b=e.target.closest('[data-id]');
if(!b)return;
const {key,id}=b.dataset;
if(key==='extras')pick.extras=has(id)?pick.extras.filter(x=>x!==id):[...pick.extras,id];
else pick[key]=id;
touched=true;
update();
roll(1,1.1);
});

const tallIn=$('tall');
tallIn.min=S.height.min;tallIn.max=S.height.max;tallIn.value=tall;
$('scale').innerHTML=S.sizes.map(s=>`<span data-id="${s.id}" style="flex:${s.to-s.from+1}">${s.id}</span>`).join('');
tallIn.addEventListener('input',()=>{const before=sizeOf(tall).id;tall=Number(tallIn.value);touched=true;update();if(sizeOf(tall).id!==before)roll(1,1.1)});
$('bell').addEventListener('click',()=>{const b=$('bell');b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring');roll(3,2.6)});

$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)} 색"><i></i><span>${esc(t.name)}</span></button>`).join('');
const paint=id=>{themeId=find(S.themes,id).id;document.body.dataset.d=themeId;document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));if(ready)save()};
window.paintShop=paint;
$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});

const poster=$('poster'),words=String(S.title).split(' '),cut=Math.ceil(words.length/2),SPOTS=[-85,163,548,934,1142];
poster.setAttribute('aria-label',S.title);
poster.innerHTML=[words.slice(0,cut),words.slice(cut)].map(l=>`<span class="line" aria-hidden="true">${l.map(w=>`<span class="word">${[...w].map(c=>`<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ')}</span>`).join(' ');
const chars=[...poster.querySelectorAll('.ch')];
const fit=()=>{
const phone=matchMedia('(max-width:760px)').matches,split=chars.length===SPOTS.length&&!matchMedia('(max-width:1100px)').matches;
const stage=$('stage'),W=stage.clientWidth;
poster.classList.toggle('split',split);
chars.forEach(c=>c.style.left='');
if(split){
const svg=$('bikeSvg').getBoundingClientRect(),k=Math.min(svg.width/1040,svg.height/640),mid=svg.left+svg.width/2-stage.getBoundingClientRect().left;
poster.style.fontSize=224*k+'px';
chars.forEach((c,i)=>{const w=c.offsetWidth;c.style.left=f(Math.max(w/2,Math.min(W-w/2,mid+(SPOTS[i]+10-520)*k)))+'px'});
}else{
poster.style.fontSize='100px';
const widths=[...poster.children].map(s=>s.getBoundingClientRect().width);
const need=phone?Math.max(...widths):widths.reduce((a,b)=>a+b,0)+24;
poster.style.fontSize=Math.min(phone?150:300,100*(W-(phone?20:80))/need)+'px';
}
drawLeads();
};

const SPOT={tire:()=>[905,548],brake:g=>toward(FA,g.hb,185),chain:()=>[322,478],gear:()=>[208,452],wheel:()=>[118,300],saddle:g=>add(g.sd,6,0),bar:g=>barPath(g).hand};
const curRepair=()=>S.repairs.find(x=>x.id===repair)||S.repairs[0];
$('spots').innerHTML=S.repairs.filter(x=>SPOT[x.id]).map(x=>`<button type="button" data-fix="${x.id}" aria-label="${esc(x.name)}"><i></i></button>`).join('');
$('repairList').innerHTML=S.repairs.map(x=>`<button type="button" data-fix="${x.id}">${esc(x.name)}</button>`).join('');
const drawRepair=()=>{
const g=geo(),x=curRepair();
document.querySelectorAll('#spots button').forEach(b=>{const p=SPOT[b.dataset.fix](g);b.style.left=(p[0]+10)/10.4+'%';b.style.top=(p[1]+30)/6.4+'%'});
document.querySelectorAll('[data-fix]').forEach(b=>b.setAttribute('aria-pressed',!!x&&b.dataset.fix===x.id));
if(!x)return;
$('fixName').textContent=x.name;$('fixSym').textContent=x.symptom;$('fixPrice').textContent=won(x.price);$('fixTime').textContent='걸리는 시간 '+x.time;
$('fixAdd').textContent=repairOn?'문의에서 빼기':'이 수리를 문의에 담기';
};

$('bands').innerHTML=S.sizes.map(s=>{const i=S.sizes.indexOf(s),k=S.sizes.length>1?i/(S.sizes.length-1):.5,h=54+k*30;
return `<button type="button" data-size="${s.id}" style="flex:${s.to-s.from+1}"><svg viewBox="-6 -4 232 158" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="40" cy="112" r="34" stroke-width="5"/><circle cx="180" cy="112" r="34" stroke-width="5"/><path d="M40 112L94 114L${f(94-h*.3)} ${f(114-h)}Z M${f(94-h*.3)} ${f(114-h)}L156 ${f(114-h-8)}L94 114 M156 ${f(114-h-8)}L180 112" stroke-width="8"/><path d="M${f(94-h*.3)} ${f(114-h)}l-4 -13 m-13 0h28 M156 ${f(114-h-8)}l-4 -12h18" stroke-width="6"/></g></svg><span class="sz">${esc(s.id)}</span><span class="range">키 ${s.from}–${s.to}cm</span><span class="tube">안장대 ${s.seatTube}cm</span><span class="note">${esc(s.note)}</span></button>`}).join('');
const drawSizes=()=>{
const id=sizeOf(tall).id,lo=S.sizes[0].from,hi=S.sizes[S.sizes.length-1].to;
document.querySelectorAll('#bands button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===id));
const at=Math.max(0,Math.min(1,(tall-lo)/(hi+1-lo)));
$('pin').style.setProperty('--at',at);
$('pin').textContent=`내 키 ${tall}cm`;
};

const ground=i=>[`<rect y="170" width="400" height="70" fill="#3d3f46"/><path d="M0 176H400" stroke="#8b8e97" stroke-width="3"/><path d="M30 214h90M250 214h90" stroke="#f4d03f" stroke-width="8"/>`,
`<rect y="170" width="400" height="70" fill="#8d8176"/><g fill="#c9a58a" stroke="#6d5446" stroke-width="3">${[0,80,160,240,320].map(x=>`<rect x="${x+2}" y="171" width="76" height="30"/><rect x="${x-38}" y="205" width="76" height="30"/>`).join('')}<rect x="362" y="205" width="76" height="30"/></g>`,
`<path d="M0 170q20-8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V240H0Z" fill="#8a5a33"/><g fill="#d5b48a" stroke="#4b2e18" stroke-width="2">${[[34,196,11],[92,218,8],[150,190,7],[208,212,13],[268,194,9],[322,222,10],[372,198,8]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.3}" ry="${r}"/>`).join('')}</g>`][i%3];
const section=(id,i)=>{
const w={road:68,city:100,trail:138}[id]||100,cy=170-w/2,knobs=id==='trail'?[-150,-118,-62,-30,30,62,90,118,150].map(a=>{const t=a*Math.PI/180;return `<rect x="-9" y="-8" width="18" height="14" rx="3" fill="#15161a" transform="translate(${f(200+Math.sin(t)*w/2)} ${f(cy+Math.cos(t)*w/2)}) rotate(${-a})"/>`}).join(''):'';
return `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${ground(i)}<ellipse cx="200" cy="171" rx="${w*.55}" ry="7" fill="#000" opacity=".4"/><path d="M${200-w*.3} ${cy-w*.3}L${200-w*.22} 0H${200+w*.22}L${200+w*.3} ${cy-w*.3}Z" fill="none" stroke="currentColor" stroke-width="5"/><g>${knobs}<circle cx="200" cy="${cy}" r="${w/2-4}" fill="#24252b"/><circle cx="200" cy="${cy}" r="${w/2-15}" fill="#70757f"/><circle cx="200" cy="${cy}" r="${w/2-21}" fill="#d9dde3"/><path d="M${200-w*.34} ${cy-w*.12}Q${200-w*.26} ${cy-w*.36} ${200-w*.02} ${cy-w*.39}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/><path d="M${200-w*.24} ${cy-w*.32}L${200-w*.14} ${cy-w*.62}H${200+w*.14}L${200+w*.24} ${cy-w*.32}Q200 ${cy-w*.18} ${200-w*.24} ${cy-w*.32}Z" fill="#c3c8cf" stroke="#17181c" stroke-width="4"/></g></svg>`;
};
$('roadGrid').innerHTML=S.wheels.map((w,i)=>`<article><div class="road-art">${section(w.id,i)}</div><h3>${esc(w.name)} 바퀴</h3><p class="road-on">${esc(w.road)}<span>${esc(w.width)}</span></p><p>${esc(w.note)}</p><button type="button" data-wheel="${w.id}"></button></article>`).join('');
const drawRoads=()=>document.querySelectorAll('#roadGrid [data-wheel]').forEach(b=>{const w=find(S.wheels,b.dataset.wheel),on=pick.wheel===w.id;b.setAttribute('aria-pressed',on);b.textContent=on?'고른 바퀴':`이 바퀴로 맞추기${w.price?' +'+won(w.price):''}`});

const KEY_K='bike-check';
let done=[];
try{const o=JSON.parse(sessionStorage.getItem(KEY_K)||'[]');if(Array.isArray(o))done=o.filter(i=>S.checks.some(c=>c.id===i))}catch{}
$('checkList').innerHTML=S.checks.map(c=>`<li><button type="button" data-check="${c.id}"><i aria-hidden="true"></i><b>${esc(c.name)}</b><span>${esc(c.how)}</span></button></li>`).join('');
const drawChecks=()=>{
document.querySelectorAll('[data-check]').forEach(b=>b.setAttribute('aria-pressed',done.includes(b.dataset.check)));
$('checkNum').textContent=done.length;$('checkAll').textContent=' / '+S.checks.length;
$('checkMsg').textContent=done.length===S.checks.length?'모두 확인했습니다. 출발해도 좋습니다.':'확인한 항목을 눌러 표시하세요.';
try{sessionStorage.setItem(KEY_K,JSON.stringify(done))}catch{}
};
$('checkList').addEventListener('click',e=>{const b=e.target.closest?.('[data-check]');if(!b)return;const i=b.dataset.check;done=done.includes(i)?done.filter(x=>x!==i):[...done,i];drawChecks()});
$('checkReset').addEventListener('click',()=>{done=[];drawChecks()});
drawChecks();

const M=S.mechanic;
const mechSvg=()=>{
let pegs='';for(let y=40;y<300;y+=34)for(let x=34;x<700;x+=34)pegs+=`M${x} ${y}h.1`;
return `<svg viewBox="0 0 700 520" preserveAspectRatio="xMidYMax slice" role="img" aria-label="거치대에 올린 자전거 바퀴를 손보는 정비사 그림">
<rect width="700" height="520" style="fill:var(--hi)"/><path d="${pegs}" stroke="#140f0d" stroke-width="7" stroke-linecap="round"/>
<rect y="444" width="700" height="76" fill="#4a352a"/><path d="M0 446H700" stroke="#140f0d" stroke-width="5"/>
<g fill="none" stroke="#140f0d" stroke-linecap="round"><path d="M70 84v110" stroke-width="16"/><circle cx="70" cy="72" r="18" stroke-width="11"/><circle cx="70" cy="206" r="14" stroke-width="10"/><path d="M130 66v128M112 66h36" stroke-width="15"/><path d="M188 70l20 60l-6 62M232 70l-20 60l6 62" stroke-width="10"/><circle cx="640" cy="120" r="54" stroke-width="12"/><circle cx="640" cy="120" r="34" stroke-width="4"/></g>
<ellipse cx="482" cy="468" rx="150" ry="14" fill="#000" opacity=".35"/><ellipse cx="232" cy="470" rx="110" ry="14" fill="#000" opacity=".35"/>
<path d="M482 462V250" stroke="#140f0d" stroke-width="22"/><path d="M482 462V250" stroke="#b9bec6" stroke-width="13"/><path d="M410 466L482 424L554 466" fill="none" stroke="#140f0d" stroke-width="16" stroke-linecap="round"/>
<g fill="none" transform="translate(482 250)"><circle r="132" stroke="#1c1d22" stroke-width="28"/><circle r="112" stroke="#c99a5c" stroke-width="9"/><circle r="101" stroke="#d9dde3" stroke-width="12"/><path d="M-96 0H96M0-96V96M-68-68L68 68M68-68L-68 68M-89-37L89 37M-37-89L37 89M89-37L-89 37M37-89L-37 89" stroke="#2a2b31" stroke-width="3"/><circle r="17" fill="#8c929b" stroke="#140f0d" stroke-width="5"/></g>
<g stroke="#140f0d" stroke-width="5" stroke-linejoin="round"><path d="M186 320L170 456H216L236 360L254 456H300L282 320Z" fill="#2f3b52"/><path d="M164 450h56v22h-66q0-20 10-22ZM252 450h52q14 4 14 22h-66Z" fill="#23181a"/><path d="M178 190Q230 160 282 196L296 336H176Z" fill="#f3e7c9"/><path d="M198 214H262L282 380H184Z" fill="#8e2a55"/><path d="M204 214L214 178M256 214L246 178" fill="none"/><rect x="204" y="290" width="60" height="42" fill="#6d1f41"/><rect x="216" y="142" width="30" height="34" fill="#d59a72"/><circle cx="234" cy="122" r="46" fill="#e8b48c"/><path d="M186 122Q182 66 238 70Q286 72 282 114Q250 90 222 96Q210 120 186 122Z" fill="#2a1c18"/><path d="M188 100Q192 62 238 62Q280 64 284 100L322 108V118H190Z" fill="#4fa9dc"/></g>
<circle cx="254" cy="128" r="5" fill="#140f0d"/><path d="M250 148q12 7 22-2" fill="none" stroke="#140f0d" stroke-width="4" stroke-linecap="round"/>
<path d="M262 212Q316 268 372 240" fill="none" stroke="#140f0d" stroke-width="40" stroke-linecap="round"/><path d="M262 212Q316 268 372 240" fill="none" stroke="#f3e7c9" stroke-width="30" stroke-linecap="round"/>
<path d="M376 238l52-22" stroke="#140f0d" stroke-width="17" stroke-linecap="round"/><path d="M376 238l52-22" stroke="#d9dde3" stroke-width="9" stroke-linecap="round"/><circle cx="374" cy="240" r="19" fill="#e8b48c" stroke="#140f0d" stroke-width="5"/>
<path d="M578 446h84l-8-52h-68Z" fill="#e0262a" stroke="#140f0d" stroke-width="5"/><path d="M596 394v-18h48v18" fill="none" stroke="#140f0d" stroke-width="7"/></svg>`;
};
$('mechArt').innerHTML=M.image?`<img src="${esc(M.image)}" alt="${esc(M.name)}">`:mechSvg();
const mimg=$('mechArt').querySelector('img');
if(mimg)mimg.addEventListener('error',()=>{$('mechArt').innerHTML=mechSvg()},{once:true});
$('mechBio').innerHTML=`<p class="role">${esc(M.role)}</p><h2>${esc(M.name)}</h2><p>${esc(M.bio)}</p>`;

const form=$('form'),KEY='bike-ask',kinds=['자전거 맞추기','수리 맡기기','중고 문의','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const syncForm=r=>{
const x=repairOn?curRepair():null,extras=r.ex.length?r.ex.map(e=>e.name).join(', '):'없음';
const vals={color:r.c.name,wheel:r.w.name,bar:r.b.name,saddle:r.s.name,extra:extras,height:tall+'cm',size:r.sz.id,days:r.days+'일',won:won(r.total),repair:x?`${x.name} ${won(x.price)}`:'없음'};
for(const [k,v] of Object.entries(vals))$('f-'+k).value=v;
const lines=[];
if(touched)lines.push(`[자전거 맞춤] 키 ${tall}cm · 뼈대 ${r.sz.id} ${r.c.name} · ${r.w.name} 바퀴 · ${r.b.name} 손잡이 · ${r.s.name} 안장 · 더할 것 ${extras} / ${won(r.total)} · 조립 ${r.days}일`);
if(x)lines.push(`[수리 맡김] ${x.name} / ${won(x.price)} · ${x.time}`);
const ta=$('f-text'),rest=ta.value.replace(/^\[(자전거 맞춤|수리 맡김)\][^\n]*\n*/gm,'').replace(/^\n+/,'');
ta.value=lines.length?(rest?`${lines.join('\n')}\n\n${rest}`:lines.join('\n')):rest;
$('slip').innerHTML=`<dl><dt>자전거</dt><dd>뼈대 ${esc(r.sz.id)} · ${esc(r.c.name)} · ${esc(r.w.name)} 바퀴 · ${esc(r.b.name)} 손잡이 · ${esc(r.s.name)} 안장</dd><dt>더할 것</dt><dd>${esc(extras)}</dd><dt>값</dt><dd><strong>${won(r.total)}</strong> 조립 ${r.days}일</dd>${x?`<dt>수리</dt><dd>${esc(x.name)} <strong>${won(x.price)}</strong></dd>`:''}</dl>`;
};

$('spots').addEventListener('click',pickFix);
$('repairList').addEventListener('click',pickFix);
function pickFix(e){const b=e.target.closest?.('[data-fix]');if(!b)return;repair=b.dataset.fix;drawRepair();update()}
$('fixAdd').addEventListener('click',()=>{repairOn=!repairOn;if(repairOn)setKind('수리 맡기기');drawRepair();update()});
$('bands').addEventListener('click',e=>{const b=e.target.closest?.('[data-size]');if(!b)return;const s=find(S.sizes,b.dataset.size);tall=Math.max(S.height.min,Math.min(S.height.max,Math.round((s.from+s.to)/2)));tallIn.value=tall;touched=true;update();roll(1,1.1)});
$('roadGrid').addEventListener('click',e=>{const b=e.target.closest?.('[data-wheel]');if(!b)return;pick.wheel=b.dataset.wheel;touched=true;update();roll(1,1.1)});

try{
const old=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

document.body.dataset.d=themeId;
update();
ready=true;
keep();
fit();
addEventListener('resize',fit);
document.fonts&&document.fonts.ready.then(fit);
paint(themeId);

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

form.addEventListener('input',()=>{result.textContent='';keep()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{touched=true;setKind(a.dataset.kind);update()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
