{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{if(!m)return '0분';const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};

const shootSvg=(id,slice)=>{
const vb=slice?'-90 36 420 170':'0 0 240 300';
const ar=slice?' preserveAspectRatio="xMidYMid meet"':'';
if(id==='id')return `<svg viewBox="${vb}"${ar} aria-hidden="true"><defs><linearGradient id="idbg-${slice?'s':'m'}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E4EFF6"/><stop offset="100%" stop-color="#C6DCEB"/></linearGradient></defs><rect x="-120" width="480" height="300" fill="url(#idbg-${slice?'s':'m'})"/><ellipse cx="120" cy="118" rx="64" ry="72" fill="#FFFFFF" opacity=".32"/><path d="M74 114 C72 64 94 48 120 48 C146 48 168 64 166 114 C166 138 158 158 148 164 H92 C82 158 74 138 74 114 Z" fill="#322824"/><path d="M106 144 H134 V188 H106 Z" fill="#ECC7B0"/><ellipse cx="120" cy="112" rx="33" ry="40" fill="#F2D0BA"/><path d="M87 104 C88 68 106 54 126 56 C146 58 156 76 154 102 C144 82 128 74 106 76 C96 78 90 88 87 104 Z" fill="#322824"/><path d="M100 66 Q124 58 142 72" fill="none" stroke="#5A4A42" stroke-width="2.5" opacity=".55"/><path d="M40 300 C44 224 68 190 106 184 L120 226 L134 184 C172 190 196 224 200 300 Z" fill="#283C54"/><path d="M106 184 L120 232 L134 184 L126 178 H114 Z" fill="#FFFFFF"/><path d="M98 186 L116 244 L94 234 L86 196 Z M142 186 L124 244 L146 234 L154 196 Z" fill="#1E2F44"/><path d="M62 240 L68 300 M178 240 L172 300" stroke="#182638" stroke-width="2" opacity=".4"/></svg>`;

if(id==='profile')return `<svg viewBox="${vb}"${ar} aria-hidden="true"><defs><linearGradient id="prbg-${slice?'s':'m'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F6EFE6"/><stop offset="100%" stop-color="#DFD3C2"/></linearGradient></defs><rect x="-120" width="480" height="300" fill="url(#prbg-${slice?'s':'m'})"/><path d="M0 0 H156 L82 300 H0 Z" fill="#FFFDF8" opacity=".42"/><rect x="70" y="232" width="112" height="12" rx="3" fill="#B58E68"/><line x1="84" y1="244" x2="76" y2="300" stroke="#8F6C4B" stroke-width="7"/><line x1="168" y1="244" x2="176" y2="300" stroke="#8F6C4B" stroke-width="7"/><path d="M96 76 C94 48 118 38 140 46 C160 54 168 78 164 114 C162 134 150 146 138 148 L104 144 C94 128 92 98 96 76 Z" fill="#4B3429"/><path d="M114 126 H136 V164 H114 Z" fill="#EBC5AE"/><ellipse cx="122" cy="96" rx="26" ry="33" transform="rotate(-6 122 96)" fill="#F3D2BC"/><path d="M98 86 C102 58 122 48 142 56 C152 60 156 76 154 96 C144 76 126 68 108 76 Z" fill="#4B3429"/><path d="M76 236 C74 182 94 156 126 154 C160 152 178 178 176 236 Z" fill="#5D7B6A"/><path d="M112 156 Q126 168 140 156" fill="none" stroke="#456051" stroke-width="5"/><path d="M84 184 C74 206 86 226 120 226 L146 222" fill="none" stroke="#4D6959" stroke-width="18" stroke-linecap="round"/><ellipse cx="148" cy="222" rx="13" ry="8" fill="#F2D0BA"/><path d="M78 236 H172 L182 300 H68 Z" fill="#3B4249"/></svg>`;

if(id==='family')return `<svg viewBox="${vb}"${ar} aria-hidden="true"><defs><linearGradient id="fmbg-${slice?'s':'m'}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F5EFE6"/><stop offset="100%" stop-color="#E2D7C7"/></linearGradient></defs><rect x="-120" width="480" height="300" fill="url(#fmbg-${slice?'s':'m'})"/><ellipse cx="120" cy="284" rx="102" ry="14" fill="#BFAEA0" opacity=".35"/><path d="M44 82 C44 54 64 44 84 48 C102 52 108 72 104 94 Z" fill="#2F2622"/><rect x="66" y="114" width="18" height="28" fill="#E8BFAA"/><ellipse cx="76" cy="92" rx="22" ry="27" fill="#F1CCB6"/><path d="M54 84 C58 58 76 52 94 60 C98 66 100 76 98 84 C88 70 72 68 58 78 Z" fill="#2F2622"/><path d="M22 300 C24 194 42 140 76 138 C108 136 122 186 124 300 Z" fill="#B85C43"/><path d="M62 140 L76 178 L90 140 Z" fill="#FAF4EA"/><path d="M38 192 C44 236 52 268 54 300" stroke="#964631" stroke-width="2.5" opacity=".45"/><path d="M140 94 C140 62 162 52 182 58 C200 64 206 94 202 138 L142 138 Z" fill="#593E31"/><rect x="160" y="122" width="18" height="26" fill="#ECC6B0"/><ellipse cx="170" cy="100" rx="21" ry="26" fill="#F4D3BE"/><path d="M149 92 C154 68 172 62 188 72 C192 80 192 88 190 94 C180 78 164 76 152 88 Z" fill="#593E31"/><path d="M126 300 C128 198 144 146 172 146 C200 146 216 196 218 300 Z" fill="#4E6D84"/><path d="M158 146 L170 168 L182 146" fill="none" stroke="#FAF6F0" stroke-width="4"/><path d="M100 162 C98 134 112 124 126 124 C140 124 152 136 150 164 Z" fill="#3D2C24"/><rect x="116" y="176" width="16" height="22" fill="#ECC7B2"/><ellipse cx="124" cy="156" rx="19" ry="22" fill="#F5D6C2"/><path d="M106 150 C110 132 126 128 140 138 C142 144 142 148 140 152 C132 140 118 140 108 148 Z" fill="#3D2C24"/><path d="M84 300 C86 226 100 194 124 194 C148 194 162 226 164 300 Z" fill="#DDA344"/><path d="M114 196 Q124 206 134 196" fill="none" stroke="#B68029" stroke-width="3.5"/><ellipse cx="102" cy="208" rx="9" ry="6" fill="#F1CCB6"/><ellipse cx="146" cy="208" rx="9" ry="6" fill="#F4D3BE"/></svg>`;

if(id==='pet')return `<svg viewBox="${vb}"${ar} aria-hidden="true"><defs><linearGradient id="ptbg-${slice?'s':'m'}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F8F1E5"/><stop offset="100%" stop-color="#E7DAC6"/></linearGradient></defs><rect x="-120" width="480" height="300" fill="url(#ptbg-${slice?'s':'m'})"/><rect x="0" y="242" width="240" height="58" fill="#DFCEB6"/><ellipse cx="120" cy="252" rx="78" ry="14" fill="#BFA98E" opacity=".5"/><path d="M158 226 Q198 208 192 174" fill="none" stroke="#D58E4F" stroke-width="16" stroke-linecap="round"/><path d="M80 250 C76 196 90 156 120 156 C150 156 164 196 160 250 Z" fill="#D58E4F"/><path d="M96 250 C96 206 106 172 120 172 C134 172 144 206 144 250 Z" fill="#FAF4EB"/><path d="M88 164 L120 190 L152 164 L142 152 H98 Z" fill="#C24C3B"/><path d="M84 114 L68 58 C66 50 76 46 84 54 L108 92 Z" fill="#C97F40"/><path d="M86 108 L76 68 L100 94 Z" fill="#F2C8B6"/><path d="M156 114 L172 58 C174 50 164 46 156 54 L132 92 Z" fill="#C97F40"/><path d="M154 108 L164 68 L140 94 Z" fill="#F2C8B6"/><ellipse cx="120" cy="120" rx="44" ry="38" fill="#D99354"/><path d="M104 92 C112 110 112 128 96 142 C108 156 132 156 144 142 C128 128 128 110 136 92 C128 84 112 84 104 92 Z" fill="#FAF4EB"/><circle cx="102" cy="116" r="5.5" fill="#2A201B"/><circle cx="100.2" cy="114" r="1.8" fill="#FFFFFF"/><circle cx="138" cy="116" r="5.5" fill="#2A201B"/><circle cx="136.2" cy="114" r="1.8" fill="#FFFFFF"/><ellipse cx="120" cy="130" rx="7.5" ry="5.5" fill="#2A201B"/><path d="M111 138 Q120 146 129 138" fill="none" stroke="#2A201B" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="96" cy="252" rx="14" ry="8" fill="#FAF4EB"/><ellipse cx="144" cy="252" rx="14" ry="8" fill="#FAF4EB"/></svg>`;

return `<svg viewBox="${vb}"${ar} aria-hidden="true"><defs><linearGradient id="mnbg-${slice?'s':'m'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E6E6E6"/><stop offset="55%" stop-color="#BFBFBF"/><stop offset="100%" stop-color="#8A8A8A"/></linearGradient></defs><rect x="-120" width="480" height="300" fill="url(#mnbg-${slice?'s':'m'})"/><circle cx="82" cy="96" r="88" fill="#FFFFFF" opacity=".32"/><path d="M78 104 C76 58 98 44 124 46 C150 48 168 68 166 112 C164 134 156 150 144 156 H94 C84 146 80 128 78 104 Z" fill="#2B2B2B"/><rect x="108" y="142" width="24" height="36" fill="#C8C8C8"/><ellipse cx="120" cy="108" rx="31" ry="38" fill="#DCDCDC"/><path d="M120 70 A31 38 0 0 1 120 146 Z" fill="#BDBDBD" opacity=".55"/><path d="M89 96 C92 64 110 52 132 56 C148 60 154 78 152 98 C142 78 124 70 104 78 Z" fill="#2B2B2B"/><path d="M44 300 C48 214 72 176 120 174 C168 176 192 214 196 300 Z" fill="#3A3A3A"/><path d="M104 168 H136 L142 198 H98 Z" fill="#5A5A5A"/><path d="M58 212 C74 188 94 180 108 178 L112 300 H46 Z" fill="#4E4E4E"/><path d="M150 178 C176 186 190 222 194 300 H136 Z" fill="#262626"/></svg>`;
};

const wallPropSvg=()=>`<svg viewBox="0 0 540 54" aria-hidden="true"><rect x="24" y="34" width="492" height="10" rx="2" style="fill:var(--shelf)"/><rect x="34" y="44" width="472" height="4" style="fill:var(--shelf-dark)" opacity=".55"/><g transform="translate(56 4)"><rect x="6" y="14" width="22" height="16" rx="2" fill="#B56548"/><path d="M17 14 Q8 4 12 0 Q17 6 17 14 M17 14 Q26 4 22 0 Q17 6 17 14 M17 14 V2" fill="none" stroke="#4D7856" stroke-width="2.4" stroke-linecap="round"/></g><g transform="translate(446 10)"><rect x="0" y="6" width="32" height="18" rx="3" style="fill:var(--frame)"/><circle cx="16" cy="15" r="6" style="fill:var(--mat)"/><circle cx="16" cy="15" r="3" style="fill:var(--frame)"/><rect x="8" y="2" width="12" height="4" rx="1" style="fill:var(--frame)"/></g></svg>`;

const makerSvg=()=>`<svg viewBox="0 0 260 325" role="img" aria-label="카메라를 든 사진가 그림"><rect width="260" height="325" fill="#ECE4D8"/><circle cx="130" cy="96" r="34" fill="#F2CEB8"/><path d="M96 90 C98 56 118 46 140 50 C158 54 166 72 164 94 C152 74 134 68 112 76 Z" fill="#322824"/><path d="M54 325 C58 214 86 168 130 168 C174 168 202 214 206 325 Z" fill="#3E4B56"/><rect x="90" y="186" width="80" height="50" rx="5" fill="#22201E"/><circle cx="130" cy="211" r="17" fill="#3A3632" stroke="#D8D2C8" stroke-width="2.5"/><circle cx="130" cy="211" r="8" fill="#181614"/><rect x="108" y="176" width="24" height="10" rx="2" fill="#22201E"/></svg>`;

const frontSvg=()=>`<svg viewBox="0 0 620 440" role="img" aria-label="인화 액자가 걸린 사진관 앞모습"><rect x="30" y="36" width="560" height="390" style="fill:var(--surface);stroke:var(--line)" stroke-width="2.5"/><rect x="20" y="24" width="580" height="20" style="fill:var(--accent)"/><text x="310" y="96" text-anchor="middle" font-size="38" style="fill:var(--ink);font-family:'Black Han Sans','Malgun Gothic',sans-serif">${esc(S.name)}</text><rect x="66" y="136" width="322" height="218" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><rect x="92" y="168" width="66" height="86" style="fill:var(--mat);stroke:var(--frame)" stroke-width="3"/><rect x="178" y="156" width="84" height="108" style="fill:var(--mat);stroke:var(--frame)" stroke-width="3"/><rect x="282" y="176" width="76" height="94" style="fill:var(--mat);stroke:var(--frame)" stroke-width="3"/><rect x="420" y="136" width="136" height="290" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><rect x="438" y="156" width="100" height="142" style="fill:var(--surface);stroke:var(--line)" stroke-width="1.5"/><circle cx="442" cy="336" r="5" style="fill:var(--accent)"/><line x1="0" y1="426" x2="620" y2="426" style="stroke:var(--line)" stroke-width="3"/></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const KEY_P='photo-plan';
const badPic=new Set();
const picOf=x=>x.image&&!badPic.has(x.image)?x.image:'';
const notePics=()=>document.querySelectorAll('.photo-note').forEach(p=>{p.textContent=S.photoNote||'';p.hidden=!S.photoNote||!p.closest('section').querySelector('img[data-pic]')});
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let shootId=S.shoots.some(x=>x.id===S.initialShoot)?S.initialShoot:S.shoots[0].id;
let sizeId=S.sizes.some(x=>x.id===S.initialSize)?S.initialSize:S.sizes[0].id;
let touched=false;

$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-pressed="${t.id===themeId}">${esc(t.name)}</button>`).join('');
$('sizes').innerHTML=S.sizes.map(sz=>`<button type="button" class="size-btn" data-size="${sz.id}" aria-pressed="${sz.id===sizeId}"><span>${esc(sz.name)}</span><span>${sz.addPrice?'+'+sz.addPrice.toLocaleString('ko-KR'):'기본'}</span></button>`).join('');
$('filmFrames').innerHTML=S.shoots.map(sh=>`<button type="button" class="film-btn" data-shoot="${sh.id}" aria-pressed="${sh.id===shootId}"><span class="film-thumb">${picOf(sh)?`<img src="${esc(sh.image)}" alt="" data-pic="${esc(sh.id)}">`:shootSvg(sh.id,true)}</span><span class="film-name">${esc(sh.name)}</span></button>`).join('');

