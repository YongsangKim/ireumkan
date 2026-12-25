{
const S=window.SHOP,$=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
$('title').innerHTML=S.titleImage?`<img src="${esc(S.titleImage)}" alt="${esc(S.title.join(' '))}">`:S.title.map(t=>`<span>${esc(t)}</span>`).join(' ');
$('classes').innerHTML=S.classes.map(c=>`<a href="#ask" data-kind="${esc(c.kind)}" data-text="${esc(c.name)} 신청합니다."><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p><span>${esc(c.time)}</span><strong>${esc(c.price)}</strong></a>`).join('');
$('wall').innerHTML=S.works.map(w=>`<figure><div class="hang"><div class="leaf">${w.image?`<img src="${esc(w.image)}" alt="${esc(w.text)}">`:`<canvas data-art="${esc(w.art)}" aria-hidden="true"></canvas><p aria-hidden="true">${esc(w.text)}</p><div class="seal"></div>`}</div></div><figcaption><b>${esc(w.text)}</b>${esc(w.size)}</figcaption></figure>`).join('');
document.querySelectorAll('.seal').forEach(e=>{e.textContent=S.seal.join('\n');e.setAttribute('aria-hidden','true')});
$('costs').innerHTML=S.orders.map(([a,b])=>`<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('');

window.Ink.hero($('top'),$('land'),$('ink'));
const arts=[['plum','매화'],['bamboo','대나무'],['orchid','난초'],['mountain','산'],['moon','달']];
$('arts').innerHTML=arts.map(([k,n],i)=>`<label class="chip"><input type="radio" name="art" id="a-${k}" value="${k}"${i?'':' checked'}>${n}</label>`).join('');
const sheet=$('sheet').querySelector('canvas'),art=()=>document.querySelector('[name=art]:checked').value;
const paint=()=>{document.querySelectorAll('[data-art]').forEach(c=>window.Ink.paint(c,c.dataset.art));window.Ink.paint(sheet,art())};
let was=[];
const write=()=>{const s=[...$('word').value.trim()],n=s.length;$('out').style.setProperty('--z',n<4?25:n<6?18:n<9?16:14);
$('out').innerHTML=s.map((c,i)=>c===' '?' ':`<span${was[i]===c?' style="animation:none"':''}>${esc(c)}</span>`).join('');was=s};
$('word').addEventListener('input',write);$('arts').addEventListener('change',()=>window.Ink.paint(sheet,art()));write();
const ro=new ResizeObserver(paint);ro.observe($('wall'));ro.observe($('sheet'));

const wall=$('wall'),step=d=>wall.scrollBy({left:d*(wall.children[1].offsetLeft-wall.children[0].offsetLeft),behavior:calm.matches?'auto':'smooth'});
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
wall.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();step(d)}});

const nav=$('nav'),more=$('more'),head=$('head');
const bar=()=>head.classList.toggle('on',scrollY>10||nav.classList.contains('on'));
const menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴';bar()};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);addEventListener('scroll',bar,{passive:true});bar();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 열려 있습니다, ${h[1]}까지`:'오늘은 문을 닫았습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

const form=$('form'),KEY='ink-ask',kinds=['하루 수업','정규반','글씨 의뢰','그 밖의 문의'],result=$('result'),text=$('f-text');let auto='';
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify({v:read(),auto}))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old){auto=old.auto||'';for(const [k,v] of Object.entries(old.v))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}}catch{}
const fill=(kind,t)=>{setKind(kind);if(t&&(!text.value.trim()||text.value===auto))text.value=auto=t;result.textContent='';save()};
form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>fill(a.dataset.kind,a.dataset.text)));
$('orderGo').addEventListener('click',()=>{const w=$('word').value.trim();fill('글씨 의뢰',w?`글귀: ${w}\n그림: ${arts.find(a=>a[0]===art())[1]}`:'')});
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 신청을 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();auto='';try{sessionStorage.removeItem(KEY)}catch{}result.textContent='신청을 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`신청을 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
