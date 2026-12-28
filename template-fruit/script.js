{
const S=window.SHOP;
const $=id=>document.getElementById(id);
const won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const f=n=>Math.round(n*10)/10;

const radial=(id,stops,cx=.34,cy=.28,r=.8)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const linear=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;

const dots=(n,color,a,min,max,rx=82,ry=76)=>{let out='';for(let i=0;i<n;i++){const t=rnd()*6.283,d=Math.sqrt(rnd());out+=`<circle cx="${f(Math.cos(t)*d*rx)}" cy="${f(Math.sin(t)*d*ry+6)}" r="${f(min+rnd()*(max-min))}" fill="${color}" opacity="${a}"/>`}return out};
const leaf=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C14-32 52-40 82-24C66 8 26 18 0 0Z" fill="url(#leafG)"/><path d="M2-1C26-8 50-16 76-23M26-9l8-14M42-13l14 9M52-17l8-11" fill="none" stroke="#c4e59a" stroke-width="2" stroke-linecap="round"/></g>`;
const stem=d=>`<path d="${d}" fill="none" stroke="#5a3616" stroke-width="11" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#b08550" stroke-width="3" stroke-linecap="round" transform="translate(-2 -1)"/>`;
const gloss=(a=.75)=>`<ellipse cx="-42" cy="-40" rx="30" ry="19" transform="rotate(-38 -42 -40)" fill="url(#shine)" opacity="${a}"/><ellipse cx="-50" cy="-46" rx="9" ry="5" transform="rotate(-38 -50 -46)" fill="#fff" opacity="${a}"/>`;

const apple='M0-68C32-100 102-86 102-14C102 46 66 96 28 94C14 93 9 86 0 86C-9 86-14 93-28 94C-66 96-102 46-102-14C-102-86-32-100 0-68Z';
const pear='M0-80C46-94 104-58 102 4C100 62 56 96 0 96C-56 96-100 62-102 4C-104-58-46-94 0-80Z';
const peach='M0-70C34-102 100-74 100-6C100 56 50 90 8 102C4 104-2 104-8 101C-58 86-100 52-100-6C-100-74-34-102 0-70Z';

const art={
apple:l=>`<path d="${apple}" fill="url(#appleG)"/><g fill="none" stroke-linecap="round"><path d="M-62-48C-86 0-72 48-44 74M-30-62C-52-8-44 50-22 82M42-60C70-16 68 40 40 76" stroke="#8d0d16" stroke-width="7" opacity=".3"/><path d="M-8-60C-22-10-18 40-6 76M22-66C38-20 34 40 20 74" stroke="#ffb347" stroke-width="5" opacity=".34"/></g>${dots(46,'#ffe9b0',.6,1.2,3)}<path d="${apple}" fill="url(#under)"/><ellipse cx="0" cy="-65" rx="30" ry="11" fill="#6c0a10" opacity=".6"/>${gloss()}${stem('M0-64C-2-82 4-98 16-112')}${l?leaf(7,-86,-6,.92):''}`,
pear:l=>`<path d="${pear}" fill="url(#pearG)"/>${dots(150,'#8a5416',.55,1.3,3.4,90,80)}${dots(90,'#fff0b8',.7,.9,2.2,88,78)}<path d="${pear}" fill="url(#under)"/><ellipse cx="0" cy="-76" rx="27" ry="10" fill="#70440f" opacity=".62"/>${gloss(.5)}${stem('M0-74C0-92 6-106 14-120')}${l?leaf(5,-96,184,.6):''}`,
peach:l=>`<path d="${peach}" fill="url(#peachG)"/><ellipse cx="38" cy="6" rx="62" ry="80" fill="url(#blush)"/><ellipse cx="-56" cy="30" rx="44" ry="50" fill="url(#blush)" opacity=".55"/>${dots(70,'#a51f3b',.3,1,2.6,86,80)}${dots(60,'#fff6e6',.55,.8,1.6,88,82)}<path d="${peach}" fill="url(#under)"/><path d="M2-70C-26-30-24 46 6 100" fill="none" stroke="#b3304a" stroke-width="6" opacity=".55" stroke-linecap="round"/><path d="M9-66C-17-28-15 42 12 96" fill="none" stroke="#ffd9bd" stroke-width="4" opacity=".65" stroke-linecap="round"/><path d="${peach}" fill="none" stroke="#fff2e4" stroke-width="4" opacity=".45"/>${gloss(.5)}<ellipse cx="0" cy="-67" rx="22" ry="8" fill="#8e2433" opacity=".55"/>${stem('M0-66L5-88')}${l?leaf(4,-78,-12,1)+leaf(2,-76,198,.7):''}`,
grape:l=>{
const at=[[-30,-72],[14,-80],[52,-64],[-66,-46],[-20,-42],[26,-46],[70,-30],[-48,-12],[2,-14],[46,-6],[-74,6],[-24,18],[22,22],[64,26],[-50,42],[0,50],[42,56],[-24,76],[18,84],[-2,108],[-8,-62],[30,-18],[-26,2],[10,40]];
return `<path d="M-30-72C-72-46-86 10-52 48C-36 86-20 122 0 126C24 118 40 78 56 56C82 30 86-42 52-72C24-96-4-96-30-72Z" fill="#2c0d3a"/>${at.map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${(i*37)%50-25})"><ellipse rx="26" ry="28" fill="url(#grapeG)" stroke="#2a0b37" stroke-width="1.5"/><ellipse cx="6" cy="10" rx="16" ry="12" fill="#c4a6ea" opacity=".22"/><ellipse cx="-9" cy="-11" rx="7" ry="5" fill="#fff" opacity=".65" transform="rotate(-35 -9 -11)"/></g>`).join('')}${stem('M4-86C2-104 6-116 14-128M-22-108C-6-112 14-110 32-102')}${l?leaf(10,-100,-4,1.05):''}`}
};

const defs=`<defs>
${radial('appleG',[[0,'#ffd36a'],[.24,'#f7643a'],[.58,'#da1f25'],[1,'#8a0915']],.34,.28,.82)}
${radial('pearG',[[0,'#fff3bd'],[.34,'#f2c65c'],[.72,'#d99b32'],[1,'#9a6216']])}
${radial('peachG',[[0,'#fff0c4'],[.34,'#ffcf8c'],[.7,'#f98d6c'],[1,'#c9405a']])}
${radial('blush',[[0,'#e22f52',.85],[.55,'#e83b58',.45],[1,'#e83b58',0]],.5,.5,.5)}
${radial('grapeG',[[0,'#b890e0'],[.35,'#74409f'],[.75,'#4a1d6b'],[1,'#2e0f45']])}
${radial('under',[[0,'#3a0500',0],[.7,'#3a0500',0],[1,'#3a0500',.38]],.4,.34,.7)}
${radial('shine',[[0,'#fff',.95],[1,'#fff',0]],.5,.5,.5)}
${radial('soft',[[0,'#1c0d02',.6],[.6,'#1c0d02',.3],[1,'#1c0d02',0]],.5,.5,.5)}
${linear('leafG',[[0,'#2c6b1f'],[.5,'#4f9e2f'],[1,'#86c94a']],1,0)}
${S.fruits.map(x=>{seed=51;const draw=art[x.id]||art.apple,a=draw(true);seed=87;return `<g id="f-${x.id}">${a}</g><g id="f-${x.id}-b">${draw(false)}</g>`}).join('')}
</defs>`;

const state={...S.start_pick};
let shownName=S.name;
const fruitOf=()=>S.fruits.find(x=>x.id===state.fruit);
const countOf=()=>Math.round(fruitOf().count[state.thick?1:0]*state.size/3);

const shape={3:{W:450,D:160,H:108},5:{W:570,D:196,H:118},10:{W:730,D:236,H:126}};
const stage=$('stage');
stage.innerHTML=defs+`
<g id="table"></g>
<ellipse id="cast" fill="url(#soft)"/>
<g id="back"></g>
<g id="load"></g>
<g id="front"></g>`;

{
let t=`<rect x="-1500" y="392" width="3900" height="260" fill="var(--wood)"/>`;
[392,420,456,502].forEach((y,i)=>{t+=`<rect x="-1500" y="${y}" width="3900" height="3" fill="var(--wood2)"/><rect x="-1500" y="${y+3}" width="3900" height="2" fill="#fff" opacity=".28"/>`;for(let x=-600+i*97;x<1600;x+=330)t+=`<rect x="${x}" y="${y}" width="3" height="${[28,36,46,60][i]}" fill="var(--wood2)" opacity=".7"/>`});
for(let i=0;i<70;i++){const x=-500+rnd()*1900,y=398+rnd()*140,w=30+rnd()*90;t+=`<path d="M${f(x)} ${f(y)}q${f(w/2)} ${f(rnd()*6-3)} ${f(w)} 0" fill="none" stroke="var(--wood2)" stroke-width="1.6" opacity=".45"/>`}
$('table').innerHTML=t;
}

$('back').innerHTML=`
<path id="lid" fill="url(#kraftIn)" stroke="#8a5a2c" stroke-width="3" stroke-linejoin="round"/>
<path id="lidFlap" fill="#c9955a" stroke="#8a5a2c" stroke-width="2.5" stroke-linejoin="round"/>
<g id="lidLabel"><rect id="lidPlate" x="-118" y="-33" width="236" height="66" rx="8" fill="#fff9ea" stroke="#7a4b22" stroke-width="2"/><text id="lidName" y="-3" text-anchor="middle" font-family="Do Hyeon, Malgun Gothic" font-size="30" fill="#3f2410"></text><text id="lidSub" y="23" text-anchor="middle" font-family="IBM Plex Sans KR, Malgun Gothic" font-weight="700" font-size="17" fill="#3f2410"></text></g>
<path id="inside" fill="#80532c"/>
<path id="insideShade" fill="url(#insideG)"/>
<g id="straw"></g>`;
$('front').innerHTML=`
<path id="flapL" fill="url(#flapG)" stroke="#8a5a2c" stroke-width="2.5" stroke-linejoin="round"/>
<path id="flapR" fill="#b98247" stroke="#8a5a2c" stroke-width="2.5" stroke-linejoin="round"/>
<path id="wall" fill="url(#kraft)" stroke="#85552a" stroke-width="3" stroke-linejoin="round"/>
<path id="ribs" fill="none" stroke="#8a5a2c" stroke-width="1.5" opacity=".2"/>
<path id="rim" fill="none" stroke="#f0cd96" stroke-width="7" stroke-linecap="round"/>
<g id="print"><g id="mark"><circle r="33" fill="#fff6e2" stroke="#5c3414" stroke-width="3"/><use id="markFruit" transform="translate(0 5) scale(.23)"/></g><text id="wallName" font-family="Do Hyeon, Malgun Gothic" font-size="46" fill="#4a2a0e"></text><text id="wallOrigin" font-family="IBM Plex Sans KR, Malgun Gothic" font-weight="700" font-size="17" fill="#4a2a0e"></text></g>
<g id="weight"><rect x="-58" y="-30" width="116" height="60" rx="30" fill="#c62f1c"/><text id="kg" y="14" text-anchor="middle" font-family="Do Hyeon, Malgun Gothic" font-size="40" fill="#fff"></text></g>`;
stage.querySelector('defs').insertAdjacentHTML('beforeend',
linear('kraft',[[0,'#e3b477'],[.55,'#cf9a59'],[1,'#a87239']])+
linear('kraftIn',[[0,'#e8bf86'],[1,'#b98549']])+
linear('flapG',[[0,'#e6bb80'],[1,'#c48f52']],1,1)+
linear('insideG',[[0,'#2a1304',.7],[.45,'#2a1304',.2],[1,'#2a1304',.55]]));

const set=(id,a)=>{const e=$(id);for(const k in a)e.setAttribute(k,f(a[k]))};
const d=(id,v)=>$(id).setAttribute('d',v);
const P=pts=>'M'+pts.map(p=>p.map(f).join(' ')).join('L')+'Z';

const phone=matchMedia('(max-width:899px)');
function drawBox({W,D,H}){
const c=450,by=508,fy=by-H,ky=fy-D,h=W/2,k=W*.45,lh=136;
d('lid',P([[c-k,ky],[c-k+10,ky-lh],[c+k-10,ky-lh],[c+k,ky]]));
d('lidFlap',P([[c-k+10,ky-lh],[c-k+34,ky-lh-13],[c+k-34,ky-lh-13],[c+k-10,ky-lh]]));
$('lidLabel').setAttribute('transform',`translate(${c} ${f(ky-lh+40)})`);
d('inside',P([[c-h,fy],[c-k,ky],[c+k,ky],[c+h,fy]]));
d('insideShade',P([[c-h,fy],[c-k,ky],[c+k,ky],[c+h,fy]]));
d('flapL',P([[c-h,fy],[c-k,ky],[c-k-48,ky+22],[c-h-62,fy+30]]));
d('flapR',P([[c+h,fy],[c+k,ky],[c+k+48,ky+22],[c+h+62,fy+30]]));
d('wall',P([[c-h,fy],[c+h,fy],[c+h-12,by],[c-h+12,by]]));
let r='';for(let x=c-h+22;x<c+h-16;x+=13)r+=`M${f(x)} ${f(fy+8)}V${by-5}`;
d('ribs',r);
d('rim',`M${c-h+3} ${f(fy+1)}H${c+h-3}`);
if(phone.matches){const vw=660+(W-450)*216/280,top=ky-155;stage.setAttribute('viewBox',`${f(450-vw/2)} ${f(top)} ${f(vw)} ${f(548-top)}`);stage.setAttribute('preserveAspectRatio','xMidYMax meet')}else{stage.setAttribute('viewBox','0 -16 900 556');stage.setAttribute('preserveAspectRatio','xMidYMid meet')}
set('cast',{cx:c+16,cy:by-2,rx:h+86,ry:30});
$('print').setAttribute('transform',`translate(${f(c-h+34)} ${f(fy+H/2)})`);
$('weight').setAttribute('transform',`translate(${f(c+h-94)} ${f(fy+H/2)})`);
}
$('mark').setAttribute('transform','translate(30 0)');
$('wallName').setAttribute('x',74);$('wallName').setAttribute('y',9);
$('wallOrigin').setAttribute('x',75);$('wallOrigin').setAttribute('y',33);

const shapeOf=kg=>shape[kg]||shape[kg<4?3:kg<8?5:10];
let now={...shapeOf(state.size)},raf=0;
phone.addEventListener('change',()=>drawBox(now));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tween(to){
cancelAnimationFrame(raf);
const from={...now},t0=performance.now();
if(still){now={...to};drawBox(now);return}
const step=t=>{const p=Math.min(1,(t-t0)/380),e=1-Math.pow(1-p,3);for(const k in to)now[k]=from[k]+(to[k]-from[k])*e;drawBox(now);if(p<1)raf=requestAnimationFrame(step)};
raf=requestAnimationFrame(step);
}

function places(n){
const {W,D,H}=shapeOf(state.size),fy=508-H,ky=fy-D,grape=state.fruit==='grape';
let rows=1,best=1e9;
for(let R=1;R<=Math.min(7,n);R++){const C=Math.ceil(n/R),ratio=(W*.9/C)/(D/R),score=Math.abs(Math.log(ratio/1.75))+(C*R-n)*.04;if(score<best){best=score;rows=R}}
const r=Math.min(Math.sqrt(W*D/n)*(grape?.6:.69),96);
const out=[];let left=n;
for(let i=0;i<rows;i++){
const c=Math.ceil(left/(rows-i));left-=c;
const t=(i+.5)/rows,rw=W*(.9+.1*t)-20,full=Math.ceil(n/rows),cw=rw/full;
for(let j=0;j<c;j++){
const shift=c===full&&rows>1?(i%2?.1:-.1):0;
let x=450+(j-(c-1)/2+shift)*cw;
const edge=rw/2-r*.82;
x=Math.max(450-edge,Math.min(450+edge,x));
const k=i*13+j*7;
out.push({x,y:Math.max(ky+D*t-r*.3+((k%3)-1)*r*.07,ky-60+r*(grape?1.3:1.08)),r:r*(.95+.05*t)*(1+((k%5)-2)*.018),a:grape?[-38,30,-22,44,-48][k%5]:((k%7)-3)*8,flip:k%4===1&&!grape?-1:1});
}
}
return out;
}

const load=$('load'),pool=[];
function pack(changed){
const list=places(countOf());
list.forEach((p,i)=>{
let g=pool[i];
const born=!g;
if(born){g=pool[i]=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','fruit')}
g.style.transform=`translate(${f(p.x)}px,${f(p.y)}px)`;
if(born||changed||!g.isConnected){g.innerHTML=`<g style="animation-delay:${i*9}ms"><ellipse cx="14" cy="34" rx="126" ry="104" fill="url(#soft)"/><use href="#f-${state.fruit}${i%3===1?'':'-b'}"/></g>`}
const u=g.querySelector('use');
u.setAttribute('transform',`rotate(${p.a}) scale(${f(p.flip*p.r/10)/10} ${f(p.r/10)/10})`);
g.querySelector('ellipse').setAttribute('transform',`scale(${f(p.r/10)/10})`);
load.appendChild(g);
});
pool.slice(list.length).forEach(g=>g.remove());
const {W,D,H}=shapeOf(state.size),fy=508-H,ky=fy-D;
let s='';seed=99;
for(let i=0;i<state.size*26+80;i++){const t=rnd(),x=450+(rnd()-.5)*W*(.86+.1*t),y=ky+8+t*(D-6);s+=`<path d="M${f(x)} ${f(y)}q${f(rnd()*30-15)} ${f(rnd()*18-9)} ${f(rnd()*44-22)} ${f(rnd()*14-7)}" fill="none" stroke="${['#f6dfa6','#e5bd72','#fff0c6'][i%3]}" stroke-width="3" stroke-linecap="round"/>`}
$('straw').innerHTML=s;
}

const leafClump=(x,y,r,n)=>{let s=`<circle cx="${x}" cy="${y}" r="${r*.86}" fill="var(--leaf)"/>`;for(let i=0;i<n;i++){const t=rnd()*6.283,q=Math.sqrt(rnd())*r,px=x+Math.cos(t)*q,py=y+Math.sin(t)*q,lit=(px-x)+(py-y)<0;s+=`<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(r*.2)}" ry="${f(r*.11)}" transform="rotate(${f(rnd()*180)} ${f(px)} ${f(py)})" fill="var(${lit?'--leaf2':'--leaf'})"/>`}return s};
const tree=(x,y,s,fruit)=>{seed=Math.round(x*7+y)+11;let out=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="26" cy="4" rx="120" ry="18" fill="url(#gsoft)"/><path d="M-14 2C-8-30-10-60-16-90L-48-132L-36-136L-4-104L2-150L14-150L12-102L44-138L54-130L18-86C12-56 12-30 18 2Z" fill="#6d4a2c"/><path d="M4 2C8-40 4-80 12-102L18-86C12-56 12-30 18 2Z" fill="#4a2f18"/>`;
out+=leafClump(-62,-148,60,70)+leafClump(64,-150,62,70)+leafClump(0,-196,78,100)+leafClump(2,-136,56,60);
if(fruit)for(let i=0;i<15;i++){const t=rnd()*6.283,q=Math.sqrt(rnd()),px=Math.cos(t)*q*104,py=-166+Math.sin(t)*q*66;out+=`<circle cx="${f(px)}" cy="${f(py)}" r="9" fill="var(--treefruit)"/><circle cx="${f(px-3)}" cy="${f(py-3)}" r="3" fill="#fff" opacity=".55"/>`}
return out+'</g>'};

{
seed=31;
let s=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset=".62" style="stop-color:var(--sky2)"/></linearGradient>${radial('sunG',[[0,'#fffbe0',1],[.18,'#ffe58a',.9],[.45,'#ffe58a',.25],[1,'#ffe58a',0]],.5,.5,.5)}${radial('gsoft',[[0,'#0f2408',.45],[1,'#0f2408',0]],.5,.5,.5)}</defs><rect width="1360" height="736" fill="url(#sky)"/>`;
s+=`<g transform="translate(118 112)"><circle r="190" fill="url(#sunG)"/><circle r="44" fill="var(--sun)"/></g><g fill="#fff3c0" opacity=".13">${[8,28,50,74].map(a=>`<path d="M118 112L${f(118+Math.cos(a*Math.PI/180)*1100)} ${f(112+Math.sin(a*Math.PI/180)*1100)}L${f(118+Math.cos((a+8)*Math.PI/180)*1100)} ${f(112+Math.sin((a+8)*Math.PI/180)*1100)}Z"/>`).join('')}</g>`;
s+=`<g fill="var(--cloud)" opacity=".55"><path d="M760 96c6-30 52-34 66-12c22-22 66-8 62 20c30-2 40 30 12 34H750c-34-6-24-44 10-42Z"/><path d="M260 170c4-20 36-22 46-8c16-14 46-5 44 14c20-1 28 20 8 23H254c-24-4-17-30 6-29Z"/></g>`;
s+=`<path d="M0 320C150 262 300 270 450 312C600 250 760 244 930 300C1080 252 1230 258 1360 292V736H0Z" fill="var(--far)"/>`;
for(let x=20;x<1360;x+=46){const y=318+rnd()*22;s+=`<circle cx="${f(x+rnd()*20)}" cy="${f(y)}" r="${f(16+rnd()*10)}" fill="var(--mid)"/>`}
s+=`<path d="M0 352C220 326 420 350 660 342C900 334 1120 326 1360 350V736H0Z" fill="var(--grass)"/>`;
for(let i=-6;i<=6;i++)s+=`<path d="M${680+i*34} 348L${680+i*250-42} 736H${680+i*250+42}Z" fill="var(--far)" opacity=".35"/>`;
[[380,372,.34],[520,364,.28],[840,366,.3],[980,374,.36]].forEach(a=>s+=tree(...a,true));
s+=tree(235,424,.66,true)+tree(1100,428,.68,true)+tree(34,520,1.18,true)+tree(1322,520,1.2,true);
for(let i=0;i<260;i++){const x=rnd()*1360,y=380+rnd()*200;s+=`<path d="M${f(x)} ${f(y)}l-3-9m3 9l1-12m-1 12l5-8" stroke="var(--leaf)" stroke-width="1.6" fill="none"/>`;if(i%9===0)s+=`<circle cx="${f(x+14)}" cy="${f(y)}" r="3.5" fill="#fff6d8"/>`}
$('scene').innerHTML=s;
}
const treeColor={apple:'#e0322a',pear:'#e8b23e',peach:'#ff8f7c',grape:'#6a2f98'};

const mini=id=>`<svg viewBox="-120 -135 240 270" aria-hidden="true"><use href="#f-${id}"/></svg>`;
const MONTH=+new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',month:'numeric'}).format(new Date());
const inSeason=(x,m)=>m>=x.season[0]&&m<=x.season[1];
const sendWhen=x=>inSeason(x,MONTH)?'':`${MONTH>x.season[1]?'내년 ':''}${x.season[0]}월`;
const unitPrice=(x,size,thick)=>Math.round(x.price[size]*(thick?1+S.thickRate:1));
const band={apple:['#c62f1c','#fff'],pear:['#e9b443','#2e1e02'],peach:['#ffa592','#3d0f08'],grape:['#66308f','#fff']};
let touched=false,themed=false,themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
state.places=1;
const normalize=()=>{
if(!S.fruits.some(x=>x.id===state.fruit))state.fruit=S.fruits[0].id;
if(!S.sizes.includes(state.size))state.size=S.sizes[0];
state.boxes=Math.max(1,Math.min(S.maxBoxes,Math.round(state.boxes)||1));
if(state.many&&state.boxes<2)state.boxes=2;
state.places=state.many?Math.max(2,Math.min(state.boxes,state.places||2)):1;
};
const calc=()=>{
const fr=fruitOf(),goods=unitPrice(fr,state.size,state.thick)*state.boxes,fee=S.ship*(state.many?state.boxes:1);
return {fr,goods,fee,total:goods+fee,pick:`${fr.name} ${state.size}kg ${state.thick?'굵은 것':'보통'}`};
};
const make=(box,list,pick)=>{$(box).innerHTML=list.map(([v,h])=>`<button type="button" data-v="${v}">${h}</button>`).join('');$(box).addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(b.dataset.v)})};
const press=(box,v)=>$(box).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(v)));

