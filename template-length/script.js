{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),OTHER='그 밖의 상담',KEY='length-ask',form=$('form'),result=$('result');
const SET={};
const setup=()=>{SET.women={label:'여자',title:S.title,key:'머리 길이',ask:'지금 머리 길이',names:S.lengths,services:S.services};SET.men={label:'남자',title:S.men.title,key:'스타일',ask:'원하는 스타일',names:S.men.styles.map(s=>s.name),services:S.men.services}};setup();
const WHO=S.who==='both'?['women','men']:[S.who==='men'?'men':'women'],tiers={women:Math.min(2,S.lengths.length-1),men:Math.min(1,S.men.styles.length-1)};
let who=WHO[0],G=SET[who],tier=tiers[who],job=Math.min(who==='men'?0:S.startJob??1,G.services.length-1);
const at=(list,i)=>list.length>1?list[Math.min(i,list.length-1)]:list[0],cost=(s,i)=>won(at(s.prices,i));
const pic=x=>x.image||(S.photos||{})[x.slot]||'',photo=(x,art,alt)=>pic(x)?`<img src="${esc(pic(x))}" alt="${esc(alt)}" loading="lazy">`:art;
const setWho=k=>{if(k===who||!WHO.includes(k))return;const name=(G.services[job]||{}).name,other=job>=G.services.length;tiers[who]=tier;who=k;G=SET[k];tier=tiers[k];job=other?G.services.length:Math.max(0,G.services.findIndex(s=>s.name===name));drawSet()};

const draw=()=>{document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
document.querySelectorAll('.who').forEach(e=>{e.hidden=WHO.length<2;e.innerHTML=WHO.map(k=>`<button type="button" data-who="${k}">${SET[k].label}</button>`).join('')});
$('whoBox').hidden=WHO.length<2;$('whos').innerHTML=WHO.map(k=>`<label class="chip"><input type="radio" id="w-${k}" name="손님" value="${SET[k].label}">${SET[k].label}</label>`).join('');
if($('styles'))$('styles').innerHTML=S.men.styles.map((s,i)=>`<button type="button" data-tier="${i}">${esc(s.name)}</button>`).join('');
$('extras').innerHTML=S.extras.map(([n,p])=>`<li><span>${esc(n)}</span><b>${won(p)}</b></li>`).join('');$('priceNote').textContent=S.priceNote;
$('cards').innerHTML=S.looks.map((x,i)=>{if(x.mirror)return '';const g=SET[x.who||'women'],s=g.services.find(a=>a.name===x.service),l=g.names.indexOf(x.length);if(!WHO.includes(x.who||'women'))return '';return `<article><div class="shot">${photo(x,window.Art.look(x.art,x.who==='men'),x.name)}</div><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p><p><b>${WHO.length>1?g.label+' ':''}${esc(x.service)}${s?' '+cost(s,Math.max(0,l)):''}</b></p><a href="#ask" data-look="${i}" aria-label="${esc(x.name)} 문의하기">이 머리로 문의</a></article>`}).join('');
$('team').innerHTML=S.people.map(x=>`<article><div class="shot">${photo(x,window.Art.tool(x.art),x.name)}</div><h3>${esc(x.name)} <small>${esc(x.role)}</small></h3><p>${esc(x.text)}</p><p><b>${esc(x.days)}</b></p></article>`).join('');
$('front').innerHTML=window.Art.front(esc(S.name));const t=$('front').querySelector('text');if(t)t.setAttribute('font-size',68*Math.min(1,5.5/[...S.name].length));
drawSet()};

