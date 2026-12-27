{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};

const cleanRoomSvg=()=>`<svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect width="600" height="296" fill="#F6F8F8"/>
<rect x="0" y="286" width="600" height="12" fill="#E3E8EA"/>
<rect x="0" y="298" width="600" height="122" fill="#DFC39F"/>
<g stroke="#C6A47C" stroke-width="1.4" opacity=".65">
<line x1="0" y1="322" x2="600" y2="322"/><line x1="0" y1="348" x2="600" y2="348"/><line x1="0" y1="376" x2="600" y2="376"/><line x1="0" y1="402" x2="600" y2="402"/>
<line x1="120" y1="298" x2="80" y2="420"/><line x1="260" y1="298" x2="240" y2="420"/><line x1="400" y1="298" x2="430" y2="420"/><line x1="520" y1="298" x2="570" y2="420"/>
</g>
<rect x="44" y="40" width="218" height="190" fill="#B8DFF2" stroke="#DCE3E6" stroke-width="10"/>
<path d="M52 170 Q110 144 162 162 T254 150 V224 H52 Z" fill="#DDF0F9"/>
<circle cx="212" cy="86" r="22" fill="#FFF7D6" opacity=".85"/>
<line x1="153" y1="40" x2="153" y2="230" stroke="#FFFFFF" stroke-width="8"/>
<line x1="44" y1="142" x2="262" y2="142" stroke="#FFFFFF" stroke-width="6"/>
<rect x="34" y="228" width="238" height="12" rx="2" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="1.5"/>
<polygon points="56,240 250,240 318,412 10,412" fill="#FFFFFF" opacity=".24"/>
<rect x="316" y="42" width="246" height="86" fill="#FFFFFF" stroke="#D5DFE3" stroke-width="2"/>
<line x1="398" y1="42" x2="398" y2="128" stroke="#D5DFE3" stroke-width="2"/><line x1="480" y1="42" x2="480" y2="128" stroke="#D5DFE3" stroke-width="2"/>
<rect x="316" y="128" width="246" height="72" fill="#EDF3F5" stroke="#D5DFE3" stroke-width="1.5"/>
<g stroke="#D5DFE3" stroke-width="1"><line x1="316" y1="152" x2="562" y2="152"/><line x1="316" y1="176" x2="562" y2="176"/><line x1="358" y1="128" x2="358" y2="200"/><line x1="400" y1="128" x2="400" y2="200"/><line x1="442" y1="128" x2="442" y2="200"/><line x1="484" y1="128" x2="484" y2="200"/><line x1="526" y1="128" x2="526" y2="200"/></g>
<rect x="310" y="198" width="258" height="14" rx="2" fill="#F8FAFB" stroke="#C5D2D7" stroke-width="1.5"/>
<rect x="316" y="212" width="246" height="88" fill="#FFFFFF" stroke="#D5DFE3" stroke-width="2"/>
<line x1="398" y1="212" x2="398" y2="300" stroke="#D5DFE3" stroke-width="2"/><line x1="480" y1="212" x2="480" y2="300" stroke="#D5DFE3" stroke-width="2"/>
<rect x="352" y="226" width="24" height="4" rx="2" fill="#9BB0B8"/><rect x="434" y="226" width="24" height="4" rx="2" fill="#9BB0B8"/><rect x="516" y="226" width="24" height="4" rx="2" fill="#9BB0B8"/>
<path d="M438 198 V162 C438 148 458 148 458 164 V172" fill="none" stroke="#8FA3AC" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="448" cy="200" rx="34" ry="6" fill="#C4D4DB"/>
<g transform="translate(86 244)"><rect x="8" y="34" width="32" height="32" rx="3" fill="#C57D58"/><path d="M24 34 V6 M24 24 Q10 14 12 4 M24 18 Q38 10 38 2" fill="none" stroke="#4D8065" stroke-width="3.5" stroke-linecap="round"/></g>
<g fill="#FFFFFF"><path d="M110 82 L114 92 L124 96 L114 100 L110 110 L106 100 L96 96 L106 92 Z" opacity=".9"/><path d="M452 150 L455 158 L463 161 L455 164 L452 172 L449 164 L441 161 L449 158 Z" opacity=".95"/><path d="M236 334 L240 344 L250 348 L240 352 L236 362 L232 352 L222 348 L232 344 Z" opacity=".85"/></g>
</svg>`;

