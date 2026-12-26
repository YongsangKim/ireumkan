{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};
const U=40,BASE=240,FLOOR=266,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

const rc=(x,y,w,h,f,r=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
const edge='stroke="#1d2b26" stroke-width="2.5" stroke-linejoin="round"';
const art={
box:(W,H)=>rc(2,4,W-4,H-5,'#C98F52',3,edge)+rc(W-12,6,8,H-9,'#A97238')+rc(4,6,W-16,7,'#E2AE72')+rc(W/2-6,5,10,15,'#EAD9B0')+`<path d="M8 ${H-10}h14M8 ${H-15}h9" stroke="#6E4520" stroke-width="2"/>`,
bed:(W,H)=>rc(2,2,18,H-4,'#7A4E2D',5,edge)+rc(W-14,20,12,H-22,'#7A4E2D',3,edge)+rc(16,H-22,W-28,13,'#9A6638',2,edge)+rc(20,30,W-34,29,'#F2EEE4',7,edge)+`<path d="M26 45H${W-20}" stroke="#C9C2AE" stroke-width="2" stroke-dasharray="6 5"/>`+rc(24,5,52,26,'#FFFFFF',11,edge)+rc(80,4,W-94,27,'#3E7CB1',9,edge)+rc(84,7,W-102,7,'#8FBEE0',3)+`<path d="M112 16v13M${W-50} 16v13" stroke="#2D5F8C" stroke-width="3"/>`+rc(24,H-9,9,8,'#4A2D17')+rc(W-28,H-9,9,8,'#4A2D17'),
wardrobe:(W,H)=>rc(2,6,W-4,H-13,'#B57A45',3,edge)+rc(0,1,W,10,'#7E5029',2,edge)+rc(9,17,W/2-12,H-55,'#C98F57',2,edge)+rc(W/2+3,17,W/2-12,H-55,'#C98F57',2,edge)+rc(9,H-33,W-18,20,'#C98F57',2,edge)+`<path d="M15 24v${H-72}M${W/2+9} 24v${H-72}" stroke="#E5B47E" stroke-width="4"/>`+rc(W/2-10,H/2-22,5,24,'#3B2A1B',2)+rc(W/2+5,H/2-22,5,24,'#3B2A1B',2)+rc(W/2-12,H-25,24,4,'#3B2A1B',2)+rc(8,H-8,12,7,'#4A2D17')+rc(W-20,H-8,12,7,'#4A2D17'),
fridge:(W,H)=>rc(3,2,W-6,H-6,'#DCE5E8',9,edge)+rc(W-18,6,11,H-14,'#B4C3C9',4)+rc(9,8,9,H-20,'#FFFFFF',4)+`<path d="M3 ${H*.38}H${W-3}" stroke="#1d2b26" stroke-width="2.5"/>`+rc(W-27,H*.38-36,6,28,'#4B5C63',3)+rc(W-27,H*.38+9,6,44,'#4B5C63',3)+rc(24,18,20,12,'#2C3B42',3)+rc(27,21,8,3,'#7EE0C0')+rc(10,H-5,12,4,'#333')+rc(W-22,H-5,12,4,'#333'),
washer:(W,H)=>rc(2,3,W-4,H-6,'#E8EDEF',7,edge)+rc(W-14,7,9,H-14,'#C3CED3',3)+rc(8,8,W-24,13,'#BCC9CF',3)+`<circle cx="${W-24}" cy="14.5" r="5" fill="#33454D"/>`+rc(13,12,20,5,'#2C3B42',2)+`<circle cx="${W/2-2}" cy="${H/2+10}" r="${H*.28}" fill="#8FA2AB" ${edge}/><circle cx="${W/2-2}" cy="${H/2+10}" r="${H*.19}" fill="#2E5D7D"/><path d="M${W/2-14} ${H/2+6}a13 13 0 0 1 12-10" stroke="#CDE7F5" stroke-width="4" fill="none" stroke-linecap="round"/>`+rc(8,H-4,11,4,'#333')+rc(W-19,H-4,11,4,'#333'),
desk:(W,H)=>rc(7,12,9,H-13,'#4C5A60',2,edge)+rc(W-48,12,42,H-13,'#C28A52',3,edge)+`<path d="M${W-48} 35h42M${W-48} 56h42" stroke="#1d2b26" stroke-width="2"/>`+rc(W-35,21,16,4,'#3B2A1B',2)+rc(W-35,44,16,4,'#3B2A1B',2)+rc(W-35,64,16,4,'#3B2A1B',2)+rc(16,14,W-64,14,'#B57A45',0,edge)+rc(1,2,W-2,13,'#D9A066',3,edge)+rc(5,5,W-12,3,'#EDC08A',1)+rc(W-44,H-5,7,4,'#333')+rc(W-17,H-5,7,4,'#333'),
sofa:(W,H)=>rc(12,2,W-24,50,'#C9503F',14,edge)+`<path d="M${W/2} 6v36" stroke="#8F2F24" stroke-width="3"/>`+rc(20,7,W/2-30,8,'#E57A69',4)+rc(W/2+10,7,W/2-30,8,'#E57A69',4)+rc(14,42,W-28,27,'#B84232',6,edge)+rc(2,30,24,40,'#D25A48',11,edge)+rc(W-26,30,24,40,'#D25A48',11,edge)+rc(14,H-11,9,10,'#3B2A1B')+rc(W-23,H-11,9,10,'#3B2A1B'),
tv:(W,H)=>rc(2,4,W-4,H-20,'#1B2226',5,edge)+rc(8,10,W-16,H-32,'#3C6E91',2)+`<path d="M8 ${H-22}L40 38l18 18 24-30 30 32v${-0}z" fill="#24485F"/><path d="M14 16h34L20 48h-6z" fill="#A9D3EA"/>`+rc(W/2-7,H-16,14,10,'#4B5C63')+rc(W/2-28,H-8,56,7,'#2A353B',3,edge)
};
const itemSvg=it=>(art[it.id]||art.box)(it.w*U,it.h*U);

const pick=(list,id)=>list.some(x=>x.id===id)?id:list[0].id;
const count=Object.fromEntries(S.items.map(i=>[i.id,0]));
const sel={distance:pick(S.distances,S.initialDistance),from:pick(S.floors,S.initialFrom),to:pick(S.floors,S.initialTo),helper:pick(S.helpers,S.initialHelper)};
const lists={distance:S.distances,from:S.floors,to:S.floors,helper:S.helpers};

const tiered=f=>(a,b)=>a.tier-b.tier||f(a,b);
const orders=[(a,b)=>b.h-a.h||b.w-a.w,(a,b)=>b.w*b.h-a.w*a.h||b.h-a.h,(a,b)=>b.w-a.w||b.h-a.h,(a,b)=>b.h-a.h||a.w-b.w];
const place=(list,t,loose)=>{
const g=Array.from({length:t.cols},()=>[]),out=[];
for(const it of list){
let found=false;
for(let r=0;r<=t.rows-it.h&&!found;r++)for(let c=0;c<=t.cols-it.w&&!found;c++){
let ok=true;
for(let i=c;i<c+it.w&&ok;i++){const under=r&&g[i][r-1];if(r&&(!under||!loose&&!under.holds.includes(it.id)))ok=false;for(let j=r;j<r+it.h;j++)if(g[i][j])ok=false}
if(ok){for(let i=c;i<c+it.w;i++)for(let j=r;j<r+it.h;j++)g[i][j]=it;out.push({it,c,r});found=true}
}
if(!found)return null;
}
return out;
};
const fit=(cnt,loose)=>{
const list=S.items.flatMap(i=>Array.from({length:cnt[i.id]||0},(_,n)=>({...i,key:i.id+'-'+n})));
for(const t of S.trucks)for(const o of orders){const p=place([...list].sort(tiered(o)),t,loose);if(p)return{truck:t,spots:p}}
return null;
};

const wheel=()=>`<g><circle r="38" fill="#14181A"/><circle r="31" fill="none" stroke="#3A4246" stroke-width="3" stroke-dasharray="5 4"/><circle r="23" fill="#C9D1D5" stroke="#6D787E" stroke-width="3"/><circle r="16" fill="#AEB8BD"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*11).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*11).toFixed(1)}" r="3.4" fill="#4A555B"/>`).join('')}<circle r="5.5" fill="#EEF2F4" stroke="#6D787E" stroke-width="2"/><path d="M-19 -10A22 22 0 0 1 2 -22" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;