const form=$('form'),KEY='fruit-ask',kinds=['과일 주문','선물 상자','여러 곳 보내기','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const KEY_P='fruit-plan';
const savePlan=()=>{if(!touched&&!themed)return;try{sessionStorage.setItem(KEY_P,JSON.stringify({state,themeId,touched,themed}))}catch{}};

const orderLine=()=>{
const {fr,fee,total,pick}=calc(),later=sendWhen(fr);
return `[주문 문의] ${pick} / ${state.boxes}상자 / 받는 곳 ${state.places}곳 / 합계 ${won(total)} (배송비 ${won(fee)} 포함)${later?` / ${later}에 발송`:''}`;
};
const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[주문 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderLine();
ta.value=stripped?`${line}\n\n${stripped}`:line;
const {fr,total}=calc();
$('f-fruit').value=fr.name;$('f-size').value=state.size+'kg';$('f-thick').value=state.thick?'굵은 것':'보통';$('f-boxes').value=state.boxes+'상자';$('f-places').value=state.places+'곳';$('f-won').value=won(total);
save();
};

function render(what){
normalize();
const {fr,goods,fee,total,pick}=calc(),n=countOf(),later=sendWhen(fr),[a,b]=fr.season;
press('fruits',state.fruit);press('sizes',state.size);press('thick',state.thick?1:0);press('dest',state.many?1:0);
$('pickName').textContent=pick;
$('per').textContent=`한 상자에 ${n}${fr.unit}쯤 듭니다`;
$('seasonText').textContent=later?`나오는 철은 ${a}~${b}월이라 ${later}에 보냅니다.`:`지금이 철입니다. 나오는 철은 ${a}~${b}월입니다.`;
$('months').innerHTML=Array.from({length:13-Math.min(6,a)},(_,i)=>Math.min(6,a)+i).map(m=>`<span class="${inSeason(fr,m)?'on':''}${m===MONTH?' now':''}">${m}월</span>`).join('');
$('months').setAttribute('aria-label',`나오는 철 ${a}월부터 ${b}월, 지금은 ${MONTH}월`);
$('boxes').textContent=state.boxes;
$('minus').disabled=state.boxes<=1;$('plus').disabled=state.boxes>=S.maxBoxes;
$('goods').textContent=won(goods);
$('feeLabel').textContent=state.many?`배송비 ${state.boxes}상자`:'배송비 한 곳';
$('fee').textContent=won(fee);
$('total').textContent=won(total);
$('places').textContent=state.places+'곳';
$('less').disabled=state.places<=1;$('add').disabled=state.boxes<2||state.places>=state.boxes;
$('placeNote').textContent=state.many?`상자 ${state.boxes}개를 ${state.places}곳으로 보냅니다. 배송비는 ${won(fee)}입니다.`:state.boxes<2?'상자를 두 개 이상 고르면 나눠 보낼 수 있습니다.':`지금은 한 곳입니다. 배송비는 ${won(fee)}입니다.`;
$('lidName').textContent=shownName;
const lidSize=Math.min(phone.matches?50:30,380/Math.max(1,shownName.length)),lidWide=Math.max(236,shownName.length*lidSize*.95+24);
$('lidName').style.fontSize=lidSize+'px';
$('lidPlate').setAttribute('width',lidWide);$('lidPlate').setAttribute('x',-lidWide/2);
$('lidSub').textContent=`${fr.name} · ${state.thick?'굵은 것':'보통'}`;
$('wallName').textContent=fr.name;
$('wallOrigin').textContent=S.origin;
$('markFruit').setAttribute('href',`#f-${state.fruit}`);
$('kg').textContent=state.size+'kg';
stage.setAttribute('aria-label',`뚜껑이 열린 ${fr.name} ${state.size}kg 상자. ${state.thick?'굵은':'보통'} ${fr.name} ${n}${fr.unit}이 담겨 있습니다.`);
document.body.style.setProperty('--treefruit',treeColor[state.fruit]||'#e0322a');
$('board').querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.f===state.fruit&&+e.dataset.s===state.size&&(e.dataset.t==='1')===state.thick));
$('summary').innerHTML=touched?`<p class="pickline"><b>${esc(pick)}</b><strong>${won(total)}</strong></p><p>${state.boxes}상자 · 받는 곳 ${state.places}곳 · 배송비 ${won(fee)}${later?` · ${later}에 발송`:''}</p>`:'<p>아직 고르신 것이 없습니다. 맨 위 상자나 가격표에서 고르면 여기에 적힙니다.</p>';
if(what){tween(shapeOf(state.size));pack(what==='fruit')}
}
const choose=(patch,what)=>{
const before=state.fruit,boxes=state.boxes;
Object.assign(state,patch);
touched=true;
render(state.fruit!==before?'fruit':what);
result.textContent='';
syncText();savePlan();
};

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
$('origin').textContent=S.origin;

