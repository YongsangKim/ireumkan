{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const glass=k=>`<svg viewBox="0 0 400 600" aria-hidden="true"><defs><linearGradient id="q${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--l1)"/><stop offset="1" style="stop-color:var(--l2)"/></linearGradient><clipPath id="i${k}"><path d="M62 130H338L304 548Q302 570 278 570H122Q98 570 96 548Z"/></clipPath><clipPath id="b${k}"><circle cx="182" cy="112" r="92"/></clipPath></defs>
<path d="M110 566H300L560 610H190Z" fill="#1a0400" opacity=".2"/>
<path d="M262 170 316-34" style="stroke:var(--ink)" stroke-width="20" stroke-linecap="round"/><path d="M258 168 311-32" style="stroke:var(--on);opacity:.45" stroke-width="4" stroke-linecap="round"/>
<circle cx="182" cy="112" r="92" style="fill:var(--top)"/><g clip-path="url(#b${k})"><circle cx="150" cy="82" r="112" fill="none" style="stroke:var(--l1);opacity:.75" stroke-width="44"/><ellipse cx="146" cy="62" rx="30" ry="16" fill="#fff" opacity=".8" transform="rotate(-28 146 62)"/></g>
<path d="M50 118H350L314 552Q311 582 280 582H120Q89 582 86 552Z" fill="#fff" opacity=".28"/>
<g clip-path="url(#i${k})"><rect x="40" y="170" width="320" height="410" fill="url(#q${k})"/><path class="wave" d="M20 196Q60 150 110 184T210 184 310 184 410 184 470 184V120H20Z" style="fill:var(--top)"/>
<g fill="#fff"><rect x="118" y="238" width="78" height="78" rx="16" opacity=".3" transform="rotate(-14 157 277)"/><rect x="216" y="268" width="72" height="72" rx="16" opacity=".22" transform="rotate(20 252 304)"/><rect x="146" y="352" width="66" height="66" rx="14" opacity=".14" transform="rotate(9 179 385)"/></g><path d="M300 120H350L310 590H254Z" fill="#1a0400" opacity=".13"/></g>
<path d="M82 140H108L132 540H116Z" fill="#fff" opacity=".5"/><path d="M50 118H350" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
$('giftPrice').textContent='네 병 '+won(S.gift.price);
$('glass').innerHTML=glass('hero');
$('pick').innerHTML=S.drinks.map(d=>`<button data-go="${d.id}">${esc(d.name)}</button>`).join('');
$('season').innerHTML=S.drinks.map(d=>`<article data-d="${d.id}"><h3>${esc(d.name)}<br>${esc(d.kind)}</h3><p>${esc(d.text)}</p><strong>${won(d.price)}</strong><button data-go="${d.id}" aria-label="${esc(d.name)} 색으로 보기">이 색으로 보기</button><div class="glass">${glass(d.id)}</div></article>`).join('');
$('board').innerHTML=S.menu.map(g=>`<div><h3>${esc(g.title)}</h3><ul>${g.items.map(([n,p])=>`<li><span>${esc(n)}</span><span>${won(p)}</span></li>`).join('')}</ul></div>`).join('');

$('set').innerHTML=`<svg viewBox="0 0 640 520" role="img" aria-label="음료 네 병이 담긴 선물 상자"><path d="M70 470H600L640 508H130Z" fill="#1a0400" opacity=".2"/><path d="M44 250H596V300H44Z" style="fill:var(--l2)"/>
${S.drinks.map((d,i)=>`<g data-d="${d.id}" transform="translate(${66+i*130} 0)"><rect x="37" y="34" width="44" height="34" rx="7" style="fill:var(--ink)"/><path d="M40 66H78V104Q114 122 114 164V420H4V164Q4 122 40 104Z" style="fill:var(--l1)"/><path d="M4 196Q32 176 60 194T114 190V420H4Z" style="fill:var(--bg)"/><path d="M84 110Q114 126 114 164V420H86Z" fill="#1a0400" opacity=".14"/><path d="M18 166Q18 138 34 124V330H18Z" fill="#fff" opacity=".45"/></g>`).join('')}
<path d="M30 290H610L596 474Q595 484 584 484H56Q45 484 44 474Z" style="fill:var(--ink)"/><path d="M500 290H610L596 474Q595 484 584 484H486Z" fill="#1a0400" opacity=".16"/><text x="310" y="410" text-anchor="middle" font-size="58" style="fill:var(--on);font-family:'Bagel Fat One','Malgun Gothic',sans-serif">${esc(S.name)}</text></svg>`;

const stripes=[...Array(10)].map((_,i)=>`<path d="M${50+i*58} 150H${108+i*58}V212A29 29 0 0 1 ${50+i*58} 212Z" style="fill:var(${i%2?'--bg':'--top'})"/>`).join('');
$('front').innerHTML=`<svg viewBox="0 -236 680 736" role="img" aria-label="줄무늬 차양이 달린 가게 앞모습"><path d="M92-206H588V20H92Z" style="fill:var(--bg)"/><path d="M542-206H588V20H542Z" fill="#1a0400" opacity=".18"/><path d="M76-226H604V-200H76Z" style="fill:var(--ink)"/>${[140,280,420].map(x=>`<path d="M${x}-20V-110A45 45 0 0 1 ${x+90}-110V-20Z" style="fill:var(--l1)"/><path d="M${x+45}-155V-20M${x}-88H${x+90}" style="stroke:var(--ink)" stroke-width="6"/><path d="M${x-10}-24H${x+100}V-8H${x-10}Z" style="fill:var(--top)"/>`).join('')}<path d="M70 30H610V500H70Z" style="fill:var(--l2)"/><path d="M560 30H610V500H560Z" fill="#1a0400" opacity=".18"/><path d="M56 18H624V40H56Z" style="fill:var(--top)"/>
<text x="340" y="118" text-anchor="middle" font-size="66" style="fill:var(--top);font-family:'Bagel Fat One','Malgun Gothic',sans-serif">${esc(S.name)}</text>
<path d="M104 200H392V416H104Z" style="fill:var(--l1)"/><path d="M104 200H392V250H104Z" fill="#1a0400" opacity=".14"/><path d="M150 416 250 200H300L200 416Z" fill="#fff" opacity=".25"/><path d="M104 366H392V378H104Z" style="fill:var(--ink)"/>
${S.drinks.map((d,i)=>`<g data-d="${d.id}"><path d="M${134+i*62} 312H${176+i*62}L${170+i*62} 366H${140+i*62}Z" style="fill:var(--bg)"/><circle cx="${155+i*62}" cy="308" r="15" style="fill:var(--top)"/></g>`).join('')}
<path d="M88 416H408V434H88Z" style="fill:var(--top)"/><path d="M430 200H556V500H430Z" style="fill:var(--ink)"/><path d="M448 220H538V400H448Z" style="fill:var(--l1)"/><path d="M448 400 500 220H530L478 400Z" fill="#fff" opacity=".25"/><path d="M446 424H454V462H446Z" style="fill:var(--top)"/>
${stripes}<path d="M50 150H630V166H50Z" fill="#1a0400" opacity=".14"/><path d="M0 494H680V500H0Z" style="fill:var(--ink)"/></svg>`;

const paint=(id,first)=>{const d=S.drinks.find(x=>x.id===id)||S.drinks[0];document.body.dataset.d=d.id;$('n1').textContent=d.name;$('n2').textContent=d.kind;$('desc').textContent=d.text+' '+won(d.price);
document.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===d.id));
if(!first){const h=document.querySelector('h1');h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop')}};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>paint(b.dataset.go));
paint(S.start,true);window.paintShop=paint;

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

const form=$('form'),KEY='color-ask',kinds=['단체 주문','선물세트','공간 대관','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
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
