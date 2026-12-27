{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};
const calm=matchMedia('(prefers-reduced-motion:reduce)');

const emblem={
peel:'<path d="M32 62c-7 0-11 6-9 12s9 8 15 5 7-11 2-15-13-3-14 3 4 9 8 7 4-7 0-7" fill="none" stroke="#d9780c" stroke-width="3.6" stroke-linecap="round"/><path d="M38 63q6-7 11-4-3 7-11 4z" fill="#5c7a2e"/>',
pepper:'<path d="M32 58q-1 12 2 24" stroke="#5c6b33" stroke-width="2" fill="none"/><g fill="#4a3526"><circle cx="27" cy="66" r="5"/><circle cx="37" cy="69" r="5"/><circle cx="28" cy="76" r="5"/><circle cx="38" cy="79" r="4.4"/></g><g fill="#c9a989"><circle cx="25.5" cy="64.5" r="1.3"/><circle cx="35.5" cy="67.5" r="1.3"/><circle cx="26.5" cy="74.5" r="1.3"/></g>',
figleaf:'<path d="M32 83V72C24 80 16 76 19 70c3-2 6-2 8-2-9-3-9-12-3-13 4 0 6 4 7 6-3-8 0-11 2-11s5 4 2 11c2-3 4-6 8-6 6 2 4 11-5 13 3 0 6 0 8 3 1 6-8 8-14 1z" fill="#56782f"/><path d="M32 81V55M32 70l-9-8M32 70l10-8" stroke="#cbd99a" stroke-width="1.2" fill="none"/>',
rose:'<g fill="#b92f4e"><circle cx="32" cy="67" r="12"/></g><path d="M32 67c3-3 7 1 3 4s-9 0-8-5 8-8 12-4 3 12-5 13-13-6-10-12" fill="none" stroke="#f6b9c2" stroke-width="1.8"/><path d="M24 78q-7 0-9 6 7 2 11-3zM40 78q7 0 9 6-7 2-11-3z" fill="#4f6b2c"/>',
tea:'<path d="M20 82C16 66 28 56 46 56c2 16-9 28-26 26z" fill="#7a3418"/><path d="M19 84Q30 70 43 59M27 74l-1-8M33 69l8-1" stroke="#e7a36a" stroke-width="1.4" fill="none"/>',
salt:'<g stroke="#3d6e78" stroke-width="1.6" stroke-linejoin="round"><path d="M22 70l10-6 10 6-10 6z" fill="#fff"/><path d="M22 70v10l10 6V76z" fill="#b9dbe0"/><path d="M42 70v10l-10 6V76z" fill="#86b5bd"/><path d="M36 58l6-4 6 4-6 4z" fill="#dff1f3"/></g>',
cedar:'<g fill="#3f5c3a"><path d="M32 52l9 13h-5l9 11h-6l8 9H17l8-9h-6l9-11h-5z"/></g><rect x="29" y="83" width="6" height="6" fill="#7b4a28"/>',
leather:'<path d="M19 60l8-4 5 4 5-4 8 4-3 8 4 14-8 4-6-4-6 4-8-4 4-14z" fill="#6d3424"/><path d="M22 62l6-3 4 3 4-3 6 3-3 7 3 11-5 2-5-3-5 3-5-2 3-11z" fill="none" stroke="#e5b48d" stroke-width="1.1" stroke-dasharray="2.5 2.5"/>',
vanilla:'<g fill="none" stroke="#4a2a17" stroke-linecap="round"><path d="M22 84q18-10 18-30" stroke-width="4"/><path d="M27 86q19-9 20-28" stroke-width="3.4"/></g><g fill="#fbe7a8" stroke="#c28f2e" stroke-width="1"><ellipse cx="22" cy="62" rx="4" ry="7" transform="rotate(-30 22 62)"/><ellipse cx="27" cy="69" rx="4" ry="7" transform="rotate(70 27 69)"/><ellipse cx="18" cy="70" rx="4" ry="7" transform="rotate(35 18 70)"/></g>'
};
const rawBottle=x=>`<svg viewBox="0 0 64 108" aria-hidden="true">
<ellipse cx="39" cy="103" rx="27" ry="4.5" fill="#000" opacity=".38"/>
<path d="M22 24h20v10c0 6 13 8 13 19v44q0 7-7 7H16q-7 0-7-7V53c0-11 13-13 13-19z" fill="${x.color}"/>
<path d="M22 24h20v10q0 4 5 7H17q5-3 5-7z" fill="#2a1204" opacity=".4"/>
<path d="M44 46c6 3 11 5 11 12v39q0 7-7 7h-6z" fill="#1c0b02" opacity=".42"/>
<path d="M9 90h46v7q0 7-7 7H16q-7 0-7-7z" fill="#1c0b02" opacity=".28"/>
<path d="M12 56q1-10 11-15l3 2q-9 5-9 15v38h-5z" fill="#fff" opacity=".5"/>
<rect x="15" y="50" width="34" height="42" rx="2" fill="#fbf2dc"/><rect x="15" y="50" width="34" height="42" rx="2" fill="${x.color}" opacity=".22"/><rect x="15" y="85" width="34" height="7" fill="${x.color}"/><path d="M42 50h7v42h-7z" fill="#3a2408" opacity=".14"/>
<g transform="translate(9.8 20) scale(.7)">${emblem[x.art]||`<circle cx="32" cy="70" r="12" fill="${x.color}"/>`}</g>
<rect x="19" y="17" width="26" height="10" rx="2" fill="#1d1712"/><path d="M22 18v8M27 18v8M32 18v8M37 18v8M42 18v8" stroke="#5b4c3e" stroke-width="1.2"/>
<path d="M25 17V8q0-6 7-6t7 6v9z" fill="#2a211b"/><path d="M27.5 15V8q.5-3 3-3.5v10.5z" fill="#8d7b6b"/>
</svg>`;