const zoneSvg=id=>{
if(id==='kitchen')return `<svg viewBox="0 0 320 240" aria-hidden="true"><rect width="320" height="240" fill="#EDF3F5"/><rect x="20" y="130" width="280" height="14" fill="#FFFFFF" stroke="#C5D2D7" stroke-width="2"/><rect x="28" y="144" width="264" height="96" fill="#FFFFFF" stroke="#D5DFE3" stroke-width="2"/><path d="M150 130 V82 C150 64 176 64 176 84 V94" fill="none" stroke="#6E8690" stroke-width="6" stroke-linecap="round"/><ellipse cx="164" cy="132" rx="46" ry="8" fill="#C4D4DB"/><path d="M170 68 L173 76 L181 79 L173 82 L170 90 L167 82 L159 79 L167 76 Z" fill="#0E7490"/></svg>`;
if(id==='window')return `<svg viewBox="0 0 320 240" aria-hidden="true"><rect width="320" height="170" fill="#F4F8F8"/><rect y="170" width="320" height="70" fill="#DFC39F"/><rect x="44" y="26" width="232" height="130" fill="#B8DFF2" stroke="#FFFFFF" stroke-width="10"/><line x1="160" y1="26" x2="160" y2="156" stroke="#FFFFFF" stroke-width="7"/><polygon points="56,156 264,156 300,240 20,240" fill="#FFFFFF" opacity=".32"/></svg>`;
return `<svg viewBox="0 0 320 240" aria-hidden="true"><rect width="320" height="240" fill="#EBF2F4"/><rect x="82" y="28" width="156" height="96" rx="10" fill="#FFFFFF" stroke="#B9CCD2" stroke-width="3"/><path d="M98 112 L148 40 H174 L124 112 Z" fill="#D6ECF3" opacity=".7"/><path d="M84 156 H236 L220 210 Q160 220 100 210 Z" fill="#FFFFFF" stroke="#B9CCD2" stroke-width="2.5"/><path d="M160 156 V136 Q160 128 170 128" fill="none" stroke="#6E8690" stroke-width="5" stroke-linecap="round"/></svg>`;
};

const leaderSvg=()=>`<svg viewBox="0 0 240 240" role="img" aria-label="현장 팀장 일러스트"><rect width="240" height="240" style="fill:var(--panel)"/><path d="M44 240 C48 166 76 136 120 136 C164 136 192 166 196 240 Z" style="fill:var(--accent)"/><path d="M96 138 L120 176 L144 138 Z" fill="#FFFFFF"/><rect x="104" y="114" width="32" height="28" fill="#E4B89E"/><ellipse cx="120" cy="84" rx="34" ry="40" fill="#F2CEB8"/><path d="M84 76 C86 42 108 32 132 36 C150 40 158 58 156 76 C142 58 122 52 98 62 Z" fill="#2A2421"/><path d="M82 64 H158 Q154 44 120 42 Q86 44 82 64 Z" style="fill:var(--ink)"/><rect x="78" y="60" width="84" height="6" rx="3" style="fill:var(--ink)"/></svg>`;

