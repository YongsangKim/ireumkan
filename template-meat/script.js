{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gramText=g=>g.toLocaleString('ko-KR')+'g';
const gramHtml=g=>g.toLocaleString('ko-KR')+'<small>g</small>';
const f1=n=>Math.round(n*10)/10;

const rand=seed=>{let a=seed*9301+49297;return()=>{a=(a*9301+49297)%233280;return a/233280}};

const LOOK={
belly:{top:'#E0707A',deep:'#B9434F',side:'#A9404A',w:168,h:64},
neck:{top:'#CF5762',deep:'#A8333F',side:'#8F2F39',w:122,h:92},
shoulder:{top:'#D0636A',deep:'#A63E48',side:'#8E343D',w:128,h:86},
sirloin:{top:'#B52D3C',deep:'#861A28',side:'#6E1621',w:142,h:92},
brisket:{top:'#982533',deep:'#6B1420',side:'#57101A',w:156,h:80},
bulgogi:{top:'#C23A4A',deep:'#8E1F30',side:'#7A1B29',w:138,h:80}
};
const FAT='#FBEADB',FAT2='#EBCDBB';

let uid=0;

const blob=(w,h,r,jit=.09)=>{
const n=12,p=[];
for(let i=0;i<n;i++){
const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),k=1+(r()-.5)*jit*2;
p.push([f1(Math.sign(c)*Math.abs(c)**.72*w/2*k),f1(Math.sign(s)*Math.abs(s)**.72*h/2*k)]);
}
let d='';
for(let i=0;i<n;i++){
const a=p[i],b=p[(i+1)%n],mx=f1((a[0]+b[0])/2),my=f1((a[1]+b[1])/2);
if(!i){const z=p[n-1];d=`M${f1((z[0]+a[0])/2)} ${f1((z[1]+a[1])/2)}`}
d+=`Q${a[0]} ${a[1]} ${mx} ${my}`;
}
return d+'Z';
};

const wave=(x0,x1,y,amp,r)=>{
let d=`M${f1(x0)} ${f1(y)}`;
const n=4,st=(x1-x0)/n;
for(let i=0;i<n;i++)d+=`Q${f1(x0+st*(i+.5))} ${f1(y+(i%2?amp:-amp)*(.5+r()))} ${f1(x0+st*(i+1))} ${f1(y+(r()-.5)*amp)}`;
return d;
};

const texture=(look,w,h,r)=>{
const x=-w/2,y=-h/2;
let o='';
const line=(d,c,sw,op=1)=>o+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${f1(sw)}" stroke-linecap="round" opacity="${op}"/>`;
if(look==='belly'){
line(wave(x,x+w,y+h*.1,h*.04,r),FAT,h*.2);
line(wave(x,x+w,y+h*.34,h*.09,r),FAT,h*.09);
line(wave(x,x+w,y+h*.47,h*.07,r),'#F4B6B4',h*.06);
line(wave(x,x+w,y+h*.64,h*.1,r),FAT,h*.14);
line(wave(x,x+w,y+h*.8,h*.05,r),'#B9434F',h*.07);
line(wave(x,x+w,y+h*.94,h*.04,r),FAT2,h*.11);
}else if(look==='neck'){
for(let i=0;i<9;i++){
const cx=x+w*(.1+r()*.75),cy=y+h*(.12+r()*.76),dx=w*(.1+r()*.18),dy=(r()-.5)*h*.34;
line(`M${f1(cx)} ${f1(cy)}q${f1(dx*.4)} ${f1(dy*1.3)} ${f1(dx)} ${f1(dy*.4)}t${f1(dx*.6)} ${f1(-dy*.5)}`,i%3?FAT:'#F3B9B4',1.8+r()*3.6,.95);
}
o+=`<path d="${blob(w*.3,h*.2,r,.3)}" transform="translate(${f1(w*.04)} ${f1(h*.04)})" fill="${FAT}"/>`;
line(wave(x,x+w,y+h*.02,h*.03,r),FAT2,h*.14);
}else if(look==='shoulder'){
o+=`<ellipse cx="${f1(-w*.14)}" cy="${f1(h*.1)}" rx="${f1(w*.25)}" ry="${f1(h*.27)}" fill="#AE404B"/>`;
line(wave(x,x+w,y+h*.08,h*.03,r),FAT,h*.3);
line(wave(x,x+w,y+h*.24,h*.04,r),'#F2B4AE',h*.05);
line(`M${f1(w*.12)} ${f1(-h*.2)}q${f1(-w*.1)} ${f1(h*.3)} ${f1(w*.1)} ${f1(h*.66)}`,FAT,3.4);
line(`M${f1(w*.14)} ${f1(h*.05)}q${f1(w*.16)} ${f1(h*.04)} ${f1(w*.3)} ${f1(-h*.06)}`,FAT2,2.6);
}else if(look==='sirloin'){
for(let i=0;i<62;i++){
const cx=x+w*r(),cy=y+h*r(),l=3+r()*9;
line(`M${f1(cx)} ${f1(cy)}q${f1(l*.5)} ${f1((r()-.5)*9)} ${f1(l)} ${f1((r()-.5)*7)}`,FAT,.8+r()*2,.9);
}
line(`M${f1(-w*.22)} ${f1(-h*.08)}q${f1(w*.14)} ${f1(-h*.2)} ${f1(w*.3)} ${f1(h*.04)}t${f1(w*.2)} ${f1(h*.18)}`,FAT,5.5);
line(wave(x,x+w,y+h*.05,h*.04,r),FAT,h*.2);
}else if(look==='brisket'){
for(let i=0;i<11;i++)line(wave(x,x+w,y+h*(i+.5)/11+(r()-.5)*4,h*.025,r),i%2?'#C25560':'#701622',1.6+r()*1.6);
line(wave(x,x+w*.92,y+h*.3,h*.06,r),FAT,h*.085);
line(wave(x+w*.14,x+w,y+h*.66,h*.07,r),FAT,h*.065);
line(wave(x,x+w,y+h*.97,h*.03,r),FAT2,h*.14);
}else{
for(let i=0;i<30;i++){
const cx=x+w*r(),cy=y+h*r(),l=4+r()*14;
line(`M${f1(cx)} ${f1(cy)}q${f1(l*.5)} ${f1((r()-.5)*10)} ${f1(l)} ${f1((r()-.5)*6)}`,i%4?'#F6C7C0':FAT,.9+r()*2.2,.9);
}
line(wave(x,x+w,y+h*.55,h*.14,r),FAT,3.2);
}
return o;
};

