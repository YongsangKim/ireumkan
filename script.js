{
const S=window.SITE,T=[...S.first.map(i=>S.templates.find(t=>t.id===i)).filter(Boolean),...S.templates.filter(t=>!S.first.includes(t.id))],$=i=>document.getElementById(i),all=q=>[...document.querySelectorAll(q)],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const base=/\/template-site\/[^/]*$/.test(decodeURIComponent(location.pathname))?'../':'';
const KEY='uvibe-templates',by=id=>T.find(t=>t.id===id);
let st={name:'',tpl:T[0].id,phrase:{},colors:{},v:null};
try{st={...st,...JSON.parse(sessionStorage.getItem(KEY)||'{}')}}catch{}
if(!by(st.tpl))st.tpl=T[0].id;
if(!st.free){st.free=1;if(st.v)delete st.v['방법']}
const colorOf=t=>t.colors?(t.colors.find(c=>c[0]===st.colors[t.id])||t.colors[0]):null;
const backOf=t=>t.colors?.some(c=>c[2].toLowerCase()===t.back.toLowerCase())?colorOf(t)[2]:t.back;
const form=$('form'),read=()=>Object.fromEntries(new FormData(form));
const note=(n,v)=>{try{window.visit(n,v)}catch{}};let named=false,asked=false;
const save=()=>{st.v=read();try{sessionStorage.setItem(KEY,JSON.stringify(st))}catch{}};

const views=[];
const screen=(box,still)=>{let frame=null,shown=null,tpl=null,mode='pc',timer=0;
const send=()=>{if(frame&&tpl)frame.contentWindow?.postMessage({kind:'uvibe-preview',still,name:st.name.trim(),phrase:(st.phrase[tpl.id]||'').trim(),color:colorOf(tpl)?.[0]||''},'*')};
const fit=()=>{if(!frame)return;const W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;const phone=mode==='phone'||W<520,pad=still||(phone&&W>=520)?Math.min(W,H)*(W<520?.05:.07):0,w=phone?390:still?1080:1280,min=phone?700:720,k=Math.min((W-pad*2)/w,(H-pad*2)/min),z=still&&!phone?(W-pad)/w:k,h=(H-(phone&&!still?pad*2:pad))/z;
box.querySelectorAll('iframe').forEach(f=>Object.assign(f.style,{width:w+'px',height:h+'px',transform:`scale(${z})`,top:pad+'px',left:(still&&!phone?pad:(W-w*z)/2)+'px'}))};
const paint=()=>{if(shown&&shown===frame)box.style.setProperty('--back',backOf(tpl))};
const reveal=()=>{if(!frame||shown===frame)return;clearTimeout(timer);const now=shown=frame;now.classList.add('on');paint();setTimeout(()=>{if(shown===now)box.querySelectorAll('iframe').forEach(f=>{if(f!==now&&f!==frame)f.remove()})},220)};
const show=(id,m=mode)=>{mode=m;if(tpl?.id===id&&frame)return fit();tpl=by(id);clearTimeout(timer);box.querySelectorAll('iframe').forEach(f=>{if(f!==shown)f.remove()});frame=document.createElement('iframe');frame.title=tpl.name+' 템플릿 미리보기';frame.onload=()=>{send();clearTimeout(timer);timer=setTimeout(reveal,2500)};if(!shown)box.style.setProperty('--back',backOf(tpl));frame.src=base+tpl.path+'index.html';box.append(frame);fit()};
const clear=()=>{clearTimeout(timer);box.querySelectorAll('iframe').forEach(f=>f.remove());frame=shown=tpl=null};
addEventListener('message',e=>{if(!frame||e.source!==frame.contentWindow)return;if(e.data?.kind==='uvibe-hello')send();if(e.data?.kind==='uvibe-ready')reveal()});
const ro=new ResizeObserver(fit);ro.observe(box);const v={show,clear,send:()=>{send();paint()}};views.push(v);return v};
const hero=screen($('hero'),true),live=screen($('live'),false);

const radio=(name,list,on)=>list.map(([v,t,c,a=c,b=a],i)=>`<label class="chip"><input type="radio" name="${name}" id="${name==='템플릿'?'t':name==='방법'?'w':'c'}-${i}" value="${esc(v)}"${v===on?' checked':''}>${c?`<i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>`:''}${esc(t)}</label>`).join('');
const LATER='아직 고르는 중',options=key=>S.kinds.map(k=>`<optgroup label="${esc(k)}">${T.filter(t=>t.kind===k).map(t=>`<option value="${esc(t[key])}">${esc(t.name)}</option>`).join('')}</optgroup>`).join('');
$('mini').innerHTML=options('id');$('from').textContent=S.ways[0].price+'부터';
$('f-tpl').innerHTML=`<option>${LATER}</option>`+options('name');$('f-tpl').value=by(st.tpl).name;
$('f-way').innerHTML=radio('방법',[...S.ways.map(w=>[w.id,w.id]),['상담 후 결정','상담 후 결정']]);
$('wayList').innerHTML=S.ways.map(w=>`<div class="way"><h3>${esc(w.id)}</h3><strong>${esc(w.price)}</strong><p>${esc(w.text)}</p><ul>${w.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><a class="btn" href="#ask" data-way="${esc(w.id)}">${esc(w.id)} 문의</a></div>`).join('');
$('formPrice').textContent=S.form.price;$('adminPrice').textContent=S.admin.price;$('f-adminText').textContent=S.admin.id+' '+S.admin.price;
const can=new Map();T.forEach(t=>{const k=t.admin.join(', ');can.set(k,[...(can.get(k)||[]),t.name])});$('canList').innerHTML=[...can].map(([k,n])=>`<div><dt>${esc(n.join(', '))}</dt><dd>${esc(k)}</dd></div>`).join('');
$('faqList').innerHTML=S.faq.filter(([,a])=>a||S.draft).map(([q,a])=>`<div><dt>${esc(q)}</dt><dd${a?'':' class="todo"'}>${esc(a||'시안 표시: 답을 받은 뒤 채울 자리입니다.')}</dd></div>`).join('');
$('d-price').innerHTML=[...S.ways,...[S.form,S.admin].map(x=>({id:x.id+' 추가',price:x.price}))].map(w=>`<li><span>${esc(w.id)}</span><b>${esc(w.price)}</b></li>`).join('');
const refund=S.refund.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');$('f-refund').innerHTML=refund;
$('termList').innerHTML=S.terms.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')+`<div><dt>환불</dt><dd><dl class="refund">${refund}</dl></dd></div>`;
$('biz').innerHTML=S.biz.filter(([,b])=>b).map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
{const d=[...$('biz').children].find(d=>d.firstElementChild.textContent==='이메일');if(d){const c=document.createElement('dd');c.append($('policyOpen'));d.className='mail';d.append(c)}}
const fits=['전체',...S.kinds];
$('fits').innerHTML=fits.map((f,i)=>`<button data-fit="${esc(f)}" aria-pressed="${!i}">${esc(f)}</button>`).join('');
$('cards').innerHTML=T.map(t=>`<a class="card" href="#${t.id}" data-card="${t.id}"><span class="shot" style="--back:${t.back}"><img class="pc" src="img/${t.id}-pc.jpg" alt="" width="1280" height="800"><img class="ph" src="img/${t.id}-phone.jpg" alt="" width="390" height="780"></span><h3>${esc(t.name)}</h3><p>${esc(t.line)}</p><small>${esc(t.fit.join(', '))}</small></a>`).join('');
const more=on=>{$('cards').classList.toggle('short',!on);$('more').setAttribute('aria-expanded',on);$('more').textContent=on?'템플릿 접기':`템플릿 ${T.length}종 모두 보기`};more(false);
$('more').onclick=()=>{const on=$('cards').classList.contains('short');more(on);if(!on)$('list').scrollIntoView({behavior:'instant'})};
$('fits').onclick=e=>{const b=e.target.closest('button');if(!b)return;all('#fits button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.card').forEach(c=>c.hidden=b.dataset.fit!=='전체'&&by(c.dataset.card).kind!==b.dataset.fit);const all1=b.dataset.fit==='전체';more(!all1);$('more').hidden=!all1};

const setRadio=(name,v)=>{if(name==='템플릿'){if([...$('f-tpl').options].some(o=>o.value===v))$('f-tpl').value=v;return}const l=all(`#form [name="${name}"]`);if(l.some(r=>r.value===v))l.forEach(r=>r.checked=r.value===v)};
const chosen=()=>T.find(t=>t.name===read()['템플릿']);
const summary=()=>{const t=chosen(),a=[];if(st.name.trim())a.push('가게 이름: '+st.name.trim());if(t?.colors)a.push('색: '+colorOf(t)[1]);if(t?.phrase&&(st.phrase[t.id]||'').trim())a.push('글귀: '+st.phrase[t.id].trim());return a};
const won=s=>+s.replace(/\D/g,''),money=n=>n.toLocaleString('ko-KR')+'원';
const label=t=>t?`<span class="kind">${esc(t.kind)}</span><b>${esc(t.name)}</b>`:`<b>${LATER}</b>`;
const face=()=>{for(const [i,t] of [['mini',by($('mini').value)],['f-tpl',chosen()]]){const b=$(i+'-b'),h=label(t);if(b.innerHTML!==h)b.innerHTML=h}$('mini-b').setAttribute('aria-label','템플릿 고르기, 지금 '+by($('mini').value).kind+' '+by($('mini').value).name)};
const card=()=>{const t=chosen(),i=$('f-shot');i.hidden=!t;if(t&&i.getAttribute('src')!=='img/'+t.id+'-pc.jpg')i.src='img/'+t.id+'-pc.jpg';$('f-line').textContent=t?t.line:'문의하신 뒤에 정하셔도 됩니다.'};
const total=()=>{const f=read(),w=S.ways.find(w=>w.id===f['방법']),rows=[],free=f['방법']===S.form.free,box=$('f-form'),label=S.form.id+' '+(free?'포함':S.form.price);box.disabled=free;if($('f-formText').textContent!==label)$('f-formText').textContent=label;if(f['방법'])rows.push([f['방법'],w?w.price:'상담 뒤 안내']);if(free)rows.push([S.form.id,'포함']);else if(box.checked)rows.push([S.form.id,S.form.price]);if(f['관리자'])rows.push([S.admin.id,S.admin.price]);
const sum=w?money(won(w.price)+(!free&&box.checked?won(S.form.price):0)+(f['관리자']?won(S.admin.price):0))+(w.price.endsWith('부터')?'부터':''):f['방법']?'상담 뒤 안내':'받는 방법을 골라 주세요';
const h=rows.map(([a,b])=>`<div><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')+`<div class="sum"><b>예상 합계</b><strong${w?'':' class="none"'}>${esc(sum)}</strong></div><p>부가세 포함입니다. 전용 주소를 쓰시면 등록비는 해마다 실비로 따로 받습니다.</p>`;if($('total').innerHTML!==h)$('total').innerHTML=h};
const recap=()=>{face();card();total();const a=summary();$('picked').innerHTML='<b>함께 보낼 미리보기 설정</b>'+(a.length?a.map(x=>`<div>${esc(x)}</div>`).join(''):'<div>아직 넣어 본 내용이 없습니다.</div>')};
const sync=()=>{all('.shop').forEach(i=>{if(i.value!==st.name)i.value=st.name});views.forEach(v=>v.send());recap();save()};
all('.shop').forEach(i=>i.addEventListener('input',()=>{st.name=i.value;$('result').textContent='';sync();if(!named&&i.value){named=true;note('name_try',{template:by(st.tpl).name})}}));
const pick=(id,radio=true)=>{st.tpl=id;$('mini').value=id;$('open').href='#'+id;if(radio)setRadio('템플릿',by(id).name)};
const choose=id=>{pick(id);hero.show(id);sync()};
$('mini').onchange=e=>choose(e.target.value);

const pk=$('pk'),pkList=$('pk-list'),sheet=matchMedia('(max-width:900px)');let pkSel=null,pkBack=false,pkWait=false;
const pkPush=()=>{try{history.pushState({pk:1},'');pkBack=true}catch{}};
const pkNow=()=>pkSel.id==='mini'?by(pkSel.value):chosen();
const pkRow=(t,all1,now)=>`<button type="button" class="row" data-id="${t?t.id:''}" aria-pressed="${t===now}">${t?`<img src="img/${t.id}-pc.jpg" alt="" width="1280" height="800" loading="lazy">`:''}<span><span class="nm">${all1&&t?label(t):`<b>${esc(t?t.name:LATER)}</b>`}</span><small>${esc(t?t.fit.join(', '):'문의하신 뒤에 정하셔도 됩니다.')}</small></span>${t===now?`<em>${pkSel.id==='mini'?'지금 보는 중':'고른 템플릿'}</em>`:''}</button>`;
const pkShow=k=>{const now=pkNow(),all1=k==='전체';all('#pk-kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===k));
pkList.innerHTML=(pkSel.id==='f-tpl'?pkRow(undefined,all1,now):'')+S.kinds.filter(x=>all1||x===k).flatMap(x=>T.filter(t=>t.kind===x)).map(t=>pkRow(t,all1,now)).join('');pkList.scrollTop=0};
const pkPlace=()=>{if(!pkSel)return;if(sheet.matches){pk.style.cssText='';return}const r=$(pkSel.id+'-b').getBoundingClientRect(),w=Math.min(480,innerWidth-32),down=innerHeight-r.bottom-24,up1=r.top-24,below=down>=420||down>=up1,h=Math.min(560,Math.max(300,below?down:up1));
pk.style.cssText=`width:${w}px;height:${h}px;left:${Math.max(16,Math.min(r.left,innerWidth-w-16))+scrollX}px;top:${(below?r.bottom+8:r.top-8-h)+scrollY}px`};
const pkOpen=i=>{pkSel=$(i);const now=pkNow();$('pk-now').textContent='지금 고른 것: '+(now?now.kind+', '+now.name:LATER);pkPlace();pkShow(now?now.kind:'전체');pk.showModal();$(i+'-b').setAttribute('aria-expanded',true);
if(sheet.matches){document.body.style.overflow='hidden';if(!pkWait)pkPush()}
const on=pkList.querySelector('[aria-pressed=true]');on.focus({preventScroll:true});pkList.scrollTop=on.offsetTop-pkList.offsetTop-(pkList.clientHeight-on.offsetHeight)/2};
$('pk-kinds').innerHTML=['전체',...S.kinds].map(k=>`<button type="button" data-kind="${esc(k)}">${esc(k)}</button>`).join('');
$('pk-kinds').onclick=e=>{const b=e.target.closest('button');if(b)pkShow(b.dataset.kind)};
pkList.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=by(b.dataset.id),v=!t?LATER:pkSel.id==='mini'?t.id:t.name;if(pkSel.value!==v){pkSel.value=v;for(const n of ['input','change'])pkSel.dispatchEvent(new Event(n,{bubbles:true}))}pk.close()};
pk.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d&&!['Home','End'].includes(e.key))return;const l=[...pkList.children],i=l.indexOf(document.activeElement);e.preventDefault();(e.key==='Home'?l[0]:e.key==='End'?l.at(-1):l[i<0?0:Math.max(0,Math.min(l.length-1,i+d))]).focus()});
pk.addEventListener('click',e=>{if(e.target===pk)pk.close()});$('pk-x').onclick=()=>pk.close();
pk.addEventListener('close',()=>{all('.pick').forEach(b=>b.setAttribute('aria-expanded',false));document.body.style.overflow='';if(pkBack){pkBack=false;pkWait=true;history.back()}});
addEventListener('popstate',()=>{if(pkWait){pkWait=false;if(pk.open&&sheet.matches)pkPush();return}if(pk.open){pkBack=false;pk.close()}});addEventListener('resize',()=>{if(pk.open)pkPlace()});
for(const i of ['mini','f-tpl'])$(i+'-b').onclick=()=>pkOpen(i);

const policy=$('policy');$('policyOpen').onclick=()=>{policy.showModal();policy.querySelector('.policyBody').scrollTop=0};$('policyX').onclick=()=>policy.close();
policy.addEventListener('click',e=>{if(e.target===policy||e.target.closest('a[href="#ask"]'))policy.close()});

const view=$('view'),big=on=>{view.classList.toggle('on',on);$('full').textContent=on?'닫기':'크게 보기';$('full').setAttribute('aria-pressed',on);document.body.style.overflow=on?'hidden':''};
$('full').onclick=()=>big(!view.classList.contains('on'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view.classList.contains('on')){big(false);$('full').focus()}});
all('[data-mode]').forEach(b=>b.onclick=()=>{all('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));live.show(st.tpl,b.dataset.mode)});
$('d-phrase').oninput=e=>{st.phrase[st.tpl]=e.target.value;sync()};
$('d-colors').onchange=e=>{st.colors[st.tpl]=e.target.value;sync()};
const detail=t=>{$('d-name').textContent=t.name;$('d-line').textContent=t.line;$('d-text').textContent=t.text;$('d-fit').textContent='어울리는 업종: '+t.fit.join(', ');$('d-parts').innerHTML=t.parts.map(p=>`<li>${esc(p)}${p.endsWith('폼')?'<small>기본 설치에서는 추가 선택</small>':''}</li>`).join('');
$('d-shop').placeholder=t.sample;$('d-phraseBox').hidden=!t.phrase;if(t.phrase){$('d-phraseBox').firstElementChild.textContent=t.phrase[0];$('d-phrase').placeholder=t.phrase[1];$('d-phrase').value=st.phrase[t.id]||''}
$('d-colorBox').hidden=!t.colors;if(t.colors)$('d-colors').innerHTML=radio('색',t.colors,colorOf(t)[0]);live.show(t.id)};

const jump=e=>e.scrollIntoView({behavior:'instant'});
const route=()=>{const h=location.hash.slice(1),t=by(h);big(false);$('home').hidden=!!t;$('detail').hidden=!t;
if(t){hero.clear();pick(t.id);detail(t);document.title=t.name+' | 이름칸';scrollTo({top:0,behavior:'instant'});$('d-name').focus({preventScroll:true});note('template_view',{template:t.name,kind:t.kind})}
else{const back=document.title!=='이름칸 | 홈페이지 템플릿';live.clear();document.title='이름칸 | 홈페이지 템플릿';pick(st.tpl,false);hero.show(st.tpl);const e=h&&$(h);if(e&&back)jump(e)}
sync()};
if(st.v)for(const [k,v] of Object.entries(st.v))['템플릿','방법'].includes(k)?setRadio(k,v):k==='관리자'?$('f-admin').checked=true:k==='문의폼'?$('f-form').checked=true:form.elements[k]&&(form.elements[k].value=v);
const kept=st.v?.['템플릿'];
document.addEventListener('click',e=>{const a=e.target.closest('[data-way]');if(a){setRadio('방법',a.dataset.way);save()}if(e.target.closest('[data-admin]')){$('f-admin').checked=true;save()}const x=e.target.closest('[data-form]');if(x){setRadio('방법',S.ways[0].id);$('f-form').checked=true;save()}if(a||x||e.target.closest('[data-admin]')){recap();save()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#ask"]');if(a&&!a.closest('#policy'))note('ask_click',{from:a.closest('nav')?'menu':a.closest('#detail')?'detail':'price'})});
form.addEventListener('input',e=>{if(!asked&&['f-name','f-contact','f-text'].includes(e.target.id)&&e.target.value){asked=true;note('ask_start',{template:chosen()?.name||LATER})}});
addEventListener('message',e=>{const d=e.data;const t=by(st.tpl);if(!d||d.kind!=='uvibe-color'||!t.colors||d.color===colorOf(t)[0]||![...document.querySelectorAll('.stage iframe')].some(f=>f.contentWindow===e.source))return;if(!t.colors.some(c=>c[0]===d.color))return;st.colors[t.id]=d.color;all('#d-colors input').forEach(i=>i.checked=i.value===d.color);sync()});
addEventListener('hashchange',route);route();if(kept&&!by(location.hash.slice(1))){setRadio('템플릿',kept);sync()}

const up=$('up'),upCheck=()=>{const f=form.getBoundingClientRect(),y=innerHeight-64;up.hidden=scrollY<innerHeight*.8||(!$('home').hidden&&f.top<y&&f.bottom>y)};
addEventListener('scroll',upCheck,{passive:true});addEventListener('resize',upCheck);upCheck();
up.onclick=()=>{scrollTo({top:0});document.querySelector('.logo').focus({preventScroll:true})};

let askId='';
form.addEventListener('input',()=>{askId='';$('result').textContent='';recap();save()});
form.addEventListener('submit',async e=>{e.preventDefault();const {_honey,관리자,문의폼,...f}=read(),r=$('result');f['방법']||='고르지 않음';const way=f['방법'];if(문의폼&&f['방법']!==S.form.free)f['방법']+=' + '+S.form.id;if(관리자)f['방법']+=' + '+S.admin.id;if(_honey)return;
if(!f['이름'].trim()||!f['연락처'].trim()){r.textContent='이름과 연락처를 적어 주세요.';return}
const v={...f,미리보기:summary().join(' / ')||'없음',_id:askId=askId||Date.now()+'-'+Math.random().toString(36).slice(2)};
if(!S.formUrl){r.textContent='아직 문의 접수를 연결하지 않아 실제로 보내지 않았습니다.';return}
$('send').disabled=true;r.textContent='보내는 중입니다. 잠시만 기다려 주세요.';
try{const q=await fetch(S.formUrl,{method:'POST',body:JSON.stringify(v)}),j=await q.json().catch(()=>({}));if(!q.ok||String(j.success)!=='true')throw 0;askId='';['f-name','f-contact','f-text'].forEach(i=>$(i).value='');$('f-agree').checked=false;save();r.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.';note('generate_lead',{template:f['템플릿']||LATER,way})}
catch{r.textContent='문의를 보내지 못했습니다. 잠시 뒤 다시 보내 주세요.'}
$('send').disabled=false});
}
