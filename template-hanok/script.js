{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let seed=7;
const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647};
const f=n=>Math.round(n*10)/10;
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

const stones=()=>{
seed=137;
const tones=['#D6CAB2','#B9AD9A','#A2937C','#8C8171','#C6B08C','#9C9A92','#E0D6C0','#7F7568'];
let out='<rect x="-4" y="286" width="908" height="44" fill="#5E5346"/>';
[[287,12,0],[299,13,-30],[312,14,-12]].forEach(([y,h,off])=>{
let x=off;
while(x<904){const w=rnd(18,70),top=y+rnd(-1,2.5),bot=y+h-rnd(0,1.5),j=()=>rnd(0,3.5),tone=tones[Math.floor(rnd(0,tones.length))];
out+=`<path d="M${f(x+4+j())} ${f(top+j()/2)}Q${f(x+w/2)} ${f(top-rnd(0,2.5))} ${f(x+w-4-j())} ${f(top+j()/2)}Q${f(x+w)} ${f((top+bot)/2)} ${f(x+w-3-j())} ${f(bot)}Q${f(x+w/2)} ${f(bot+rnd(0,1.5))} ${f(x+3+j())} ${f(bot)}Q${f(x)} ${f((top+bot)/2)} ${f(x+4+j())} ${f(top+j()/2)}z" fill="${tone}"/><path d="M${f(x+6)} ${f(top+2.5)}h${f(Math.max(4,w*rnd(.3,.65)))}" stroke="#FFF6E0" stroke-width="1.6" opacity=".5" stroke-linecap="round"/>`;
x+=w+rnd(1,3)}});
return out};

const tiles=(x0,x1,y,h)=>list(Math.floor((x1-x0)/17),i=>{const x=x0+i*17;return `<path d="M${x} ${y}q8-6 15 0v${h}q-7 5-15 0z" fill="url(#tile)"/><circle cx="${x+7.5}" cy="${y+h+1}" r="4.6" fill="#3B4146" stroke="#8C949A" stroke-width="1.4"/>`});

const roof=()=>{
const top='M118 168Q190 182 250 180L430 176Q500 176 566 158';
const eave='M70 236Q130 252 210 246L470 244Q550 248 620 224';
let ribs='';
for(let i=0;i<=29;i++){const t=i/29,x=132+t*420,x2=88+t*514,y2=238+Math.sin(t*Math.PI)*7-(t>.85?(t-.85)*70:0);
ribs+=`<path d="M${f(x)} ${f(177-(t>.8?(t-.8)*60:0))}Q${f((x+x2)/2+2)} 214 ${f(x2)} ${f(y2)}" fill="none" stroke="#2E353B" stroke-width="7"/><path d="M${f(x+5)} ${f(178-(t>.8?(t-.8)*60:0))}Q${f((x+x2)/2+8)} 214 ${f(x2+6)} ${f(y2)}" fill="none" stroke="#8A949C" stroke-width="2" opacity=".7"/><circle cx="${f(x2+1)}" cy="${f(y2+3)}" r="4.5" fill="#454D53" stroke="#A4ADB3" stroke-width="1.3"/>`}
return `<g>
<rect x="128" y="240" width="432" height="86" fill="#E9DFC9"/>
<rect x="128" y="240" width="432" height="20" fill="#000" opacity=".28"/>
<g fill="#6A4428">${[128,232,340,452,548].map(x=>`<rect x="${x}" y="240" width="12" height="86"/>`).join('')}<rect x="128" y="256" width="432" height="7"/></g>
<g class="win">${[[164,254],[372,254],[484,254]].map(([x,y])=>`<rect x="${x}" y="${y}" width="44" height="50" fill="#D9CCB0" stroke="#5B3A22" stroke-width="4"/><path d="M${x+15} ${y}v50M${x+29} ${y}v50M${x} ${y+17}h44M${x} ${y+33}h44" stroke="#5B3A22" stroke-width="1.6"/>`).join('')}</g>
<path d="${top}L620 224Q550 248 470 244L210 246Q130 252 70 236Z" fill="#525B62"/>
${ribs}
<path class="snow" d="${top}L590 196Q520 214 450 204Q380 216 300 208Q220 218 150 208L100 222Z" fill="#F4F7FA"/>
<path d="M110 164Q190 180 250 176L430 172Q500 170 570 150" fill="none" stroke="#2A3036" stroke-width="13" stroke-linecap="round"/>
<path d="M112 159Q190 174 250 171L430 167Q500 165 567 147" fill="none" stroke="#8E979E" stroke-width="2.5"/>
<path class="snow" d="M112 156Q190 172 250 168L430 164Q500 162 568 143" fill="none" stroke="#FBFDFF" stroke-width="8" stroke-linecap="round"/>
<path d="${eave}" fill="none" stroke="#2A3036" stroke-width="3" opacity=".6"/>
</g>`};

const jar=(x,y,w,h)=>{const r=w/2;return `<g transform="translate(${x} ${y})">
<ellipse cx="${r*.18}" cy="0" rx="${r*1.02}" ry="${r*.2}" fill="#1b120c" opacity=".45"/>
<path d="M${-r*.56} ${-h}C${-r*1.18} ${-h*.82} ${-r*1.14} ${-h*.36} ${-r*.6} ${-h*.02}Q0 ${h*.06} ${r*.6} ${-h*.02}C${r*1.14} ${-h*.36} ${r*1.18} ${-h*.82} ${r*.56} ${-h}Z" fill="url(#glaze)"/>
<path d="M${-r*.7} ${-h*.8}C${-r*.94} ${-h*.62} ${-r*.9} ${-h*.38} ${-r*.66} ${-h*.2}" fill="none" stroke="#F1C9A0" stroke-width="${f(w*.07)}" stroke-linecap="round" opacity=".5"/>
<path d="M${-r*.95} ${-h*.62}Q0 ${-h*.5} ${r*.95} ${-h*.62}" fill="none" stroke="#2A160D" stroke-width="2" opacity=".6"/>
<rect x="${-r*.6}" y="${-h-7}" width="${w*.6}" height="9" rx="3" fill="#5A3320"/>
<path d="M${-r*.82} ${-h-6}Q${-r*.7} ${-h-20} 0 ${-h-20}Q${r*.7} ${-h-20} ${r*.82} ${-h-6}Z" fill="url(#glaze)"/>
<ellipse cx="0" cy="${-h-20}" rx="${r*.2}" ry="3.6" fill="#4A2A1A"/>
<path class="snow" d="M${-r*.82} ${-h-7}Q${-r*.74} ${-h-27} 0 ${-h-26}Q${r*.74} ${-h-27} ${r*.82} ${-h-7}Q${r*.4} ${-h-15} 0 ${-h-12}Q${-r*.4} ${-h-9} ${-r*.82} ${-h-7}Z" fill="#F7FAFD"/>
</g>`};

const jars=()=>`<g id="jars">
<path d="M150 372h232l16 22H136z" fill="#B7AC98"/><path d="M136 394h262v13H136z" fill="#80766A"/><path d="M192 394v13M262 394v13M336 394v13" stroke="#5E564D" stroke-width="2"/>
<path class="snow" d="M150 372h232l14 19H138z" fill="#EDF2F6"/>
${jar(188,376,56,66)}${jar(254,374,66,82)}${jar(328,376,58,70)}${jar(218,392,44,48)}${jar(362,393,40,44)}${jar(296,394,36,36)}
</g>`;

