{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const icons={
  pants:'<path d="M17 6h22l4 44H32l-4-28-4 28H13z"/><path d="M17 12h22M28 12v10"/>',
  shirt:'<path d="M20 8l8 6 8-6 10 6 6 26-7 2-5-18v26H16V24l-5 18-7-2 6-26z"/><path d="M28 14v36"/>',
  coat:'<path d="M19 6l9 14 9-14 9 6 6 30-7 2-4-20 2 28H13l2-28-4 20-7-2 6-30z"/><path d="M28 20v32"/>',
  skirt:'<path d="M19 9h18l11 40c-12 4-28 4-40 0z"/><path d="M19 16h18M24 16l-5 34M32 16l5 34"/>'
};

const stitch=(d,c,w=1.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 3.5" stroke-linecap="round"/>`;
const fold=(d,w=10,o=.2)=>`<path d="${d}" fill="none" stroke="#000" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" filter="url(#soft)"/><path d="${d}" transform="translate(-5,-6)" fill="none" stroke="#fff" stroke-opacity="${o*.8}" stroke-width="${w*.6}" stroke-linecap="round" filter="url(#soft)"/>`;
const chalk=d=>`<path d="${d}" fill="none" stroke="#1b1410" stroke-opacity=".35" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 8"/><path d="${d}" fill="none" stroke="#fffdf2" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="14 8" filter="url(#rough)"/>`;
const pin=(x,y,a,c='#e5483b')=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-17 4H20" stroke="#000" stroke-opacity=".3" stroke-width="3"/><path d="M-20 0H18" stroke="#e8edf1" stroke-width="2.6"/><path d="M-6 0H6" stroke="#8b9298" stroke-width="2.6" stroke-opacity=".5"/><circle cx="22" cy="0" r="7" fill="${c}" stroke="#3a1512" stroke-width="1"/><circle cx="20" cy="-2.4" r="2.2" fill="#fff" fill-opacity=".8"/></g>`;
const button=(x,y,r,f)=>`<g><circle cx="${x+2}" cy="${y+3}" r="${r}" fill="#000" fill-opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#3b2a1c" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r*.66}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.5"/><path d="M${x-r*.7} ${y-r*.15}A${r*.72} ${r*.72} 0 0 1 ${x-r*.15} ${y-r*.7}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><path d="M${x-r*.3} ${y-r*.3}l${r*.6} ${r*.6}M${x+r*.3} ${y-r*.3}l${-r*.6} ${r*.6}" stroke="#4a3524" stroke-width="1.8"/></g>`;
const lost=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="8" fill="#000" fill-opacity=".12"/><path d="M${x-3} ${y-1}q-10 6-7 17M${x+2} ${y}q8 8 3 19M${x} ${y+2}q-2 9 6 12M${x+1} ${y-2}l9-7" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`;
const rip=(x,y,c,f)=>`<g transform="translate(${x} ${y}) rotate(-14) scale(1.2)"><path d="M-36 0L-22-7-12-4-2-12 9-6 22-9 36 0 21 8 10 6 -1 13 -13 6 -24 9Z" fill="#17100c" stroke="${f}" stroke-width="2"/><path d="M-22-7l3 9M-2-12l-3 13M9-6l4 10M22-9l-2 8M-13 6l2-9M10 6l-1-8M-24 9l-3 8M-1 13l2 9M21 8l5 8M-12-4l-5-9M9-6l5-9" stroke="${f}" stroke-width="1.6" fill="none"/><path d="M-24 2h48" stroke="${c}" stroke-width="3" stroke-opacity=".5"/></g>`;
const sewn=(x,y,c)=>`<g transform="translate(${x} ${y}) rotate(-14)"><path d="M-42 1C-20-3 20 3 42-1" stroke="#000" stroke-opacity=".35" stroke-width="5" fill="none"/><path d="M-40-6l7 13 7-13 7 13 7-13 7 13 7-13 7 13 7-13 7 13 7-13 6 12" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></g>`;
const teeth=(x,y1,y2,gap,c)=>{let s='';for(let y=y1,i=0;y<y2;y+=6,i++){const g=gap?gap(i,(y-y1)/(y2-y1)):0;if(g===null)continue;s+=`<rect x="${x-6-g}" y="${y}" width="7" height="3.6" rx="1" fill="${c}"/><rect x="${x-1+g}" y="${y+3}" width="7" height="3.6" rx="1" fill="${c}"/>`}return s};
const zipOld=(x,y1,y2,tape)=>`<path d="M${x-10} ${y1}Q${x-27} ${y1+40} ${x-9} ${y2}L${x+9} ${y2}Q${x+27} ${y1+40} ${x+10} ${y1}Z" fill="#15100d" stroke="${tape}" stroke-width="3"/>${teeth(x,y1+4,y2-6,(i,t)=>i===4||i===5||i===9?null:Math.max(0,(1-t)*9)+(i%3),'#8a6a48')}<g transform="translate(${x+17} ${y1+58}) rotate(38)"><rect x="-5" y="-8" width="10" height="14" rx="2" fill="#7d6247" stroke="#2c2016"/><path d="M-2 6v13h4V6" fill="#6b533d"/></g>`;
const zipNew=(x,y1,y2,tape)=>`<path d="M${x-10} ${y1}H${x+10}V${y2}H${x-10}Z" fill="${tape}" stroke="#000" stroke-opacity=".35"/>${teeth(x,y1+4,y2-6,null,'#ffd879')}<rect x="${x-9}" y="${y1-4}" width="18" height="18" rx="4" fill="url(#brass)" stroke="#6b4a12"/><rect x="${x-5}" y="${y1+10}" width="10" height="30" rx="4" fill="url(#brass)" stroke="#6b4a12"/><rect x="${x-2}" y="${y1+24}" width="4" height="10" rx="2" fill="#6b4a12"/>`;
const state=(id,off,on)=>`<g class="off" data-k="${id}">${off}</g><g class="on" data-k="${id}">${on}</g>`;
const mark=(id,h)=>`<g class="on mark" data-k="${id}">${h}</g>`;
const P=(id,extra='')=>`<path data-p="${id}" ${extra}/>`;
const cloth=(shape,color,tex)=>`${P(shape,`fill="${color}" stroke="#1a110b" stroke-opacity=".55" stroke-width="1.5"`)}${P(shape,`fill="url(#${tex})"`)}${P(shape,'fill="url(#light)"')}`;

const defs=`<defs>
<filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="rough" x="-10%" y="-40%" width="120%" height="180%"><feTurbulence baseFrequency=".8" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
<filter id="drop" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="9" dy="13" stdDeviation="8" flood-color="#120c06" flood-opacity=".4"/></filter>
<filter id="near" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="5" dy="7" stdDeviation="3.5" flood-color="#120c06" flood-opacity=".42"/></filter>
<linearGradient id="light" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
<linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0bd"/><stop offset=".5" stop-color="#e0ab3c"/><stop offset="1" stop-color="#9b6c17"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f9fb"/><stop offset=".55" stop-color="#aab3bb"/><stop offset="1" stop-color="#6d767e"/></linearGradient>
<linearGradient id="satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".35" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
<radialGradient id="lamp" cx=".28" cy=".2" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse" x="30" y="30"><path d="M40 0H0V40" fill="none" style="stroke:var(--grid)" stroke-width="1.2"/></pattern>
<pattern id="denim" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 1H6" stroke="#cfe0f5" stroke-opacity=".28" stroke-width="1.6"/><path d="M0 4H6" stroke="#0b1730" stroke-opacity=".3" stroke-width="1.6"/><path d="M1 2.5h2" stroke="#fff" stroke-opacity=".25"/></pattern>
<pattern id="stripe" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M2 0V11" stroke="#5c83b5" stroke-opacity=".55" stroke-width="2"/><path d="M6 0V11" stroke="#5c83b5" stroke-opacity=".25" stroke-width=".8"/><path d="M0 3H11M0 8H11" stroke="#7b7267" stroke-opacity=".1"/></pattern>
<pattern id="wool" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M0 8L7 2M0 13L7 7M0 3L7-3M7 2L14 8M7 7L14 13M7-3L14 3" stroke="#4a2c11" stroke-opacity=".32" stroke-width="1.6"/><path d="M0 5L7-1M7-1L14 5" stroke="#ffe6c2" stroke-opacity=".28"/></pattern>
<pattern id="check" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 11H44M11 0V44" stroke="#f1d3a5" stroke-opacity=".22" stroke-width="9"/><path d="M0 30H44M30 0V44" stroke="#160608" stroke-opacity=".35" stroke-width="7"/><path d="M0 37H44M37 0V44" stroke="#f1d3a5" stroke-opacity=".35" stroke-width="1.4"/><path d="M0 4L4 0M0 12L12 0" stroke="#fff" stroke-opacity=".08"/></pattern>
</defs>`;

const spool=(x,y,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a})"><g filter="url(#near)"><rect x="-27" y="-22" width="10" height="44" rx="4" fill="#c99a62"/><rect x="17" y="-22" width="10" height="44" rx="4" fill="#a97c47"/><rect x="-18" y="-18" width="36" height="36" rx="3" fill="${c}"/></g><path d="M-16-12H16M-16-7H16M-16-1H16M-16 5H16M-16 11H16" stroke="#000" stroke-opacity=".22" stroke-width="1.4"/><path d="M-17-14H17" stroke="#fff" stroke-opacity=".45" stroke-width="5"/><path d="M-22-18V18M22-18V18" stroke="#fff" stroke-opacity=".3" stroke-width="2"/></g>`;
const tapeD='M-4 676C60 640 96 706 160 690S250 660 268 686';
let ticks='';
for(let i=30;i<=670;i+=8)ticks+=`M${i} 16v${(i-30)%40?6:12}`;
for(let i=30;i<=690;i+=8)ticks+=`M16 ${i}h${(i-30)%40?6:12}`;
const table=`
<g filter="url(#drop)"><rect x="12" y="12" width="672" height="694" rx="18" style="fill:var(--mat)"/></g>
<rect x="30" y="30" width="640" height="660" fill="url(#grid)"/>
<path d="${ticks}" style="stroke:var(--grid)" stroke-width="1.4" fill="none"/>
<rect x="12" y="12" width="672" height="694" rx="18" fill="url(#lamp)"/>`;
const tools=`
<g class="prop">${spool(62,56,-18,'#c2453a')}${spool(112,42,24,'#2f6f8f')}
<path d="M84 66C110 92 150 62 170 84" fill="none" stroke="#c2453a" stroke-width="2"/>
</g><g class="prop" transform="translate(628 62) rotate(128)"><g filter="url(#near)"><path d="M-4-4L-74-13Q-60-1-4 8Z" fill="url(#steel)"/><path d="M-4 4L-72 17Q-56 4-4-8Z" fill="url(#steel)"/><path d="M-4-3C16-4 20-24 40-22S60-2 40 2 18 6-4 6Z" fill="none" stroke="#26282b" stroke-width="9" stroke-linejoin="round"/><path d="M-4 3C16 6 18 28 38 26S56 6 36 4 16-4-4-6Z" fill="none" stroke="#26282b" stroke-width="9" stroke-linejoin="round"/></g><circle r="4.5" fill="#d9dde0" stroke="#555"/></g>
<g class="prop"><path d="${tapeD}" fill="none" stroke="#f0c63c" stroke-width="24" filter="url(#near)"/>
<path d="${tapeD}" fill="none" stroke="#3b2f0a" stroke-width="9" stroke-dasharray="1.6 7" transform="translate(0,-7)"/>
<rect x="260" y="673" width="15" height="28" rx="2" fill="url(#steel)" transform="rotate(34 268 686)"/>
</g><g class="prop"><g filter="url(#near)"><path d="M604 690Q628 646 640 650Q660 660 672 686Q640 700 604 690Z" fill="#8fc0dc"/></g><path d="M612 687Q632 655 640 656" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4"/>
</g><g class="prop"><g filter="url(#near)"><circle cx="548" cy="672" r="24" fill="#b9362c"/></g><path d="M548 648q-18 24 0 48q18-24 0-48M524 672q24-14 48 0" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.6"/><ellipse cx="538" cy="661" rx="9" ry="6" fill="#fff" fill-opacity=".25"/><path d="M548 650l-8-20M560 660l18-14M536 658l-20-8" stroke="#dfe5ea" stroke-width="2"/><circle cx="540" cy="629" r="5" fill="#f4e04d"/><circle cx="579" cy="645" r="5" fill="#4a9c6d"/><circle cx="515" cy="649" r="5" fill="#f6f2e8"/></g>`;

const pantsG=()=>`
${P('pGhost','class="ghost"')}
<g filter="url(#drop)">${P('pBody','fill="#35588a"')}</g>
${cloth('pBody','#35588a','denim')}
${fold('M262 250Q300 268 340 282',11)}${fold('M360 284Q400 266 440 248',11)}${fold('M262 385Q288 398 320 390',9)}${fold('M392 408Q420 420 446 404',9)}${fold('M258 500Q276 520 312 522',8,.22)}${fold('M402 520Q428 512 446 492',8,.22)}
${P('pWaist','fill="#3d6295" stroke="#152540" stroke-width="1.5"')}${P('pWaist','fill="url(#denim)"')}
${P('pSeam','fill="none" stroke="#e8a945" stroke-width="1.8" stroke-dasharray="6 3.5"')}
${stitch('M350 112V282','#e8a945')}
${stitch('M376 112C378 190 376 224 352 246','#e8a945')}
${button(350,97,9,'url(#brass)')}
${state('pants.zip',zipOld(350,118,230,'#2a4570'),zipNew(350,118,230,'#22395e'))}
${state('pants.tear',rip(290,430,'#d9e3f2','#cfdcee'),sewn(290,430,'#f4b64e'))}
${mark('pants.hem',P('pHemChalk','class="hidden"')+chalk('M234 590Q277 596 325 590')+chalk('M375 590Q423 596 466 590')+P('pHemFold','class="hidden"')+pin(258,578,82)+pin(302,578,97,'#f4d03f')+pin(398,578,83,'#f4d03f')+pin(444,578,98))}
${mark('pants.waist',chalk('M262 100Q256 160 232 214')+chalk('M438 100Q444 160 468 214')+pin(257,140,20,'#f4d03f')+pin(443,140,160))}
${mark('pants.zip',chalk('M326 114V236Q350 256 376 232V114'))}
${mark('pants.tear',pin(240,444,-20,'#f4d03f')+pin(342,420,166))}`;

const shirtG=()=>`
${P('sGhost','class="ghost"')}
<g filter="url(#drop)">${P('sSl','fill="#eef1f3"')}${P('sSr','fill="#eef1f3"')}${P('sBody','fill="#eef1f3"')}</g>
${cloth('sSl','#e7ebee','stripe')}${cloth('sSr','#e7ebee','stripe')}
${P('sCl','fill="#f4f6f7" stroke="#8a929b" stroke-width="1.4"')}${P('sCr','fill="#f4f6f7" stroke="#8a929b" stroke-width="1.4"')}
${cloth('sBody','#f2f4f5','stripe')}
${fold('M236 300Q272 322 300 318',9,.16)}${fold('M400 420Q430 424 466 402',9,.16)}${fold('M238 500Q290 488 306 508',8,.14)}${fold('M212 190Q236 224 232 262',7,.2)}${fold('M488 190Q464 224 468 262',7,.2)}
<path d="M335 118H365V600H335Z" fill="#fff" fill-opacity=".55"/>
${stitch('M339 140V598','#8591a0',1.3)}${stitch('M361 140V598','#8591a0',1.3)}
<path d="M392 214H450V268L421 282 392 268Z" fill="#fff" fill-opacity=".25" stroke="#8591a0"/>${stitch('M396 222H446','#8591a0',1.3)}
${P('sHem','fill="none" stroke="#8591a0" stroke-width="1.5" stroke-dasharray="6 3.5"')}
${[190,250,370,430,490,550].map(y=>button(350,y,8.5,'#e9ddc4')).join('')}
${state('shirt.button',lost(350,310,'#39424e'),button(350,310,9.5,'#e9ddc4')+'<circle cx="350" cy="310" r="17" fill="none" style="stroke:var(--satin)" stroke-width="2.4" stroke-dasharray="4 4"/>')}
<path d="M307 92Q350 76 393 92L386 120Q350 104 314 120Z" fill="#cfd6dd" stroke="#8a929b"/>
${state('shirt.collar','<path d="M308 94L350 130 318 168 286 112Z M392 94L350 130 382 168 414 112Z" fill="#e8e2d0" stroke="#7d746a" stroke-width="1.5"/><path d="M288 114L318 166 348 132M412 114L382 166 352 132" fill="none" stroke="#a88a55" stroke-width="7" stroke-opacity=".6" stroke-dasharray="2 2.5"/><path d="M296 134l-9 5M305 150l-9 7M318 168l-3 10M404 134l9 5M395 150l9 7M382 168l3 10" stroke="#8c7c62" stroke-width="1.5"/>','<g filter="url(#near)"><path d="M308 94L350 130 318 174 280 108Z M392 94L350 130 382 174 420 108Z" fill="#fdfefe" stroke="#6f7b88" stroke-width="1.5"/></g>'+stitch('M288 111L318 164 343 129','#3f6fae')+stitch('M412 111L382 164 357 129','#3f6fae'))}
${P('sCuffl','fill="#f8fafb" stroke="#7d8794" stroke-width="1.5"')}${P('sCuffr','fill="#f8fafb" stroke="#7d8794" stroke-width="1.5"')}
${mark('shirt.sleeve',chalk('M148 436L196 453')+chalk('M552 436L504 453')+pin(154,418,68)+pin(546,418,112,'#f4d03f')+pin(186,430,68,'#f4d03f')+pin(514,430,112))}
${mark('shirt.body',chalk('M238 270Q250 430 238 584')+chalk('M462 270Q450 430 462 584')+pin(245,350,4)+pin(455,350,176)+pin(245,480,-4,'#f4d03f')+pin(455,480,184,'#f4d03f'))}
${mark('shirt.button',pin(382,310,0,'#f4d03f'))}
${mark('shirt.collar',chalk('M300 92Q350 140 400 92'))}`;

const coatG=()=>`
${P('cGhost','class="ghost"')}
<g filter="url(#drop)">${P('cSl','fill="#b77f45"')}${P('cSr','fill="#b77f45"')}${P('cBody','fill="#b77f45"')}</g>
${cloth('cSl','#ad763d','wool')}${cloth('cSr','#ad763d','wool')}
${cloth('cBody','#b98247','wool')}
${fold('M242 300Q268 340 262 384',10,.22)}${fold('M458 300Q436 340 440 380',10,.22)}${fold('M250 470Q286 488 300 520',9,.2)}
${P('cSide','fill="none" stroke="#f3d8ae" stroke-width="1.6" stroke-dasharray="6 3.5"')}
<path d="M308 86Q350 70 392 86L366 160 350 244 334 160Z" fill="#4a2f1c"/>
${state('coat.lining','<path d="M318 92Q350 82 382 92L362 160 350 226 338 160Z" fill="#85796c"/>','<path d="M318 92Q350 82 382 92L362 160 350 226 338 160Z" style="fill:var(--satin)"/><path d="M318 92Q350 82 382 92L362 160 350 226 338 160Z" fill="url(#satin)"/>')}
<path d="M349 252V642" stroke="#3b2210" stroke-opacity=".7" stroke-width="3"/>${stitch('M340 262V636','#f3d8ae')}
${state('coat.lining','<g filter="url(#near)"><path d="M350 384Q392 500 486 640L352 644Z" fill="#8b8074"/></g><path d="M366 470l20 26-8 4 22 32M374 570q18 6 16 24M420 600l24 22" fill="none" stroke="#3f342a" stroke-width="3"/><ellipse cx="392" cy="612" rx="22" ry="13" fill="#5f5040" fill-opacity=".45"/><path d="M362 430l4 206" stroke="#d6cbbd" stroke-opacity=".5" stroke-dasharray="3 5"/>','<g filter="url(#near)"><path d="M350 384Q392 500 486 640L352 644Z" style="fill:var(--satin)"/></g><path d="M350 384Q392 500 486 640L352 644Z" fill="url(#satin)"/>'+stitch('M362 432Q398 530 462 630H362Z','#fff3d6'))}
<path d="M350 384Q392 500 486 640L470 646Q386 540 346 420Z" fill="#c99355" stroke="#5a3617"/>
<g filter="url(#near)"><path d="M308 86L350 244 312 300 262 188 288 176 268 148Z" fill="#c28c51" stroke="#5a3617" stroke-width="1.5"/><path d="M392 86L350 244 388 300 438 188 412 176 432 148Z" fill="#c28c51" stroke="#5a3617" stroke-width="1.5"/></g>
<path d="M308 86L350 244 312 300 262 188 288 176 268 148Z M392 86L350 244 388 300 438 188 412 176 432 148Z" fill="url(#wool)"/>
${stitch('M302 102L343 242 312 288 270 189','#f3d8ae')}${stitch('M398 102L357 242 388 288 430 189','#f3d8ae')}
<path d="M248 452L308 446 310 462 250 470Z M394 446L452 452 450 470 392 462Z" fill="#9c6833" stroke="#4d2d12"/>
${[320,460,530].map(y=>button(326,y,13,'#8a6440')).join('')}
${state('coat.button',lost(326,390,'#2e1a0b'),button(326,390,14,'#8a6440')+'<circle cx="326" cy="390" r="23" fill="none" stroke="#fff4da" stroke-width="2.6" stroke-dasharray="4 4"/>')}
${P('cCuffl','fill="#a06c37" stroke="#4d2d12" stroke-width="1.5"')}${P('cCuffr','fill="#a06c37" stroke="#4d2d12" stroke-width="1.5"')}
${mark('coat.sleeve',chalk('M140 458L192 477')+chalk('M560 458L508 477')+pin(147,440,68)+pin(553,440,112,'#f4d03f')+pin(180,452,68,'#f4d03f')+pin(520,452,112))}
${mark('coat.body',chalk('M232 280Q250 440 230 630')+chalk('M468 280Q450 440 470 630')+pin(242,360,4)+pin(458,360,176)+pin(238,540,-5,'#f4d03f')+pin(462,540,185,'#f4d03f'))}
${mark('coat.lining',pin(392,452,-28,'#f4d03f')+pin(448,568,-30))}
${mark('coat.button',pin(292,390,180,'#f4d03f'))}`;

const skirtG=()=>`
${P('kGhost','class="ghost"')}
<g filter="url(#drop)">${P('kBody','fill="#8a2f3d"')}</g>
${cloth('kBody','#8a2f3d','check')}
${P('kPleat','fill="none" stroke="#1d0408" stroke-opacity=".45" stroke-width="9" filter="url(#soft)"')}
${P('kPleatL','fill="none" stroke="#ffd9d0" stroke-opacity=".3" stroke-width="3"')}
${P('kHem','fill="none" stroke="#f1d3a5" stroke-width="1.8" stroke-dasharray="6 3.5"')}
${P('kWaist','fill="#762733" stroke="#2d0a10" stroke-width="1.5"')}${P('kWaist','fill="url(#check)"')}
${button(350,152,9,'#2b1a14')}
${state('skirt.zip',zipOld(350,170,296,'#5d1b27'),zipNew(350,170,296,'#4a121d'))}
${state('skirt.tear',rip(428,450,'#f0c9c4','#e8b9b0'),sewn(428,450,'#f6e3bd'))}
${mark('skirt.hem',chalk('M178 558Q350 596 522 558')+pin(216,549,86)+pin(284,562,94,'#f4d03f')+pin(416,562,86,'#f4d03f')+pin(484,549,94))}
${mark('skirt.waist',chalk('M270 140Q266 210 232 262')+chalk('M430 140Q434 210 468 262')+pin(262,196,22,'#f4d03f')+pin(438,196,158))}
${mark('skirt.zip',chalk('M324 166V300Q350 322 376 300V166'))}
${mark('skirt.tear',pin(380,466,-18,'#f4d03f')+pin(478,434,166))}`;

const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const art=$('art');
art.innerHTML=defs+table+S.garments.map(g=>`<g class="garment" data-g="${g.id}">${({pants:pantsG,shirt:shirtG,coat:coatG,skirt:skirtG})[g.id]()}</g>`).join('')+tools+'<g id="leads"></g>';
art.querySelectorAll('.ghost').forEach(e=>{e.setAttribute('fill','#fff');e.setAttribute('fill-opacity','.16');e.setAttribute('stroke','#2b2119');e.setAttribute('stroke-width','2');e.setAttribute('stroke-dasharray','5 6')});
art.querySelectorAll('.hidden').forEach(e=>e.style.display='none');

const set=(n,d)=>art.querySelectorAll(`[data-p="${n}"]`).forEach(e=>e.setAttribute('d',d));
const L=(a,b,t)=>a+(b-a)*t;
const pt=(a,b,t)=>`${L(a[0],b[0],t).toFixed(1)} ${L(a[1],b[1],t).toFixed(1)}`;
const draw={
  pants(v){
    const W=L(112,92,v.waist),H=L(128,116,v.waist),len=L(650,590,v.hem);
    const ox=y=>L(H,112,(y-215)/435),ix=y=>28*(y-285)/365;
    set('pBody',`M${350-W} 108L${350+W} 108C${350+H-4} 150 ${350+H} 180 ${350+H} 215L${350+ox(len)} ${len}Q${350+(ox(len)+ix(len))/2} ${len+9} ${350+ix(len)} ${len}L350 285L${350-ix(len)} ${len}Q${350-(ox(len)+ix(len))/2} ${len+9} ${350-ox(len)} ${len}L${350-H} 215C${350-H} 180 ${350-H+4} 150 ${350-W} 108Z`);
    set('pWaist',`M${350-W} 82Q350 90 ${350+W} 82L${350+W} 110Q350 118 ${350-W} 110Z`);
    set('pSeam',`M${350-W+10} 116C${350-H+12} 160 ${350-H+10} 190 ${350-H+9} 215L${350-ox(len)+9} ${len-6}M${350+W-10} 116C${350+H-12} 160 ${350+H-10} 190 ${350+H-9} 215L${350+ox(len)-9} ${len-6}M${350-W+4} 168Q${350-W+44} 162 ${350-W+56} 114M${350+W-4} 168Q${350+W-44} 162 ${350+W-56} 114M${350-ox(len-14)+3} ${len-14}Q${350-(ox(len)+ix(len))/2} ${len-5} ${350-ix(len-14)-3} ${len-14}M${350+ix(len-14)+3} ${len-14}Q${350+(ox(len)+ix(len))/2} ${len-5} ${350+ox(len-14)-3} ${len-14}`);
    set('pGhost',v.hem>.02?`M${350-ox(len)} ${len}L${350-112} 650H${350-28}L${350-ix(len)} ${len}ZM${350+ix(len)} ${len}L378 650H462L${350+ox(len)} ${len}Z`:'');
  },
  shirt(v){
    const B=L(132,112,v.body),s=L(1,.86,v.sleeve);
    const side=k=>{
      const X=x=>350+k*x,S=[X(128),140],A=[X(B),262],O=[X(232),506],I=[X(180),524];
      return{old:`M${pt(S,O,s)}L${pt(S,O,1)}L${pt(A,I,1)}L${pt(A,I,s)}Z`,sl:`M${X(112)} 136L${S[0]} ${S[1]}Q${X(172)} 178 ${pt(S,O,s)}L${pt(A,I,s)}L${A[0]} ${A[1]}L${X(100)} 200Z`,cuff:`M${pt(S,O,s)}L${pt(A,I,s)}L${pt(A,I,s-.1)}L${pt(S,O,s-.1)}Z`};
    };
    const l=side(-1),r=side(1);
    set('sSl',l.sl);set('sSr',r.sl);set('sCuffl',l.cuff);set('sCuffr',r.cuff);
    set('sCl','M310 90L286 102 306 118Z');set('sCr','M390 90L414 102 394 118Z');
    set('sBody',`M310 96L222 140Q${350-B+14} 196 ${350-B} 262Q${350-B+14} 420 ${350-B} 592Q350 632 ${350+B} 592Q${350+B-14} 420 ${350+B} 262Q${350+B-14} 196 478 140L390 96Q350 118 310 96Z`);
    set('sGhost',(v.sleeve>.02?l.old+r.old:'')+(v.body>.02?`M222 140Q232 196 218 262Q232 420 218 592Q350 632 482 592Q468 420 482 262Q468 196 478 140Z`:''));
    set('sHem',`M${350-B+5} 580Q350 618 ${350+B-5} 580M228 148Q${350-B+24} 200 ${350-B+6} 262M472 148Q${350+B-24} 200 ${350+B-6} 262`);
  },
  coat(v){
    const B=L(146,124,v.body),s=L(1,.87,v.sleeve);
    const side=k=>{
      const X=x=>350+k*x,S=[X(128),136],A=[X(B-14),272],O=[X(240),522],I=[X(178),546];
      return{old:`M${pt(S,O,s)}L${pt(S,O,1)}L${pt(A,I,1)}L${pt(A,I,s)}Z`,sl:`M${X(70)} 110L${S[0]} ${S[1]}Q${X(186)} 176 ${pt(S,O,s)}L${pt(A,I,s)}L${A[0]} ${A[1]}L${X(90)} 200Z`,cuff:`M${pt(S,O,s-.1)}L${pt(A,I,s-.1)}L${pt(A,I,s-.14)}L${pt(S,O,s-.14)}Z`};
    };
    const l=side(-1),r=side(1);
    set('cSl',l.sl);set('cSr',r.sl);set('cCuffl',l.cuff);set('cCuffr',r.cuff);
    set('cBody',`M308 84L220 134Q${350-B+22} 200 ${350-B+14} 272Q${350-B+28} 420 ${350-B} 640Q350 662 ${350+B} 640Q${350+B-28} 420 ${350+B-14} 272Q${350+B-22} 200 480 134L392 84Q350 68 308 84Z`);
    set('cGhost',(v.sleeve>.02?l.old+r.old:'')+(v.body>.02?`M220 134Q226 200 218 272Q232 420 204 640Q350 662 496 640Q468 420 482 272Q474 200 480 134Z`:''));
    set('cSide',`M228 142Q${350-B+34} 204 ${350-B+26} 272Q${350-B+38} 420 ${350-B+12} 628M472 142Q${350+B-34} 204 ${350+B-26} 272Q${350+B-38} 420 ${350+B-12} 628`);
  },
  skirt(v){
    const W=L(94,78,v.waist),H=L(130,118,v.waist),len=L(640,558,v.hem);
    const hw=y=>L(H,206,(y-260)/380),h=hw(len);
    set('kBody',`M${350-W} 164H${350+W}C${350+W+10} 200 ${350+H} 220 ${350+H} 260L${350+h} ${len}Q${350+h*.75} ${len+26} ${350+h*.5} ${len+12}T350 ${len+18}T${350-h*.5} ${len+14}T${350-h} ${len}L${350-H} 260C${350-H} 220 ${350-W-10} 200 ${350-W} 164Z`);
    set('kWaist',`M${350-W} 138Q350 146 ${350+W} 138V166Q350 174 ${350-W} 166Z`);
    const pleat=[-.66,-.34,.34,.66];
    set('kPleat',pleat.map(k=>`M${350+k*W} 186Q${350+k*H*.9} 320 ${350+k*h+8} ${len+6}`).join(''));
    set('kPleatL',pleat.map(k=>`M${350+k*W-7} 186Q${350+k*H*.9-9} 320 ${350+k*h-3} ${len+6}`).join(''));
    set('kHem',`M${350-hw(len-14)+4} ${len-14}Q${350-h*.5} ${len+8} 350 ${len+3}T${350+hw(len-14)-4} ${len-14}`);
    set('kGhost',v.hem>.02?`M${350-h} ${len}L144 640Q350 672 556 640L${350+h} ${len}Q350 ${len+40} ${350-h} ${len}Z`:'');
  }
};


const spots={
  pants:{waist:[596,180,448,98],zip:[108,190,336,172],tear:[122,430,240,430],hem:[592,548,452,590]},
  shirt:{collar:[118,176,300,112],button:[108,330,338,312],body:[104,578,230,500],sleeve:[592,578,530,462]},
  coat:{button:[108,386,310,390],body:[110,590,222,570],sleeve:[596,450,530,420],lining:[566,572,420,580]},
  skirt:{zip:[110,208,338,214],waist:[594,180,440,154],tear:[574,398,452,444],hem:[112,575,176,582]}
};

const keys=S.garments.flatMap(g=>g.items.map(i=>g.id+'.'+i.id));
const PLAN='mend-plan',KEY='mend-ask';
let picked=new Set(S.example.filter(k=>keys.includes(k)));
let cur=S.garments[0].id;
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let lengths={},rushOn=false,touched=false,owned=false;
try{
const old=JSON.parse(sessionStorage.getItem(PLAN)||'null');
if(old){
if(S.themes.some(t=>t.id===old.themeId))themeId=old.themeId;
if(old.touched){
touched=true;
owned=!!old.owned;
picked=new Set((old.picked||[]).filter(k=>keys.includes(k)));
if(S.garments.some(g=>g.id===old.cur))cur=old.cur;
lengths=old.lengths||{};
rushOn=!!old.rushOn;
}
}
}catch{}
const savePlan=()=>{try{sessionStorage.setItem(PLAN,JSON.stringify({themeId,touched,owned,cur,lengths,rushOn,picked:[...picked]}))}catch{}};

const values={},frames={};
const target=g=>Object.fromEntries(S.garments.find(x=>x.id===g).items.map(i=>[i.id,picked.has(g+'.'+i.id)?1:0]));
S.garments.forEach(g=>{values[g.id]=target(g.id);draw[g.id](values[g.id])});
const move=g=>{
  cancelAnimationFrame(frames[g]);
  const from={...values[g]},to=target(g),t0=performance.now();
  const step=now=>{
    const t=reduce?1:Math.min(1,Math.max(0,(now-t0)/380)),e=1-Math.pow(1-t,3);
    for(const k in to)values[g][k]=L(from[k],to[k],e);
    draw[g](values[g]);
    if(t<1)frames[g]=requestAnimationFrame(step);
  };
  step(t0);
};

const garment=()=>S.garments.find(g=>g.id===cur);
const build=()=>{
  const g=garment();
  $('slipname').textContent=g.name+' 수선 전표';
  $('rows').innerHTML=g.items.map(i=>`<li><button type="button" data-k="${g.id}.${i.id}"><i></i><b>${esc(i.name)}</b><span>${won(i.price)}</span></button></li>`).join('');
  $('tags').innerHTML=g.items.map(i=>{const [x,y]=spots[g.id][i.id];return`<button type="button" data-k="${g.id}.${i.id}" style="left:${x/7}%;top:${y/7.2}%">${esc(i.name)}</button>`}).join('');
  $('leads').innerHTML=g.items.map(i=>{const [x,y,a,b]=spots[g.id][i.id];return`<path d="M${x} ${y}L${a} ${b}" stroke="#fffaf0" stroke-width="4"/><path d="M${x} ${y}L${a} ${b}" stroke="#2b2119" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="${a}" cy="${b}" r="7" fill="#fffaf0" stroke="#2b2119" stroke-width="2.5"/>`}).join('');
  art.querySelectorAll('.garment').forEach(e=>e.style.display=e.dataset.g===cur?'':'none');
  art.setAttribute('aria-label',`수선 작업대에 펼친 ${g.name}. 고칠 곳의 꼬리표를 누르면 초크 선과 시침핀이 표시됩니다.`);
};

const calc=()=>{
  const all=S.garments.flatMap(g=>g.items.map(i=>({...i,key:g.id+'.'+i.id,g}))).filter(i=>picked.has(i.key));
  const blocked=S.noRush.some(k=>picked.has(k));
  if(blocked||!all.length)rushOn=false;
  const total=Math.round(all.reduce((a,i)=>a+i.price,0)*(rushOn?1+S.rushRate:1));
  const days=all.length?(rushOn?'당일':Math.max(...all.map(i=>i.days))+'일'):'';
  const groups=S.garments.map(g=>({g,list:all.filter(i=>i.g.id===g.id)})).filter(x=>x.list.length);
  return{all,blocked,total,days,groups};
};
const lengthText=()=>S.measures.filter(m=>+lengths[m.id]>0).map(m=>`${m.name} ${+lengths[m.id]}cm`).join(', ');
const itemText=c=>c.groups.map(x=>`${x.g.name}(${x.list.map(i=>i.name).join(', ')})`).join(', ');
const orderLine=()=>{
  const c=calc(),len=lengthText(),parts=[];
  if(c.all.length)parts.push(itemText(c),`합계 ${won(c.total)}`,rushOn?'당일 수선':`${c.days} 걸림`);
  if(len)parts.push('줄일 길이: '+len);
  return parts.length?'[수선 문의] '+parts.join(' / '):'';
};

const form=$('form'),kinds=['수선 맡기기','가격 상담','리폼 상담','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[수선 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderLine();
ta.value=line&&stripped?`${line}\n\n${stripped}`:line||stripped;
save();
};

const render=()=>{
  const c=calc(),rush=$('rush');
  rush.checked=rushOn;
  rush.disabled=c.blocked||!c.all.length;
  $('rushbox').classList.toggle('off',c.blocked);
  $('rushnote').textContent=c.blocked?'안감 바꾸기가 있으면 고를 수 없습니다':`합계의 ${Math.round(S.rushRate*100)}%가 더해집니다`;
  $('total').textContent=won(c.total);
  $('days').textContent=!c.all.length?'고칠 곳을 눌러 주세요':rushOn?`${c.all.length}곳, 당일에 찾기`:`${c.all.length}곳, ${c.days} 걸립니다`;
  const rest=c.all.filter(i=>i.g.id!==cur);
  const restGroups=c.groups.filter(x=>x.g.id!==cur);
  $('mix').textContent=rest.length?'합계에 다른 옷 포함: '+restGroups.map(x=>`${x.g.name} ${x.list.length}곳`).join(', '):'';
  $('others').innerHTML=rest.length?`<p>함께 맡기는 다른 옷 ${rest.length}곳 (누르면 뺍니다)</p><ul>${rest.map(i=>`<li><button type="button" data-drop="${i.key}" aria-label="${esc(i.g.name+' '+i.name)} 빼기">${esc(i.g.name+' '+i.name)}<i>빼기</i></button></li>`).join('')}</ul>`:'';
  $('go').disabled=!c.all.length;
  art.querySelectorAll('g[data-k]').forEach(e=>e.style.opacity=e.classList.contains('off')?+!picked.has(e.dataset.k):+picked.has(e.dataset.k));
  document.querySelectorAll('button[data-k]').forEach(e=>e.setAttribute('aria-pressed',picked.has(e.dataset.k)));
  document.querySelectorAll('#garments button').forEach(b=>{
    b.setAttribute('aria-pressed',b.dataset.id===cur);
    b.querySelector('em').textContent=c.all.filter(i=>i.g.id===b.dataset.id).length||'';
  });
  const len=lengthText();
  $('memo').innerHTML=touched&&(c.all.length||len)?`<strong><span>${c.all.length?c.all.length+'곳 · '+(rushOn?'당일':c.days):'잰 길이'}</span><span>${c.all.length?won(c.total):''}</span></strong><p>${esc(itemText(c)||'고른 곳 없음')}${len?'<br>줄일 길이: '+esc(len):''}</p>`:'<p>작업대에서 고칠 곳을 누르면 여기에 정리됩니다.</p>';
  $('f-items').value=touched?itemText(c):'';
  $('f-length').value=touched?len:'';
  $('f-rush').value=touched&&rushOn?'당일 수선':'';
  $('f-won').value=touched&&c.all.length?won(c.total):'';
  $('f-days').value=touched?c.days:'';
};
const change=()=>{touched=true;render();syncText();savePlan()};
const own=k=>{
  if(owned)return;
  owned=true;
  const first=S.garments[0].id;
  if(k.split('.')[0]===first)return;
  S.example.forEach(x=>picked.delete(x));
  move(first);
};
const toggle=k=>{own(k);picked.has(k)?picked.delete(k):picked.add(k);change();move(k.split('.')[0])};
const choose=id=>{cur=id;build();render();savePlan()};

$('title').innerHTML=S.title.map(t=>`<span>${esc(t)}</span>`).join(' ');
$('lead').textContent=S.lead;
$('note').textContent=S.note;
$('garments').innerHTML=S.garments.map(g=>`<button type="button" data-id="${g.id}"><svg viewBox="0 0 56 56" aria-hidden="true">${icons[g.id]}</svg>${esc(g.name)}<em></em></button>`).join('');
$('garments').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(b.dataset.id)});
[$('rows'),$('tags')].forEach(box=>box.addEventListener('click',e=>{const b=e.target.closest('button');if(b)toggle(b.dataset.k)}));
$('others').addEventListener('click',e=>{
const b=e.target.closest('[data-drop]');
if(!b)return;
const at=[...$('others').querySelectorAll('button')].indexOf(b);
toggle(b.dataset.drop);
const left=$('others').querySelectorAll('button');
(left[Math.min(at,left.length-1)]||$('rows').querySelector('button')).focus({preventScroll:true});
});
$('rush').addEventListener('change',e=>{rushOn=e.target.checked;change()});
$('go').addEventListener('click',()=>{setKind(kinds[0]);change();$('ask').scrollIntoView();$('f-text').focus({preventScroll:true})});