const OUT='M166 106V160C166 186 38 190 38 262V454Q38 492 80 492H320Q362 492 362 454V262C362 190 234 186 234 160V106Z';
const INN='M180 100V164C180 198 54 204 54 266V436Q54 456 80 456H320Q346 456 346 436V266C346 204 220 198 220 164V100Z';
$('flask').innerHTML=`<svg viewBox="0 0 400 520" role="img" id="flaskSvg" aria-label="세 가지 향을 담는 두꺼운 유리병">
<defs>
<clipPath id="in"><path d="${INN}"/></clipPath>
<linearGradient id="edge" x1="0" x2="1"><stop offset="0" stop-color="#1a0c02" stop-opacity=".5"/><stop offset=".09" stop-color="#1a0c02" stop-opacity=".08"/><stop offset=".22" stop-color="#fff" stop-opacity=".2"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/><stop offset=".74" stop-color="#1a0c02" stop-opacity="0"/><stop offset=".93" stop-color="#1a0c02" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
<linearGradient id="depth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".28" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#1a0800" stop-opacity=".04"/><stop offset="1" stop-color="#1a0800" stop-opacity=".42"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#fff2cf" stop-opacity=".3"/><stop offset="1" stop-color="#fff2cf" stop-opacity="0"/></radialGradient>
<radialGradient id="soft"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="caus"><stop offset="0" style="stop-color:var(--mix)" stop-opacity=".85"/><stop offset="1" style="stop-color:var(--mix)" stop-opacity="0"/></radialGradient>
<radialGradient id="ball" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#e9d9bb" stop-opacity=".34"/><stop offset=".8" stop-color="#8b7657" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></radialGradient>
</defs>
<ellipse cx="240" cy="494" rx="190" ry="22" fill="url(#soft)"/>
<ellipse cx="296" cy="500" rx="96" ry="14" fill="url(#caus)"/>
<ellipse cx="200" cy="491" rx="152" ry="8" fill="#000" opacity=".4"/>
<path d="${OUT}" fill="#fff" opacity=".09"/>
<g clip-path="url(#in)">
<rect class="layer" id="ly2" width="400" height="1"/><rect class="layer" id="ly1" width="400" height="1"/><rect class="layer" id="ly0" width="400" height="1"/>
<g class="seam" id="sm1"><path d="M40 0q40-7 80 0t80 0 80 0 80 0v6q-40 7-80 0t-80 0-80 0-80 0z" fill="#fff" opacity=".28"/></g>
<g class="seam" id="sm2"><path d="M40 0q40 7 80 0t80 0 80 0 80 0v6q-40-7-80 0t-80 0-80 0-80 0z" fill="#fff" opacity=".28"/></g>
<rect class="layer" id="blend" width="400" height="1"/>
<g id="swirl" fill="none" stroke="#fff" stroke-linecap="round"><ellipse cx="200" cy="268" rx="124" ry="16" stroke-width="4" pathLength="100"/><ellipse cx="196" cy="306" rx="100" ry="20" stroke-width="5" pathLength="100"/><ellipse cx="204" cy="350" rx="74" ry="18" stroke-width="4" pathLength="100"/><ellipse cx="200" cy="392" rx="46" ry="12" stroke-width="3" pathLength="100"/><ellipse cx="198" cy="424" rx="24" ry="8" stroke-width="3" pathLength="100"/></g>
<rect class="layer" id="shade" width="400" height="1" fill="url(#depth)"/>
<ellipse cx="190" cy="360" rx="92" ry="84" fill="url(#glow)"/>
<g class="bubbles" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-opacity=".75" stroke-width="1.4"><circle cx="104" cy="420" r="6"/><circle cx="118" cy="398" r="3"/><circle cx="97" cy="371" r="2.5"/><circle cx="284" cy="434" r="4"/><circle cx="296" cy="392" r="7"/><circle cx="278" cy="344" r="3"/><circle cx="240" cy="416" r="2.5"/><circle cx="142" cy="318" r="4"/><circle cx="258" cy="298" r="2.5"/></g>
<rect x="38" y="150" width="324" height="320" fill="url(#edge)"/>
<g class="surf" id="surf"><ellipse cx="200" cy="0" rx="146" ry="12" style="fill:var(--surface-liq)"/><ellipse cx="200" cy="0" rx="146" ry="12" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><ellipse cx="146" cy="-2" rx="44" ry="3.5" fill="#fff" opacity=".5"/><ellipse id="ripple" cx="200" cy="0" rx="40" ry="5" fill="none" stroke="#fff" stroke-width="3"/></g>
</g>
<path d="M54 438Q54 456 80 456H320Q346 456 346 438Q300 470 200 470T54 438Z" style="fill:var(--mix)" opacity=".55"/>
<path d="M62 470Q200 486 338 470" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>
<path d="M92 481H190M260 481h46" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
<path d="${OUT}" fill="none" style="stroke:var(--glass)" stroke-width="3"/>
<path d="${INN}" fill="none" style="stroke:var(--glass)" stroke-width="1.5" opacity=".6"/>
<path d="M64 280V428" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".55"/><path d="M82 290V372" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>
<path d="M334 262V430" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>
<path d="M62 250C72 214 128 200 162 188" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>
<path d="M174 114V158" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
<rect x="154" y="90" width="92" height="22" rx="10" fill="#fff" opacity=".2" style="stroke:var(--glass)" stroke-width="2.5"/><path d="M164 96H200" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
<g fill="none"><path d="M164 134q36 12 72 0M164 141q36 12 72 0" stroke="#c99a5c" stroke-width="4"/><path d="M230 143C262 132 272 150 262 180M230 143C250 160 252 170 262 180" stroke="#c99a5c" stroke-width="2.6" stroke-linecap="round"/><circle cx="231" cy="143" r="5" fill="#c99a5c"/></g>
<g class="stopper" id="stopper">
<path d="M177 66H223L217 98Q200 103 183 98Z" fill="#cdbb9c" opacity=".62" style="stroke:var(--glass)" stroke-width="2"/>
<circle cx="200" cy="42" r="33" fill="url(#ball)" style="stroke:var(--glass)" stroke-width="2.5"/>
<path d="M200 9L182 32 188 66M200 9l19 23-6 34M182 32h37" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>
<ellipse cx="187" cy="28" rx="9" ry="6" fill="#fff" opacity=".9" transform="rotate(-35 187 28)"/>
<rect x="170" y="66" width="60" height="9" rx="4" fill="#fff" opacity=".35" style="stroke:var(--glass)" stroke-width="1.5"/>
</g>
<circle class="drop" id="drop" cx="200" cy="70" r="9"/>
</svg>`;

