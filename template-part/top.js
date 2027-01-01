{
const S=window.SHOP,$=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let hue=0,part=.62,goal=.62,busy=0;const cv=$('cv'),g=cv.getContext('2d');
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const strands=[...Array(1500)].map(()=>({u:Math.pow(rnd(),1.15),s:rnd()<.5?-1:1,l:rnd(),w:rnd()*6.28,k:rnd(),e:rnd()}));
const comb=()=>{const W=cv.clientWidth,H=cv.clientHeight,r=Math.min(devicePixelRatio||1,1.5);if(!W)return;if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
g.setTransform(r,0,0,r,0,0);const [h,s,l]=S.dyes[hue].tone;g.fillStyle=`hsl(${h} ${s}% ${l*.5}%)`;g.fillRect(0,0,W,H);
const px=part*W,cut=H*.46,far=Math.max(W*1.25,900),B=10,paths=[...Array(B)].map(()=>new Path2D()),N=18;
for(const q of strands){const y0=(q.u*1.5-.5)*cut,d=(1-q.u)*far*(.86+q.k*.28)+q.k*26,x0=px+q.s*2;let ox=x0,oy=y0;
for(let i=1;i<=N;i++){const t=i/N,m=1-t,x=m*m*m*x0+3*m*m*t*(px+q.s*d*.62)+3*m*t*t*(px+q.s*d)+t*t*t*(px+q.s*d*1.04)+Math.sin(t*7+q.w)*(4+t*12),y=m*m*m*y0+3*m*m*t*(y0-18+q.k*20)+3*m*t*t*(y0+d*.42+60)+t*t*t*(H+90);
const shine=Math.exp(-(((t-.3-q.e*.07)/.1)**2)),v=.12+q.l*.5+shine*.5-t*.12,b=Math.max(0,Math.min(B-1,Math.floor(v*B)));paths[b].moveTo(ox,oy);paths[b].lineTo(x,y);ox=x;oy=y}}
g.lineCap='round';paths.forEach((p,i)=>{g.lineWidth=i>6?1.3:2.4;g.strokeStyle=`hsl(${h+i*1.2} ${s}% ${Math.min(90,l*(.45+i*.17))}%)`;g.stroke(p)});
g.beginPath();g.moveTo(px-3,-5);g.quadraticCurveTo(px+5,cut*.5,px,cut);g.quadraticCurveTo(px-1,cut*.5,px+3,-5);g.fillStyle='#f0c3a2';g.fill()};
const move=()=>{busy=0;part+=(goal-part)*(calm?1:.2);comb();if(Math.abs(goal-part)>.001)busy=requestAnimationFrame(move)};
const go=p=>{goal=Math.max(.08,Math.min(.92,p));$('part').value=goal*100;if(!busy)busy=requestAnimationFrame(move)};
for(const n of ['pointermove','pointerdown'])cv.addEventListener(n,e=>go(e.offsetX/cv.clientWidth));$('part').oninput=e=>go(e.target.value/100);
new ResizeObserver(comb).observe(cv);
$('intro').textContent=S.intro;
$('dyes').innerHTML=S.dyes.map((d,i)=>`<button type="button" class="dye" data-dye="${i}" aria-label="${esc(d.name)}" title="${esc(d.name)}" style="--c:hsl(${d.tone[0]} ${d.tone[1]}% ${d.tone[2]}%)"></button>`).join('');
$('f-dye').innerHTML=['고르지 않음',...S.dyes.map(d=>d.name)].map(n=>`<option>${esc(n)}</option>`).join('');
const cheap=()=>{const least=(S.who==='men'?S.men.services:S.services).find(s=>s.name===S.dyeService);$('dyeWon').textContent=least?`${least.name} ${Math.min(...least.prices).toLocaleString('ko-KR')}원부터`:''};
const paint=id=>{hue=Math.max(0,S.dyes.findIndex(d=>d.id===id));const d=S.dyes[hue],[h,s,l]=d.tone,to=document.body.style;to.setProperty('--ink',d.deep);to.setProperty('--pop',`hsl(${h} ${s}% ${Math.min(l,33)}%)`);to.setProperty('--bg',`hsl(${h} ${Math.min(90,s+20)}% 87%)`);to.setProperty('--soft',`hsl(${h} ${s}% 93%)`);
$('dyeName').textContent=d.name;$('dyeAsk').textContent=`${d.name}${(d.name.charCodeAt(d.name.length-1)-44032)%28%28>0&&(d.name.charCodeAt(d.name.length-1)-44032)%28!==8?'으로':'로'} 예약 문의`;[...$('dyes').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===hue));comb()};
const dyes=$('dyes');let drag=null,skipClick=false;
const pickNearest=x=>{const btns=[...dyes.children];let best=0,dist=Infinity;for(let i=0;i<btns.length;i++){const r=btns[i].getBoundingClientRect(),d=Math.abs(x-(r.left+r.width/2));if(d<dist){dist=d;best=i}}if(best!==hue)window.paintShop(S.dyes[best].id)};
dyes.addEventListener('pointerdown',e=>{if(e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}});
dyes.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved){if(Math.abs(dx)<4||Math.abs(dx)<Math.abs(dy))return;drag.moved=true;try{dyes.setPointerCapture(e.pointerId)}catch{}}pickNearest(e.clientX)});
const endDrag=e=>{if(!drag||drag.id!==e.pointerId)return;if(drag.moved){skipClick=true;setTimeout(()=>{skipClick=false},0)}try{if(dyes.hasPointerCapture&&dyes.hasPointerCapture(e.pointerId))dyes.releasePointerCapture(e.pointerId)}catch{}drag=null};
dyes.addEventListener('pointerup',endDrag);
dyes.addEventListener('pointercancel',endDrag);
dyes.onclick=e=>{if(skipClick){skipClick=false;return}const b=e.target.closest('button');if(b)window.paintShop(S.dyes[b.dataset.dye].id)};
$('dyeAsk').onclick=()=>{$('f-dye').value=S.dyes[hue].name;window.Shop.job(S.dyeService)};
window.Top={paint,sync:cheap};
window.Art.front=name=>`<svg viewBox="0 0 640 620" role="img" aria-label="밤에 불을 켠 가게 앞모습"><path d="M-1800 560H1800V620H-1800Z" opacity=".28"/><path d="M40 86H600V560H40Z" style="fill:var(--ink)"/><path d="M24 70H616V98H24Z" fill="#fff6ec"/><path d="M76 122H564V218H76Z" style="fill:var(--bg)"/><text x="320" y="190" text-anchor="middle" font-size="68" style="fill:var(--ink);font-family:var(--big)">${name}</text>
<path d="M76 252H396V500H76Z" fill="#ffd993"/><path d="M76 252H396V276H76Z" fill="#fff" opacity=".5"/><path d="M166 252V300" stroke="#46352c" stroke-width="5"/><path d="M134 330Q136 300 166 300T198 330Z" fill="#46352c"/><circle cx="166" cy="334" r="11" fill="#fff"/><circle cx="296" cy="356" r="52" fill="#fff6ec" stroke="#46352c" stroke-width="10"/><path d="M182 384Q182 372 194 372H234Q246 372 246 384L242 448H258Q266 448 266 458V470H164V458Q164 448 172 448H186ZM208 470H222V490H240V500H190V490H208Z" fill="#46352c"/><path d="M280 470H390V482H280Z" fill="#46352c"/><path d="M306 440H318V470H306ZM326 428H342V470H326ZM352 446H366V470H352Z" style="fill:var(--pop)"/>
<path d="M64 500H408V516H64Z" fill="#fff6ec"/><path d="M430 252H564V560H430Z" style="fill:var(--pop)"/><path d="M430 252H564V560H430Z" fill="#fff" opacity=".12"/><path d="M450 274H544V430H450Z" fill="#ffd993"/><path d="M450 274H492L450 340Z" fill="#fff" opacity=".5"/><path d="M536 446H548V494H536Z" fill="#fff6ec"/><path d="M464 340H530V376H464Z" fill="#fff6ec"/><path d="M476 352H518M484 364H510" stroke="#46352c" stroke-width="4"/><path d="M416 560H580V576H416Z" fill="#fff6ec"/><path d="M92 516H132L126 560H98Z" fill="#fff6ec"/><path d="M112 516C92 500 88 470 98 452C110 470 114 490 112 516C112 490 122 468 138 462C142 486 130 506 112 516Z" fill="#7c8f5a"/></svg>`;
}
