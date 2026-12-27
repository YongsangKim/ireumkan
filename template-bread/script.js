{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const breadSvg=shape=>{
const shapes={
salt:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="64" rx="46" ry="9" fill="#000" opacity=".14"/><path d="M18 52Q24 22 60 22Q96 22 102 52Q90 62 60 62Q30 62 18 52Z" style="fill:var(--crust1)"/><path d="M36 27Q60 36 84 27M44 23Q60 30 76 23" fill="none" style="stroke:var(--crust2)" stroke-width="4" stroke-linecap="round"/><g fill="#fff" opacity=".9"><rect x="52" y="34" width="5" height="5" rx="1"/><rect x="63" y="38" width="4" height="4" rx="1"/><rect x="57" y="44" width="4" height="4" rx="1"/></g></svg>`,
loaf:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="68" rx="42" ry="7" fill="#000" opacity=".14"/><path d="M26 32Q26 14 44 14Q54 14 60 20Q66 14 76 14Q94 14 94 32V62H26Z" style="fill:var(--crust1)"/><rect x="30" y="34" width="60" height="28" rx="3" style="fill:var(--crumb)"/><path d="M26 32Q26 14 44 14Q54 14 60 20Q66 14 76 14Q94 14 94 32" fill="none" style="stroke:var(--crust2)" stroke-width="5"/></svg>`,
baguette:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="64" rx="50" ry="7" fill="#000" opacity=".14"/><rect x="10" y="30" width="100" height="28" rx="14" style="fill:var(--crust1)"/><path d="M30 34 42 54M54 34 66 54M78 34 90 54" style="stroke:var(--crumb)" stroke-width="5" stroke-linecap="round"/><path d="M12 46Q60 56 108 46" fill="none" style="stroke:var(--crust2)" stroke-width="3" opacity=".5"/></svg>`,
ciabatta:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="64" rx="46" ry="8" fill="#000" opacity=".14"/><rect x="18" y="24" width="84" height="36" rx="12" style="fill:var(--crumb);stroke:var(--crust1)" stroke-width="4"/><rect x="18" y="24" width="84" height="36" rx="12" style="fill:var(--crust1)" opacity=".75"/><circle cx="42" cy="40" r="5" fill="#22160E"/><circle cx="66" cy="36" r="4.5" fill="#22160E"/><circle cx="80" cy="46" r="5" fill="#22160E"/><path d="M30 32H90" stroke="#fff" stroke-width="3" opacity=".45" stroke-dasharray="10 8"/></svg>`,
campagne:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="65" rx="46" ry="8" fill="#000" opacity=".14"/><path d="M18 58A42 36 0 0 1 102 58Z" style="fill:var(--crust2)"/><path d="M34 38Q60 28 86 38M44 48Q60 40 76 48" fill="none" style="stroke:var(--crumb)" stroke-width="4" stroke-linecap="round"/><path d="M26 56H94" style="stroke:var(--crust1)" stroke-width="3"/></svg>`,
brioche:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="67" rx="38" ry="7" fill="#000" opacity=".14"/><path d="M28 40H92L84 64H36Z" style="fill:var(--crust2)"/><ellipse cx="60" cy="40" rx="34" ry="15" style="fill:var(--crust1)"/><circle cx="60" cy="22" r="14" style="fill:var(--crust1)"/><ellipse cx="55" cy="18" rx="5" ry="3" fill="#fff" opacity=".45"/></svg>`,
cinnamon:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="66" rx="40" ry="7" fill="#000" opacity=".14"/><rect x="24" y="26" width="72" height="36" rx="16" style="fill:var(--crust1)"/><path d="M60 44m-22 0a22 12 0 1 0 44 0a16 9 0 1 0-32 0a10 5 0 1 0 20 0" fill="none" style="stroke:var(--crust2)" stroke-width="4.5" stroke-linecap="round"/><path d="M34 32Q48 38 60 30Q74 38 86 32" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`,
fig:`<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="67" rx="44" ry="7" fill="#000" opacity=".14"/><path d="M22 30H98L92 64H28Z" style="fill:var(--crust2)"/><path d="M22 30Q60 12 98 30Z" style="fill:var(--crust1)"/><circle cx="48" cy="44" r="6" fill="#5D2430"/><circle cx="72" cy="48" r="6" fill="#5D2430"/><circle cx="60" cy="36" r="4" style="fill:var(--crumb)"/></svg>`
};
return shapes[shape]||shapes.salt;
};

const sceneSvg=id=>{
if(id==='oven')return `<svg viewBox="0 0 480 340" role="img" aria-label="돌판 데크 오븐 그림"><rect width="480" height="340" style="fill:var(--tray)"/><rect x="36" y="34" width="408" height="120" rx="4" style="fill:var(--surface)"/><rect x="52" y="50" width="376" height="88" style="fill:var(--crust2)"/><path d="M90 138A38 30 0 0 1 166 138ZM202 138A38 30 0 0 1 278 138ZM314 138A38 30 0 0 1 390 138Z" style="fill:var(--crust1)"/><rect x="36" y="180" width="408" height="120" rx="4" style="fill:var(--surface)"/><rect x="52" y="196" width="376" height="88" style="fill:var(--accent)" opacity=".85"/><rect x="86" y="246" width="110" height="38" rx="14" style="fill:var(--crumb)"/><rect x="234" y="246" width="150" height="38" rx="14" style="fill:var(--crust1)"/></svg>`;
if(id==='dough')return `<svg viewBox="0 0 400 250" role="img" aria-label="저온 발효 반죽 그림"><rect width="400" height="250" style="fill:var(--panel)"/><ellipse cx="200" cy="186" rx="124" ry="26" style="fill:var(--tray)"/><path d="M94 178A106 88 0 0 1 306 178Z" style="fill:var(--surface)"/><path d="M138 124Q200 100 262 124" fill="none" style="stroke:var(--crust1)" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="150" r="6" style="fill:var(--crust2)" opacity=".4"/><circle cx="236" cy="144" r="5" style="fill:var(--crust2)" opacity=".4"/></svg>`;
return `<svg viewBox="0 0 400 250" role="img" aria-label="종이 봉투에 담긴 빵 그림"><rect width="400" height="250" style="fill:var(--panel)"/><path d="M134 90 162 42 194 90Z" style="fill:var(--crust1)"/><rect x="196" y="36" width="42" height="90" rx="20" style="fill:var(--crust2)"/><path d="M110 88H290L274 224H126Z" style="fill:var(--surface);stroke:var(--line)" stroke-width="4"/><line x1="150" y1="152" x2="250" y2="152" style="stroke:var(--accent)" stroke-width="5"/></svg>`;
};

const bakerSvg=`<svg viewBox="0 0 380 420" role="img" aria-label="앞치마를 두른 제빵사 그림"><rect width="380" height="420" style="fill:var(--surface)"/><rect x="0" y="310" width="380" height="110" style="fill:var(--tray)"/><circle cx="190" cy="134" r="52" style="fill:var(--crumb)"/><path d="M136 126Q140 72 190 72Q240 72 244 126Z" style="fill:var(--tray)"/><path d="M118 310Q126 206 190 206Q254 206 262 310Z" style="fill:var(--accent)"/><rect x="150" y="216" width="80" height="94" style="fill:var(--surface)" opacity=".2"/><ellipse cx="190" cy="310" rx="88" ry="22" style="fill:var(--crust1)"/><path d="M146 306Q190 292 234 306" fill="none" style="stroke:var(--crumb)" stroke-width="5" stroke-linecap="round"/></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const paint=id=>{
const t=S.themes.find(x=>x.id===id)||S.themes[0];
document.body.dataset.d=t.id;
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===t.id));
};
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${esc(t.id)}" aria-pressed="${t.id===S.start}">${esc(t.name)}</button>`).join('');
$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});
paint(S.start);
window.paintShop=paint;