make('tints',S.themes.map(t=>[t.id,'<i></i>']),v=>{themed=true;window.paintShop(v);savePlan()});
const tintColor={dawn:'linear-gradient(135deg,#d3ece9 50%,#17695a 50%)',noon:'linear-gradient(135deg,#86d3f4 50%,#2f8a35 50%)',dusk:'linear-gradient(135deg,#f59a5b 50%,#43285a 50%)'};
$('tints').querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-label',S.themes[i].name);b.title=S.themes[i].name;b.firstChild.style.background=tintColor[b.dataset.v]||tintColor.noon});
const paint=id=>{
themeId=S.themes.some(t=>t.id===id)?id:S.themes[0].id;
document.body.dataset.d=themeId;
press('tints',themeId);
};
window.paintShop=paint;
new MutationObserver(()=>{shownName=document.querySelector('.logo span').textContent.trim()||S.name;render()}).observe(document.querySelector('.logo span'),{characterData:true,childList:true,subtree:true});

make('fruits',S.fruits.map(x=>[x.id,mini(x.id)+`<span>${esc(x.name)}</span>`]),v=>{if(v!==state.fruit)choose({fruit:v})});
make('sizes',S.sizes.map(x=>[x,x+'kg']),v=>choose({size:+v},'size'));
make('thick',[[0,'보통'],[1,'굵은 것']],v=>choose({thick:v==='1'},'thick'));
make('dest',[[0,'한 곳'],[1,'여러 곳']],v=>choose({many:v==='1'},'count'));
const boxTo=n=>choose(n<2?{boxes:n,many:false}:{boxes:n});
$('minus').addEventListener('click',()=>boxTo(Math.max(1,state.boxes-1)));
$('plus').addEventListener('click',()=>boxTo(Math.min(S.maxBoxes,state.boxes+1)));
$('less').addEventListener('click',()=>choose(state.places<=2?{many:false}:{places:state.places-1}));
$('add').addEventListener('click',()=>choose(state.many?{places:state.places+1}:{many:true,places:2}));