const drawSet=()=>{const men=who==='men',N=G.names;$('title').textContent=G.title;if($('man')){$('pic').hidden=$('lenBox').hidden=men;$('man').hidden=$('styleBox').hidden=$('jobCap').hidden=!men}
if($('jobs'))$('jobs').innerHTML=G.services.map((s,i)=>`<button type="button" data-job="${i}">${esc(s.name)}</button>`).join('');
$('steps').setAttribute('aria-label',G.key+' 고르기');$('steps').innerHTML=N.map((s,i)=>`<button type="button" data-tier="${i}">${esc(s)}</button>`).join('');
$('board').innerHTML=`<thead><tr><th scope="col">시술</th>${N.map((s,i)=>`<th scope="col" data-c="${i}">${esc(s)}</th>`).join('')}</tr></thead><tbody>${G.services.map(s=>`<tr><th scope="row">${esc(s.name)}<small>${esc(s.text)}</small></th>${s.prices.length>1?N.map((_,i)=>`<td data-c="${i}">${cost(s,i)}<small>${esc(at(s.times,i))}</small></td>`).join(''):`<td class="all" colspan="${N.length}">${cost(s,0)}<small>${esc(s.times[0])}, ${same()}</small></td>`}</tr>`).join('')}</tbody>`;
$('kinds').innerHTML=[...G.services.map(s=>s.name),OTHER].map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="시술" value="${esc(k)}">${esc(k)}</label>`).join('');
$('lenCap').textContent=G.ask;$('f-len').name=G.key;$('f-len').innerHTML=N.map(s=>`<option>${esc(s)}</option>`).join('');
if(!men&&window.Hero)window.Hero.start(N,tier,i=>{if(i!==tier){tier=i;sync();save()}});shown='';sync()};
const same=()=>who==='men'?'스타일과 상관없이 같습니다':'길이와 상관없이 같습니다';

let shown='';
const sync=()=>{const s=G.services[job],l=G.names[tier],men=who==='men';
document.querySelectorAll('[data-who]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.who===who));
document.querySelectorAll('[data-job]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.job===job));
document.querySelectorAll('[data-tier]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tier===tier));
document.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',+b.dataset.c===tier));
form.querySelectorAll('[name=손님]').forEach((r,i)=>r.checked=WHO[i]===who);form.querySelectorAll('[name=시술]').forEach((r,i)=>r.checked=i===job);$('f-len').selectedIndex=tier;if($('lenName'))$('lenName').textContent=l;
if(s&&$('won')){$('won').textContent=cost(s,tier);$('time').textContent=s.prices.length>1?`${s.name}, ${l}${men?'':' 길이'}, 약 ${at(s.times,tier)}`:`${s.name}, 약 ${s.times[0]}, ${same()}`}
$('guess').textContent=s?`예상 금액 ${cost(s,tier)}`:'';
if(window.Top)window.Top.sync({who,cost,pic,esc,SET,WHO});if(!window.Hero)return;if(!men)window.Hero.show(tier);else if(shown!==l){shown=l;const x=S.men.styles[tier];$('styleText').textContent=x.text;$('man').innerHTML=window.Man.draw(x.art,esc(l))}};
const read=()=>Object.fromEntries(new FormData(form));
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const restore=()=>{try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(!old)return;const k=WHO.find(k=>SET[k].label===old.손님);if(k){who=k;G=SET[k];tier=tiers[k];job=0}
const j=G.services.findIndex(s=>s.name===old.시술),l=G.names.indexOf(old[G.key]);
job=j<0?(old.시술===OTHER?G.services.length:job):j;if(l>=0)tier=l;for(const e of form.elements)if(e.name&&e.type!=='radio'&&e!==$('f-len')&&old[e.name])e.value=old[e.name]}catch{}};
const redraw=()=>{const name=(G.services[job]||{}).name,other=job>=G.services.length;setup();G=SET[who];for(const k of WHO)tiers[k]=Math.min(tiers[k],SET[k].names.length-1);tier=Math.min(tier,G.names.length-1);const j=G.services.findIndex(s=>s.name===name);job=other?G.services.length:j<0?Math.min(job,G.services.length-1):j;window.Top?.fresh?.();draw()};
restore();draw();

document.addEventListener('click',e=>{const b=e.target.closest('[data-who],[data-job],[data-tier],[data-look]');if(!b)return;const d=b.dataset;
if(d.who)setWho(d.who);if(d.job)job=+d.job;if(d.tier)tier=+d.tier;
if(d.look)pickLook(d.look,true);
result.textContent='';sync();save()});
const pickLook=(i,write)=>{const x=S.looks[i];setWho(x.who||'women');const j=G.services.findIndex(s=>s.name===x.service),l=G.names.indexOf(x.length);if(j>=0)job=j;if(l>=0)tier=l;if(!write)return;const t=$('f-text'),was=S.looks.some(a=>t.value.trim()===`원하는 머리: ${a.name}`);if(!t.value.trim()||was)t.value=`원하는 머리: ${x.name}`};
window.Shop={redraw,look:i=>{pickLook(i,false);sync();save()},job:name=>{const j=G.services.findIndex(s=>s.name===name);if(j>=0)job=j;sync();save()}};
const day=$('f-date'),names='일월화수목금토';
const checkDay=()=>{const v=day.value,d=v?names[new Date(v+'T00:00:00Z').getUTCDay()]:'';day.setCustomValidity(d&&!S.hours[d]?`${d}요일은 쉽니다. 다른 날을 골라 주세요.`:'')};
form.addEventListener('input',e=>{result.textContent='';if(e.target.name==='손님')setWho(WHO.find(k=>SET[k].label===e.target.value));if(e.target.name==='시술')job=[...form.querySelectorAll('[name=시술]')].indexOf(e.target);if(e.target===$('f-len'))tier=e.target.selectedIndex;if(e.target===day)checkDay();else if(e.target.name==='시술'||e.target===$('f-len'))sync();save()});

const paintShop=id=>{const list=S.paints||['yellow','sky','pink'];document.body.dataset.d=list.includes(id)?id:list[0];window.Top?.paint?.(document.body.dataset.d)};paintShop(S.start);window.paintShop=paintShop;
const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);day.min=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'});
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);checkDay();

form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send'),s=G.services[job];v['예상 금액']=s?cost(s,tier):'';
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}sync();result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