$('ledger').innerHTML=S.garments.map(g=>`<div class="line"><h3>${esc(g.name)}</h3><div class="cells">${g.items.map(i=>`<button type="button" data-k="${g.id}.${i.id}"><span>${esc(i.name)}</span><b>${won(i.price)}</b><small>${i.days}일 걸림</small></button>`).join('')}</div></div>`).join('');
$('ledger').addEventListener('click',e=>{
const b=e.target.closest('button');
if(!b)return;
const k=b.dataset.k,g=k.split('.')[0];
own(k);picked.add(k);cur=g;build();change();move(g);
$('top').scrollIntoView();
$('tags').querySelector(`[data-k="${k}"]`).focus({preventScroll:true});
});
$('priceNote').textContent=`${S.note} 당일 수선은 합계의 ${Math.round(S.rushRate*100)}%가 더해지며, 안감 바꾸기가 있으면 고를 수 없습니다.`;

const weave=(c,tex)=>`<rect width="400" height="300" fill="${c}"/><rect width="400" height="300" fill="url(#${tex})"/><rect width="400" height="300" fill="url(#light)"/>`;
const hole='M112 150L134 128 160 136 184 112 214 128 248 118 262 140 296 150 268 164 276 186 240 178 214 196 190 180 160 192 148 172 122 170Z';
let weft='';
for(let y=130;y<=180;y+=8)weft+=`M${120+(y%3)*8} ${y}q40 ${y%16?7:-5} 80 0t${70+(y%5)*6} ${y%16?-3:4}`;
let fray='';
for(let i=0;i<26;i++){const x=122+i*6.6;fray+=`M${x} ${134+(i*7)%17-14}l${(i%5)*2-4} ${13+i%4*3}M${x+3} ${176+(i*11)%13}l${(i%3)*3-3} ${12+i%5*2}`}
let darn='';
for(let y=124;y<=188;y+=7)darn+=`M104 ${y}l12 ${y%14?3:-3} 12 ${y%14?-3:3} ${Array.from({length:14},(_,i)=>`12 ${(i+y)%2?3:-3}`).join(' ')}`;
const seamDown=x=>`<path d="M${x} -5Q${x+12} 150 ${x-4} 305" fill="none" stroke="#1c3355" stroke-width="20"/>${stitch(`M${x-6} -5Q${x+6} 150 ${x-10} 305`,'#e8a945',2.4)}${stitch(`M${x+6} -5Q${x+18} 150 ${x+2} 305`,'#e8a945',2.4)}`;
const knee=weave('#3a5f93','denim')+seamDown(44)+fold('M60 70Q190 100 390 60',18,.3)+fold('M62 236Q200 210 390 250',20,.3);
const lining=(fill,extra)=>`${weave('#a9723b','wool')}<path d="M74 0Q132 120 92 300H308Q268 120 326 0Z" style="fill:${fill}"/>${extra}<path d="M74 0Q132 120 92 300L60 300Q104 130 38 0Z M326 0Q268 120 308 300L340 300Q296 130 362 0Z" fill="#c59054" stroke="#5a3617" stroke-width="2"/>${stitch('M60 0Q120 124 76 300','#f3d8ae',2)}${stitch('M340 0Q280 124 324 300','#f3d8ae',2)}<rect x="174" y="22" width="52" height="30" fill="#f4eee0" stroke="#8a7c65"/><path d="M182 33h36M188 42h24" stroke="#6d6152" stroke-width="2"/>`;
const leg=(end,bunch)=>`<rect width="400" height="232" fill="#d9cdb4"/><rect y="232" width="400" height="68" fill="#9a6f46"/><path d="M0 250H400M0 276H400M90 232l-20 18M260 250l-24 26M180 276l-28 24" stroke="#6f4c2d" stroke-width="2"/><ellipse cx="236" cy="262" rx="120" ry="14" fill="#000" fill-opacity=".28" filter="url(#soft)"/><path d="M170 190h50v44h-50z" fill="#d9d3c6"/><path d="M164 216Q176 204 214 214Q238 236 296 238Q326 244 324 260H166Q156 240 164 216Z" fill="#7a4326" stroke="#3b1d0d" stroke-width="2"/><path d="M166 260H324V266H168Z" fill="#2c180d"/><path d="M216 222l20 4M224 230l20 2" stroke="#f3d8ae" stroke-width="2"/><g filter="url(#near)"><path d="M140 -10H248L${bunch?`240 130Q262 166 236 184Q266 204 246 226Q262 248 232 252Q196 262 160 246Q136 232 158 214Q134 196 160 176Q142 152 156 126`:`232 ${end}Q196 ${end+12} 156 ${end}`}Z" fill="#35588a" stroke="#12203a" stroke-width="2"/></g><path d="M140 -10H248L${bunch?'240 130Q262 166 236 184Q266 204 246 226Q262 248 232 252Q196 262 160 246Q136 232 158 214Q134 196 160 176Q142 152 156 126':`232 ${end}Q196 ${end+12} 156 ${end}`}Z" fill="url(#denim)"/>${stitch(bunch?'M228 -10L222 130':`M228 -10L219 ${end-4}`,'#e8a945',2.2)}${bunch?fold('M160 172Q196 196 240 180',11,.45)+fold('M158 214Q204 232 244 222',11,.45)+fold('M164 140Q190 150 232 134',8,.35):stitch(`M158 ${end-12}Q196 ${end} 231 ${end-12}`,'#e8a945',2.2)+fold('M166 90Q190 108 228 96',8,.25)}`;
const scenes={
  knee:[knee+`<path d="${hole}" fill="#141b29"/><path d="${weft}" fill="none" stroke="#dfe6ef" stroke-width="1.8"/><path d="${fray}" stroke="#cbd8ea" stroke-width="1.6"/>`,knee+`<g filter="url(#near)"><path d="M98 112L300 104 310 196 104 204Z" fill="#2e4d7c"/></g><path d="M98 112L300 104 310 196 104 204Z" fill="url(#denim)"/>${stitch('M106 120L292 112 300 188 112 196Z','#e8a945',2.4)}<path d="${darn}" fill="none" stroke="#f0b552" stroke-width="2" stroke-linejoin="round"/>`],
  lining:[lining('#8b8074',`<path d="M140 84l34 18-14 10 26 30-36-12-18 12Z M214 170q30 14 26 52l-20-12-22 10q-6-30 16-50Z" fill="#3a2b20"/><path d="M160 112l-6 40M172 130l12 30M222 210l-4 34M236 216l10 24M130 240q40 10 60 34" stroke="#d8cdbd" stroke-width="1.6" fill="none"/><ellipse cx="180" cy="244" rx="40" ry="22" fill="#574738" fill-opacity=".55" filter="url(#soft)"/>`+fold('M130 90Q190 160 150 270',9,.3)+fold('M270 70Q230 170 262 280',9,.3)),lining('var(--satin)',`<path d="M74 0Q132 120 92 300H308Q268 120 326 0Z" fill="url(#satin)"/><path d="M200 60V300" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`+stitch('M88 0Q144 122 106 300','#fff3d6',2)+stitch('M312 0Q256 122 294 300','#fff3d6',2))],
  hem:[leg(0,true),leg(206,false)]
};