const face=(look,d,w,h,r)=>{
const id='c'+(++uid),L=LOOK[look];
return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${L.top}"/><g clip-path="url(#${id})">${texture(look,w,h,r)}<ellipse cx="${f1(-w*.18)}" cy="${f1(-h*.2)}" rx="${f1(w*.3)}" ry="${f1(h*.17)}" fill="#fff" opacity=".17"/><path d="${d}" fill="none" stroke="${L.deep}" stroke-width="5" opacity=".45"/></g>`;
};

const slab=(look,seed,x,y,rot,k,t)=>{
const L=LOOK[look],r=rand(seed),w=L.w*k,h=L.h*k,d=blob(w,h,r);
const tf=dy=>`transform="translate(${f1(x)} ${f1(y+dy)}) scale(1 .6) rotate(${rot})"`;
let side='';
for(let i=t;i>0;i-=2)side+=`<path d="${d}" ${tf(i)} fill="${(look==='belly'&&(i>t*.3&&i<t*.62))?FAT2:L.side}"/>`;
return `<ellipse cx="${f1(x+4)}" cy="${f1(y+t+4)}" rx="${f1(w*.5)}" ry="${f1(h*.32)}" fill="#3A0D10" opacity=".2"/>${side}<g ${tf(0)}>${face(look,d,w,h,r)}<path d="${d}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".3"/></g>`;
};

const curl=(look,seed,x,y,rot)=>{
const L=LOOK[look],r=rand(seed),w=108,h=56;
const a=3+r()*6;
const d=`M${-w/2} ${-h*.3}C${-w*.3} ${f1(-h*.5-a)} ${-w*.08} ${f1(-h*.5+a)} ${w*.12} ${-h*.42}S${w*.42} ${f1(-h*.5-a*.6)} ${w/2} ${-h*.2}Q${w*.56} ${h*.12} ${w*.46} ${h*.34}C${w*.28} ${f1(h*.5+a)} ${w*.06} ${f1(h*.5-a)} ${-w*.14} ${h*.42}S${-w*.4} ${f1(h*.5+a*.7)} ${-w*.5} ${h*.2}Q${-w*.56} ${-h*.06} ${-w/2} ${-h*.3}Z`;
const tf=dy=>`transform="translate(${f1(x)} ${f1(y+dy)}) scale(1 .66) rotate(${rot})"`;
return `<path d="${d}" ${tf(8)} fill="#3A0D10" opacity=".22"/><path d="${d}" ${tf(4)} fill="${L.side}"/><g ${tf(0)}>${face(look,d,w,h,r)}<path d="M${-w*.42} ${h*.02}C${-w*.2} ${-h*.3} ${w*.02} ${h*.28} ${w*.2} ${-h*.02}S${w*.4} ${-h*.1} ${w*.45} ${h*.04}" fill="none" stroke="${L.deep}" stroke-width="5" opacity=".45" stroke-linecap="round"/><path d="M${-w*.42} ${-h*.06}C${-w*.2} ${-h*.4} ${w*.02} ${h*.18} ${w*.2} ${-h*.1}S${w*.4} ${-h*.18} ${w*.45} ${-h*.04}" fill="none" stroke="#FFD9D4" stroke-width="3" opacity=".8" stroke-linecap="round"/></g>`;
};

const cube=(look,seed,x,y)=>{
const L=LOOK[look],r=rand(seed);
const j=()=>f1((r()-.5)*5);
const a=[-21+j(),-8+j()],b=[2+j(),-18+j()],c=[22+j(),-6+j()],e=[-1+j(),5+j()],h=21;
const P=p=>p.join(' '),D=p=>`${p[0]} ${f1(p[1]+h)}`;
const top=`M${P(a)}Q${f1((a[0]+b[0])/2-2)} ${f1((a[1]+b[1])/2-3)} ${P(b)}Q${f1((b[0]+c[0])/2+2)} ${f1((b[1]+c[1])/2-3)} ${P(c)}L${P(e)}Z`;
return `<g transform="translate(${f1(x)} ${f1(y)})"><ellipse cx="3" cy="${h+3}" rx="24" ry="9" fill="#3A0D10" opacity=".24"/><path d="M${P(a)}L${P(e)}L${D(e)}Q${f1(a[0]+6)} ${f1(a[1]+h+7)} ${D(a)}Z" fill="${L.deep}"/><path d="M${P(e)}L${P(c)}L${D(c)}Q${f1(c[0]-8)} ${f1(c[1]+h+8)} ${D(e)}Z" fill="${L.side}"/><path d="M${P([a[0]+2,f1(a[1]+9)])}L${P([e[0]-3,f1(e[1]+9)])}M${P([e[0]+4,f1(e[1]+12)])}L${P([c[0]-3,f1(c[1]+10)])}" stroke="${FAT}" stroke-width="${look==='belly'?5:2.4}" stroke-linecap="round" fill="none" opacity=".9"/>${face(look,top,46,26,r)}<path d="M${P(a)}L${P(e)}L${P(c)}" fill="none" stroke="#fff" stroke-width="1.3" opacity=".35"/></g>`;
};

const block=(look,seed,x,y)=>{
const L=LOOK[look],r=rand(seed),id='c'+(++uid);
const body='M-112 -34Q-96 -56 -54 -54Q0 -46 64 -52L78 56Q10 66 -50 58Q-104 60 -122 34Q-134 4 -112 -34Z';
const end=blob(92,110,r,.08);
const lines=look==='belly'?[[-22,11],[2,6],[20,12],[40,6]]:look==='brisket'?[[-24,5],[-6,3],[14,6],[36,4]]:look==='sirloin'?[[-8,3],[30,2.4]]:[[-12,6],[24,4]];
const streak=lines.map(([ly,lw])=>`<path d="${wave(-136,86,ly,5,r)}" fill="none" stroke="${FAT}" stroke-width="${lw}" stroke-linecap="round"/>`).join('');
let marb='';
for(let i=0;i<(look==='belly'?0:44);i++){const cx=-122+190*r(),cy=-40+r()*94;marb+=`<path d="M${f1(cx)} ${f1(cy)}q5 ${f1((r()-.5)*9)} ${f1(5+r()*10)} ${f1((r()-.5)*6)}" fill="none" stroke="${FAT}" stroke-width="${f1(.7+r()*1.8)}" stroke-linecap="round" opacity=".85"/>`}
const cap=look==='brisket'||look==='bulgogi'?'':`<path d="M-108 -34Q-94 -50 -54 -48Q0 -40 66 -46" fill="none" stroke="${FAT}" stroke-width="16" stroke-linecap="round"/><path d="M-100 -40Q-80 -49 -50 -48Q0 -42 56 -47" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
return `<g transform="translate(${x} ${y})"><ellipse cx="4" cy="56" rx="150" ry="20" fill="#3A0D10" opacity=".22"/><g transform="translate(-10 0)"><clipPath id="${id}"><path d="${body}"/></clipPath><path d="${body}" fill="${L.deep}"/><g clip-path="url(#${id})">${streak}${marb}<path d="M-140 22Q-30 44 90 30V80H-140Z" fill="#23040A" opacity=".3"/><path d="M-118 -12Q-60 -32 30 -24" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".2"/></g>${cap}<g transform="translate(70 2) rotate(-6)">${face(look,end,92,110,r)}<path d="${end}" fill="none" stroke="${look==='brisket'||look==='bulgogi'?L.side:FAT}" stroke-width="5"/><path d="${end}" fill="none" stroke="${L.side}" stroke-width="1.5"/></g></g>${slab(look,seed+5,120,38,16,.62,9)}</g>`;
};

const SLAB=[[240,170,-6],[158,158,16],[322,160,-18],[212,184,8],[296,182,-8],[176,142,-12],[300,140,12],[238,146,-20],[206,120,10],[272,112,-6]];
const THIN=(()=>{
const rows=[[176,[240,178,302,144,336]],[190,[210,272]],[156,[212,270,160,322]],[166,[242]],[136,[240,190,292]],[116,[214,268]],[100,[244]],[146,[140,340]]];
const out=[];
rows.forEach(([y,xs])=>xs.forEach(x=>out.push([x,y])));
return out.slice(0,20);
})();
const CUBE=(()=>{
const rows=[[[240,206,274,172,308,138,342],158],[[223,257,189,291,155,325],176],[[240,206,274,172,308],134],[[223,257,189,291],150],[[232,200,268],110],[[216,252,184],126],[[238,206],88],[[240,272],102]];
const out=[];
rows.forEach(([xs,y])=>xs.forEach(x=>out.push([x,y])));
return out.slice(0,32);
})();

const countFor=(method,g)=>method==='soup'?Math.round(g/62.5):method==='thin'?Math.round(g/100):Math.max(1,Math.round(g/200));

const meat=(cut,method)=>{
const look=cut.look,seed=S.cuts.indexOf(cut)*97+11;
if(method==='block')return `<g id="blk">${block(look,seed,0,0)}</g>`;
const spots=method==='soup'?CUBE:method==='thin'?THIN:SLAB;
return spots.map((p,i)=>({p,i})).sort((a,b)=>a.p[1]-b.p[1]).map(({p,i})=>{
const rot=method==='thin'?((i*47)%50)-25:p[2];
const art=method==='soup'?cube(look,seed+i,p[0],p[1]-8):method==='thin'?curl(look,seed+i,p[0],p[1],rot):slab(look,seed+i,240+(p[0]-240)*1.06,p[1]-6,p[2],look==='belly'?1.06:1.12,13);
return `<g class="pc" data-k="${i}">${art}</g>`;
}).join('');
};

const ANG=g=>-135+g/S.maxGram*270;
const polar=(a,r)=>[f1(Math.sin(a*Math.PI/180)*r),f1(-Math.cos(a*Math.PI/180)*r)];
const dial=()=>{
let o='';
for(let g=0;g<=S.maxGram;g+=50){
const big=g%200===0,mid=g%100===0,a=ANG(g),p=polar(a,121),q=polar(a,big?106:mid?111:115);
o+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#2A1D1B" stroke-width="${big?3.4:mid?2:1}"/>`;
}
return o;
};
const dialNums=()=>{
let o='';
for(let g=0;g<=S.maxGram;g+=400){const t=polar(ANG(g),77);o+=`<text class="num" data-g="${g}" x="${t[0]}" y="${t[1]+7}" text-anchor="middle">${g.toLocaleString('ko-KR')}</text>`}
return o;
};

