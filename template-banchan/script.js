{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const dishSvg=id=>{
const svgs={
spinach:`<svg viewBox="0 0 140 96" aria-hidden="true"><ellipse cx="70" cy="54" rx="54" ry="32" fill="#2A5E2E"/><path d="M26 52 Q52 24 84 44 T118 54 M24 62 Q64 38 112 66 M34 38 Q70 28 106 42 M40 70 Q74 52 104 72" fill="none" stroke="#4D8C46" stroke-width="8" stroke-linecap="round"/><path d="M32 46 Q68 30 104 54 M38 64 Q72 46 108 60" fill="none" stroke="#72B565" stroke-width="4" stroke-linecap="round"/><g fill="#FFF3CC"><circle cx="52" cy="42" r="2"/><circle cx="76" cy="36" r="2"/><circle cx="88" cy="54" r="2"/><circle cx="64" cy="60" r="2"/><circle cx="44" cy="58" r="1.8"/></g></svg>`,
lotus:`<svg viewBox="0 0 140 96" aria-hidden="true">${[[44,44,22],[92,42,22],[68,62,23],[46,66,18]].map(([x,y,r])=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#7A4424" stroke="#4A2610" stroke-width="2"/><circle r="${r-3}" fill="#A6683C"/><circle cx="0" cy="0" r="2.6" fill="#5A2F16"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*r*0.48).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*r*0.48).toFixed(1)}" r="3.2" fill="#5A2F16"/>`).join('')}<path d="M${-r*0.5} ${-r*0.45} Q0 ${-r*0.7} ${r*0.45} ${-r*0.4}" fill="none" stroke="#F0C896" stroke-width="2" opacity=".6"/></g>`).join('')}<g fill="#FFF5D6"><circle cx="68" cy="56" r="1.8"/><circle cx="86" cy="46" r="1.8"/><circle cx="50" cy="48" r="1.8"/></g></svg>`,
pajeon:`<svg viewBox="0 0 140 96" aria-hidden="true">${[[44,50],[92,48],[68,62]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="24" fill="#3D7A36"/><circle r="20" fill="#F2CA52" stroke="#D19D2A" stroke-width="1.5"/><circle r="15" fill="#F7DC7E"/><ellipse cx="-4" cy="-3" rx="6" ry="3" fill="#D93B2B" transform="rotate(-20 -4 -3)"/><ellipse cx="5" cy="4" rx="4" ry="2.2" fill="#2E6B29"/></g>`).join('')}</svg>`,
anchovy:`<svg viewBox="0 0 140 96" aria-hidden="true"><ellipse cx="70" cy="54" rx="52" ry="30" fill="#A66B36" opacity=".32"/>${[[34,42,-18],[64,34,12],[96,42,-24],[44,62,20],[76,58,-12],[102,62,16],[56,48,30],[84,48,-30]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-16 0 Q0 -6 16 0 Q0 6 -16 0 Z" fill="#C9A87A" stroke="#7A5A32" stroke-width="1.2"/><circle cx="-11" cy="-1" r="1.5" fill="#261812"/></g>`).join('')}<g fill="#8C5228" stroke="#593114" stroke-width="1.2"><ellipse cx="54" cy="42" rx="9" ry="6" transform="rotate(-15 54 42)"/><ellipse cx="88" cy="56" rx="10" ry="6" transform="rotate(20 88 56)"/><ellipse cx="66" cy="68" rx="8" ry="5" transform="rotate(-10 66 68)"/></g></svg>`,
kimchi:`<svg viewBox="0 0 140 96" aria-hidden="true"><path d="M22 60 Q32 24 72 28 Q112 24 118 58 Q106 82 68 78 Q30 82 22 60 Z" fill="#C92E1C"/><path d="M28 54 Q56 34 92 48 Q112 52 108 68 Q74 78 36 68 Z" fill="#E04328"/><path d="M36 42 Q66 36 86 46 M44 62 Q74 56 102 64" fill="none" stroke="#F6E6C8" stroke-width="5" stroke-linecap="round" opacity=".82"/><g stroke="#3A8036" stroke-width="3" stroke-linecap="round"><line x1="48" y1="36" x2="62" y2="44"/><line x1="82" y1="42" x2="96" y2="34"/><line x1="60" y1="68" x2="76" y2="62"/></g></svg>`,
eggroll:`<svg viewBox="0 0 140 96" aria-hidden="true">${[[38,50,-12],[70,48,0],[102,52,12]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-18" y="-24" width="36" height="48" rx="10" fill="#F5C83B" stroke="#C9921A" stroke-width="2"/><path d="M0 0 m-9 0 a9 12 0 1 0 18 0 a6 8 0 1 0 -12 0" fill="none" stroke="#D99F1E" stroke-width="2.2"/><circle cx="-6" cy="-10" r="2.2" fill="#D94A26"/><circle cx="7" cy="9" r="2.2" fill="#3B823B"/></g>`).join('')}</svg>`,
pork:`<svg viewBox="0 0 140 96" aria-hidden="true"><ellipse cx="70" cy="56" rx="52" ry="30" fill="#8C1D12" opacity=".35"/>${[[46,44,-20],[86,42,16],[62,62,8],[96,62,-14],[42,64,24]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="22" ry="13" fill="#B52B1D" stroke="#6E140B" stroke-width="1.8"/><path d="M-14 -3 Q0 -8 14 -2" fill="none" stroke="#F08A6C" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>`).join('')}<path d="M38 40 Q56 48 64 34 M76 58 Q94 50 104 60" fill="none" stroke="#F7F0DC" stroke-width="3.5" stroke-linecap="round"/><g fill="#FFF5D6"><circle cx="68" cy="46" r="1.8"/><circle cx="80" cy="54" r="1.8"/><circle cx="56" cy="58" r="1.8"/></g></svg>`,
quail:`<svg viewBox="0 0 140 96" aria-hidden="true"><ellipse cx="70" cy="54" rx="50" ry="30" fill="#5E351A" opacity=".28"/>${[[46,40,-18],[88,38,20],[68,54,8],[44,66,14],[94,64,-16]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="16" ry="12" fill="#7A4522" stroke="#45240E" stroke-width="1.8"/><ellipse cx="-4" cy="-4" rx="5" ry="2.5" fill="#C99265" opacity=".7"/></g>`).join('')}<path d="M56 30 Q68 38 78 28 M58 72 Q72 64 84 74" fill="none" stroke="#366E32" stroke-width="6" stroke-linecap="round"/></svg>`
};
return svgs[id]||svgs.spinach;
};

const craftSvg=id=>{
if(id==='morning')return `<svg viewBox="0 0 360 270" role="img" aria-label="아침 반찬 조리 그림"><rect width="360" height="270" style="fill:var(--panel)"/><ellipse cx="180" cy="170" rx="110" ry="64" fill="#3B2418"/><ellipse cx="180" cy="166" rx="96" ry="54" fill="#F2CA52"/><circle cx="152" cy="156" r="22" fill="#3D7A36"/><circle cx="204" cy="162" r="22" fill="#B52B1D"/><circle cx="176" cy="186" r="20" fill="#7A4424"/></svg>`;
if(id==='pack')return `<svg viewBox="0 0 360 270" role="img" aria-label="밀폐 반찬 용기 그림"><rect width="360" height="270" style="fill:var(--panel)"/><rect x="66" y="76" width="228" height="134" rx="10" style="fill:var(--box-frame)"/><rect x="80" y="90" width="94" height="50" rx="4" fill="#FAF6EE"/><rect x="186" y="90" width="94" height="50" rx="4" fill="#FAF6EE"/><rect x="80" y="148" width="94" height="50" rx="4" fill="#FAF6EE"/><rect x="186" y="148" width="94" height="50" rx="4" fill="#FAF6EE"/></svg>`;
return `<svg viewBox="0 0 360 270" role="img" aria-label="재료 표기 라벨 그림"><rect width="360" height="270" style="fill:var(--panel)"/><rect x="84" y="62" width="192" height="146" rx="8" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><line x1="112" y1="112" x2="248" y2="112" style="stroke:var(--accent)" stroke-width="6" stroke-linecap="round"/><line x1="112" y1="144" x2="220" y2="144" style="stroke:var(--line)" stroke-width="4" stroke-linecap="round"/><line x1="112" y1="170" x2="196" y2="170" style="stroke:var(--muted)" stroke-width="4" stroke-linecap="round"/></svg>`;
};

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const paint=id=>{
const t=S.themes.find(x=>x.id===id)||S.themes[0];
document.body.dataset.d=t.id;
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===t.id)));
};
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${esc(t.id)}" aria-pressed="${t.id===S.start}">${esc(t.name)}</button>`).join('');
$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});
paint(S.start);
window.paintShop=paint;