const tapeLine=d=>`<path d="${d}" fill="none" stroke="#f0c63c" stroke-width="13"/><path d="${d}" fill="none" stroke="#3b2f0a" stroke-width="7" stroke-dasharray="1.4 6"/>`;
const span=(x,y1,y2)=>`<path d="M${x} ${y1}V${y2}M${x-12} ${y1}H${x+12}M${x-12} ${y2}H${x+12}" stroke="#8f2416" stroke-width="3.5" fill="none"/><text x="${x+14}" y="${(y1+y2)/2+6}" font-size="19" font-weight="600" fill="#8f2416" font-family="'IBM Plex Sans KR','Malgun Gothic',sans-serif">cm</text>`;
const fig=(label,body)=>`<svg viewBox="0 0 240 240" role="img" aria-label="${label}">${body}</svg>`;
const figures={
  leg:fig('접어 올린 바지 밑단 길이를 재는 그림','<path d="M0 196H240" stroke="#8a6a48" stroke-width="4"/><path d="M76 176Q92 166 114 176Q134 190 168 190Q182 196 180 196H74Z" fill="#7a4326"/><g filter="url(#near)"><path d="M70 14H140L128 152Q100 160 76 152Z" fill="#35588a"/></g><path d="M70 14H140L128 152Q100 160 76 152Z" fill="url(#denim)"/><path d="M75 152Q102 162 129 152L127 180Q100 190 77 180Z" fill="#6f8db8" stroke="#1c3355" stroke-dasharray="5 4"/>'+stitch('M78 144Q102 153 126 144','#e8a945')+span(156,154,188)),
  arm:fig('손목뼈를 지난 소매 길이를 재는 그림','<path d="M108 122Q96 160 106 192Q110 222 124 218L128 198Q134 224 146 214L146 120Z" fill="#e3b394" stroke="#9c6b4c" stroke-width="2"/><circle cx="141" cy="138" r="7" fill="#d79f7f"/><g filter="url(#near)"><path d="M76 8H150L160 170Q128 180 98 170Z" fill="#e7ebee"/></g><path d="M76 8H150L160 170Q128 180 98 170Z" fill="url(#stripe)"/><path d="M97 148Q128 158 159 148L160 170Q128 180 98 170Z" fill="#fbfcfd" stroke="#7d8794"/><circle cx="148" cy="164" r="4" fill="#e9ddc4" stroke="#3b2a1c"/>'+tapeLine('M56 60Q74 130 96 200')+'<path d="M141 138H196M160 174H196" stroke="#8f2416" stroke-dasharray="4 4" stroke-width="2"/>'+span(184,138,174)),
  belly:fig('허리 뒤의 남는 천을 잡아 재는 그림','<path d="M66 6H174L164 70H76Z" fill="#e7e2d6"/><g filter="url(#near)"><path d="M62 66H178L196 232H132L120 140 108 232H44Z" fill="#35588a"/></g><path d="M62 66H178L196 232H132L120 140 108 232H44Z" fill="url(#denim)"/><path d="M62 66H178L180 86H60Z" fill="#46699d" stroke="#152540"/><path d="M106 66Q120 34 134 66L128 90H112Z" fill="#6f8db8" stroke="#152540" stroke-width="1.5"/>'+stitch('M113 82L119 52M127 82L121 52','#e8a945')+'<path d="M178 40Q146 30 128 52Q122 66 136 66Q146 56 156 58Q170 70 190 62Z" fill="#e3b394" stroke="#9c6b4c" stroke-width="2"/><path d="M106 24H134M106 16V32M134 16V32" stroke="#8f2416" stroke-width="3.5" fill="none"/><text x="66" y="30" font-size="19" font-weight="600" fill="#8f2416" font-family="sans-serif">cm</text>'+stitch('M76 110Q96 106 104 86M164 110Q144 106 136 86','#e8a945'))
};