const KEY_C='scent-plan';
const groups=S.groups.filter(g=>S.ingredients.some(x=>x.group===g.id));
const list=g=>S.ingredients.filter(x=>x.group===g);
const byId=id=>S.ingredients.find(x=>x.id===id);
let pick=groups.map(g=>(list(g.id).find(x=>S.initialPick.includes(x.id))||list(g.id)[0]).id);
let ratio=groups.map((g,i)=>S.initialRatio[i]||3);
let product=S.products.some(p=>p.id===S.initialProduct)?S.initialProduct:S.products[0].id;
let people=Math.min(S.people.max,Math.max(S.people.min,S.people.initial));
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let tab=0,touched=false,scentName='';
try{const o=JSON.parse(sessionStorage.getItem(KEY_C)||'null');if(o&&o.touched){touched=true;
if(S.themes.some(t=>t.id===o.themeId))themeId=o.themeId;
if(Array.isArray(o.pick))pick=pick.map((p,i)=>{const x=byId(o.pick[i]);return x&&x.group===groups[i].id?x.id:p});
if(Array.isArray(o.ratio))ratio=ratio.map((r,i)=>o.ratio[i]>=1&&o.ratio[i]<=9?+o.ratio[i]:r);
if(S.products.some(p=>p.id===o.product))product=o.product;
if(o.people>=S.people.min&&o.people<=S.people.max)people=o.people;
scentName=String(o.scentName||'').slice(0,8)}}catch{}

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" title="${esc(t.name)}" aria-label="${esc(t.name)} 색"><i></i></button>`).join('');
$('tabs').innerHTML=groups.map((g,i)=>`<button type="button" data-tab="${i}">${esc(g.name)}</button>`).join('');
$('shelves').innerHTML=groups.map((g,i)=>`<div class="shelf" data-group="${i}" role="group" aria-label="${esc(g.name)} 원료"><h2>${esc(g.name)}</h2><div class="shelf-row">${list(g.id).map(x=>`<button type="button" class="raw" data-ing="${x.id}" data-i="${i}">${rawBottle(x)}<span>${esc(x.name)}</span></button>`).join('')}</div></div>`).join('');
$('ratios').innerHTML=groups.map((g,i)=>`<label class="ratio"><span><i id="dot${i}"></i><b id="rn${i}"></b></span><input type="range" min="1" max="9" step="1" data-r="${i}" aria-label="${esc(g.name)} 진하기"><output id="rp${i}"></output></label>`).join('');
$('products').innerHTML=S.products.map(p=>`<button type="button" data-product="${p.id}"><span>${esc(p.name)}</span><small>${p.price.toLocaleString('ko-KR')}</small></button>`).join('');
$('scentName').value=scentName;

const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixColor=()=>{const sum=ratio.reduce((a,b)=>a+b,0),c=[0,0,0];pick.forEach((id,i)=>rgb(byId(id).color).forEach((v,k)=>c[k]+=v*v*ratio[i]/sum));return 'rgb('+c.map(v=>Math.round(Math.sqrt(v))).join(',')+')'};
const share=()=>{const sum=ratio.reduce((a,b)=>a+b,0),p=ratio.map(r=>Math.round(r/sum*100));p[p.length-1]=100-p.slice(0,-1).reduce((a,b)=>a+b,0);return p};
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return w+(c>=0&&c%28?a:b)};
const sentence=()=>{const chosen=pick.map(byId),p=share(),top=Math.max(...p),k=p.indexOf(top);
const body=chosen.map(x=>x.phrase).join(', ')+'.';
return top>=45?`${body} 지금은 ${josa(chosen[k].name,'이','가')} 가장 또렷합니다.`:body};
const curProduct=()=>S.products.find(p=>p.id===product)||S.products[0];
const calc=()=>{const p=curProduct();return{p,total:p.price*people,min:p.min+(people>=S.people.extraFrom?S.people.extraMin:0)}};

const fitLayers=()=>{
const p=curProduct(),top=p.level,bottom=458,h=bottom-top,sh=share(),n=sh.length;
let y=bottom;
for(let i=2;i>=0;i--){const el=$('ly'+i);if(i>=n){el.style.transform='scale(0)';continue}
const hh=h*sh[i]/100;y-=hh;el.style.transform=`translate(0px,${y}px) scale(1,${hh+1})`;el.style.fill=byId(pick[i]).color;
const s=$('sm'+i);if(s)s.style.transform=`translate(0px,${y+hh-3}px)`}
['sm1','sm2'].forEach((id,i)=>$(id).style.display=i+1<n?'':'none');
$('blend').style.transform=$('shade').style.transform=`translate(0px,${top}px) scale(1,${h+2})`;
$('surf').style.transform=`translate(0px,${top}px)`;
};
let mixTimer,mixed=false;
const setMixed=on=>{mixed=on;$('flaskSvg').classList.toggle('mixed',on);const m=mixColor();document.body.style.setProperty('--mix',m);document.body.style.setProperty('--surface-liq',on?m:byId(pick[0]).color)};
const laterMix=ms=>{clearTimeout(mixTimer);setMixed(false);mixTimer=setTimeout(()=>setMixed(true),ms)};