const at=(a,b,c,t)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;
const taper=([x0,y0,cx,cy,x1,y1,w0,w1],t0=0,t1=1,lift=0)=>{
const L=[],R=[];
for(let i=0;i<=12;i++){const t=t0+(t1-t0)*i/12,x=at(x0,cx,x1,t),y=at(y0,cy,y1,t),dx=2*(1-t)*(cx-x0)+2*t*(x1-cx),dy=2*(1-t)*(cy-y0)+2*t*(y1-cy),l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*t)/2;
let nx=-dy/l,ny=dx/l;if(ny>0){nx=-nx;ny=-ny}
const ox=x+nx*w*lift,oy=y+ny*w*lift,h=lift?Math.max(.6,w*.42*Math.sin(Math.PI*(i+.6)/13.2)+.6):w;
L.push(f(ox+nx*h)+' '+f(oy+ny*h));R.unshift(f(ox-nx*h)+' '+f(oy-ny*h))}
return 'M'+L.join('L')+'L'+R.join('L')+'z'};
const limbs=[[-6,4,-22,-80,-5,-170,30,13],[-10,-108,-62,-118,-114,-196,14,2.4],[-7,-146,18,-214,102,-236,13,2.4],[-9,-164,-42,-208,-34,-284,12,2.4],[-6,-122,52,-170,122,-158,12,2.2],[-6,-168,26,-222,4,-288,10,1.8],[-58,-134,-92,-168,-130,-158,6,1.4],[30,-196,36,-240,62,-268,6,1.4],
[-84,-160,-98,-184,-88,-216,4,1],[-100,-178,-118,-194,-136,-188,3,.8],[58,-222,84,-214,110,-200,4,1],[-34,-226,-56,-240,-62,-270,4,1],[-35,-256,-20,-270,-18,-298,3,.8],[78,-160,94,-138,124,-132,4,1],[13,-240,34,-258,28,-294,3.5,.8]];
const BR=limbs.map(l=>taper(l)).join('');
const SNOWLINE=limbs.slice(1,12).map(l=>taper(l,.18,.96,.8)).join('');
const blobs=[[-104,-208,52],[-52,-262,56],[10,-286,54],[66,-250,58],[108,-196,48],[-18,-214,62],[46,-176,46],[-92,-166,40],[118,-148,32]];
const leaves=()=>{seed=23;return blobs.map(([cx,cy,r])=>`<circle cx="${cx}" cy="${cy+8}" r="${f(r*.66)}" class="lf3"/>`).join('')+blobs.map(([cx,cy,r])=>list(58,i=>{const a=rnd(0,6.3),d=Math.sqrt(rnd())*r,x=f(cx+Math.cos(a)*d),y=f(cy+Math.sin(a)*d*.82);
return `<ellipse cx="${x}" cy="${y}" rx="${f(rnd(6,10.5))}" ry="${f(rnd(3.5,5.5))}" transform="rotate(${f(rnd(-70,70))} ${x} ${y})" class="lf${y<cy-r*.2?1:y>cy+r*.3?3:2}${i%3?'':' thin'}"/>`})).join('')};
const TWIG='M-8-112l-30-4M-112-196l-14-22M-112-196l-24 4M-60-154l-8-28M100-236l8-26M100-236l26-8M-34-282l-22-20M-34-282l8-30M118-160l26-14M62-216l24-6M62-240l-18-32M-6-168L6-226l-8-34M6-226l26-22M70-172l8-30';
const persimmon=(x,y,cls)=>`<g class="${cls}" transform="translate(${x} ${y})"><path d="M0-14v8" stroke="#4a3020" stroke-width="2"/><ellipse rx="10" ry="9" fill="url(#gam)"/><path d="M-7-8Q0-4 7-8L3-11h-6z" fill="#5D6B2B"/><ellipse cx="-3.5" cy="-2" rx="2.6" ry="2" fill="#FFD9A0" opacity=".8"/></g>`;
const tree=()=>{
const fruit=[[-106,-176],[-72,-214],[-30,-236],[18,-264],[62,-228],[100,-182],[-2,-188],[40,-154],[-88,-144],[124,-140],[-44,-182],[82,-270],[-20,-294],[30,-216]].map(([x,y])=>persimmon(x,y,'fruit')).join('');
const late=[[-106,-176],[60,-252],[100,-150]].map(([x,y])=>persimmon(x,y,'late')).join('');
seed=61;
const bloom=blobs.map(([cx,cy,r])=>list(9,()=>{const x=f(cx+rnd(-r,r)*.8),y=f(cy+rnd(-r,r)*.7);return `<g transform="translate(${x} ${y})"><circle r="${f(rnd(5,8))}" fill="#FFF1F0"/><circle cx="5" cy="3" r="4" fill="#F6B9C4"/><circle r="1.8" fill="#D9925A"/></g>`})).join('');
return `<g id="tree"><g transform="translate(704 392)">
<path d="M-30 3Q-14-4-14-40L4-44Q0-10 24 4z" fill="#4A3124"/>
<path d="${BR}" fill="#4A3124"/>
<path d="M-13-8C-17-60-21-108-12-160" fill="none" stroke="#9A7358" stroke-width="3.5" opacity=".6" stroke-linecap="round"/>
<path class="snow" d="${SNOWLINE}" fill="#F7FAFD"/>
<g class="crown">${leaves()}</g>
<g class="bloom">${bloom}</g>${fruit}${late}
</g></g>`};

const falls=()=>{
const make=(cls,n,d0,d1,sx,shape)=>{seed=cls.length*97+11;return `<g class="p-${cls}">${list(n,i=>{const x=f(rnd(20,880)),y=f(rnd(10,400)),d=f(rnd(d0,d1));
return `<g class="fall" style="--d:${d}s;--dl:-${f(rnd(0,d))}s;--sx:${f(rnd(sx[0],sx[1]))}px;--y0:${-y-30}px;--y1:${430-y}px"><g transform="translate(${x} ${y}) rotate(${cls==='summer'?0:f(rnd(-60,60))})">${shape(i)}</g></g>`})}</g>`};
return make('spring',44,7,13,[-90,40],i=>`<path d="M0-6C6-6 7 2 0 7C-7 2-6-6 0-6z" fill="${i%3?'#FCE3E6':'#F5AFC0'}"/>`)
+make('summer',90,.7,1.1,[-40,-30],()=>`<path d="M0 0l-2 26" stroke="#DCEBF5" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>`)
+make('autumn',24,8,15,[-120,90],i=>`<path d="M0-10Q10-4 6 5Q2 10 0 11Q-2 10-6 5Q-10-4 0-10z" fill="${['#C2491D','#E08A1E','#A52F1E'][i%3]}"/><path d="M0-8V13" stroke="#6b2a10" stroke-width="1"/>`)
+make('winter',80,8,16,[-50,50],i=>`<circle r="${2+i%3}" fill="#FFFFFF" opacity=".92"/>`)};