const zig=(w,h)=>{let d='M6 8';for(let x=6;x<w-6;x+=10)d+=`l5 -6 5 6`;for(let y=8;y<h-8;y+=10)d+=`l6 5 -6 5`;for(let x=w-6;x>6;x-=10)d+=`l-5 6 -5 -6`;for(let y=h-8;y>8;y-=10)d+=`l-6 -5 6 -5`;return d+'Z'};
const skins={
  denim:['#35588a','<rect width="150" height="92" fill="url(#denim)"/>'+stitch('M14 70H136M14 76H136','#e8a945',2)],
  wool:['#a9723b','<rect width="150" height="92" fill="url(#wool)"/>'],
  knit:['#b9b0a0',Array.from({length:14},(_,c)=>Array.from({length:12},(_,r)=>`<path d="M${c*12+1} ${r*9-2}q1 7 5 9q4 -2 5 -9" fill="none" stroke="#5f574a" stroke-width="2.6" stroke-linecap="round"/>`).join('')).join('')],
  leather:['#6b3a22',Array.from({length:120},(_,i)=>`<path d="M${(i*37)%146} ${(i*53)%88}q4 -3 7 1t-2 6" fill="none" stroke="#2a1208" stroke-opacity=".4"/>`).join('')+stitch('M14 18H136','#e7c79a',2.4)],
  thin:['#cfa9a6','<path d="M-10 70Q40 10 80 46T170 20V92H-10Z" fill="#fff" fill-opacity=".28"/><path d="M20 -5Q50 50 30 100M76 -5Q112 40 96 100M122 -5Q150 40 138 100" stroke="#8d5d5c" stroke-opacity=".35" stroke-width="7" fill="none" filter="url(#soft)"/>']
};
const swatch=id=>{
  const [c,t]=skins[id]||skins.wool,d=zig(150,92);
  return `<svg viewBox="0 0 150 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="cut-${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#000" fill-opacity=".3" transform="translate(3 4)"/><g clip-path="url(#cut-${id})"><rect width="150" height="92" fill="${c}"/>${t}<rect width="150" height="92" fill="url(#light)"/></g></svg>`;
};