let slotIdx=Math.max(0,S.slots.findIndex(x=>x.time===S.startSlot));
let selectedId=S.breads.find(b=>b.time===S.slots[slotIdx].time)?.id||S.breads[0].id;
const cart={};
const CART_KEY='shop-bread-cart';
let lastAuto='';

const form=$('form'),KEY='bread-ask',kinds=['빵 예약','단체 주문','선물 포장','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const saveCart=()=>{try{sessionStorage.setItem(CART_KEY,JSON.stringify({cart,lastAuto,slotIdx,selectedId}))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
try{const saved=JSON.parse(sessionStorage.getItem(CART_KEY)||'null');if(saved){if(saved.cart&&typeof saved.cart==='object')for(const [k,v] of Object.entries(saved.cart))if(S.breads.some(b=>b.id===k)&&Number(v)>0)cart[k]=Number(v);if(typeof saved.lastAuto==='string')lastAuto=saved.lastAuto;if(Number.isInteger(saved.slotIdx)&&saved.slotIdx>=0&&saved.slotIdx<S.slots.length)slotIdx=saved.slotIdx;if(typeof saved.selectedId==='string'&&S.breads.some(b=>b.id===saved.selectedId))selectedId=saved.selectedId}}catch{}

const orderSummary=()=>{
const picked=S.breads.filter(b=>cart[b.id]>0);
if(!picked.length)return {line:'',total:0,picked};
const total=picked.reduce((sum,b)=>sum+b.price*cart[b.id],0);
const line=picked.map(b=>`${b.name} ${cart[b.id]}개`).join(', ')+', 합계 '+won(total);
return {line,total,picked};
};

const syncTextArea=()=>{
const ta=$('f-text');
const {line}=orderSummary();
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
saveCart();
};

const keepFocus=(root,fn)=>{
const a=document.activeElement;
let sel='';
if(a&&root.contains(a)){
if(a.dataset.bread)sel=`[data-bread="${a.dataset.bread}"]`;
else if(a.dataset.act&&a.dataset.id)sel=`[data-act="${a.dataset.act}"][data-id="${a.dataset.id}"]`;
else if(a.dataset.slot)sel=`[data-slot="${a.dataset.slot}"]`;
}
fn();
if(sel){const el=root.querySelector(sel);if(el)el.focus({preventScroll:true})}
};

$('timeBtns').innerHTML=S.slots.map((s,i)=>`<button type="button" data-slot="${i}" aria-pressed="${i===slotIdx}">${esc(s.time)}</button>`).join('');

const renderBag=()=>{
const {line,total,picked}=orderSummary();
$('bagTotal').textContent=won(total);
$('f-pick').value=picked.map(b=>`${b.name} ${cart[b.id]}개`).join(', ');$('f-won').value=picked.length?won(total):'';
$('bagList').textContent=picked.length?line:'진열대에서 빵을 눌러 담아 보세요.';
$('bagClear').disabled=!picked.length;
$('ticket').innerHTML=`<h3>예약 내역 미리보기</h3><p>${picked.length?esc(line):'아직 고른 빵이 없습니다. 위 진열대나 가격표에서 담아 보세요.'}</p>`;
};

const renderDetail=()=>{
keepFocus($('detail'),()=>{
const b=S.breads.find(x=>x.id===selectedId)||S.breads[0];
const count=cart[b.id]||0;
$('detail').innerHTML=`<div><h3>${esc(b.name)}</h3><div class="detail-meta">${esc(b.time)} 출고 · ${won(b.price)}</div><p>${esc(b.text)}</p></div>
<div class="qty" aria-label="${esc(b.name)} 개수 조절"><button type="button" data-act="dec" data-id="${esc(b.id)}" aria-label="${esc(b.name)} 한 개 빼기" aria-disabled="${count?'false':'true'}">-</button><span>${count}</span><button type="button" data-act="inc" data-id="${esc(b.id)}" aria-label="${esc(b.name)} 한 개 담기">+</button></div>`;
});
};

const renderRack=()=>{
const curSlot=S.slots[slotIdx];
$('clockTime').textContent=curSlot.time;
$('clockTitle').textContent=curSlot.title;
$('clockNote').textContent=curSlot.note;
$('timeRange').value=String(slotIdx);
$('timeBtns').querySelectorAll('[data-slot]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.slot)===slotIdx)));
const readyList=S.breads.filter(b=>b.time<=curSlot.time);
if(!readyList.some(b=>b.id===selectedId)&&readyList.length)selectedId=readyList[readyList.length-1].id;
$('rackCount').textContent=`진열된 빵 ${readyList.length} / ${S.breads.length}종`;
keepFocus($('rack'),()=>{
$('rack').innerHTML=S.breads.map(b=>{
const ready=b.time<=curSlot.time;
const cnt=cart[b.id]||0;
if(!ready){
return `<div class="slot empty" aria-label="${esc(b.name)} ${esc(b.time)} 예정"><span class="slot-wait">${esc(b.time)}<br>굽는 예정</span></div>`;
}
const art=picOf(b)?`<img src="${esc(b.image)}" alt="${esc(b.name)}" data-pic>`:breadSvg(b.shape);
return `<button type="button" class="slot ready${picOf(b)?' photo':''}" data-bread="${esc(b.id)}" aria-pressed="${b.id===selectedId}">${cnt?`<span class="slot-badge">${cnt}</span>`:''}<span class="slot-art">${art}</span><span class="slot-name">${esc(b.name)}</span><span class="slot-price">${won(b.price)}</span></button>`;
}).join('');
});
renderDetail();
};

const badPic=new Set();
const picOf=x=>x.image&&!badPic.has(x.image)?x.image:'';
const notePics=()=>document.querySelectorAll('.photo-note').forEach(p=>{p.textContent=S.photoNote||'';p.hidden=!S.photoNote||!p.closest('section').querySelector('img[data-pic]')});
const renderLedger=()=>{
keepFocus($('ledger'),()=>{
const pics=S.breads.some(picOf);
$('ledger').innerHTML=S.slots.map(s=>{
const list=S.breads.filter(b=>b.time===s.time);
return `<div class="batch"><div class="batch-time"><h3>${esc(s.time)}</h3><p>${esc(s.title)}</p></div><ul${pics?' class="pics"':''}>${list.map(b=>{
const cnt=cart[b.id]||0;
return `<li>${pics?`<div class="item-pic">${picOf(b)?`<img src="${esc(b.image)}" alt="${esc(b.name)}" data-pic>`:breadSvg(b.shape)}</div>`:''}<div class="item-info"><strong>${esc(b.name)}</strong><span>${esc(b.text)}</span></div><span class="item-price">${won(b.price)}</span><button type="button" class="item-add" data-act="inc" data-id="${esc(b.id)}">${cnt?`담음 (${cnt}) +`:'담기 +'}</button></li>`;
}).join('')}</ul></div>`;
}).join('');
});
};

const changeQty=(id,delta)=>{
const next=Math.max(0,(cart[id]||0)+delta);
if(next)cart[id]=next;else delete cart[id];
selectedId=id;
renderRack();
renderLedger();
renderBag();
syncTextArea();
};

$('timeRange').max=String(S.slots.length-1);
$('timeRange').addEventListener('input',e=>{slotIdx=Number(e.target.value);renderRack();saveCart()});
$('timeBtns').addEventListener('click',e=>{const b=e.target.closest('[data-slot]');if(b){slotIdx=Number(b.dataset.slot);renderRack();saveCart()}});
$('rack').addEventListener('click',e=>{
const btn=e.target.closest('[data-bread]');
if(!btn)return;
changeQty(btn.dataset.bread,1);
});
$('detail').addEventListener('click',e=>{
const btn=e.target.closest('[data-act]');
if(!btn)return;
if(btn.getAttribute('aria-disabled')==='true')return;
changeQty(btn.dataset.id,btn.dataset.act==='inc'?1:-1);
});
$('ledger').addEventListener('click',e=>{
const btn=e.target.closest('[data-act]');
if(!btn)return;
changeQty(btn.dataset.id,1);
});
$('bagClear').addEventListener('click',()=>{
Object.keys(cart).forEach(k=>delete cart[k]);
renderRack();
renderLedger();
renderBag();
syncTextArea();
});

const renderScenes=()=>{$('scenes').innerHTML=S.scenes.map(sc=>{
const art=picOf(sc)?`<img src="${esc(sc.image)}" alt="${esc(sc.title)}" data-pic>`:sceneSvg(sc.id);
return `<article class="scene-card"><div class="scene-art">${art}</div><div class="scene-body"><h3>${esc(sc.title)}</h3><p>${esc(sc.text)}</p></div></article>`;
}).join('')};
document.addEventListener('error',e=>{const img=e.target;if(!img.matches||!img.matches('img[data-pic]'))return;badPic.add(img.getAttribute('src'));renderRack();renderLedger();renderScenes();notePics()},true);
renderScenes();

$('bakerArt').innerHTML=S.baker.image?`<img src="${esc(S.baker.image)}" alt="${esc(S.baker.name)}">`:bakerSvg;
$('bakerInfo').innerHTML=`<h2>${esc(S.baker.name)}</h2><p class="baker-role">${esc(S.baker.role)}</p><p>${esc(S.baker.text)}</p><dl class="facts">${S.baker.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

$('front').innerHTML=`<svg viewBox="0 0 600 420" role="img" aria-label="빵 진열창이 보이는 가게 앞모습"><rect x="36" y="42" width="528" height="370" style="fill:var(--panel);stroke:var(--line)" stroke-width="4"/><rect x="24" y="24" width="552" height="72" style="fill:var(--ink)"/><text x="300" y="72" text-anchor="middle" font-size="36" style="fill:var(--bg);font-family:'Hahmlet','Malgun Gothic',serif;font-weight:900">${esc(S.name)}</text><rect x="68" y="132" width="310" height="206" style="fill:var(--surface);stroke:var(--line)" stroke-width="4"/><line x1="68" y1="234" x2="378" y2="234" style="stroke:var(--line)" stroke-width="4"/><ellipse cx="136" cy="218" rx="34" ry="14" style="fill:var(--crust1)"/><ellipse cx="222" cy="218" rx="34" ry="14" style="fill:var(--crust2)"/><ellipse cx="308" cy="218" rx="34" ry="14" style="fill:var(--crust1)"/><rect x="104" y="294" width="70" height="30" rx="12" style="fill:var(--crust2)"/><rect x="200" y="294" width="70" height="30" rx="12" style="fill:var(--crust1)"/><rect x="294" y="294" width="54" height="30" rx="8" style="fill:var(--crust2)"/><rect x="408" y="132" width="124" height="280" style="fill:var(--tray)"/><rect x="424" y="150" width="92" height="142" style="fill:var(--surface)"/><circle cx="436" cy="316" r="6" style="fill:var(--accent)"/><line x1="0" y1="412" x2="600" y2="412" style="stroke:var(--line)" stroke-width="6"/></svg>`;

renderRack();
renderLedger();
notePics();
renderBag();
if(Object.keys(cart).length)syncTextArea();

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