const ground=()=>{seed=5;
const dots=(n,fn)=>list(n,()=>fn(f(rnd(0,900)),f(rnd(332,420))));
return `<rect x="0" y="322" width="900" height="110" class="soil"/>
<path d="M0 326h900v14H0z" fill="#000" opacity=".22"/>
<g opacity=".55">${dots(150,(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="${f(rnd(1.5,4))}" ry="1.4" fill="#6d5236"/>`)}</g>
<g fill="#BFB19A">${[[470,418,54],[500,388,40],[520,362,30],[534,342,22]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y+3}" rx="${w}" ry="${w*.2}" fill="#4a3a28" opacity=".4"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.2}"/>`).join('')}</g>
<g class="p-spring">${dots(46,(x,y)=>`<path d="M${x} ${y}q-3-9-7-10M${x} ${y}q0-11 1-13M${x} ${y}q3-8 8-9" stroke="#6E9E45" stroke-width="2.4" fill="none"/>`)}${dots(60,(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="2.4" fill="#F9CDD5"/>`)}</g>
<g class="p-summer">${dots(64,(x,y)=>`<path d="M${x} ${y}q-4-10-9-11M${x} ${y}q0-13 2-16M${x} ${y}q4-9 10-10" stroke="#3F7A3A" stroke-width="2.8" fill="none"/>`)}<ellipse cx="590" cy="405" rx="70" ry="9" fill="#9FC0CC" opacity=".75"/><ellipse cx="430" cy="350" rx="38" ry="5" fill="#9FC0CC" opacity=".7"/></g>
<g class="p-autumn">${dots(130,(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="${f(rnd(4,8))}" ry="${f(rnd(2,4))}" transform="rotate(${f(rnd(-40,40))} ${x} ${y})" fill="${['#C2561D','#E0951F','#A53A1E','#C98A2C'][Math.floor(rnd(0,4))]}"/>`)}</g>
<g class="p-winter"><path d="M0 334Q150 322 300 336T620 332T900 334V430H0z" fill="#EEF3F8"/><path d="M0 374Q180 360 360 378T700 372T900 376" fill="none" stroke="#CBD8E6" stroke-width="7"/><g fill="#B9C8D8">${[[520,416],[498,398],[526,382],[508,366],[530,352]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="4"/>`).join('')}</g></g>`};

const maru=()=>{
const vx=450,vy=150,y0=432,k=(510-vy)/(y0-vy);
return `<rect x="0" y="424" width="900" height="9" fill="#D7A86C"/>
<rect x="0" y="432" width="900" height="78" fill="#A8713F"/>
${list(17,i=>{const x=-120+i*72,x2=vx+(x-vx)*k,xn=x+72,xn2=vx+(xn-vx)*k;return `<path d="M${x} ${y0}H${xn}L${f(xn2)} 510H${f(x2)}z" fill="${['#AF7845','#9E6938','#B98350','#A4703F'][i%4]}" stroke="#5E3A1E" stroke-width="2"/><path d="M${x+22} ${y0+6}L${f(vx+(x+22-vx)*k)} 508M${x+50} ${y0+20}L${f(vx+(x+50-vx)*(k-.05))} 496" stroke="#7E5029" stroke-width="1.2" opacity=".55"/>`})}
<path d="M0 432h900v10H0z" fill="#3a2210" opacity=".35"/>
<path d="M0 424h900" stroke="#F1CB93" stroke-width="2"/>
<g id="tray" transform="translate(592 478)">
<ellipse cx="10" cy="24" rx="70" ry="9" fill="#2a1608" opacity=".45"/>
<path d="M-48 4L-54 24h9l8-18zM48 4l6 20h-9l-8-18z" fill="#3F2413"/>
<path d="M-60-8H60L54 6H-54z" fill="#5A341C"/>
<ellipse cy="-9" rx="62" ry="13" fill="#7A4A28"/><ellipse cy="-10" rx="54" ry="10" fill="#8E5A32"/>
<path d="M-34-30q0 20 14 20h8q14 0 14-20z" fill="#E9E4D6"/><ellipse cx="-16" cy="-30" rx="18" ry="4.5" fill="#C8BFA8"/><ellipse cx="-16" cy="-30" rx="14" ry="3" fill="#8A7B35"/>
<ellipse cx="28" cy="-12" rx="22" ry="6" fill="#E9E4D6"/><g fill="url(#gam)"><ellipse cx="21" cy="-19" rx="9" ry="8"/><ellipse cx="36" cy="-18" rx="9" ry="8"/></g>
<path class="steam" d="M-20-38q-7-8 0-16t0-16M-9-38q-5-7 0-13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
</g>`};

const yard=$('yard');
yard.innerHTML=`<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop id="sky0" offset="0"/><stop id="sky1" offset=".55"/></linearGradient>
<linearGradient id="glaze" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4A2C1F"/><stop offset=".3" stop-color="#7A4A30"/><stop offset="1" stop-color="#1B0F0A"/></linearGradient>
<radialGradient id="gam" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFA63A"/><stop offset="1" stop-color="#C9460F"/></radialGradient>
<linearGradient id="tile" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A4248"/><stop offset=".4" stop-color="#7B858C"/><stop offset="1" stop-color="#2D343A"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFC45A" stop-opacity="0"/></radialGradient>
<clipPath id="peak"><path d="M0 196Q90 116 170 156Q262 42 366 132Q430 96 500 146Q580 52 690 122Q780 82 900 150V330H0z"/></clipPath>
<clipPath id="gclip"><rect x="0" y="326" width="900" height="98"/></clipPath>
</defs>
<rect width="900" height="510" fill="url(#sky)"/>
<g id="stars">${(seed=99,list(60,()=>`<circle cx="${f(rnd(0,900))}" cy="${f(rnd(4,170))}" r="${f(rnd(.8,2))}" fill="#fff"/>`))}</g>
<g id="sun"><circle r="62" fill="url(#glow)"/><circle id="sunCore" r="22" fill="#FFF3C4"/></g>
<g id="moon"><circle r="44" fill="url(#glow)" opacity=".4"/><path d="M6-19A20 20 0 1 0 6 19A25 25 0 0 1 6-19z" fill="#FFF6D5"/></g>
<path class="m1" d="M0 196Q90 116 170 156Q262 42 366 132Q430 96 500 146Q580 52 690 122Q780 82 900 150V330H0z"/>
<path class="m2" d="M0 224Q100 160 200 196Q300 132 420 194Q520 140 620 182Q730 120 900 196V330H0z"/>
<path class="snow" clip-path="url(#peak)" d="M0 0H900V118L850 132L812 112L770 134L720 118L690 140L650 108L610 122L580 98L548 120L500 146L450 118L420 132L366 150L330 112L296 126L264 92L230 122L200 134L170 176L120 150L90 138L0 196z" fill="#EEF3F8"/>
<path d="M0 250Q200 214 450 236T900 228V330H0z" fill="#22301c" opacity=".2"/>
<g transform="translate(-6 -10)">${roof()}</g>
<g id="wall">${stones()}<rect x="-4" y="281" width="908" height="6" fill="#4A5258"/>${tiles(-6,906,273,8)}<path d="M-4 272h908" stroke="#2C3338" stroke-width="7"/><path class="snow" d="M-4 270h908" stroke="#F7FAFD" stroke-width="7" stroke-linecap="round"/></g>
${ground()}
<g clip-path="url(#gclip)"><g id="cast" fill="#1a1008"><g id="castTree"><path d="M680 392L696 220H712L720 392z"/><g class="castCrown">${blobs.map(([x,y,r])=>`<circle cx="${704+x}" cy="${392+y}" r="${r*.72}"/>`).join('')}</g></g><g id="castJars">${[[188,376,56,66],[254,374,66,82],[328,376,58,70]].map(([x,y,w,h])=>`<ellipse cx="${x}" cy="${y-h/2}" rx="${w/2}" ry="${h/1.7}"/>`).join('')}</g></g></g>
${jars()}
${tree()}
<g id="falls">${falls()}</g>
${maru()}
<rect id="warm" width="900" height="510" fill="#FF8A3C" style="mix-blend-mode:soft-light"/>
<rect id="night" width="900" height="510" fill="#16204A" style="mix-blend-mode:multiply"/>
<g id="lights">${[180,388,500].map(x=>`<circle cx="${x}" cy="255" r="46" fill="url(#glow)" opacity=".5"/><rect x="${x-20}" y="243" width="40" height="22" fill="#FFCC6A" opacity=".92"/><path d="M${x-7} 243v22M${x+7} 243v22M${x-20} 254h40" stroke="#6b4018" stroke-width="1.6"/>`).join('')}</g>`;

seed=41;
const crownShade=blobs.map(([x,y,r])=>list(24,()=>{const a=f(x+rnd(-r,r)*.8),b=f(y+rnd(-r,r)*.7);return `<ellipse cx='${a}' cy='${b}' rx='11' ry='6' transform='rotate(${f(rnd(-70,70))} ${a} ${b})'/>`})).join('');
const shadeUrl=crown=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-190 -360 340 360'><path d='${BR}' fill='#3a2a16'/><g fill='#3a2a16'>${crown?crownShade:''}</g></svg>`)}")`;

seed=311;
const hanji=`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>${list(150,()=>{const x=f(rnd(0,240)),y=f(rnd(0,240));return `<path d='M${x} ${y}q${f(rnd(-7,7))} ${f(rnd(-7,7))} ${f(rnd(-14,14))} ${f(rnd(-14,14))}' fill='none' stroke='#7a5c30' stroke-width='${f(rnd(.4,1))}' opacity='${f(rnd(.2,.5))}'/>`})}</svg>`;
$('scene').style.setProperty('--hanji',`url("data:image/svg+xml,${encodeURIComponent(hanji)}")`);

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);

const SEASON={
spring:{soil:'#C6A477',m1:'#9DB3C2',m2:'#7FA274',lf:['#C9DE7E','#A9C862','#86AA4B'],crown:.55,thin:false},
summer:{soil:'#9C805A',m1:'#7E9AA8',m2:'#44704A',lf:['#6FAE4C','#438A3A','#2A662F'],crown:1,thin:true},
autumn:{soil:'#C29A6B',m1:'#99A0B4',m2:'#A8683E',lf:['#F0A02C','#D5631F','#A93C1C'],crown:1,thin:false},
winter:{soil:'#DDE3EA',m1:'#AFC0D4',m2:'#8294A6',lf:['#fff','#fff','#fff'],crown:0,thin:false}
};
const SKY=[[6,'#7E8CB6','#F4C3A2',.3,.14,.5],[9,'#7FB6E0','#E7F0E6',0,0,0],[13,'#5FA6DE','#D8ECF4',0,0,0],[16.5,'#82ADDA','#F7DDA8',0,.5,0],[18.5,'#6C6AA6','#F29A62',.18,.8,.45],[20,'#2C3766','#8A6284',.5,.2,.9],[23,'#0C1230','#252F55',.64,0,1]];
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hourName=h=>{const H=Math.floor(h),m=h%1?' 30분':'';return (H<12?'아침 ':H<18?'오후 ':H<21?'저녁 ':'밤 ')+(H>12?H-12:H)+'시'+m};

const KEY_P='hanok-plan';
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
const st={season:S.seasons.some(x=>x.id===S.initialSeason)?S.initialSeason:S.seasons[0].id,hour:S.initialHour,room:S.rooms.some(r=>r.id===S.initialRoom)?S.initialRoom:S.rooms[0].id,nights:S.initialNights,people:S.initialPeople,bf:!!S.initialBreakfast,open:1};
try{const o=JSON.parse(sessionStorage.getItem(KEY_P)||'null');if(o){if(S.themes.some(t=>t.id===o.theme))themeId=o.theme;if(S.seasons.some(x=>x.id===o.season))st.season=o.season;if(S.rooms.some(x=>x.id===o.room))st.room=o.room;['hour','nights','people','open'].forEach(k=>{if(Number.isFinite(o[k]))st[k]=o[k]});st.bf=!!o.bf;st.touched=!!o.touched}}catch{}
const save=()=>{try{sessionStorage.setItem(KEY_P,JSON.stringify({...st,theme:themeId}))}catch{}};

const narrow=matchMedia('(max-width:700px)'),JARS='translate(528 396) scale(.74) translate(-267 -396)';
const layout=()=>{
const n=narrow.matches;
$('jars').setAttribute('transform',n?JARS:'');
$('tree').setAttribute('transform',n?'translate(-46 0)':'');
$('tray').setAttribute('transform',n?'translate(556 480)':'translate(560 478)');
yard.setAttribute('viewBox',n?'200 0 640 510':'0 0 900 510');
};
narrow.addEventListener('change',layout);layout();

const light=()=>{
const h=st.hour;let i=0;while(i<SKY.length-2&&h>SKY[i+1][0])i++;
const a=SKY[i],b=SKY[i+1],t=clamp((h-a[0])/(b[0]-a[0]),0,1),L=n=>a[n]+(b[n]-a[n])*t;
const dark=L(3),lamp=L(5),winter=st.season==='winter';
$('sky0').setAttribute('stop-color',mix(a[1],b[1],t));$('sky1').setAttribute('stop-color',mix(a[2],b[2],t));
$('night').style.opacity=dark;$('warm').style.opacity=L(4);
$('lights').style.opacity=lamp;$('stars').style.opacity=clamp((h-19)/2,0,1);
const p=(h-6)/13.3,up=p<=1,el=Math.sin(clamp(p,0,1)*Math.PI);
const sx=110+680*clamp(p,0,1),sy=212-el*(winter?120:178);
$('sun').setAttribute('transform',`translate(${f(sx)} ${f(sy)})`);$('sun').style.display=up?'':'none';
$('sunCore').setAttribute('fill',mix('#FF9C54','#FFF6CE',clamp(el*1.5,0,1)));
$('moon').style.display=h>19?'':'none';$('moon').setAttribute('transform',`translate(${f(330+(h-19)*40)} ${f(116-(h-19)*14)})`);
const kx=up?clamp((450-sx)/340*(1.2-el*.5),-1.1,1.1):-.35,ky=up?clamp(.14+(1-el)*.34+(winter?.1:0),.14,.56):.16;
[['castTree',704,392],['castJars',260,380]].forEach(([id,bx,by])=>{
const move=narrow.matches?(id==='castTree'?'translate(-46 0)':JARS):'';
$(id).setAttribute('transform',`${move} matrix(1 0 ${f(-kx*10)/10} ${-ky} ${f(kx*by)} ${f(by*(1+ky))})`)});
$('cast').style.opacity=up?(st.season==='summer'?.18:.34):.2;
document.body.style.setProperty('--day',(1-dark/.64).toFixed(2));
document.body.style.setProperty('--lamp',lamp.toFixed(2));
$('hourText').textContent=hourName(h);$('hour').value=h;$('hour').setAttribute('aria-valuetext',hourName(h));
};

const season=()=>{
const c=SEASON[st.season];
yard.querySelector('.soil').style.fill=c.soil;
yard.querySelector('.m1').style.fill=c.m1;yard.querySelector('.m2').style.fill=c.m2;
c.lf.forEach((col,i)=>yard.querySelectorAll('.lf'+(i+1)).forEach(e=>e.style.fill=col));
$('scene').style.setProperty('--shade',shadeUrl(c.crown));
yard.querySelector('.crown').style.display=c.crown?'':'none';
yard.querySelector('.castCrown').style.display=c.crown?'':'none';
yard.querySelectorAll('ellipse.lf1,ellipse.lf2,ellipse.lf3').forEach((e,i)=>e.style.display=st.season==='spring'&&i%2?'none':'');
const show=(sel,on)=>yard.querySelectorAll(sel).forEach(e=>e.style.display=on?'':'none');
Object.keys(SEASON).forEach(k=>show('.p-'+k,k===st.season));
show('.snow',st.season==='winter');show('.bloom',st.season==='spring');show('.fruit',st.season==='autumn');show('.late',st.season==='winter');show('.steam',st.season!=='summer');
yard.setAttribute('aria-label',`${S.seasons.find(x=>x.id===st.season)?.name||''} 마당, 기와지붕과 돌담, 장독과 감나무`);
};

const door=()=>{
document.body.style.setProperty('--open',st.open.toFixed(3));
const pct=Math.round(st.open*100);
$('ringL').setAttribute('aria-valuenow',pct);$('ringL').setAttribute('aria-valuetext',pct+'% 열림');
$('doorBtn').textContent=st.open>.5?'문 닫기':'문 열기';
};

$('seasons').innerHTML=S.seasons.map(x=>`<button type="button" data-season="${x.id}">${esc(x.name)}</button>`).join('');
$('roomPick').innerHTML=S.rooms.map(r=>`<button type="button" data-room="${r.id}"><b>${esc(r.name)}</b><span>${esc(r.size)}·${r.max}명까지</span></button>`).join('');
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)} 색" title="${esc(t.name)}"><i></i></button>`).join('');