const icon=b=>`<svg viewBox="0 0 90 90" aria-hidden="true">${b}</svg>`;
const stepIcons={
  check:icon('<path d="M26 26l12-6q7 8 14 0l12 6 8 18-11 4-4-8v32H33V40l-4 8-11-4z" fill="#8a2f3d"/><circle cx="55" cy="53" r="13" fill="#dcebf3" fill-opacity=".85" stroke="#2b2119" stroke-width="4"/><path d="M64 63l11 11" stroke="#2b2119" stroke-width="6" stroke-linecap="round"/>'),
  baste:icon('<path d="M14 30H76V68H14Z" fill="#35588a"/><path d="M18 54Q45 44 72 52" stroke="#fffdf2" stroke-width="3.5" stroke-dasharray="7 4" fill="none"/><path d="M26 66L36 34M52 66L60 34" stroke="#cfd6db" stroke-width="3"/><circle cx="37" cy="31" r="6" fill="#e5483b"/><circle cx="61" cy="31" r="6" fill="#f4d03f"/>'),
  sew:icon('<path d="M16 66H74V74H16Z" fill="#8a6440"/><path d="M22 66V36Q22 24 36 24H66Q72 24 72 32V50H62V40H36V66Z" fill="#2b2119"/><path d="M67 50V64" stroke="#8b9298" stroke-width="2.5"/><circle cx="29" cy="34" r="6" fill="#d9a441"/><rect x="44" y="13" width="10" height="11" fill="#c2453a"/><path d="M49 13Q70 8 67 30" stroke="#c2453a" fill="none" stroke-width="1.6"/>'),
  iron:icon('<path d="M14 60Q28 32 58 34H70L76 60Z" fill="#6f8a9a"/><path d="M34 34Q38 18 58 20L66 34" fill="none" stroke="#2b2119" stroke-width="6"/><path d="M14 60H76V66H14Z" fill="#c7ced3"/><path d="M26 76q5 -6 10 0t10 0 10 0 10 0" fill="none" stroke="#8a6a48" stroke-width="2.5"/>'),
  return:icon('<path d="M45 28q0-10 8-10 7 1 5 8" fill="none" stroke="#8b9298" stroke-width="3"/><path d="M45 28L18 46H72Z" fill="none" stroke="#8a6440" stroke-width="5" stroke-linejoin="round"/><path d="M24 46H66L70 76H20Z" fill="#b98247"/><path d="M24 46H66L70 76H20Z" fill="url(#wool)"/><path d="M45 46V76" stroke="#4d2d12" stroke-width="2"/>')
};

