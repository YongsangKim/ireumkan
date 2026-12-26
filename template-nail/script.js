{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{if(!m)return '0분';const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};

const FINGERS_L=[
{key:'L0',label:'왼손 새끼손가락',x:48,y:92,bx:72,by:178,w:32,bw:40,rot:-10,nw:22,nh:31},
{key:'L1',label:'왼손 약지',x:108,y:50,bx:122,by:160,w:35,bw:44,rot:-4,nw:25,nh:36},
{key:'L2',label:'왼손 중지',x:168,y:34,bx:168,by:154,w:37,bw:46,rot:0,nw:26,nh:38},
{key:'L3',label:'왼손 검지',x:228,y:52,bx:214,by:160,w:36,bw:45,rot:5,nw:25,nh:36},
{key:'L4',label:'왼손 엄지',x:288,y:120,bx:234,by:188,w:40,bw:46,rot:26,nw:27,nh:36}
];
const FINGERS_R=[
{key:'R0',label:'오른손 엄지',x:52,y:120,bx:106,by:188,w:40,bw:46,rot:-26,nw:27,nh:36},
{key:'R1',label:'오른손 검지',x:112,y:52,bx:126,by:160,w:36,bw:45,rot:-5,nw:25,nh:36},
{key:'R2',label:'오른손 중지',x:172,y:34,bx:172,by:154,w:37,bw:46,rot:0,nw:26,nh:38},
{key:'R3',label:'오른손 약지',x:232,y:50,bx:218,by:160,w:35,bw:44,rot:4,nw:25,nh:36},
{key:'R4',label:'오른손 새끼손가락',x:292,y:92,bx:268,by:178,w:32,bw:40,rot:10,nw:22,nh:31}
];
const ALL_FINGERS=[...FINGERS_L,...FINGERS_R];

const polishById=id=>S.polishes.find(p=>p.id===id)||S.polishes[0];
const styleById=id=>S.styles.find(x=>x.id===id)||S.styles[0];

const nailPlateSvg=(cid,nx,ny,nw,nh,rot,paint)=>{
const rx=nw/2,ry=nh/2;
const shape=`M${-rx} ${ry*0.35} C${-rx} ${-ry*0.95} ${-rx*0.4} ${-ry} 0 ${-ry} C${rx*0.4} ${-ry} ${rx} ${-ry*0.95} ${rx} ${ry*0.35} C${rx} ${ry*0.92} ${rx*0.5} ${ry} 0 ${ry} C${-rx*0.5} ${ry} ${-rx} ${ry*0.92} ${-rx} ${ry*0.35} Z`;
let inner=`<rect x="${-rx-2}" y="${-ry-2}" width="${nw+4}" height="${nh+4}" style="fill:var(--bare)"/><ellipse cx="0" cy="${ry*0.78}" rx="${rx*0.6}" ry="${ry*0.28}" fill="#fff" opacity=".6"/>`;
if(paint){
const p=polishById(paint.c);
const dotCol=p.id==='milk'?'#3A3236':'#FFFFFF';
if(paint.s==='french'){
inner=`<rect x="${-rx-2}" y="${-ry-2}" width="${nw+4}" height="${nh+4}" fill="#F6E3E6"/><path d="M${-rx-2} ${-ry*0.16} Q0 ${ry*0.24} ${rx+2} ${-ry*0.16} V${-ry-2} H${-rx-2} Z" fill="${p.hex}"/><path d="M${-rx*0.45} ${-ry*0.65} Q${-rx*0.2} 0 ${-rx*0.35} ${ry*0.6}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
}else if(paint.s==='dot'){
inner=`<rect x="${-rx-2}" y="${-ry-2}" width="${nw+4}" height="${nh+4}" fill="${p.hex}"/><circle cx="0" cy="${-ry*0.34}" r="3.1" fill="${dotCol}"/><circle cx="${-rx*0.38}" cy="${ry*0.16}" r="2.8" fill="${dotCol}"/><circle cx="${rx*0.38}" cy="${ry*0.16}" r="2.8" fill="${dotCol}"/><path d="M${-rx*0.48} ${-ry*0.55} Q${-rx*0.25} 0 ${-rx*0.38} ${ry*0.55}" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".35"/>`;
}else if(paint.s==='pearl'){
inner=`<rect x="${-rx-2}" y="${-ry-2}" width="${nw+4}" height="${nh+4}" fill="${p.hex}"/><path d="M${-rx*0.48} ${-ry*0.55} Q${-rx*0.25} 0 ${-rx*0.38} ${ry*0.55}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/><circle cx="0" cy="${ry*0.34}" r="5.6" fill="#ECE6E1" stroke="#B7AAA0" stroke-width=".9"/><circle cx="-1.8" cy="${ry*0.34-1.8}" r="1.9" fill="#FFFFFF"/>`;
}else{
inner=`<rect x="${-rx-2}" y="${-ry-2}" width="${nw+4}" height="${nh+4}" fill="${p.hex}"/><path d="M${-rx*0.48} ${-ry*0.58} Q${-rx*0.22} 0 ${-rx*0.38} ${ry*0.58}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".42"/>`;
}
}
return `<g transform="translate(${nx} ${ny}) rotate(${rot})"><defs><clipPath id="${cid}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${cid})">${inner}</g><path d="${shape}" fill="none" style="stroke:var(--skin-line)" stroke-width="1.2"/></g>`;
};

const renderHandSvg=(side,nails)=>{
const list=side==='L'?FINGERS_L:FINGERS_R;
const handL='M104 246 L102 234 C72 220 56 196 54 166 L32 96 C28 80 42 72 54 78 C62 82 66 90 70 104 L82 146 C86 150 92 148 93 142 L90 52 C90 34 108 30 120 38 C126 43 128 52 129 64 L134 136 C137 142 146 142 148 136 L149 36 C149 18 168 15 180 24 C186 30 187 40 187 52 L189 136 C191 142 200 142 203 136 L209 54 C210 38 228 34 240 44 C246 50 247 60 245 72 L238 152 C238 160 246 164 252 156 L274 114 C282 98 302 102 308 118 C312 128 308 140 300 152 L268 202 C254 220 242 230 234 236 L232 246';
const creasesL='<path d="M46 122 Q54 118 62 122 M103 94 Q112 90 121 94 M160 84 Q169 80 178 84 M215 96 Q224 92 233 96 M264 150 Q274 154 282 162" fill="none" style="stroke:var(--skin-line)" stroke-width="1" opacity=".36" stroke-linecap="round"/>';
const handGroup=side==='L'
?`<path d="${handL} Z" style="fill:var(--skin1)"/><path d="${handL}" fill="none" style="stroke:var(--skin-line)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>${creasesL}`
:`<g transform="translate(340 0) scale(-1 1)"><path d="${handL} Z" style="fill:var(--skin1)"/><path d="${handL}" fill="none" style="stroke:var(--skin-line)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>${creasesL}</g>`;
const nailLayers=list.map(f=>nailPlateSvg(`nc-${f.key}`,f.x,f.y+4,f.nw,f.nh,f.rot,nails[f.key])).join('');
return `<svg viewBox="14 8 312 236" aria-hidden="true">${handGroup}${nailLayers}</svg>`;
};

const renderSampleSvg=(sample,idx)=>{
const tips=sample.preset.map((item,i)=>nailPlateSvg(`sp-${idx}-${i}`,44+i*58,92,38,68,0,item)).join('');
return `<svg viewBox="0 0 320 200" aria-hidden="true"><rect width="320" height="200" style="fill:var(--panel)"/><rect x="18" y="138" width="284" height="14" rx="2" style="fill:var(--surface);stroke:var(--line)" stroke-width="1.5"/>${tips}</svg>`;
};

const artistSvg=()=>`<svg viewBox="0 0 280 280" role="img" aria-label="네일 시술을 하는 네일리스트 그림"><rect width="280" height="280" style="fill:var(--panel)"/><circle cx="140" cy="96" r="40" style="fill:var(--skin1);stroke:var(--skin-line)" stroke-width="1.5"/><path d="M98 92 Q140 44 182 92 Q178 60 140 56 Q102 60 98 92 Z" style="fill:var(--ink)"/><path d="M68 256 C68 182 98 154 140 154 C182 154 212 182 212 256 Z" style="fill:var(--ink)"/><path d="M114 156 L140 202 L166 156" fill="none" style="stroke:var(--bg)" stroke-width="3"/><rect x="0" y="236" width="280" height="44" style="fill:var(--surface);stroke:var(--line)" stroke-width="1.5"/><rect x="86" y="206" width="16" height="30" fill="#C82848"/><rect x="90" y="190" width="8" height="16" style="fill:var(--ink)"/><rect x="110" y="210" width="16" height="26" fill="#F3ECE4" stroke="#262024" stroke-width="1"/><rect x="114" y="194" width="8" height="16" style="fill:var(--ink)"/><rect x="176" y="212" width="38" height="24" rx="3" style="fill:var(--accent)"/></svg>`;

const frontSvg=()=>{
const bottles=S.polishes.map((p,i)=>`<g transform="translate(${104+i*50} 266)"><rect x="0" y="14" width="24" height="34" rx="3" fill="${p.hex}" stroke="#262024" stroke-width="1.4"/><rect x="6" y="0" width="12" height="14" style="fill:var(--ink)"/></g>`).join('');
return `<svg viewBox="0 0 620 440" role="img" aria-label="매니큐어 선반이 보이는 네일샵 앞모습"><rect x="30" y="36" width="560" height="390" style="fill:var(--surface);stroke:var(--line)" stroke-width="2.5"/><rect x="20" y="24" width="580" height="20" style="fill:var(--ink)"/><text x="310" y="98" text-anchor="middle" font-size="38" style="fill:var(--ink);font-family:'Do Hyeon','Malgun Gothic',sans-serif">${esc(S.name)}</text><rect x="66" y="136" width="322" height="218" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><line x1="84" y1="224" x2="370" y2="224" style="stroke:var(--line)" stroke-width="2"/><line x1="84" y1="316" x2="370" y2="316" style="stroke:var(--line)" stroke-width="2"/>${bottles}<rect x="420" y="136" width="136" height="290" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><rect x="438" y="156" width="100" height="142" style="fill:var(--surface);stroke:var(--line)" stroke-width="1.5"/><circle cx="442" cy="336" r="5" style="fill:var(--accent)"/><line x1="0" y1="426" x2="620" y2="426" style="stroke:var(--line)" stroke-width="3"/></svg>`;
};

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const KEY_N='nail-design';
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let polishId=S.polishes[0].id;
let styleId=S.styles[0].id;
let activeHand='L';
let nails={};
let touched=false;
const cloneInit=()=>{const o={};if(S.initialNails)ALL_FINGERS.forEach(f=>{const v=S.initialNails[f.key];if(v&&S.polishes.some(p=>p.id===v.c)&&S.styles.some(st=>st.id===v.s))o[f.key]={c:v.c,s:v.s}});return o};
nails=cloneInit();

const buildHandBox=(boxId,side,list,tagText)=>{
const box=$(boxId);
const hits=list.map(f=>`<button type="button" class="nail-hit" data-nail="${f.key}" style="left:${((f.x-14)/312*100).toFixed(2)}%;top:${((f.y-4)/236*100).toFixed(2)}%" aria-pressed="false" aria-label="${esc(f.label)} 칠하기"></button>`).join('');
box.innerHTML=`<span class="hand-tag">${tagText}</span><div class="hand-svg" id="svg-${side}"></div>${hits}`;
};
buildHandBox('handL','L',FINGERS_L,'왼손');
buildHandBox('handR','R',FINGERS_R,'오른손');

$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-pressed="${t.id===themeId}">${esc(t.name)}</button>`).join('');

$('polishes').innerHTML=S.polishes.map(p=>`<button type="button" class="polish-btn" data-polish="${p.id}" aria-pressed="${p.id===polishId}"><span class="dot-sw" style="background:${p.hex}"></span><span>${esc(p.name)}</span></button>`).join('');

$('styles').innerHTML=S.styles.map(st=>`<button type="button" class="style-btn" data-style="${st.id}" aria-pressed="${st.id===styleId}"><span>${esc(st.name)}</span><span class="style-add">${st.addPrice?'+'+st.addPrice.toLocaleString('ko-KR'):'기본'}</span></button>`).join('');

$('priceBoard').innerHTML=S.menu.map(g=>`<div class="price-col"><h3>${esc(g.title)}</h3><ul>${g.items.map(it=>`<li><span class="p-name">${esc(it.name)}</span><span class="p-val">${won(it.price)}</span><span class="p-min">약 ${fmtMin(it.min)}</span></li>`).join('')}</ul></div>`).join('');

$('sampleGrid').innerHTML=S.samples.map((sp,idx)=>`<article class="sample-card"><div class="sample-art${sp.image?' photo':''}">${sp.image?`<img src="${esc(sp.image)}" alt="${esc(sp.title)}" data-pic="${idx}">`:renderSampleSvg(sp,idx)}</div><div class="sample-body"><h3>${esc(sp.title)}</h3><p>${esc(sp.desc)}</p><button type="button" class="sample-apply" data-sample="${sp.id}">이 조합 칠해보기</button></div></article>`).join('');

if(S.photoNote&&S.samples.some(x=>x.image)){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=false}
$('sampleGrid').querySelectorAll('[data-pic]').forEach(img=>img.addEventListener('error',()=>{const i=+img.dataset.pic,x=S.samples[i],box=img.parentElement;if(!box||!x)return;box.classList.remove('photo');box.innerHTML=renderSampleSvg(x,i);if(!$('sampleGrid').querySelector('.sample-art.photo'))$('photoNote').hidden=true},{once:true}));
$('artistBio').innerHTML=`<p class="role">${esc(S.artist.role)}</p><h2>${esc(S.artist.name)}</h2><p>${esc(S.artist.bio)}</p>`;
$('artistArt').innerHTML=S.artist.image?`<img src="${esc(S.artist.image)}" alt="${esc(S.artist.name)}">`:artistSvg();
$('front').innerHTML=frontSvg();

const form=$('form'),KEY='shop-ask',kinds=['손 젤 예약','발 젤 예약','케어·제거','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const calcDesign=()=>{
const keys=Object.keys(nails).filter(k=>nails[k]);
let price=0,min=0;
const groups={};
keys.forEach(k=>{
const n=nails[k],p=polishById(n.c),st=styleById(n.s);
price+=S.baseNailPrice+st.addPrice;
min+=S.baseNailMin+st.addMin;
const label=`${p.name} ${st.name}`;
groups[label]=(groups[label]||0)+1;
});
const desc=Object.entries(groups).map(([k,v])=>`${k} ${v}`).join(', ');
return {count:keys.length,price,min,desc};
};

const orderSummary=()=>{
const d=calcDesign();
if(!d.count)return '';
return `[네일 예약] ${d.count}손가락 (${d.desc}) / 합계 ${won(d.price)} / 약 ${fmtMin(d.min)}`;
};

const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[네일 예약\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderSummary();
ta.value=line?(stripped?`${line}\n\n${stripped}`:line):stripped;
save();
};

const saveNail=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_N,JSON.stringify({nails,polishId,styleId,activeHand,themeId,touched:true}))}catch{}};

const updateUI=sync=>{
const d=calcDesign();
const cntL=FINGERS_L.filter(f=>nails[f.key]).length;
const cntR=FINGERS_R.filter(f=>nails[f.key]).length;
$('nailCount').textContent=`${d.count} / 10손가락`;
$('nailTotal').textContent=won(d.price);
$('nailTime').textContent=d.min?`약 ${fmtMin(d.min)}`:'0분';
$('f-pick').value=d.count?`${d.count}손가락 (${d.desc})`:'';$('f-won').value=d.count?won(d.price):'';$('f-time').value=d.min?`약 ${fmtMin(d.min)}`:'';
$('cntL').textContent=`${cntL}/5`;
$('cntR').textContent=`${cntR}/5`;

$('svg-L').innerHTML=renderHandSvg('L',nails);
$('svg-R').innerHTML=renderHandSvg('R',nails);

ALL_FINGERS.forEach(f=>{
const btn=document.querySelector(`.nail-hit[data-nail="${f.key}"]`);
if(!btn)return;
const n=nails[f.key];
btn.setAttribute('aria-pressed',n?'true':'false');
btn.setAttribute('aria-label',n?`${f.label}, ${polishById(n.c).name} ${styleById(n.s).name} 칠해짐`:`${f.label} 칠하기`);
});

$('handL').classList.toggle('active',activeHand==='L');
$('handR').classList.toggle('active',activeHand==='R');
document.querySelectorAll('#handTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hand===activeHand?'true':'false'));
document.querySelectorAll('#polishes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.polish===polishId?'true':'false'));
document.querySelectorAll('#styles button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.style===styleId?'true':'false'));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId?'true':'false'));

const tk=$('ticket');
if(d.count){
tk.innerHTML=`<div class="ticket-head"><strong>고른 디자인 (${d.count}손가락)</strong><span class="ticket-total">${won(d.price)} · 약 ${fmtMin(d.min)}</span></div><p class="ticket-body">${esc(d.desc)}</p>`;
}else{
tk.innerHTML=`<div class="ticket-head"><strong>고른 디자인</strong><span class="ticket-total">0원 · 0분</span></div><p class="ticket-body">첫 화면에서 손톱을 칠하면 여기와 내용 칸에 가격과 시간이 정리됩니다.</p>`;
}

if(sync)syncText();
saveNail();
};

const paint=id=>{
const t=S.themes.find(x=>x.id===id)||S.themes[0];
themeId=t.id;
document.body.dataset.d=t.id;
updateUI(false);
};
window.paintShop=paint;

$('themes').addEventListener('click',e=>{
const b=e.target.closest('[data-theme]');
if(b)paint(b.dataset.theme);
});

$('handTabs').addEventListener('click',e=>{
const b=e.target.closest('[data-hand]');
if(b){activeHand=b.dataset.hand;updateUI(false)}
});

$('polishes').addEventListener('click',e=>{
const b=e.target.closest('[data-polish]');
if(b){polishId=b.dataset.polish;updateUI(false)}
});

$('styles').addEventListener('click',e=>{
const b=e.target.closest('[data-style]');
if(b){styleId=b.dataset.style;updateUI(false)}
});

$('handsWrap').addEventListener('click',e=>{
const b=e.target.closest('.nail-hit');
if(!b)return;
touched=true;
const k=b.dataset.nail,cur=nails[k];
if(cur&&cur.c===polishId&&cur.s===styleId)delete nails[k];
else nails[k]={c:polishId,s:styleId};
updateUI(true);
});

$('paintAll').addEventListener('click',()=>{
touched=true;
ALL_FINGERS.forEach(f=>{nails[f.key]={c:polishId,s:styleId}});
updateUI(true);
});

$('clearAll').addEventListener('click',()=>{
touched=true;
nails={};
updateUI(true);
});

$('sampleGrid').addEventListener('click',e=>{
const b=e.target.closest('[data-sample]');
if(!b)return;
const sp=S.samples.find(x=>x.id===b.dataset.sample);
if(!sp)return;
touched=true;
FINGERS_L.forEach((f,i)=>{const it=sp.preset[i%sp.preset.length];nails[f.key]={c:it.c,s:it.s}});
FINGERS_R.forEach((f,i)=>{const it=sp.preset[(4-i+sp.preset.length)%sp.preset.length];nails[f.key]={c:it.c,s:it.s}});
updateUI(true);
$('top').scrollIntoView({behavior:'smooth'});
});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

try{
const oldN=JSON.parse(sessionStorage.getItem(KEY_N)||'null');
if(oldN&&oldN.touched){
touched=true;
if(oldN.themeId&&S.themes.some(t=>t.id===oldN.themeId))themeId=oldN.themeId;
if(oldN.polishId&&S.polishes.some(p=>p.id===oldN.polishId))polishId=oldN.polishId;
if(oldN.styleId&&S.styles.some(st=>st.id===oldN.styleId))styleId=oldN.styleId;
if(oldN.activeHand==='L'||oldN.activeHand==='R')activeHand=oldN.activeHand;
nails={};
if(oldN.nails&&typeof oldN.nails==='object'){
ALL_FINGERS.forEach(f=>{
const v=oldN.nails[f.key];
if(v&&S.polishes.some(p=>p.id===v.c)&&S.styles.some(st=>st.id===v.s))nails[f.key]={c:v.c,s:v.s};
});
}
}
}catch{}

document.body.dataset.d=themeId;
updateUI(touched);

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);touched=true;updateUI(true);save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