const scaleSvg=()=>`<svg viewBox="0 30 480 512" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
<defs>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDFEFE"/><stop offset=".35" stop-color="#B9C0C4"/><stop offset=".55" stop-color="#EEF1F2"/><stop offset="1" stop-color="#8E979D"/></linearGradient>
<linearGradient id="rim" x1="0" x2="1"><stop offset="0" stop-color="#6D767C"/><stop offset=".2" stop-color="#E7EBED"/><stop offset=".5" stop-color="#99A1A6"/><stop offset=".8" stop-color="#F2F4F5"/><stop offset="1" stop-color="#5F686E"/></linearGradient>
<linearGradient id="enamel" x1="0" y1="0" x2="1" y2=".9"><stop offset="0" style="stop-color:var(--body1)"/><stop offset=".55" style="stop-color:var(--body2)"/><stop offset="1" style="stop-color:var(--body3)"/></linearGradient>
<radialGradient id="dialg" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="#FFFEFA"/><stop offset="1" stop-color="#EFE5D3"/></radialGradient>
</defs>
<ellipse cx="250" cy="535" rx="190" ry="13" fill="#1a0505" opacity=".34"/>
<rect x="118" y="522" width="40" height="14" rx="5" fill="#2A2221"/><rect x="322" y="522" width="40" height="14" rx="5" fill="#2A2221"/>
<path d="M150 450H330L378 508Q386 528 364 528H116Q94 528 102 508Z" fill="url(#enamel)"/>
<path d="M104 512Q100 527 116 528H364Q382 527 376 512Z" fill="#000" opacity=".25"/>
<path d="M150 462L122 505" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>
<rect x="212" y="190" width="56" height="42" fill="url(#rim)"/><rect x="198" y="214" width="84" height="14" rx="5" fill="url(#rim)"/>
<circle cx="240" cy="368" r="150" fill="url(#enamel)"/>
<circle cx="240" cy="368" r="149" fill="none" stroke="#000" stroke-width="2" opacity=".25"/>
<path d="M118 326A130 130 0 0 1 198 240" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/>
<circle cx="240" cy="368" r="135" fill="url(#steel)"/>
<circle cx="240" cy="368" r="126" fill="url(#dialg)"/>
<g transform="translate(240 368)">${dial()}
<g id="needle"><path d="M4 9L-3 -108L0 -116L3 -108Z" fill="#3A0D0D" opacity=".18" transform="translate(5 6)"/><path d="M-5 4L-1.6 -108L0 -117L1.6 -108L5 4L4 30H-4Z" style="fill:var(--needle)"/><circle cy="28" r="9" style="fill:var(--needle)"/></g>
${dialNums()}
<text y="-26" text-anchor="middle" class="unit">그램 g</text>
<rect class="readbox" x="-46" y="76" width="92" height="35" rx="7" fill="#2A1D1B"/>
<text id="readout" y="101" text-anchor="middle" class="read"></text>
<circle r="14" fill="url(#steel)" stroke="#6D767C"/><circle r="5" fill="#8A6A2F"/>
<path d="M-112 -30A116 116 0 0 1 -30 -112" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>
</g>
<path d="M30 180V192A210 40 0 0 0 450 192V180Z" fill="url(#rim)"/>
<ellipse cx="240" cy="180" rx="210" ry="40" fill="url(#steel)" stroke="#F8FAFA" stroke-width="2"/>
<ellipse cx="240" cy="181" rx="194" ry="33" fill="none" stroke="#7D868C" stroke-width="2" opacity=".55"/>
<path d="M88 163Q238 144 394 160L420 196Q250 218 62 198Z" fill="#FFF6E6"/>
<path d="M62 198Q250 218 420 196L419 200Q250 223 63 202Z" fill="#D9C6A8"/>
<path d="M394 160L420 196L396 190Z" fill="#EADBC0"/>
<g id="meat"></g>
</svg>`;

const leaf=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0Q14 -22 44 -12L40 -7L52 -6L46 0L54 6L40 8L44 13Q16 22 0 0Z" fill="#3F7D3A"/><path d="M4 0Q24 -3 46 1" stroke="#9CCB7E" stroke-width="1.6" fill="none"/></g>`;

const trayArt=(cut,i)=>{
const look=cut.look,seed=i*53+7;
let m='';
if(look==='bulgogi')m=[[68,50,-14],[124,48,12],[96,68,-4],[66,78,10],[132,76,-12],[100,48,20]].sort((a,b)=>a[1]-b[1]).map((p,n)=>curl(look,seed+n,p[0],p[1],p[2])).join('');
else{
const k=look==='belly'?.62:look==='brisket'?.66:.68;
m=(look==='belly'?[[104,40,-12],[96,56,-10],[104,72,-12]]:[[74,48,-14],[126,54,12],[92,70,-4]]).map((p,n)=>slab(look,seed+n,p[0],p[1],p[2],k,7)).join('');
}
return `<svg viewBox="0 0 200 116" aria-hidden="true">
<path d="M22 14H178L196 96Q197 104 188 104H12Q3 104 4 96Z" fill="#AEB6BB"/>
<path d="M28 19H172L187 94H13Z" fill="#E9EDEF"/>
<path d="M28 19H172L174 29H26Z" fill="#8D969C" opacity=".55"/>
<path d="M4 96Q3 108 12 109H188Q197 108 196 96Q197 104 188 104H12Q3 104 4 96Z" fill="#737D83"/>
${leaf(58,34,200,.8)}${leaf(142,32,-20,.8)}${leaf(58,80,165,.8)}${leaf(142,82,12,.8)}
${m}
<path d="M10 99H190" stroke="#fff" stroke-width="2" opacity=".8"/>
</svg>`;
};

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);