const personSvg=`<svg viewBox="0 0 260 325" role="img" aria-label="작업대에서 바느질하는 수선사 그림"><rect width="260" height="325" style="fill:var(--mat)"/><rect x="16" y="56" width="228" height="8" fill="#8a6440"/>${[[30,'#c2453a'],[62,'#2f6f8f'],[94,'#d9a441'],[196,'#4a7c59'],[222,'#8a2f3d']].map(([x,c])=>`<rect x="${x}" y="30" width="20" height="26" fill="${c}"/><path d="M${x-3} 28h26v5h-26zM${x-3} 52h26v5h-26z" fill="#c99a62"/>`).join('')}<path d="M40 325Q46 200 100 186H164Q218 200 226 325Z" fill="#5d7a70"/><path d="M92 214H172L182 325H82Z" fill="#c9a574"/><path d="M92 214L108 184M172 214L156 184" stroke="#c9a574" stroke-width="9"/><rect x="116" y="162" width="32" height="30" fill="#dca487"/><ellipse cx="132" cy="134" rx="42" ry="46" fill="#eec1a3"/><path d="M86 138Q78 78 132 78Q188 78 178 142Q170 112 152 102Q126 122 94 116Q88 126 86 138Z" fill="#33251e"/><circle cx="168" cy="90" r="17" fill="#33251e"/><path d="M106 136h20M140 136h20" stroke="none"/><g fill="none" stroke="#2b2119" stroke-width="2.4"><circle cx="115" cy="138" r="11"/><circle cx="151" cy="138" r="11"/><path d="M126 136q7-4 14 0"/></g><path d="M110 139q5 3 10 0M146 139q5 3 10 0M122 160q11 8 22 0" fill="none" stroke="#2b2119" stroke-width="2.4" stroke-linecap="round"/><path d="M112 188Q92 250 104 302M154 188Q176 240 166 290" fill="none" stroke="#f0c63c" stroke-width="9"/><path d="M112 188Q92 250 104 302M154 188Q176 240 166 290" fill="none" stroke="#3b2f0a" stroke-width="4" stroke-dasharray="1.4 6"/><path d="M20 278Q100 252 250 274V325H20Z" fill="#8a2f3d"/><path d="M20 278Q100 252 250 274V325H20Z" fill="url(#check)"/><ellipse cx="94" cy="272" rx="24" ry="14" fill="#eec1a3"/><ellipse cx="172" cy="270" rx="24" ry="14" fill="#eec1a3"/><path d="M108 268L154 248" stroke="#e8edf1" stroke-width="2.6"/><path d="M154 248Q196 232 176 270Q150 296 120 282" fill="none" stroke="#f6e3bd" stroke-width="1.8"/></svg>`;