$('board').innerHTML=`<div class="prow phead" aria-hidden="true"><span></span>${S.sizes.map(s=>`<span>${s}kg</span>`).join('')}</div>`+S.fruits.map(x=>`<div class="prow"><h3>${mini(x.id)}<span>${esc(x.name)}</span></h3>${S.sizes.map(s=>`<div class="cell"><em>${s}kg</em>${[0,1].map(t=>`<button type="button" data-f="${x.id}" data-s="${s}" data-t="${t}" aria-label="${esc(x.name)} ${s}kg ${t?'굵은 것':'보통'} ${won(unitPrice(x,s,t))}"><span>${t?'굵은 것':'보통'} <i>${Math.round(x.count[t]*s/3)}${x.unit}</i></span><b>${won(unitPrice(x,s,t))}</b></button>`).join('')}</div>`).join('')}</div>`).join('');
$('board').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;choose({fruit:b.dataset.f,size:+b.dataset.s,thick:b.dataset.t==='1'},'size');$('top').scrollIntoView()});

const months=Array.from({length:12},(_,i)=>i+1);
$('cal').innerHTML=`<i class="pickcol" id="pickcol"></i>`+months.map(m=>`<button type="button" data-m="${m}" style="grid-area:1/${m+1}" aria-label="${m}월${m===MONTH?', 이번 달':''}"${m===MONTH?' class="now"':''}>${m}<small>월</small></button>`).join('')+S.fruits.map((x,i)=>`<span class="fname" style="grid-area:${i+2}/1">${esc(x.name)}</span><span class="bar" style="grid-area:${i+2}/${x.season[0]+1}/auto/${x.season[1]+2};background:${(band[x.id]||band.apple)[0]};color:${(band[x.id]||band.apple)[1]}"><span>${x.season[0]}~${x.season[1]}월</span></span>`).join('')+`<span class="todaymark" style="grid-area:${S.fruits.length+2}/${MONTH+1}">지금</span>`;
const showMonth=m=>{
const list=S.fruits.filter(x=>inSeason(x,m));
$('cal').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));
$('pickcol').style.gridArea=`1/${m+1}/${S.fruits.length+2}`;
let next=m;
for(let i=1;!list.length&&i<12;i++){const k=(m-1+i)%12+1;if(S.fruits.some(x=>inSeason(x,k))){next=k;break}}
const shown=list.length?list:S.fruits.filter(x=>inSeason(x,next));
$('found').innerHTML=`<h3>${m}월${m===MONTH?' (지금)':''}</h3><p>${list.length?'받을 수 있는 과일입니다. 누르면 맨 위 상자에 담깁니다.':shown.length?`이 달에는 나오는 과일이 없습니다. 가장 먼저 나오는 것은 ${next}월입니다. 미리 골라 두시면 철에 보냅니다.`:'나오는 과일이 없습니다.'}</p><div>${shown.map(x=>`<button type="button" data-v="${x.id}">${mini(x.id)}<span>${esc(x.name)}</span></button>`).join('')}</div>`;
};
$('cal').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showMonth(+b.dataset.m)});
$('found').addEventListener('click',e=>{const b=e.target.closest('button');if(b){choose({fruit:b.dataset.v});$('top').scrollIntoView()}});

