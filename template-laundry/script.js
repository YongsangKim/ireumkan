{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const item=id=>S.items.find(x=>x.id===id),extra=id=>S.extras.find(x=>x.id===id);
const reduced=matchMedia('(prefers-reduced-motion:reduce)');

const hook=c=>`<g fill="none" stroke="url(#steel)" stroke-width="5" stroke-linecap="round"><path d="M${c} 50V34C${c} 26 ${c+13} 25 ${c+13} 13C${c+13} -1 ${c-11} -1 ${c-11} 13"/></g>`;
const hanger=(c,w)=>`<path d="M${c-w} 82Q${c-w+2} 74 ${c-w+14} 70L${c-5} 46Q${c} 43 ${c+5} 46L${c+w-14} 70Q${c+w-2} 74 ${c+w} 82Q${c} 66 ${c-w} 82Z" fill="url(#wood)" stroke="#6E4524" stroke-width="1.5"/>`;
const cloth=(d,color)=>`<path d="${d}" fill="${color}"/><path d="${d}" fill="url(#shade)"/><path d="${d}" fill="url(#drop)"/><path d="${d}" fill="none" stroke="#000" stroke-opacity=".34" stroke-width="1.6" stroke-linejoin="round"/>`;
const fold=d=>`<path d="${d}" fill="none" stroke="#000" stroke-opacity=".17" stroke-width="3" stroke-linecap="round"/>`;
const lite=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>`;
const btn=(x,y,r=3.8,f='#E9E4D8')=>`<circle cx="${x}" cy="${y+1.2}" r="${r}" fill="#000" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#000" stroke-opacity=".4"/><path d="M${x-1.4} ${y}h.1M${x+1.3} ${y}h.1" stroke="#000" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>`;

const shapes={
shirt:{w:200,cover:[92,284],hw:62,hem:[52,148,262],btnAt:[100,156],spot:[124,190],d:'M76 58L100 68L124 58L156 74Q166 80 170 94L190 210L167 216L147 128L151 262Q126 272 100 268Q74 272 49 262L53 128L33 216L10 210L30 94Q34 80 44 74Z',
art:c=>cloth(shapes.shirt.d,c)+fold('M53 128Q58 108 56 92')+fold('M147 128Q142 108 144 92')+fold('M66 250Q74 214 70 180')+fold('M134 252Q128 226 133 200')+lite('M40 96L22 200')+
`<path d="M100 74V268" stroke="#000" stroke-opacity=".22"/><path d="M93 76V266M107 76V266" stroke="#000" stroke-opacity=".12" stroke-dasharray="3 3"/><path d="M76 58L100 70L86 92L66 66Z" fill="${c}" stroke="#000" stroke-opacity=".36"/><path d="M124 58L100 70L114 92L134 66Z" fill="${c}" stroke="#000" stroke-opacity=".36"/><path d="M114 112H138V134L126 141L114 134Z" fill="none" stroke="#000" stroke-opacity=".28"/><path d="M12 198L35 204M188 198L165 204" stroke="#000" stroke-opacity=".3"/>`+[98,126,156,188,222].map(y=>btn(100,y)).join('')},
pants:{w:154,cover:[72,320],hw:52,hem:[18,136,306],btnAt:[77,79],spot:[52,170],d:'M36 70H118L124 102L140 310H94L80 142H74L60 310H14L30 102Z',
art:c=>cloth(shapes.pants.d,c)+`<path d="M36 70H118L120 89H34Z" fill="#000" opacity=".14"/><path d="M34 89H120" stroke="#000" stroke-opacity=".35"/><path d="M48 68V93M68 68V93M106 68V93" stroke="#000" stroke-opacity=".4" stroke-width="4"/><path d="M78 91V140M78 91Q96 118 76 134" fill="none" stroke="#000" stroke-opacity=".32"/><path d="M36 94Q42 112 58 116M118 94Q112 112 96 116" fill="none" stroke="#000" stroke-opacity=".3"/><path d="M15 296H59M95 296H139" stroke="#000" stroke-opacity=".25"/>`+lite('M52 120L36 300')+lite('M103 120L119 300')+fold('M60 124L46 304')+fold('M95 124L110 304')+btn(77,79,4,'#C9A86A')+
`<g fill="url(#steel)" stroke="#55626B"><rect x="32" y="56" width="15" height="24" rx="3"/><rect x="107" y="56" width="15" height="24" rx="3"/></g>`},
suit:{w:200,cover:[94,290],hw:66,hem:[46,154,272],btnAt:[108,198],spot:[134,230],d:'M74 56L100 64L126 56L160 72Q170 78 173 92L190 236L163 242L148 136L155 272Q128 278 108 274L100 260L92 274Q72 278 45 272L52 136L37 242L10 236L27 92Q30 78 40 72Z',
art:c=>cloth(shapes.suit.d,c)+`<path d="M80 58L100 66L120 58L100 176Z" fill="#F7F7F2"/><path d="M95 72H105L102 82L108 148L100 168L92 148L98 82Z" fill="#9B2D3A"/><path d="M80 58L72 82L82 92L70 100L100 182L98 150Z" fill="${c}" stroke="#000" stroke-opacity=".45"/><path d="M120 58L128 82L118 92L130 100L100 182L102 150Z" fill="${c}" stroke="#000" stroke-opacity=".45"/><path d="M80 58L72 82L82 92L70 100L100 182M120 58L128 82L118 92L130 100L100 182" fill="none" stroke="#fff" stroke-opacity=".3"/><path d="M100 182V262" stroke="#000" stroke-opacity=".4"/><path d="M58 218H84M116 218H142M122 122H142" stroke="#000" stroke-opacity=".45" stroke-width="4"/><path d="M121 119H141" stroke="#fff" stroke-opacity=".3"/>`+fold('M52 136Q58 112 55 94')+fold('M148 136Q142 112 145 94')+lite('M36 96L22 224')+btn(108,198,4.6,'#1B2036')+btn(108,230,4.6,'#1B2036')+[222,229].map(y=>btn(24,y,2.6,'#1B2036')+btn(176,y,2.6,'#1B2036')).join('')},
dress:{w:200,cover:[90,326],hw:52,hem:[34,166,308],btnAt:[100,100],spot:[120,232],d:'M76 62Q100 90 124 62L146 72Q160 84 160 118L138 122L133 98L124 150L170 310Q152 322 134 312Q117 324 100 314Q83 324 66 312Q48 322 30 310L76 150L67 98L62 122L40 118Q40 84 54 72Z',
art:c=>cloth(shapes.dress.d,c)+`<path d="M74 146Q100 154 126 146L129 162Q100 170 71 162Z" fill="#000" opacity=".3"/><path d="M106 160l14 40l-9 2l-9-40zM98 162l-9 34l-8-3l11-32z" fill="${c}" stroke="#000" stroke-opacity=".4"/><circle cx="101" cy="160" r="6" fill="${c}" stroke="#000" stroke-opacity=".45"/>`+fold('M84 170Q70 240 58 308')+fold('M96 172Q92 240 88 310')+fold('M114 170Q126 240 138 308')+lite('M78 178Q62 240 44 300')+lite('M106 180Q108 244 114 310')+btn(100,100,3.4)+btn(100,120,3.4)},
coat:{w:210,cover:[96,336],hw:68,hem:[40,170,324],btnAt:[126,190],spot:[70,262],d:'M78 56L105 66L132 56L167 72Q178 80 181 96L200 262L172 268L156 140L162 210L174 322Q140 332 105 328Q70 332 36 322L48 210L54 140L38 268L10 262L29 96Q32 80 43 72Z',
art:c=>cloth(shapes.coat.d,c)+`<path d="M80 58L105 68L130 58L105 122Z" fill="#000" opacity=".34"/><path d="M80 57L66 90L80 100L66 110L106 160L102 108Z" fill="${c}" stroke="#000" stroke-opacity=".45"/><path d="M130 57L144 90L130 100L144 110L106 160L108 108Z" fill="${c}" stroke="#000" stroke-opacity=".45"/><path d="M80 57L66 90L80 100L66 110L106 160M130 57L144 90L130 100L144 110L106 160" fill="none" stroke="#fff" stroke-opacity=".34"/><path d="M106 160L108 328" stroke="#000" stroke-opacity=".35"/><path d="M53 190Q105 200 157 190L158 206Q105 216 52 206Z" fill="${c}" stroke="#000" stroke-opacity=".45"/><path d="M53 190Q105 200 157 190L158 206Q105 216 52 206Z" fill="#000" opacity=".16"/><rect x="92" y="192" width="20" height="18" rx="2" fill="none" stroke="#4A2D12" stroke-width="3.5"/><path d="M108 208l12 46l-11 3l-9-47z" fill="${c}" stroke="#000" stroke-opacity=".45"/><path d="M60 232L74 260M150 232L136 260M13 242L40 248M197 242L170 248" stroke="#000" stroke-opacity=".4" stroke-width="3"/>`+fold('M70 222Q62 270 60 318')+fold('M140 222Q150 270 150 318')+lite('M38 100L24 248')+[[86,174],[126,174],[86,228],[126,228]].map(([x,y])=>btn(x,y,5.4,'#5A3A1E')).join('')},
padding:{w:220,cover:[104,300],hw:70,hem:[52,168,282],btnAt:[110,116],spot:[140,224],d:'M80 58Q110 40 140 58L172 72Q190 82 194 104Q206 122 198 140Q212 166 206 190Q214 214 204 236L176 238Q168 220 170 200L164 140Q160 166 170 188Q162 210 170 232Q164 254 170 278Q140 290 110 286Q80 290 50 278Q56 254 50 232Q58 210 50 188Q60 166 56 140L50 200Q52 220 44 238L16 236Q6 214 14 190Q8 166 22 140Q14 122 26 104Q30 82 48 72Z',
art:c=>cloth(shapes.padding.d,c)+['M56 118Q110 130 164 118','M54 150Q110 164 166 150','M52 188Q110 202 168 188','M52 232Q110 244 168 232','M24 140L56 140','M16 190L52 188','M196 140L164 140','M204 190L168 188'].map(d=>fold(d)+`<g transform="translate(0 5)">${lite(d)}</g>`).join('')+`<path d="M76 62Q80 36 110 34Q140 36 144 62Q128 82 110 82Q92 82 76 62Z" fill="${c}" stroke="#000" stroke-opacity=".4"/><path d="M86 60Q92 46 110 46Q128 46 134 60Q122 72 110 72Q98 72 86 60Z" fill="#000" opacity=".35"/><path d="M110 82V286" stroke="#14251F" stroke-width="5"/><path d="M110 82V286" stroke="#D7E0DC" stroke-width="2" stroke-dasharray="2 3"/><rect x="106" y="96" width="8" height="20" rx="3" fill="url(#steel)" stroke="#333"/><path d="M68 244L84 262M152 244L136 262" stroke="#000" stroke-opacity=".45" stroke-width="3.5"/>`},
duvet:{w:260,cover:null,hw:0,hem:[24,236,276],btnAt:[122,90],spot:[164,196],d:'M28 98Q28 66 62 64H186Q218 66 218 98L220 254Q220 266 208 266H38Q26 266 26 254Z',
art:c=>{const front=shapes.duvet.d,back='M44 92H228Q236 94 236 104L238 290Q238 298 228 298H52Q44 298 44 290Z';
const edge=(y,x1,x2,f)=>`<rect x="${x1}" y="${y}" width="${x2-x1}" height="11" rx="5.5" fill="${f}" stroke="#6B5327" stroke-opacity=".75" stroke-width="1.4"/>`;
return `<g fill="none" stroke="url(#steel)" stroke-width="4.5" stroke-linejoin="round"><path d="M130 48L12 90M130 48L248 90"/></g><rect x="4" y="84" width="252" height="13" rx="6.5" fill="url(#wood)" stroke="#6E4524" stroke-width="1.4"/>`+
cloth(back,c)+`<path d="${back}" fill="#4A2F0E" opacity=".24"/><path d="M230 108V286M52 286H228" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-dasharray="6 5"/><path d="M50 280H232" stroke="#3F7FA8" stroke-width="5"/>`+
`<path d="M36 270H224" stroke="#000" stroke-opacity=".22" stroke-width="8"/>`+edge(264,30,218,c)+edge(272,34,222,'#D9C69C')+cloth(front,c)+
`<g fill="#fff" opacity=".32">${[0,1,2,3].map(x=>[0,1,2].map(y=>`<rect x="${39+x*44}" y="${116+y*44}" width="34" height="34" rx="11"/>`).join('')).join('')}</g>`+
`<g fill="none" stroke="#7A5C2A" stroke-width="1.7" stroke-dasharray="5 3.5"><path d="M34 112H212M34 156H212M34 200H212M34 244H212M78 112V258M122 112V258M166 112V258"/></g>`+
`<path d="M34 106V256Q34 258 40 258H206Q212 258 212 256V106" fill="none" stroke="#3F7FA8" stroke-width="4"/>`+
`<path d="M28 98Q28 66 62 64H186Q218 66 218 98Q123 110 28 98Z" fill="#fff" opacity=".34"/><path d="M29 101Q123 114 217 101" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="5"/><path d="M38 80Q123 70 208 80" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/><path d="M36 90Q123 82 210 90" fill="none" stroke="#7A5C2A" stroke-width="1.5" stroke-dasharray="5 3.5"/>`}},
sneaker:{w:140,cover:null,hw:0,hem:[20,120,300],btnAt:[70,70],spot:[76,268],d:'',
art:c=>{const shoe=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-22 0Q-24 -6 -12 -6L10 -2Q18 2 18 14L22 62Q34 82 28 100Q22 112 0 112Q-26 112 -28 90L-24 20Z" fill="${c}"/><path d="M-22 0Q-24 -6 -12 -6L10 -2Q18 2 18 14L22 62Q34 82 28 100Q22 112 0 112Q-26 112 -28 90L-24 20Z" fill="url(#shade)" stroke="#000" stroke-opacity=".45" stroke-width="1.6"/><path d="M-28 90Q-26 112 0 112Q22 112 28 100L28 88Q20 98 0 99Q-20 99 -28 78Z" fill="#D9A05B" stroke="#000" stroke-opacity=".4"/><path d="M-10 -4Q-2 8 10 2L12 56Q2 66 -12 58Z" fill="#000" opacity=".12"/><path d="M-12 16L10 24M10 16L-12 24M-13 32L11 40M11 32L-13 40M-13 48L11 56M11 48L-13 56" stroke="#2D6CB5" stroke-width="3" stroke-linecap="round"/><path d="M-24 40Q-12 76 26 72" fill="none" stroke="#2D6CB5" stroke-width="6"/><circle cx="1" cy="86" r="9" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3"/></g>`;
const cast=(x,y,r)=>`<path transform="translate(${x+14} ${y+10}) rotate(${r})" d="M-22 0Q-24 -6 -12 -6L10 -2Q18 2 18 14L22 62Q34 82 28 100Q22 112 0 112Q-26 112 -28 90L-24 20Z" fill="#0A1230" opacity=".17"/>`;
return cast(42,132,9)+cast(94,186,-9)+`<g fill="none" stroke="#2D6CB5" stroke-width="3.5"><path d="M59 14Q50 80 42 128M59 14Q84 100 96 184"/></g>`+shoe(42,132,9)+shoe(94,186,-9)+`<path d="M54 26q10-10 18 0q-8 10-18 0" fill="none" stroke="#2D6CB5" stroke-width="3.5"/>`}}
};

const film=(w,[hw,bot])=>{const c=w/2,d=`M${c-9} 42Q${c-hw+22} 58 ${c-hw+2} 80Q${c-hw-6} 180 ${c-hw+4} ${bot}Q${c} ${bot+9} ${c+hw-4} ${bot-3}Q${c+hw+6} 180 ${c+hw-2} 80Q${c+hw-22} 58 ${c+9} 42Z`;
return `<path d="${d}" fill="url(#film)" stroke="#fff" stroke-opacity=".75" stroke-width="1.4"/><g fill="none" stroke="#fff" stroke-linecap="round"><path d="M${c-hw+15} 100Q${c-hw+9} 180 ${c-hw+17} ${bot-22}" stroke-opacity=".5" stroke-width="8"/><path d="M${c-hw+29} 118L${c-hw+27} ${bot-80}" stroke-opacity=".42" stroke-width="2.5"/><path d="M${c+hw-16} 108L${c+hw-12} ${bot-60}" stroke-opacity=".34" stroke-width="3"/><path d="M${c-hw+4} ${bot-34}l24 12M${c+hw-4} ${bot-52}l-20 14M${c-18} 50l-14 20" stroke-opacity=".6" stroke-width="1.3"/></g>`};

const outline=(id,c)=>id==='sneaker'?'':`<path d="${shapes[id].d}" transform="translate(15 11)" fill="#0A1230" opacity=".17"/>`;
const garment=it=>{const s=shapes[it.id]||shapes.shirt,c=s.w/2,id=shapes[it.id]?it.id:'shirt';
if(it.image)return `<svg viewBox="0 0 ${s.w} 340" aria-hidden="true">${hook(c)}${hanger(c,s.hw||40)}<image href="${esc(it.image)}" x="10" y="62" width="${s.w-20}" height="262" preserveAspectRatio="xMidYMid meet"/><g class="marks"></g></svg>`;
return `<svg viewBox="0 0 ${s.w} 340" aria-hidden="true">${outline(id,c)}${hook(c)}${s.hw?hanger(c,s.hw):''}${s.art(it.color)}${s.cover?film(s.w,s.cover):''}<g class="marks"></g></svg>`};
const icon=it=>{const s=shapes[it.id]||shapes.shirt;return `<svg viewBox="0 ${it.id==='sneaker'?0:36} ${s.w} ${it.id==='sneaker'?310:300}" aria-hidden="true">${s.art(it.color)}</svg>`};

const marks=(id,ex)=>{const s=shapes[id]||shapes.shirt;let m='';
if(ex.includes('stain')){const [x,y]=s.spot,star=(a,b,r)=>`<path d="M${a} ${b-r}Q${a} ${b} ${a+r} ${b}Q${a} ${b} ${a} ${b+r}Q${a} ${b} ${a-r} ${b}Q${a} ${b} ${a} ${b-r}Z" fill="#fff" stroke="#14306B" stroke-width="1.6"/>`;
m+=`<circle cx="${x}" cy="${y}" r="21" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>`+star(x,y,17)+star(x+20,y-22,10)+star(x-20,y+18,8)}
if(ex.includes('button')){const [x,y]=s.btnAt;m+=`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#FFD23F" stroke-width="4"/>`+btn(x,y,8,'#FFD23F')}
if(ex.includes('hem')){const [a,b,y]=s.hem;m+=`<path d="M${a} ${y-24}H${b}" stroke="#14306B" stroke-width="7"/><path d="M${a} ${y-24}H${b}" stroke="#FFD23F" stroke-width="3.5" stroke-dasharray="8 6"/><path d="M${b+4} ${y-24}l14-10M${b+4} ${y-24}l14 10" stroke="#14306B" stroke-width="3.5" stroke-linecap="round"/>`}
return m};

const KEY_P='laundry-plan',KEY='laundry-ask';
let list=[],uid=0,pickup=S.pickups[0].id,themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id,touched=false;
const make=(id,ex=[])=>({uid:++uid,id,ex});
let stored=null;
try{stored=JSON.parse(sessionStorage.getItem(KEY_P)||'null')}catch{}
if(stored&&Array.isArray(stored.list)){
touched=true;
list=stored.list.filter(x=>item(x.id)).slice(0,S.maxItems).map(x=>make(x.id,(x.ex||[]).filter(extra)));
if(S.pickups.some(p=>p.id===stored.pickup))pickup=stored.pickup;
if(S.themes.some(t=>t.id===stored.themeId))themeId=stored.themeId;
}else list=S.start_items.filter(item).map(id=>make(id));

const KDAY=['일','월','화','수','목','금','토'];
const seoul=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return {date:new Date(Date.UTC(p.year,p.month-1,p.day)),time:p.hour+':'+p.minute}};
const openOn=d=>S.hours[KDAY[d.getUTCDay()]];
const step=d=>new Date(d.getTime()+864e5);
const label=d=>`${d.getUTCMonth()+1}월 ${d.getUTCDate()}일 (${KDAY[d.getUTCDay()]})`;
const readyDate=()=>{if(!list.length||!Object.values(S.hours).some(Boolean))return null;
const need=Math.max(...list.map(x=>item(x.id).days+(item(x.id).thick?1:0)));
let {date,time}=seoul();
if(!openOn(date)||time>=openOn(date)[1])do date=step(date);while(!openOn(date));
for(let n=0;n<need;){date=step(date);if(openOn(date))n++}
return date};

const calc=()=>{
const goods=list.reduce((s,x)=>s+item(x.id).price+x.ex.reduce((a,e)=>a+extra(e).price,0),0);
const p=S.pickups.find(x=>x.id===pickup);
const fee=!list.length||(p.freeOver&&goods>=p.freeOver)?0:p.price;
return {goods,p,fee,total:goods+fee,date:readyDate()}};

const rows=()=>{
const long=list.reduce((n,x)=>n+1+x.ex.length,0)>12;
if(!long)return list.flatMap(x=>[{k:'i'+x.uid,n:item(x.id).name,v:item(x.id).price},...x.ex.map(e=>({k:x.uid+e,n:extra(e).name,v:extra(e).price,sub:true}))]);
const tally=ids=>[...ids.reduce((m,id)=>m.set(id,(m.get(id)||0)+1),new Map())];
return [...tally(list.map(x=>x.id)).map(([id,c])=>({k:'g'+id+c,n:`${item(id).name} ${c}${item(id).unit||'벌'}`,v:item(id).price*c})),...tally(list.flatMap(x=>x.ex)).map(([id,c])=>({k:'e'+id+c,n:`${extra(id).name} ${c}건`,v:extra(id).price*c,sub:true}))]};

const view=$('view'),track=$('track');
const nodes=new Map();
const tag=document.createElement('div');tag.className='tag';tag.setAttribute('role','group');
const empty=document.createElement('p');empty.className='empty';empty.textContent='비어 있는 레일입니다. 아래에서 옷을 눌러 주세요.';

const nodeFor=x=>{const it=item(x.id),s=shapes[x.id]||shapes.shirt,b=document.createElement('button');
b.type='button';b.className='hang';b.dataset.uid=x.uid;b.style.setProperty('--w',s.w/340);
b.innerHTML=garment(it)+'<span class="off" aria-hidden="true">빼기</span>';
const img=b.querySelector('image');if(img)img.addEventListener('error',()=>{it.image='';b.querySelector('svg').outerHTML=garment(it);paintMarks(x)},{once:true});
return b};
const paintMarks=x=>{const b=nodes.get(x.uid);if(!b)return;b.querySelector('.marks').innerHTML=marks(x.id,x.ex);
b.setAttribute('aria-label',`${item(x.id).name}${x.ex.length?', '+x.ex.map(e=>extra(e).name).join(', '):''}. 누르면 빠집니다`)};

const wide=matchMedia('(min-width:900px)');
const fit=()=>{const c=view.parentNode;let m='0px';
if(wide.matches){const sec=$('top').getBoundingClientRect(),t=$('ticket').getBoundingClientRect();if(t.top<c.getBoundingClientRect().bottom-14)m=Math.round(sec.right-t.left+14)+'px'}
c.style.marginRight=m;
const hs=[...track.querySelectorAll('.hang')];if(!hs.length)return;
const sum=hs.reduce((a,b)=>a+b.offsetWidth,0);
track.style.setProperty('--gap',Math.max(9,Math.min(52,Math.floor((view.clientWidth-34-sum)/hs.length)))+'px')};
const arrows=()=>{const max=list.length?view.scrollWidth-view.clientWidth:0;$('prev').hidden=view.scrollLeft<4;$('next').hidden=view.scrollLeft>max-4};
const placeTag=()=>{const x=list[list.length-1];if(!x){tag.remove();return}
const b=nodes.get(x.uid);
if(tag.dataset.uid!=x.uid){tag.dataset.uid=x.uid;tag.setAttribute('aria-label',item(x.id).name+'에 더할 일');
tag.innerHTML=S.extras.filter(e=>!e.not.includes(x.id)).map(e=>`<button type="button" data-extra="${e.id}">${esc(e.name)}</button>`).join('')}
tag.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',x.ex.includes(t.dataset.extra)));
track.append(tag);
const w=tag.offsetWidth,mid=b.offsetLeft+b.offsetWidth/2,edge=list.length>1?56:6,left=Math.max(edge,Math.min(mid-w/2,track.scrollWidth-w-edge));
tag.style.left=left+'px';tag.style.setProperty('--tip',Math.max(14,Math.min(w-14,mid-left))+'px')};

const syncRail=()=>{
list.forEach(x=>{if(!nodes.has(x.uid)){nodes.set(x.uid,nodeFor(x));track.append(nodes.get(x.uid));paintMarks(x)}});
if(list.length)empty.remove();else view.parentNode.append(empty)};
const layout=()=>{fit();placeTag();arrows()};

let shown=new Set();
const drawTicket=c=>{
const r=rows();
if(c.fee)r.push({k:'fee'+c.fee,n:'방문 수거',v:c.fee});
$('lines').innerHTML=r.length?r.map(l=>`<li class="${l.sub?'sub':''}${touched&&!shown.has(l.k)?' new':''}"><span>${esc(l.n)}</span><b>${won(l.v)}</b></li>`).join(''):'<li class="none">걸린 옷이 없습니다</li>';
shown=new Set(r.map(l=>l.k));
$('t-total').textContent=$('total').textContent=won(c.total);
$('t-when').textContent=c.date?label(c.date):'-';
$('when').textContent=c.date?`${list.length}점 · ${label(c.date)}에 찾기`:'옷을 걸면 찾는 날이 나옵니다';
$('cta').dataset.kind=pickup==='collect'?'받으러 오기':'세탁 맡기기';
$('t-date').textContent=label(seoul().date)+' 접수';
};

const form=$('form'),kinds=['세탁 맡기기','수선 문의','받으러 오기','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const saveForm=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const itemText=()=>{const m=new Map();list.forEach(x=>{const k=item(x.id).name+(x.ex.length?`(${x.ex.map(e=>extra(e).name).join(', ')})`:'');m.set(k,(m.get(k)||0)+1)});return [...m].map(([k,n])=>n>1?`${k} ×${n}`:k).join(', ')};
const summary=()=>{const c=calc();return list.length?`[보관증] ${itemText()} / ${c.p.name} / 합계 ${won(c.total)}${c.date?` / 찾는 날 ${label(c.date)}`:''}`:''};
const syncText=()=>{const ta=$('f-text'),rest=ta.value.replace(/^\[보관증\][^\n]*\n*/gm,'').replace(/^\n+/,''),line=summary();
ta.value=line?(rest?`${line}\n\n${rest}`:`${line}\n`):rest;saveForm()};
const slip=c=>{$('f-items').value=itemText()||'없음';$('f-pickup').value=c.p.name;$('f-won').value=won(c.total);$('f-when').value=c.date?label(c.date):'-';
$('slip').innerHTML=list.length?`<p class="s-top"><b>${list.length}점</b><strong>${won(c.total)}</strong></p><p>${esc(itemText())}</p><p>${esc(c.p.name)}${c.fee?` (수거비 ${won(c.fee)})`:''}</p>${c.date?`<p class="s-when">찾는 날 ${label(c.date)}</p>`:''}`:'<p>걸린 옷이 없습니다. 옷을 걸지 않고 바로 적으셔도 됩니다.</p>'};

const save=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_P,JSON.stringify({list:list.map(({id,ex})=>({id,ex})),pickup,themeId}))}catch{}};
const update=sync=>{
const c=calc();
drawTicket(c);slip(c);
document.querySelectorAll('#pickups button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===pickup));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));
document.querySelectorAll('#picker button').forEach(b=>{const n=list.filter(x=>x.id===b.dataset.add).length,em=b.querySelector('em');em.textContent=n;em.hidden=!n});
layout();
if(sync)syncText();
save()};

const toEnd=()=>view.scrollTo({left:view.scrollWidth,behavior:reduced.matches?'auto':'smooth'});
const add=id=>{if(list.length>=S.maxItems){$('when').textContent=`한 번에 ${S.maxItems}점까지 걸 수 있습니다`;return}const x=make(id);list.push(x);touched=true;syncRail();
const b=nodes.get(x.uid);b.classList.add('enter');b.addEventListener('animationend',()=>b.classList.remove('enter'),{once:true});
update(true);requestAnimationFrame(toEnd)};
const remove=n=>{const i=list.findIndex(x=>x.uid===n);if(i<0)return;const b=nodes.get(n),had=b===document.activeElement;list.splice(i,1);nodes.delete(n);b.remove();touched=true;syncRail();update(true);
if(had){const nx=list[Math.min(i,list.length-1)];(nx?nodes.get(nx.uid):$('picker').querySelector('button')).focus({preventScroll:true})}};

$('picker').innerHTML=S.items.map(it=>`<button type="button" data-add="${it.id}" aria-label="${esc(it.name)} 걸기, ${won(it.price)}">${icon(it)}<b>${esc(it.name)}</b><span>${won(it.price)}</span><em hidden></em></button>`).join('');
$('pickups').innerHTML=S.pickups.map(p=>`<button type="button" data-pick="${p.id}" title="${p.price?`수거비 ${won(p.price)}${p.freeOver?`, ${won(p.freeOver)} 이상 무료`:''}`:'수거비 없음'}">${esc(p.name)}</button>`).join('');
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" data-d="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i></i></button>`).join('');

$('picker').addEventListener('click',e=>{const b=e.target.closest?.('[data-add]');if(b)add(b.dataset.add)});
let dragged=false,from=null;
track.addEventListener('click',e=>{
const t=e.target.closest?.('[data-extra]');
if(t){const x=list[list.length-1];x.ex=x.ex.includes(t.dataset.extra)?x.ex.filter(v=>v!==t.dataset.extra):[...x.ex,t.dataset.extra];touched=true;paintMarks(x);update(true);return}
const b=e.target.closest?.('.hang');if(b&&!(dragged&&e.detail))remove(Number(b.dataset.uid))});
view.addEventListener('pointerdown',e=>{dragged=false;if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest?.('.tag'))from={x:e.clientX,s:view.scrollLeft}});
addEventListener('pointermove',e=>{if(!from)return;const d=e.clientX-from.x;if(Math.abs(d)>6)dragged=true;if(dragged)view.scrollLeft=from.s-d});
addEventListener('pointerup',()=>from=null);
view.addEventListener('dragstart',e=>e.preventDefault());
view.addEventListener('scroll',arrows,{passive:true});
const page=d=>view.scrollBy({left:d*view.clientWidth*.6,behavior:reduced.matches?'auto':'smooth'});
$('prev').onclick=()=>page(-1);$('next').onclick=()=>page(1);
$('pickups').addEventListener('click',e=>{const b=e.target.closest?.('[data-pick]');if(b){pickup=b.dataset.pick;touched=true;update(true)}});

const paint=id=>{themeId=(S.themes.find(t=>t.id===id)||S.themes[0]).id;document.body.dataset.d=themeId;update()};

window.paintShop=paint;
$('themes').addEventListener('click',e=>{const b=e.target.closest?.('[data-theme]');if(b){touched=true;paint(b.dataset.theme)}});

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const SYM={
w30:['30도 물세탁','<path d="M4 12L8 34H34L38 12M4 14Q10 20 17 14T31 14T38 14"/><text x="21" y="30">30</text>'],
hand:['손세탁','<path d="M4 16L8 34H34L38 16M4 17Q12 23 21 17T38 17"/><path d="M15 22V11Q15 8 18 9V5Q21 2 22 6Q25 4 26 8V22"/>'],
dry:['드라이클리닝','<circle cx="21" cy="21" r="15"/><text x="21" y="27">P</text>'],
iron:['다림질','<path d="M5 31H37L34 18Q32 13 24 13H13M5 31Q7 21 18 21H35"/><circle cx="18" cy="26" r="1.6"/><circle cx="25" cy="26" r="1.6"/>'],
shade:['그늘 건조','<rect x="7" y="7" width="28" height="28"/><path d="M7 18L18 7M7 27L27 7"/>'],
flat:['눕혀 건조','<rect x="7" y="7" width="28" height="28"/><path d="M13 21H29"/>']};
const sym=k=>SYM[k]?`<svg viewBox="0 0 42 42" role="img" aria-label="${SYM[k][0]}"><title>${SYM[k][0]}</title>${SYM[k][1]}</svg>`:'';
$('priceList').innerHTML=S.items.map(it=>`<li><div class="p-art">${it.image?`<img src="${esc(it.image)}" alt="" data-fall="${it.id}">`:icon(it)}</div><div class="label"><h3>${esc(it.name)}</h3><strong>${won(it.price)}</strong><div class="syms">${(it.sym||[]).map(sym).join('')}</div><p>${esc(it.care)}</p></div></li>`).join('');
$('extraList').innerHTML=S.extras.map(e=>`<li><span>${esc(e.name)}</span><b>+${won(e.price)}</b></li>`).join('')+S.pickups.filter(p=>p.price).map(p=>`<li><span>${esc(p.name)}</span><b>${won(p.price)}${p.freeOver?` · ${won(p.freeOver)} 이상 무료`:''}</b></li>`).join('');
$('priceList').querySelectorAll('[data-fall]').forEach(img=>img.addEventListener('error',()=>{img.outerHTML=icon(item(img.dataset.fall))},{once:true}));

const BLOB={
coffee:'<path d="M168 120C204 96 262 104 270 146C278 178 254 184 256 208C260 244 212 262 180 246C158 236 126 246 120 212C114 184 140 176 138 156C136 138 150 132 168 120Z"/><circle cx="288" cy="222" r="13"/><circle cx="112" cy="128" r="8"/><circle cx="276" cy="112" r="6"/>',
oil:'<ellipse cx="196" cy="178" rx="86" ry="66"/><ellipse cx="272" cy="226" rx="28" ry="22"/><ellipse cx="116" cy="124" rx="16" ry="13"/>',
pen:'<path fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" d="M96 214C130 110 160 110 158 170S196 240 214 156S250 116 252 176S286 214 306 132"/><circle cx="122" cy="238" r="9"/>',
sweat:'<path d="M82 132C130 108 156 176 208 164C260 152 300 112 316 152C330 190 280 184 262 214C238 254 200 214 160 232C118 250 66 232 76 190C82 168 60 144 82 132Z"/>'};
$('cloth').innerHTML=`<svg viewBox="0 0 400 360" role="img" aria-labelledby="clothTitle"><title id="clothTitle">얼룩이 묻은 천 조각</title><defs><pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M0 6H8" stroke="#8C8470" stroke-opacity=".17" stroke-width="2"/><path d="M2 0V8M6 0V8" stroke="#8C8470" stroke-opacity=".12" stroke-width="2"/></pattern></defs>
<path d="M38 46Q200 28 366 42Q352 180 370 322Q200 340 36 324Q48 180 38 46Z" fill="#000" opacity=".22" transform="translate(10 12)"/>
<path d="M38 46Q200 28 366 42Q352 180 370 322Q200 340 36 324Q48 180 38 46Z" fill="#F8F5EC"/>
<g id="blob">${S.stains.map(t=>`<g data-blob="${t.id}" fill="${t.color}" color="${t.color}">${BLOB[t.id]||BLOB.oil}</g>`).join('')}</g>
<path d="M38 46Q200 28 366 42Q352 180 370 322Q200 340 36 324Q48 180 38 46Z" fill="url(#weave)"/>
<path d="M54 60Q200 46 350 57Q340 180 354 306Q200 322 52 308Q62 180 54 60Z" fill="none" stroke="#4B6C9E" stroke-width="2.4" stroke-dasharray="9 7"/>
<path d="M300 40L366 42L360 108Q340 70 300 40Z" fill="#000" opacity=".08"/></svg>`;
let stain=S.stains[0],depth=0;
$('stainTabs').innerHTML=S.stains.map(t=>`<button type="button" data-stain="${t.id}"><i style="background:${t.color}"></i>${esc(t.name)}</button>`).join('');
const drawStain=()=>{
document.querySelectorAll('#stainTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.stain===stain.id));
document.querySelectorAll('[data-blob]').forEach(g=>{const on=g.dataset.blob===stain.id;g.style.display=on?'':'none';g.style.opacity=[.95,.55,.27,.04][Math.min(3,Math.round(depth/stain.steps.length*3))]});
document.querySelectorAll('#stainSteps button').forEach((b,i)=>{b.setAttribute('aria-pressed',i+1===depth);b.classList.toggle('done',i+1<=depth)});
$('stainState').textContent=depth?`${stain.name} 얼룩 ${depth}단계를 마친 모습`:`처리하기 전의 ${stain.name} 얼룩`};
const stepList=()=>{$('stainSteps').innerHTML=stain.steps.map((t,i)=>`<li><button type="button" data-step="${i+1}"><b>${i+1}단계</b><span>${esc(t)}</span></button></li>`).join('');drawStain()};
$('stainTabs').addEventListener('click',e=>{const b=e.target.closest?.('[data-stain]');if(b){stain=S.stains.find(t=>t.id===b.dataset.stain);depth=0;stepList()}});
$('stainSteps').addEventListener('click',e=>{const b=e.target.closest?.('[data-step]');if(b){depth=Number(b.dataset.step);drawStain()}});
$('stainReset').onclick=()=>{depth=0;drawStain()};
stepList();

$('routeList').innerHTML=S.route.map((r,i)=>`<li><div class="chit"><b>${i+1}</b><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div></li>`).join('');

const box=(body,bg='#DCE7F2')=>`<svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="${bg}"/>${body}</svg>`;
const leg=end=>`<path d="M82 0H158L${end?'154 138H94':'166 150'} ${end?'':'Q178 172 148 170Q128 184 104 168Q72 178 80 150'}Z" fill="#6B7A94"/><path d="M82 0H158L${end?'154 138H94':'166 150Q178 172 148 170Q128 184 104 168Q72 178 80 150'}Z" fill="url(#shade)" stroke="#25304A" stroke-width="2"/><path d="M120 4V${end?132:142}" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>`;
const shoe='<ellipse cx="128" cy="184" rx="80" ry="7" fill="#000" opacity=".2"/><path d="M96 138H144Q150 160 180 166Q204 170 200 182H92Q86 160 96 138Z" fill="#4A2A18"/><path d="M92 176H200V184H92Z" fill="#22130A"/><path d="M148 164Q166 160 184 170" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>';
const cuff='<path d="M96 130H152" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-dasharray="6 4"/>';
const cardi=sewn=>`<rect x="40" y="-4" width="160" height="208" fill="#C85D57"/><rect x="40" y="-4" width="160" height="208" fill="url(#shade)"/><path d="M98 0V200M142 0V200" stroke="#000" stroke-opacity=".3" stroke-width="2"/><path d="M104 0V200M136 0V200" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="7 5"/>`+[40,160].map(y=>btn(120,y,15,'#F3E9D2')).join('')+(sewn?btn(120,100,15,'#F3E9D2')+'<circle cx="120" cy="100" r="25" fill="none" stroke="#FFD23F" stroke-width="4"/>':'<circle cx="120" cy="100" r="14" fill="#000" opacity=".13"/><path d="M116 98q-16 8-12 26M121 101q4 18 18 16M118 99q-2-20 12-24" fill="none" stroke="#FFF3D6" stroke-width="2.5" stroke-linecap="round"/>');
const teeth=(x,y)=>`<rect x="${x}" y="${y}" width="11" height="6" rx="1.5" fill="#D6DCE0" stroke="#3B444C"/>`;
const zip=ok=>{let t='';for(let y=12;y<196;y+=12){const open=!ok&&y<130,g=open?Math.sin((130-y)/130*1.5)*44:0;t+=teeth(109-g,y)+teeth(120+g,y+6)}
return `<rect x="30" y="-4" width="180" height="208" fill="#2F6A5A"/><rect x="30" y="-4" width="180" height="208" fill="url(#shade)"/>`+(ok?'<path d="M104 0H136V200H104Z" fill="#17362D"/>':'<path d="M76 0Q112 80 120 132L128 132Q136 80 172 0Z" fill="#E7E0CF"/><path d="M120 132V200" stroke="#17362D" stroke-width="30"/>')+t+`<g transform="translate(120 ${ok?24:132})"><rect x="-10" y="-9" width="20" height="20" rx="5" fill="url(#steel)" stroke="#2B333A"/><rect x="-5" y="8" width="10" height="28" rx="5" fill="url(#steel)" stroke="#2B333A"/></g>`};
const FIX={hem:[box(shoe+leg(0)),box(shoe+leg(1)+cuff)],button:[box(cardi(false)),box(cardi(true))],zipper:[box(zip(false)),box(zip(true))]};
const pair=r=>{const f=FIX[r.id]||FIX.button;return `<figure>${f[0]}<figcaption>맡길 때</figcaption></figure><figure class="after">${f[1]}<figcaption>고친 뒤</figcaption></figure>`};
$('fixList').innerHTML=S.repairs.map((r,i)=>`<li><div class="fix-art${r.image?' photo':''}">${r.image?`<img src="${esc(r.image)}" alt="${esc(r.title)}" data-fix="${i}">`:pair(r)}</div><div class="fix-text"><h3>${esc(r.title)}</h3><p>${esc(r.before)}</p><p>${esc(r.after)}</p><strong>${won(r.price)}</strong></div></li>`).join('');
$('fixList').querySelectorAll('[data-fix]').forEach(img=>img.addEventListener('error',()=>{const box=img.parentElement;box.classList.remove('photo');box.innerHTML=pair(S.repairs[img.dataset.fix])},{once:true}));

const ownerSvg=()=>`<svg viewBox="0 0 520 440" role="img" aria-label="다리미판에서 셔츠를 다리는 ${esc(S.owner.role)}">
<ellipse cx="270" cy="420" rx="230" ry="12" fill="#000" opacity=".2"/>
<path d="M172 300C170 204 200 160 260 160S352 204 350 300Z" fill="#3D6FA8"/><path d="M172 300C170 204 200 160 260 160S352 204 350 300Z" fill="url(#shade)"/>
<path d="M222 186H300L312 300H210Z" fill="#F5EEDC"/><path d="M222 186L234 164M300 186L288 164" stroke="#F5EEDC" stroke-width="9"/><rect x="238" y="232" width="46" height="30" rx="5" fill="none" stroke="#B9AB87" stroke-width="3"/>
<rect x="245" y="136" width="30" height="34" rx="10" fill="#E7B794"/>
<circle cx="260" cy="66" r="30" fill="#3A2D2A"/><ellipse cx="260" cy="108" rx="38" ry="44" fill="#F3CDAE"/><path d="M220 112C212 62 242 54 268 58C298 62 310 84 300 114C290 90 274 82 262 80C248 96 232 98 220 112Z" fill="#3A2D2A"/>
<path d="M240 112q6-5 12 0M270 112q6-5 12 0M248 130q13 9 26 0" fill="none" stroke="#5A3426" stroke-width="3" stroke-linecap="round"/><circle cx="236" cy="124" r="6" fill="#E98F7D" opacity=".55"/><circle cx="286" cy="124" r="6" fill="#E98F7D" opacity=".55"/>
<path d="M140 314L380 420M380 314L140 420" stroke="#5C6873" stroke-width="11" stroke-linecap="round"/>
<path d="M60 298Q70 284 108 284H452Q470 286 468 302Q466 316 448 316H118Q70 316 60 298Z" fill="#A9C7DE"/><path d="M60 298Q70 316 118 316H448Q466 316 468 302V310Q464 326 446 326H120Q74 324 60 298Z" fill="#6E8BA6"/>
<path d="M118 292L160 276L206 280L232 292L246 281L300 282L332 296H118Z" fill="#fff" stroke="#8793A0" stroke-width="2"/><path d="M206 280L220 296L232 292" fill="none" stroke="#8793A0" stroke-width="2"/>
<path d="M318 290H420Q412 252 376 250H346Q326 252 318 290Z" fill="#E4574C"/><path d="M318 290H420L422 298H316Z" fill="url(#steel)"/><path d="M342 254Q344 232 368 232H388Q400 236 398 256" fill="none" stroke="#2B333A" stroke-width="11" stroke-linecap="round"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M200 208Q166 240 184 264L222 283M320 208Q368 192 372 226" stroke="#24466E" stroke-width="33"/><path d="M200 208Q166 240 184 264L222 283M320 208Q368 192 372 226" stroke="#4A7DB6" stroke-width="27"/></g>
<circle cx="232" cy="287" r="14" fill="#F3CDAE" stroke="#C99273" stroke-width="1.5"/><rect x="356" y="223" width="30" height="21" rx="10" fill="#F3CDAE" stroke="#C99273" stroke-width="1.5"/>
<path d="M432 262q-14-16 0-32t0-32M456 270q-12-14 0-28t0-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`;
$('ownerArt').innerHTML=S.owner.image?`<img src="${esc(S.owner.image)}" alt="${esc(S.owner.name)}">`:ownerSvg();
const ownerImg=$('ownerArt').querySelector('img');if(ownerImg)ownerImg.addEventListener('error',()=>{$('ownerArt').innerHTML=ownerSvg()},{once:true});
$('ownerBio').innerHTML=`<p class="role">${esc(S.owner.role)}</p><h2>${esc(S.owner.name)}</h2><p>${esc(S.owner.bio)}</p>`;

const signSize=Math.min(40,Math.floor(300/Math.max(1,[...S.name].length)));
$('front').innerHTML=`<svg viewBox="0 0 520 380" role="img" aria-label="파란 차양이 있는 가게 앞모습">
<rect x="30" y="20" width="460" height="330" fill="#F1E6D2"/><rect x="30" y="20" width="460" height="330" fill="url(#drop)"/>
<rect x="100" y="34" width="320" height="56" rx="8" fill="#1C1A33"/><text x="260" y="${62+signSize*.36}" text-anchor="middle" font-size="${signSize}" fill="#FFE168" style="font-family:'Bagel Fat One','Malgun Gothic',sans-serif">${esc(S.name)}</text>
<rect x="56" y="150" width="258" height="180" fill="#BFE0F4" stroke="#24405C" stroke-width="8"/><path d="M80 326L150 154H186L116 326Z" fill="#fff" opacity=".45"/>
<path d="M66 190H304" stroke="#6E7C88" stroke-width="5"/>${[[82,'#FDFDFB'],[126,'#2F3A5C'],[170,'#D9534F'],[214,'#C8894A'],[258,'#3E7C68']].map(([x,f])=>`<path d="M${x+18} 190v10l-18 14l6 12l6-4v66h30v-66l6 4l6-12l-18-14z" fill="${f}" stroke="#24405C" stroke-width="1.5"/>`).join('')}
<rect x="342" y="150" width="120" height="200" fill="#2F6FA8" stroke="#24405C" stroke-width="6"/><rect x="360" y="170" width="84" height="100" fill="#BFE0F4"/><circle cx="356" cy="284" r="7" fill="#FFE168"/>
<path d="M44 104H476L496 148H24Z" fill="#2767B0"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${24+i*59} 148h59v8q-29 24-59 0z" fill="${i%2?'#2767B0':'#FFFFFF'}"/>`).join('')}<path d="M44 104H476L496 148H24Z" fill="url(#drop)"/>
<rect x="8" y="350" width="504" height="14" fill="#8C8173"/></svg>`;

syncRail();
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
document.body.dataset.d=themeId;
update(touched);
document.fonts?.ready.then(layout);
addEventListener('resize',layout);
if(list.length>1)requestAnimationFrame(()=>{view.scrollLeft=view.scrollWidth;arrows()});

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';saveForm()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);syncText()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