$('shootRates').innerHTML=S.shoots.map(sh=>`<li><span class="r-name">${esc(sh.name)}</span><span class="r-price">${won(sh.basePrice)}</span><span class="r-sub">${esc(sh.note)} · 약 ${fmtMin(sh.min)}</span></li>`).join('');
$('extraRates').innerHTML=[...S.sizes.filter(z=>z.addPrice).map(z=>({name:`인화 크기 ${z.name} (${z.cm})`,price:z.addPrice,note:`소요 +${z.addMin}분`})),...S.extras].map(ex=>`<li><span class="r-name">${esc(ex.name)}</span><span class="r-price">+${won(ex.price)}</span><span class="r-sub">${esc(ex.note)}</span></li>`).join('');

$('workList').innerHTML=S.gallery.map(g=>`<article class="work-item"><div class="work-pic">${picOf(g)?`<img src="${esc(g.image)}" alt="${esc(g.title)}" data-pic="${esc(g.id)}">`:shootSvg(g.id,false)}</div><div class="work-body"><h3>${esc(g.title)}</h3><p>${esc(g.caption)}</p></div></article>`).join('');
document.addEventListener('error',e=>{const img=e.target;if(!img.matches||!img.matches('img[data-pic]'))return;badPic.add(img.getAttribute('src'));if(img.closest('#frameStage'))updateUI(false);else img.parentElement.innerHTML=shootSvg(img.dataset.pic,!!img.closest('.film-thumb'));notePics()},true);
$('makerArt').innerHTML=S.photographer.image?`<img src="${esc(S.photographer.image)}" alt="${esc(S.photographer.name)}">`:makerSvg();
$('makerBio').innerHTML=`<p class="role">${esc(S.photographer.role)}</p><h2>${esc(S.photographer.name)}</h2><p>${esc(S.photographer.bio)}</p>`;
$('front').innerHTML=frontSvg();