$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const KEY_P='meat-plan';
const cutOf=id=>S.cuts.find(c=>c.id===id);
const methodOf=id=>S.methods.find(m=>m.id===id);
const fit=g=>Math.min(S.maxGram,Math.max(S.minGram,Math.round(g/S.stepGram)*S.stepGram));
const priceOf=it=>Math.round(cutOf(it.cut).price*it.g/S.unit);
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let cutId=cutOf(S.initialCut)?S.initialCut:S.cuts[0].id;
let method=cutOf(cutId).methods[0];
let gram=fit(S.initialGram);
let basket=[];
let giftId=S.gifts[0]?.id;

try{
const o=JSON.parse(sessionStorage.getItem(KEY_P)||'null');
if(o){
if(S.themes.some(t=>t.id===o.themeId))themeId=o.themeId;
if(cutOf(o.cutId))cutId=o.cutId;
method=cutOf(cutId).methods.includes(o.method)?o.method:cutOf(cutId).methods[0];
if(o.gram)gram=fit(o.gram);
if(S.gifts.some(g=>g.id===o.giftId))giftId=o.giftId;
if(Array.isArray(o.basket))basket=o.basket.filter(it=>cutOf(it.cut)&&methodOf(it.method)&&it.g>0);
}
}catch{}
const savePlan=()=>{try{sessionStorage.setItem(KEY_P,JSON.stringify({themeId,cutId,method,gram,basket,giftId}))}catch{}};