const DEFS=`<defs><linearGradient id="gCab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--cab-hi)"/><stop offset=".55" style="stop-color:var(--cab)"/><stop offset="1" style="stop-color:var(--cab-lo)"/></linearGradient>
<linearGradient id="gWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--win-a)"/><stop offset="1" style="stop-color:var(--win-b)"/></linearGradient>
<linearGradient id="gIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E9A9C"/><stop offset=".35" stop-color="#C7CFCE"/><stop offset="1" stop-color="#E3E7E4"/></linearGradient>
<pattern id="pRib" width="40" height="10" patternUnits="userSpaceOnUse" x="240"><rect x="0" width="4" height="10" fill="#000" opacity=".09"/><rect x="4" width="3" height="10" fill="#fff" opacity=".35"/></pattern>
<radialGradient id="gShadow"><stop offset=".55" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>`;
const truckMarkup=`<ellipse data-p="shadow" cy="350" ry="12" fill="url(#gShadow)"/>
<rect data-p="inside" x="240" fill="url(#gIn)"/><rect data-p="ribs" x="240" fill="url(#pRib)"/>
<rect data-p="chassis" x="70" y="281" height="22" rx="4" fill="#262E31"/>
<rect x="256" y="300" width="84" height="30" rx="13" fill="#9AA5AA" stroke="#1d2b26" stroke-width="2.5"/><path d="M262 307h72" stroke="#E6EBED" stroke-width="4" stroke-linecap="round"/><path d="M276 301v28M320 301v28" stroke="#4A555B" stroke-width="4"/>
<g data-p="cargo"></g>
<rect data-p="bed" x="234" y="${FLOOR}" height="16" rx="3" style="fill:var(--cab-lo)" stroke="#1d2b26" stroke-width="2.5"/>
<path data-p="tape" stroke="#F4C430" stroke-width="5" stroke-dasharray="14 14" fill="none"/>
<rect data-p="front" x="232" width="10" rx="3" fill="#B9C3C6" stroke="#1d2b26" stroke-width="2.5"/>
<rect data-p="back" width="12" rx="3" fill="#B9C3C6" stroke="#1d2b26" stroke-width="2.5"/>
<rect data-p="roof" x="232" height="16" rx="5" style="fill:url(#gCab)" stroke="#1d2b26" stroke-width="2.5"/>
<g data-p="lamp"><rect x="0" y="256" width="12" height="30" rx="4" fill="#E5382B" stroke="#1d2b26" stroke-width="2.5"/><rect x="3" y="261" width="4" height="9" rx="2" fill="#FFB7A8"/></g>
<g data-p="fender"><path d="M-48 312a48 48 0 0 1 96 0h-9a39 39 0 0 0-78 0Z" fill="#2D373C" stroke="#1d2b26" stroke-width="2"/></g>
<g>
<path d="M22 300V210q0-8 4-16l32-70q8-16 27-16h128q13 0 13 13v179Z" fill="url(#gCab)" stroke="#1d2b26" stroke-width="3" stroke-linejoin="round"/>
<path d="M70 122h68v72H40l26-66q2-6 4-6ZM150 122h56q6 0 6 6v66h-62Z" fill="url(#gWin)" stroke="#1d2b26" stroke-width="3" stroke-linejoin="round"/>
<path d="M82 124h22L62 192H46ZM112 124h8l-40 68h-8ZM176 124h14l-36 66v-28Z" fill="#fff" opacity=".45"/>
<path d="M50 184q14-10 28-6t20-4" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>
<path d="M144 116v86M42 202h182" stroke="#1d2b26" stroke-width="2" opacity=".45" fill="none"/>
<rect x="188" y="206" width="28" height="9" rx="4.5" fill="#E8ECEE" stroke="#1d2b26" stroke-width="2"/>
<rect x="22" y="255" width="202" height="10" style="fill:var(--stripe)"/>
<text data-p="name" x="132" y="248" text-anchor="middle" font-size="44" style="fill:var(--cabink);font-family:'Black Han Sans','Malgun Gothic',sans-serif"></text>
<path d="M44 150l-24 6v38" stroke="#1d2b26" stroke-width="5" fill="none"/><rect x="8" y="150" width="18" height="44" rx="7" fill="#2D373C" stroke="#1d2b26" stroke-width="2"/><rect x="12" y="156" width="5" height="30" rx="2" fill="#AFC9D6"/>
<path d="M24 228h16q6 0 6 6v14q0 6-6 6H24Z" fill="#FFF2B0" stroke="#1d2b26" stroke-width="2.5"/><rect x="24" y="258" width="14" height="10" rx="3" fill="#F59E2A"/>
<rect x="10" y="286" width="70" height="24" rx="7" fill="#39444A" stroke="#1d2b26" stroke-width="2.5"/><path d="M18 292h50" stroke="#8A969C" stroke-width="3"/>
<path d="M44 312a47 47 0 0 1 92 0Z" fill="#20282B"/>
<rect x="142" y="294" width="62" height="12" rx="3" fill="#39444A"/>
<rect x="104" y="96" width="44" height="13" rx="6" fill="#FFB52E" stroke="#1d2b26" stroke-width="2.5"/>
</g>
<g transform="translate(90 312)">${wheel()}</g>
<g data-p="rear2">${wheel()}</g><g data-p="rear1">${wheel()}</g>`;