const form=$('form'),KEY='photo-ask',kinds=['촬영 예약','가족·단체 촬영','인화·액자 문의','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const curShoot=()=>S.shoots.find(x=>x.id===shootId)||S.shoots[0];
const curSize=()=>S.sizes.find(x=>x.id===sizeId)||S.sizes[0];

const orderSummary=()=>{
const sh=curShoot(),sz=curSize();
const total=sh.basePrice+sz.addPrice,mins=sh.min+sz.addMin;
return `[촬영 예약] ${sh.name} / 인화 ${sz.name} (${sz.cm}) / 합계 ${won(total)} / 약 ${fmtMin(mins)}`;
};

const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[촬영 예약\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderSummary();
ta.value=stripped?`${line}\n\n${stripped}`:line;
save();
};

const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_P,JSON.stringify({shootId,sizeId,themeId,touched:true}))}catch{}};

const updateUI=sync=>{
const sh=curShoot(),sz=curSize();
const total=sh.basePrice+sz.addPrice,mins=sh.min+sz.addMin;
const pct=Math.round(sz.scale*100);
const pic=picOf(sh)?`<img src="${esc(sh.image)}" alt="${esc(sh.name)}" data-pic>`:shootSvg(sh.id,false);
const frameHtml=sz.id==='3x4'
?`<div class="print-frame id-sheet" style="height:${pct}%;aspect-ratio:4/5"><div class="id-grid"><div>${pic}</div><div>${pic}</div><div>${pic}</div><div>${pic}</div></div></div>`
:`<div class="print-frame" style="height:${pct}%;aspect-ratio:4/5">${pic}</div>`;
$('frameStage').innerHTML=`${frameHtml}<div class="wall-prop" aria-hidden="true">${wallPropSvg()}</div>`;
notePics();
$('frameStage').setAttribute('aria-label',`${sh.name} ${sz.name} (${sz.cm}) 인화 액자 미리보기`);
$('dimLabel').textContent=`${sz.name} · ${sz.cm}`;
$('shootLabel').textContent=sh.name;
$('shootNote').textContent=sh.note;
$('quotePrice').textContent=won(total);
$('quoteTime').textContent=`약 ${fmtMin(mins)}`;
$('f-pick').value=sh.name;$('f-size').value=`${sz.name} (${sz.cm})`;$('f-won').value=won(total);$('f-time').value=`약 ${fmtMin(mins)}`;

document.querySelectorAll('#filmFrames button').forEach(b=>{
const on=b.dataset.shoot===shootId;
b.setAttribute('aria-pressed',on?'true':'false');
if(on&&window.innerWidth<=760){try{b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})}catch{}}
});
document.querySelectorAll('#sizes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===sizeId?'true':'false'));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId?'true':'false'));

$('slip').innerHTML=`<div class="slip-head"><strong>${esc(sh.name)} · ${esc(sz.name)}</strong><span class="slip-total">${won(total)} · 약 ${fmtMin(mins)}</span></div><p class="slip-body">인화 규격: ${esc(sz.cm)}<br>${esc(sh.note)}</p>`;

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

const stepShoot=dir=>{
const idx=S.shoots.findIndex(x=>x.id===shootId);
const next=(idx+dir+S.shoots.length)%S.shoots.length;
shootId=S.shoots[next].id;
touched=true;
updateUI(true);
};

$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});
$('sizes').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b){sizeId=b.dataset.size;touched=true;updateUI(true)}});
$('filmFrames').addEventListener('click',e=>{const b=e.target.closest('[data-shoot]');if(b){shootId=b.dataset.shoot;touched=true;updateUI(true)}});
$('prevShoot').addEventListener('click',()=>stepShoot(-1));
$('nextShoot').addEventListener('click',()=>stepShoot(1));

const track=$('filmTrack');
let dragX=null;
track.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;dragX=e.clientX});
track.addEventListener('pointerup',e=>{if(dragX===null)return;const dx=e.clientX-dragX;dragX=null;if(Math.abs(dx)>=28)stepShoot(dx<0?1:-1)});
track.addEventListener('pointercancel',()=>{dragX=null});
track.addEventListener('keydown',e=>{
if(e.key==='ArrowLeft'){e.preventDefault();stepShoot(-1)}
else if(e.key==='ArrowRight'){e.preventDefault();stepShoot(1)}
});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

try{
const oldP=JSON.parse(sessionStorage.getItem(KEY_P)||'null');
if(oldP&&oldP.touched){
touched=true;
if(oldP.themeId&&S.themes.some(t=>t.id===oldP.themeId))themeId=oldP.themeId;
if(oldP.shootId&&S.shoots.some(x=>x.id===oldP.shootId))shootId=oldP.shootId;
if(oldP.sizeId&&S.sizes.some(x=>x.id===oldP.sizeId))sizeId=oldP.sizeId;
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