const icon={
pick:`<path d="M6 16C30 8 52 22 90 10" stroke="#7a5030" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 14C36 0 52 2 58 8C50 20 38 22 30 14Z" fill="#4f9d3a"/><path d="M48 18V34" stroke="#5a3616" stroke-width="3"/><circle cx="48" cy="54" r="22" fill="#da2a24"/><circle cx="40" cy="46" r="7" fill="#fff" opacity=".45"/><path d="M70 62L94 86M94 62L70 86" stroke="#5d6b73" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="88" r="7" fill="none" stroke="#c62f1c" stroke-width="5"/><circle cx="96" cy="88" r="7" fill="none" stroke="#c62f1c" stroke-width="5"/>`,
pack:`<ellipse cx="54" cy="94" rx="46" ry="6" fill="#000" opacity=".18"/><path d="M14 46L22 30H86L94 46Z" fill="#8a5a2c"/><circle cx="34" cy="42" r="13" fill="#da2a24"/><circle cx="55" cy="38" r="14" fill="#e9b443"/><circle cx="76" cy="42" r="13" fill="#da2a24"/><path d="M14 46H94L90 92H18Z" fill="#d6a366" stroke="#85552a" stroke-width="3"/><path d="M14 46L2 58L18 62Z M94 46L106 58L90 62Z" fill="#c48f52" stroke="#85552a" stroke-width="2"/>`,
send:`<ellipse cx="55" cy="90" rx="50" ry="5" fill="#000" opacity=".18"/><rect x="6" y="30" width="60" height="46" rx="4" fill="#d6a366" stroke="#85552a" stroke-width="3"/><path d="M28 30V50H44V30" fill="#f0d29c"/><path d="M68 44H88L102 60V76H68Z" fill="#2f7d5a"/><path d="M74 49H86L94 60H74Z" fill="#cfeaf6"/><circle cx="28" cy="80" r="11" fill="#2b2b2b"/><circle cx="28" cy="80" r="4" fill="#bbb"/><circle cx="86" cy="80" r="11" fill="#2b2b2b"/><circle cx="86" cy="80" r="4" fill="#bbb"/>`,
get:`<ellipse cx="55" cy="94" rx="48" ry="5" fill="#000" opacity=".18"/><path d="M16 48L55 16L94 48V92H16Z" fill="#fff6e0" stroke="#85552a" stroke-width="3"/><path d="M6 52L55 10L104 52" fill="none" stroke="#c62f1c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="28" y="56" width="22" height="36" fill="#8a5a2c"/><rect x="58" y="66" width="32" height="26" fill="#d6a366" stroke="#85552a" stroke-width="2.5"/><path d="M70 66V78H78V66" fill="#f0d29c"/>`};
$('route').innerHTML=S.days.map(x=>`<li><svg viewBox="0 0 110 100" aria-hidden="true">${icon[x.id]||icon.pack}</svg><b class="day">${esc(x.day)}<small>요일</small></b><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></li>`).join('');

