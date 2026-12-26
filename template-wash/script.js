{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');

const SHAPES={
small:{x0:145,x1:856,top:64,sillY:306,wheels:[[278,285,55],[722,285,55]],
body:'M148 282C140 240 146 212 166 198C190 184 250 170 330 158C372 122 420 74 482 64C560 52 660 56 728 66C760 72 790 90 808 120C826 148 844 172 850 200C857 236 858 272 850 292C846 302 838 306 826 306L783 306A64 64 0 1 0 661 306L339 306A64 64 0 1 0 217 306L172 306C158 304 150 298 148 282Z',
ridge:'M166 198C190 184 250 170 330 158C372 122 420 74 482 64C560 52 660 56 728 66C760 72 790 90 808 120C826 148 844 172 850 200',
glass:['M350 158C388 124 432 84 486 76C505 73 520 72 534 72L540 156Z','M554 72C620 68 690 70 724 80C752 90 776 120 796 152L558 156Z'],
seats:[[470,156,1],[660,154,.9]],steer:[392,150],
seam:['M342 164C334 200 336 254 354 294L548 294L546 157','M800 158C770 184 682 210 656 294L548 294'],
handle:[[486,184],[660,180]],mirror:[356,152],
head:'M154 205C174 193 200 187 230 187C224 203 208 213 188 215L156 219Z',tail:'M818 142C836 162 846 184 850 208L826 206C818 186 814 164 818 142Z',
shoulder:'M164 208C330 178 640 176 846 188',sill:[339,661],plates:[[145,226],[845,232]],fog:[186,282],refl:[824,278],
cut:['M216 272C198 240 176 232 150 232','M784 270C798 240 830 230 852 230'],
bumpF:'M150 270L204 272L212 304L174 304Q154 300 150 270Z',bumpR:'M854 266L800 272L788 304L832 304Q850 300 854 266Z'},
sedan:{x0:46,x1:962,top:66,sillY:306,wheels:[[225,281,59],[775,281,59]],
body:'M50 278C42 240 46 212 66 200C100 186 180 172 296 162C350 128 410 84 468 72C540 60 625 64 680 84C728 102 772 134 806 154C860 158 920 162 944 174C962 190 966 240 956 286C952 300 942 306 928 306L839 306A68 68 0 1 0 711 306L289 306A68 68 0 1 0 161 306L78 306C62 304 54 296 50 278Z',
ridge:'M66 200C100 186 180 172 296 162C350 128 410 84 468 72C540 60 625 64 680 84C728 102 772 134 806 154C860 158 920 162 944 174',
glass:['M320 162C364 130 412 94 468 83C495 78 515 77 530 77L536 160Z','M550 77C600 76 645 80 676 92C712 106 744 130 770 152L554 160Z'],
seats:[[466,162,1],[652,160,.9]],steer:[372,155],
seam:['M310 170C298 200 302 258 322 296L545 296L542 162','M776 157C762 182 718 212 702 296L545 296'],
handle:[[480,188],[650,186]],mirror:[332,156],
head:'M58 206C82 194 112 190 142 190C138 204 122 214 100 216L58 221Z',tail:'M918 172C942 176 954 188 958 214L916 208C912 196 912 182 918 172Z',
shoulder:'M58 216C240 188 620 180 956 192',sill:[289,711],plates:[[47,232],[948,230]],fog:[104,282],refl:[906,280],
cut:['M160 272C140 240 100 228 58 232','M842 272C866 240 912 226 958 230'],
bumpF:'M51 270L126 274L142 304L82 304Q56 300 51 270Z',bumpR:'M960 268L874 272L860 304L928 304Q952 302 960 268Z'},
big:{x0:40,x1:960,top:46,sillY:302,wheels:[[222,274,66],[778,274,66]],
body:'M42 268C36 220 40 184 62 172C100 158 190 148 290 140C320 112 352 72 396 58C470 46 720 46 850 56C880 60 900 76 912 102C930 130 952 150 958 190C962 224 962 266 954 286C950 298 942 302 930 302L849 302A76 76 0 1 0 707 302L293 302A76 76 0 1 0 151 302L72 302C54 300 46 290 42 268Z',
ridge:'M62 172C100 158 190 148 290 140C320 112 352 72 396 58C470 46 720 46 850 56C880 60 900 76 912 102C930 130 952 150 958 190',
glass:['M316 140C344 114 372 78 406 68C440 62 490 60 530 60L532 138Z','M548 60L698 60L700 136L550 138Z','M716 61C780 60 828 62 850 68C874 78 886 98 900 128L718 134Z'],
seats:[[468,142,1.05],[640,142,1],[800,140,.82]],steer:[376,135],
seam:['M304 150C292 190 296 250 320 292L542 292L540 143','M710 140L712 196C700 214 698 250 696 292L542 292'],
handle:[[476,166],[648,164]],mirror:[322,134],
head:'M50 182C76 170 110 165 144 165C140 182 122 191 100 193L48 197Z',tail:'M922 124C944 148 954 170 956 198L930 196C924 170 920 148 922 124Z',
shoulder:'M50 194C260 164 640 160 958 172',sill:[293,707],plates:[[39,214],[951,214]],fog:[100,276],refl:[908,274],
cut:['M150 262C130 228 90 214 44 218','M850 262C872 228 920 214 958 216'],
bumpF:'M43 258L120 262L138 300L76 300Q48 296 43 258Z',bumpR:'M960 256L878 262L862 300L930 300Q956 298 960 256Z',rack:true},
truck:{x0:80,x1:958,top:40,sillY:304,wheels:[[232,288,52],[772,293,47]],truck:true,
body:'M86 282L84 190C84 170 90 156 98 146L140 66C150 48 166 42 190 42L392 40C412 40 422 50 422 70L422 290Q422 304 408 304L292 304A62 62 0 1 0 172 304L106 304C92 302 86 296 86 282Z',
ridge:'M86 190C86 168 90 156 98 146L140 66C150 48 166 42 190 42L392 40C412 40 422 50 422 70M436 164H954',
bed:'M436 164L952 164Q958 164 958 170L958 234Q958 240 952 240L438 240Q432 240 432 234L432 170Q432 164 436 164Z',
glass:['M152 74C158 62 168 56 186 56L288 54L292 146L112 149Z','M308 54L392 52C402 52 408 58 408 66L408 143L310 146Z'],
seats:[[244,150,1],[372,146,.85]],steer:[150,144],
seam:['M300 46L302 224','M108 160C104 180 104 200 108 214'],
handle:[[252,170]],mirror:[102,118],
head:'M86 196L126 194Q132 210 124 226L86 228Z',tail:'M944 174L956 174L956 216L944 216Z',
shoulder:'M88 178C180 164 330 162 420 162',sill:[293,418],plates:[[81,240],[944,244]],fog:[112,288],
cut:['M86 246C120 244 150 250 172 268'],
bumpF:'M84 262L128 264L156 304L104 304Q86 300 84 262Z'}
};

const seatSvg=([x,y,k],leather)=>{const c=leather?'url(#leather)':'#3a4459';return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-13" y="-62" width="28" height="24" rx="10" fill="${c}"/><rect x="-4" y="-40" width="8" height="8" fill="#8b95a4"/><path d="M-22 8C-24-22-14-34 2-34C18-34 26-24 30 8Z" fill="${c}"/><path d="M-10 6C-12-18-4-28 6-28" fill="none" stroke="${leather?'#ffd9a8':'#55607a'}" stroke-width="3" stroke-linecap="round"/></g>`};

const wheelSvg=([x,y,r],shiny)=>{
let spokes='';
for(let i=0;i<5;i++){spokes+=`<g transform="rotate(${i*72+8})"><path d="M-9 -8L-13 ${-r*.64}L-3 ${-r*.66}L-1 -10Z" fill="url(#rim)"/><path d="M1 -10L3 ${-r*.66}L13 ${-r*.64}L9 -8Z" fill="url(#rim)"/><path d="M-13 ${-r*.64}L-3 ${-r*.66}" stroke="#fff" stroke-width="1.5"/></g>`}
return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#tire)"/><circle r="${r-3}" fill="none" stroke="#3a3f48" stroke-width="1.5"/><circle r="${r*.8}" fill="none" stroke="#05060a" stroke-width="3"/><circle r="${r*.71}" fill="#11141b"/><circle r="${r*.52}" fill="url(#disc)"/><path d="M${r*.2} ${-r*.46}A${r*.5} ${r*.5} 0 0 1 ${r*.48} ${-r*.1}L${r*.3} ${-r*.04}A${r*.32} ${r*.32} 0 0 0 ${r*.12} ${-r*.28}Z" fill="#d8392f"/>${spokes}<circle r="${r*.68}" fill="none" stroke="url(#rim)" stroke-width="${r*.09}"/><circle r="${r*.73}" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/><circle r="15" fill="url(#rim)" stroke="#59616e"/><circle r="6" fill="#2b313c"/>${[0,1,2,3,4].map(i=>`<circle cx="${(10*Math.sin(i*1.2566)).toFixed(1)}" cy="${(-10*Math.cos(i*1.2566)).toFixed(1)}" r="1.8" fill="#4a515d"/>`).join('')}<path d="M${-r*.9} ${-r*.25}A${r*.93} ${r*.93} 0 0 1 ${-r*.25} ${-r*.9}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="${shiny?.8:.22}"/></g>`};

const star=(x,y,s,cls='glint')=>`<path class="${cls}" d="M${x} ${y-s}Q${x+s*.13} ${y-s*.13} ${x+s} ${y}Q${x+s*.13} ${y+s*.13} ${x} ${y+s}Q${x-s*.13} ${y+s*.13} ${x-s} ${y}Q${x-s*.13} ${y-s*.13} ${x} ${y-s}Z" fill="#fff"/>`;

const carSvg=(sh,color,f)=>{
const hi=mix(color,'#ffffff',.55),lo=mix(color,'#000000',.45),mid=mix(color,'#000000',.12);
const [fw,rw]=sh.wheels;
const paint=sh.truck?[sh.body,sh.bed]:[sh.body];
const drops=f.drop?sh.glass.map((d,gi)=>{const nums=d.match(/\d+/g).map(Number),xs=nums.filter((_,i)=>!(i%2)),ys=nums.filter((_,i)=>i%2),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),e=Math.max(...ys);let o='';for(let i=0;i<42;i++){const x=a+((i*73+gi*31)%97)/97*(b-a),y=c+((i*41+17)%89)/89*(e-c),r=2+(i%4)*.9;o+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r}" ry="${r*1.15}" fill="rgba(190,232,255,.45)" stroke="rgba(255,255,255,.75)" stroke-width=".8"/><circle cx="${(x-r*.3).toFixed(1)}" cy="${(y-r*.4).toFixed(1)}" r="${r*.3}" fill="#fff"/>`}return `<g clip-path="url(#g${gi})">${o}</g>`}).join(''):'';
const g=sh.glass[0].match(/\d+/g).map(Number);
return `<svg viewBox="0 20 1000 390" aria-hidden="true">
<defs>
<linearGradient id="paint" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="295"><stop offset="0" stop-color="${hi}"/><stop offset=".28" stop-color="${color}"/><stop offset=".52" stop-color="${mid}"/><stop offset=".56" stop-color="${mix(color,'#ffffff',.22)}"/><stop offset=".7" stop-color="${color}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.inside?'#c99a5c':'#6f93b8'}"/><stop offset=".5" stop-color="${f.inside?'#6b4a34':'#26384f'}"/><stop offset="1" stop-color="#101826"/></linearGradient>
<linearGradient id="leather" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e7a866"/><stop offset=".5" stop-color="#a65f2c"/><stop offset="1" stop-color="#70391a"/></linearGradient>
<linearGradient id="rim" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#b9c2cf"/><stop offset=".62" stop-color="#eef2f7"/><stop offset="1" stop-color="#6d7787"/></linearGradient>
<radialGradient id="tire"><stop offset=".7" stop-color="#232730"/><stop offset=".9" stop-color="#171a21"/><stop offset="1" stop-color="#07080c"/></radialGradient>
<radialGradient id="disc"><stop offset="0" stop-color="#4c535f"/><stop offset=".75" stop-color="#8a929f"/><stop offset="1" stop-color="#3b414c"/></radialGradient>
<radialGradient id="shadow"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".65" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="fadeG" gradientUnits="userSpaceOnUse" x1="0" y1="340" x2="0" y2="450"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ccc"/><stop offset="1" stop-color="#111"/></linearGradient>
<mask id="fade" maskUnits="userSpaceOnUse" x="0" y="340" width="1000" height="110"><rect x="0" y="340" width="1000" height="110" fill="url(#fadeG)"/></mask>
<clipPath id="bodyClip">${paint.map(d=>`<path d="${d}"/>`).join('')}</clipPath>
${sh.glass.map((d,i)=>`<clipPath id="g${i}"><path d="${d}"/></clipPath>`).join('')}
<linearGradient id="lampG" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="960" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff"/><stop offset=".43" stop-color="#fff"/><stop offset=".49" stop-color="#fff" stop-opacity=".08"/><stop offset=".55" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="soft" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<g mask="url(#fade)"><use href="#auto" transform="matrix(1 0 0 -.5 0 510)" id="mirrorImg" opacity=".5"/></g>
<g mask="url(#fade)"><g transform="matrix(1 0 0 -.5 0 510)" fill="#6b5234" id="mirrorDirt">${paint.map(d=>`<path d="${d}"/>`).join('')}${sh.wheels.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></g>
<ellipse cx="${(sh.x0+sh.x1)/2}" cy="338" rx="${(sh.x1-sh.x0)/2+26}" ry="17" fill="url(#shadow)"/>
<g id="auto">
${sh.wheels.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+9}" fill="#090b10"/>`).join('')}
${sh.truck?`<path d="M300 252H930V272H300Z" fill="#20242c"/><path d="M300 254H930" stroke="#596171" stroke-width="2"/><rect x="436" y="240" width="220" height="14" fill="#14171d"/><rect x="516" y="264" width="120" height="30" rx="14" fill="#333945"/><path d="M526 272H626" stroke="#7b8494" stroke-width="3"/><path d="M834 258h20l4 62h-24Z" fill="#15181e"/><path d="M434 164V92h16v72M434 116h16M434 140h16" fill="none" stroke="#9aa4b4" stroke-width="5"/>`:''}
<path d="${sh.body}" fill="url(#paint)" stroke="${mix(color,'#000000',.6)}" stroke-width="2"/>
${sh.truck?`<path d="${sh.bed}" fill="url(#paint)" stroke="${mix(color,'#000000',.6)}" stroke-width="2"/><path d="M436 172H954M436 232H954" stroke="${hi}" stroke-width="3" fill="none"/>${[520,608,696,784,872].map(x=>`<path d="M${x} 176V228" stroke="${lo}" stroke-width="3"/><path d="M${x+4} 176V228" stroke="${hi}" stroke-width="1.5"/>`).join('')}<rect x="436" y="190" width="14" height="22" rx="3" fill="#1d222b"/><rect x="926" y="190" width="14" height="22" rx="3" fill="#1d222b"/>`:''}
<g clip-path="url(#bodyClip)" fill="none">
${[[sh.ridge,7],[sh.ridge,21],[sh.shoulder,-6],[sh.shoulder,9]].map(([d,o],n)=>`<path d="${d}" stroke="url(#lampG)" stroke-width="${(f.shine?13:8)-(n%2)*3}" opacity="${f.shine?.8:.3}" transform="translate(0 ${o})" filter="url(#soft)"/><path d="${d}" stroke="url(#lampG)" stroke-width="${(f.shine?6:3)-(n%2)}" opacity="${f.shine?1:.7}" transform="translate(0 ${o})"/>`).join('')}
<path d="M30 262C300 246 700 246 980 254" stroke="url(#lampG)" stroke-width="12" opacity="${f.shine?.45:.18}" filter="url(#soft)"/>
${f.shine?`<path d="M${g[0]-90} 310L${g[0]+40} 40h40L${g[0]-50} 310ZM700 310L830 40h16L716 310Z" fill="#fff" opacity=".22"/>`:''}
</g>
${sh.glass.map((d,i)=>`<path d="${d}" fill="url(#glass)"/><g clip-path="url(#g${i})">${sh.seats.map(s=>seatSvg(s,f.leather)).join('')}${i===0?`<g transform="translate(${sh.steer[0]} ${sh.steer[1]}) rotate(24)"><ellipse rx="8" ry="27" fill="none" stroke="#0b0f16" stroke-width="6"/><ellipse rx="8" ry="27" fill="none" stroke="${f.leather?'#c98a4e':'#4b566b'}" stroke-width="2"/></g>`:''}<path d="M90 190L230 20h50L140 190ZM390 190L530 20h24L414 190ZM620 190L760 20h60L680 190Z" fill="#fff" opacity="${f.shine?.24:.14}"/></g>`).join('')}
${drops}
${sh.glass.map(d=>`<path d="${d}" fill="none" stroke="#0d1017" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="url(#rim)" stroke-width="2" stroke-linejoin="round"/>`).join('')}
${sh.seam.map(d=>`<path d="${d}" fill="none" stroke="${mix(color,'#000000',.68)}" stroke-width="2.6"/><path d="${d}" fill="none" stroke="${hi}" stroke-width="1" transform="translate(2.4 0)" opacity=".7"/>`).join('')}
${sh.handle.map(([x,y])=>`<rect x="${x-3}" y="${y-4}" width="42" height="14" rx="7" fill="${lo}"/><rect x="${x}" y="${y-2}" width="36" height="7" rx="3.5" fill="url(#rim)"/>`).join('')}
${sh.truck?'':`<path d="M${sh.sill[0]-4} ${sh.sillY-16}L${sh.sill[1]+4} ${sh.sillY-16}L${sh.sill[1]-6} ${sh.sillY}L${sh.sill[0]+6} ${sh.sillY}Z" fill="#171b23"/><path d="M${sh.sill[0]} ${sh.sillY-14}H${sh.sill[1]}" stroke="#8d97a8" stroke-width="2"/>`}
<path d="${sh.bumpF}" fill="#171b23"/>${sh.bumpR?`<path d="${sh.bumpR}" fill="#171b23"/>`:''}
${sh.wheels.map(([x,y,r])=>{if(sh.truck&&x>500)return'';const R=r+10,d=sh.sillY-y,w=Math.sqrt(R*R-d*d);return `<path d="M${(x-w).toFixed(1)} ${sh.sillY}A${R} ${R} 0 1 1 ${(x+w).toFixed(1)} ${sh.sillY}" fill="none" stroke="#161a21" stroke-width="7"/>`}).join('')}
${sh.cut.map(d=>`<path d="${d}" fill="none" stroke="${mix(color,'#000000',.6)}" stroke-width="2"/><path d="${d}" fill="none" stroke="${hi}" stroke-width="1" opacity=".7" transform="translate(0 2)"/>`).join('')}
${sh.plates.map(([x,y])=>`<rect x="${x}" y="${y}" width="11" height="28" rx="3" fill="#f4f6f8" stroke="#161a21" stroke-width="2.5"/>`).join('')}
<ellipse cx="${sh.fog[0]}" cy="${sh.fog[1]}" rx="13" ry="7" fill="#dbeaff" stroke="#59616e" stroke-width="2.5"/><circle cx="${sh.fog[0]-4}" cy="${sh.fog[1]-2}" r="2.5" fill="#fff"/>
${sh.refl?`<rect x="${sh.refl[0]}" y="${sh.refl[1]}" width="24" height="7" rx="3.5" fill="#d92b36" stroke="#5a0b12"/>`:''}
${sh.truck?`<path d="M${rw[0]-60} 296C${rw[0]-54} 222 ${rw[0]+54} 222 ${rw[0]+60} 296" fill="none" stroke="#1a1e26" stroke-width="11"/>`:''}
${sh.rack?`<path d="M440 52V40H800V52M560 40V50M680 40V50" fill="none" stroke="url(#rim)" stroke-width="6"/><path d="M440 40H800" stroke="#c4ccd8" stroke-width="5"/>`:''}
<path d="${sh.head}" fill="#e8f4ff" stroke="#39414f" stroke-width="3"/>
${(()=>{const n=sh.head.match(/\d+/g).map(Number),x=n[0]+30,y=(n[1]+n[n.length-1])/2-6;return `<circle cx="${x}" cy="${y}" r="9" fill="url(#disc)" stroke="#fff" stroke-width="2"/><circle cx="${x-3}" cy="${y-3}" r="3" fill="#fff"/><path d="M${x+14} ${y-5}h22M${x+14} ${y+2}h16" stroke="#9fc4e6" stroke-width="2.5"/>`})()}
<path d="${sh.tail}" fill="#c41f2c" stroke="#5a0b12" stroke-width="2"/><path d="${sh.tail}" fill="none" stroke="#ff9a9a" stroke-width="1.5" transform="translate(${sh.truck?2:4} 0)" opacity=".7"/>
${sh.truck?`<path d="M${sh.mirror[0]+22} 138L76 122V92" fill="none" stroke="#1b1f28" stroke-width="5"/><rect x="62" y="72" width="24" height="56" rx="8" fill="url(#paint)" stroke="#1b1f28" stroke-width="3"/>`:`<path d="M${sh.mirror[0]-4} ${sh.mirror[1]+12}l12-4" stroke="#14171e" stroke-width="7"/><path d="M${sh.mirror[0]-36} ${sh.mirror[1]-4}C${sh.mirror[0]-34} ${sh.mirror[1]-22} ${sh.mirror[0]-6} ${sh.mirror[1]-24} ${sh.mirror[0]+4} ${sh.mirror[1]-12}L${sh.mirror[0]+2} ${sh.mirror[1]+8}C${sh.mirror[0]-16} ${sh.mirror[1]+12} ${sh.mirror[0]-32} ${sh.mirror[1]+10} ${sh.mirror[0]-36} ${sh.mirror[1]-4}Z" fill="url(#paint)" stroke="${lo}" stroke-width="2"/><path d="M${sh.mirror[0]-28} ${sh.mirror[1]-11}q14-8 27-2" fill="none" stroke="#fff" stroke-width="2.5"/>`}
${sh.wheels.map(w=>wheelSvg(w,f.wheel)).join('')}
</g>
${f.wheel?sh.wheels.map(([x,y,r])=>star(x-r*.42,y-r*.42,20)+star(x+r*.45,y+r*.2,12)).join(''):''}
${f.shine?star((sh.x0+sh.x1)/2+40,sh.truck?180:202,24)+star(sh.x0+190,sh.truck?70:180,14):''}
${f.air?`<g clip-path="url(#g0)">${[0,1,2].map(i=>`<path d="M${g[0]+74+i*34} ${g[1]-6}c-16-14 16-24 0-42c-8-9 3-18 10-13" fill="none" stroke="#c8ffe2" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`:''}
<g class="done-only">${star(sh.x0+52,232,20)}${star((sh.x0+sh.x1)/2-70,sh.truck?64:84,30)}${star(sh.x1-90,176,22)}${star((sh.x0+sh.x1)/2+130,238,16)}</g>
</svg>`};

const silhouette=sh=>`<svg viewBox="30 30 940 316" aria-hidden="true"><path fill="currentColor" d="${sh.body}"/>${sh.bed?`<path fill="currentColor" d="${sh.bed}"/><path fill="currentColor" d="M300 246H930V270H300Z"/>`:''}${sh.glass.map(d=>`<path d="${d}" style="fill:var(--sil-glass)"/>`).join('')}${sh.wheels.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/><circle cx="${x}" cy="${y}" r="${r*.55}" style="fill:var(--sil-glass)"/>`).join('')}</svg>`;

const miniCar=(sh,color,n)=>{
const clean=[0,0,.45,.68,.86,1][Math.min(n,5)];
const len=sh.x1-sh.x0,edge=sh.x0+len*clean;
const paths=[sh.body,...(sh.bed?[sh.bed,'M300 250H930V270H300Z']:[])];
const circles=sh.wheels.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
let seed=11+n;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let mud='';
for(let i=0;i<260;i++){const x=sh.x0+rnd()*len,y=80+Math.pow(rnd(),.45)*240;mud+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1.5+rnd()*rnd()*4).toFixed(1)}" fill="${rnd()<.75?'#4d3218':'#d8c49c'}" opacity=".8"/>`}
for(let i=0;i<24;i++){const x=sh.x0+rnd()*len,y=230+rnd()*75,r=7+rnd()*13;mud+=`<path d="M${Array.from({length:11},(_,k)=>{const q=r*(.55+rnd()*.75),t=k*.571;return `${(x+Math.cos(t)*q*1.4).toFixed(0)} ${(y+Math.sin(t)*q*.75).toFixed(0)}`}).join('L')}Z" fill="#543919" opacity=".9"/>`}
const bub=(from,to,count)=>{let o='';for(let i=0;i<count;i++){const x=sh.x0+len*(from+rnd()*(to-from)),y=(sh.truck&&x>440?170:x<sh.x0+len*.25||x>sh.x0+len*.82?190:90)+rnd()*(sh.truck&&x>440?70:x<sh.x0+len*.25||x>sh.x0+len*.82?100:200),r=8+rnd()*18;o+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="#fff" stroke="#8ab6d8" stroke-width="2"/><circle cx="${(x-r*.3).toFixed(0)}" cy="${(y-r*.3).toFixed(0)}" r="${(r*.25).toFixed(0)}" fill="#cfe8fb"/>`}return o};
const [wx,wy,wr]=sh.wheels[0],mx=sh.x0+len*.52;
let fx='';
if(n===0){const gx=sh.x0+20,gy=36;for(let i=0;i<30;i++){const t=.1+rnd()*.55,d=30+rnd()*190,l=25+rnd()*35,c=Math.cos(t),q=Math.sin(t);fx+=`<path d="M${(gx+92+c*d).toFixed(0)} ${(gy+22+q*d).toFixed(0)}l${(c*l).toFixed(0)} ${(q*l).toFixed(0)}" stroke="#2f94db" stroke-width="${(3+rnd()*4).toFixed(1)}" stroke-linecap="round"/>`}fx+=`<g transform="translate(${gx} ${gy}) rotate(20)"><path d="M20 10l-16 52h24l16-52Z" fill="#d8392f"/><rect x="0" y="-4" width="92" height="24" rx="9" fill="#39414f"/><rect x="84" y="0" width="18" height="16" rx="3" fill="#aab4c4"/></g>`}
if(n===1)fx=bub(.02,.98,120);
if(n===2)fx=bub(.5,.98,55)+`<g transform="translate(${mx-60} 170) rotate(-12)"><rect width="120" height="64" rx="20" fill="#ffd447" stroke="#6b4a00" stroke-width="4"/><rect width="120" height="24" rx="12" fill="#2f9e6a" stroke="#14503a" stroke-width="4"/><circle cx="34" cy="44" r="6" fill="#c49300"/><circle cx="72" cy="50" r="8" fill="#c49300"/></g>`+bub(.46,.54,9);
if(n===3)fx=`<g transform="translate(${wx} ${wy}) rotate(35)"><rect x="-16" y="${-wr-34}" width="32" height="58" rx="10" fill="#2a303c"/>${[-12,-4,4,12].map(x=>`<path d="M${x} ${-wr+22}v20" stroke="#9fe0ff" stroke-width="6" stroke-linecap="round"/>`).join('')}<rect x="-9" y="${-wr-124}" width="18" height="96" rx="9" fill="#d8392f"/></g>`+bub(.04,.2,10);
if(n===4)fx=`<g transform="translate(${sh.x0+len*.78} ${sh.truck?168:150}) rotate(8)"><path d="M0 0C40-16 90 12 130-2L140 86C100 102 50 70 8 92Z" fill="#53c4c0" stroke="#146764" stroke-width="4"/><path d="M14 22C50 8 92 30 126 18M16 60C52 46 94 68 130 56" fill="none" stroke="#d9fbf9" stroke-width="5"/></g>`;
if(n===5)fx=[[sh.x0+60,210,34],[mx,sh.truck?90:80,42],[sh.x1-90,190,30],[mx+150,250,22]].map(([x,y,z])=>star(x,y,z,'')).join('');
const uid='st'+n;
return `<svg viewBox="0 0 1000 360" aria-hidden="true"><defs><clipPath id="${uid}s">${paths.map(d=>`<path d="${d}"/>`).join('')}${circles}</clipPath><clipPath id="${uid}d"><rect x="${edge}" y="0" width="1000" height="360"/></clipPath></defs>
<ellipse cx="${sh.x0+len/2}" cy="340" rx="${len/2+20}" ry="13" fill="rgba(0,0,0,.25)"/>
${sh.wheels.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+9}" fill="#0c0e13"/>`).join('')}
${paths.map((d,i)=>`<path d="${d}" fill="${i===2?'#20242c':color}" stroke="${mix(color,'#000000',.6)}" stroke-width="4"/>`).join('')}
<path d="${sh.shoulder}" fill="none" stroke="#fff" stroke-width="9" opacity=".55"/>
${sh.glass.map(d=>`<path d="${d}" fill="#2a4262" stroke="#10151f" stroke-width="7"/>`).join('')}
${sh.seam.map(d=>`<path d="${d}" fill="none" stroke="${mix(color,'#000000',.6)}" stroke-width="4"/>`).join('')}
<path d="${sh.head}" fill="#e8f4ff" stroke="#39414f" stroke-width="4"/><path d="${sh.tail}" fill="#c41f2c"/>
${sh.wheels.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#181b22"/><circle cx="${x}" cy="${y}" r="${r*.66}" fill="#c6ceda"/>${[0,72,144,216,288].map(a=>`<path d="M${x} ${y}l${(r*.6*Math.sin(a/57.3)).toFixed(1)} ${(-r*.6*Math.cos(a/57.3)).toFixed(1)}" stroke="#6d7787" stroke-width="10"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r*.18}" fill="#eef2f7"/>`).join('')}
<g clip-path="url(#${uid}d)"><g clip-path="url(#${uid}s)"><rect width="1000" height="360" fill="#8d7250" opacity="${n===0?.5:.62}"/>${mud}</g></g>
${fx}</svg>`};

const cutSvg=color=>{
const lo=mix(color,'#000000',.45),hi=mix(color,'#ffffff',.5);
const wheel=x=>`<circle cx="${x}" cy="392" r="72" fill="#0b0d12"/><circle cx="${x}" cy="394" r="60" fill="#1c2028"/><circle cx="${x}" cy="394" r="38" fill="#c6ceda"/><circle cx="${x}" cy="394" r="28" fill="#596272"/>${[0,72,144,216,288].map(a=>`<path d="M${x} 394l${(34*Math.sin(a/57.3)).toFixed(1)} ${(-34*Math.cos(a/57.3)).toFixed(1)}" stroke="#eef2f7" stroke-width="9" stroke-linecap="round"/>`).join('')}<circle cx="${x}" cy="394" r="9" fill="#2b313c"/>`;
const seat=(x,k)=>`<g transform="translate(${x} 318) scale(${k})"><rect x="14" y="-182" width="46" height="40" rx="17" fill="#c9854a"/><rect x="30" y="-146" width="9" height="16" fill="#9aa4b4"/><path d="M10 -132Q52 -146 66 -116L88 -20Q94 4 70 6L34 8Z" fill="#b06f39"/><path d="M26 -122Q50 -130 56 -108L74 -22" fill="none" stroke="#e8ac72" stroke-width="8" stroke-linecap="round"/><path d="M-52 -18Q10 -34 80 -18Q96 -4 82 16L-44 18Q-64 4 -52 -18Z" fill="#c9854a"/><path d="M-40 -8Q20 -18 74 -8" fill="none" stroke="#f0bd87" stroke-width="5" stroke-linecap="round"/><path d="M-30 18h90l-8 24h-72Z" fill="#323a48"/></g>`;
return `<svg viewBox="0 0 1000 500" role="img" aria-label="앞문과 짐칸을 연 차의 속 그림">
<ellipse cx="520" cy="456" rx="480" ry="20" fill="rgba(0,0,0,.3)"/>
<path d="M812 178L938 62Q956 50 964 70L972 84L858 224Z" fill="${color}" stroke="${lo}" stroke-width="3"/><path d="M834 180L938 82" stroke="${hi}" stroke-width="7" stroke-linecap="round"/>
<path d="M58 388C46 320 62 276 104 262C166 242 250 232 298 226L416 100C436 78 470 68 522 66L682 68C736 74 774 108 816 172L866 228L942 238C962 250 964 310 954 382L878 396A78 78 0 0 0 724 392L298 392A78 78 0 0 0 144 392L78 396Z" fill="${color}" stroke="${lo}" stroke-width="3"/>
<path d="M70 290C200 254 270 248 310 246M800 250L950 262" fill="none" stroke="${hi}" stroke-width="7" stroke-linecap="round"/>
<path d="M318 230L432 108C448 92 472 86 520 84L678 86C716 90 750 122 792 182L800 368L318 368Z" fill="#232a37" stroke="${lo}" stroke-width="8" stroke-linejoin="round"/>
<path d="M346 222L440 120C456 104 476 100 522 100L566 100L566 222Z M586 100L674 102C704 106 732 130 764 180L776 222L586 222Z" fill="#8fc0e6" opacity=".55"/>
<path d="M566 90h20l8 270h-28Z" fill="#151a23"/>
<path d="M318 232C352 222 396 224 410 240L404 268L340 276L318 262Z" fill="#3d4658"/><path d="M322 236C352 228 388 230 402 240" fill="none" stroke="#8d97a8" stroke-width="4"/><rect x="348" y="246" width="34" height="12" rx="3" fill="#0f131a"/><path d="M352 250h26M352 254h26" stroke="#8d97a8"/>
<path d="M400 258L424 232" stroke="#0f131a" stroke-width="10" stroke-linecap="round"/><ellipse cx="428" cy="226" rx="12" ry="42" fill="none" stroke="#0f131a" stroke-width="11" transform="rotate(32 428 226)"/><ellipse cx="428" cy="226" rx="12" ry="42" fill="none" stroke="#c9854a" stroke-width="3" transform="rotate(32 428 226)"/>
<rect x="322" y="338" width="476" height="28" fill="#3b4353"/><path d="M340 338h150l10 22H330Z M610 338h130l10 22H600Z" fill="#14181f"/><path d="M350 344h132M348 352h140M618 344h114M614 352h124" stroke="#596272" stroke-width="3"/>
${seat(490,1)}${seat(670,.94)}
<path d="M806 244H938L934 340H806Z" fill="#1d222c" stroke="${lo}" stroke-width="6"/><rect x="826" y="288" width="52" height="46" rx="6" fill="#d39b52"/><path d="M826 306h52M852 288v46" stroke="#8a5f27" stroke-width="4"/><rect x="884" y="304" width="40" height="30" rx="8" fill="#4aa3a0"/>
<path d="M82 286Q108 272 142 274Q132 292 104 296L80 298Z" fill="#e8f4ff" stroke="#39414f" stroke-width="3"/><path d="M928 252q18 6 20 34l-30-4q-2-20 10-30Z" fill="#c41f2c"/>
<path d="M300 392H722V416H300Z" fill="#171b23"/>
${wheel(221)}${wheel(801)}
<path d="M320 214L196 176Q176 174 176 196L176 410Q178 428 198 426L322 388Z" fill="${lo}" stroke="${mix(color,'#000000',.65)}" stroke-width="4"/>
<path d="M308 224L198 192Q190 192 190 202L190 270L308 262Z" fill="#8fc0e6" opacity=".6"/>
<path d="M190 278L310 270L310 378L190 410Z" fill="#cfc3ae"/><path d="M200 314L296 300L298 322L202 340Z" fill="#8a6b4b"/><rect x="262" y="284" width="34" height="9" rx="4" fill="#c4ccd8" transform="rotate(-4 279 288)"/><circle cx="220" cy="374" r="22" fill="#3b4353"/><circle cx="220" cy="374" r="13" fill="none" stroke="#8d97a8" stroke-width="3" stroke-dasharray="3 3"/><path d="M252 360L304 346L304 368L252 384Z" fill="#9b8e78"/>
</svg>`};

$('bucket').innerHTML=`<svg viewBox="0 0 110 130"><ellipse cx="55" cy="122" rx="58" ry="9" fill="rgba(0,0,0,.45)"/><path d="M14 46Q55 -14 96 46" fill="none" stroke="#c9d2df" stroke-width="5"/><path d="M12 46H98L88 120Q55 128 22 120Z" fill="#f2a93b"/><path d="M20 52L30 118" stroke="#ffd58c" stroke-width="7" stroke-linecap="round"/><path d="M80 52L74 120L88 118L98 46Z" fill="#c57d17"/><g fill="#fff" stroke="#b8d8ef" stroke-width="1.5"><circle cx="24" cy="44" r="12"/><circle cx="44" cy="36" r="17"/><circle cx="68" cy="40" r="14"/><circle cx="86" cy="45" r="10"/><circle cx="56" cy="46" r="13"/><circle cx="34" cy="49" r="9"/><circle cx="76" cy="14" r="6"/><circle cx="20" cy="18" r="4"/></g></svg>`;
$('reel').innerHTML=`<svg viewBox="0 0 120 150"><ellipse cx="62" cy="142" rx="60" ry="8" fill="rgba(0,0,0,.45)"/><path d="M38 34V12Q38 6 46 6H82Q90 6 90 14V40" fill="none" stroke="#c9d2df" stroke-width="7" stroke-linecap="round"/><rect x="18" y="36" width="88" height="84" rx="16" fill="#d8392f"/><path d="M80 36h10q16 0 16 16v52q0 16-16 16H80Z" fill="#a5221c"/><path d="M28 48v56" stroke="#ff8d82" stroke-width="7" stroke-linecap="round"/><circle cx="56" cy="66" r="18" fill="#eef2f7" stroke="#59616e" stroke-width="3"/><path d="M56 66L66 57" stroke="#d8392f" stroke-width="3" stroke-linecap="round"/><rect x="40" y="94" width="38" height="9" rx="4" fill="#7c1812"/><circle cx="36" cy="126" r="16" fill="#1d222c"/><circle cx="36" cy="126" r="6" fill="#aab4c4"/><circle cx="92" cy="126" r="16" fill="#1d222c"/><circle cx="92" cy="126" r="6" fill="#aab4c4"/><path d="M20 100C-6 112-4 150 30 143S96 158 112 130S114 70 110 44" fill="none" stroke="#141820" stroke-width="5" stroke-linecap="round"/><path d="M110 46L104 8" stroke="#aab4c4" stroke-width="5" stroke-linecap="round"/><path d="M104 40h14l6 22h-10Z" fill="#2b313c"/></svg>`;

const KEY_C='wash-plan';
const pick=(list,id)=>list.find(x=>x.id===id)||list[0];
const init=S.initial||{};
const state={theme:pick(S.themes,S.start).id,car:pick(S.cars,init.car).id,color:pick(S.colors,init.color).id,wash:pick(S.washes,init.wash).id,extras:(init.extras||[]).filter(id=>S.extras.some(e=>e.id===id))};
let touched=false;
try{const o=JSON.parse(sessionStorage.getItem(KEY_C)||'null');if(o){touched=true;for(const [k,l] of [['theme',S.themes],['car',S.cars],['color',S.colors],['wash',S.washes]])if(l.some(x=>x.id===o[k]))state[k]=o[k];if(Array.isArray(o.extras))state.extras=o.extras.filter(id=>S.extras.some(e=>e.id===id))}}catch{}
const save=()=>{if(touched)try{sessionStorage.setItem(KEY_C,JSON.stringify(state))}catch{}};

const stage=$('stage'),dirt=$('dirt'),foam=$('foam'),K=1.5;
const layer=()=>{const c=document.createElement('canvas');c.width=1500;c.height=585;return c};
dirt.width=foam.width=1500;dirt.height=foam.height=585;
const dx=dirt.getContext('2d',{willReadFrequently:true}),fx=foam.getContext('2d'),mask=layer(),mx=mask.getContext('2d');
const space=c=>c.setTransform(K,0,0,K,0,-20*K);
space(dx);space(fx);space(mx);
let shape,clip,base=1,percent=0,bubbles=[],drops=[],jets=[],lastBubble=null,spraying=0;

const outline=sh=>{const p=new Path2D(sh.body);if(sh.bed){p.addPath(new Path2D(sh.bed));p.addPath(new Path2D('M300 236H930V268H300Z'))}for(const [x,y,r] of sh.wheels){const c=new Path2D();c.arc(x,y,r,0,7);p.addPath(c)}return p};

const paintDirt=()=>{
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const sh=shape;
dx.save();dx.setTransform(1,0,0,1,0,0);dx.clearRect(0,0,1500,585);dx.restore();
dx.save();dx.clip(clip);
dx.fillStyle='rgba(152,128,98,.5)';dx.fillRect(0,0,1000,420);
let g=dx.createLinearGradient(0,150,0,340);g.addColorStop(0,'rgba(116,88,56,0)');g.addColorStop(1,'rgba(92,66,40,.85)');dx.fillStyle=g;dx.fillRect(0,150,1000,200);
for(let i=0;i<70;i++){const x=sh.x0+rnd()*(sh.x1-sh.x0),y=40+rnd()*290,r=20+rnd()*60;g=dx.createRadialGradient(x,y,0,x,y,r);const c=rnd()<.6?'120,94,62':'196,176,142';g.addColorStop(0,`rgba(${c},.42)`);g.addColorStop(1,`rgba(${c},0)`);dx.fillStyle=g;dx.fillRect(x-r,y-r,r*2,r*2)}
for(let i=0;i<2600;i++){dx.fillStyle=rnd()<.7?'rgba(70,48,28,.55)':'rgba(230,214,180,.55)';dx.beginPath();dx.arc(sh.x0+rnd()*(sh.x1-sh.x0),40+rnd()*300,.5+rnd()*rnd()*2.4,0,7);dx.fill()}
const blob=(x,y,r)=>{dx.fillStyle='rgba(84,57,31,.94)';dx.beginPath();for(let k=0;k<=13;k++){const a=k/13*6.283,q=r*(.6+rnd()*.65);dx.lineTo(x+Math.cos(a)*q*1.25,y+Math.sin(a)*q*.8)}dx.fill();for(let k=0;k<9;k++){const a=rnd()*6.283,q=r*(1.3+rnd()*1.4);dx.beginPath();dx.arc(x+Math.cos(a)*q,y+Math.sin(a)*q*.7,1+rnd()*r*.2,0,7);dx.fill()}dx.fillStyle='rgba(148,112,70,.6)';dx.beginPath();dx.ellipse(x-r*.2,y-r*.2,r*.45,r*.24,-.3,0,7);dx.fill()};
for(const [x,y,r] of sh.wheels){for(let i=0;i<8;i++){const a=-.1-rnd()*2.9,q=r+10+rnd()*36;blob(x+Math.cos(a)*q+(rnd()-.3)*30,y+Math.sin(a)*q*.8,4+rnd()*11)}}
for(let i=0;i<11;i++)blob(sh.x0+40+rnd()*(sh.x1-sh.x0-80),250+rnd()*40,5+rnd()*12);
blob(sh.x0+(sh.x1-sh.x0)*.43,200,15);blob(sh.x0+(sh.x1-sh.x0)*.66,128,9);blob(sh.x0+(sh.x1-sh.x0)*.17,196,10);
dx.lineCap='round';
for(let i=0;i<22;i++){const x=sh.x0+30+rnd()*(sh.x1-sh.x0-60),y=80+rnd()*140;dx.strokeStyle='rgba(98,74,48,.5)';dx.lineWidth=2+rnd()*4;dx.beginPath();dx.moveTo(x,y);dx.quadraticCurveTo(x+rnd()*8-4,y+25,x+rnd()*10-5,y+30+rnd()*50);dx.stroke()}
for(let i=0;i<46;i++){const x=sh.x0+30+rnd()*(sh.x1-sh.x0-60),y=50+rnd()*170,r=3+rnd()*8;dx.strokeStyle='rgba(240,232,208,.62)';dx.lineWidth=1.4;dx.beginPath();dx.ellipse(x,y,r,r*.85,0,0,7);dx.stroke()}
dx.restore();
};
const weigh=()=>{const d=dx.getImageData(0,0,1500,585).data;let s=0;for(let i=3;i<d.length;i+=4*11)s+=d[i];return s};

const SAY=$('say').textContent;
const tell=()=>{const t=percent<100?SAY:bubbles.length&&!spraying?'이제 물을 뿌려 보세요':'깨끗해졌어요';if($('say').textContent!==t)$('say').textContent=t};
const setMeter=p=>{percent=p;tell();$('cleanNum').textContent=p+'%';$('cleanBar').style.transform=`scaleX(${p/100})`;$('track').setAttribute('aria-valuenow',p);stage.classList.toggle('done',p===100);const m=$('mirrorImg');if(m)m.setAttribute('opacity',(.5+p*.0025).toFixed(3));const md=$('mirrorDirt');if(md)md.setAttribute('opacity',(.7*(1-p/100)).toFixed(3))};
const measure=()=>{let p=Math.max(0,Math.min(100,Math.round((1-weigh()/base)*100)));if(p>=95){for(const c of [mx,dx]){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';if(c===mx){c.fillStyle='#000';c.fillRect(0,0,1500,585)}else c.clearRect(0,0,1500,585);c.restore()}p=100}setMeter(p)};

const rebuildDirt=()=>{paintDirt();base=weigh()||1;dx.save();dx.setTransform(1,0,0,1,0,0);dx.globalCompositeOperation='destination-out';dx.drawImage(mask,0,0);dx.restore();measure()};

const drawFoam=()=>{
tell();
fx.save();fx.setTransform(1,0,0,1,0,0);fx.clearRect(0,0,1500,585);fx.restore();
fx.save();fx.clip(clip);
for(const b of bubbles){fx.globalAlpha=b.a;fx.fillStyle='rgba(247,252,255,.92)';fx.strokeStyle='rgba(120,170,215,.75)';fx.lineWidth=1;fx.beginPath();fx.arc(b.x,b.y,b.r,0,7);fx.fill();fx.stroke();if(b.r>4){fx.fillStyle='rgba(176,214,246,.8)';fx.beginPath();fx.arc(b.x+b.r*.22,b.y+b.r*.22,b.r*.45,0,7);fx.fill();fx.fillStyle='#fff';fx.beginPath();fx.arc(b.x-b.r*.3,b.y-b.r*.3,b.r*.26,0,7);fx.fill()}}
fx.globalAlpha=1;
for(const d of drops){fx.fillStyle='rgba(20,40,70,.28)';fx.beginPath();fx.ellipse(d.x+1,d.y+2,d.r,d.r*1.2,0,0,7);fx.fill();fx.fillStyle='rgba(210,240,255,.55)';fx.beginPath();fx.ellipse(d.x,d.y,d.r,d.r*1.2,0,0,7);fx.fill();fx.fillStyle='#fff';fx.beginPath();fx.arc(d.x-d.r*.3,d.y-d.r*.45,d.r*.34,0,7);fx.fill()}
fx.restore();
fx.lineCap='round';
for(const j of jets){fx.strokeStyle='rgba(205,236,255,.75)';fx.lineWidth=j.w;fx.beginPath();fx.moveTo(j.x,j.y);fx.lineTo(j.x-j.l*.25,j.y+j.l);fx.stroke()}
};

const addFoam=(x,y,n=1)=>{
for(let i=0;i<n;i++){
const a=Math.random()*6.283,q=8+Math.random()*34,cx=x+Math.cos(a)*q,cy=y+Math.sin(a)*q*.8;
if(!dx.isPointInPath(clip,cx*K,(cy-20)*K))continue;
for(let k=0;k<9;k++)bubbles.push({x:cx+Math.random()*30-15,y:cy+Math.random()*18-9,r:k<2?9+Math.random()*6:2.5+Math.random()*5,a:.95,v:2+Math.random()*3});
}
if(bubbles.length>900)bubbles.splice(0,bubbles.length-900);
};

const erase=(a,b,w=82)=>{
for(const c of [dx,mx]){c.save();c.globalCompositeOperation=c===dx?'destination-out':'source-over';c.strokeStyle='#000';c.lineCap='round';c.lineJoin='round';
c.lineWidth=w;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x+.1,b.y);c.stroke();
c.restore()}
};
let measureAt=0;
const soonMeasure=()=>{if(!measureAt)measureAt=setTimeout(()=>{measureAt=0;measure()},140)};

const scrub=(a,b)=>{
erase(a,b);
if(!lastBubble||Math.hypot(b.x-lastBubble.x,b.y-lastBubble.y)>30){addFoam(b.x,b.y,3);lastBubble=b;drops=drops.filter(d=>Math.hypot(d.x-b.x,d.y-b.y)>40)}
drawFoam();soonMeasure();
};

const toPt=e=>{const r=dirt.getBoundingClientRect();return{x:(e.clientX-r.left)*1000/r.width,y:20+(e.clientY-r.top)*390/r.height}};
let drag=null;
dirt.addEventListener('pointerdown',e=>{
if(e.pointerType==='mouse'&&e.button!==0)return;
drag={id:e.pointerId,p:toPt(e),sx:e.clientX,sy:e.clientY,on:e.pointerType==='mouse'};
try{dirt.setPointerCapture(e.pointerId)}catch{}
if(drag.on)scrub(drag.p,drag.p);
});
dirt.addEventListener('pointermove',e=>{
if(!drag||e.pointerId!==drag.id)return;
if(!drag.on){const ax=Math.abs(e.clientX-drag.sx),ay=Math.abs(e.clientY-drag.sy);if(ax<6||ax<ay)return;drag.on=true}
const p=toPt(e);scrub(drag.p,p);drag.p=p;
});
dirt.addEventListener('pointerup',e=>{if(!drag)return;if(!drag.on&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<8)scrub(drag.p,drag.p);drag=null;measure()});
dirt.addEventListener('pointercancel',()=>{drag=null;measure()});

const wipeThird=i=>{
const w=(shape.x1-shape.x0+40)/3,a=shape.x0-20+w*i,pts=[];
for(let k=0;k<=8;k++)pts.push({x:a+(k%2?w-28:28),y:44+k*37});
let k=1;
const finish=()=>{for(const c of [dx,mx]){c.save();c.globalCompositeOperation=c===dx?'destination-out':'source-over';c.fillStyle='#000';c.fillRect(i===0?0:a-1,0,i===1?w+2:i===0?a+w+1:1000-a+1,430);c.restore()}drawFoam();measure()};
const run=()=>{erase(pts[k-1],pts[k],70);addFoam((pts[k-1].x+pts[k].x)/2,pts[k].y,3);drawFoam();if(++k<pts.length)setTimeout(run,45);else finish()};
if(reduce.matches){for(;k<pts.length;k++)addFoam((pts[k-1].x+pts[k].x)/2,pts[k].y,3);finish()}else run();
};

const beads=()=>{
drops=[];let tries=0;
while(drops.length<170&&tries++<2600){const x=shape.x0+Math.random()*(shape.x1-shape.x0),y=45+Math.random()*250,px=x*K,py=(y-20)*K;
if(dx.isPointInPath(clip,px,py)&&dx.getImageData(px|0,py|0,1,1).data[3]<40)drops.push({x,y,r:1.6+Math.random()*Math.random()*4})}
};
const spray=()=>{
if(spraying)return;
if(reduce.matches){bubbles=[];beads();drawFoam();return}
const t0=performance.now();
const tick=now=>{
const t=now-t0;
jets=t<900?Array.from({length:70},()=>{const x=shape.x0+(shape.x1-shape.x0)*Math.min(1,t/800)+(Math.random()-.5)*230;return{x,y:20+Math.random()*250,l:18+Math.random()*44,w:1+Math.random()*2.5}}):[];
for(const b of bubbles){b.y+=b.v*(t/500);b.a=Math.max(0,.95-Math.max(0,t-350)/1100)}
if(t>800&&!drops.length)beads();
drawFoam();
if(t<1500)spraying=requestAnimationFrame(tick);else{spraying=0;bubbles=[];jets=[];drawFoam()}
};
drops=[];spraying=requestAnimationFrame(tick);
};

$('cars').innerHTML=S.cars.map(c=>`<button type="button" data-car="${c.id}">${esc(c.name)}</button>`).join('');
$('colors').innerHTML=S.colors.map(c=>`<button type="button" data-color="${c.id}" aria-label="${esc(c.name)}"><i style="background:${c.hex}"></i></button>`).join('');
$('washes').innerHTML=S.washes.map(w=>`<button type="button" data-wash="${w.id}">${esc(w.name)}</button>`).join('');
$('extras').innerHTML=S.extras.map(x=>`<button type="button" data-extra="${x.id}">${esc(x.name)}<small>+${x.price.toLocaleString('ko-KR')}</small></button>`).join('');
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i></i></button>`).join('');

const calc=()=>{const car=pick(S.cars,state.car),wash=pick(S.washes,state.wash),list=S.extras.filter(e=>state.extras.includes(e.id));
return{car,wash,list,total:(wash.price[car.id]||0)+list.reduce((s,e)=>s+e.price,0),min:(wash.min[car.id]||0)+list.reduce((s,e)=>s+e.addMin,0)}};

const paint=id=>{state.theme=pick(S.themes,id).id;document.body.dataset.d=state.theme;$('themes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===state.theme))};
window.paintShop=paint;

const shapeOf=c=>SHAPES[c.shape]||SHAPES.sedan;
$('rates').innerHTML=`<thead><tr><th scope="col"><span class="vh">세차 종류</span></th>${S.cars.map(c=>`<th scope="col">${silhouette(shapeOf(c))}<b>${esc(c.name)}</b><span>${esc(c.example)}</span></th>`).join('')}</tr></thead><tbody>${S.washes.map(w=>`<tr><th scope="row"><b>${esc(w.name)}</b><span>${esc(w.note)}</span></th>${S.cars.map(c=>`<td><button type="button" data-car="${c.id}" data-wash="${w.id}" aria-label="${esc(c.name)} ${esc(w.name)} ${won(w.price[c.id]||0)}"><strong>${(w.price[c.id]||0).toLocaleString('ko-KR')}</strong><small>${fmtMin(w.min[c.id]||0)}</small></button></td>`).join('')}</tr>`).join('')}</tbody>`;
$('extraRates').innerHTML=S.extras.map(e=>`<li><h3>${esc(e.name)}</h3><p>${esc(e.note)}</p><strong>+${won(e.price)}</strong><span>${fmtMin(e.addMin)} 더 걸림</span></li>`).join('');

let drawnSteps='';
const renderSteps=()=>{
const car=pick(S.cars,state.car),color=pick(S.colors,state.color).hex,key=car.shape+color;
if(key===drawnSteps)return;drawnSteps=key;
$('stepList').innerHTML=S.steps.map((st,i)=>`<li><figure>${miniCar(shapeOf(car),color,S.steps.length<2?5:Math.round(i*5/(S.steps.length-1)))}</figure><div><i>${i+1}</i><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p><span>약 ${fmtMin(st.min)}</span></div></li>`).join('');
};

const SPOTS={dash:[37,47],seat:[52,49],floor:[45,70],door:[24,62],trunk:[87,55]};
let spot=S.inside[0]&&S.inside[0].id,drawnCut='';
const showSpot=id=>{
const it=pick(S.inside,id);if(!it)return;spot=it.id;
document.querySelectorAll('[data-spot]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.spot===spot));
$('spotInfo').innerHTML=`${it.image?`<img src="${esc(it.image)}" alt="${esc(it.title)}">`:''}<h3>${esc(it.title)}</h3><p>${esc(it.text)}</p><strong>약 ${fmtMin(it.min)}</strong>`;
const img=$('spotInfo').querySelector('img');if(img)img.onerror=()=>img.remove();
};
const renderCut=()=>{
const color=pick(S.colors,state.color).hex;if(color===drawnCut)return;drawnCut=color;
$('cutaway').innerHTML=cutSvg(color)+S.inside.filter(x=>SPOTS[x.id]).map(x=>`<button type="button" class="spot" data-spot="${x.id}" style="left:${SPOTS[x.id][0]}%;top:${SPOTS[x.id][1]}%" aria-label="${esc(x.title)}"><i></i></button>`).join('');
showSpot(spot);
};
$('spotList').innerHTML=S.inside.map(x=>`<button type="button" data-spot="${x.id}">${esc(x.title)}</button>`).join('');
$('inside').addEventListener('click',e=>{const b=e.target.closest?.('[data-spot]');if(b)showSpot(b.dataset.spot)});

$('rainArt').innerHTML=`<svg viewBox="0 0 360 340" aria-hidden="true">${Array.from({length:34},(_,i)=>{const x=(i*83)%350+6,y=(i*137)%300+8;return `<path d="M${x} ${y}c8 12 9 20 0 22s-10-9 0-22Z" fill="#6ec3ff" stroke="#1d5f9a" stroke-width="1.5"/>`}).join('')}<path d="M180 150V292Q180 318 154 312" fill="none" stroke="#39414f" stroke-width="11" stroke-linecap="round"/><path d="M30 160C38 40 322 40 330 160Q292 132 255 160Q218 132 180 160Q142 132 105 160Q68 132 30 160Z" fill="#ffd447" stroke="#6b4a00" stroke-width="4"/><path d="M105 160C108 100 140 72 180 70C220 72 252 100 255 160Q218 132 180 160Q142 132 105 160Z" fill="#ff6f61"/><path d="M180 70V50" stroke="#39414f" stroke-width="9" stroke-linecap="round"/><path d="M60 130Q90 76 150 64" fill="none" stroke="#fff6c9" stroke-width="9" stroke-linecap="round"/></svg>`;
$('rainList').innerHTML=S.rain.map(r=>`<div><dt>${esc(r.title)}</dt><dd>${esc(r.text)}</dd></div>`).join('');

const KEY_R='wash-ready';
let ready=[];
try{const o=JSON.parse(sessionStorage.getItem(KEY_R)||'[]');if(Array.isArray(o))ready=o.filter(id=>S.ready.some(r=>r.id===id))}catch{}
$('readyList').innerHTML=S.ready.map(r=>`<li><button type="button" data-ready="${r.id}" aria-pressed="${ready.includes(r.id)}"><i aria-hidden="true"></i>${esc(r.text)}</button></li>`).join('');
const readyCount=()=>$('readyCount').textContent=`${S.ready.length}개 중 ${ready.length}개 챙김`;
readyCount();
$('readyList').addEventListener('click',e=>{const b=e.target.closest?.('[data-ready]');if(!b)return;const id=b.dataset.ready;ready=ready.includes(id)?ready.filter(x=>x!==id):[...ready,id];b.setAttribute('aria-pressed',ready.includes(id));readyCount();try{sessionStorage.setItem(KEY_R,JSON.stringify(ready))}catch{}});

const staffSvg=()=>`<svg viewBox="0 0 320 360" role="img" aria-label="앞치마와 고무장갑을 낀 세차 담당자 그림"><ellipse cx="160" cy="340" rx="130" ry="14" fill="rgba(0,0,0,.3)"/><path d="M118 244h38l-4 88h-34Z M166 244h38l2 88h-34Z" fill="#2b3550"/><path d="M110 326h46v16h-60q0-14 14-16Z M168 326h46q14 2 14 16h-60Z" fill="#14181f"/><path d="M98 148Q112 118 160 118T222 148L230 260H90Z" fill="#4f8fd8"/><path d="M128 126L160 148L192 126L188 176H132Z" fill="#4f8fd8"/><path d="M122 164H198L212 292Q160 304 108 292Z" fill="#1f2630"/><path d="M122 164L134 124M198 164L186 124" stroke="#1f2630" stroke-width="9"/><rect x="136" y="214" width="48" height="34" rx="6" fill="none" stroke="#6d7787" stroke-width="3"/><path d="M128 176L122 280" stroke="#47536a" stroke-width="7" stroke-linecap="round"/><path d="M100 150Q62 170 58 214L86 232Q94 196 112 184Z" fill="#4f8fd8"/><path d="M220 150Q262 164 270 204L240 222Q232 192 208 184Z" fill="#4f8fd8"/><path d="M56 212q-12 30 8 44q18 10 30-4l-4-22Z" fill="#ff7a59"/><g transform="translate(40 236) rotate(-10)"><rect width="66" height="40" rx="12" fill="#ffd447"/><rect width="66" height="15" rx="7" fill="#2f9e6a"/><circle cx="4" cy="44" r="11" fill="#fff" stroke="#8ab6d8" stroke-width="2"/><circle cx="24" cy="50" r="7" fill="#fff" stroke="#8ab6d8" stroke-width="2"/><circle cx="66" cy="-4" r="9" fill="#fff" stroke="#8ab6d8" stroke-width="2"/></g><path d="M270 204q18 24 2 44q-16 14-30 0l-2-26Z" fill="#ff7a59"/><path d="M256 244Q300 300 246 326T150 334" fill="none" stroke="#141820" stroke-width="7" stroke-linecap="round"/><rect x="248" y="214" width="16" height="40" rx="5" fill="#aab4c4" transform="rotate(-30 256 234)"/><rect x="144" y="100" width="32" height="30" fill="#dca883"/><ellipse cx="160" cy="80" rx="36" ry="40" fill="#f0c4a2"/><path d="M122 84C118 40 140 30 166 32C194 34 208 56 198 92C194 68 180 60 150 62Q132 66 128 88Z" fill="#33251f"/><path d="M122 62Q126 26 162 26T200 58L122 66Z" fill="#d8392f"/><path d="M118 62h60" stroke="#a5221c" stroke-width="9" stroke-linecap="round"/><circle cx="147" cy="84" r="3.5" fill="#2a1d18"/><circle cx="176" cy="84" r="3.5" fill="#2a1d18"/><path d="M150 100q11 8 23 0" fill="none" stroke="#9a5a48" stroke-width="3" stroke-linecap="round"/></svg>`;
$('staffArt').innerHTML=S.staff.image?`<img src="${esc(S.staff.image)}" alt="${esc(S.staff.name)}">`:staffSvg();
{const img=$('staffArt').querySelector('img');if(img)img.onerror=()=>$('staffArt').innerHTML=staffSvg()}
$('staffBio').innerHTML=`<p class="role">${esc(S.staff.role)}</p><h2>${esc(S.staff.name)}</h2><p>${esc(S.staff.bio)}</p>`;

$('front').innerHTML=`<svg viewBox="0 0 560 420" role="img" aria-label="건물 오른쪽에 지하 차량 입구가 있는 그림"><rect x="30" y="40" width="330" height="340" fill="#e9eef5" stroke="#2b3240" stroke-width="3"/>${[0,1].map(r=>[0,1,2,3].map(c=>`<rect x="${54+c*76}" y="${62+r*80}" width="56" height="58" fill="#8fc0e6" stroke="#2b3240" stroke-width="3"/><path d="M${60+c*76} ${112+r*80}l30-44" stroke="#fff" stroke-width="5" opacity=".7"/>`).join('')).join('')}<rect x="54" y="228" width="284" height="56" rx="8" fill="#152654"/><text x="196" y="267" text-anchor="middle" font-size="${S.name.length>6?26:36}" fill="#fff" style="font-family:Jua,'Malgun Gothic',sans-serif">${esc(S.name)}</text><rect x="70" y="302" width="80" height="78" fill="#596272"/><rect x="200" y="302" width="130" height="60" fill="#8fc0e6" stroke="#2b3240" stroke-width="3"/><rect x="360" y="180" width="170" height="200" fill="#c9d2df" stroke="#2b3240" stroke-width="3"/><path d="M380 380V250Q445 224 510 250V380Z" fill="#1a1f29"/><path d="M380 380L404 318H486L510 380Z" fill="#434c5e"/><path d="M445 318V380" stroke="#ffd447" stroke-width="6" stroke-dasharray="14 10"/><rect x="380" y="194" width="130" height="34" rx="6" fill="#ffd447"/><path d="M426 204h26v-6l20 13l-20 13v-6h-26Z" fill="#141410" transform="rotate(90 449 211)"/><rect x="0" y="380" width="560" height="16" fill="#7b8494"/></svg>`;

const form=$('form'),KEY='shop-ask',kinds=S.kinds,result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${esc(k)}"${i?'':' checked'}>${esc(k)}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const summary=()=>{const{car,wash,list,total,min}=calc();return `[세차 문의] ${car.name}(${pick(S.colors,state.color).name}) · ${wash.name}${list.length?' + '+list.map(e=>e.name).join(', '):''} / 합계 ${won(total)} / 약 ${fmtMin(min)}`};
const syncText=()=>{const ta=$('f-text'),rest=ta.value.replace(/^\[세차 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');ta.value=rest?`${summary()}\n\n${rest}`:`${summary()}\n\n`;keep()};

let drawnShape='';
const remap=(a,b)=>{
const t=layer(),tx=t.getContext('2d');tx.drawImage(mask,0,0);
mx.save();mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,1500,585);
if(percent===100){mx.fillStyle='#000';mx.fillRect(0,0,1500,585)}
else{const box=c=>[(c.x0-20)*K,(c.top-32)*K,(c.x1-c.x0+40)*K,(352-c.top)*K];mx.drawImage(t,...box(a),...box(b))}
mx.restore();
};
const render=()=>{
const {car,wash,list,total,min}=calc();
const sh=shapeOf(car),color=pick(S.colors,state.color);
const f={inside:wash.inside,shine:wash.shine};
list.forEach(e=>f[e.mark]=true);
$('car').innerHTML=carSvg(sh,color.hex,f);
$('car').setAttribute('aria-label',`세차장에 옆으로 선 ${color.name} ${car.name}`);
if(car.shape!==drawnShape){if(shape)remap(shape,sh);drawnShape=car.shape;shape=sh;clip=outline(sh);bubbles=[];drops=[];rebuildDirt();drawFoam()}else setMeter(percent);
const time=fmtMin(min),more=list.map(e=>e.name).join(', ')||'없음';
$('won').textContent=won(total);$('time').textContent=`걸리는 시간 약 ${time}`;
$('f-car').value=`${car.name}(${color.name})`;$('f-wash').value=wash.name;$('f-extra').value=more;$('f-time').value=`약 ${time}`;$('f-won').value=won(total);
for(const [id,key,val] of [['cars','car',state.car],['colors','color',state.color],['washes','wash',state.wash],['themes','theme',state.theme]])$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===val));
$('extras').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',state.extras.includes(b.dataset.extra)));
$('rates').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.car===state.car&&b.dataset.wash===state.wash));
$('slip').innerHTML=`${silhouette(sh)}<p><b>${esc(car.name)} · ${esc(color.name)}</b><span>${esc(wash.name)}</span></p><p><b>더할 것</b><span>${esc(more)}</span></p><p><b>걸리는 시간</b><span>약 ${time}</span></p><p class="slip-total"><b>합계</b><span>${won(total)}</span></p>`;
renderSteps();renderCut();
if(touched)syncText();
save();
};

$('themes').addEventListener('click',e=>{const b=e.target.closest?.('[data-theme]');if(b){paint(b.dataset.theme);touched=true;save()}});
for(const [id,key] of [['cars','car'],['colors','color'],['washes','wash']])$(id).addEventListener('click',e=>{const b=e.target.closest?.('button');if(b){state[key]=b.dataset[key];touched=true;render()}});
$('extras').addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b)return;const id=b.dataset.extra;state.extras=state.extras.includes(id)?state.extras.filter(x=>x!==id):[...state.extras,id];touched=true;render()});
$('rates').addEventListener('click',e=>{const b=e.target.closest?.('button');if(b){state.car=b.dataset.car;state.wash=b.dataset.wash;touched=true;render()}});
document.querySelectorAll('[data-wipe]').forEach(b=>b.addEventListener('click',()=>wipeThird(+b.dataset.wipe)));
$('spray').addEventListener('click',spray);
$('redo').addEventListener('click',()=>{cancelAnimationFrame(spraying);spraying=0;bubbles=[];drops=[];jets=[];lastBubble=null;mx.save();mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,1500,585);mx.restore();rebuildDirt();drawFoam()});

try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
paint(state.theme);
render();

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';keep()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);syncText();touched=true;save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