const curRoom=()=>S.rooms.find(r=>r.id===st.room)||S.rooms[0];
const curSeason=()=>S.seasons.find(x=>x.id===st.season)||S.seasons[0];
const calc=()=>{
const r=curRoom(),s=curSeason();
st.people=clamp(st.people,1,r.max);st.nights=clamp(st.nights,1,14);
const night=Math.round(r.price*s.rate/100)*100+Math.max(0,st.people-r.base)*S.extraPerson;
const meal=st.bf?S.breakfast.price*st.people:0;
return {r,s,total:(night+meal)*st.nights};
};
const update=()=>{
const {r,s,total}=calc();
$('total').textContent=won(total);
$('note').textContent=`${s.name} ${s.rate>1?`성수기, 방값 ${Math.round((s.rate-1)*100)}% 더함`:'평소 값'}`;
$('nights').textContent=st.nights+'박';
const pax=st.people;
$('f-season').value=s.name;$('f-room').value=r.name;$('f-nights').value=st.nights+'박';$('f-people').value=pax+'명';$('f-bf').value=st.bf?'포함':'없음';$('f-won').value=won(total);
$('slip').innerHTML=`<b>${won(total)}</b><p>${esc(r.name)} · ${esc(s.name)} · ${st.nights}박 · ${pax}명<br>아침상 ${st.bf?'포함':'없음'}</p>`;
document.querySelectorAll('[data-info]').forEach(a=>a.hidden=a.dataset.info!==st.room);
document.querySelectorAll('[data-cell]').forEach(td=>{const [rid,sid]=td.dataset.cell.split('|');td.className=sid===st.season?(rid===st.room?'on':'col'):''});
$('bf2').setAttribute('aria-pressed',st.bf);$('people').textContent=st.people+'명';
$('bf').setAttribute('aria-pressed',st.bf);
document.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.season===st.season));
document.querySelectorAll('[data-room]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.room===st.room));
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));
document.querySelectorAll('[data-step]').forEach(b=>{const k=b.dataset.step,v=st[k]+Number(b.dataset.d);b.disabled=v<1||v>(k==='people'?r.max:14)});
save();
};

