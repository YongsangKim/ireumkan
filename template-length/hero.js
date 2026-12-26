{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,yOf=v=>280+v*4;
let at=66,names=[],pick=()=>{},ready=false;
const spot=i=>names.length<2?50:15+i*71/(names.length-1),near=v=>names.reduce((a,_,i)=>Math.abs(spot(i)-v)<Math.abs(spot(a)-v)?i:a,0);
const line='fill="none" stroke-linecap="round"',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const build=()=>{$('pic').innerHTML=`<svg viewBox="0 0 640 760" preserveAspectRatio="xMidYMax meet" role="img" aria-label="머리 뒷모습과 길이를 재는 자"><g transform="translate(0 -48)"><path d="M70 840V800C72 560 120 470 236 440H364C480 470 528 560 530 800V840Z" style="fill:var(--pop)"/><path d="M364 440C480 470 528 560 530 800V840H440V800C444 600 420 500 364 440Z" opacity=".22"/><path d="M250 220H350V396Q352 428 374 440Q300 492 226 440Q248 428 250 396Z" fill="#e9ae86"/></g><path d="M250 356H350V382Q300 408 250 382Z" opacity=".17"/><clipPath id="h-clip"><path id="h-skin" d="M192 200V262C180 254 176 272 180 292C183 312 190 322 197 318C202 344 226 364 262 370H338C374 364 398 344 403 318C410 322 417 312 420 292C424 272 420 254 408 262V200Z"/></clipPath><use href="#h-skin" fill="#e9ae86"/><path d="M186 276Q193 286 193 304M414 276Q407 286 407 304" fill="none" stroke="#b9744f" stroke-width="4" stroke-linecap="round"/><g clip-path="url(#h-clip)"><path d="M204 240H396V296C388 334 352 338 336 372L318 362L300 376L282 362L264 372C248 338 212 334 204 296Z" fill="#20130f" opacity=".5"/><path id="h-shade" opacity=".18"/></g>
<path id="h-fill" fill="#20130f"/><g id="h-line" ${line} stroke="#6b3d2c" stroke-width="3" opacity=".75"></g><path d="M198 176Q300 236 402 176" ${line} stroke="#c98a63" stroke-width="16" opacity=".5"/><path d="M300 70Q296 84 300 98" stroke="#e9ae86" stroke-width="4" fill="none"/><g id="h-bits"></g>
<path d="M496 250H552V700H496Z" fill="#fff"/><path d="${[...Array(43)].map((_,i)=>`M${i%5?528:512} ${268+i*10}H552`).join('')}" stroke="#1c1410" stroke-width="3"/><g id="h-names"></g><path id="h-mark" stroke="#1c1410" stroke-width="4" stroke-dasharray="4 9" stroke-linecap="round"/><g id="h-knob"><circle r="19" fill="#1c1410"/><path d="M-7-4 0-11 7-4M-7 4 0 11 7 4" fill="none" stroke-width="3" style="stroke:var(--bg)"/></g><path class="grip" d="M480 230H640V720H480Z" fill="transparent"/></svg>`;ready=true};
const paint=()=>{const y=yOf(at),w=122+at*.34,n=26,tier=near(at);let edge='';for(let i=0;i<=n;i++){const x=300+w-2*w*i/n;edge+=`Q${(x+w/n).toFixed(1)} ${(y+[9,20,5,14,24][i%5]).toFixed(1)} ${x.toFixed(1)} ${(y-(i%n?2:16)).toFixed(1)}`}
$('h-fill').setAttribute('d',`M300 70C396 70 428 150 424 236L${300+w} ${y-16}${edge}L176 236C172 150 204 70 300 70Z`);$('h-shade').setAttribute('d',`M160 ${y-24}H440V${y+8}Q300 ${y+34} 160 ${y+8}Z`);
$('h-line').innerHTML=[...Array(17)].map((_,i)=>{const k=(i-8)/8;return `<path d="M${300+k*20} 96C${300+k*120} 130 ${300+k*113} 210 ${300+k*(w-10)} ${y-14}"/>`}).join('');
$('h-mark').setAttribute('d',`M${270+w} ${y}H596`);$('h-knob').setAttribute('transform',`translate(596 ${y})`);
$('h-names').innerHTML=names.map((s,i)=>{const p=yOf(spot(i)),gap=p-y;return `<text x="564" y="${p+(Math.abs(gap)<32?(gap<0?-26:44)-gap*.4:7)}"${i===tier?' class="on"':''}>${esc(s)}</text>`}).join('');$('len').value=at};
const bits=(from,to)=>{if(calm||from-to<1.5||$('h-bits').childElementCount>30)return;const w=122+to*.34;for(let i=0;i<Math.min(6,Math.ceil((from-to)/2));i++){const p=document.createElementNS('http://www.w3.org/2000/svg','path'),x=300-w+Math.random()*w*2,y=yOf(to)+4;p.setAttribute('d',`M${x} ${y}q${Math.random()*16-8} 10 ${Math.random()*8-4} ${18+Math.random()*14}`);p.setAttribute('class','bit');p.style.setProperty('--x',Math.random()*90-45+'px');p.style.setProperty('--r',Math.random()*220-110+'deg');p.onanimationend=()=>p.remove();$('h-bits').append(p)}};
let mark=at;const set=v=>{v=Math.max(0,Math.min(100,v));if(v>mark)mark=v;else if(mark-v>1.5){bits(mark,v);mark=v}at=v;paint();pick(near(at))};
const start=(list,tier,onPick)=>{names=list;pick=onPick;if(!ready){build();
const go=e=>set((new DOMPoint(e.clientX,e.clientY).matrixTransform($('h-line').getScreenCTM().inverse()).y-280)/4);
$('pic').addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!e.target.closest('.grip'))return;$('pic').setPointerCapture(e.pointerId);go(e)});
$('pic').addEventListener('pointermove',e=>{if($('pic').hasPointerCapture(e.pointerId))go(e)});$('len').oninput=e=>set(+e.target.value)}
at=mark=spot(tier);paint()};
const show=tier=>{if(near(at)!==tier){at=mark=spot(tier);paint()}};
window.Hero={start,show};
}