const frontSvg=()=>`<svg viewBox="0 0 620 440" role="img" aria-label="청소 장비가 정리된 사무실 앞모습"><rect x="30" y="36" width="560" height="390" style="fill:var(--surface);stroke:var(--line)" stroke-width="2.5"/><rect x="20" y="24" width="580" height="20" style="fill:var(--accent)"/><text x="310" y="96" text-anchor="middle" font-size="36" style="fill:var(--ink);font-family:'Nanum Gothic Coding','Malgun Gothic',sans-serif;font-weight:700">${esc(S.name)}</text><rect x="66" y="136" width="322" height="218" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><path d="M104 354 L184 136 H220 L140 354 Z" fill="#FFFFFF" opacity=".32"/><rect x="104" y="286" width="70" height="54" rx="4" style="fill:var(--accent)"/><rect x="194" y="266" width="52" height="74" rx="4" style="fill:var(--surface);stroke:var(--line)" stroke-width="2"/><line x1="286" y1="196" x2="286" y2="340" style="stroke:var(--line)" stroke-width="4"/><rect x="266" y="328" width="40" height="12" rx="3" style="fill:var(--accent)"/><rect x="420" y="136" width="136" height="290" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><rect x="438" y="156" width="100" height="142" style="fill:var(--surface);stroke:var(--line)" stroke-width="1.5"/><circle cx="442" cy="336" r="5" style="fill:var(--accent)"/><line x1="0" y1="426" x2="620" y2="426" style="stroke:var(--line)" stroke-width="3"/></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
$('roomSvg').innerHTML=cleanRoomSvg();

const canvas=$('dustCanvas'),ctx=canvas.getContext('2d');
const CW=600,CH=420;
canvas.width=CW;canvas.height=CH;
let stepIdx=0;

const drawDust=previewWipe=>{
ctx.globalCompositeOperation='source-over';
ctx.clearRect(0,0,CW,CH);
ctx.fillStyle='rgba(128,112,94,0.74)';
ctx.fillRect(0,0,CW,CH);
const spots=[[140,120,66],[240,210,74],[430,190,82],[490,330,86],[190,350,76],[340,360,70],[520,120,60],[90,260,58]];
spots.forEach(([x,y,r])=>{
const g=ctx.createRadialGradient(x,y,6,x,y,r);
g.addColorStop(0,'rgba(88,74,58,0.65)');
g.addColorStop(1,'rgba(128,112,94,0)');
ctx.fillStyle=g;
ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
});
ctx.fillStyle='rgba(76,63,49,0.5)';
for(let i=0;i<36;i++){
const x=(i*97+43)%CW,y=(i*67+29)%CH,rad=2+(i%4);
ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.fill();
}
if(previewWipe){
ctx.globalCompositeOperation='destination-out';
ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=110;
ctx.beginPath();ctx.moveTo(40,95);ctx.lineTo(240,120);ctx.lineTo(140,250);ctx.stroke();
}
stepIdx=previewWipe?1:0;
measureClean();
};

const wipeAt=(x,y,r)=>{
ctx.globalCompositeOperation='destination-out';
const g=ctx.createRadialGradient(x,y,r*0.4,x,y,r);
g.addColorStop(0,'rgba(0,0,0,1)');
g.addColorStop(1,'rgba(0,0,0,0)');
ctx.fillStyle=g;
ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
};

const measureClean=()=>{
try{
const data=ctx.getImageData(0,0,CW,CH).data;
let clear=0,tot=0;
for(let i=3;i<data.length;i+=64){tot++;if(data[i]<60)clear++}
const pct=Math.min(100,Math.round(clear/tot*100));
$('wipeStat').textContent=pct>=96?'말끔히 닦였습니다 (100%)':`닦은 정도 ${pct}%`;
}catch{}
};

const wipeBand=()=>{
const bands=[[70,80,530,110],[80,190,520,210],[80,300,520,320],[80,380,520,390]];
if(stepIdx>=bands.length){ctx.clearRect(0,0,CW,CH);measureClean();return}
const [x1,y1,x2,y2]=bands[stepIdx++];
ctx.globalCompositeOperation='destination-out';
ctx.lineCap='round';ctx.lineWidth=125;
ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
measureClean();
};

let wiping=false,lastPt=null;
const toCanvasPt=e=>{
const r=canvas.getBoundingClientRect();
return {x:(e.clientX-r.left)*(CW/r.width),y:(e.clientY-r.top)*(CH/r.height)};
};
canvas.addEventListener('pointerdown',e=>{
if(e.pointerType==='mouse'&&e.button!==0)return;
wiping=true;
try{canvas.setPointerCapture(e.pointerId)}catch{}
const p=toCanvasPt(e);lastPt=p;wipeAt(p.x,p.y,44);
});
canvas.addEventListener('pointermove',e=>{
if(!wiping)return;
const p=toCanvasPt(e);
if(lastPt){
ctx.globalCompositeOperation='destination-out';
ctx.lineCap='round';ctx.lineWidth=80;
ctx.beginPath();ctx.moveTo(lastPt.x,lastPt.y);ctx.lineTo(p.x,p.y);ctx.stroke();
}
lastPt=p;
});
const endWipe=()=>{if(!wiping)return;wiping=false;lastPt=null;measureClean()};
canvas.addEventListener('pointerup',endWipe);
canvas.addEventListener('pointercancel',endWipe);
canvas.addEventListener('keydown',e=>{
if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();wipeBand()}
});

$('wipeStep').addEventListener('click',wipeBand);
$('wipeAll').addEventListener('click',()=>{ctx.clearRect(0,0,CW,CH);stepIdx=4;measureClean()});
$('wipeReset').addEventListener('click',()=>drawDust(false));
drawDust(true);

const KEY_C='clean-plan';
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let sizeId=S.sizes.some(x=>x.id===S.initialSize)?S.initialSize:S.sizes[0].id;
let chosenExtras=Array.isArray(S.initialExtras)?S.initialExtras.filter(id=>S.extras.some(e=>e.id===id)):[];
let touched=false;

$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-pressed="${t.id===themeId}">${esc(t.name)}</button>`).join('');
$('sizeBtns').innerHTML=S.sizes.map(sz=>`<button type="button" data-size="${sz.id}" aria-pressed="${sz.id===sizeId}"><span>${esc(sz.name)}</span><span class="opt-sub">${sz.crew}명</span></button>`).join('');
$('extraBtns').innerHTML=S.extras.map(ex=>`<button type="button" data-extra="${ex.id}" aria-pressed="${chosenExtras.includes(ex.id)}"><span>${esc(ex.name)}</span><span class="opt-sub">+${ex.price.toLocaleString('ko-KR')}</span></button>`).join('');