const frontSvg=()=>`<svg viewBox="0 0 620 440" role="img" aria-label="수선집 앞모습 그림"><ellipse cx="310" cy="426" rx="300" ry="9" fill="#000" fill-opacity=".25"/><rect x="40" y="50" width="540" height="372" fill="#d8c6a4"/><path d="M40 90h540M40 130h540M40 390h540" stroke="#b7a07a"/><rect x="120" y="62" width="380" height="62" fill="#2b2119"/><text x="310" y="105" text-anchor="middle" fill="#f6ecd8" font-size="${Math.min(36,330/Math.max(1,S.name.length))}" font-family="'Gowun Batang','Malgun Gothic',serif" font-weight="700">${esc(S.name)}</text><path d="M62 140H558L582 190H38Z" style="fill:var(--accent)"/>${Array.from({length:11},(_,i)=>`<path d="M${38+i*49.45} 190a24.7 20 0 0 0 49.45 0Z" style="fill:var(--accent)"/>`).join('')}${stitch('M58 176H562','#fff8ec',3)}<rect x="68" y="222" width="300" height="170" fill="#4b6173" stroke="#5a4128" stroke-width="10"/><path d="M90 392L170 222h40L130 392Z" fill="#fff" fill-opacity=".14"/><path d="M138 262q24-14 48 0l10 40-14 26h-40l-14-26Z" fill="#b98247"/><path d="M138 262q24-14 48 0l10 40-14 26h-40l-14-26Z" fill="url(#wool)"/><path d="M162 328v50M140 388l22-12 22 12" stroke="#2b2119" stroke-width="5" fill="none"/><circle cx="162" cy="250" r="7" fill="#5a4128"/><rect x="232" y="346" width="120" height="10" fill="#8a6440"/><path d="M244 356v32M340 356v32" stroke="#8a6440" stroke-width="7"/><path d="M262 346v-28q0-10 12-10h50q8 0 8 8v18h-12v-10h-36v22Z" fill="#161110"/>${[[246,'#c2453a'],[272,'#2f6f8f'],[298,'#d9a441']].map(([x,c])=>`<rect x="${x}" y="252" width="16" height="22" fill="${c}"/>`).join('')}<path d="M238 276h90" stroke="#8a6440" stroke-width="6"/><rect x="420" y="222" width="120" height="200" fill="#6b4a2c"/><rect x="434" y="238" width="92" height="96" fill="#4b6173"/><path d="M444 334l36-96h18l-36 96Z" fill="#fff" fill-opacity=".14"/><circle cx="434" cy="356" r="6" fill="url(#brass)"/><path d="M26 422H594" style="stroke:var(--line)" stroke-width="4"/></svg>`;

