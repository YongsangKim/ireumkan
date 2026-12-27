{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MAX=S.maxStems||15;
const SWATCH={paper:'#E5DCCB',sage:'#AEC4B0',slate:'#3A4752'};

const bloomSvg=id=>{
if(id==='peony')return `<g><circle cx="0" cy="-2" r="24" fill="#C9647A"/><circle cx="-10" cy="-8" r="15" fill="#DC7D92"/><circle cx="10" cy="-6" r="15" fill="#D57187"/><circle cx="0" cy="6" r="15" fill="#E698A9"/><circle cx="-6" cy="2" r="11" fill="#F2B4C2"/><circle cx="7" cy="0" r="10" fill="#EEABBA"/><circle cx="0" cy="-3" r="6" fill="#F9DCE2"/><circle cx="0" cy="-3" r="2.6" fill="#E8B84B"/></g>`;
if(id==='tulip')return `<g><path d="M-16 6C-20-12-10-26 0-30C10-26 20-12 16 6C12 16-12 16-16 6Z" fill="#D4503B"/><path d="M-14 4C-14-12-4-24 0-28C4-24 14-12 14 4C8 14-8 14-14 4Z" fill="#E86A52"/><path d="M-8 6C-8-8-2-18 0-22C2-18 8-8 8 6Z" fill="#F48F78"/></g>`;
if(id==='freesia')return `<g><path d="M0 16Q-6-4 4-24" fill="none" stroke="#4F7A4D" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(-8 -2) rotate(-28)"><path d="M0 8C-8 2-10-8-4-12C0-8 4-8 6-12C10-6 8 4 0 8Z" fill="#E7B938"/><circle cx="0" cy="-2" r="3" fill="#FFF1B5"/></g><g transform="translate(5 -14) rotate(14)"><path d="M0 8C-7 2-9-7-3-11C0-7 4-7 6-11C9-5 7 3 0 8Z" fill="#F2C94C"/><circle cx="0" cy="-2" r="2.6" fill="#FFF6CC"/></g><ellipse cx="6" cy="-28" rx="4" ry="7" transform="rotate(12 6 -28)" fill="#F7DC79"/></g>`;
if(id==='delphinium')return `<g><path d="M0 18V-34" stroke="#4D784B" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(-7 2)"><circle cx="0" cy="-6" r="5" fill="#5073B8"/><circle cx="6" cy="0" r="5" fill="#6488CE"/><circle cx="-6" cy="0" r="5" fill="#6488CE"/><circle cx="0" cy="6" r="5" fill="#5073B8"/><circle cx="0" cy="0" r="2.6" fill="#EDF3FF"/></g><g transform="translate(7 -10)"><circle cx="0" cy="-5" r="4.8" fill="#6488CE"/><circle cx="5" cy="0" r="4.8" fill="#7C9EE0"/><circle cx="-5" cy="0" r="4.8" fill="#7C9EE0"/><circle cx="0" cy="5" r="4.8" fill="#6488CE"/><circle cx="0" cy="0" r="2.3" fill="#EDF3FF"/></g><g transform="translate(-4 -23)"><circle cx="0" cy="-4.5" r="4.2" fill="#7C9EE0"/><circle cx="4.5" cy="0" r="4.2" fill="#9BB7EC"/><circle cx="-4.5" cy="0" r="4.2" fill="#9BB7EC"/><circle cx="0" cy="4.5" r="4.2" fill="#7C9EE0"/><circle cx="0" cy="0" r="2" fill="#FFFFFF"/></g><circle cx="2" cy="-34" r="3.6" fill="#9BB7EC"/></g>`;
if(id==='ranunculus')return `<g><circle cx="0" cy="-2" r="21" fill="#E69A6B"/><circle cx="0" cy="-2" r="16.5" fill="#F0B187"/><circle cx="0" cy="-2" r="12.5" fill="#F7C7A5"/><circle cx="0" cy="-2" r="8.5" fill="#FCDCC3"/><circle cx="0" cy="-2" r="4.5" fill="#E8A276"/><path d="M-12-2A12 12 0 0 1 12-2M-8-2A8 8 0 0 0 8-2" fill="none" stroke="#C87447" stroke-width="1.2" opacity=".65"/></g>`;
return `<g><path d="M0 22Q-2 0 1-30" fill="none" stroke="#5D7D69" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-10" cy="8" rx="9" ry="7" transform="rotate(-24 -10 8)" fill="#789E86"/><ellipse cx="10" cy="2" rx="9" ry="7" transform="rotate(24 10 2)" fill="#89AE96"/><ellipse cx="-9" cy="-8" rx="8.5" ry="6.5" transform="rotate(-20 -9 -8)" fill="#89AE96"/><ellipse cx="9" cy="-14" rx="8" ry="6" transform="rotate(20 9 -14)" fill="#9BBDA7"/><ellipse cx="-5" cy="-23" rx="6.5" ry="5" transform="rotate(-14 -5 -23)" fill="#A8C8B3"/><ellipse cx="2" cy="-31" rx="5" ry="4" fill="#B5D2BF"/></g>`;
};

const flowerThumb=f=>f.image?`<img src="${esc(f.image)}" alt="${esc(f.name)}">`:`<svg viewBox="-34 -42 68 72" aria-hidden="true">${bloomSvg(f.id)}</svg>`;

const layoutStems=list=>{
const n=list.length;
if(!n)return [];
if(n===1)return [{id:list[0],x:210,y:144,rot:-2,s:1.22}];
if(n===2)return [{id:list[0],x:180,y:152,rot:-14,s:1.14},{id:list[1],x:240,y:156,rot:13,s:1.14}];
if(n===3)return [{id:list[0],x:210,y:126,rot:0,s:1.1},{id:list[1],x:166,y:168,rot:-18,s:1.1},{id:list[2],x:254,y:168,rot:18,s:1.1}];
const backN=Math.max(1,Math.round(n*0.33));
const midN=Math.max(2,Math.round((n-backN)*0.55));
const frontN=Math.max(1,n-backN-midN);
const spread=Math.min(108,58+n*3.6);
const rows=[
{count:backN,y:116,w:spread*0.78,s:0.95,arc:14},
{count:midN,y:156,w:spread,s:1.0,arc:18},
{count:frontN,y:194,w:spread*0.74,s:1.04,arc:14}
];
const pts=[];
let idx=0;
rows.forEach((r,ri)=>{
for(let j=0;j<r.count&&idx<n;j++){
const t=r.count===1?0:(j/(r.count-1))*2-1;
const x=210+t*r.w+(ri%2?0:((j%2?-3:3)));
const y=r.y+t*t*r.arc;
const rot=t*26;
pts.push({id:list[idx++],x,y,rot,s:r.s});
}
});
return pts;
};

const renderBouquet=list=>{
const pts=layoutStems(list);
const stemPaths=pts.map(p=>{
const tx=210+(p.x-210)*0.07;
const bx=210-(p.x-210)*0.11;
const cx=210+(p.x-210)*0.34;
return `<path d="M${p.x.toFixed(1)} ${(p.y+6).toFixed(1)} Q${cx.toFixed(1)} 234 ${tx.toFixed(1)} 292 L${bx.toFixed(1)} 368" fill="none" stroke="#4B6E4A" stroke-width="3.4" stroke-linecap="round"/>`;
}).join('');
const foliage=list.length?`<g opacity=".88"><path d="M206 268Q142 206 116 154Q148 168 176 206Z" fill="#63876A"/><path d="M214 268Q278 206 304 154Q272 168 244 206Z" fill="#55795C"/>${list.length>=6?`<path d="M208 250Q160 154 146 98Q174 128 194 188Z" fill="#709477"/><path d="M212 250Q260 154 274 98Q246 128 226 188Z" fill="#63876A"/>`:''}</g>`:'';
const blooms=pts.map(p=>`<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(1)}) scale(${p.s.toFixed(2)})">${bloomSvg(p.id)}</g>`).join('');
const emptyHint=!list.length?`<text x="210" y="182" text-anchor="middle" font-size="16" font-weight="600" style="fill:var(--muted);font-family:'Gothic A1','Malgun Gothic',sans-serif">꽃을 눌러 다발을 채워 보세요</text>`:'';
return `<svg viewBox="56 44 308 352" aria-hidden="true">
<ellipse cx="210" cy="384" rx="76" ry="11" fill="#000" opacity=".1"/>
<path d="M126 92 L210 66 L294 92 L248 294 L172 294 Z" style="fill:var(--wrap2)"/>
<path d="M84 126 L160 84 L210 106 L260 84 L336 126 L254 294 L166 294 Z" style="fill:var(--wrap-in)"/>
${foliage}
${stemPaths}
${blooms}
${emptyHint}
<path d="M114 202 L210 250 L246 294 L162 294 Z" style="fill:var(--wrap1)"/>
<path d="M306 202 L210 250 L174 294 L258 294 Z" style="fill:var(--wrap2)"/>
<path d="M172 294 L248 294 L268 378 Q210 388 152 378 Z" style="fill:var(--wrap1)"/>
<path d="M210 294 L248 294 L268 378 Q238 384 210 383 Z" style="fill:var(--wrap2)" opacity=".75"/>
<rect x="172" y="284" width="76" height="16" rx="4" style="fill:var(--ribbon)"/>
<path d="M206 292 C178 274 166 308 194 306 Z" style="fill:var(--ribbon)"/>
<path d="M214 292 C242 274 254 308 226 306 Z" style="fill:var(--ribbon)"/>
<path d="M204 298 L184 350 L198 344 L210 302 Z" style="fill:var(--ribbon2)"/>
<path d="M216 298 L236 350 L222 344 L210 302 Z" style="fill:var(--ribbon2)"/>
<circle cx="210" cy="292" r="7" style="fill:var(--ribbon2)"/>
</svg>`;
};

const workSvg=id=>{
if(id==='bouquet')return renderBouquet(['delphinium','peony','eucalyptus','tulip','ranunculus','freesia','peony','eucalyptus','tulip']);
if(id==='centerpiece')return `<svg viewBox="0 0 420 260" aria-hidden="true"><rect width="420" height="260" style="fill:var(--panel)"/><rect x="0" y="196" width="420" height="64" style="fill:var(--wrap2)" opacity=".45"/><ellipse cx="210" cy="212" rx="112" ry="12" fill="#000" opacity=".12"/><g transform="translate(132 126) rotate(-26) scale(.9)">${bloomSvg('eucalyptus')}</g><g transform="translate(288 126) rotate(26) scale(.9)">${bloomSvg('eucalyptus')}</g><g transform="translate(162 114) rotate(-14) scale(.92)">${bloomSvg('tulip')}</g><g transform="translate(256 116) rotate(14) scale(.92)">${bloomSvg('freesia')}</g><g transform="translate(210 108) scale(1.06)">${bloomSvg('peony')}</g><g transform="translate(182 138) rotate(-8) scale(.86)">${bloomSvg('ranunculus')}</g><g transform="translate(240 138) rotate(10) scale(.86)">${bloomSvg('ranunculus')}</g><path d="M124 148 H296 L280 208 Q210 218 140 208 Z" style="fill:var(--surface);stroke:var(--line)" stroke-width="2"/><path d="M124 148 H296" style="stroke:var(--line)" stroke-width="3"/></svg>`;
return `<svg viewBox="0 0 420 260" aria-hidden="true"><rect width="420" height="260" style="fill:var(--panel)"/><circle cx="210" cy="130" r="76" fill="none" stroke="#6E8E76" stroke-width="22"/><circle cx="210" cy="130" r="76" fill="none" stroke="#89AB92" stroke-width="10" stroke-dasharray="14 10"/><g transform="translate(148 88) rotate(-32) scale(.75)">${bloomSvg('eucalyptus')}</g><g transform="translate(272 90) rotate(32) scale(.75)">${bloomSvg('eucalyptus')}</g><g transform="translate(154 176) rotate(-140) scale(.72)">${bloomSvg('ranunculus')}</g><g transform="translate(264 176) rotate(140) scale(.72)">${bloomSvg('freesia')}</g><g transform="translate(210 204) scale(.82)">${bloomSvg('peony')}</g><path d="M210 22 L210 52" style="stroke:var(--ribbon)" stroke-width="4"/></svg>`;
};

const floristSvg=()=>`<svg viewBox="0 0 260 325" role="img" aria-label="꽃다발을 다듬는 플로리스트 그림"><rect width="260" height="325" style="fill:var(--panel)"/><circle cx="130" cy="96" r="42" style="fill:var(--wrap1)"/><path d="M88 94 Q130 48 172 94 Q168 62 130 58 Q92 62 88 94 Z" style="fill:var(--ink)"/><path d="M62 290 C62 198 92 162 130 162 C168 162 198 198 198 290 Z" style="fill:var(--ribbon)"/><path d="M98 166 L130 224 L162 166" fill="none" style="stroke:var(--surface)" stroke-width="4"/><g transform="translate(130 236) scale(.62)">${bloomSvg('peony')}</g><g transform="translate(106 244) rotate(-20) scale(.56)">${bloomSvg('eucalyptus')}</g><g transform="translate(156 244) rotate(22) scale(.56)">${bloomSvg('freesia')}</g><rect x="0" y="286" width="260" height="39" style="fill:var(--wrap2)"/></svg>`;

const frontSvg=()=>`<svg viewBox="0 0 640 460" role="img" aria-label="꽃 양동이가 놓인 꽃집 앞모습"><rect x="34" y="42" width="572" height="404" style="fill:var(--surface);stroke:var(--line)" stroke-width="2.5"/><rect x="24" y="28" width="592" height="22" style="fill:var(--ink)"/><text x="320" y="106" text-anchor="middle" font-size="40" font-weight="700" style="fill:var(--ink);font-family:'Gowun Batang','Malgun Gothic',serif">${esc(S.name)}</text><path d="M44 134 H596 L584 182 H56 Z" style="fill:var(--ribbon)"/><path d="M88 134 V182 M146 134 V182 M204 134 V182 M262 134 V182 M320 134 V182 M378 134 V182 M436 134 V182 M494 134 V182 M552 134 V182" style="stroke:var(--surface)" stroke-width="2" opacity=".35"/><rect x="74" y="206" width="318" height="170" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><path d="M108 376 L190 206 H224 L142 376 Z" fill="#fff" opacity=".28"/><rect x="424" y="206" width="142" height="240" style="fill:var(--wrap1);stroke:var(--line)" stroke-width="2"/><rect x="442" y="226" width="106" height="118" style="fill:var(--panel);stroke:var(--line)" stroke-width="1.5"/><circle cx="446" cy="368" r="5" style="fill:var(--ink)"/><g transform="translate(128 346) scale(.62)">${bloomSvg('peony')}</g><g transform="translate(206 344) scale(.62)">${bloomSvg('tulip')}</g><g transform="translate(284 344) scale(.62)">${bloomSvg('freesia')}</g><g transform="translate(352 346) scale(.58)">${bloomSvg('delphinium')}</g><rect x="96" y="366" width="64" height="68" style="fill:var(--wrap2);stroke:var(--line)" stroke-width="1.8"/><rect x="174" y="366" width="64" height="68" style="fill:var(--wrap1);stroke:var(--line)" stroke-width="1.8"/><rect x="252" y="366" width="64" height="68" style="fill:var(--wrap2);stroke:var(--line)" stroke-width="1.8"/><rect x="328" y="378" width="54" height="56" style="fill:var(--wrap1);stroke:var(--line)" stroke-width="1.8"/><line x1="0" y1="446" x2="640" y2="446" style="stroke:var(--line)" stroke-width="3"/></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const KEY_B='flower-bouquet';
const badPic=new Set();
const picOf=x=>x.image&&!badPic.has(x.image)?x.image:'';
const notePics=()=>document.querySelectorAll('.photo-note').forEach(p=>{p.textContent=S.photoNote||'';p.hidden=!S.photoNote||!p.closest('section').querySelector('img[data-pic]')});
let wrapId=S.wraps.some(w=>w.id===S.start)?S.start:S.wraps[0].id;
const validStems=arr=>Array.isArray(arr)?arr.filter(id=>S.flowers.some(f=>f.id===id)).slice(0,MAX):[];
let stems=validStems(S.initialStems);
let touched=false;

$('wraps').innerHTML=S.wraps.map(w=>`<button type="button" data-wrap="${w.id}" aria-pressed="${w.id===wrapId}"><span class="swatch" style="background:${SWATCH[w.id]||'#DDD'}"></span>${esc(w.name)}</button>`).join('');

$('picker').innerHTML=S.flowers.map(f=>`<div class="flower-row" data-fid="${f.id}"><button type="button" class="flower-add" data-add="${f.id}" aria-pressed="false" aria-label="${esc(f.name)} 한 송이 추가 (${won(f.price)})"><span class="f-icon">${flowerThumb(f)}</span><span class="f-meta"><span class="f-name">${esc(f.name)}</span><span class="f-price">${won(f.price)}</span></span><span class="f-cnt" hidden>0</span></button><button type="button" class="flower-sub" data-sub="${f.id}" aria-disabled="true" aria-label="${esc(f.name)} 한 송이 빼기">−</button></div>`).join('');

$('sizeList').innerHTML=S.sizes.map(sz=>`<li><div><span class="sz-name">${esc(sz.name)}</span><span class="sz-stems">${esc(sz.stems)}</span></div><span class="sz-price">${won(sz.price)}</span><div class="sz-note">${esc(sz.note)}</div></li>`).join('');

$('stemCatalog').innerHTML=S.flowers.map(f=>`<article class="stem-card"><div class="stem-thumb">${flowerThumb(f)}</div><div class="stem-body"><div class="stem-top"><strong>${esc(f.name)}</strong><span>${won(f.price)}</span></div><p>${esc(f.note)}</p><button type="button" class="stem-add" data-add="${f.id}">다발에 담기</button></div></article>`).join('');

$('workGrid').innerHTML=S.works.map(w=>`<article class="work-card"><div class="work-art">${picOf(w)?`<img src="${esc(w.image)}" alt="${esc(w.title)}" data-pic="${esc(w.id)}">`:workSvg(w.id)}</div><div class="work-body"><h3>${esc(w.title)}</h3><p>${esc(w.caption)}</p></div></article>`).join('');
document.addEventListener('error',e=>{const img=e.target;if(!img.matches||!img.matches('img[data-pic]'))return;badPic.add(img.getAttribute('src'));img.parentElement.innerHTML=workSvg(img.dataset.pic);notePics()},true);
notePics();

$('floristArt').innerHTML=S.florist.image?`<img src="${esc(S.florist.image)}" alt="${esc(S.florist.name)}">`:floristSvg();
$('floristBio').innerHTML=`<p class="role">${esc(S.florist.role)}</p><h2>${esc(S.florist.name)}</h2><p>${esc(S.florist.bio)}</p>`;
$('front').innerHTML=frontSvg();

const form=$('form'),KEY='flower-ask',kinds=['꽃다발 주문','꽃바구니 주문','정기 꽃배달','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const countMap=()=>{const m={};stems.forEach(id=>m[id]=(m[id]||0)+1);return m};
const totalPrice=()=>stems.reduce((s,id)=>{const f=S.flowers.find(x=>x.id===id);return s+(f?f.price:0)},0);
const currentWrap=()=>S.wraps.find(w=>w.id===wrapId)||S.wraps[0];

const orderSummary=()=>{
if(!stems.length)return '';
const m=countMap();
const parts=S.flowers.filter(f=>m[f.id]).map(f=>`${f.name} ${m[f.id]}송이`);
return `[꽃다발 주문] ${parts.join(', ')} / 포장지: ${currentWrap().name} / 합계 ${won(totalPrice())}`;
};

const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[꽃다발 주문\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderSummary();
ta.value=line?(stripped?`${line}\n\n${stripped}`:line):stripped;
save();
};

const saveBouquet=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_B,JSON.stringify({wrapId,stems,touched:true}))}catch{}};

const updateUI=sync=>{
const m=countMap(),tot=totalPrice(),w=currentWrap();
$('stemCount').textContent=`${stems.length} / ${MAX}송이`;
$('heroTotal').textContent=won(tot);
$('f-pick').value=S.flowers.filter(f=>m[f.id]).map(f=>`${f.name} ${m[f.id]}송이`).join(', ');$('f-wrap').value=stems.length?w.name:'';$('f-won').value=stems.length?won(tot):'';
$('bouquet').innerHTML=renderBouquet(stems);
$('bouquet').setAttribute('aria-label',stems.length?`${S.flowers.filter(f=>m[f.id]).map(f=>`${f.name} ${m[f.id]}송이`).join(', ')}, ${w.name} 포장 꽃다발`:'비어 있는 꽃다발 포장지');
$('limitNote').textContent=stems.length>=MAX?`최대 ${MAX}송이까지 꽂을 수 있습니다. 빼기 단추로 조정해 주세요.`:'';

document.querySelectorAll('#picker .flower-row').forEach(row=>{
const id=row.dataset.fid,c=m[id]||0;
const addBtn=row.querySelector('.flower-add');
const subBtn=row.querySelector('.flower-sub');
const cnt=row.querySelector('.f-cnt');
addBtn.setAttribute('aria-pressed',c>0?'true':'false');
cnt.textContent=c;
cnt.hidden=c===0;
subBtn.setAttribute('aria-disabled',c===0?'true':'false');
});

document.querySelectorAll('#wraps button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.wrap===wrapId?'true':'false'));

const slip=$('slip');
if(stems.length){
const parts=S.flowers.filter(f=>m[f.id]).map(f=>`${esc(f.name)} ${m[f.id]}송이`);
slip.innerHTML=`<div class="slip-head"><strong>고른 꽃다발 (${stems.length}송이)</strong><span class="slip-total">${won(tot)}</span></div><p class="slip-body">${parts.join(', ')}<br>포장지: ${esc(w.name)}</p>`;
}else{
slip.innerHTML=`<div class="slip-head"><strong>고른 꽃다발</strong><span class="slip-total">0원</span></div><p class="slip-body">첫 화면에서 꽃을 고르면 여기와 내용 칸에 함께 정리됩니다.</p>`;
}

if(sync)syncText();
saveBouquet();
};

const paint=(id,byUser)=>{
const w=S.wraps.find(x=>x.id===id)||S.wraps[0];
wrapId=w.id;
document.body.dataset.d=w.id;
if(byUser)touched=true;
updateUI(touched);
};
window.paintShop=id=>paint(id,false);

document.querySelectorAll('#wraps button').forEach(b=>b.addEventListener('click',()=>paint(b.dataset.wrap,true)));

const addStem=id=>{
if(!S.flowers.some(f=>f.id===id))return;
touched=true;
if(stems.length>=MAX){
$('limitNote').textContent=`최대 ${MAX}송이까지 꽂을 수 있습니다. 빼기 단추로 조정해 주세요.`;
return;
}
stems.push(id);
updateUI(true);
};

const subStem=id=>{
touched=true;
const idx=stems.lastIndexOf(id);
if(idx===-1)return;
stems.splice(idx,1);
updateUI(true);
};

$('picker').addEventListener('click',e=>{
const add=e.target.closest('[data-add]');
if(add){addStem(add.dataset.add);return}
const sub=e.target.closest('[data-sub]');
if(sub)subStem(sub.dataset.sub);
});

$('stemCatalog').addEventListener('click',e=>{
const add=e.target.closest('[data-add]');
if(add)addStem(add.dataset.add);
});

$('clearBouquet').addEventListener('click',()=>{
touched=true;
stems=[];
updateUI(true);
});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

try{
const oldB=JSON.parse(sessionStorage.getItem(KEY_B)||'null');
if(oldB&&oldB.touched){
touched=true;
if(oldB.wrapId&&S.wraps.some(w=>w.id===oldB.wrapId))wrapId=oldB.wrapId;
if(Array.isArray(oldB.stems))stems=validStems(oldB.stems);
}
}catch{}

document.body.dataset.d=wrapId;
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