$('sizeRates').innerHTML=S.sizes.map(sz=>`<li><span class="p-name">${esc(sz.name)}</span><span class="p-val">${won(sz.price)}</span><span class="p-sub">${esc(sz.note)} · ${sz.crew}명 · 약 ${fmtMin(sz.min)}</span></li>`).join('');
$('extraRates').innerHTML=S.extras.map(ex=>`<li><span class="p-name">${esc(ex.name)}</span><span class="p-val">+${won(ex.price)}</span><span class="p-sub">${esc(ex.note)} · +${ex.addMin}분</span></li>`).join('');
$('zoneGrid').innerHTML=S.zones.map((z,i)=>`<article class="zone-card"><div class="zone-art${z.image?' photo':''}">${z.image?`<img src="${esc(z.image)}" alt="${esc(z.title)}" data-zone-img="${i}">`:zoneSvg(z.id)}</div><div class="zone-body"><h3>${esc(z.title)}</h3><p>${esc(z.caption)}</p></div></article>`).join('');
if(S.photoNote&&S.zones.some(z=>z.image)){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=false}
$('zoneGrid').querySelectorAll('[data-zone-img]').forEach(img=>img.addEventListener('error',e=>{const i=Number(img.dataset.zoneImg),z=S.zones[i],box=img.parentElement;if(!e.target.isConnected||!box||!z)return;box.classList.remove('photo');box.innerHTML=zoneSvg(z.id);if(!$('zoneGrid').querySelector('.zone-art.photo'))$('photoNote').hidden=true},{once:true}));
$('leaderArt').innerHTML=S.leader.image?`<img src="${esc(S.leader.image)}" alt="${esc(S.leader.name)}">`:leaderSvg();
$('leaderBio').innerHTML=`<p class="role">${esc(S.leader.role)}</p><h2>${esc(S.leader.name)}</h2><p>${esc(S.leader.bio)}</p>`;
$('front').innerHTML=frontSvg();