$('scale').innerHTML=scaleSvg();
const narrow=matchMedia('(max-width:600px)'),frame=()=>$('scale').firstElementChild.setAttribute('viewBox',narrow.matches?'0 46 480 496':'0 30 480 512');
narrow.addEventListener('change',frame);frame();
$('priceNote').textContent=$('phNote').textContent=S.priceNote;
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${esc(t.id)}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i></i></button>`).join('');
$('case').innerHTML=S.groups.map(g=>`<div class="group"><span class="g-tag">${esc(g.name)}</span><div class="trays">${S.cuts.map((c,i)=>c.group!==g.id?'':`<button type="button" class="tray" data-cut="${esc(c.id)}">${c.image?`<img src="${esc(c.image)}" alt="" data-i="${i}">`:trayArt(c,i)}<span class="flag"><b>${esc(c.name)}</b><span>100g ${won(c.price)}</span></span></button>`).join('')}</div></div>`).join('');
$('case').style.setProperty('--cols',S.groups.map(g=>`minmax(0,${Math.max(1,S.cuts.filter(c=>c.group===g.id).length)}fr)`).join(' '));
$('case').querySelectorAll('img[data-i]').forEach(img=>img.addEventListener('error',()=>{const i=Number(img.dataset.i);img.outerHTML=trayArt(S.cuts[i],i)},{once:true}));
$('methods').innerHTML=S.methods.map(m=>`<button type="button" data-method="${esc(m.id)}">${esc(m.name)}</button>`).join('');
const range=$('gram');
range.min=S.minGram;range.max=S.maxGram;range.step=S.stepGram;

let drawn='';
const drawMeat=()=>{
const key=cutId+method;
if(key!==drawn){drawn=key;$('meat').innerHTML=meat(cutOf(cutId),method)}
if(method==='block'){
const k=.5+.55*Math.sqrt((gram-S.minGram)/(S.maxGram-S.minGram));
$('blk').setAttribute('transform',`translate(240 ${f1(184-60*k)}) scale(${f1(k*100)/100})`);
}else{
const n=countFor(method,gram);
$('meat').querySelectorAll('.pc').forEach(p=>p.style.display=Number(p.dataset.k)<n?'':'none');
}
};

const renderBasket=()=>{
$('basket').innerHTML=basket.map((it,i)=>{const c=cutOf(it.cut),m=methodOf(it.method);return `<li><span class="b-name"><b>${esc(c.name)}</b> ${gramText(it.g)} · ${esc(m.name)}</span><span class="b-won">${won(priceOf(it))}</span><button type="button" data-del="${i}" aria-label="${esc(c.name)} ${esc(m.name)} 빼기">빼기</button></li>`}).join('');
$('empty').hidden=basket.length>0;
document.querySelector('.ticket').classList.toggle('has',basket.length>0);
};

const update=()=>{
const c=cutOf(cutId),m=methodOf(method),now={cut:cutId,method,g:gram},price=priceOf(now);
drawMeat();
$('needle').style.transform=`rotate(${f1(ANG(gram))}deg)`;
$('readout').innerHTML=`${gram.toLocaleString('ko-KR')}<tspan class="gu" dx="1">g</tspan>`;
$('scale').setAttribute('aria-label',`바늘 저울 위에 ${c.name} ${m.name} ${gramText(gram)}`);
range.value=gram;range.setAttribute('aria-valuetext',gramText(gram));
range.style.setProperty('--fill',(gram-S.minGram)/(S.maxGram-S.minGram)*100+'%');
$('gramOut').innerHTML=gramHtml(gram);
$('minus').disabled=gram<=S.minGram;$('plus').disabled=gram>=S.maxGram;
$('nowName').textContent=c.name;$('nowNote').textContent=c.note;
$('nowOrigin').textContent=c.origin;$('nowGrade').textContent=c.grade;$('nowUnit').textContent=won(c.price);
$('nowDesc').textContent=`저울 위 ${gramText(gram)}`;
$('scaleNote').textContent=basket.length?"저울 위 고기는 '담기'를 눌러야 합계에 들어갑니다.":'저울 위 고기는 아직 담지 않았습니다.';$('nowPrice').textContent=won(price);
$('methodNote').textContent=m.note;
document.querySelectorAll('#methods button').forEach(b=>{b.disabled=!c.methods.includes(b.dataset.method);b.setAttribute('aria-pressed',b.dataset.method===method)});
document.querySelectorAll('.tray').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cut===cutId));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));
const list=basket.length?basket:[now];
const sum=list.reduce((s,it)=>s+priceOf(it),0),g=list.reduce((s,it)=>s+it.g,0);
$('totalLbl').textContent=basket.length?`바구니 ${basket.length}가지`:'지금 저울 위';
$('total').textContent=won(sum);
$('goSum').textContent=basket.length?`합계 ${won(sum)}`:'';
$('totalSub').textContent=`모두 ${gramText(g)} · 약 ${Math.max(1,Math.round(g/S.perPerson))}명 (구이 1인 ${gramText(S.perPerson)} 기준)`;
syncAsk();
savePlan();
};

const paint=id=>{
themeId=(S.themes.find(x=>x.id===id)||S.themes[0]).id;
document.body.dataset.d=themeId;
update();
};
window.paintShop=paint;

$('themes').addEventListener('click',e=>{const b=e.target.closest?.('[data-theme]');if(b)paint(b.dataset.theme)});
$('case').addEventListener('click',e=>{const b=e.target.closest?.('[data-cut]');if(!b)return;cutId=b.dataset.cut;const c=cutOf(cutId);if(!c.methods.includes(method))method=c.methods[0];update()});
$('methods').addEventListener('click',e=>{const b=e.target.closest?.('[data-method]');if(b&&!b.disabled){method=b.dataset.method;update()}});
range.addEventListener('input',()=>{gram=fit(Number(range.value));update()});
$('minus').addEventListener('click',()=>{gram=fit(gram-S.stepGram);update()});
$('plus').addEventListener('click',()=>{gram=fit(gram+S.stepGram);update()});
$('add').addEventListener('click',()=>{
const same=basket.find(it=>it.cut===cutId&&it.method===method);
if(same)same.g+=gram;else basket.push({cut:cutId,method,g:gram});
renderBasket();update();
const list=$('basket'),row=list.children[same?basket.indexOf(same):basket.length-1];
if(row)list.scrollTop=row.offsetTop-list.offsetTop;
});
$('basket').addEventListener('click',e=>{const b=e.target.closest?.('[data-del]');if(!b)return;basket.splice(Number(b.dataset.del),1);renderBasket();update();($('basket').querySelector('[data-del]')||$('add')).focus({preventScroll:true})});

const form=$('form'),KEY='meat-ask',kinds=['고기 주문','선물 묶음','단체 주문','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const giftOf=()=>S.gifts.find(g=>g.id===giftId)||S.gifts[0];
const giftGram=g=>[...g.items.matchAll(/([\d,]+)\s*g/g)].reduce((n,m)=>n+Number(m[1].replace(/,/g,'')),0);
const orderOf=kind=>{
if(kind==='선물 묶음'&&giftOf()){const g=giftOf(),w=giftGram(g);return {rows:[[`${g.name} (${g.items})`,g.price]],g:w,won:g.price,from:'선물 묶음'}}
const list=basket.length?basket:[{cut:cutId,method,g:gram}];
return {rows:list.map(it=>[`${cutOf(it.cut).name} ${methodOf(it.method).name} ${gramText(it.g)}`,priceOf(it)]),g:list.reduce((n,it)=>n+it.g,0),won:list.reduce((n,it)=>n+priceOf(it),0),from:basket.length?'바구니':'저울 위 고기'};
};
const syncAsk=()=>{
const kind=read()['종류'],ta=$('f-text');
const rest=ta.value.replace(/^\[(고기 주문|선물 묶음|단체 주문)\][^\n]*\n*/gm,'').replace(/^\n+/,'');
if(kind==='그 밖의 문의'){
ta.value=rest;$('f-items').value=$('f-weight').value=$('f-people').value=$('f-won').value='';
$('slip').innerHTML='<p class="slip-from">그 밖의 문의</p><p>궁금하신 점을 내용 칸에 적어 주세요.</p>';
}else{
const o=orderOf(kind),people=`약 ${Math.max(1,Math.round(o.g/S.perPerson))}명`,names=o.rows.map(r=>r[0]).join(', ');
const line=`[${kind}] ${names} / 모두 ${gramText(o.g)} · ${people} / 합계 ${won(o.won)}`;
ta.value=rest?`${line}\n\n${rest}`:line;
$('f-items').value=names;$('f-weight').value=gramText(o.g);$('f-people').value=`${people} (구이 1인 ${gramText(S.perPerson)} 기준)`;$('f-won').value=won(o.won);
$('slip').innerHTML=`<p class="slip-from">${esc(o.from)}</p><ul>${o.rows.map(r=>`<li><span>${esc(r[0])}</span><b>${won(r[1])}</b></li>`).join('')}</ul><p class="slip-sum"><span>모두 ${gramText(o.g)} · ${people}</span><strong>${won(o.won)}</strong></p><p class="slip-note">구이 1인 ${gramText(S.perPerson)} 기준 · ${esc(S.priceNote)}</p>`;
}
save();
};

const groupName=id=>S.groups.find(g=>g.id===id)?.name||'';
const methodNames=c=>c.methods.map(id=>methodOf(id)?.name).filter(Boolean).join(', ');
const chip=c=>`<svg viewBox="-92 -40 184 84" aria-hidden="true">${slab(c.look,S.cuts.indexOf(c)*31+5,0,-4,-8,c.look==='belly'?.95:.9,9)}</svg>`;
$('board').innerHTML=S.groups.map(g=>`<div class="b-col"><h3>${esc(g.name)}고기</h3><ul>${S.cuts.filter(c=>c.group===g.id).map(c=>`<li>${chip(c)}<span class="b-txt"><b>${esc(c.name)}</b><span><i>${esc(c.origin)}</i> · <i>${esc(c.grade)}</i></span><span>${esc(methodNames(c))}</span></span><span class="b-price">${won(c.price)}</span></li>`).join('')}</ul></div>`).join('');
$('boardNote').textContent=S.priceNote;

const SPOTS={
beef:{
sirloin:{d:'M196 40H352L346 176L206 172Z',x:274,y:128},
brisket:{d:'M80 204L206 190L346 196L420 212V272C356 302 274 302 230 282L180 262L80 240Z',x:268,y:238},
round:{d:'M404 40H580V282L420 256L396 180Z',x:458,y:150}
},
pork:{
neck:{d:'M168 40H262L254 168L150 150Z',x:206,y:122},
shoulder:{d:'M150 150L254 168L260 298L130 290Z',x:200,y:214},
belly:{d:'M254 178L432 186L424 330H262Z',x:342,y:240}
}
};
const BODY={
beef:'M168 96C214 80 292 100 372 90C436 82 500 90 516 128C530 160 524 200 508 234L504 340H472L462 268C446 258 432 258 416 264C356 290 274 292 232 272L226 340H196L186 262C160 250 142 230 132 206C122 190 110 176 98 170L68 178C46 184 34 168 42 150L68 100C76 82 96 74 118 78L142 74Z',
pork:'M150 112C186 82 260 74 330 80C420 82 494 102 512 160C524 204 504 244 476 262L470 334H436L428 282C380 296 300 298 256 284L246 334H212L204 270C180 262 160 246 148 224C136 232 108 236 86 232L56 226C40 222 38 184 56 178L90 170C98 144 118 122 150 112Z'
};
const beastSvg=g=>{
const cow=g==='beef',skin=cow?['#C58A52','#8E5A30']:['#F0BBB0','#D28C84'],id='b-'+g;
const spots=SPOTS[g]||{},cuts=S.cuts.filter(c=>c.group===g&&spots[c.spot]);
const used=new Set();
const areas=cuts.filter(c=>!used.has(c.spot)&&used.add(c.spot)).map(c=>{const p=spots[c.spot];return `<g class="area" role="button" tabindex="0" data-map="${esc(c.id)}" aria-label="${esc(c.name)}, ${esc(c.part||'')}"><path d="${p.d}" clip-path="url(#${id})"/><text x="${p.x}" y="${p.y}" text-anchor="middle">${esc(c.name)}</text></g>`}).join('');
const far=cow?'<path d="M244 260L250 338H272L280 268ZM424 252L432 338H454L462 250Z"/>':'<path d="M262 262L270 332H298L304 274ZM412 268L414 332H440L458 258Z"/>';
const extra=cow
?`<path d="M510 120C540 130 534 190 538 236" fill="none" stroke="${skin[1]}" stroke-width="9" stroke-linecap="round"/><path d="M538 228C552 250 548 274 536 280C524 270 526 246 538 228Z" fill="#4A2C18"/>`
:`<path d="M508 150C540 136 552 170 532 174C516 176 522 154 540 158C552 162 556 176 562 180" fill="none" stroke="${skin[1]}" stroke-width="7" stroke-linecap="round"/>`;
const head=cow
?'<path d="M128 80C112 58 92 56 80 40C106 42 130 54 142 74Z" fill="#EFE0BE" stroke="#8A7248" stroke-width="2"/><path d="M140 84C170 64 188 74 196 86C180 104 158 106 140 96Z" fill="#8E5A30"/><path d="M150 88C166 80 178 82 184 87C172 96 160 96 150 92Z" fill="#D9A184"/><circle cx="96" cy="112" r="6" fill="#2A170C"/><circle cx="98" cy="110" r="2" fill="#fff"/><path d="M40 154C42 140 56 134 72 142C80 160 74 178 62 180C46 182 36 170 40 154Z" fill="#E3B89C"/><ellipse cx="50" cy="160" rx="4" ry="6" fill="#6B3F28"/>'
:'<path d="M142 118C132 86 142 62 156 52C178 70 190 92 184 112Z" fill="#D28C84"/><path d="M151 108C146 90 150 76 157 68C170 80 176 94 173 106Z" fill="#EFB0A8"/><circle cx="108" cy="166" r="6" fill="#3A1A18"/><circle cx="110" cy="164" r="2" fill="#fff"/><ellipse cx="54" cy="202" rx="17" ry="26" fill="#E49C94" stroke="#B96C66" stroke-width="2"/><ellipse cx="49" cy="193" rx="3.5" ry="6" fill="#8E4A46"/><ellipse cx="52" cy="211" rx="3.5" ry="6" fill="#8E4A46"/><path d="M78 222Q94 228 108 218" fill="none" stroke="#B96C66" stroke-width="3" stroke-linecap="round"/>';
const hoof=cow?'<path d="M196 328H226V340H196ZM472 328H504V340H472ZM250 328H273V338H250ZM431 328H455V338H431Z" fill="#3A2416"/>':'<path d="M212 322H247V334H212ZM435 322H471V334H435ZM269 321H299V332H269ZM414 321H441V332H414Z" fill="#7A3F3C"/>';
return `<svg class="beast" data-animal="${esc(g)}" viewBox="20 30 560 330" role="group" aria-label="${esc(groupName(g))} 옆모습 부위 그림">
<defs><linearGradient id="g-${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skin[0]}"/><stop offset="1" stop-color="${skin[1]}"/></linearGradient><clipPath id="${id}"><path d="${BODY[g]}"/></clipPath></defs>
<ellipse cx="300" cy="342" rx="230" ry="11" fill="#000" opacity=".18"/>
<g fill="${skin[1]}">${far}</g>${extra}
<path d="${BODY[g]}" fill="url(#g-${g})" stroke="${cow?'#6E4220':'#B96C66'}" stroke-width="3" stroke-linejoin="round"/>
<g clip-path="url(#${id})"><path d="M140 108C240 80 420 80 520 120" fill="none" stroke="#fff" stroke-width="14" opacity=".2"/><path d="M130 262C250 300 420 280 520 220V360H130Z" fill="#000" opacity=".1"/></g>
${head}${hoof}${areas}</svg>`;
};
const groups=S.groups.filter(g=>BODY[g.id]);
let mapId=(cutOf(S.initialCut)||S.cuts[0]).id,animal=cutOf(mapId).group;
$('animals').innerHTML=S.groups.map(g=>`<button type="button" data-ani="${esc(g.id)}">${esc(g.name)}</button>`).join('');
$('beasts').innerHTML=groups.map(g=>beastSvg(g.id)).join('');
const showMap=()=>{
const c=cutOf(mapId);
document.querySelectorAll('.beast').forEach(e=>e.style.display=e.dataset.animal===animal?'':'none');
document.querySelectorAll('#animals button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ani===animal));
document.querySelectorAll('.area').forEach(a=>a.setAttribute('aria-pressed',cutOf(a.dataset.map).spot===c.spot&&cutOf(a.dataset.map).group===c.group));
$('mapChips').querySelectorAll('button').forEach(b=>{b.hidden=cutOf(b.dataset.map).group!==animal;b.setAttribute('aria-pressed',b.dataset.map===mapId)});
$('mapName').textContent=c.name;$('mapPart').textContent=c.part?`${groupName(c.group)} · ${c.part}`:groupName(c.group);
$('mapUse').textContent=c.use||'';$('mapMethods').textContent=methodNames(c);$('mapPrice').textContent=won(c.price);$('mapNote').textContent=c.note;
};
$('mapChips').innerHTML=S.cuts.map(c=>`<button type="button" data-map="${esc(c.id)}">${esc(c.name)}</button>`).join('');
const pickMap=id=>{mapId=id;animal=cutOf(id).group;showMap()};
$('map').addEventListener('click',e=>{const a=e.target.closest?.('[data-map]');if(a){pickMap(a.dataset.map);return}
const b=e.target.closest?.('[data-ani]');if(b){const first=S.cuts.find(c=>c.group===b.dataset.ani);animal=b.dataset.ani;if(first)mapId=first.id;showMap()}});
$('beasts').addEventListener('keydown',e=>{const a=e.target.closest?.('[data-map]');if(a&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pickMap(a.dataset.map)}});
showMap();
$('toScale').addEventListener('click',()=>{const c=cutOf(mapId);cutId=c.id;if(!c.methods.includes(method))method=c.methods[0];update();$('top').scrollIntoView();document.querySelector(`.tray[data-cut="${c.id}"]`)?.focus({preventScroll:true})});

const steam=(x,y)=>`<path d="M${x} ${y}q-9 -10 0 -20t0 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`;
const cookArt=i=>{
const bg='<ellipse cx="80" cy="106" rx="68" ry="9" fill="#000" opacity=".28"/>';
const art=[
`<rect x="112" y="66" width="46" height="12" rx="6" fill="#4A2E1F"/><ellipse cx="70" cy="76" rx="58" ry="28" fill="#15100F"/><ellipse cx="70" cy="70" rx="58" ry="27" fill="#4A4442"/><ellipse cx="70" cy="72" rx="47" ry="20" fill="#231D1C"/>${slab('sirloin',3,54,66,-10,.42,6)}${slab('sirloin',9,90,72,14,.4,6)}${steam(54,48)}${steam(86,44)}`,
`<rect x="6" y="62" width="24" height="10" rx="5" fill="#8E979D"/><rect x="130" y="62" width="24" height="10" rx="5" fill="#8E979D"/><path d="M24 54H136L128 96Q126 106 112 106H48Q34 106 32 96Z" fill="#C3CACE"/><path d="M36 60L42 96" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><ellipse cx="80" cy="54" rx="56" ry="17" fill="#8E979D"/><ellipse cx="80" cy="56" rx="50" ry="13" fill="#C98A45"/>${[[58,55,4],[84,52,8],[106,57,13],[80,60,17]].map(q=>`<g transform="translate(${q[0]} ${q[1]}) scale(.5)">${cube('brisket',q[2],0,-8)}</g>`).join('')}<path d="M76 54q8 -4 14 0" stroke="#4F8A3D" stroke-width="5" fill="none" stroke-linecap="round"/>${steam(62,32)}${steam(96,30)}`,
`<ellipse cx="80" cy="86" rx="72" ry="24" fill="#B9C0C4"/><ellipse cx="80" cy="82" rx="72" ry="23" fill="#FBF8F1"/><ellipse cx="80" cy="83" rx="56" ry="16" fill="none" stroke="#C9BFAE" stroke-width="2"/>${[0,1,2,3,4].map(n=>slab('belly',n+2,48+n*16,76+(n%2)*3,72,.34,5)).join('')}${steam(66,52)}${steam(98,54)}`
];
return `<svg viewBox="0 0 160 118" aria-hidden="true">${bg}${art[i%art.length]}</svg>`;
};
$('cooking').innerHTML=S.cooking.map((c,i)=>`<li>${cookArt(i)}<div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`).join('');
const tag=(y,n)=>`<circle cx="30" cy="${y}" r="15" fill="#AD1D29"/><text x="30" y="${y+6}" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">${n}</text>`;
$('fridge').innerHTML=`<svg viewBox="0 0 220 360" aria-hidden="true">
<ellipse cx="110" cy="350" rx="98" ry="9" fill="#000" opacity=".3"/>
<rect x="30" y="336" width="20" height="14" fill="#2A2221"/><rect x="170" y="336" width="20" height="14" fill="#2A2221"/>
<rect x="14" y="8" width="192" height="334" rx="16" fill="#D9DFE2"/><rect x="14" y="8" width="96" height="334" rx="16" fill="#EEF2F3"/>
<rect x="30" y="24" width="160" height="302" rx="8" fill="#F8FCFD"/><rect x="30" y="24" width="160" height="34" rx="8" fill="#fff"/>
<rect x="78" y="30" width="64" height="12" rx="6" fill="#FFF1BF"/>
<path d="M30 130H190M30 226H190" stroke="#A9B8BF" stroke-width="7"/>
<g transform="translate(0 0)"><rect x="56" y="94" width="112" height="32" rx="6" fill="#AEB6BB"/><rect x="60" y="92" width="104" height="10" rx="4" fill="#E9EDEF"/>${slab('neck',5,92,92,-6,.5,7)}${slab('neck',7,134,96,10,.46,7)}</g>
<rect x="44" y="142" width="132" height="76" rx="8" fill="#CFE6F2"/>${[0,1,2].map(n=>`<g transform="translate(${56+n*4} ${196-n*18})"><rect width="100" height="18" rx="6" fill="#B03946"/><path d="M8 6H90M14 12H80" stroke="#F4D6D2" stroke-width="2.5" stroke-linecap="round"/><rect width="100" height="18" rx="6" fill="#DDF1FA" opacity=".45"/></g>`).join('')}
<g stroke="#2F7FA6" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M160 150v18M152 154.5l16 9M168 154.5l-16 9M157 152l3 3 3-3M157 166l3-3 3 3"/></g>
<rect x="44" y="238" width="132" height="80" rx="8" fill="#E2EEF3" stroke="#A9B8BF" stroke-width="2"/><rect x="62" y="290" width="96" height="14" rx="7" fill="#AEB6BB"/>${slab('shoulder',11,110,274,6,.6,8)}<path d="M84 250q6 9 0 14q-6 -5 0 -14M140 252q5 8 0 12q-5 -4 0 -12" fill="#69B5DB"/>
${tag(92,1)}${tag(180,2)}${tag(278,3)}</svg>`;
$('storage').innerHTML=S.storage.map((t,i)=>`<div><dt><i>${i+1}</i>${esc(t.title)}</dt><dd>${esc(t.text)}</dd></div>`).join('');
$('storageNote').textContent=S.storageNote;