const shapeTruck=(el,L,H,name)=>{
const set=(p,a)=>{const e=el.querySelector(`[data-p=${p}]`);for(const k in a)e.setAttribute(k,a[k]);return e};
const top=FLOOR-H,end=BASE+L,rx=end-72,two=Math.max(0,Math.min(1,(L-460)/120));
set('inside',{y:top,width:L,height:H});set('ribs',{y:top,width:L,height:H});
set('chassis',{width:end-70});set('bed',{width:end-222});
set('tape',{d:`M240 ${FLOOR+8}H${end}`});
set('front',{y:top-6,height:H+8});set('back',{x:end,y:top-6,height:H+8});
set('roof',{y:top-16,width:end-220});
set('lamp',{transform:`translate(${end+8} 0)`});
set('name',{}).textContent=name;
set('rear1',{transform:`translate(${rx} 312)`});
set('fender',{transform:`translate(${rx} 0)`});
set('rear2',{transform:`translate(${rx-82*two} 312)`,opacity:two?1:0});
set('shadow',{cx:(end+22)/2+4,rx:(end+22)/2+18});
return end+22;
};

const svg=$('truck');
svg.innerHTML=DEFS+truckMarkup;
let cur=null,goal=null,raf=0;
const shape=()=>{
const len=shapeTruck(svg,cur.l,cur.h,goal.name),box=svg.getBoundingClientRect(),vw=Math.max(len+(innerWidth<600?14:36),360*(box.width||900)/(box.height||360));
svg.setAttribute('viewBox',`${(len-vw)/2} 0 ${vw} 360`);
};
const morph=t=>{
goal={l:t.cols*U,h:t.rows*U,name:t.name};
cancelAnimationFrame(raf);
if(!cur||reduce){cur={...goal};shape();return}
const a={...cur},t0=performance.now();
const tick=now=>{const p=Math.max(0,Math.min(1,(now-t0)/450)),e=1-Math.pow(1-p,3);cur={l:a.l+(goal.l-a.l)*e,h:a.h+(goal.h-a.h)*e};shape();if(p<1)raf=requestAnimationFrame(tick)};
shape();
raf=requestAnimationFrame(tick);
};
addEventListener('resize',()=>{if(cur)shape()});
new ResizeObserver(()=>{if(cur)shape()}).observe(svg);