const form=$('form'),KEY='clean-ask',kinds=['입주 청소','이사 청소','거주 청소','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const curSize=()=>S.sizes.find(x=>x.id===sizeId)||S.sizes[0];
const calc=()=>{
const sz=curSize();
const exList=S.extras.filter(e=>chosenExtras.includes(e.id));
const total=sz.price+exList.reduce((s,e)=>s+e.price,0);
const min=sz.min+exList.reduce((s,e)=>s+e.addMin,0);
return {sz,exList,total,min};
};

const orderSummary=()=>{
const {sz,exList,total,min}=calc();
const exStr=exList.length?' + '+exList.map(e=>e.name).join(', '):'';
return `[청소 문의] ${sz.name}${exStr} / 합계 ${won(total)} / ${sz.crew}명 · 약 ${fmtMin(min)}`;
};

const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[청소 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderSummary();
ta.value=stripped?`${line}\n\n${stripped}`:line;
save();
};

const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_C,JSON.stringify({sizeId,chosenExtras,themeId,touched:true}))}catch{}};

const updateUI=sync=>{
const {sz,exList,total,min}=calc();
$('quoteTotal').textContent=won(total);
$('quoteCrew').textContent=`${sz.crew}명 · 약 ${fmtMin(min)}`;
$('f-size').value=sz.name;$('f-extra').value=exList.length?exList.map(e=>e.name).join(', '):'없음';$('f-crew').value=`${sz.crew}명 · 약 ${fmtMin(min)}`;$('f-won').value=won(total);
document.querySelectorAll('#sizeBtns button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===sizeId?'true':'false'));
document.querySelectorAll('#extraBtns button').forEach(b=>b.setAttribute('aria-pressed',chosenExtras.includes(b.dataset.extra)?'true':'false'));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId?'true':'false'));

const exText=exList.length?exList.map(e=>esc(e.name)).join(', '):'기본 범위만 선택';
$('slip').innerHTML=`<div class="slip-head"><strong>${esc(sz.name)} · ${sz.crew}명</strong><span class="slip-total">${won(total)}</span></div><p class="slip-body">더할 곳: ${exText}<br>예상 시간: 약 ${fmtMin(min)}</p>`;

if(sync)syncText();
savePlan();
};

const paint=id=>{
const t=S.themes.find(x=>x.id===id)||S.themes[0];
themeId=t.id;
document.body.dataset.d=t.id;
updateUI(false);
};
window.paintShop=paint;

$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});
$('sizeBtns').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b){sizeId=b.dataset.size;touched=true;updateUI(true)}});
$('extraBtns').addEventListener('click',e=>{
const b=e.target.closest('[data-extra]');
if(!b)return;
const id=b.dataset.extra;
if(chosenExtras.includes(id))chosenExtras=chosenExtras.filter(x=>x!==id);
else chosenExtras.push(id);
touched=true;
updateUI(true);
});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

try{
const oldC=JSON.parse(sessionStorage.getItem(KEY_C)||'null');
if(oldC&&oldC.touched){
touched=true;
if(oldC.themeId&&S.themes.some(t=>t.id===oldC.themeId))themeId=oldC.themeId;
if(oldC.sizeId&&S.sizes.some(x=>x.id===oldC.sizeId))sizeId=oldC.sizeId;
if(Array.isArray(oldC.chosenExtras))chosenExtras=oldC.chosenExtras.filter(id=>S.extras.some(e=>e.id===id));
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
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
