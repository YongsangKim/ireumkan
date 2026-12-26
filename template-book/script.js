{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const ART={
moon:'<path d="M66 20a34 34 0 1 0 20 58 28 28 0 0 1-20-58z"/><circle cx="24" cy="24" r="3"/><circle cx="90" cy="40" r="2.5"/><circle cx="18" cy="70" r="2"/><path d="M16 94q12-10 24 0t24 0 24 0" fill="none" stroke="currentColor" stroke-width="3"/>',
goat:'<path d="M40 16Q38 6 30 4q0 9 4 15zM60 16q2-10 10-12 0 9-4 15z"/><path d="M34 24Q18 22 9 40q2 7 9 5 8-9 18-10zM66 24q16-2 25 16-2 7-9 5-8-9-18-10z"/><path d="M34 24q16-14 32 0 5 20-4 34-12 11-24 0-9-14-4-34z"/><path d="M43 64q1 10 7 14 6-4 7-14z"/><path d="M14 104q2-22 28-27h16q26 5 28 27z"/><g fill="var(--c)"><ellipse cx="50" cy="50" rx="12" ry="9"/><path d="M38 77l12 8 12-8 2 27H36z"/></g><path d="M46 85h8l-2 6 5 13H43l5-13z"/><g fill="none" stroke="var(--c)" stroke-width="3" stroke-linecap="round"><path d="M38 35q4-5 8 0M54 35q4-5 8 0"/></g><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M46 47v2M54 47v2M43 53q7 6 14 0"/></g>',
boat:'<circle cx="74" cy="24" r="12"/><path d="M48 16v48H18zM52 30v34h24z"/><path d="M12 70h76l-12 18H24z"/><path d="M8 98q10-8 21 0t21 0 21 0 21 0" fill="none" stroke="currentColor" stroke-width="3"/>',
stone:'<path d="M14 80Q8 46 34 30T78 34Q96 58 86 80Q56 98 14 80z"/><g fill="none" stroke="var(--c)" stroke-width="4"><path d="M18 62q30-14 66-4"/><path d="M14 76q36-10 74-2"/><path d="M34 44q18-6 36 0"/></g>',
bowl:'<path d="M10 52h80q-4 38-40 40Q14 90 10 52z"/><path d="M34 90h32v8H34z"/><g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M34 40q-8-8 0-16t0-16M52 40q-8-8 0-16t0-16M70 40q-8-8 0-16t0-16"/></g>',
sock:'<path d="M36 8h30v48L42 86q-12 14-26 4T14 68l22-20z"/><g stroke="var(--c)" stroke-width="5"><path d="M36 20h30M36 32h30"/></g>',
dune:'<circle cx="68" cy="26" r="15"/><path d="M2 84Q30 40 58 66 74 80 98 62V98H2z"/><path d="M2 92Q40 62 98 90" fill="none" stroke="var(--c)" stroke-width="5"/>',
pot:'<path d="M20 50h60v32q0 14-14 14H34q-14 0-14-14z"/><path d="M8 56h12v8H8zM80 56h12v8H80zM15 40h70v8H15zM43 30h14v10H43z"/><g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M28 30q-8-8 0-15t0-13M72 30q-8-8 0-15t0-13"/></g>',
snail:'<path d="M8 90q4-10 22-10h50V52q0-8 6-8t6 8v34q-4 8-16 8H8z"/><path d="M84 44L78 24M90 44l8-18" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="46" cy="58" r="30"/><path d="M46 58a6 6 0 1 1 8 6 14 14 0 1 1-6-24 22 22 0 0 1 16 30" fill="none" stroke="var(--c)" stroke-width="4"/>',
remote:'<rect x="32" y="8" width="36" height="88" rx="14" transform="rotate(14 50 52)"/><g fill="var(--c)" transform="rotate(14 50 52)"><circle cx="50" cy="26" r="6"/><circle cx="43" cy="46" r="4"/><circle cx="57" cy="46" r="4"/><circle cx="43" cy="60" r="4"/><circle cx="57" cy="60" r="4"/><rect x="42" y="72" width="16" height="7" rx="3"/></g>',
bread:'<path d="M12 46C12 20 88 20 88 46q0 8-8 10v34H20V56q-8-2-8-10z"/><g stroke="var(--c)" stroke-width="5" stroke-linecap="round"><path d="M36 42l-8 12M54 40l-8 12M72 42l-8 12"/></g>',
bird:'<path d="M14 54q4-30 30-30 18 0 22 18l26 30-30-6q-10 12-26 8Q14 68 14 54z"/><path d="M16 42L2 50l14 6z"/><circle cx="32" cy="42" r="4" fill="var(--c)"/><path d="M38 74v14M52 72v16M6 90h86" stroke="currentColor" stroke-width="4"/>',
window:'<path d="M18 96V40a32 32 0 0 1 64 0v56z"/><g stroke="var(--c)" stroke-width="5"><path d="M50 8v88M18 46h64M18 70h64"/></g><circle cx="34" cy="30" r="6" fill="var(--c)"/>',
sprout:'<path d="M26 66h48l-8 32H34zM22 58h56v10H22z"/><path d="M50 60V34" stroke="currentColor" stroke-width="5"/><path d="M50 40Q20 40 18 14q30-2 32 26zM50 34q2-24 30-24 0 26-30 24z"/>'
};

const DECO=`<svg viewBox="0 0 170 300" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#7a5a22"/><stop offset=".4" stop-color="#f0d38a"/><stop offset="1" stop-color="#6b4c1b"/></linearGradient><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".45" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient><linearGradient id="clay" x1="0" x2="1"><stop offset="0" stop-color="#a8552f"/><stop offset=".4" stop-color="#d98457"/><stop offset="1" stop-color="#7c3a1f"/></linearGradient><radialGradient id="lit"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
<ellipse class="glow" cx="96" cy="112" rx="120" ry="110" fill="url(#lit)"/>
<ellipse cx="62" cy="298" rx="66" ry="5" fill="#000" opacity=".35"/><ellipse cx="140" cy="298" rx="34" ry="4" fill="#000" opacity=".35"/>
<g><rect x="6" y="276" width="108" height="22" rx="2" fill="#7d2f28"/><rect x="100" y="279" width="14" height="16" fill="#efe4c8"/><rect x="22" y="276" width="5" height="22" fill="#d9b46a"/><rect x="14" y="258" width="92" height="18" rx="2" fill="#2e5068"/><rect x="92" y="261" width="14" height="12" fill="#e6dabc"/></g>
<ellipse cx="50" cy="256" rx="32" ry="8" fill="url(#br)"/><path d="M50 252V128Q50 76 92 76" fill="none" stroke="url(#br)" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="160" r="7" fill="url(#br)"/>
<path d="M68 108Q68 62 104 62T140 108z" style="fill:var(--shade)"/><path d="M68 108Q68 62 104 62T140 108z" fill="url(#sh)"/><rect x="64" y="105" width="80" height="7" rx="3" fill="url(#br)"/><ellipse cx="104" cy="114" rx="30" ry="5" fill="#fff0bd"/><circle cx="104" cy="60" r="6" fill="url(#br)"/>
<g><path d="M140 250Q112 232 116 204Q138 214 141 246Q144 196 164 188Q172 222 144 250Q158 226 170 230Q166 250 142 256z" fill="#4f8250"/><path d="M141 252Q138 222 120 208M142 250Q152 216 161 196" stroke="#2f5a34" stroke-width="2" fill="none"/><path d="M122 260H162L156 298H128z" fill="url(#clay)"/><rect x="118" y="250" width="48" height="12" rx="2" fill="url(#clay)"/><rect x="128" y="262" width="28" height="3" fill="#000" opacity=".2"/></g></svg>`;

const keeperSvg=()=>{
let books='';const cols=['#8c3b2e','#dcb45a','#2f5c6e','#e7dcc4','#56324a','#35523a','#b9652c','#c9d3c2'];
[[48,96],[48,190]].forEach(([x0,base],r)=>{let x=x0,k=r*3;while(x<590){const w=14+(k*7)%17,h=56+(k*13)%26;books+=`<rect x="${x}" y="${base-h}" width="${w}" height="${h}" rx="2" fill="${cols[k%8]}"/><rect x="${x}" y="${base-h+9}" width="${w}" height="3" fill="#fff" opacity=".35"/><rect x="${x+w-4}" y="${base-h}" width="4" height="${h}" fill="#000" opacity=".22"/>`;x+=w+2;k++}});
return `<svg viewBox="0 0 640 480" role="img" aria-label="책장 앞 계산대에서 책을 읽는 주인 그림"><rect width="640" height="480" fill="#d9bd8c"/><path d="M36 20H604V206H36z" fill="#5b3a22"/>${books}<path d="M36 96H604V110H36zM36 190H604V206H36z" fill="#8a5c36"/><path d="M36 110H604V122H36z" fill="#000" opacity=".25"/>
<path d="M430 0V92" stroke="#2a2116" stroke-width="3"/><path d="M394 126q4-36 36-36t36 36z" fill="#35523a"/><ellipse cx="430" cy="128" rx="36" ry="6" fill="#fff2bf"/><path d="M394 130 330 372H560L466 130z" fill="#fff0b8" opacity=".22"/>
<path d="M226 372q0-112 94-112t94 112z" fill="#a8423a"/><path d="M320 262q52 2 74 36t20 74h-56z" fill="#000" opacity=".16"/><path d="M302 236h36v34q-18 16-36 0z" fill="#e3ab87"/>
<path d="M254 198q-10-92 66-94t68 94q4 46-14 66-16-8-18-30h-72q-2 22-18 30-16-22-12-66z" fill="#3b2a20"/><ellipse cx="320" cy="190" rx="47" ry="54" fill="#f0c19c"/><path d="M272 182q2-58 50-56 40 0 48 46-42 2-62-26-10 28-36 36z" fill="#3b2a20"/>
<g fill="none" stroke="#2a2116" stroke-width="3.5"><circle cx="300" cy="194" r="13"/><circle cx="342" cy="194" r="13"/><path d="M313 192q8-5 16 0"/></g><path d="M295 197q5 4 10 0M337 197q5 4 10 0M308 221q12 9 25 0" fill="none" stroke="#2a2116" stroke-width="3" stroke-linecap="round"/>
<path d="M248 326 316 342 320 392 244 374z" fill="#fbf4e2"/><path d="M392 326 324 342 320 392 396 374z" fill="#f1e6c8"/><path d="M244 374 320 392 396 374V382L320 402 244 382z" fill="#2f5c6e"/><path d="M258 340l44 10M258 352l44 10M340 350l40-9M340 362l40-9" stroke="#a8936a" stroke-width="2.5"/><ellipse cx="240" cy="366" rx="17" ry="12" fill="#f0c19c"/><ellipse cx="400" cy="366" rx="17" ry="12" fill="#f0c19c"/>
<path d="M20 380H620V404H20z" fill="#a8744a"/><path d="M20 380H620V386H20z" fill="#d9a877"/><path d="M40 404H600V480H40z" fill="#7a4f2e"/><path d="M40 404H600V418H40z" fill="#000" opacity=".3"/><path d="M70 430H206V480H70zM252 430H388V480H252zM434 430H570V480H434z" fill="#000" opacity=".16"/>
<ellipse cx="120" cy="381" rx="62" ry="5" fill="#000" opacity=".3"/><path d="M70 362H174V380H70z" fill="#56324a"/><path d="M80 345H166V362H80z" fill="#dcb45a"/><path d="M74 329H158V345H74z" fill="#35523a"/><path d="M160 366h14v10h-14zM152 349h14v9h-14zM144 333h14v8h-14z" fill="#f4ead2"/>
<ellipse cx="524" cy="382" rx="40" ry="5" fill="#000" opacity=".3"/><path d="M500 346H548V372q0 10-10 10h-28q-10 0-10-10z" fill="#fbf4e2"/><path d="M548 352q20 0 16 12t-18 8" fill="none" stroke="#fbf4e2" stroke-width="6"/><path d="M514 336q-8-9 0-18M532 336q-8-9 0-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`};

const frontSvg=()=>{
let books='';const cols=['#8c3b2e','#dcb45a','#2f5c6e','#efe6cf','#56324a','#b9652c'];
for(let i=0;i<13;i++){const h=54+(i*17)%34;books+=`<rect x="${76+i*19}" y="${392-h}" width="16" height="${h}" rx="2" fill="${cols[i%6]}"/><rect x="${76+i*19}" y="${400-h}" width="16" height="3" fill="#fff" opacity=".35"/>`}
const long=[...S.name].length;
return `<svg viewBox="0 0 640 500" role="img" aria-label="초록 문과 책이 놓인 창이 있는 책방 앞모습"><ellipse cx="320" cy="468" rx="312" ry="14" fill="#000" opacity=".3"/><path d="M40 40H600V462H40z" fill="#c9805a"/><g stroke="#e3a981" stroke-width="2" opacity=".7">${[...Array(17)].map((_,i)=>`<path d="M40 ${62+i*24}H600"/>`).join('')}</g><path d="M560 40H600V462H560z" fill="#000" opacity=".18"/><path d="M26 24H614V46H26z" fill="#5b3a22"/>
<path d="M70 78H570V150H70z" fill="#1f3b2d"/><path d="M78 86H562V142H78z" fill="none" stroke="#dcb45a" stroke-width="2.5"/><text x="320" y="128" text-anchor="middle" font-size="${long>6?34:42}" fill="#f4ecd8" style="font-family:Hahmlet,'Malgun Gothic',serif;font-weight:800">${esc(S.name)}</text>
<path d="M56 184H348V208q-18 18-36 0-18 18-37 0-18 18-36 0-18 18-37 0-18 18-36 0-18 18-37 0-18 18-36 0-18 18-37 0z" fill="#a92f22"/><path d="M56 184H348V196H56z" fill="#000" opacity=".2"/>
<path d="M62 224H342V414H62z" fill="#5b3a22"/><path d="M72 234H332V404H72z" fill="#ffe7ae"/><path d="M72 234H332V262H72z" fill="#000" opacity=".12"/>${books}<path d="M72 392H332V404H72z" fill="#8a5c36"/><path d="M120 234 72 330V270L90 234zM212 234 130 404H96L176 234z" fill="#fff" opacity=".35"/><path d="M50 414H354V430H50z" fill="#efe2c8"/><path d="M62 430H342V440H62z" fill="#000" opacity=".25"/>
<path d="M394 184H536V462H394z" fill="#5b3a22"/><path d="M404 194H526V462H404z" fill="#2e6b4a"/><path d="M420 212H510V326H420z" fill="#ffe7ae"/><path d="M465 212V326M420 268H510" stroke="#2e6b4a" stroke-width="6"/><path d="M420 344H510V438H420z" fill="none" stroke="#1d4a33" stroke-width="5"/><circle cx="510" cy="338" r="6" fill="#e6c67a"/>
<path d="M380 462H550V476H380z" fill="#b9a98c"/><path d="M548 420H590L584 462H554z" fill="#8a4326"/><path d="M569 422q-34-14-30-50 28 8 30 40 4-46 26-52 10 36-20 58z" fill="#4f8250"/><path d="M356 236v52" stroke="#2a2116" stroke-width="3"/><circle cx="356" cy="298" r="11" fill="#ffd978"/></svg>`};

const KEY_P='book-plan';
const has=(list,id)=>list.some(x=>x.id===id);
const st={meet:'',find:null,mood:'',open:has(S.books,S.initialBook)?S.initialBook:S.books[0].id,bag:[],wrap:S.wraps[0].id,way:S.ways[0].id,theme:has(S.themes,S.start)?S.start:S.themes[0].id};
let touched=false;
try{const o=JSON.parse(sessionStorage.getItem(KEY_P)||'null');
if(o){touched=true;
if(o.mood===''||has(S.moods,o.mood))st.mood=o.mood;
if(typeof o.meet==='string')st.meet=o.meet;
if(o.find&&typeof o.find==='object')st.find=o.find;
if(has(S.books,o.open))st.open=o.open;
if(Array.isArray(o.bag))st.bag=o.bag.filter(id=>has(S.books,id)).slice(0,S.maxBooks);
if(has(S.wraps,o.wrap))st.wrap=o.wrap;
if(has(S.ways,o.way))st.way=o.way;
if(has(S.themes,o.theme))st.theme=o.theme}}catch{}
const save=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_P,JSON.stringify(st))}catch{}};
const book=id=>S.books.find(b=>b.id===id)||S.books[0];

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('deco').innerHTML=DECO;
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i data-sw="${t.id}"></i></button>`).join('');
$('moods').innerHTML=S.moods.map(m=>`<button type="button" data-mood="${m.id}">${esc(m.name)}</button>`).join('');
$('wraps').innerHTML=S.wraps.map(w=>`<button type="button" data-wrap="${w.id}">${esc(w.name)}${w.price?`<small>+${w.price.toLocaleString('ko-KR')}</small>`:''}</button>`).join('');
$('ways').innerHTML=S.ways.map(w=>`<button type="button" data-way="${w.id}">${esc(w.name)}${w.price?`<small>+${w.price.toLocaleString('ko-KR')}</small>`:''}</button>`).join('');

const shades=['#6d2f2a','#24423a','#c6a25a','#3a3f55','#9a5b35','#ddd2b8','#56324a','#2f5c6e','#7a7440','#b04a37','#1f2a36','#a9b29a'];
const widths=[24,32,19,38,27,21,44,30,23,35];
const styles=['band','label','block','rules','dot'];
const decoSpine=(i,w,h,extra='')=>`<span class="sp dc ${styles[i%5]} ${i%3?'cloth':'paper'} ${extra}" style="--c:${shades[(i*5+2)%shades.length]};--w:${w}px;--h:${h}px" aria-hidden="true"></span>`;
const titled=(b,i,small)=>{const long=[...b.title].length;
const h=small?[130,124,134,126,132,122,128][i%7]:[222,212,224,216,222,210,218][i%7];
const w=small?[40,38,42,39,41,38,40][i%7]:[46,42,54,44,50,40,48][i%7];
return `<button type="button" class="sp tt ${styles[(i*3+1)%5]} ${i%2?'cloth':'paper'}${long>8?' long':''}" data-book="${b.id}" style="--c:${b.color};--t:${b.ink};--w:${w}px;--h:${h}px" aria-label="${esc(b.title)}, ${esc(b.author)}, ${won(b.price)}"><span class="t">${esc(b.title)}</span><span class="a">${esc(b.author)}</span></button>`};

let laid=0;
const layShelf=()=>{
const el=$('shelf'),W=el.clientWidth;
if(W===laid)return;
laid=W;
const small=W<880;
el.classList.toggle('two',small);
let html='';
if(small){
const per=Math.max(4,Math.floor((W-40)/43)),rows=Math.ceil(S.books.length/per),n=Math.ceil(S.books.length/rows);
for(let r=0;r<rows;r++){
const part=S.books.slice(r*n,(r+1)*n);
let row=part.map((b,i)=>titled(b,i+r*3,true)),left=W-16-row.length*43;
let k=r*4;
const head=[],tail=[];
while(left>=18){const w=Math.min(left-1,widths[k%10]);const s=decoSpine(k,w,[116,126,108,120][k%4]);(k%2?head:tail).push(s);left-=w+1;k++}
html+=`<div class="row">${head.join('')}${row.join('')}${tail.join('')}</div>`;
}
}else{
const items=S.books.map((b,i)=>titled(b,i,false));
const widthsT=S.books.reduce((s,b,i)=>s+[46,42,54,44,50,40,48][i%7]+1,0);
let left=W-widthsT-36-78-34;
const dec=[];let k=0;
while(left>=18){let w=widths[k%10];if(left-w-1<18)w=Math.min(left-1,48);dec.push(decoSpine(k,w,[196,214,178,206,220,188,210][k%7]));left-=w+1;k++}
const all=[];
const step=dec.length/(items.length+1);
let d=0;
items.forEach((t,i)=>{const to=Math.round(step*(i+1));while(d<to&&d<dec.length)all.push(dec[d++]);all.push(t)});
while(d<dec.length)all.push(dec[d++]);
const at=Math.max(1,Math.floor(all.length*.68));
all.splice(at,0,decoSpine(3,20,172,'prop'),decoSpine(7,30,190,'lean'));
html=`<div class="row">${all.join('')}<span class="end" aria-hidden="true"></span></div>`;
}
el.innerHTML=html;
paintShelf();
};

const paintShelf=()=>{
const m=st.mood;
$('shelf').classList.toggle('picking',!!m);
$('shelf').querySelectorAll('[data-book]').forEach(e=>{const b=book(e.dataset.book);
e.classList.toggle('match',!!m&&b.moods.includes(m));
e.classList.toggle('open',b.id===st.open);
e.classList.toggle('inbag',st.bag.includes(b.id));
e.setAttribute('aria-pressed',b.id===st.open)});
};

const drawCover=b=>`<span class="c-title">${esc(b.title)}</span><svg viewBox="0 0 100 104" fill="currentColor" aria-hidden="true">${ART[b.art]||ART.sprout}</svg><span class="c-by">${esc(b.author)} 지음</span>`;
let shown='';
const showBook=()=>{
const b=book(st.open);
if(shown!==b.id){
const cv=$('cover');
cv.style.setProperty('--c',b.color);cv.style.setProperty('--t',b.ink);
cv.setAttribute('aria-label',`${b.title} 앞표지`);
cv.classList.toggle('long',[...b.title].length>7);
cv.innerHTML=b.image?`<img src="${esc(b.image)}" alt="">`:drawCover(b);
const img=cv.querySelector('img');
if(img)img.onerror=()=>{if(img.isConnected)cv.innerHTML=drawCover(b)};
$('bTitle').textContent=b.title;$('bAuthor').textContent=b.author+' 지음';
$('bIntro').innerHTML=b.lines.map(l=>esc(l).replace(esc(b.mark),`<mark>${esc(b.mark)}</mark>`)).join(' ');
$('bPrice').textContent=won(b.price);
$('bWhen').innerHTML='<b>어울리는 때</b> '+S.moods.filter(m=>b.moods.includes(m.id)).map(m=>esc(m.name)).join(', ');
if(shown){const s=$('stand');s.classList.remove('turn');void s.offsetWidth;s.classList.add('turn')}
shown=b.id;
}
const inside=st.bag.includes(b.id),full=st.bag.length>=S.maxBooks;
const put=$('put');
put.textContent=inside?'꾸러미에서 빼기':full?`꾸러미가 찼어요`:'꾸러미에 담기';
put.disabled=!inside&&full;
put.classList.toggle('out',inside);
};

const totals=()=>{
const list=st.bag.map(book),wrap=S.wraps.find(x=>x.id===st.wrap),way=S.ways.find(x=>x.id===st.way);
const books=list.reduce((s,b)=>s+b.price,0);
return {list,wrap,way,total:list.length?books+wrap.price+way.price:0};
};

let prevBag=st.bag.slice();
const drawParcel=()=>{
const {list,wrap}=totals();
const fresh=st.bag.filter(id=>!prevBag.includes(id));
const n=list.length,H=Math.min(16,82/Math.max(n,1)),base=106,top=base-n*H;
let g='<ellipse cx="130" cy="112" rx="112" ry="6" fill="#000" opacity=".35"/>';
if(!n){
g+=`<path d="M14 104 48 66H196L236 104z" fill="#cfae7e"/><path d="M48 66 122 92 196 66" fill="#bd9a68"/><path d="M14 104 96 84M236 104 150 84" stroke="#a9865a" stroke-width="1.5"/><path d="M14 104H236V111H14z" fill="#94744a"/><g transform="translate(196 78)"><path d="M-20 0h40v24h-40z" fill="#e9dcbc"/><g stroke="#b83b2e" stroke-width="1.6"><path d="M-20 5h40M-20 9h40M-20 13h40M-20 17h40M-20 21h40"/></g><ellipse cy="0" rx="24" ry="6" fill="#8a5a32"/><ellipse cy="24" rx="24" ry="6" fill="#7a4e2a"/><ellipse cy="0" rx="7" ry="2" fill="#3a2414"/></g><path d="M176 96Q140 112 104 100T48 104" fill="none" stroke="#b83b2e" stroke-width="2"/>`;
}else{
const gift=wrap.id==='gift';
g+=`<path d="M16 107 34 95H226L244 107z" fill="#cfae7e"/><path d="M16 107H244V113H16z" fill="#94744a"/>`;
list.forEach((b,i)=>{const x=34+[0,9,-5,7,-2][i%5],w=190-[0,16,5,20,9][i%5],y=base-(i+1)*H;
g+=`<g class="${fresh.includes(b.id)?'drop':''}"><rect x="${x}" y="${y}" width="${w}" height="${H}" rx="2.5" fill="${b.color}"/><rect x="${x+w-15}" y="${y+2.5}" width="15" height="${H-5}" fill="#f4ead2"/><path d="M${x+w-13} ${y+6.5}h13M${x+w-13} ${y+10.5}h13" stroke="#c4b493" stroke-width="1"/><path d="M${x+16} ${y}v${H}M${x+22} ${y}v${H}" stroke="${b.ink}" stroke-width="1.6" opacity=".7"/><rect x="${x}" y="${y}" width="${w}" height="3" fill="#fff" opacity=".22"/><rect x="${x}" y="${y+H-3}" width="${w}" height="3" fill="#000" opacity=".3"/></g>`});
const L=gift?70:96,R=gift?190:164,paper=gift?'#b63a30':'#cfae7e';
g+=`<path d="M${L} ${top-2}H${R}V108H${L}z" fill="${paper}"/><path d="M${R-12} ${top-2}H${R}V108H${R-12}z" fill="#000" opacity=".16"/><path d="M${L} ${top-2}H${L+7}V108H${L}z" fill="#fff" opacity=".18"/><path d="M${L} ${top-2}H${R}" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/>`;
if(gift)for(let y=top+6;y<104;y+=12)for(let x=L+12;x<R-12;x+=16)g+=`<circle cx="${x+(y%24<12?0:8)}" cy="${y}" r="1.8" fill="#f6e2b8"/>`;
const tie=gift?'#f3d58a':'#b83b2e';
g+=`<path d="M130 ${top-2}V108M${L} ${base-n*H/2}H${R}" stroke="${tie}" stroke-width="3"/><g fill="none" stroke="${tie}" stroke-width="3.5" stroke-linecap="round"><path d="M130 ${top-2}C102 ${top-24} 94 ${top} 130 ${top-2}C166 ${top} 158 ${top-24} 130 ${top-2}"/><path d="M130 ${top-2}l-16 11M130 ${top-2}l18 10"/></g><circle cx="130" cy="${top-2}" r="4.5" fill="${tie}"/>`;
if(wrap.id==='card')g+=`<g transform="rotate(9 214 84)"><rect x="192" y="68" width="48" height="34" rx="2" fill="#fffaf0" stroke="#8d744a"/><path d="M199 78q6-5 12 0t16-1M199 88q9-4 17 0t12 0" stroke="#4a3b2a" stroke-width="1.6" fill="none"/></g>`;
}
$('parcel').innerHTML=`<svg viewBox="0 0 260 120" aria-hidden="true">${g}</svg>`;
$('parcel').setAttribute('aria-label',n?`종이 꾸러미에 담긴 책: ${list.map(b=>b.title).join(', ')}`:'비어 있는 종이 꾸러미와 끈');
prevBag=st.bag.slice();
};

const showSum=()=>{
const {list,wrap,way,total}=totals();
$('sumCount').textContent=`꾸러미 ${list.length}권 / ${S.maxBooks}권`;
$('sumWon').textContent=won(total);
$('sumNote').textContent=list.length?`${wrap.name} · ${way.name} 받기`:'책을 담으면 끈으로 묶입니다';
document.querySelectorAll('[data-wrap]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.wrap===st.wrap));
document.querySelectorAll('[data-way]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.way===st.way));
};

const paintMoods=()=>document.querySelectorAll('[data-mood]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mood===st.mood));

const paint=id=>{
st.theme=has(S.themes,id)?id:S.themes[0].id;
document.body.dataset.d=st.theme;
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===st.theme));
};
window.paintShop=paint;

const kst=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
return {y:+p.year,m:+p.month-1,d:+p.day,key:`${p.year}-${p.month}-${p.day}`,time:`${p.hour}:${p.minute}`}};
const DAYS='일월화수목금토';
const pad=n=>String(n).padStart(2,'0');
const monthAt=off=>{const t=kst(),d=new Date(Date.UTC(t.y,t.m+off,1));return {y:d.getUTCFullYear(),m:d.getUTCMonth(),first:d.getUTCDay(),len:new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()}};
const isPast=(key,time)=>{const t=kst();return key<t.key||(key===t.key&&time<=t.time)};
const meetingsIn=off=>{const mo=monthAt(off);return S.meetings.map((x,i)=>{const date=1+((DAYS.indexOf(x.day)-mo.first+7)%7)+(x.week-1)*7;
if(DAYS.indexOf(x.day)<0||date>mo.len)return null;
const key=`${mo.y}-${pad(mo.m+1)}-${pad(date)}`;
return {...x,i,date,key,past:isPast(key,x.time)}}).filter(Boolean).sort((a,b)=>a.date-b.date)};
const nextOf=i=>{for(let off=0;off<4;off++){const x=meetingsIn(off).find(v=>v.i===i&&!v.past);if(x)return x}return null};
const whenText=key=>{const [y,m,d]=key.split('-').map(Number);return `${m}월 ${d}일(${DAYS[new Date(Date.UTC(y,m-1,d)).getUTCDay()]})`};
const meetOf=v=>{if(!v)return null;const [key,i]=v.split('|'),x=S.meetings[+i];return x&&!isPast(key,x.time)&&DAYS[new Date(key+'T00:00:00Z').getUTCDay()]===x.day&&Math.ceil(+key.slice(8)/7)===x.week?{...x,key}:null};

let monthOff=0,pickDate=0;
const firstPick=()=>{const list=meetingsIn(monthOff),x=list.find(v=>!v.past)||list[list.length-1];pickDate=x?x.date:0};
const drawCal=()=>{
const mo=monthAt(monthOff),list=meetingsIn(monthOff),t=kst();
$('calTitle').textContent=`${mo.y}년 ${mo.m+1}월`;
let cells=[...DAYS].map(d=>`<b>${d}</b>`).join('')+'<span></span>'.repeat(mo.first);
for(let d=1;d<=mo.len;d++){
const on=list.filter(x=>x.date===d),today=monthOff===0&&d===t.d;
cells+=on.length?`<button type="button" class="day has${on.every(x=>x.past)?' past':''}${today?' today':''}" data-date="${d}" aria-pressed="${d===pickDate}" aria-label="${mo.m+1}월 ${d}일 ${esc(on.map(x=>x.name).join(', '))}${on.every(x=>x.past)?', 지난 모임':''}"><i>${d}</i><em>${esc(on[0].name)}</em></button>`:`<span class="day${today?' today':''}"><i>${d}</i></span>`;
}
$('cal').innerHTML=cells;
document.querySelectorAll('[data-month]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.month===monthOff));
drawNote();
};
const drawNote=()=>{
const list=meetingsIn(monthOff).filter(x=>x.date===pickDate);
document.querySelectorAll('#cal [data-date]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.date===pickDate));
if(!list.length){$('note').innerHTML='<p>이 달에는 잡힌 모임이 없습니다.</p>';return}
$('note').innerHTML=list.map(x=>{
const to=x.past?nextOf(x.i):x,chosen=to&&st.meet===`${to.key}|${to.i}`;
return `<article><p class="d">${whenText(x.key)} ${esc(x.time)}</p><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p><dl><dt>참가비</dt><dd>${won(x.price)}</dd><dt>자리</dt><dd>${x.seats}명까지</dd></dl>${x.past?`<p class="gone">이 날 모임은 지났습니다.${to?` 다음은 ${whenText(to.key)}입니다.`:''}</p>`:''}${to?`<a class="apply" href="#ask" data-meet="${to.key}|${to.i}" data-past="${x.past?1:''}">${chosen?'신청 칸에 적었어요':x.past?whenText(to.key)+' 신청':'이 모임 신청'}</a>`:''}</article>`}).join('');
};

const wrapArt=id=>{const gift=id==='gift',paper=gift?'#b63a30':'#d3ad77',tie=gift?'#f3d58a':'#b83b2e';
let dots='';if(gift)for(let y=62;y<126;y+=16)for(let x=40;x<160;x+=20)dots+=`<circle cx="${x+(y%32<16?0:10)}" cy="${y}" r="2.4" fill="#f6e2b8"/>`;
return `<svg viewBox="0 0 200 150" aria-hidden="true"><ellipse cx="104" cy="139" rx="86" ry="8" fill="#000" opacity=".3"/><path d="M30 48 46 34H184L170 48z" fill="${paper}"/><path d="M30 48 46 34H184L170 48z" fill="#fff" opacity=".28"/><path d="M170 48 184 34V122L170 138z" fill="${paper}"/><path d="M170 48 184 34V122L170 138z" fill="#000" opacity=".3"/><path d="M30 48H170V138H30z" fill="${paper}"/>${dots}<path d="M30 48H170V58H30z" fill="#000" opacity=".1"/><path d="M96 48V138M30 94H170L184 80M96 48l16-14" fill="none" stroke="${tie}" stroke-width="4"/><g fill="none" stroke="${tie}" stroke-width="4.5" stroke-linecap="round"><path d="M102 42C72 14 62 46 102 42C142 46 132 14 102 42"/><path d="M102 42l-18 16M102 42l22 13"/></g><circle cx="102" cy="42" r="6" fill="${tie}"/>${id==='card'?'<g transform="rotate(-9 142 104)"><path d="M112 84H176V128H112z" fill="#000" opacity=".2" transform="translate(3 4)"/><path d="M112 84H176V128H112z" fill="#fffaf0"/><path d="M121 98q8-7 16 0t20-2M121 109q10-5 22 0t18 0M121 119q7-4 14 0" fill="none" stroke="#3d2f20" stroke-width="2" stroke-linecap="round"/></g>':''}</svg>`};

const picks=S.monthly.picks.filter(id=>has(S.books,id)).map(book);
if(!picks.length)picks.push(S.books[0]);
const jacket=b=>`<div class="cover${[...b.title].length>7?' long':''}" style="--c:${b.color};--t:${b.ink}" data-jacket="${b.id}">${b.image?`<img src="${esc(b.image)}" alt="${esc(b.title)} 앞표지">`:drawCover(b)}</div>`;
const spread=(b,big)=>`<article class="spread${big?' big':''}"><div class="pg left">${jacket(b)}</div><div class="pg right"><h3>${esc(b.title)}</h3><p class="by">${esc(b.author)} 지음</p>${big?`<p class="intro">${b.lines.map(l=>esc(l).replace(esc(b.mark),`<mark>${esc(b.mark)}</mark>`)).join(' ')}</p>`:`<p class="intro"><mark>${esc(b.mark)}</mark></p>`}<div class="buy"><strong>${won(b.price)}</strong><div><button type="button" class="see" data-see="${b.id}" aria-label="${esc(b.title)} 책장에서 보기">책장에서 보기</button><button type="button" class="add" data-add="${b.id}">담기</button></div></div></div></article>`;
$('monthNote').textContent=S.monthly.note;
$('spreads').innerHTML=spread(picks[0],true)+`<div class="side">${picks.slice(1).map(b=>spread(b,false)).join('')}</div>`;
document.querySelectorAll('[data-jacket] img').forEach(img=>img.onerror=()=>{const box=img.parentElement;if(box)box.innerHTML=drawCover(book(box.dataset.jacket))});

$('wrapCards').innerHTML=S.wraps.map(w=>`<button type="button" data-wrap="${w.id}">${wrapArt(w.id)}<span>${esc(w.name)}</span><strong>${w.price?'+'+won(w.price):'값 없음'}</strong></button>`).join('');
$('wayCards').innerHTML=S.ways.map(w=>`<button type="button" data-way="${w.id}"><span>${esc(w.name)}</span><strong>${w.price?'+'+won(w.price):'값 없음'}</strong></button>`).join('');
const prices=S.books.map(b=>b.price);
$('range').textContent=`책 한 권은 ${won(Math.min(...prices))}에서 ${won(Math.max(...prices))} 사이이고, 한 꾸러미에 ${S.maxBooks}권까지 담습니다.`;
const drawReceipt=()=>{
const {list,wrap,way,total}=totals();
$('receipt').innerHTML=`<p class="rh">${esc(S.name)} 꾸러미 계산서</p>${list.length?`<ul>${list.map(b=>`<li><span>${esc(b.title)}</span><span>${won(b.price)}</span><button type="button" data-drop="${b.id}" aria-label="${esc(b.title)} 빼기">빼기</button></li>`).join('')}<li><span>포장: ${esc(wrap.name)}</span><span>${won(wrap.price)}</span></li><li><span>받기: ${esc(way.name)}</span><span>${won(way.price)}</span></li></ul>`:'<p class="none">아직 담은 책이 없습니다. 책장에서 책등을 눌러 담아 보세요.</p>'}<p class="rt"><span>합계</span><strong>${won(total)}</strong></p>`;
};

if(S.keeper.image){$('keeperArt').innerHTML=`<img src="${esc(S.keeper.image)}" alt="${esc(S.keeper.name)}">`;$('keeperArt').firstChild.onerror=()=>{$('keeperArt').innerHTML=keeperSvg()}}else $('keeperArt').innerHTML=keeperSvg();
$('keeperText').innerHTML=`<p class="role">${esc(S.keeper.role)}</p><h2>${esc(S.keeper.name)}</h2><p class="say">${esc(S.keeper.text)}</p><a class="apply" href="#find">찾는 책 말해 주기</a>`;
$('front').innerHTML=frontSvg();
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const form=$('form'),KEY='shop-ask',kinds=['꾸러미 주문','책 찾아 주세요','모임 신청','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const lines=()=>{
const {list,wrap,way,total}=totals(),m=meetOf(st.meet),f=st.find;
return {
bag:list.length?`[책 꾸러미] ${list.map(b=>b.title).join(', ')} (${list.length}권) / 포장 ${wrap.name} / ${way.name} 받기 / 합계 ${won(total)}`:'',
meet:m?`[모임 신청] ${whenText(m.key)} ${m.time} ${m.name} / 참가비 ${won(m.price)}`:'',
find:f?`[책 찾기] ${[f.title&&'제목: '+f.title,f.memo&&'기억나는 내용: '+f.memo].filter(Boolean).join(' / ')}`:''};
};
const syncText=()=>{
const {list,wrap,way,total}=totals(),l=lines(),ta=$('f-text');
$('f-bag').value=list.map(b=>b.title).join(', ');
$('f-wrap').value=list.length?wrap.name:'';
$('f-way').value=list.length?way.name:'';
$('f-won').value=list.length?won(total):'';
$('f-meet').value=l.meet.replace(/^\[[^\]]*\] /,'');
$('f-find').value=l.find.replace(/^\[[^\]]*\] /,'');
if(!touched)return;
const rest=ta.value.replace(/^\[(책 꾸러미|모임 신청|책 찾기)\][^\n]*(\n|$)/gm,'').replace(/^\n+/,'');
const head=[l.bag,l.meet,l.find].filter(Boolean).join('\n');
ta.value=head&&rest?`${head}\n\n${rest}`:head||rest;
keep();
};

const paintExtras=()=>{
document.querySelectorAll('[data-add]').forEach(b=>{const id=b.dataset.add,inside=st.bag.includes(id);
b.textContent=inside?'빼기':st.bag.length>=S.maxBooks?'가득 참':'담기';
b.disabled=!inside&&st.bag.length>=S.maxBooks;
b.setAttribute('aria-label',`${book(id).title} ${inside?'꾸러미에서 빼기':'꾸러미에 담기'}`)});
$('barSum').innerHTML=`<span>꾸러미 ${st.bag.length}권</span><strong>${won(totals().total)}</strong>`;
drawReceipt();
};

const render=()=>{paintMoods();paintShelf();showBook();showSum();paintExtras();syncText();save()};
const toggle=id=>{touched=true;
if(st.bag.includes(id))st.bag=st.bag.filter(x=>x!==id);
else if(st.bag.length<S.maxBooks)st.bag.push(id);
if(st.bag.length)setKind('꾸러미 주문');
drawParcel();render()};

$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b){touched=true;paint(b.dataset.theme);save()}});
$('moods').addEventListener('click',e=>{const b=e.target.closest('[data-mood]');if(!b)return;touched=true;
st.mood=st.mood===b.dataset.mood?'':b.dataset.mood;
if(st.mood){const first=S.books.find(x=>x.moods.includes(st.mood));if(first&&!book(st.open).moods.includes(st.mood))st.open=first.id}
render()});
$('shelf').addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b){touched=true;st.open=b.dataset.book;render()}});
$('shelf').addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'))return;
const cur=e.target.closest?.('[data-book]');if(!cur)return;
const all=[...$('shelf').querySelectorAll('[data-book]')],next=all[all.indexOf(cur)+(e.key==='ArrowRight'?1:-1)];
if(next){e.preventDefault();next.focus()}});
$('put').addEventListener('click',()=>toggle(st.open));
const chooseOpt=e=>{const w=e.target.closest('[data-wrap]'),y=e.target.closest('[data-way]');if(!w&&!y)return;touched=true;if(w)st.wrap=w.dataset.wrap;else st.way=y.dataset.way;drawParcel();render()};
['wraps','ways','wrapCards','wayCards'].forEach(i=>$(i).addEventListener('click',chooseOpt));
$('receipt').addEventListener('click',e=>{const b=e.target.closest('[data-drop]');if(b){toggle(b.dataset.drop);($('receipt').querySelector('[data-drop]')||$('wrapCards').querySelector('button')).focus({preventScroll:true})}});
$('spreads').addEventListener('click',e=>{const add=e.target.closest('[data-add]'),see=e.target.closest('[data-see]');
if(add)toggle(add.dataset.add);
if(see){touched=true;st.open=see.dataset.see;st.mood='';render();$('top').scrollIntoView();$('shelf').querySelector(`[data-book="${st.open}"]`)?.focus({preventScroll:true})}});
document.querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{monthOff=+b.dataset.month;firstPick();drawCal()});
$('cal').addEventListener('click',e=>{const b=e.target.closest('[data-date]');if(b){pickDate=+b.dataset.date;drawNote()}});
$('note').addEventListener('click',e=>{const a=e.target.closest('[data-meet]');if(!a)return;touched=true;st.meet=a.dataset.meet;setKind('모임 신청');syncText();save();drawNote()});
const findSay=$('findSay');
$('findGo').addEventListener('click',()=>{
const title=$('q-title').value.replace(/\s+/g,' ').trim(),memo=$('q-memo').value.replace(/\s+/g,' ').trim();
if(!title&&!memo){findSay.textContent='제목이나 기억나는 내용 중 하나는 적어 주세요.';$('q-title').focus();return}
touched=true;st.find={title,memo};setKind('책 찾아 주세요');syncText();save();
findSay.textContent='문의 칸에 옮겨 적었습니다.';location.hash='ask';$('f-name').focus({preventScroll:true})});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}
if(st.find){$('q-title').value=st.find.title||'';$('q-memo').value=st.find.memo||''}
firstPick();
drawCal();

paint(st.theme);
layShelf();
new ResizeObserver(layShelf).observe($('shelf'));
drawParcel();
render();

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';keep()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);keep()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
