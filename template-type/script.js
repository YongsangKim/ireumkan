{
const S=window.SHOW,$=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),won=n=>n?n.toLocaleString('ko-KR')+'원':'무료';
const day=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))},week='일월화수목금토',wd=s=>week[day(s).getUTCDay()];
const dot=s=>{const d=day(s);return `${d.getUTCMonth()+1}. ${d.getUTCDate()}. ${wd(s)}`},today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
document.title=S.title.join(' ');
document.querySelectorAll('[data-show]').forEach(e=>e.textContent=S[e.dataset.show]);
document.querySelectorAll('.period').forEach(e=>e.textContent=`${S.start.slice(0,4)}. ${dot(S.start)} – ${dot(S.end)}`);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
const rest=S.closed.map(d=>week[d]+'요일').join(', ');
$('hours').textContent=`${S.open} – ${S.close}${rest?`, ${rest} 휴관`:''}`;
const state=t=>{const left=(day(S.start)-day(t))/864e5;return left>0?`개막까지 ${left}일`:t>S.end?'전시가 끝났습니다':S.closed.includes(day(t).getUTCDay())?'오늘은 휴관일입니다':'지금 전시 중입니다'};
$('dday').textContent=state(today());
$('fees').innerHTML=S.fees.map(f=>`<tr><th scope="row">${esc(f.name)}</th><td>${won(f.price)}</td></tr>`).join('');

$('stage').setAttribute('aria-label',S.title.join(' '));
window.heroType=window.BigType($('stage'),{rows:S.title});

const copies={stack:6,slice:5};
$('works').innerHTML=S.works.map(w=>`<figure data-c="${esc(w.color)}"><div class="pic ${esc(w.move)}" aria-hidden="true">${[...Array(copies[w.move]||1)].map((_,k)=>`<i style="--k:${k};--d:${k%2?-1:1}">${esc(w.glyph)}</i>`).join('')}</div><figcaption><b>${esc(w.title)}</b><span>${esc(w.artist)}</span></figcaption></figure>`).join('');
document.querySelectorAll('figure').forEach(f=>{const p=f.querySelector('.pic'),go=e=>{const b=p.getBoundingClientRect();f.style.setProperty('--x',((e.clientX-b.left)/b.width*2-1).toFixed(3));f.style.setProperty('--y',((e.clientY-b.top)/b.height*2-1).toFixed(3))};p.addEventListener('pointermove',go);p.addEventListener('pointerdown',go)});

const inks=[['파랑','#1f3fe0',[255,255,255],[255,106,69]],['주황','#ff6a45',[10,16,54],[255,255,255]],['남색','#0a1036',[255,106,69],[255,255,255]],['흰색','#ffffff',[31,63,224],[255,106,69]]];
$('inks').innerHTML=inks.map((c,i)=>`<label class="chip"><input type="radio" name="ink" id="c-${i}" value="${i}"${i===1?' checked':''}>${c[0]}</label>`).join('');
const split=s=>{const w=s.trim().split(/\s+/).filter(Boolean);return w.flatMap(x=>{const a=[...x];if(a.length<=4)return [a];const n=Math.ceil(a.length/3);return Array.from({length:n},(_,i)=>a.slice(Math.round(i*a.length/n),Math.round((i+1)*a.length/n)))}).map(a=>a.join(''))};
window.splitWord=split;
const toy=window.BigType($('toy'),{rows:[]});
const dye=()=>{const c=inks[document.querySelector('[name=ink]:checked').value];$('toy').style.backgroundColor=c[1];toy.set({fg:c[2],hot:c[3]})};
const say=()=>{const r=split($('word').value);$('toy').setAttribute('aria-label',$('word').value);toy.set({rows:r.length?r:['글자']})};
$('word').addEventListener('input',say);$('inks').addEventListener('change',dye);dye();say();

$('list').innerHTML=S.events.map(e=>`<div><time datetime="${e.date}T${e.time}">${dot(e.date).slice(0,-2)}<span>${wd(e.date)}요일 ${e.time}</span></time><div><h3>${esc(e.name)}</h3><p>${esc(e.text)}</p></div><b>정원 ${e.seats}명</b></div>`).join('');

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const form=$('form'),KEY='type-book',result=$('result'),date=$('f-date'),MAX=10;let n=S.fees.map((_,i)=>i?0:2);
date.min=today()>S.start?today():S.start;date.max=S.end;
$('slots').innerHTML=S.slots.map((t,i)=>`<label class="chip"><input type="radio" name="시간" id="s-${i}" value="${t}"${i?'':' checked'}>${t}</label>`).join('');
$('people').innerHTML=S.fees.map((f,i)=>`<div class="who"><span>${esc(f.name)}</span><button type="button" data-i="${i}" data-d="-1" aria-label="${esc(f.name)} 한 명 줄이기">−</button><output id="n-${i}"></output><button type="button" data-i="${i}" data-d="1" aria-label="${esc(f.name)} 한 명 늘리기">+</button></div>`).join('');
const sum=()=>S.fees.reduce((a,f,i)=>a+f.price*n[i],0),heads=()=>n.reduce((a,b)=>a+b,0);
const count=()=>{n.forEach((v,i)=>$('n-'+i).textContent=v);document.querySelectorAll('.who button').forEach(b=>b.disabled=b.dataset.d<0?n[b.dataset.i]<1||heads()<2:heads()>=MAX);$('total').textContent=`${heads()}명 ${won(sum())}`};
const read=()=>Object.fromEntries(new FormData(form));
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify({v:read(),n}))}catch{}};
const check=()=>{const v=date.value;date.setCustomValidity(!v?'':v<date.min||v>date.max?'전시 기간 안에서 골라 주세요.':S.closed.includes(day(v).getUTCDay())?`${wd(v)}요일은 휴관일입니다. 다른 날을 골라 주세요.`:'')};
try{const o=JSON.parse(sessionStorage.getItem(KEY)||'null');if(o){if(o.n?.length===n.length)n=o.n;for(const [k,v] of Object.entries(o.v))k==='시간'?form.querySelectorAll('[name=시간]').forEach(r=>r.checked=r.value===v):form.elements[k]&&(form.elements[k].value=v)}}catch{}
$('people').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;n[b.dataset.i]+=+b.dataset.d;count();result.textContent='';save()});
form.addEventListener('input',()=>{check();result.textContent='';save()});check();count();
form.addEventListener('submit',async e=>{e.preventDefault();const v={...read(),인원:S.fees.map((f,i)=>`${f.name} ${n[i]}명`).join(', '),금액:won(sum())},send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 예약을 실제로 받지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='예약 신청을 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`예약 신청을 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