const pick=()=>{st.touched=true;update();syncText()};
const paint=id=>{themeId=(S.themes.find(t=>t.id===id)||S.themes[0]).id;document.body.dataset.d=themeId;update()};
window.paintShop=paint;

$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});
$('seasons').addEventListener('click',e=>{const b=e.target.closest('[data-season]');if(!b)return;st.season=b.dataset.season;season();light();pick()});
$('roomPick').addEventListener('click',e=>{const b=e.target.closest('[data-room]');if(b){st.room=b.dataset.room;pick()}});
document.querySelector('.band').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b){st[b.dataset.step]+=Number(b.dataset.d);pick()}});
$('bf').addEventListener('click',()=>{st.bf=!st.bf;pick()});
$('hour').addEventListener('input',e=>{st.hour=Number(e.target.value);light();save()});

let anim=0;
const slide=to=>{
cancelAnimationFrame(anim);
if(matchMedia('(prefers-reduced-motion:reduce)').matches){st.open=to;door();save();return}
const from=st.open,t0=performance.now();
const run=now=>{const t=clamp((now-t0)/700,0,1),k=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;st.open=from+(to-from)*k;door();if(t<1)anim=requestAnimationFrame(run);else save()};
anim=requestAnimationFrame(run);
};
$('doorBtn').addEventListener('click',()=>slide(st.open>.5?0:1));
[['doorL',-1],['doorR',1]].forEach(([id,dir])=>{
const el=$(id);let start=null;
el.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(anim);start={x:e.clientX,o:st.open};try{el.setPointerCapture(e.pointerId)}catch{}});
el.addEventListener('pointermove',e=>{if(!start)return;const travel=$('scene').clientWidth*(narrow.matches?.18:.25);st.open=clamp(start.o+dir*(e.clientX-start.x)/travel,0,1);door()});
const end=()=>{if(start){start=null;save()}};
el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
});
$('ringL').addEventListener('keydown',e=>{
const d={ArrowLeft:.2,ArrowUp:.2,ArrowRight:-.2,ArrowDown:-.2,Home:-1,End:1}[e.key];
if(d===undefined){if(e.key==='Enter'||e.key===' '){e.preventDefault();slide(st.open>.5?0:1)}return}
e.preventDefault();cancelAnimationFrame(anim);st.open=clamp(st.open+d,0,1);door();save();
});