const fillForm=()=>{
const {p,total,min}=calc(),sh=share(),chosen=pick.map(byId),name=scentName.trim();
const mix=chosen.map((x,i)=>x.name+' '+sh[i]+'%').join(', ');
$('f-scent').value=name;$('f-mix').value=mix;$('f-product').value=p.name;$('f-people').value=people+'명';$('f-won').value=won(total)+' · 약 '+fmtMin(min);
$('slip').innerHTML=`<p class="slip-name">${esc(name||'이름 없는 배합')}</p><ul>${chosen.map((x,i)=>`<li><i style="background:${x.color}"></i><span>${esc(x.name)}</span><b>${sh[i]}%</b></li>`).join('')}</ul><p>${esc(p.name)}, ${people}명<br><strong>${won(total)}</strong> · 약 ${fmtMin(min)}</p>`;
chosen.forEach((x,i)=>{['cv','ar'].forEach(k=>{const el=$(k+i);if(el)el.style[k==='cv'?'stroke':'fill']=x.color})});
if($('legend'))$('legend').innerHTML=chosen.map((x,i)=>`<li><i style="background:${x.color}"></i>${esc(groups[i].name)} ${esc(x.name)}</li>`).join('');
};
const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_C,JSON.stringify({pick,ratio,product,people,themeId,scentName,touched}))}catch{}};
const update=()=>{
const {total,min}=calc(),sh=share();
document.querySelectorAll('.raw').forEach(b=>b.setAttribute('aria-pressed',pick[b.dataset.i]===b.dataset.ing));
document.querySelectorAll('.shelf').forEach((s,i)=>s.classList.toggle('on',i===tab));
document.querySelectorAll('[data-tab]').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));
document.querySelectorAll('[data-product]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.product===product));
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));
pick.forEach((id,i)=>{const x=byId(id),r=document.querySelector(`[data-r="${i}"]`);$('dot'+i).style.background=x.color;$('rn'+i).textContent=x.name;r.value=ratio[i];r.setAttribute('aria-valuetext',sh[i]+'퍼센트');$('rp'+i).textContent=sh[i]+'%'});
$('sentence').textContent=sentence();
$('count').textContent=people+'명';$('less').disabled=people<=S.people.min;$('plus').disabled=people>=S.people.max;
$('won').textContent=won(total);$('time').textContent=`${people}명 수업료 · 약 ${fmtMin(min)}`;
fitLayers();savePlan();fillForm();if(touched)syncText();
};

const pour=(btn,color)=>{
const svg=$('flaskSvg'),stop=$('stopper'),drop=$('drop');
if(calm.matches)return 0;
const from=btn.querySelector('svg').getBoundingClientRect(),to=svg.getBoundingClientRect(),k=to.width/400,left=from.left+from.width/2<to.left+to.width/2;
const fly=btn.querySelector('svg').cloneNode(true);
fly.classList.add('fly');
Object.assign(fly.style,{left:from.left+scrollX+'px',top:from.top+scrollY+'px',width:from.width+'px',height:from.height+'px'});
document.body.append(fly);
const size=Math.max(.7,Math.min(.9,k)),dir=left?1:-1;
const dx=to.left+200*k-dir*from.height*size*.44-(from.left+from.width/2),dy=to.top+92*k-(from.top+from.height/2)-4;
const end=`translate(${dx}px,${dy}px) rotate(${dir*112}deg) scale(${size})`;
fly.animate([{transform:'none'},{transform:end,offset:.3},{transform:end,offset:.78},{transform:'none',opacity:0}],{duration:1500,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>fly.remove();
svg.classList.add('open');
const level=curProduct().level;
drop.style.fill=color;
[420,640,860].forEach(d=>drop.animate([{transform:'translateY(0px)',opacity:1},{transform:`translateY(${level-70}px)`,opacity:1}],{duration:300,delay:d,easing:'cubic-bezier(.5,0,1,1)'}));
$('ripple').animate([{transform:'scale(.3)',opacity:1},{transform:'scale(3)',opacity:0}],{duration:600,delay:720,iterations:2});
clearTimeout(stop.t);stop.t=setTimeout(()=>svg.classList.remove('open'),1300);
return 760;
};
let pendTimer;
$('shelves').addEventListener('click',e=>{const b=e.target.closest('.raw');if(!b)return;
const i=+b.dataset.i,id=b.dataset.ing,wait=pour(b,byId(id).color);
pick[i]=id;touched=true;
clearTimeout(mixTimer);setMixed(false);
document.querySelectorAll('.raw').forEach(x=>x.setAttribute('aria-pressed',pick[x.dataset.i]===x.dataset.ing));
clearTimeout(pendTimer);pendTimer=setTimeout(()=>{update();laterMix(2200)},wait);
});
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){tab=+b.dataset.tab;update()}});
$('ratios').addEventListener('input',e=>{ratio[+e.target.dataset.r]=+e.target.value;touched=true;update();laterMix(2200)});
$('stir').addEventListener('click',()=>{const svg=$('flaskSvg');svg.classList.remove('stirring');void svg.getBoundingClientRect();svg.classList.add('stirring');clearTimeout(mixTimer);setMixed(true);clearTimeout(svg.t);svg.t=setTimeout(()=>svg.classList.remove('stirring'),2600)});
$('products').addEventListener('click',e=>{const b=e.target.closest('[data-product]');if(b){product=b.dataset.product;touched=true;update()}});
$('less').addEventListener('click',()=>{people=Math.max(S.people.min,people-1);touched=true;update()});
$('plus').addEventListener('click',()=>{people=Math.min(S.people.max,people+1);touched=true;update()});
$('scentName').addEventListener('input',e=>{scentName=e.target.value.slice(0,8);touched=true;savePlan();fillForm();syncText()});