let boxCount=S.startBox;
let picked=[...S.startPicked];
let lastAuto='';
const BAN_KEY='shop-banchan-state';
const form=$('form'),KEY='banchan-ask',kinds=['도시락 예약','정기 반찬','단체 도시락','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const saveState=()=>{try{sessionStorage.setItem(BAN_KEY,JSON.stringify({boxCount,picked,lastAuto}))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
let hadSaved=false;
try{const saved=JSON.parse(sessionStorage.getItem(BAN_KEY)||'null');if(saved){if(S.boxes.some(b=>b.count===saved.boxCount))boxCount=saved.boxCount;if(Array.isArray(saved.picked))picked=saved.picked.filter(id=>S.dishes.some(d=>d.id===id)).slice(0,boxCount);if(typeof saved.lastAuto==='string')lastAuto=saved.lastAuto;hadSaved=true}}catch{}

const calcOrder=()=>{
const items=picked.map(id=>S.dishes.find(d=>d.id===id)).filter(Boolean);
const total=items.reduce((s,d)=>s+d.price,0);
const counts={};
items.forEach(d=>counts[d.name]=(counts[d.name]||0)+1);
const listText=Object.entries(counts).map(([n,c])=>c>1?`${n} ${c}칸`:n).join(', ');
const line=items.length?`${boxCount}칸 도시락 (${listText}), 합계 ${won(total)}`:'';
return {items,total,listText,line};
};

const syncTextArea=()=>{
const ta=$('f-text');
const {line}=calcOrder();
const cur=ta.value;
let next=cur;
if(lastAuto&&cur.includes(lastAuto)){
if(line){next=cur.replace(lastAuto,line)}
else{next=cur.replace(lastAuto+'\n','').replace('\n'+lastAuto,'').replace(lastAuto,'')}
}else if(line&&!cur.includes(line)){
next=cur?`${line}\n${cur}`:line;
}
ta.value=next;
lastAuto=line;
save();
saveState();
};

const keepFocus=(root,fn)=>{
const a=document.activeElement;
let idx=-1;
if(a&&root.contains(a)&&a.dataset.cell!==undefined)idx=Number(a.dataset.cell);
fn();
if(idx>=0){
const el=root.querySelector(`[data-cell="${idx}"]`)||root.querySelector(`[data-cell="${Math.max(0,idx-1)}"]`)||$('dishBtns').querySelector('button');
if(el)el.focus({preventScroll:true});
}
};

const broken=new Set(),hasPhoto=d=>d.image&&!broken.has(d.id);
const dishArt=d=>hasPhoto(d)?`<img src="${esc(d.image)}" alt="" data-photo="${esc(d.id)}">`:dishSvg(d.id);

$('boxBtns').innerHTML=S.boxes.map(b=>`<button type="button" data-box="${b.count}" aria-pressed="false">${b.count}칸</button>`).join('');
$('dishBtns').innerHTML=S.dishes.map(d=>`<button type="button" data-dish="${esc(d.id)}" aria-pressed="false"><span class="d-left"><span class="d-name">${esc(d.name)}</span>${d.tags.length?`<span class="d-tags">${d.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</span>`:''}</span><span class="d-price">${won(d.price)}</span></button>`).join('');

const renderBento=(sync,notice)=>{
const box=S.boxes.find(b=>b.count===boxCount)||S.boxes[1];
const {items,total,listText,line}=calcOrder();
$('boxTitle').textContent=box.name;
$('fillCount').textContent=`${picked.length} / ${boxCount}칸 담김`;
if(notice!==undefined)$('trayNotice').textContent=notice;
const tray=$('bentoTray');
tray.dataset.cols=String(box.cols);
keepFocus(tray,()=>{
tray.innerHTML=[...Array(boxCount)].map((_,i)=>{
const id=picked[i];
if(!id)return `<div class="cell empty" aria-label="${i+1}번 빈칸">빈칸</div>`;
const d=S.dishes.find(x=>x.id===id);
return `<button type="button" class="cell filled${hasPhoto(d)?' photo':''}" data-cell="${i}" aria-label="${esc(d.name)} 빼기"><span class="cell-rm">빼기</span><span class="cell-art">${dishArt(d)}</span><span class="cell-name">${esc(d.name)}</span></button>`;
}).join('');
});
$('sumPrice').textContent=won(total);
$('f-box').value=`${boxCount}칸`;$('f-dish').value=items.length?listText:'담은 반찬 없음';$('f-won').value=won(total);
$('sumList').textContent=items.length?listText:'반찬을 눌러 빈칸에 담아 보세요.';
$('orderMemo').innerHTML=`<h3>도시락 구성 미리보기</h3><p>${items.length?esc(line):'아직 담은 반찬이 없습니다.'}</p>`;
$('boxBtns').querySelectorAll('[data-box]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.box)===boxCount)));
$('dishBtns').querySelectorAll('[data-dish]').forEach(b=>b.setAttribute('aria-pressed',String(picked.includes(b.dataset.dish))));
if(sync)syncTextArea();
};

$('boxBtns').addEventListener('click',e=>{
const b=e.target.closest('[data-box]');
if(!b)return;
const nextCount=Number(b.dataset.box);
let msg='';
if(picked.length>nextCount){
const removed=picked.slice(nextCount).map(id=>S.dishes.find(d=>d.id===id)?.name).filter(Boolean);
picked=picked.slice(0,nextCount);
msg=`${nextCount}칸으로 줄여 ${removed.join(', ')}이 빠졌습니다.`;
}
boxCount=nextCount;
renderBento(true,msg);
});

$('dishBtns').addEventListener('click',e=>{
const b=e.target.closest('[data-dish]');
if(!b)return;
if(picked.length>=boxCount){
renderBento(false,`${boxCount}칸이 모두 찼습니다. 도시락 안의 반찬을 눌러 비운 뒤 담아 주세요.`);
return;
}
picked.push(b.dataset.dish);
renderBento(true,'');
});

$('bentoTray').addEventListener('click',e=>{
const cell=e.target.closest('[data-cell]');
if(!cell)return;
const idx=Number(cell.dataset.cell);
if(idx>=0&&idx<picked.length){
picked.splice(idx,1);
renderBento(true,'');
}
});

const renderMenu=()=>{const some=S.dishes.some(hasPhoto);
if(S.photoNote){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=!some}
$('menuList').innerHTML=S.dishes.map(d=>`<div class="m-item">${some?`<span class="m-thumb">${dishArt(d)}</span>`:''}<div class="m-body"><strong>${esc(d.name)} ${d.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</strong><p>${esc(d.text)}</p></div><span class="m-price">${won(d.price)}</span></div>`).join('')};
renderMenu();
document.addEventListener('error',e=>{const id=e.target.dataset?.photo;if(!id||broken.has(id))return;broken.add(id);renderBento(false);renderMenu()},true);
$('craftGrid').innerHTML=S.kitchen.map(k=>{
const art=k.image?`<img src="${esc(k.image)}" alt="${esc(k.title)}">`:craftSvg(k.id);
return `<article class="c-item"><div class="c-art">${art}</div><h3>${esc(k.title)}</h3><p>${esc(k.text)}</p></article>`;
}).join('');

$('front').innerHTML=`<svg viewBox="0 0 600 400" role="img" aria-label="반찬 진열대가 보이는 가게 앞모습"><rect x="36" y="42" width="528" height="350" style="fill:var(--panel);stroke:var(--line)" stroke-width="3"/><rect x="24" y="24" width="552" height="70" style="fill:var(--ink)"/><text x="300" y="72" text-anchor="middle" font-size="38" style="fill:var(--bg);font-family:'Yeon Sung','Malgun Gothic',serif">${esc(S.name)}</text><rect x="68" y="130" width="310" height="196" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><rect x="92" y="160" width="80" height="52" rx="4" fill="#4D8C46"/><rect x="184" y="160" width="80" height="52" rx="4" fill="#F2CA52"/><rect x="276" y="160" width="80" height="52" rx="4" fill="#C92E1C"/><rect x="92" y="232" width="80" height="52" rx="4" fill="#A6683C"/><rect x="184" y="232" width="80" height="52" rx="4" fill="#B52B1D"/><rect x="276" y="232" width="80" height="52" rx="4" fill="#7A4522"/><rect x="408" y="130" width="124" height="262" style="fill:var(--box-frame)"/><rect x="424" y="148" width="92" height="136" style="fill:var(--surface)"/><circle cx="436" cy="306" r="6" style="fill:var(--accent)"/><line x1="0" y1="392" x2="600" y2="392" style="stroke:var(--line)" stroke-width="5"/></svg>`;

renderBento(hadSaved,'');

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);syncTextArea();save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
