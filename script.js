{
const S=window.SITE,T=S.templates,$=i=>document.getElementById(i),all=q=>[...document.querySelectorAll(q)],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const base=/\/template-site\/[^/]*$/.test(decodeURIComponent(location.pathname))?'../':'';
const KEY='uvibe-templates',by=id=>T.find(t=>t.id===id);
let st={name:'',tpl:T[0].id,phrase:{},colors:{},v:null};
try{st={...st,...JSON.parse(sessionStorage.getItem(KEY)||'{}')}}catch{}
if(!by(st.tpl))st.tpl=T[0].id;
const colorOf=t=>t.colors?(t.colors.find(c=>c[0]===st.colors[t.id])||t.colors[0]):null;
const form=$('form'),read=()=>Object.fromEntries(new FormData(form));
const save=()=>{st.v=read();try{sessionStorage.setItem(KEY,JSON.stringify(st))}catch{}};

const views=[];
const screen=(box,still)=>{let frame=null,tpl=null,mode='pc';
const send=()=>{if(frame&&tpl)frame.contentWindow?.postMessage({kind:'uvibe-preview',still,name:st.name.trim(),phrase:(st.phrase[tpl.id]||'').trim(),color:colorOf(tpl)?.[0]||''},'*')};
const fit=()=>{if(!frame)return;const W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;const phone=mode==='phone'||W<520,pad=still||(phone&&W>=520)?Math.min(W,H)*(W<520?.05:.07):0,w=phone?390:still?1080:1280,min=phone?700:720,k=Math.min((W-pad*2)/w,(H-pad*2)/min),z=still&&!phone?(W-pad)/w:k,h=(H-(phone&&!still?pad*2:pad))/z;
frame.style.width=w+'px';frame.style.height=h+'px';frame.style.transform=`scale(${z})`;frame.style.top=pad+'px';frame.style.left=(still&&!phone?pad:(W-w*z)/2)+'px'};
const show=(id,m=mode)=>{mode=m;if(tpl?.id===id&&frame)return fit();tpl=by(id);frame?.remove();frame=document.createElement('iframe');frame.title=tpl.name+' 템플릿 미리보기';frame.onload=send;box.style.setProperty('--back',tpl.back);box.append(frame);frame.src=base+tpl.path+'index.html';fit()};
const clear=()=>{frame?.remove();frame=tpl=null};
const ro=new ResizeObserver(fit);ro.observe(box);const v={show,clear,send};views.push(v);return v};
const hero=screen($('hero'),true),live=screen($('live'),false);

const radio=(name,list,on)=>list.map(([v,t,c],i)=>`<label class="chip"><input type="radio" name="${name}" id="${name==='템플릿'?'t':name==='방법'?'w':'c'}-${i}" value="${esc(v)}"${v===on?' checked':''}>${c?`<i style="background:${c}"></i>`:''}${esc(t)}</label>`).join('');
$('tabs').innerHTML=T.map(t=>`<button data-id="${t.id}">${esc(t.name)}</button>`).join('');
$('f-tpl').innerHTML=radio('템플릿',[...T.map(t=>[t.name,t.name]),['아직 고르는 중','아직 고르는 중']],by(st.tpl).name);
$('f-way').innerHTML=radio('방법',[...S.ways.map(w=>[w.id,w.id]),['상담 후 결정','상담 후 결정']],S.ways[1].id);
$('next').textContent='다음에 나올 템플릿: '+S.next.join(', ');
$('wayList').innerHTML=S.ways.map(w=>`<div class="way"><h3>${esc(w.id)}</h3><strong>${esc(w.price)}</strong><p>${esc(w.text)}</p><ul>${w.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><a class="btn" href="#ask" data-way="${esc(w.id)}">${esc(w.id)} 문의</a></div>`).join('');
$('adminPrice').textContent=S.admin.price;$('f-adminText').textContent=S.admin.id+' '+S.admin.price;
const can=new Map();T.forEach(t=>{const k=t.admin.join(', ');can.set(k,[...(can.get(k)||[]),t.name])});$('canList').innerHTML=[...can].map(([k,n])=>`<div><dt>${esc(n.join(', '))}</dt><dd>${esc(k)}</dd></div>`).join('');
$('faqList').innerHTML=S.faq.filter(([,a])=>a||S.draft).map(([q,a])=>`<div><dt>${esc(q)}</dt><dd${a?'':' class="todo"'}>${esc(a||'시안 표시: 답을 받은 뒤 채울 자리입니다.')}</dd></div>`).join('');
$('d-price').innerHTML=[...S.ways,{id:S.admin.id+' 추가',price:S.admin.price}].map(w=>`<li><span>${esc(w.id)}</span><b>${esc(w.price)}</b></li>`).join('');
const fits=['전체',...S.kinds];
$('fits').innerHTML=fits.map((f,i)=>`<button data-fit="${esc(f)}" aria-pressed="${!i}">${esc(f)}</button>`).join('');
$('cards').innerHTML=T.map(t=>`<a class="card" href="#${t.id}" data-card="${t.id}"><span class="shot" style="--back:${t.back}"><img class="pc" src="img/${t.id}-pc.jpg" alt="" width="1280" height="800"><img class="ph" src="img/${t.id}-phone.jpg" alt="" width="390" height="780"></span><h3>${esc(t.name)}</h3><p>${esc(t.line)}</p><small>${esc(t.fit.join(', '))}</small></a>`).join('');
$('fits').onclick=e=>{const b=e.target.closest('button');if(!b)return;all('#fits button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.card').forEach(c=>c.hidden=b.dataset.fit!=='전체'&&by(c.dataset.card).kind!==b.dataset.fit)};

const setRadio=(name,v)=>{const l=all(`#form [name="${name}"]`);if(l.some(r=>r.value===v))l.forEach(r=>r.checked=r.value===v)};
const chosen=()=>T.find(t=>t.name===read()['템플릿']);
const summary=()=>{const t=chosen(),a=[];if(st.name.trim())a.push('가게 이름: '+st.name.trim());if(t?.colors)a.push('색: '+colorOf(t)[1]);if(t?.phrase&&(st.phrase[t.id]||'').trim())a.push('글귀: '+st.phrase[t.id].trim());return a};
const recap=()=>{const a=summary();$('picked').innerHTML='<b>함께 보낼 미리보기 설정</b>'+(a.length?a.map(x=>`<div>${esc(x)}</div>`).join(''):'<div>아직 넣어 본 내용이 없습니다.</div>')};
const sync=()=>{all('.shop').forEach(i=>{if(i.value!==st.name)i.value=st.name});views.forEach(v=>v.send());recap();save()};
all('.shop').forEach(i=>i.addEventListener('input',()=>{st.name=i.value;$('result').textContent='';sync()}));
const pick=(id,radio=true)=>{st.tpl=id;all('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));$('open').href='#'+id;if(radio)setRadio('템플릿',by(id).name)};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){pick(b.dataset.id);hero.show(st.tpl);sync()}};

const view=$('view'),big=on=>{view.classList.toggle('on',on);$('full').textContent=on?'닫기':'크게 보기';$('full').setAttribute('aria-pressed',on);document.body.style.overflow=on?'hidden':''};
$('full').onclick=()=>big(!view.classList.contains('on'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view.classList.contains('on')){big(false);$('full').focus()}});
all('[data-mode]').forEach(b=>b.onclick=()=>{all('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));live.show(st.tpl,b.dataset.mode)});
$('d-phrase').oninput=e=>{st.phrase[st.tpl]=e.target.value;sync()};
$('d-colors').onchange=e=>{st.colors[st.tpl]=e.target.value;sync()};
const detail=t=>{$('d-name').textContent=t.name;$('d-line').textContent=t.line;$('d-text').textContent=t.text;$('d-fit').textContent='어울리는 업종: '+t.fit.join(', ');$('d-parts').innerHTML=t.parts.map(p=>`<li>${esc(p)}</li>`).join('');
$('d-shop').placeholder=t.sample;$('d-phraseBox').hidden=!t.phrase;if(t.phrase){$('d-phraseBox').firstElementChild.textContent=t.phrase[0];$('d-phrase').placeholder=t.phrase[1];$('d-phrase').value=st.phrase[t.id]||''}
$('d-colorBox').hidden=!t.colors;if(t.colors)$('d-colors').innerHTML=radio('색',t.colors,colorOf(t)[0]);live.show(t.id)};

const jump=e=>e.scrollIntoView({behavior:'instant'});
const route=()=>{const h=location.hash.slice(1),t=by(h);big(false);$('home').hidden=!!t;$('detail').hidden=!t;
if(t){hero.clear();pick(t.id);detail(t);document.title=t.name+' | 이름칸';scrollTo({top:0,behavior:'instant'});$('d-name').focus({preventScroll:true})}
else{const back=document.title!=='이름칸 | 홈페이지 템플릿';live.clear();document.title='이름칸 | 홈페이지 템플릿';pick(st.tpl,false);hero.show(st.tpl);const e=h&&$(h);if(e&&back)jump(e)}
sync()};
if(st.v)for(const [k,v] of Object.entries(st.v))['템플릿','방법'].includes(k)?setRadio(k,v):k==='관리자'?$('f-admin').checked=true:form.elements[k]&&(form.elements[k].value=v);
const kept=st.v?.['템플릿'];
document.addEventListener('click',e=>{const a=e.target.closest('[data-way]');if(a){setRadio('방법',a.dataset.way);save()}if(e.target.closest('[data-admin]')){$('f-admin').checked=true;save()}});
addEventListener('message',e=>{const d=e.data;const t=by(st.tpl);if(!d||d.kind!=='uvibe-color'||!t.colors||d.color===colorOf(t)[0]||![...document.querySelectorAll('.stage iframe')].some(f=>f.contentWindow===e.source))return;if(!t.colors.some(c=>c[0]===d.color))return;st.colors[t.id]=d.color;all('#d-colors input').forEach(i=>i.checked=i.value===d.color);sync()});
addEventListener('hashchange',route);route();if(kept&&!by(location.hash.slice(1))){setRadio('템플릿',kept);sync()}

let askId='';
form.addEventListener('input',()=>{askId='';$('result').textContent='';recap();save()});
form.addEventListener('submit',async e=>{e.preventDefault();const {_honey,관리자,...f}=read(),r=$('result');if(관리자)f['방법']+=' + '+S.admin.id;if(_honey)return;
if(!f['이름'].trim()||!f['연락처'].trim()){r.textContent='이름과 연락처를 적어 주세요.';return}
const v={...f,미리보기:summary().join(' / ')||'없음',_id:askId=askId||Date.now()+'-'+Math.random().toString(36).slice(2)};
if(!S.formUrl){r.textContent='아직 문의 접수를 연결하지 않아 실제로 보내지 않았습니다.';return}
$('send').disabled=true;r.textContent='보내는 중입니다. 잠시만 기다려 주세요.';
try{const q=await fetch(S.formUrl,{method:'POST',body:JSON.stringify(v)}),j=await q.json().catch(()=>({}));if(!q.ok||String(j.success)!=='true')throw 0;askId='';['f-name','f-contact','f-text'].forEach(i=>$(i).value='');$('f-agree').checked=false;save();r.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{r.textContent='문의를 보내지 못했습니다. 잠시 뒤 다시 보내 주세요.'}
$('send').disabled=false});
}