const paint=id=>{themeId=(S.themes.find(x=>x.id===id)||S.themes[0]).id;document.body.dataset.d=themeId;update()};
window.paintShop=paint;
$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b){touched=true;paint(b.dataset.theme)}});


const vessel={
perfume:'<path d="M22 56h56q8 0 8 9v62q0 9-8 9H22q-8 0-8-9V65q0-9 8-9z" fill="#fdf1d6"/><path d="M18 84h64v42q0 6-6 6H24q-6 0-6-6z" fill="#e9962b"/><rect x="38" y="42" width="24" height="15" fill="#c9a15a"/><rect x="34" y="14" width="32" height="30" rx="3" fill="#3a2010"/><rect x="28" y="92" width="44" height="24" fill="#fbf2dc"/><path d="M22 64v64" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
tall:'<path d="M26 40h48q8 0 8 9v78q0 9-8 9H26q-8 0-8-9V49q0-9 8-9z" fill="#fdf1d6"/><path d="M22 68h56v58q0 6-6 6H28q-6 0-6-6z" fill="#c94a64"/><rect x="40" y="28" width="20" height="13" fill="#c9a15a"/><circle cx="50" cy="17" r="15" fill="#3a2010"/><rect x="30" y="86" width="40" height="28" fill="#fbf2dc"/><path d="M26 48v80" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
candle:'<path d="M14 66h72v62q0 8-8 8H22q-8 0-8-8z" fill="#fdf1d6"/><path d="M19 80h62v48q0 4-4 4H23q-4 0-4-4z" fill="#f4dfae"/><ellipse cx="50" cy="80" rx="31" ry="6" fill="#fbeec9"/><path d="M50 79V66" stroke="#3a2010" stroke-width="3"/><path d="M50 30c14 17 13 34 0 34s-14-17 0-34z" fill="#f08a1d"/><path d="M50 45c6 8 6 17 0 17s-6-9 0-17z" fill="#ffe27a"/><rect x="26" y="94" width="48" height="26" fill="#86a446"/><path d="M20 72v54" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
diffuser:'<path d="M50 88L22 6M50 88L40 2M50 88L62 4M50 88L80 12" stroke="#7a4a22" stroke-width="3.4" stroke-linecap="round"/><path d="M36 72h28v14q20 6 20 20v22q0 8-8 8H24q-8 0-8-8v-22q0-14 20-20z" fill="#fdf1d6"/><path d="M20 106h60v22q0 4-4 4H24q-4 0-4-4z" fill="#5e9aa6"/><rect x="34" y="66" width="32" height="9" rx="2" fill="#c9a15a"/><rect x="30" y="112" width="40" height="14" fill="#fbf2dc"/>'
};
const vesselSvg=a=>`<svg viewBox="0 0 100 146" aria-hidden="true"><ellipse cx="56" cy="138" rx="44" ry="6" fill="#000" opacity=".3"/>${vessel[a]||vessel.perfume}</svg>`;
$('rates').innerHTML=S.products.map(p=>`<li>${vesselSvg(p.art)}<div><h3>${esc(p.name)}</h3><p>${esc(p.note)}</p></div><p class="rate"><strong>${won(p.price)}</strong><span>약 ${fmtMin(p.min)}</span></p></li>`).join('');
$('classFoot').textContent=`${S.people.min}명부터 ${S.people.max}명까지 작업대에서 바로 고를 수 있습니다. ${S.people.extraFrom}명 이상이면 ${fmtMin(S.people.extraMin)}쯤 더 걸립니다.`;

