{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const bowlSvg=(broth,size,tops)=>{
const b=S.broths.find(x=>x.id===broth)||S.broths[0];
const isLarge=size==='large';
const isBibim=b.id==='bibim';
const isSpicy=b.id==='spicy';
const cx=190,cy=190;
const strandCount=isLarge?34:22;
const maxR=isLarge?106:82;
const strands=[];
for(let i=0;i<strandCount;i++){
const t=i/(strandCount-1);
const y=cy-maxR*0.78+t*maxR*1.56;
const dy=y-cy;
const span=Math.sqrt(Math.max(120,maxR*maxR-dy*dy))*0.96;
const wave=(i%2?1:-1)*(10+Math.sin(i*1.3)*8);
const c1=isBibim?(i%3===0?'#D85334':i%2?'#E88254':'#F1B47A'):(i%3===0?'#E4C882':i%2?'#F5E5B8':'#FFF3D1');
const sh=isBibim?'#8E2412':'#BFA05A';
const sw=isLarge?3.6:3.2;
strands.push(`<path d="M${(cx-span).toFixed(1)} ${(y+2).toFixed(1)} C${(cx-span*0.45).toFixed(1)} ${(y-wave+2).toFixed(1)} ${(cx+span*0.45).toFixed(1)} ${(y+wave+2).toFixed(1)} ${(cx+span).toFixed(1)} ${(y+2).toFixed(1)}" fill="none" stroke="${sh}" stroke-width="${sw}" stroke-linecap="round" opacity=".55"/>`);
strands.push(`<path d="M${(cx-span).toFixed(1)} ${y.toFixed(1)} C${(cx-span*0.45).toFixed(1)} ${(y-wave).toFixed(1)} ${(cx+span*0.45).toFixed(1)} ${(y+wave).toFixed(1)} ${(cx+span).toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round"/>`);
}
const coils=(isLarge?[
{dx:-18,dy:-26,rx:48,ry:26,rot:-16},
{dx:20,dy:22,rx:52,ry:28,rot:14},
{dx:0,dy:-2,rx:42,ry:24,rot:-6}
]:[
{dx:-10,dy:-14,rx:36,ry:20,rot:-14},
{dx:12,dy:14,rx:38,ry:20,rot:12}
]).map(c=>`<ellipse cx="${cx+c.dx}" cy="${cy+c.dy}" rx="${c.rx}" ry="${c.ry}" transform="rotate(${c.rot} ${cx+c.dx} ${cy+c.dy})" fill="none" stroke="${isBibim?'#E56B45':'#FFF5D6'}" stroke-width="3" opacity=".7"/>`).join('');

const clearDrops=[[122,126,5],[254,132,4],[272,188,6],[108,214,4.5],[146,268,5],[242,262,4],[216,112,3.5],[162,108,4],[278,224,3.5],[118,162,3.5],[258,158,3],[186,282,4.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF7D6" opacity=".55"/><circle cx="${x-r*0.25}" cy="${y-r*0.25}" r="${(r*0.35).toFixed(1)}" fill="#fff" opacity=".75"/>`).join('');
const spicyOil=[[124,130,9],[252,136,8],[272,196,10],[112,220,8],[154,270,9],[244,258,7],[214,114,6],[164,112,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#F04E23" opacity=".62"/><circle cx="${x-r*0.25}" cy="${y-r*0.25}" r="${(r*0.28).toFixed(1)}" fill="#FF9E75" opacity=".7"/>`).join('');
const chiliFlakes=[[138,144],[234,142],[260,210],[126,238],[172,264],[228,248],[198,128],[154,126],[250,174],[118,184],[210,270],[162,216]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="4" height="2.4" rx="1" transform="rotate(${(i*37)%180} ${x} ${y})" fill="${i%2?'#7A1006':'#FF5228'}" opacity=".85"/>`).join('');
const sesame=[[176,174],[194,168],[204,184],[182,198],[168,188],[196,204],[188,180],[174,206],[212,194],[164,174]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="2.8" ry="1.5" transform="rotate(${i*28} ${x} ${y})" fill="#FFF5D6"/>`).join('');
const steam=isBibim?'':`<g fill="none" stroke="#fff" stroke-linecap="round" opacity=".38"><path d="M136 92 Q126 68 138 46 Q148 28 138 14" stroke-width="4"/><path d="M190 84 Q178 58 192 34 Q202 18 190 6" stroke-width="5"/><path d="M244 96 Q234 72 246 50 Q256 34 246 20" stroke-width="4"/></g>`;

const bowlContent=isBibim
?`<circle cx="${cx}" cy="${cy}" r="130" fill="url(#bibimBg)"/>
<ellipse cx="${cx}" cy="${cy+4}" rx="${maxR+6}" ry="${maxR+2}" fill="#7A1D0E" opacity=".24"/>
<g clip-path="url(#nclip)">${strands.join('')}${coils}</g>
<path d="M148 164 Q182 142 222 162 Q238 188 214 212 Q178 226 150 206 Q136 184 148 164 Z" fill="url(#sauce)" opacity=".92"/>
${sesame}`
:`<circle cx="${cx}" cy="${cy}" r="130" fill="url(#${isSpicy?'spicyBg':'clearBg'})"/>
<ellipse cx="${cx}" cy="${cy+5}" rx="${maxR+4}" ry="${maxR}" fill="#000" opacity=".14"/>
<g clip-path="url(#nclip)">${strands.join('')}${coils}</g>
<circle cx="${cx}" cy="${cy}" r="126" fill="${isSpicy?'#B82A14':'#D9A44E'}" opacity="${isLarge?'.10':'.20'}"/>
${isSpicy?spicyOil+chiliFlakes:clearDrops}`;

const tEggstrip=tops.has('eggstrip')?`<g transform="translate(116 112) rotate(-22)">
<rect x="0" y="0" width="64" height="4.5" rx="2" fill="#F6C83B"/><rect x="4" y="6" width="60" height="4.5" rx="2" fill="#FFFDF5" stroke="#DDD4C0" stroke-width=".6"/>
<rect x="-2" y="12" width="66" height="4.5" rx="2" fill="#E6AE22"/><rect x="6" y="18" width="58" height="4.5" rx="2" fill="#FFFDF5" stroke="#DDD4C0" stroke-width=".6"/>
<rect x="0" y="24" width="62" height="4.5" rx="2" fill="#F6C83B"/><rect x="3" y="30" width="56" height="4.5" rx="2" fill="#E6AE22"/>
<rect x="8" y="36" width="50" height="4.5" rx="2" fill="#FFFDF5" stroke="#DDD4C0" stroke-width=".6"/><rect x="2" y="42" width="54" height="4.5" rx="2" fill="#F6C83B"/>
</g>`:'';

const tSeaweed=tops.has('seaweed')?`<g transform="translate(206 106)">
${[[4,8,28,4,-12],[18,4,22,3.5,18],[0,18,32,4.5,6],[16,16,26,4,-22],[6,26,30,4,14],[22,26,24,4,-8],[2,34,26,4,-16],[18,36,28,4.5,10],[10,44,24,3.5,-6],[28,14,18,3.5,28],[12,12,20,3.5,-30],[26,32,20,4,22],[4,42,18,3.5,16],[22,44,20,3.5,-18]].map(([x,y,w,h,r],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.2" transform="rotate(${r} ${x+w/2} ${y+h/2})" fill="${i%3===0?'#151B16':i%2?'#242E26':'#1C241E'}"/>`).join('')}
</g>`:'';

const tScallion=tops.has('scallion')?`<g>
${[[172,174,10],[194,182,9],[180,198,8],[208,166,7.5],[160,192,7],[190,160,6.5],[174,158,6],[204,198,6.5],[164,168,5.5],[188,208,5.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2E7D3D" stroke="#1E5428" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${(r*0.66).toFixed(1)}" fill="#5AB567"/><circle cx="${x}" cy="${y}" r="${(r*0.36).toFixed(1)}" fill="#EAF7E2"/>`).join('')}
</g>`:'';

const tPork=tops.has('pork')?`<g>
<g transform="translate(128 228) rotate(-26)">
<ellipse cx="0" cy="0" rx="38" ry="22" fill="#6E3E28"/><ellipse cx="0" cy="1" rx="35" ry="19" fill="#C98E72"/>
<path d="M-32 -4 Q0 -14 32 -4 Q28 4 0 0 Q-28 4 -32 -4 Z" fill="#F5E5D3"/>
<path d="M-24 6 Q0 12 24 6 M-18 12 Q0 16 18 12" fill="none" stroke="#9B6349" stroke-width="2" opacity=".65"/>
</g>
<g transform="translate(154 252) rotate(-10)">
<ellipse cx="0" cy="0" rx="38" ry="21" fill="#6E3E28"/><ellipse cx="0" cy="1" rx="35" ry="18" fill="#BD8064"/>
<path d="M-31 -5 Q0 -13 31 -5 Q26 3 0 -1 Q-26 3 -31 -5 Z" fill="#F7EAD9"/>
<path d="M-22 6 Q0 11 22 6 M-16 11 Q0 15 16 11" fill="none" stroke="#8F573E" stroke-width="2" opacity=".65"/>
</g>
</g>`:'';

const tEgg=tops.has('egg')?`<g transform="translate(242 228) rotate(22)">
<ellipse cx="2" cy="4" rx="28" ry="36" fill="#000" opacity=".16"/>
<ellipse cx="0" cy="0" rx="28" ry="36" fill="#FFFDF8" stroke="#D2C7B4" stroke-width="2.2"/>
<ellipse cx="0" cy="2" rx="22" ry="29" fill="#F7F1E4"/>
<circle cx="1" cy="5" r="15" fill="#F29E1C"/>
<circle cx="1" cy="5" r="10.5" fill="#DE7C0C" opacity=".75"/>
<ellipse cx="-4" cy="0" rx="4.5" ry="2.5" transform="rotate(-24 -4 0)" fill="#FFE49E" opacity=".85"/>
</g>`:'';

const label=`${b.dish}, ${isLarge?'곱빼기':'보통'}${tops.size?', 고명 '+S.toppings.filter(t=>tops.has(t.id)).map(t=>t.name).join(', '):', 고명 없음'}`;
return `<svg viewBox="0 0 420 380" role="img" aria-label="${esc(label)}">
<defs>
<radialGradient id="clearBg" cx="46%" cy="44%" r="56%"><stop offset="0%" stop-color="#F2CE7E"/><stop offset="68%" stop-color="#D49C42"/><stop offset="100%" stop-color="#8C5D1A"/></radialGradient>
<radialGradient id="spicyBg" cx="46%" cy="44%" r="56%"><stop offset="0%" stop-color="#E34B26"/><stop offset="68%" stop-color="#B02412"/><stop offset="100%" stop-color="#691208"/></radialGradient>
<radialGradient id="bibimBg" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#F7F1E6"/><stop offset="78%" stop-color="#E6DDD0"/><stop offset="100%" stop-color="#C8BEB0"/></radialGradient>
<radialGradient id="sauce" cx="42%" cy="38%" r="60%"><stop offset="0%" stop-color="#D9381E"/><stop offset="75%" stop-color="#A81E0E"/><stop offset="100%" stop-color="#6E1006"/></radialGradient>
<clipPath id="nclip"><circle cx="${cx}" cy="${cy}" r="124"/></clipPath>
</defs>
<ellipse cx="${cx+8}" cy="${cy+12}" rx="158" ry="152" fill="#000" opacity=".16"/>
<circle cx="${cx}" cy="${cy}" r="154" style="fill:var(--bowl);stroke:var(--bowl-rim)" stroke-width="7"/>
<circle cx="${cx}" cy="${cy}" r="141" fill="none" style="stroke:var(--bowl-rim)" stroke-width="2" stroke-dasharray="10 6" opacity=".55"/>
${bowlContent}
<circle cx="${cx}" cy="${cy}" r="130" fill="none" stroke="#000" stroke-width="10" opacity=".10"/>
${tPork}${tEggstrip}${tSeaweed}${tEgg}${tScallion}
${steam}
<g transform="translate(342 248)">
<rect x="-8" y="-4" width="54" height="22" rx="6" style="fill:var(--bowl);stroke:var(--bowl-rim)" stroke-width="2.5"/>
<rect x="-2" y="2" width="42" height="10" rx="3" style="fill:var(--bowl-rim)" opacity=".2"/>
</g>
<g transform="translate(352 46) rotate(4)">
<path d="M3 2 L11 2 L8 304 L5 304 Z" fill="#000" opacity=".15"/>
<path d="M0 0 L9 0 L6 302 L3 302 Z" style="fill:var(--chop)"/>
<path d="M2 0 L4.5 0 L3.5 302 L2.5 302 Z" fill="#fff" opacity=".2"/>
<path d="M21 2 L29 2 L26 304 L23 304 Z" fill="#000" opacity=".15"/>
<path d="M18 0 L27 0 L24 302 L21 302 Z" style="fill:var(--chop)"/>
<path d="M20 0 L22.5 0 L21.5 302 L20.5 302 Z" fill="#fff" opacity=".2"/>
</g>
</svg>`;
};

const kitchenSvg=id=>{
if(id==='pot')return `<svg viewBox="0 0 360 270" role="img" aria-label="육수 솥 그림"><rect width="360" height="270" style="fill:var(--panel)"/><rect x="82" y="102" width="196" height="126" rx="12" style="fill:var(--ink)"/><ellipse cx="180" cy="102" rx="98" ry="22" fill="#D9A75A" stroke="#F5EEDB" stroke-width="4"/><path d="M140 68 Q132 46 144 28 M180 62 Q172 40 184 22 M220 68 Q212 46 224 28" fill="none" style="stroke:var(--accent)" stroke-width="5" stroke-linecap="round"/></svg>`;
if(id==='noodle')return `<svg viewBox="0 0 360 270" role="img" aria-label="면을 삶는 채반 그림"><rect width="360" height="270" style="fill:var(--panel)"/><path d="M74 114 H286 L262 214 H98 Z" style="fill:var(--surface);stroke:var(--line)" stroke-width="4"/><path d="M126 42 V196 M148 36 V202 M170 34 V204 M192 34 V204 M214 36 V202 M236 42 V196" fill="none" style="stroke:var(--noodle)" stroke-width="8" stroke-linecap="round"/><rect x="116" y="40" width="128" height="14" rx="4" style="fill:var(--chop)"/></svg>`;
return `<svg viewBox="0 0 360 270" role="img" aria-label="분리 포장 용기 그림"><rect width="360" height="270" style="fill:var(--panel)"/><rect x="64" y="128" width="104" height="92" rx="10" style="fill:var(--bowl);stroke:var(--line)" stroke-width="3"/><rect x="192" y="96" width="104" height="124" rx="10" fill="#D9A75A" style="stroke:var(--line)" stroke-width="3"/><rect x="64" y="92" width="104" height="32" rx="6" style="fill:var(--accent)"/></svg>`;
};

const cookSvg=`<svg viewBox="0 0 340 380" role="img" aria-label="국숫집 주방장 그림"><rect width="340" height="380" style="fill:var(--surface)"/><rect y="286" width="340" height="94" style="fill:var(--panel)"/><circle cx="170" cy="122" r="46" fill="#E3B998"/><path d="M122 104 Q170 64 218 104 Z" style="fill:var(--ink)"/><path d="M104 286 Q112 190 170 190 Q228 190 236 286 Z" style="fill:var(--ink)"/><rect x="136" y="204" width="68" height="82" style="fill:var(--accent)"/><circle cx="170" cy="284" r="46" style="fill:var(--bowl);stroke:var(--line)" stroke-width="4"/></svg>`;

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

let broth=S.startBroth,size=S.startSize,lastAuto='';
const tops=new Set(S.startToppings);
const NDL_KEY='shop-noodle-state';
const form=$('form'),KEY='noodle-ask',kinds=['포장 주문','단체 예약','육수 별도 구매','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const saveState=()=>{try{sessionStorage.setItem(NDL_KEY,JSON.stringify({broth,size,tops:[...tops],lastAuto}))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
let hadSaved=false;
try{const saved=JSON.parse(sessionStorage.getItem(NDL_KEY)||'null');if(saved){if(S.broths.some(x=>x.id===saved.broth))broth=saved.broth;if(S.sizes.some(x=>x.id===saved.size))size=saved.size;if(Array.isArray(saved.tops)){tops.clear();saved.tops.forEach(id=>{if(S.toppings.some(t=>t.id===id))tops.add(id)})}if(typeof saved.lastAuto==='string')lastAuto=saved.lastAuto;hadSaved=true}}catch{}

const calcOrder=()=>{
const b=S.broths.find(x=>x.id===broth)||S.broths[0];
const sz=S.sizes.find(x=>x.id===size)||S.sizes[0];
const pickedTops=S.toppings.filter(t=>tops.has(t.id));
const total=b.price+sz.price+pickedTops.reduce((s,t)=>s+t.price,0);
const topText=pickedTops.length?pickedTops.map(t=>t.name).join(', '):'고명 없음';
const line=`${b.dish} (${b.name} · ${sz.name} · ${topText}), 합계 ${won(total)}`;
return {b,sz,pickedTops,total,topText,line};
};

const syncTextArea=()=>{
const ta=$('f-text');
const {line}=calcOrder();
const cur=ta.value;
let next=cur;
if(lastAuto&&cur.includes(lastAuto)){
next=cur.replace(lastAuto,line);
}else if(!cur.includes(line)){
next=cur?`${line}\n${cur}`:line;
}
ta.value=next;
lastAuto=line;
save();
saveState();
};

$('brothBtns').innerHTML=S.broths.map(b=>`<button type="button" data-broth="${esc(b.id)}" aria-pressed="false">${esc(b.name)}</button>`).join('');
$('sizeBtns').innerHTML=S.sizes.map(sz=>`<button type="button" data-size="${esc(sz.id)}" aria-pressed="false">${esc(sz.name)}${sz.price?' (+'+won(sz.price)+')':''}</button>`).join('');
$('topBtns').innerHTML=S.toppings.map(t=>`<button type="button" data-top="${esc(t.id)}" aria-pressed="false"><span>${esc(t.name)}</span><small>+${won(t.price)}</small></button>`).join('')+'<button type="button" class="clear-btn" data-clear="1">모두 빼기</button>';

const renderBowl=(sync)=>{
const {b,sz,pickedTops,total,topText,line}=calcOrder();
$('dishName').textContent=b.dish;
$('dishDesc').textContent=b.text;
const stage=$('bowlSvg').closest('.bowl-stage');
const tagsEl=$('photoTags');
const showSvg=()=>{
stage.classList.remove('has-photo');
$('bowlSvg').innerHTML=bowlSvg(broth,size,tops);
tagsEl.classList.remove('on');
tagsEl.innerHTML='';
};
if(b.image){
stage.classList.add('has-photo');
if($('bowlSvg').querySelector('img')?.getAttribute('src')!==b.image)$('bowlSvg').innerHTML=`<img src="${esc(b.image)}" alt="${esc(b.dish)} 사진">`;
const img=$('bowlSvg').querySelector('img');
img.addEventListener('error',showSvg,{once:true});
const pills=[`<span class="photo-tag accent">${esc(sz.name)}</span>`].concat(pickedTops.length?pickedTops.map(t=>`<span class="photo-tag">${esc(t.name)}</span>`):['<span class="photo-tag">고명 없음</span>']);
tagsEl.innerHTML=pills.join('');
tagsEl.classList.add('on');
}else{
showSvg();
}
$('sumDetail').textContent=`${b.name} · ${sz.name} · ${topText}`;
$('sumPrice').textContent=won(total);
$('f-bowl').value=`${b.dish} · ${sz.name}`;$('f-tops').value=topText;$('f-won').value=won(total);
$('memo').innerHTML=`<h3>포장 구성 미리보기</h3><p>${esc(line)}</p>`;
$('brothBtns').querySelectorAll('[data-broth]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.broth===broth)));
$('sizeBtns').querySelectorAll('[data-size]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.size===size)));
$('topBtns').querySelectorAll('[data-top]').forEach(el=>el.setAttribute('aria-pressed',String(tops.has(el.dataset.top))));
if(sync)syncTextArea();
};

$('brothBtns').addEventListener('click',e=>{const el=e.target.closest('[data-broth]');if(el){broth=el.dataset.broth;renderBowl(true)}});
$('sizeBtns').addEventListener('click',e=>{const el=e.target.closest('[data-size]');if(el){size=el.dataset.size;renderBowl(true)}});
$('topBtns').addEventListener('click',e=>{
const clr=e.target.closest('[data-clear]');
if(clr){tops.clear();renderBowl(true);return}
const el=e.target.closest('[data-top]');
if(!el)return;
const id=el.dataset.top;
if(tops.has(id))tops.delete(id);else tops.add(id);
renderBowl(true);
});

const menuThumb=(src,alt)=>src?`<img class="m-thumb" src="${esc(src)}" alt="${esc(alt)}">`:'';
$('menuBoard').innerHTML=`<div class="menu-col"><h3>국수</h3><ul>${S.broths.map(b=>`<li>${menuThumb(b.image,b.dish)}<div class="m-body"><strong>${esc(b.dish)}</strong><p>${esc(b.text)}</p></div><span class="m-price">${won(b.price)}</span></li>`).join('')}<li><div class="m-body"><strong>곱빼기 추가</strong><p>면 양을 넉넉하게 늘려 드립니다.</p></div><span class="m-price">+${won(S.sizes[1].price)}</span></li></ul></div>
<div class="menu-col"><h3>고명 추가</h3><ul>${S.toppings.map(t=>`<li><div class="m-body"><strong>${esc(t.name)}</strong></div><span class="m-price">+${won(t.price)}</span></li>`).join('')}</ul></div>
<div class="menu-col"><h3>곁들이</h3><ul>${S.sides.map(s=>`<li>${menuThumb(s.image,s.name)}<div class="m-body"><strong>${esc(s.name)}</strong><p>${esc(s.text)}</p></div><span class="m-price">${won(s.price)}</span></li>`).join('')}</ul></div>`;
$('menuBoard').querySelectorAll('.m-thumb').forEach(img=>img.addEventListener('error',()=>img.remove(),{once:true}));

$('kitchenGrid').innerHTML=S.kitchen.map(k=>{
const art=k.image?`<img src="${esc(k.image)}" alt="${esc(k.title)}">`:kitchenSvg(k.id);
return `<article class="k-item"><div class="k-art" data-kid="${esc(k.id)}">${art}</div><h3>${esc(k.title)}</h3><p>${esc(k.text)}</p></article>`;
}).join('');
$('kitchenGrid').querySelectorAll('.k-art img').forEach(img=>img.addEventListener('error',()=>{const p=img.parentElement;if(p)p.innerHTML=kitchenSvg(p.dataset.kid)},{once:true}));

$('cookArt').innerHTML=S.cook.image?`<img src="${esc(S.cook.image)}" alt="${esc(S.cook.name)}">`:cookSvg;
const cookImg=$('cookArt').querySelector('img');
if(cookImg)cookImg.addEventListener('error',()=>{$('cookArt').innerHTML=cookSvg},{once:true});
$('cookInfo').innerHTML=`<h2>${esc(S.cook.name)}</h2><p class="cook-role">${esc(S.cook.role)}</p><p>${esc(S.cook.text)}</p><dl class="facts">${S.cook.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

$('front').innerHTML=`<svg viewBox="0 0 600 400" role="img" aria-label="국숫집 앞모습"><rect x="36" y="42" width="528" height="350" style="fill:var(--panel);stroke:var(--line)" stroke-width="4"/><rect x="24" y="24" width="552" height="72" style="fill:var(--ink)"/><text x="300" y="72" text-anchor="middle" font-size="36" style="fill:var(--bg);font-family:'Black Han Sans','Malgun Gothic',sans-serif">${esc(S.name)}</text><rect x="68" y="132" width="310" height="196" style="fill:var(--surface);stroke:var(--line)" stroke-width="4"/><path d="M126 176 Q118 154 130 138 M158 176 Q150 154 162 138 M190 176 Q182 154 194 138" fill="none" style="stroke:var(--accent)" stroke-width="4" stroke-linecap="round"/><path d="M98 206 H248 L230 278 H116 Z" style="fill:var(--bowl-rim)"/><rect x="408" y="132" width="124" height="260" style="fill:var(--ink)"/><rect x="424" y="150" width="92" height="134" style="fill:var(--surface)"/><circle cx="436" cy="306" r="6" style="fill:var(--accent)"/><line x1="0" y1="392" x2="600" y2="392" style="stroke:var(--line)" stroke-width="6"/></svg>`;

renderBowl(hadSaved);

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