$('measures').innerHTML=S.measures.map(m=>`<div class="measure">${figures[m.id]||figures.leg}<h3>${esc(m.name)}</h3><p>${esc(m.text)}</p><label>줄일 길이<input type="number" min="0" max="40" step="0.5" inputmode="decimal" data-len="${m.id}" value="${esc(lengths[m.id]||'')}" aria-label="${esc(m.name)} 줄일 길이 센티미터">cm</label></div>`).join('');
$('measures').addEventListener('input',e=>{const i=e.target.closest('[data-len]');if(!i)return;const v=Math.min(40,Math.max(0,parseFloat(i.value)||0));lengths[i.dataset.len]=v||'';change()});
$('measures').addEventListener('change',e=>{const i=e.target.closest('[data-len]');if(i)i.value=lengths[i.dataset.len]||''});

const drawing=(c,cls,i)=>`<svg class="${cls}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(c.title)} ${i?'고친 뒤':'고치기 전'} 그림">${(scenes[c.id]||scenes.knee)[i]}</svg>`;
const drawn=c=>drawing(c,'before',0)+drawing(c,'after',1);
$('pairs').innerHTML=S.compare.map(c=>`<article class="pair"><div class="view" style="--cut:50%">${c.image&&c.before?`<img src="${esc(c.before)}" alt="${esc(c.title)} 고치기 전"><img class="after" src="${esc(c.image)}" alt="${esc(c.title)} 고친 뒤">`:drawn(c)}<i class="seam"></i><span class="l">고친 뒤</span><span class="r">고치기 전</span></div><input type="range" min="0" max="100" value="50" aria-label="${esc(c.title)}: 오른쪽으로 밀면 고친 뒤 모습"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></article>`).join('');
$('pairs').addEventListener('input',e=>{if(e.target.type==='range')e.target.previousElementSibling.style.setProperty('--cut',e.target.value+'%')});
[...$('pairs').querySelectorAll('.view')].forEach((box,i)=>box.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{
if(!img.isConnected)return;
box.querySelectorAll('img').forEach(x=>x.remove());
box.insertAdjacentHTML('afterbegin',drawn(S.compare[i]));
},{once:true})));

const picture=(box,item,art,alt)=>{
if(!item.image){box.insertAdjacentHTML('afterbegin',art);return}
const img=new Image();
img.alt=alt;
img.onerror=()=>{img.remove();box.insertAdjacentHTML('afterbegin',art)};
img.src=item.image;
box.prepend(img);
};
$('swatches').innerHTML=S.fabrics.map(f=>`<li><h3>${esc(f.name)}</h3><p><b>고칠 수 있는 것</b>${esc(f.can)}</p><p><b>먼저 보는 것</b>${esc(f.look)}</p></li>`).join('');
[...$('swatches').children].forEach((li,i)=>picture(li,S.fabrics[i],swatch(S.fabrics[i].id),S.fabrics[i].name+' 옷감'));
$('steps').innerHTML=S.steps.map(s=>`<li>${stepIcons[s.id]||stepIcons.check}<h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('');
$('person').innerHTML=`<div><small>${esc(S.person.role)}</small><h3>${esc(S.person.name)}</h3><p>${esc(S.person.bio)}</p></div>`;
picture($('person'),S.person,personSvg,S.person.role+' '+S.person.name);
$('front').innerHTML=frontSvg();

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const paint=id=>{
const t=S.themes.find(x=>x.id===id)||S.themes[0];
themeId=t.id;
document.body.dataset.d=t.id;
document.querySelectorAll('#colors button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===themeId));
savePlan();
};
window.paintShop=paint;
$('colors').innerHTML=S.themes.map(t=>`<button type="button" data-id="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i style="--a:${t.a};--b:${t.b}"></i></button>`).join('');
$('colors').addEventListener('click',e=>{const b=e.target.closest('button');if(b)paint(b.dataset.id)});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

build();
paint(themeId);
render();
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
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