const boxArt=(gift,n)=>{
const parts=gift.items.split(',').map(t=>({cut:S.cuts.find(c=>t.includes(c.name)),text:t.trim()}));
const k=Math.max(1,parts.length),w=480/k;
const cells=parts.map((p,i)=>{
const look=p.cut?p.cut.look:'sirloin',cx=60+w*i+w/2,sc=Math.min(1,(w-20)/175);
const pile=look==='bulgogi'?[[-24,-52,-12],[24,-30,14],[-18,0,8],[22,26,-10],[-12,54,12]].map((q,j)=>curl(look,n*17+i*5+j,cx+q[0]*sc,200+q[1],q[2])).join(''):[[0,-55,-6],[2,-6,5],[-2,44,-4]].map((q,j)=>slab(look,n*19+i*7+j,cx+q[0],196+q[1],q[2],sc*(look==='belly'?1:1.12),10)).join('');
return `<rect x="${60+w*i+5}" y="96" width="${w-10}" height="200" rx="8" fill="#F3E4C8"/>${leaf(60+w*i+16,120,30,.9)}${leaf(60+w*i+w-18,276,210,.9)}${pile}<rect x="${cx-Math.min(64,w/2-10)}" y="272" width="${Math.min(128,w-20)}" height="34" rx="4" fill="#FFFDF8" stroke="#7C6660" stroke-width="2"/><text x="${cx}" y="295" text-anchor="middle" class="box-label">${esc(p.text)}</text>`;
}).join('');
return `<svg viewBox="20 20 560 380" role="img" aria-label="${esc(gift.name)} 상자 그림: ${esc(gift.items)}">
<ellipse cx="300" cy="372" rx="262" ry="18" fill="#000" opacity=".25"/>
<path d="M46 80H554L568 340Q568 356 552 356H48Q32 356 32 340Z" fill="#8A5A30"/>
<path d="M46 70H554L560 318H40Z" fill="#C99257"/>
<path d="M58 90H542L548 306H52Z" fill="#6E4524"/>
${cells}
<path d="M40 318H560L568 340Q568 356 552 356H48Q32 356 32 340Z" fill="#B57C45"/>
<path d="M50 330H550M56 344H540" stroke="#8A5A30" stroke-width="2" opacity=".7"/>
<path d="M46 74H554" stroke="#F0CB94" stroke-width="5" stroke-linecap="round"/>
<g fill="#AD1D29"><path d="M492 62H522L532 356H500Z" opacity=".96"/><path d="M506 64C470 20 440 40 462 60C474 72 494 68 506 64ZM508 64C530 14 570 30 552 56C542 70 522 68 508 64Z"/><circle cx="507" cy="65" r="12" fill="#7E1019"/></g>
</svg>`;
};
$('boxes').innerHTML=S.gifts.map((g,i)=>`<div class="box" data-box="${esc(g.id)}">${g.image?`<img src="${esc(g.image)}" alt="${esc(g.name)}" data-i="${i}">`:boxArt(g,i)}</div>`).join('');
$('giftList').innerHTML=S.gifts.map(g=>`<button type="button" data-gift="${esc(g.id)}"><b>${esc(g.name)}</b><strong>${won(g.price)}</strong><span>${esc(g.items)}</span></button>`).join('');
const photoNote=()=>{$('giftNote').textContent=[S.priceNote,$('boxes').querySelector('img')?S.photoNote:''].filter(Boolean).join(' ')};
$('boxes').querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{const i=Number(img.dataset.i);img.outerHTML=boxArt(S.gifts[i],i);photoNote()},{once:true}));
photoNote();
const showGift=()=>{
document.querySelectorAll('.box').forEach(b=>b.hidden=b.dataset.box!==giftId);
document.querySelectorAll('#giftList button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.gift===giftId));
};
$('giftList').addEventListener('click',e=>{const b=e.target.closest?.('[data-gift]');if(b){giftId=b.dataset.gift;showGift();syncAsk();savePlan()}});

const person=()=>`<svg viewBox="0 0 420 400" role="img" aria-label="도마 앞에 선 손질 담당 그림">
<rect x="20" y="30" width="380" height="270" rx="10" fill="#F4EFE6"/>
<path d="M20 84H400M20 138H400M20 192H400M20 246H400M96 30V300M172 30V300M248 30V300M324 30V300" stroke="#D8D0C2" stroke-width="2"/>
<path d="M44 66H156" stroke="#5B6267" stroke-width="7" stroke-linecap="round"/>
<path d="M60 68v20M62 88h26v46q-22 6 -26 -10ZM104 68v16M100 84h9l3 62q-10 6 -14 0ZM136 68v22q-12 6 -2 18q12 6 12 -8" fill="#B9C0C4" stroke="#5B6267" stroke-width="3" stroke-linejoin="round"/>
<path d="M128 330C130 228 166 186 230 186C294 186 330 228 334 330Z" fill="#F7F5F0" stroke="#C9C1B4" stroke-width="2"/>
<path d="M178 228H284L294 330H168Z" fill="#8C1822"/><path d="M178 228L204 188M284 228L258 188" stroke="#8C1822" stroke-width="9"/><rect x="204" y="254" width="54" height="30" rx="4" fill="none" stroke="#F4D6D2" stroke-width="2"/>
<rect x="213" y="160" width="36" height="34" fill="#DDAE8E"/><ellipse cx="231" cy="130" rx="40" ry="45" fill="#F1C9A8"/>
<path d="M190 122C188 90 204 80 232 80C262 80 276 96 272 124C258 106 226 100 190 122Z" fill="#2E2320"/>
<path d="M186 102C184 62 216 56 234 58C262 54 286 70 276 102C248 90 214 90 186 102Z" fill="#fff" stroke="#C9C1B4" stroke-width="2"/>
<path d="M212 130q6 -5 12 0M242 130q6 -5 12 0" fill="none" stroke="#3A2418" stroke-width="3.5" stroke-linecap="round"/><path d="M220 152q13 9 26 0" fill="none" stroke="#A8624C" stroke-width="3.5" stroke-linecap="round"/>
<path d="M148 244Q112 290 162 306" fill="none" stroke="#F7F5F0" stroke-width="32" stroke-linecap="round"/><path d="M314 244Q350 290 300 304" fill="none" stroke="#F7F5F0" stroke-width="32" stroke-linecap="round"/>
<path d="M56 304H364L388 340H32Z" fill="#D9A766"/><path d="M32 340H388V366Q388 374 378 374H42Q32 374 32 366Z" fill="#A9743C"/><path d="M80 316H340M70 328H352" stroke="#B98446" stroke-width="2"/>
${slab('sirloin',21,206,316,-6,.82,12)}
<circle cx="164" cy="307" r="15" fill="#F1C9A8"/><circle cx="297" cy="305" r="15" fill="#F1C9A8"/>
<path d="M292 306L240 322Q236 334 254 334L300 318Z" fill="#E4E8EA" stroke="#5B6267" stroke-width="2"/><rect x="292" y="300" width="42" height="14" rx="6" transform="rotate(-17 292 307)" fill="#4A2E1F"/>
<ellipse cx="210" cy="386" rx="190" ry="8" fill="#000" opacity=".25"/>
</svg>`;
$('people').innerHTML=S.people.map((p,i)=>`<article class="person"><div class="p-art">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}" data-i="${i}">`:person()}</div><div class="p-text"><h2>${esc(p.name)}</h2><p class="role">${esc(p.role)}</p><p>${esc(p.bio)}</p></div></article>`).join('');
$('people').hidden=!S.people.length;
$('people').querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.outerHTML=person()},{once:true}));

const front=()=>{
const sc=[...S.name].length;
const awning=Array.from({length:12},(_,i)=>`<path d="M${40+i*45} 128h45v40q-22 20 -45 0Z" fill="${i%2?'#FFF8EC':'#B3202C'}"/>`).join('');
const trays=[['sirloin',128],['belly',232],['neck',336]].map(([l,x],i)=>`<rect x="${x-46}" y="318" width="92" height="14" rx="3" fill="#AEB6BB"/>${slab(l,i+40,x-12,310,-8,.34,6)}${slab(l,i+50,x+16,314,10,.34,6)}`).join('');
return `<svg viewBox="0 0 620 440" role="img" aria-label="줄무늬 차양과 진열장이 있는 가게 앞모습">
<ellipse cx="310" cy="420" rx="300" ry="13" fill="#000" opacity=".25"/>
<rect x="46" y="30" width="528" height="388" fill="#E9DFCF"/><rect x="36" y="22" width="548" height="18" rx="3" fill="#7E1A20"/>
<rect x="110" y="54" width="400" height="62" rx="6" fill="#3B1013"/><text x="310" y="99" text-anchor="middle" fill="#FFF8EC" font-size="${Math.min(42,360/Math.max(1,sc))}" style="font-family:'Black Han Sans','Malgun Gothic',sans-serif">${esc(S.name)}</text>
<rect x="66" y="180" width="336" height="190" fill="#4A2A24"/><rect x="78" y="192" width="312" height="166" fill="#FFE9B8"/>
${[140,234,328].map(x=>`<path d="M${x} 192v34" stroke="#3B1013" stroke-width="3"/><path d="M${x-22} 244q0 -20 22 -20t22 20Z" fill="#8C1822"/><ellipse cx="${x}" cy="245" rx="13" ry="5" fill="#FFF6C9"/>`).join('')}
<rect x="78" y="332" width="312" height="26" fill="#E9EDEF"/>${trays}
<path d="M96 358L168 192H198L126 358Z" fill="#fff" opacity=".22"/>
<rect x="430" y="180" width="124" height="238" fill="#4A2A24"/><rect x="442" y="192" width="100" height="150" fill="#FFE9B8"/><path d="M450 342L516 192H536L470 342Z" fill="#fff" opacity=".3"/><rect x="450" y="352" width="10" height="34" rx="5" fill="#D9B36A"/>
<rect x="56" y="370" width="356" height="48" fill="#B8432F"/><path d="M56 386H412M56 402H412M100 370v16M160 386v16M220 370v16M280 386v16M340 370v16M130 402v16M250 402v16M370 402v16" stroke="#E9DFCF" stroke-width="2"/>
${awning}<rect x="40" y="122" width="540" height="10" rx="3" fill="#5B1218"/>
<rect x="10" y="418" width="600" height="8" rx="3" fill="#8E877C"/></svg>`;
};
$('front').innerHTML=front();

form.addEventListener('change',e=>{if(e.target.name==='종류')syncAsk()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);syncAsk()}));
$('giftAsk').addEventListener('click',()=>{setKind('선물 묶음');syncAsk()});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?kinds.includes(v)&&setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

document.body.dataset.d=themeId;
showGift();
renderBasket();
update();

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