$('keep').innerHTML=S.fruits.map(x=>`<li>${mini(x.id)}<div><h3>${esc(x.name)}</h3><p>${esc(x.keep)}</p></div></li>`).join('');
$('claim').innerHTML=`<h3>상한 과일이 있을 때</h3><p>${esc(S.claim.how)}</p><p class="tel"><a href="tel:${S.phone.replace(/[^\d+]/g,'')}">${esc(S.phone)}</a></p><h4>보상 기준</h4><p class="rule">${esc(S.claim.rule)}</p>`;

const blob=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const trunk=`<path d="M138 214C146 176 144 150 140 132L106 100L116 94L146 118L150 60L162 60L160 116L196 88L206 96L164 136C158 160 158 186 168 214Z" fill="#7a5030"/><path d="M158 214C152 180 154 150 160 124L164 136C158 160 158 186 168 214Z" fill="#553519"/>`;
const crown=(c1,c2)=>[[100,100,42,c1],[206,96,44,c1],[154,66,52,c1],[154,108,46,c1],[88,88,26,c2],[190,78,30,c2],[140,50,34,c2],[124,104,24,c2]].map(a=>blob(...a)).join('');
const ground=(sky,soil)=>`<rect width="300" height="240" fill="${sky}"/><path d="M0 190C80 170 190 176 300 188V240H0Z" fill="${soil}"/><ellipse cx="156" cy="214" rx="86" ry="10" fill="#000" opacity=".2"/>`;
const spots=[[84,96],[112,64],[150,40],[190,62],[224,98],[118,104],[154,80],[192,116],[92,70],[152,118],[206,84],[134,56]];
const yearArt={
prune:()=>ground('#dcebf2','#e8eef0')+trunk+`<path d="M110 100L84 70M106 100L72 108M196 90L218 58M204 92L238 92M152 64L136 30M160 62L184 28" stroke="#7a5030" stroke-width="7" stroke-linecap="round"/><g transform="translate(214 124) rotate(-24)"><path d="M0 0L42 -16M0 0L42 14" stroke="#66737b" stroke-width="7" stroke-linecap="round"/><path d="M0 0L-34 -18M0 0L-34 18" stroke="#c62f1c" stroke-width="9" stroke-linecap="round"/><circle r="5" fill="#333"/></g><path d="M62 206l40-8M76 218l34 4" stroke="#7a5030" stroke-width="5" stroke-linecap="round"/>`,
flower:()=>ground('#cdeefa','#9bcb62')+trunk+crown('#5da845','#8bcd62')+spots.map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cy="-8" rx="6" ry="9" fill="#fff" stroke="#f3a5bd" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#f2bd2d"/></g>`).join(''),
thin:()=>ground('#c4e8f7','#86bd4f')+trunk+crown('#347f31','#5da845')+spots.map(([x,y])=>blob(x,y,7,'#b9da4d')+blob(x+11,y+5,6,'#a4c93c')).join('')+`<path d="M258 190C238 176 224 150 214 132C208 124 218 118 226 128L240 146L238 116C238 106 250 106 252 118L262 150C272 166 276 180 270 190Z" fill="#f2c6a0" stroke="#c99368" stroke-width="2"/><path d="M252 186L276 180L292 240H262Z" fill="#2f7d5a"/>`,
harvest:()=>ground('#ffe1b0','#a5b04a')+trunk+crown('#3f7a2c','#679a38')+spots.map(([x,y])=>blob(x,y,12,'#d6261f')+blob(x-4,y-4,3.5,'#ffd9c8')).join('')+`<path d="M34 188H106L96 230H44Z" fill="#c48f52" stroke="#85552a" stroke-width="3"/><path d="M38 202H102M42 216H98" stroke="#85552a" stroke-width="2"/>${blob(52,184,13,'#d6261f')}${blob(76,180,14,'#c11d1c')}${blob(94,186,12,'#e0372a')}`};
const picture=(x,svg,alt)=>x.image?`<img src="${esc(x.image)}" alt="${esc(alt)}">`:svg;
const fallback=(box,list,draw)=>box.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{const i=+img.closest('[data-i]').dataset.i;img.parentElement.innerHTML=draw(list[i])},{once:true}));
const yearSvg=x=>`<svg viewBox="0 0 300 240" role="img" aria-label="${esc(x.name)} 그림">${(yearArt[x.id]||yearArt.harvest)()}</svg>`;
$('year').innerHTML=S.year.map((x,i)=>`<li data-i="${i}"><div class="pic">${picture(x,yearSvg(x),x.name)}</div><p class="term">${esc(x.when)}</p><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></li>`).join('');
fallback($('year'),S.year,yearSvg);
const farmerSvg=()=>`<svg viewBox="0 0 240 260" role="img" aria-label="사과 바구니를 든 과수원지기 그림"><rect width="240" height="260" fill="#bfe4f2"/><path d="M0 190C70 160 170 170 240 184V260H0Z" fill="#8cc055"/>${blob(30,120,38,'#3f8a37')}${blob(214,104,44,'#3f8a37')}${blob(30,108,8,'#d6261f')}${blob(208,92,8,'#d6261f')}${blob(228,124,8,'#d6261f')}<path d="M52 260C56 180 80 148 122 148C164 148 188 180 192 260Z" fill="#c95a33"/><path d="M88 176H156L166 260H78Z" fill="#3d5f86"/><path d="M94 150L90 180M150 150L154 180" stroke="#3d5f86" stroke-width="9"/><rect x="108" y="128" width="28" height="26" fill="#dba981"/><ellipse cx="122" cy="102" rx="34" ry="38" fill="#f0c6a3"/><circle cx="109" cy="104" r="4" fill="#3a2418"/><circle cx="135" cy="104" r="4" fill="#3a2418"/><path d="M110 120Q122 130 134 120" fill="none" stroke="#8a3b2a" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="122" cy="76" rx="68" ry="15" fill="#e8c163"/><path d="M90 76C90 36 154 36 154 76Z" fill="#f2d27c"/><path d="M90 70C108 78 136 78 154 70V76C136 84 108 84 90 76Z" fill="#c62f1c"/>${blob(96,206,17,'#d6261f')}${blob(124,200,18,'#c11d1c')}${blob(150,206,17,'#e0372a')}<path d="M70 210H176L164 250H82Z" fill="#c48f52" stroke="#85552a" stroke-width="3"/><path d="M74 224H172M78 238H168" stroke="#85552a" stroke-width="2"/>${blob(74,214,11,'#f0c6a3')}${blob(172,214,11,'#f0c6a3')}</svg>`;
$('portrait').innerHTML=picture(S.farmer,farmerSvg(),S.farmer.name);
const portraitImg=$('portrait').querySelector('img');
if(portraitImg)portraitImg.addEventListener('error',()=>{$('portrait').innerHTML=farmerSvg()},{once:true});
$('bio').innerHTML=`<p class="term">${esc(S.farmer.role)}</p><h3>${esc(S.farmer.name)}</h3><p>${esc(S.farmer.bio)}</p>`;
$('stall').innerHTML=`<svg viewBox="0 0 620 420" role="img" aria-label="과수원 앞 작은 직판대 그림"><rect width="620" height="420" rx="14" fill="#bfe4f2"/><path d="M0 250C150 200 320 230 620 210V420H0Z" fill="#8cc055"/>${[[54,190,52],[566,170,62],[500,212,36]].map(([x,y,r])=>`<rect x="${x-7}" y="${y}" width="14" height="${r+44}" fill="#7a5030"/>${blob(x,y,r,'#3f8a37')}${blob(x-r*.3,y-r*.3,r*.55,'#5da845')}${blob(x-12,y+8,8,'#d6261f')}${blob(x+18,y-14,8,'#d6261f')}${blob(x-4,y-28,8,'#d6261f')}`).join('')}<path d="M0 352H620V420H0Z" fill="#d9b181"/><ellipse cx="310" cy="360" rx="230" ry="16" fill="#000" opacity=".2"/><rect x="128" y="130" width="14" height="228" fill="#7a5030"/><rect x="478" y="130" width="14" height="228" fill="#7a5030"/><rect x="142" y="150" width="336" height="124" fill="#fff6e0"/><path d="M106 96H514L536 150H84Z" fill="#c62f1c"/>${[0,1,2,3,4,5].map(i=>`<path d="M${84+i*75.3} 150a37.6 22 0 0 0 75.3 0Z" fill="${i%2?'#fff6e0':'#c62f1c'}" stroke="#c62f1c" stroke-width="3"/>`).join('')}<rect x="196" y="188" width="228" height="48" rx="8" fill="#784823"/><text x="310" y="222" text-anchor="middle" font-family="Do Hyeon, Malgun Gothic" font-size="${Math.min(32,210/Math.max(1,S.name.length))}" fill="#fff6e0">${esc(S.name)}</text><rect x="112" y="274" width="396" height="18" fill="#99602f"/><rect x="128" y="292" width="364" height="66" fill="#b97c4e"/>${[[152,'#d6261f'],[270,'#e9b443'],[388,'#66308f']].map(([x,c])=>`${[14,42,66].map(d=>blob(x+d,270,16,c)+blob(x+d-5,264,4,'#fff')).join('')}<path d="M${x-4} 274H${x+84}L${x+76} 322H${x+4}Z" fill="#d6a366" stroke="#85552a" stroke-width="3"/>`).join('')}</svg>`;

let plan=null;
try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}
try{plan=JSON.parse(sessionStorage.getItem(KEY_P)||'null')}catch{}
if(plan){
touched=!!plan.touched;themed=!!plan.themed;
if(touched)Object.assign(state,plan.state);
if(themed)themeId=plan.themeId;
}
paint(themeId);
normalize();
now={...shapeOf(state.size)};
drawBox(now);
render();
pack(true);
showMonth(MONTH);
if(touched)syncText();

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);save()}));
$('order').addEventListener('click',()=>{if(state.many)setKind(kinds[2]);choose({})});
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