const longest=Math.max(...S.products.map(p=>p.min)),shortest=Math.min(...S.products.map(p=>p.min));
$('orderLead').textContent=`가장 긴 상품은 ${fmtMin(longest)}, 가장 짧은 상품은 ${fmtMin(shortest)}쯤 걸립니다.`;
const T=Math.max(120,(S.steps.at(-1)||{at:0}).at+15);
const curves={top:t=>.95*Math.exp(-t/19),heart:t=>.12+.62*(1-Math.exp(-t/13))*Math.exp(-t/120),base:t=>.14+.24*(1-Math.exp(-t/38))};
const curveOf=i=>curves[groups[i].id]||curves.base;
const envelope=t=>Math.max(...groups.map((g,i)=>curveOf(i)(t)));
const pathOf=f=>Array.from({length:61},(_,i)=>`${i?'L':'M'}${i*20} ${(300-f(i*T/60)*230).toFixed(1)}`).join('');
$('chart').innerHTML=`<svg viewBox="0 0 1200 300" preserveAspectRatio="none" role="img" aria-label="시간이 지나며 처음 향은 빠르게 옅어지고 가운데 향이 올라온 뒤 끝 향이 남는 그래프">${groups.map((g,i)=>`<path class="area" id="ar${i}" d="${pathOf(curveOf(i))}L1200 300L0 300Z"/><path class="curve" id="cv${i}" d="${pathOf(curveOf(i))}"/>`).join('')}<path d="M0 299H1200" class="axis"/></svg>${S.steps.map((s,i)=>`<div class="mark${i===0?' first':i===S.steps.length-1?' last':''}" style="left:${s.at/T*100}%;bottom:${envelope(s.at)*230/3}%"><span><b>${esc(s.title)}</b>${s.at}분</span><i></i></div>`).join('')}`;
$('steps').innerHTML=S.steps.map(s=>`<li><time>${s.at}분</time><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('');

const leaf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C10-18 34-20 52 0C34 20 10 18 0 0Z" fill="${c}"/><path d="M0 0H46M16 0l10-9M16 0l10 9M28 0l9-7M28 0l9 7" stroke="#f4ecd2" stroke-width="1" fill="none" opacity=".8"/></g>`;
const stem=d=>`<path d="${d}" fill="none" stroke="#5a5a2c" stroke-width="3.5" stroke-linecap="round"/>`;
const plants={
peel:stem('M40 46Q110 40 156 88')+leaf(70,45,150,1.1,'#4f7032')+leaf(92,48,30,1.2,'#628a3a')+leaf(128,62,-40,1.1,'#4f7032')+'<circle cx="108" cy="128" r="50" fill="#ee9420"/><path d="M80 98q18-18 42-12" stroke="#ffd58a" stroke-width="9" fill="none" stroke-linecap="round"/><g fill="#b96a0c" opacity=".55"><circle cx="130" cy="116" r="1.8"/><circle cx="138" cy="134" r="1.8"/><circle cx="120" cy="150" r="1.8"/><circle cx="100" cy="140" r="1.8"/><circle cx="90" cy="156" r="1.8"/><circle cx="142" cy="152" r="1.8"/></g><path d="M150 176c34-4 44 22 22 34s-52 2-42-14 34-8 26 4" fill="none" stroke="#ee9420" stroke-width="13" stroke-linecap="round"/><path d="M150 176c34-4 44 22 22 34s-52 2-42-14" fill="none" stroke="#ffe2a8" stroke-width="3" stroke-linecap="round"/>',
pepper:stem('M58 26C96 60 148 70 132 128')+stem('M118 62C112 100 96 136 100 188')+leaf(88,50,140,1.6,'#5d7c34')+leaf(130,80,-10,1.4,'#4a672a')+[[100,92],[108,106],[97,116],[106,128],[95,139],[105,150],[96,162],[103,174],[98,187],[134,126],[127,139],[137,148],[128,160]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="9" fill="${i%4?'#6d7b34':'#8a3f22'}"/><circle cx="${x-3}" cy="${y-3}" r="2.4" fill="#e8e0b0" opacity=".8"/>`).join('')+'<g fill="#3a2a1e"><circle cx="164" cy="196" r="10"/><circle cx="184" cy="208" r="9"/><circle cx="158" cy="214" r="8"/></g>',
figleaf:'<path d="M120 208C118 176 86 190 58 172C38 156 54 138 84 144C40 132 30 98 54 86C76 80 92 100 100 118C78 78 90 34 118 30C150 34 160 76 140 118C150 98 168 80 190 88C212 104 196 134 156 144C186 140 204 158 184 174C158 192 124 176 120 208Z" fill="#668c34"/><path d="M120 224V60M120 176L62 98M120 176L182 100M120 188L68 162M120 188L176 164" stroke="#d6e3a2" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M120 208C124 176 158 192 184 174C204 158 186 140 156 144C196 134 212 104 190 88C168 80 150 98 140 118C160 76 150 34 118 30Z" fill="#000" opacity=".13"/><path d="M178 176c22 4 34 24 26 38s-36 12-40-4 8-26 14-34z" fill="#6e3a5c"/><path d="M176 190q-6 12 0 22" stroke="#d9a2c0" stroke-width="3" fill="none" stroke-linecap="round"/>',
rose:stem('M118 118C128 160 108 188 118 220')+leaf(116,170,160,1.3,'#45662c')+leaf(118,188,-20,1.4,'#557a34')+'<g fill="#b92f4e"><circle cx="118" cy="86" r="56"/></g><g fill="#cf4f68"><path d="M62 86q4 56 56 56-30-20-28-56zM174 86q-4 56-56 56 30-20 28-56zM74 50q44-42 88 0-44-14-88 0z"/></g><path d="M118 84c10-10 24 4 10 14s-30 2-28-18 28-28 42-12 10 48-20 48-46-22-40-46" fill="none" stroke="#f8bdc6" stroke-width="4" stroke-linecap="round"/><path d="M82 132q36 26 72 0-10 24-36 24t-36-24z" fill="#557a34"/>',
tea:stem('M120 222C116 160 130 100 118 42')+leaf(118,190,200,2,'#48662a')+leaf(121,160,-25,1.9,'#587a32')+leaf(122,128,205,1.7,'#587a32')+leaf(124,98,-35,1.5,'#6a8e3c')+leaf(119,54,-115,.9,'#8fb052')+leaf(119,54,-60,.8,'#8fb052')+'<g fill="#fbf6e4"><circle cx="160" cy="180" r="10"/><circle cx="176" cy="172" r="10"/><circle cx="180" cy="190" r="10"/><circle cx="164" cy="197" r="10"/></g><circle cx="170" cy="185" r="8" fill="#e8ad2a"/>',
salt:'<path d="M20 70q25-18 50 0t50 0 50 0 50 0M20 94q25-18 50 0t50 0 50 0 50 0" stroke="#4d97a4" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 196q20-52 70-46 24-24 62-6 46 2 58 52z" fill="#6b7478"/><path d="M96 150q24-24 62-6 46 2 58 52h-70q10-32-50-46z" fill="#4f585d"/><g stroke="#3d6e78" stroke-width="2" stroke-linejoin="round">'+[[70,140,1],[112,126,1.35],[158,142,.8]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0l16-9 16 9-16 9z" fill="#fff"/><path d="M0 0v18l16 9V9z" fill="#c2e2e6"/><path d="M32 0v18l-16 9V9z" fill="#8fbcc4"/></g>`).join('')+'</g>',
cedar:'<path d="M112 160h18l3 62h-24z" fill="#8a5330"/><path d="M121 22l34 48h-16l32 40h-18l40 44H49l40-44H71l32-40H87z" fill="#3f6040"/><path d="M121 22l34 48h-16l32 40h-18l40 44h-72z" fill="#000" opacity=".18"/><path d="M121 46v112M121 80l-18 16M121 80l18 16M121 118l-28 20M121 118l28 20" stroke="#a9c48e" stroke-width="2" fill="none"/><g><ellipse cx="186" cy="200" rx="30" ry="24" fill="#8a5330"/><ellipse cx="182" cy="198" rx="24" ry="20" fill="#d9a56c"/><g fill="none" stroke="#9a6236" stroke-width="2"><ellipse cx="182" cy="198" rx="16" ry="13"/><ellipse cx="182" cy="198" rx="8" ry="6"/></g></g>',
leather:'<path d="M70 40l30-14 22 16 22-16 34 14-14 34 14 62 24 44-38 14-22-20-24 24-24-22-36 16-18-40 36-44 8-54z" fill="#6d3424"/><path d="M122 42v166" stroke="#4a2015" stroke-width="10" opacity=".35"/><path d="M80 48l20-9 22 16 22-16 24 10-12 28 14 66 20 36-24 9-23-21-23 24-23-22-25 11-11-27 31-40 8-58z" fill="none" stroke="#eec59c" stroke-width="2" stroke-dasharray="7 6"/><path d="M186 40q26 20 10 48" stroke="#a8743c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M188 84l-6 20 16-4z" fill="#a8743c"/>',
vanilla:stem('M30 40C90 20 150 40 210 30')+leaf(60,36,150,1.5,'#587a32')+leaf(150,38,30,1.7,'#48662a')+'<path d="M108 40C116 100 96 160 62 208M124 40C142 110 134 170 112 216" fill="none" stroke="#4a2a17" stroke-width="10" stroke-linecap="round"/><path d="M106 60C110 108 94 152 70 190" fill="none" stroke="#9a6a3e" stroke-width="2" stroke-linecap="round"/>'+[0,72,144,216,288].map(a=>`<ellipse cx="170" cy="94" rx="14" ry="32" fill="#fbe7a8" stroke="#c28f2e" stroke-width="2" transform="rotate(${a} 170 122)"/>`).join('')+'<circle cx="170" cy="122" r="12" fill="#e0a32e"/>'
};
let dictId=pick[0];
$('dictList').innerHTML=groups.map(g=>`<div><h4>${esc(g.name)}</h4><p>${esc(g.note)}</p><div class="row">${list(g.id).map(x=>`<button type="button" data-dict="${x.id}"><i style="background:${x.color}"></i>${esc(x.name)}</button>`).join('')}</div></div>`).join('');
$('dictArt').innerHTML=S.ingredients.map(x=>`<svg viewBox="0 0 240 240" data-plant="${x.id}" role="img" aria-label="${esc(x.name)} 그림" hidden><circle cx="120" cy="120" r="112" fill="${x.color}" opacity=".16"/>${plants[x.art]||`<circle cx="120" cy="120" r="60" fill="${x.color}"/>`}</svg>`).join('');
const showDict=id=>{const x=byId(id),g=S.groups.find(g=>g.id===x.group);dictId=id;
$('dictArt').querySelectorAll('svg').forEach(s=>s.toggleAttribute('hidden',s.dataset.plant!==id));
$('dictGroup').textContent=`${g.name}, ${g.hold}`;$('dictName').textContent=x.name;$('dictPlant').textContent=x.plant;$('dictDesc').textContent=x.text;
document.querySelectorAll('[data-dict]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dict===id))};
$('dictList').addEventListener('click',e=>{const b=e.target.closest?.('[data-dict]');if(b)showDict(b.dataset.dict)});
showDict(dictId);

const giftArt={
strips:'<path d="M20 82h120v42H20z" fill="#d8a96a"/><g fill="#fffaf0"><path d="M42 82l-14-64 12-3 16 67zM74 82V10h12v72zM106 82l18-66 12 3-16 63z"/></g><path d="M28 18l12-3 4 17-12 3z" fill="#ec9a22"/><path d="M74 10h12v18H74z" fill="#cf4f68"/><path d="M124 16l12 3-5 17-11-3z" fill="#86a446"/><path d="M20 100h120v24H20z" fill="#b98447"/>',
perfume:'<path d="M22 66h116v60H22z" fill="#f1d9a0"/><path d="M16 52h128v18H16z" fill="#fbeac0"/><path d="M72 52h16v74H72z" fill="#3f6040"/><path d="M80 52C56 20 34 36 52 48zM80 52c24-32 46-16 28-4z" fill="#3f6040"/><circle cx="80" cy="50" r="8" fill="#2c4a2e"/>',
candles:'<path d="M14 78h132v48H14z" fill="#a4663a"/><g fill="#fdf1d6"><path d="M28 46h44v54H28zM88 46h44v54H88z"/></g><g fill="#c94a64"><path d="M28 66h44v20H28z"/></g><path d="M88 66h44v20H88z" fill="#5e9aa6"/><g fill="#ffd05a"><path d="M50 18c10 12 9 24 0 24s-10-12 0-24zM110 18c10 12 9 24 0 24s-10-12 0-24z"/></g><path d="M14 92h132v34H14z" fill="#8a5330"/>'
};
$('gifts').innerHTML=S.gifts.map(g=>`<li><svg viewBox="0 0 160 136" aria-hidden="true"><ellipse cx="86" cy="127" rx="74" ry="7" fill="#000" opacity=".3"/>${giftArt[g.art]||giftArt.perfume}</svg><h3>${esc(g.name)}</h3><p>${esc(g.text)}</p><strong>${won(g.price)}</strong><a class="go" href="#ask" data-kind="선물 주문">주문 문의<span class="sr">: ${esc(g.name)}</span></a></li>`).join('');
$('groupText').textContent=S.group.text;$('groupPrice').textContent=`한 사람 ${won(S.group.price)}`;$('groupRange').textContent=`${S.group.min}명에서 ${S.group.max}명`;

const makerSvg=()=>`<svg viewBox="0 0 400 420" role="img" aria-label="시향지 냄새를 맡는 ${esc(S.perfumer.role)} 그림"><rect width="400" height="420" fill="#2f6470"/><path d="M0 0h400v96H0z" fill="#285763"/><path d="M20 92h360v10H20z" fill="#d8a96a"/>${['#ec9a22','#86a446','#cf4f68','#d9ab5c','#9a5b33','#8fbcc4'].map((c,i)=>`<path d="M${40+i*58} 52h30v40h-30z" fill="${c}"/><path d="M${48+i*58} 38h14v14h-14z" fill="#1d1712"/><path d="M${45+i*58} 64h20v18h-20z" fill="#fbf2dc"/>`).join('')}<path d="M96 420C98 290 140 252 208 252s112 40 116 168z" fill="#c94a64"/><path d="M166 262l42 56 42-56z" fill="#fbf2dc"/><path d="M190 228h38v40q-19 16-38 0z" fill="#d79c7c"/><ellipse cx="208" cy="182" rx="54" ry="62" fill="#edbb9a"/><path d="M150 196C136 116 176 98 212 100c52 2 72 40 62 116l-12 24c4-46-2-70-14-90-22 20-56 28-92 22-2 20 0 46 4 66z" fill="#2c1c16"/><path d="M178 188q10-8 20 0M222 188q10-8 20 0" stroke="#2c1c16" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M196 224q14 8 28 0" stroke="#9a4a3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M108 372C118 318 140 300 164 268l20 18c-14 36-24 72-40 100z" fill="#a93852"/><path d="M162 270q4-24 22-30l12 12-12 34z" fill="#edbb9a"/><path d="M180 254l28-42 8 6-26 42z" fill="#fffaf0"/><path d="M200 224l8-12 8 6-8 12z" fill="#ec9a22"/><path d="M0 368h400v52H0z" fill="#d8a96a"/><path d="M0 368h400v9H0z" fill="#f0cb92"/><g><path d="M292 310h40v58h-40z" fill="#fdf1d6"/><path d="M296 338h32v26h-32z" fill="#ec9a22"/><path d="M304 292h16v18h-16z" fill="#1d1712"/><path d="M40 330h34v38H40z" fill="#86a446"/><path d="M50 316h14v14H50z" fill="#1d1712"/></g></svg>`;
$('makerArt').innerHTML=makerSvg();
if(S.perfumer.image){const img=new Image();img.alt=S.perfumer.name;img.onload=()=>$('makerArt').replaceChildren(img);img.src=S.perfumer.image}
$('makerBio').innerHTML=`<p class="role">${esc(S.perfumer.role)}</p><h2>${esc(S.perfumer.name)}</h2><p>${esc(S.perfumer.bio)}</p>`;

$('front').innerHTML=`<svg viewBox="0 0 600 460" role="img" aria-label="1층 서점 옆 계단으로 올라가는 2층 공방 건물"><ellipse cx="300" cy="446" rx="290" ry="10" fill="#000" opacity=".2"/><path d="M50 40h500v404H50z" fill="#b5603c"/><path d="M38 28h524v18H38z" fill="#5c2f24"/><g stroke="#a04f30" stroke-width="2">${[70,92,114,136,158,180,202,224].map(y=>`<path d="M50 ${y}h500"/>`).join('')}</g>${[92,240,388].map((x,i)=>`<path d="M${x} 200v-90a60 46 0 0 1 120 0v90z" fill="#ffe9b0"/><path d="M${x+60} 66v134M${x} 134h120" stroke="#5c2f24" stroke-width="6"/><path d="M${x-8} 200h136v12H${x-8}z" fill="#f1d9a0"/>${[0,1,2].map(k=>`<path d="M${x+14+k*34} ${170+(k===i?-8:0)}h22v${30+(k===i?8:0)}h-22z" fill="${['#ec9a22','#cf4f68','#86a446'][(i+k)%3]}"/><path d="M${x+20+k*34} ${160+(k===i?-8:0)}h10v10h-10z" fill="#2a1a10"/>`).join('')}`).join('')}<path d="M70 232h460v38H70z" fill="#24140a"/><text x="300" y="259" text-anchor="middle" font-size="26" fill="#f8ecd4" style="font-family:'Gowun Batang','Batang',serif;font-weight:700">${esc(S.name)}</text><path d="M70 290h330v154H70z" fill="#3f6040"/><path d="M86 306h220v122H86z" fill="#dff0e6"/>${[336,374,412].map(y=>`<path d="M86 ${y}h220v6H86z" fill="#8a5330"/>${Array.from({length:17},(_,i)=>`<path d="M${92+i*12.4} ${y-22-(i*7)%9}h9v${22+(i*7)%9}h-9z" fill="${['#c94a64','#ec9a22','#2f6470','#f1d9a0','#5c2f24'][(i+y)%5]}"/>`).join('')}`).join('')}<path d="M322 312h62v132h-62z" fill="#8a5330"/><circle cx="332" cy="380" r="4" fill="#f1d9a0"/><path d="M416 290h114v154H416z" fill="#24140a"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${420+i*6} ${424-i*18}h${106-i*6}v18h-${106-i*6}z" fill="${i%2?'#c9955c':'#e0b47c'}"/>`).join('')}<path d="M422 404L520 296" stroke="#f1d9a0" stroke-width="6" stroke-linecap="round"/><path d="M0 444h600v6H0z" fill="#5c2f24"/></svg>`;

const form=$('form'),KEY='scent-ask',kinds=['수업 예약','단체 수업','선물 주문','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const syncText=()=>{
const ta=$('f-text'),rest=ta.value.replace(/^\[배합\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const name=scentName.trim();
const line=`[배합] ${name?`향 이름 ${name} / `:''}${$('f-mix').value} / ${$('f-product').value}, ${people}명 / ${$('f-won').value}`;
ta.value=rest?`${line}\n\n${rest}`:`${line}\n\n`;
save();
};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
fillForm();
if(touched)syncText();

paint(themeId);setMixed(false);
$('dictAdd').addEventListener('click',()=>{const x=byId(dictId),i=groups.findIndex(g=>g.id===x.group);pick[i]=dictId;tab=i;touched=true;update();laterMix(2200)});

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);touched=true;savePlan();fillForm();syncText()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