const form=$('form'),KEY='hanok-ask',kinds=['예약 문의','날짜 바꾸기','집 전체 빌리기','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const saveAsk=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const orderSummary=()=>{const {r,s,total}=calc();return `[고른 것] ${r.name} · ${s.name} · ${st.nights}박 · ${st.people}명 · 아침상 ${st.bf?'포함':'없음'} · 합계 ${won(total)}`};
const syncText=()=>{const ta=$('f-text'),stripped=ta.value.replace(/^\[고른 것\][^\n]*\n*/gm,'').replace(/^\n+/,''),line=orderSummary();ta.value=stripped?`${line}\n\n${stripped}`:line;saveAsk()};
const roomArt=(r,i)=>{
const beds=Array.from({length:r.max},(_,k)=>{const x=34+(k%3)*58,y=196-Math.floor(k/3)*30;return `<ellipse cx="${x+26}" cy="${y+30}" rx="32" ry="6" fill="#1a0d06" opacity=".3"/><rect x="${x}" y="${y}" width="52" height="30" rx="8" fill="${['#B8432C','#2D5C8A','#4B7F5A','#D9952B','#8A3B5E'][k%5]}"/><rect x="${x+4}" y="${y+4}" width="44" height="8" rx="4" fill="#F6ECD9"/>`}).join('');
const view=[['#F2C27A','#C45A2A'],['#9CC7E8','#E08A1E'],['#B9D8C2','#5A8A55']][i%3];
return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(r.name)} 안 그림">
<rect width="400" height="180" fill="#E9DCC0"/><rect y="180" width="400" height="80" fill="#C99A52"/><path d="M0 180L60 260M100 180L130 260M200 180V260M300 180L270 260M400 180L340 260" stroke="#9A7136" stroke-width="2"/>
<rect width="400" height="16" fill="#5A3A22"/><rect y="174" width="400" height="8" fill="#5A3A22"/><rect x="14" width="14" height="180" fill="#6B452A"/><rect x="372" width="14" height="180" fill="#6B452A"/>
<rect x="${180+i*14}" y="34" width="${150-i*10}" height="140" fill="${view[0]}"/><circle cx="${262+i*14}" cy="70" r="14" fill="#FFF3C4"/><path d="M${180+i*14} 140q40-34 80-6t${70-i*10}-10v50h-${150-i*10}z" fill="${view[1]}"/><path d="M${180+i*14} 156h${150-i*10}v18h-${150-i*10}z" fill="#B07C45"/>
<rect x="${180+i*14}" y="34" width="${150-i*10}" height="140" fill="none" stroke="#5A3A22" stroke-width="8"/><rect x="${140+i*14}" y="34" width="40" height="140" fill="#F6EEDA" stroke="#5A3A22" stroke-width="5"/><path d="M${153+i*14} 34v140M${167+i*14} 34v140M${140+i*14} 70h40M${140+i*14} 105h40M${140+i*14} 140h40" stroke="#5A3A22" stroke-width="2"/>
<path d="M60 40h60v70H60z" fill="#F6EEDA" stroke="#5A3A22" stroke-width="5"/><path d="M80 40v70M100 40v70M60 75h60" stroke="#5A3A22" stroke-width="2"/>
<polygon points="${190+i*14},182 ${320+i*4},182 ${350},260 ${140},260" fill="#FFF0C4" opacity=".28"/>
${beds}
<ellipse cx="338" cy="236" rx="42" ry="6" fill="#1a0d06" opacity=".35"/><path d="M304 214h68v8h-68zM310 222l-4 16h8l4-16zM358 222l4 16h8l-4-16z" fill="#4C2A14"/></svg>`};

$('roomsTitle').textContent=`방은 ${['하나','둘','셋','넷','다섯','여섯'][S.rooms.length-1]||S.rooms.length+'개'}입니다`;
$('planRooms').innerHTML=S.rooms.map(r=>`<button type="button" data-room="${r.id}" style="flex:${parseFloat(r.size)||3} 1 0"><b>${esc(r.name)}</b><span>${esc(r.size)}</span><span>${r.max}명까지</span><i class="beds" aria-hidden="true">${'<em></em>'.repeat(r.max)}</i></button>`).join('');
$('roomInfo').innerHTML=S.rooms.map((r,i)=>`<article data-info="${r.id}"><div class="photo" data-i="${i}">${r.image?`<img src="${esc(r.image)}" alt="${esc(r.name)}">`:roomArt(r,i)}</div><h3>${esc(r.name)}</h3><p class="meta">${esc(r.size)} · 기본 ${r.base}명, ${r.max}명까지 · 평소 ${won(r.price)}</p><p>${esc(r.text)}</p></article>`).join('');
$('roomInfo').querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{const box=img.parentElement,i=Number(box.dataset.i);box.innerHTML=roomArt(S.rooms[i],i)},{once:true}));
$('planRooms').addEventListener('click',e=>{const b=e.target.closest?.('[data-room]');if(b){st.room=b.dataset.room;pick()}});

const priceOf=(r,s)=>Math.round(r.price*s.rate/100)*100;
$('priceHead').innerHTML=`<tr><th scope="col">방</th>${S.seasons.map(s=>`<th scope="col" data-col="${s.id}"><b>${esc(s.name)}</b><span>${esc(s.note)}</span></th>`).join('')}</tr>`;
$('priceBody').innerHTML=S.rooms.map(r=>`<tr data-row="${r.id}"><th scope="row">${esc(r.name)}<span>${r.base}명 기준</span></th>${S.seasons.map(s=>`<td data-cell="${r.id}|${s.id}">${priceOf(r,s).toLocaleString('ko-KR')}</td>`).join('')}</tr>`).join('');
$('addon').innerHTML=`<li><span>기본 인원을 넘으면 한 사람에</span><b>하룻밤 ${won(S.extraPerson)}</b></li><li><span>아침상은 한 사람에</span><b>한 끼 ${won(S.breakfast.price)}</b></li>`;

const DIAL=(h,r)=>{const a=(h-12)/24*Math.PI*2-Math.PI/2+Math.PI;const b=(h/24)*Math.PI*2+Math.PI/2;return [f(200+Math.cos(b)*r),f(200+Math.sin(b)*r)]};
const arc=(h0,h1,r)=>{const [x0,y0]=DIAL(h0,r),[x1,y1]=DIAL(h1,r);return `M200 200L${x0} ${y0}A${r} ${r} 0 ${((h1-h0+24)%24)>12?1:0} 1 ${x1} ${y1}z`};
$('dial').innerHTML=`<circle cx="204" cy="208" r="188" fill="#0d1f18" opacity=".45"/><circle cx="200" cy="200" r="188" fill="#7A4A22"/><circle cx="200" cy="200" r="176" fill="#E7D3A6"/>
<path d="${arc(6,18,164)}" fill="#F6DC8A"/><path d="${arc(18,6,164)}" fill="#1F3A5F"/>
${Array.from({length:24},(_,h)=>{const [a,b]=DIAL(h,164),[c,d]=DIAL(h,h%6?154:146);return `<path d="M${a} ${b}L${c} ${d}" stroke="${h>5&&h<19?'#4C2A14':'#F6ECD9'}" stroke-width="${h%6?1.5:3.5}"/>`}).join('')}
${[[0,'밤'],[6,'아침'],[12,'낮'],[18,'저녁']].map(([h,t])=>{const [x,y]=DIAL(h,118);return `<text x="${x}" y="${h%12?y-10:y+6}" text-anchor="middle" font-size="18" font-weight="700" fill="${h?'#4C2A14':'#F6ECD9'}">${t}</text>`}).join('')}
<g id="shadowHand"><path d="M196 200L200 44L204 200z" fill="#8C3223"/></g><circle cx="200" cy="200" r="20" fill="#7A4A22"/><circle cx="200" cy="200" r="9" fill="#E9B94A"/>
${S.day.map((d,i)=>{const [x,y]=DIAL(d.hour,182);return `<circle data-dot="${i}" cx="${x}" cy="${y}" r="11" fill="#F6ECD9" stroke="#8C3223" stroke-width="4"/>`}).join('')}`;
let dayIdx=0;
$('dayList').innerHTML=S.day.map((d,i)=>`<li><button type="button" data-day="${i}"><time>${hourName(d.hour)}</time><span>${esc(d.name)}</span></button></li>`).join('');
const showDay=i=>{dayIdx=i;const d=S.day[i];if(!d)return;
document.querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.day)===i));
document.querySelectorAll('[data-dot]').forEach(c=>c.setAttribute('fill',Number(c.dataset.dot)===i?'#8C3223':'#F6ECD9'));
$('shadowHand').setAttribute('transform',`rotate(${d.hour/24*360+180} 200 200)`);
$('dayName').textContent=d.name;$('dayDesc').textContent=d.text};
$('dayList').addEventListener('click',e=>{const b=e.target.closest?.('[data-day]');if(b)showDay(Number(b.dataset.day))});
$('dayLook').addEventListener('click',()=>{const d=S.day[dayIdx];st.hour=clamp(d.hour,6,23);slide(1);light();save();$('top').scrollIntoView()});
showDay(0);

const bowl=(n,i)=>{
const kind=/밥/.test(n)?0:/국|탕|찌개/.test(n)?1:/찜|계란/.test(n)?2:/나물/.test(n)?3:/김치/.test(n)?4:/김/.test(n)?5:3;
const food=[
'<ellipse cx="50" cy="44" rx="28" ry="17" fill="#FFFDF4"/><path d="M34 42q4-4 8 0M48 36q4-4 8 0M58 46q4-4 8 0M44 50q4-3 8 0" stroke="#D9D2BC" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
'<ellipse cx="50" cy="46" rx="31" ry="21" fill="#B57A2E"/><rect x="36" y="38" width="11" height="10" rx="2" fill="#F7F0D8"/><rect x="55" y="48" width="11" height="10" rx="2" fill="#F7F0D8"/><circle cx="60" cy="38" r="6" fill="#9CBB52"/><circle cx="41" cy="55" r="5" fill="#9CBB52"/>',
'<ellipse cx="50" cy="46" rx="30" ry="20" fill="#F7C948"/><ellipse cx="44" cy="40" rx="12" ry="7" fill="#FFE08A"/><path d="M52 44l8-3M46 54l9 2M62 52l5-4" stroke="#4F8A3A" stroke-width="3" stroke-linecap="round"/>',
'<path d="M24 50q10-24 26-14q16-10 26 10q-6 20-26 18q-22 4-26-14z" fill="#4F7A38"/><path d="M30 46q14 4 22-8M40 58q12-2 26-14M36 36q10 14 30 14" stroke="#87AE55" stroke-width="3" fill="none" stroke-linecap="round"/>',
'<path d="M24 52q4-22 24-20q22-6 28 16q-8 20-28 16q-20 4-24-12z" fill="#C73A22"/><path d="M32 48q12-10 34-4M36 58q14-4 30 0" stroke="#F4C9A0" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
'<g stroke="#4E6B45" stroke-width="1.5" fill="#1F2E22"><path d="M26 36l30-6 4 26-30 6z"/><path d="M34 40l30-4 2 24-30 4z"/><path d="M44 38l30 2-3 25-30-3z"/></g>'][kind];
const dish=kind<2?['#C9A55A','#8E6B2B']:kind===2?['#3A2C26','#1D1411']:['#F2EEE2','#B9B2A0'];
return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="54" cy="58" rx="45" ry="42" fill="#1a0800" opacity=".35"/><circle cx="50" cy="48" r="44" fill="${dish[1]}"/><circle cx="50" cy="46" r="43" fill="${dish[0]}"/><circle cx="50" cy="47" r="35" fill="${dish[1]}" opacity=".55"/>${food}<path d="M16 34q12-24 40-26" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/></svg>`};
const dishes=S.breakfast.dishes;
$('soban').innerHTML=`<svg class="board" viewBox="0 0 500 500" aria-hidden="true"><ellipse cx="262" cy="272" rx="232" ry="226" fill="#1a0800" opacity=".4"/><circle cx="250" cy="250" r="238" fill="#4A2310"/><circle cx="250" cy="246" r="232" fill="#8A4A20"/><circle cx="250" cy="246" r="212" fill="#A35C28"/><g stroke="#7E4118" stroke-width="2.5" fill="none" opacity=".6"><path d="M70 160q180-30 360 6M46 220q200 22 408-4M48 300q190-26 404 8M90 368q160 20 320-2M140 84q110 18 226 4"/></g><path d="M66 180A200 200 0 0 1 250 50" stroke="#fff" stroke-width="6" opacity=".25" fill="none" stroke-linecap="round"/></svg>
${dishes.map((d,i)=>{const n=dishes.length,a=-Math.PI/2+i/n*Math.PI*2,R=n<2?0:30,size=Math.min(30,180/Math.max(n,6));return `<button type="button" data-dish="${i}" aria-label="${esc(d.name)}" style="left:${f(50+Math.cos(a)*R-size/2)}%;top:${f(50+Math.sin(a)*R-size/2)}%;width:${f(size)}%">${bowl(d.name,i)}</button>`}).join('')}
<svg class="spoon" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="34" cy="26" rx="12" ry="16" fill="#D9B65A"/><path d="M32 40L36 96h7L39 39z" fill="#C29C40"/><path d="M60 10l4 86M72 10l-1 86" stroke="#C29C40" stroke-width="5" stroke-linecap="round"/></svg>`;
const showDish=i=>{const d=dishes[i];if(!d)return;document.querySelectorAll('[data-dish]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.dish)===i));$('dishName').textContent=d.name;$('dishText').textContent=d.text};
$('soban').addEventListener('click',e=>{const b=e.target.closest?.('[data-dish]');if(b)showDish(Number(b.dataset.dish))});
$('bfLead').textContent=`${S.breakfast.time}에 ${dishes.length}가지를 올린 상을 마루로 들여 드립니다. 한 사람에 ${won(S.breakfast.price)}입니다. 그릇을 누르면 무엇인지 나옵니다.`;
$('bf2').addEventListener('click',()=>{st.bf=!st.bf;pick()});
showDish(0);

const boardIcon=(t,i)=>{const k=/짐|가방/.test(t)?0:/불|초/.test(t)?1:/소리|조용/.test(t)?2:3;
return `<svg viewBox="0 0 100 100" aria-hidden="true">${['<path d="M36 30v-8q0-6 6-6h16q6 0 6 6v8" fill="none" stroke="currentColor" stroke-width="6"/><rect x="18" y="30" width="64" height="48" rx="8" fill="currentColor"/><path d="M36 30v48M64 30v48" stroke="var(--plank)" stroke-width="4"/><circle cx="30" cy="84" r="5" fill="currentColor"/><circle cx="70" cy="84" r="5" fill="currentColor"/>','<path d="M50 10q22 24 14 40q-4 10-14 10t-14-10q-8-16 14-40z" fill="currentColor"/><rect x="38" y="64" width="24" height="26" fill="currentColor"/><path d="M14 14l72 72" stroke="var(--plank)" stroke-width="12"/><path d="M14 14l72 72" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>','<path d="M50 14q-24 0-26 30q-2 20-10 28h72q-8-8-10-28q-2-30-26-30z" fill="currentColor"/><path d="M40 78q10 16 20 0z" fill="currentColor"/><path d="M86 24q10 12 8 28M14 24q-10 12-8 28" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>','<circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="50" cy="50" r="7" fill="currentColor"/>'][k]}</svg>`};
$('promises').innerHTML=S.promises.map((p,i)=>`<li><i class="cord" aria-hidden="true"></i><div class="plank">${boardIcon(p.title,i)}<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></li>`).join('');

const hostSvg=()=>`<svg viewBox="0 0 420 420" role="img" aria-label="상을 들고 마루에 선 집주인 그림">
<rect width="420" height="420" fill="#2F6250"/><circle cx="318" cy="98" r="54" fill="#E9B94A"/>
<path d="M0 100Q120 134 240 116L420 80V0H0z" fill="#27333B"/><g stroke="#73818A" stroke-width="5" fill="none">${Array.from({length:14},(_,i)=>`<path d="M${i*32} 4Q${i*32+8} 56 ${i*30+4} 112"/>`).join('')}</g><path d="M0 108Q120 142 240 124L420 88" stroke="#151D22" stroke-width="10" fill="none"/>
<rect x="30" y="130" width="22" height="220" fill="#6B452A"/><rect x="368" y="118" width="22" height="232" fill="#6B452A"/>
<rect y="340" width="420" height="80" fill="#A8713F"/><path d="M0 340h420" stroke="#F1CB93" stroke-width="5"/><path d="M60 340L20 420M150 340L130 420M240 340L250 420M330 340L370 420" stroke="#6B3F1E" stroke-width="3"/>
<ellipse cx="218" cy="372" rx="100" ry="14" fill="#1a0d06" opacity=".4"/>
<path d="M162 252Q138 320 130 368H302Q296 318 268 252Z" fill="#23406A"/><path d="M186 270q-8 50-12 98M244 270q10 50 14 98" stroke="#162B4A" stroke-width="4" fill="none"/>
<path d="M156 266Q158 196 190 180H240Q272 196 274 266Q216 280 156 266Z" fill="#F3EAD6"/><path d="M198 180L232 226L240 180" fill="#fff" stroke="#B8432C" stroke-width="6"/><path d="M230 224q-4 26-18 44M232 224q10 20 4 44" stroke="#B8432C" stroke-width="7" fill="none" stroke-linecap="round"/>
<rect x="202" y="158" width="28" height="28" fill="#E0AE8C"/><ellipse cx="216" cy="134" rx="34" ry="38" fill="#F0C9AC"/><path d="M181 138Q174 90 218 90Q262 90 252 142Q246 112 224 108Q200 122 181 138Z" fill="#241B18"/><circle cx="246" cy="164" r="17" fill="#241B18"/><path d="M232 168l32-10" stroke="#C9A45C" stroke-width="5" stroke-linecap="round"/><path d="M200 138q6-5 12 0M224 138q6-5 12 0M208 156q9 7 18 0" stroke="#4a2a1c" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M164 214Q132 256 158 276M266 214Q298 256 274 276" stroke="#E4D8BC" stroke-width="24" fill="none" stroke-linecap="round"/>
<path d="M126 270H306L296 290H136Z" fill="#5A341C"/><ellipse cx="216" cy="270" rx="92" ry="12" fill="#8A4A20"/><circle cx="156" cy="276" r="11" fill="#F0C9AC"/><circle cx="276" cy="276" r="11" fill="#F0C9AC"/>
<path d="M172 250q0 16 16 16t16-16zM226 248q0 18 20 18t20-18z" fill="#F2EEE2"/><ellipse cx="188" cy="250" rx="16" ry="4" fill="#fff"/><ellipse cx="246" cy="248" rx="20" ry="4" fill="#B57A2E"/><path d="M188 240q-8-10 0-20M246 236q-8-10 0-20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;
$('hostArt').innerHTML=S.host.image?`<img src="${esc(S.host.image)}" alt="${esc(S.host.name)}">`:hostSvg();
$('hostArt').querySelector('img')?.addEventListener('error',()=>{$('hostArt').innerHTML=hostSvg()},{once:true});
$('hostText').innerHTML=`<p class="role">${esc(S.host.role)}</p><h2>${esc(S.host.name)}</h2><p>${esc(S.host.bio)}</p>`;

$('map').innerHTML=`<rect width="560" height="360" fill="#D9C79A"/><path d="M0 300H560V360H0z" fill="#8C8579"/><path d="M0 330H560" stroke="#F6ECD9" stroke-width="4" stroke-dasharray="22 16"/>
<g fill="#A89C86">${Array.from({length:16},(_,i)=>`<rect x="${120+(i%2)*4}" y="${286-i*13}" width="26" height="11" rx="4"/>`).join('')}${Array.from({length:11},(_,i)=>`<rect x="${150+i*25}" y="${92+(i%2)*3}" width="23" height="12" rx="4"/>`).join('')}</g>
<path d="M172 298V126H410" stroke="#8C3223" stroke-width="10" fill="none" stroke-dasharray="4 16" stroke-linecap="round"/>
<g><rect x="360" y="24" width="160" height="78" fill="#3B454D"/><path d="M360 63H520" stroke="#97A2AA" stroke-width="6"/><rect x="388" y="102" width="44" height="14" fill="#7A4A22"/></g>
<g><rect x="56" y="262" width="52" height="38" rx="6" fill="#1F3A5F"/><rect x="64" y="270" width="36" height="14" fill="#CFE2F3"/></g>
<g fill="#4F7A38"><circle cx="300" cy="200" r="30"/><circle cx="332" cy="214" r="22"/><circle cx="488" cy="230" r="34"/><circle cx="70" cy="76" r="40"/><circle cx="104" cy="100" r="24"/></g><g fill="#D9772B"><circle cx="292" cy="192" r="5"/><circle cx="312" cy="210" r="5"/><circle cx="336" cy="208" r="5"/></g>
<g font-size="19" font-weight="700" fill="#241E17" text-anchor="middle"><text x="82" y="250">정류장</text><text x="440" y="146">대문</text><text x="244" y="84">돌담길</text></g>`;

try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}

document.body.dataset.d=themeId;
season();light();door();update();
if(st.touched)syncText();

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

form.addEventListener('input',()=>{result.textContent='';saveAsk()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);syncText()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