const nodes=new Map(),cargo=svg.querySelector('[data-p=cargo]'),NS='http://www.w3.org/2000/svg';
const drawCargo=(spots,drop)=>{
const keep=new Set(spots.map(p=>p.it.key));
for(const [k,n] of nodes)if(!keep.has(k)){n.remove();nodes.delete(k)}
for(const {it,c,r} of spots){
let n=nodes.get(it.key);
const x=BASE+c*U,y=FLOOR-(r+it.h)*U;
if(!n){
n=document.createElementNS(NS,'g');n.classList.add('load-item');n.innerHTML=itemSvg(it);cargo.appendChild(n);nodes.set(it.key,n);
if(drop&&!reduce){n.style.transform=`translate(${x}px,-${it.h*U+20}px)`;n.getBoundingClientRect()}
}
n.style.transform=`translate(${x}px,${y}px)`;
}
};

$('items').innerHTML=S.items.map(i=>`<li data-id="${i.id}"><button type="button" class="pic" data-add="${i.id}" aria-label="${esc(i.name)} 싣기"><svg viewBox="-3 -3 ${i.w*U+6} ${i.h*U+6}" aria-hidden="true">${itemSvg(i)}</svg></button><span class="nm"><b>${esc(i.name)}</b><small>${won(i.price)}</small></span><span class="step"><button type="button" data-sub="${i.id}" aria-label="${esc(i.name)} 빼기">−</button><output aria-live="polite">0</output><button type="button" data-add="${i.id}" aria-label="${esc(i.name)} 더하기">+</button></span></li>`).join('');
for(const k in lists)$(k).innerHTML=lists[k].map(o=>`<button type="button" data-v="${o.id}">${esc(o.name)}</button>`).join('');
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i></i></button>`).join('');

const KEY_P='move-plan';
let themeId=pick(S.themes,S.start),touched=false,full=fit(count),warnTimer=0;
const calc=()=>{
const t=full.truck,d=S.distances.find(x=>x.id===sel.distance),a=S.floors.find(x=>x.id===sel.from),b=S.floors.find(x=>x.id===sel.to),h=S.helpers.find(x=>x.id===sel.helper);
let total=t.price+d.price+a.price+b.price+h.price,work=0;
for(const i of S.items){total+=i.price*count[i.id];work+=i.min*count[i.id]}
const min=Math.round((t.min+d.min+a.min+b.min+work*h.rate)/10)*10;
return{t,d,a,b,h,total,min};
};
const loadNames=()=>S.items.filter(i=>count[i.id]).map(i=>i.name+' '+count[i.id]+'개').join(', ')||'짐 없음';

const form=$('form'),KEY='shop-ask',kinds=['이사 견적','짐 하나만 옮기기','날짜 바꾸기','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const summary=()=>{
const {t,d,a,b,h,total,min}=calc();
return `[이사 문의] ${t.name} 트럭 / ${loadNames()} / ${d.name}, 출발 ${a.name}, 도착 ${b.name}, ${h.name} / 약 ${fmtMin(min)} / 예상 ${won(total)}`;
};
const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[이사 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');
ta.value=stripped?`${summary()}\n\n${stripped}`:summary()+'\n';
save();
};
const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_P,JSON.stringify({count,sel,themeId}))}catch{}};
const update=(drop,sync)=>{
const {t,d,a,b,h,total,min}=calc();
$('total').textContent=won(total);$('truckName').textContent=t.name+' 트럭';$('time').textContent='약 '+fmtMin(min);
const used=full.spots.reduce((s,p)=>s+p.it.w*p.it.h,0),pct=Math.round(used/(t.cols*t.rows)*100);
$('loadText').textContent=`${t.name} 짐칸 ${pct}% 참`;$('loadBar').style.width=pct+'%';
svg.setAttribute('aria-label',`${t.name} 트럭, 실은 짐: ${loadNames()}`);
document.querySelectorAll('#items li').forEach(li=>{const n=count[li.dataset.id];li.querySelector('output').textContent=n;li.classList.toggle('on',n>0);li.querySelector('[data-sub]').setAttribute('aria-disabled',!n)});
for(const k in lists)$(k).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===sel[k]));
$('f-truck').value=t.name;$('f-load').value=loadNames();$('f-way').value=`${d.name}, 출발 ${a.name}, 도착 ${b.name}`;$('f-helper').value=h.name;$('f-time').value='약 '+fmtMin(min);$('f-won').value=won(total);
$('slip').innerHTML=`<p class="slip-top"><strong>${esc(t.name)} 트럭</strong><b>${won(total)}</b></p><dl><dt>짐</dt><dd>${esc(loadNames())}</dd><dt>길</dt><dd>${esc(d.name)}, 출발 ${esc(a.name)}, 도착 ${esc(b.name)}</dd><dt>인원</dt><dd>${esc(h.name)}</dd><dt>시간</dt><dd>약 ${fmtMin(min)}</dd></dl>`;
morph(t);drawCargo(full.spots,drop);savePlan();
if(sync)syncText();
};
const warn=msg=>{const w=$('warn');w.textContent=msg;w.classList.toggle('on',!!msg);clearTimeout(warnTimer);if(msg)warnTimer=setTimeout(()=>warn(''),3500)};
const change=(id,n)=>{
if(count[id]+n<0)return;
const next={...count,[id]:count[id]+n},f=fit(next)||(n<0?fit(next,true):null);
if(!f){warn('두 대가 필요합니다. 더는 실을 수 없습니다.');return}
const up=full.truck!==f.truck&&n>0;
count[id]+=n;full=f;touched=true;warn('');update(true,true);
if(up)warn(`${f.truck.name} 트럭으로 바뀌었습니다`);
};
const setLoad=cnt=>{
const next=Object.fromEntries(S.items.map(i=>[i.id,cnt[i.id]||0])),f=fit(next);
if(!f)return;
Object.assign(count,next);full=f;touched=true;warn('');update(true,true);
};
$('items').addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;x.dataset.add?change(x.dataset.add,1):change(x.dataset.sub,-1)});
for(const k in lists)$(k).addEventListener('click',e=>{const x=e.target.closest('[data-v]');if(x){sel[k]=x.dataset.v;touched=true;update(false,true)}});
$('clear').addEventListener('click',()=>setLoad({}));
document.querySelectorAll('[data-kind]').forEach(x=>x.addEventListener('click',()=>{touched=true;savePlan();syncText()}));

const paint=id=>{
themeId=pick(S.themes,id);document.body.dataset.d=themeId;
document.querySelectorAll('#themes button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.theme===themeId));
};
window.paintShop=paint;
$('themes').addEventListener('click',e=>{const x=e.target.closest('[data-theme]');if(x){paint(x.dataset.theme);touched=true;savePlan()}});

$('lanes').innerHTML=S.trucks.map((t,i)=>{const tall=t.rows*U>FLOOR-86;return `<li><div class="lane-info"><h3>${esc(t.name)}</h3><p class="lane-price">기본 ${won(t.price)}</p><p>${esc(t.fits)}</p><button type="button" data-try="${i}">이 짐 실어 보기</button></div><svg viewBox="0 ${tall?0:44} 936 ${tall?364:320}" preserveAspectRatio="xMinYMax meet" role="img" aria-label="${esc(t.name)} 트럭에 견본 짐을 실은 그림">${truckMarkup}</svg></li>`}).join('');
[...$('lanes').querySelectorAll('svg')].forEach((el,i)=>{
const t=S.trucks[i],f=fit(t.load||{});
shapeTruck(el,t.cols*U,t.rows*U,t.name);
if(f&&t.cols>=Math.max(...f.spots.map(p=>p.c+p.it.w),0))el.querySelector('[data-p=cargo]').innerHTML=f.spots.map(({it,c,r})=>`<g transform="translate(${BASE+c*U} ${FLOOR-(r+it.h)*U})">${itemSvg(it)}</g>`).join('');
});
$('lanes').addEventListener('click',e=>{const x=e.target.closest('[data-try]');if(!x)return;setLoad(S.trucks[x.dataset.try].load||{});$('top').scrollIntoView();document.querySelector('#items button').focus({preventScroll:true})});

const plus=n=>n?'+'+won(n):'추가 없음';
$('distRates').innerHTML=S.distances.map(o=>`<li><span>${esc(o.name)}</span><b>${plus(o.price)}</b></li>`).join('');
$('floorRates').innerHTML=S.floors.map(o=>`<tr><th scope="row">${esc(o.name)}</th><td>${plus(o.price)}</td><td>${o.min?'+'+fmtMin(o.min):'그대로'}</td></tr>`).join('');
$('itemRates').innerHTML=S.items.map(i=>`<li><span>${esc(i.name)}</span><b>${won(i.price)}</b></li>`).join('');
$('helpRates').innerHTML=S.helpers.map(o=>`<li><span>${esc(o.name)}</span><b>${plus(o.price)}</b></li>`).join('');
$('baseRates').innerHTML=S.trucks.map(t=>`<li><span>${esc(t.name)}</span><b>${won(t.price)}</b></li>`).join('');

$('route').innerHTML=S.steps.map((x,i)=>`<li><i aria-hidden="true">${i+1}</i><div><em>${esc(x.time)}</em><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div></li>`).join('');

const KEY_C='move-check';
let done=[];
try{const v=JSON.parse(localStorage.getItem(KEY_C)||'[]');if(Array.isArray(v))done=v.filter(id=>S.checklist.some(c=>c.id===id))}catch{}
$('todo').innerHTML=S.checklist.map(c=>`<li><button type="button" data-c="${c.id}"><i aria-hidden="true"></i><span>${esc(c.text)}</span></button></li>`).join('');
const drawTodo=()=>{
$('todo').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',done.includes(x.dataset.c)));
$('todoCount').textContent=`${S.checklist.length}개 중 ${done.length}개 끝냈습니다`;
};
const keepTodo=()=>{try{localStorage.setItem(KEY_C,JSON.stringify(done))}catch{}drawTodo()};
$('todo').addEventListener('click',e=>{const x=e.target.closest('[data-c]');if(!x)return;const id=x.dataset.c;done=done.includes(id)?done.filter(v=>v!==id):[...done,id];keepTodo()});
$('todoReset').addEventListener('click',()=>{done=[];keepTodo()});
drawTodo();

const line='stroke="#1d2b26" stroke-width="3" stroke-linejoin="round"';
const driverSvg=()=>`<svg viewBox="0 0 420 440" role="img" aria-label="모자를 쓰고 상자를 든 기사가 트럭 옆에 선 그림">
<rect width="420" height="440" style="fill:var(--sky-flat)"/><circle cx="62" cy="70" r="34" style="fill:var(--sun)"/>
<path d="M0 290Q90 230 190 270T420 250V440H0Z" style="fill:var(--hill1)"/><rect y="356" width="420" height="84" style="fill:var(--road)"/><path d="M0 420h420" style="stroke:var(--lane)" stroke-width="7" stroke-dasharray="46 34"/>
<path d="M236 366V92q0-18 18-18h96q24 0 38 28l32 76v188Z" style="fill:var(--cab)" ${line}/>
<path d="M258 98h90q14 0 22 16l28 66H258Z" style="fill:var(--win-b)" ${line}/><path d="M276 104h26l-34 68v-44ZM318 104h10l-42 76h-10Z" fill="#fff" opacity=".6"/>
<path d="M248 192h170" stroke="#1d2b26" stroke-width="2" opacity=".5"/><rect x="262" y="206" width="34" height="12" rx="6" fill="#E8ECEE" ${line}/><rect x="236" y="268" width="184" height="16" style="fill:var(--stripe)"/>
<circle cx="366" cy="372" r="46" fill="#14181A"/><circle cx="366" cy="372" r="26" fill="#C9D1D5" ${line}/><circle cx="366" cy="372" r="8" fill="#4A555B"/>
<ellipse cx="160" cy="404" rx="106" ry="12" fill="#000" opacity=".3"/>
<path d="M124 290h74l-4 108h-30l-4-76-6 76h-30Z" fill="#2E4056" ${line}/><path d="M118 392h36v16h-44q0-12 8-16ZM164 392h32q14 4 14 16h-46Z" fill="#4A2D17" ${line}/>
<path d="M112 184q4-30 34-34h30q32 4 36 34l4 112H108Z" fill="#E9EEF0" ${line}/><path d="M126 160l18-8 17 26 17-26 20 9 8 137h-86Z" fill="#F07C22" ${line}/><path d="M122 258h78M124 272h76" stroke="#F6F3D0" stroke-width="6"/>
<rect x="147" y="132" width="28" height="26" fill="#D9A07C" ${line}/><ellipse cx="161" cy="106" rx="36" ry="40" fill="#EDBB95" ${line}/>
<path d="M123 96q0-42 40-42t38 40q-40-12-78 2Z" fill="#1F4E3A" ${line}/><path d="M190 88q28-2 34 12-20 4-36-2Z" fill="#1F4E3A" ${line}/>
<circle cx="149" cy="108" r="4" fill="#2A211C"/><circle cx="177" cy="108" r="4" fill="#2A211C"/><path d="M150 126q12 9 25 0" fill="none" stroke="#2A211C" stroke-width="3" stroke-linecap="round"/>
<rect x="96" y="214" width="130" height="86" rx="4" fill="#C98F52" ${line}/><rect x="150" y="214" width="22" height="38" fill="#EAD9B0" ${line}/><path d="M108 280h34M108 268h22" stroke="#6E4520" stroke-width="3"/>
<path d="M112 188q-26 36-18 72 8 20 34 14l-2-22q-18-2-10-34ZM212 190q28 36 20 70-8 20-34 14l2-22q18-2 8-32Z" fill="#E9EEF0" ${line}/><circle cx="126" cy="264" r="13" fill="#EDBB95" ${line}/><circle cx="198" cy="264" r="13" fill="#EDBB95" ${line}/>
</svg>`;
const D=S.driver,art_=$('driverArt');
if(D.image){const img=new Image();img.alt=D.name;img.addEventListener('error',()=>{art_.innerHTML=driverSvg()},{once:true});img.src=D.image;art_.appendChild(img)}else art_.innerHTML=driverSvg();
$('driverBio').innerHTML=`<p class="role">${esc(D.role)}</p><h2>${esc(D.name)}</h2><p class="bio">${esc(D.bio)}</p>`;

$('map').innerHTML=`<svg viewBox="0 0 520 360" role="img" aria-label="역에서 차고지까지 가는 길을 그린 약도"><rect width="520" height="360" rx="16" fill="#E8E4D4"/>
<g fill="#B9D3A8"><rect x="20" y="20" width="130" height="90" rx="10"/><rect x="380" y="240" width="120" height="100" rx="10"/></g>
<g fill="#CFC9B6"><rect x="190" y="24" width="90" height="86" rx="6"/><rect x="300" y="24" width="190" height="86" rx="6"/><rect x="20" y="250" width="120" height="90" rx="6"/><rect x="190" y="250" width="160" height="90" rx="6"/></g>
<path d="M0 180H520M165 0V360M365 110V360" stroke="#FFFFFF" stroke-width="38" fill="none"/>
<path d="M70 180H365V148" stroke="#B7281A" stroke-width="8" stroke-dasharray="14 9" fill="none"/>
<circle cx="70" cy="180" r="26" fill="#17231E"/><path d="M58 170h24v18H58zM62 192l-4 6M78 192l4 6" stroke="#fff" stroke-width="3.5" fill="none"/>
<path d="M365 150c-24-30-30-40-30-52a30 30 0 0 1 60 0c0 12-6 22-30 52Z" fill="#B7281A" stroke="#17231E" stroke-width="3"/><circle cx="365" cy="98" r="11" fill="#fff"/>
<g font-size="20" font-weight="700" fill="#17231E" font-family="'Noto Sans KR','Malgun Gothic',sans-serif"><text x="70" y="232" text-anchor="middle">역 출구</text><text x="405" y="104">차고지</text></g></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}
let saved=null;
try{saved=JSON.parse(sessionStorage.getItem(KEY_P)||'null')}catch{}
const init={...count};
for(const i of S.items)init[i.id]=Math.max(0,Math.floor((saved?saved.count&&saved.count[i.id]:S.initialItems[i.id])||0));
const start=fit(init)||fit(init,true);
if(start){Object.assign(count,init);full=start}
if(saved){touched=true;for(const k in lists)if(saved.sel&&lists[k].some(x=>x.id===saved.sel[k]))sel[k]=saved.sel[k];themeId=pick(S.themes,saved.themeId)}
paint(themeId);update(false,true);

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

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
