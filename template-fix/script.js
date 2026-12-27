{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
S.faults=S.faults.filter(f=>!f.off);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};
const man=n=>n>=10000?(n/10000).toLocaleString('ko-KR')+'만':n.toLocaleString('ko-KR');

const R=(x,y,w,h,fill,rx=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const P=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const L=(d,stroke,w,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const E=(cx,cy,rx,ry,fill,extra='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const shadow=(cx,cy,rx)=>E(cx,cy,rx,6,'#000','opacity=".26"');
const pipe=(d,color,w=9)=>L(d,'#1D222C',w+4)+L(d,color,w)+L(d,'#fff',w/4,'opacity=".45"');
const drip=(x,y,fall,delay)=>`<path class="drip" style="--fall:${fall}px;animation-delay:${delay}s" d="M${x} ${y}q-6 9 0 13q6-4 0-13z" fill="#8FDBFF" stroke="#2479AE" stroke-width="1.2"/>`;
const sky=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,'#F4EBDD',3)+R(x,y,w,h,'url(#dusk)')+P(`M${x} ${y+h-16}l${w*.2}-12l${w*.18} 8l${w*.22}-16l${w*.2} 14l${w*.2}-8v${30}h-${w}z`,'#3C3F66')+[[.18,.22],[.7,.16],[.44,.4],[.86,.36]].map(([a,b])=>`<circle cx="${x+w*a}" cy="${y+h*b}" r="1.6" fill="#fff"/>`).join('')+L(`M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}`,'#F4EBDD',4)+R(x-10,y+h+4,w+20,7,'#D9CCB6',2);
const shell=(w,wall,floor,lines)=>R(0,0,w,300,wall)+`<g>${lines}</g>`+P(`M0 300H${w}V340H0z`,floor)+L(`M0 313H${w}M0 328H${w}`,'#000',1,'opacity=".18"')+Array.from({length:Math.ceil(w/70)},(_,i)=>L(`M${i*70+35} 300l${(i*70+35-w/2)*.12} 40`,'#000',1,'opacity=".18"')).join('')+R(0,292,w,8,'#000',0,'opacity=".14"')+R(0,0,w,26,'url(#under)')+R(0,0,16,340,'url(#sideL)')+R(w-16,0,16,340,'url(#sideR)');

const bath=()=>{
let tiles='';
for(let x=0;x<=300;x+=38)tiles+=L(`M${x} 130V300`,'#fff',2,'opacity=".55"');
for(let y=130;y<=300;y+=34)tiles+=L(`M0 ${y}H300`,'#fff',2,'opacity=".55"');
return shell(300,'#BFE0DA','#7E9AA0',R(0,130,300,170,'#83BDB7')+tiles+R(0,124,300,9,'#F1F7F4'))
+sky(196,42,70,62)
+R(36,56,78,92,'#E9F6F8',39,'stroke="#C9A45C" stroke-width="5"')+L('M54 124L96 76M70 132l26-30','#fff',5,'opacity=".8"')
+pipe('M58 340V232H75V212','#4C9BE0')+pipe('M90 212v30q0 14 14 14h8V340','#9AA6AE',11)
+shadow(78,314,48)+P('M66 246h24l6 66H60z','#E4ECEE')+P('M78 246h12l6 66H82z','#000','opacity=".08"')
+pipe('M58 340V268','#4C9BE0',7)
+P('M24 188h108q-4 46-54 46t-54-46z','#FFFFFF','stroke="#A9BCC2" stroke-width="2"')+P('M92 232q34-8 38-42h-14q-4 30-24 42z','#000','opacity=".07"')+R(18,180,120,12,'#FFFFFF',5,'stroke="#A9BCC2" stroke-width="2"')
+pipe('M50 180v-26q0-12 14-12h20q10 0 10 12v5','#C9D3D9',9)+R(38,151,24,7,'#8B99A2',3)
+`<g data-f="faucet"><g class="b">${drip(94,163,14,0)}${drip(94,163,14,.55)}${E(94,184,15,4,'#8FDBFF')}${E(104,313,30,7,'#8FDBFF','opacity=".85"')}${drip(130,190,108,.3)}</g><g class="g">${L('M112 150l5 -10M118 158l11 -3M110 164l8 6','#FFF6B8',4)}</g></g>`
+R(228,142,58,82,'#F6F9FA',8,'stroke="#A9BCC2" stroke-width="2"')+R(222,136,70,12,'#FFFFFF',4,'stroke="#A9BCC2" stroke-width="2"')+R(266,148,18,72,'#000',4,'opacity=".07"')+R(236,158,18,6,'#8B99A2',3)
+shadow(228,314,54)+P('M204 270h50l6 42h-64z','#E8EFF1','stroke="#A9BCC2" stroke-width="2"')
+P('M164 216H264V240Q262 280 222 282Q170 280 164 216z','#FFFFFF','stroke="#A9BCC2" stroke-width="2"')
+`<clipPath id="bowl"><path d="M174 220H244Q240 268 214 270Q180 266 174 220z"/></clipPath>`
+P('M174 220H244Q240 268 214 270Q180 266 174 220z','#CBDADF')
+`<g data-f="toilet"><g clip-path="url(#bowl)"><g class="water" style="--drop:30px">${R(166,221,90,60,'#B9D3DF')}${L('M170 222q10-5 20 0t20 0t20 0t20 0','#F2FBFF',3)}</g></g></g>`
+R(160,210,108,11,'#FFFFFF',5,'stroke="#A9BCC2" stroke-width="2"')
+`<g data-f="toilet"><g class="b">${P('M168 211Q214 196 260 211Z','#B9D3DF','stroke="#5F8CA3" stroke-width="2"')}${P('M170 209q-16 1-15 34q4 10 10 1q-2-18 10-24z','#B9D3DF','stroke="#5F8CA3" stroke-width="2"')}${P('M254 209q17 2 15 28q-4 9-9 0q1-13-11-18z','#B9D3DF','stroke="#5F8CA3" stroke-width="2"')}${E(196,316,54,9,'#B9D3DF','stroke="#4F7F99" stroke-width="2"')}${L('M168 314q16-4 32-1','#fff',2.5)}${drip(159,244,58,.2)}${drip(265,240,62,.7)}</g><g class="g">${L('M160 196l-9-9M178 192l-2-13M145 210l-12-2','#FFF6B8',4)}</g></g>`
+R(144,70,30,42,'#FFF8EC',3)+R(140,66,38,7,'#C9A45C',2)+L('M150 82h18M150 92h18M150 102h12','#7A9A96',3);
};

const kitchen=()=>{
let st='';
for(let x=14;x<340;x+=28)st+=R(x,0,10,300,'#fff',0,'opacity=".22"');
const cab=(x,w)=>R(x,28,w,82,'#3F7A5B',3)+R(x+5,33,w-10,72,'none',2,'stroke="#2C5B43" stroke-width="2"')+R(x+w/2-10,96,20,5,'#E8C766',2)+R(x,110,w,7,'#000',0,'opacity=".16"');
let tile='';
for(let x=0;x<250;x+=32)tile+=L(`M${x} 148v62`,'#C9B68F',1.5);
return shell(340,'#F2D493','#A8713F',st+R(0,148,250,62,'#F7EEDC')+tile+L('M0 179h250','#C9B68F',1.5))
+cab(8,76)+sky(108,46,104,70)+cab(252,80)
+R(0,218,250,82,'#3F7A5B')+L('M80 222v76M206 222v76','#2C5B43',2.5)+R(28,250,22,5,'#E8C766',2)+R(218,250,22,5,'#E8C766',2)
+R(88,224,112,76,'#24352E',2)
+pipe('M143 262v12q0 16 16 16t16-14v-6h24','#C9D3D9',11)+pipe('M104 340V224','#4C9BE0',6)+pipe('M118 340V224','#E2624B',6)
+R(0,208,254,14,'#8C5A36',3)+R(0,208,254,4,'#C08A5C',2)
+`<clipPath id="basin"><path d="M94 194H198L188 262Q186 266 180 266H112Q106 266 104 262z"/></clipPath>`
+P('M90 196H202L191 263Q188 270 180 270H112Q104 270 101 263z','#E7EEF1','stroke="#7F919B" stroke-width="3"')
+P('M96 200H196L186 262H106z','#B9C8CF')
+`<g data-f="sink"><g clip-path="url(#basin)"><g class="water" style="--drop:64px">${R(90,200,116,90,'#93B6BC')}${L('M94 201q11-6 22 0t22 0t22 0t22 0t22 0','#E4F4F5',3)}${E(124,214,9,4,'#E9A15C')}${E(168,224,7,4,'#C5DBA0')}${R(140,206,14,6,'#8A7560',2)}</g></g></g>`
+R(84,192,124,9,'#F4F8FA',4,'stroke="#7F919B" stroke-width="2"')
+pipe('M184 190v-30q0-20-22-20q-20 0-20 18','#C9D3D9',9)+R(173,184,22,8,'#8B99A2',3)
+`<g data-f="sink"><g class="g">${L('M92 180l-10-10M112 176l-2-14M76 192l-13-1','#FFF6B8',4)}</g></g>`
+R(18,184,44,24,'#C8503E',5)+E(40,184,22,5,'#E57B66')+L('M62 190q14 0 12 9','#C8503E',6)+E(40,177,6,4,'#3A2C24')
+shadow(292,316,48)+R(254,96,76,218,'#F5F7F8',9,'stroke="#A9B7BF" stroke-width="2"')+L('M254 180h76','#A9B7BF',2.5)+R(262,126,6,40,'#8B99A2',3)+R(262,194,6,54,'#8B99A2',3)+R(310,100,16,208,'#000',6,'opacity=".06"')+R(286,116,26,30,'#FFD23F',2)+L('M291 126h16M291 135h12','#8A6A10',2.5)
+R(262,72,30,24,'#D9704F',4)+P('M277 72q-22-10-14-30q14 6 14 30q2-30 18-36q6 22-18 36','#4E8A5A');
};

const living=()=>{
let dots='';
for(let y=44;y<236;y+=34)for(let x=20+(y/34%2)*18;x<420;x+=36)dots+=P(`M${x} ${y}q5 6 0 12q-5-6 0-12z`,'#FFF0E0','opacity=".35"');
return shell(420,'#D9906F','#9C6A41',dots+R(0,238,420,62,'#8E4F3E')+R(0,232,420,8,'#F3DFC6'))
+P('M0 0H420L406 28H14z','#F1E6D2')+L('M14 28H406','#B7A88E',2)
+`<g data-f="leak"><g class="b">${P('M40 2q30-6 62 4q34 0 38 12q-12 14-34 10q-8 16-28 8q-30 6-40-10q-14-14 2-24z','#A8763C','opacity=".85"')}${P('M56 8q22-4 38 3q22 1 20 9q-16 8-28 4q-18 7-32-3q-10-7 2-13z','#7A4F22')}${L('M84 26l-4 22l6 16l-3 18','#7A4F22',2.5)}${drip(80,30,236,0)}${drip(96,26,240,.6)}</g></g>`
+sky(128,66,92,82)+P('M120 58q16 46-4 100h-14V58z','#F6E3C4')+P('M228 58q-16 46 4 100h14V58z','#F6E3C4')+R(98,52,152,8,'#6E4630',3)
+`<g data-f="leak"><g class="b">${shadow(78,320,36)}${P('M52 272h56l-8 46H60z','#7E93A8','stroke="#4E6377" stroke-width="2"')}${E(80,272,28,7,'#8FDBFF','stroke="#4E6377" stroke-width="3"')}${L('M54 272q26-36 52 0','#4E6377',3)}${P('M88 280l18-6l-8 42h-10z','#000','opacity=".14"')}</g><g class="g">${L('M70 46l-8-10M90 42v-13M110 46l9-10','#FFF6B8',4)}</g></g>`
+shadow(200,318,100)+R(120,214,160,62,'#2F6F73',18)+R(108,246,184,48,'#3B8388',12)+R(102,234,26,66,'#2F6F73',11)+R(272,234,26,66,'#2F6F73',11)+R(128,252,70,24,'#4E979B',8)+R(202,252,70,24,'#4E979B',8)+R(140,226,38,32,'#F0B84C',9,'transform="rotate(-8 159 242)"')+L('M122 300v12M278 300v12','#3A261A',7)
+R(322,86,84,216,'#2A1D19',2)
+`<g data-f="door"><g class="door">${R(326,92,76,208,'#B9824F',2,'stroke="#6E4426" stroke-width="3"')}${R(336,104,56,76,'none',2,'stroke="#8A5A33" stroke-width="3"')}${R(336,194,56,90,'none',2,'stroke="#8A5A33" stroke-width="3"')}<circle cx="388" cy="192" r="6" fill="#E8C766"/>${R(326,110,6,22,'#5A5F66')}${R(326,256,6,22,'#5A5F66')}</g></g>`
+L('M320 302V84H408V302','#F3DFC6',8)
+`<g data-f="door"><g class="b">${L('M398 314q8 4 14-2M392 324q12 6 24-3','#4A2C17',3)}</g></g>`
+L('M262 26V62','#2B2420',3)
+`<g data-f="light"><g class="dark">${R(0,0,420,340,'#0C1230',0,'opacity=".54"')}</g><g class="glow">${P('M240 88L130 320H392L286 88z','url(#beam)')}<circle cx="262" cy="92" r="90" fill="url(#halo)"/></g></g>`
+P('M232 88q4-30 30-30t30 30z','#E9B23C','stroke="#8A6420" stroke-width="2"')+P('M272 62q16 8 18 26h-14q0-18-4-26z','#000','opacity=".16"')
+`<g data-f="light"><g class="b">${E(262,90,15,9,'#6F737C')}${L('M256 88l5 6l3-7l5 5','#2B2420',2)}</g><g class="g">${E(262,90,18,11,'#FFF7C9')}${L('M222 100l-16 8M302 100l16 8M262 112v18','#FFF6B8',4)}</g></g>`
+`<g data-f="door"><g class="b">${P('M377 88H404V298L401 291z','#FFD36B')}${P('M328 300L401 291L404 300z','#FFD36B')}${L('M377 87L401 291L328 300','#FFF1C2',3)}${P('M330 301H406L392 338H262z','#FFD36B','opacity=".42"')}</g></g>`;
};

const veranda=()=>{
let br='';
for(let y=46;y<250;y+=34)br+=L(`M0 ${y}H220`,'#C3B9A4',1.5);
let tile='';
for(let x=20;x<220;x+=30)tile+=L(`M${x} 262V300`,'#8F846F',1.5);
const view=R(16,66,188,184,'url(#dusk)')
+[[84,92],[150,84],[176,112],[112,126],[70,142]].map(([x,y])=>E(x,y,1.8,1.8,'#fff')).join('')
+P('M16 222l26-14v-24h30v30l20 8l16-30h26v22l24 10v-38h28v30l18 10v34H16z','#3C3F66')
+[[50,192],[61,206],[122,200],[167,192],[178,206]].map(([x,y])=>R(x,y,6,8,'#FFD877')).join('')
+L('M16 218H204','#242842',6)+Array.from({length:11},(_,i)=>L(`M${24+i*17.5} 218V250`,'#242842',4)).join('');
const hole='M68 80L100 100L114 93L128 108L147 96L157 112L188 104L176 128L190 142L173 153L184 178L166 190L148 183L130 196L110 182L86 190L94 168L74 158L90 140L76 120L93 116Z';
const flap='M86 190L110 182L130 196L148 183L166 190Q176 214 158 236L150 224L143 248L132 236L120 242Q94 222 86 190Z',curl='M188 104L150 110Q150 138 172 156L173 138L184 140Z';
const moth=(x,y,r,k,delay)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><g class="moth" style="animation-delay:${delay}s">${P('M-2-4Q-24-24-25-6Q-24 4-3 3Q-19 7-14 17Q-6 20 0 6Q6 20 14 17Q19 7 3 3Q24 4 25-6Q24-24 2-4Z','#FFE7AE','stroke="#3A2A18" stroke-width="3" stroke-linejoin="round"')}${E(-13,-7,4,4,'#B9773A')}${E(13,-7,4,4,'#B9773A')}${E(0,2,4,11,'#4A3520')}${L('M-2-9L-9-20M2-9L9-20','#3A2A18',2.5)}</g></g>`;
return shell(220,'#DDD5C3','#8E949C',br+R(0,262,220,38,'#B5A993')+tile+R(0,258,220,6,'#F3EDE0'))
+R(10,58,200,200,'#000',4,'opacity=".14"')+R(10,56,200,200,'#F7F2E8',4,'stroke="#9C937F" stroke-width="2"')
+view
+R(16,66,34,184,'#BFE6F2',0,'fill-opacity=".34" stroke="#F7F2E8" stroke-width="5"')+L('M24 118l18-30M26 150l16-26','#fff',3.5,'opacity=".8"')
+R(56,66,148,184,'#151A2C',0,'opacity=".42"')+R(56,66,148,184,'url(#mesh)')
+R(56,66,148,184,'none',0,'stroke="#59627A" stroke-width="8"')+L('M53 66V250','#F7F2E8',3)+R(58,148,6,24,'#F7F2E8',2)
+R(6,252,208,10,'#D9CCB6',2)
+`<clipPath id="tear"><path d="${hole}"/></clipPath>`
+`<g data-f="screen"><g class="b"><g clip-path="url(#tear)">${view}</g>${L(hole,'#F4F7FC',3.5)}${L('M112 95q4 14-4 26M157 112q-12 10-10 26M74 158q14 2 18 16M188 104q4 16-2 30M173 153q-10 8-8 20','#F4F7FC',2.2)}<g class="flap">${P(flap,'#000','opacity=".3" transform="translate(5 6)"')}${P(flap,'#939CB3')}${P(flap,'url(#mesh)','stroke="#F4F7FC" stroke-width="3.5" stroke-linejoin="round"')}${L('M98 192Q126 208 160 196','#E3E8F3',3)}</g><g class="flap">${P(curl,'#B4BCD0')}${P(curl,'url(#mesh)','stroke="#F4F7FC" stroke-width="3.5" stroke-linejoin="round"')}</g>${moth(130,142,-14,1.15,0)}${moth(34,36,18,1,.7)}</g><g class="g">${L('M72 96l20-20M72 118l40-40M178 236l18-18','#fff',5,'opacity=".6"')}${L('M198 56l8-12M208 68l12-5M46 56l-9-11','#FFF6B8',4)}</g></g>`
+L('M70 316L128 264M128 316L70 264','#5F6A75',4)+L('M58 266H142','#E9EEF2',5)+P('M66 266h30v34q-15 6-30 0z','#E2624B')+P('M104 266h28v24h-28z','#4C9BE0')+L('M110 266v24','#fff',2,'opacity=".5"')
+shadow(30,318,24)+P('M16 286h30l-5 30H21z','#C8704A')+R(13,280,36,9,'#D9855C',2)+P('M30 282q-26-6-22-34q20 6 22 34q0-36 16-46q12 24-16 46q10-22 26-20q-4 22-26 20z','#4E8A5A');
};

const rooms=[{id:'bath',w:300,name:'욕실',art:bath},{id:'kitchen',w:340,name:'주방',art:kitchen},{id:'living',w:420,name:'거실',art:living},{id:'veranda',w:220,name:'베란다',art:veranda}];
const spots={
faucet:{room:0,x:104,y:128,lx:100,ly:118,area:[20,132,122,104]},
toilet:{room:0,x:214,y:188,lx:222,ly:176,area:[156,136,136,160]},
sink:{room:1,x:140,y:246,lx:142,ly:284,area:[82,136,130,136]},
leak:{room:2,x:90,y:52,lx:90,ly:52,area:[30,2,120,92]},
light:{room:2,x:262,y:40,lx:262,ly:40,area:[212,28,100,96]},
door:{room:2,x:364,y:156,lx:364,ly:156,area:[320,84,90,218]},
screen:{room:3,x:130,y:150,lx:106,ly:30,area:[10,56,200,200]}
};

const house=$('house'),narrow=matchMedia('(max-width:899px)');
const cut=(x,y,w,h)=>R(x,y,w,h,'url(#cut)')+R(x,y,w,h,'none',0,'stroke="#232833" stroke-width="2"');
const roof=w=>{
let tile='';
for(let y=24;y<54;y+=10)tile+=L(`M${56-y*.8} ${y}H${w-56+y*.8}`,'#5E2A22',2);
for(let x=40;x<w-30;x+=28)tile+=L(`M${x} 16v38`,'#5E2A22',1.5,'opacity=".6"');
const cx=w-(w>900?190:110);
return R(cx,-2,44,30,'#8E5A48')+R(cx-5,-2,54,8,'#4A2F28',2)+P(`M48 14H${w-48}L${w-2} 54H2z`,'#9B4636')+P(`M48 14H${w-48}l8 7H40z`,'#fff','opacity=".18"')+tile+R(44,8,w-88,9,'#6E3128',4)+R(2,52,w-4,8,'#3B2A28',2);
};
const town=w=>{
const x=w-(w>900?390:250),c='var(--far)';
const tree=(tx,r)=>E(tx,8-r,r,r*1.25,c)+R(tx-2,6,4,10,c);
let lit='';
[[46,-8],[62,-8],[136,-24],[152,-24],[136,-6],[226,-4],[244,-4]].forEach(([a,b])=>lit+=R(x+a,b,7,9,'#FFD877'));
return P(`M${x+30} 16V-14l28-20l28 20V16z`,c)+P(`M${x+122} 16V-36h46V16z`,c)+P(`M${x+212} 16V-10l30-18l30 18V16z`,c)+tree(x+104,13)+tree(x+190,17)+tree(x+8,10)+lit;
};
const smoke=x=>`<g class="steam">${L(`M${x} -12q-12 -10 0 -20t0 -20`,'#fff',7,'opacity=".5"')}${L(`M${x+14} -8q-10 -10 0 -18`,'#fff',5,'opacity=".5"')}</g>`;
const slab=(y,w,h)=>cut(5,y,w-10,h)+R(5,y,w-10,5,'#E8DCC4')+pipe(`M14 ${y+h*.45}H${w-18}`,'#4C9BE0',6)+pipe(`M14 ${y+h*.78}H${w-18}`,'#E2624B',6);

const spotHtml=(f,i,pos,k,tag)=>{
const s=spots[f.id],[ax,ay,aw,ah]=s.area;
const label=tag?f.short:'',tw=tag?label.length*15+(label.includes(' ')?-6:0)+12:0,w=34+tw;
const x=pos.x+s.lx,y=pos.y+s.ly;
return `<g class="spot" data-f="${f.id}" data-id="${f.id}" role="button" tabindex="0" aria-pressed="false" aria-label="${i+1}번 ${esc(f.name)}"><rect class="area" x="${pos.x+ax}" y="${pos.y+ay}" width="${aw}" height="${ah}" rx="14"/><g transform="translate(${x} ${y}) scale(${k})"><circle class="ring" cx="${-w/2+17}" cy="0" r="17"/>${tag?'':'<circle r="30" fill="#fff" fill-opacity="0"/>'}<rect class="pill" x="${-w/2}" y="-17" width="${w}" height="34" rx="17"/><text class="num" x="${-w/2+17}" y="6">${i+1}</text><path class="tick" d="M${-w/2+10} 0l5 6l10-11"/>${tag?`<text x="${-w/2+32}" y="6">${esc(label)}</text>`:''}</g></g>`;
};

const draw=()=>{
const small=narrow.matches,W=small?692:1360;
const pos=small?[{x:19,y:58},{x:333,y:58},{x:19,y:428},{x:453,y:428}]:[{x:19,y:58},{x:333,y:58},{x:687,y:58},{x:1121,y:58}];
const H=small?808:446;
house.setAttribute('viewBox',`0 0 ${W} ${H}`);
let out=`<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4E8C"/><stop offset=".6" stop-color="#C9769A"/><stop offset="1" stop-color="#FFB877"/></linearGradient><linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-opacity=".3"/><stop offset="1" stop-opacity="0"/></linearGradient><linearGradient id="sideL"><stop offset="0" stop-opacity=".25"/><stop offset="1" stop-opacity="0"/></linearGradient><linearGradient id="sideR"><stop offset="0" stop-opacity="0"/><stop offset="1" stop-opacity=".2"/></linearGradient><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF2A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFF2A8" stop-opacity=".06"/></linearGradient><radialGradient id="halo"><stop offset="0" stop-color="#FFF4B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF4B0" stop-opacity="0"/></radialGradient><pattern id="mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 .6H7M.6 0V7" stroke="#0E1220" stroke-width="1.2" opacity=".85" fill="none"/></pattern><pattern id="cut" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#59606E"/><rect width="4" height="12" fill="#424958"/></pattern></defs>`;
out+=(innerWidth<1280?'':town(W))+smoke(W-(W>900?168:88))+roof(W);
rooms.forEach((r,i)=>{out+=`<svg x="${pos[i].x}" y="${pos[i].y}" width="${r.w}" height="340" viewBox="0 0 ${r.w} 340">${r.art()}</svg>`});
const floors=small?[398,768]:[398];
floors.forEach((y,i)=>out+=slab(y,W,small&&!i?30:(small?38:44)));
const walls=small?[[5,58],[319,58],[673,58],[5,428],[439,428],[673,428]]:[[5,58],[319,58],[673,58],[1107,58],[1341,58]];
walls.forEach(([x,y],i)=>{out+=cut(x,y,14,340);if(x>5&&x<W-30)out+=pipe(`M${x+7} ${y+(i%2?30:70)}V${y+340}`,i%2?'#E2624B':'#4C9BE0',4)});
rooms.forEach((r,i)=>{const w=r.name.length*(small?25:15)+(small?18:16),h=small?36:24;out+=R(pos[i].x+r.w-w-6,pos[i].y+340-h-4,w,h,'#161B26',6,'opacity=".82"')+`<text x="${pos[i].x+r.w-w/2-6}" y="${pos[i].y+340-(small?14:11)}" text-anchor="middle" font-size="${small?25:15}" font-weight="700" fill="#fff">${r.name}</text>`});
S.faults.forEach((f,i)=>{const s=spots[f.id];if(s)out+=spotHtml(f,i,pos[s.room],small?1.55:(innerWidth<1180?1.25:1),!small)});
house.innerHTML=out;
};

const KEY_C='fix-plan';
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let timeId=S.times.some(t=>t.id===S.initialTime)?S.initialTime:S.times[0].id;
let chosen=(S.initialFaults||[]).filter(id=>S.faults.some(f=>f.id===id));
let touched=false;
const swatch={denim:['#2F5D8C','#FFD23F'],brass:['#C9A227','#1F1808'],night:['#1A1C20','#FFD45A']};

document.title=S.name;
document.querySelector('.logo').classList.toggle('long',S.name.length>5);
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('themes').innerHTML=S.themes.map(t=>{const c=swatch[t.id]||['#888','#fff'];return `<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i style="background:linear-gradient(135deg,${c[0]} 55%,${c[1]} 55%)"></i></button>`}).join('');
$('faults').innerHTML=S.faults.map((f,i)=>`<button type="button" data-id="${f.id}" aria-label="${i+1}번 ${esc(f.name)}, ${won(f.min)}에서 ${won(f.max)}"><b>${i+1}</b><span class="f-name">${esc(f.name)}</span><small>${man(f.min)}~${man(f.max)}원</small></button>`).join('')+'<button type="button" class="reset" id="reset">모두 빼기</button>';
$('faults').classList.toggle('many',S.faults.length>7);
$('times').innerHTML=S.times.map(t=>`<button type="button" data-time="${t.id}">${esc(t.name)}</button>`).join('');
$('note').textContent=S.priceNote;

const names=()=>$('faults').querySelectorAll('[data-id]').forEach(b=>{const f=S.faults.find(x=>x.id===b.dataset.id);b.querySelector('.f-name').textContent=narrow.matches?f.short:f.name});

const calc=()=>{
const time=S.times.find(t=>t.id===timeId)||S.times[0];
const list=S.faults.filter(f=>chosen.includes(f.id));
return {time,list,min:time.fee+list.reduce((a,f)=>a+f.min,0),max:time.fee+list.reduce((a,f)=>a+f.max,0),mins:list.reduce((a,f)=>a+f.minutes,0)};
};

const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_C,JSON.stringify({timeId,chosen,themeId}))}catch{}};

const update=()=>{
const {time,list,min,max,mins}=calc();
document.querySelectorAll('[data-f]').forEach(e=>e.classList.toggle('on',chosen.includes(e.dataset.f)||!S.faults.some(f=>f.id===e.dataset.f)));
document.querySelectorAll('#faults [data-id],.spot').forEach(e=>e.setAttribute('aria-pressed',chosen.includes(e.dataset.id)));
document.querySelectorAll('#times button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.time===timeId));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));
const total=$('total');
total.classList.toggle('none',!list.length);
total.textContent=list.length?`${min.toLocaleString('ko-KR')}~${won(max)}`:S.emptyText;
const br=narrow.matches?' · ':'\n';
$('detail').textContent=list.length?`${list.length}곳 · 약 ${fmtMin(mins)}${br}${narrow.matches?'출장비 포함':`출장비 ${won(time.fee)}(한 번) 포함`}`:`${time.name} 출장비 ${won(time.fee)}${br}${narrow.matches?'한 번만':'여러 곳이어도 한 번만 받습니다'}`;
fill();
savePlan();
};

const toggle=id=>{
chosen=chosen.includes(id)?chosen.filter(x=>x!==id):S.faults.map(f=>f.id).filter(x=>x===id||chosen.includes(x));
touched=true;update();syncText();
};

const paint=id=>{
themeId=(S.themes.find(x=>x.id===id)||S.themes[0]).id;
document.body.dataset.d=themeId;
update();
};
window.paintShop=paint;

$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b){touched=true;paint(b.dataset.theme)}});
$('faults').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='reset'){chosen=[];touched=true;update();syncText()}else toggle(b.dataset.id)});
$('times').addEventListener('click',e=>{const b=e.target.closest('[data-time]');if(b){timeId=b.dataset.time;touched=true;update();syncText()}});
house.addEventListener('click',e=>{const g=e.target.closest?.('.spot');if(g)toggle(g.dataset.id)});
house.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||(e.key!=='Enter'&&e.key!==' '))return;const g=e.target.closest?.('.spot');if(g){e.preventDefault();toggle(g.dataset.id)}});

const form=$('form'),KEY='shop-ask',kinds=['수리 문의','급한 고장','방문 날짜 바꾸기','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const fill=()=>{
const {time,list,min,max,mins}=calc();
const names=list.map(f=>f.name).join(', '),sum=list.length?`${min.toLocaleString('ko-KR')}~${won(max)}`:'';
$('f-faults').value=names;$('f-time').value=time.name;$('f-fee').value=won(time.fee);$('f-dur').value=list.length?'약 '+fmtMin(mins):'';$('f-won').value=sum;
$('slip').innerHTML=`<p class="slip-head">작업 요청서</p><dl><dt>고장 난 곳</dt><dd>${list.length?esc(names):'아직 고르지 않았습니다'}</dd><dt>부르는 때</dt><dd>${esc(time.name)} · 출장비 ${won(time.fee)}</dd><dt>걸리는 시간</dt><dd>${list.length?'약 '+fmtMin(mins):'-'}</dd><dt>예상 금액</dt><dd class="slip-won">${sum||'-'}</dd></dl><a href="#top">고장 다시 고르기</a>`;
document.querySelectorAll('#rates tr').forEach(r=>r.classList.toggle('picked',chosen.includes(r.dataset.row)));
document.querySelectorAll('#fees li').forEach(r=>r.classList.toggle('picked',r.dataset.fee===timeId));
};

const syncText=()=>{
const {time,list,min,max,mins}=calc(),ta=$('f-text');
const stripped=ta.value.replace(/^\[수리 견적\][^\n]*?\(출장비 포함\)[ \t]*\n*/gm,'').replace(/^\n+/,'');
const line=list.length?`[수리 견적] ${list.map(f=>f.name).join(', ')} / ${time.name} / ${min.toLocaleString('ko-KR')}~${won(max)} / 약 ${fmtMin(mins)} (출장비 포함)`:'';
ta.value=line&&stripped?`${line}\n\n${stripped}`:line||stripped;
save();
};

const svg=(vb,body,label)=>`<svg viewBox="0 0 ${vb}"${label?` role="img" aria-label="${label}"`:' aria-hidden="true"'}>${body}</svg>`;
const wallTiles=(w,h,base)=>R(0,0,w,h,base)+Array.from({length:Math.ceil(w/44)+1},(_,i)=>L(`M${i*44} 0V${h}`,'#fff',2,'opacity=".5"')).join('')+Array.from({length:Math.ceil(h/44)+1},(_,i)=>L(`M0 ${i*44}H${w}`,'#fff',2,'opacity=".5"')).join('')+R(0,0,w,h,'url(#shade)');

const tipArt={
valve:()=>svg('400 280',wallTiles(400,280,'#83BDB7')+R(0,244,400,36,'#6E8B90')+P('M40 0h320v46q-14 26-44 26H84q-30 0-44-26z','#F6FAFA','stroke="#8FA8AE" stroke-width="3"')+P('M60 46h280q-10 14-30 14H90q-20 0-30-14z','#000','opacity=".08"')
+pipe('M150 280V180H196','#C9D3D9',20)+pipe('M214 164V72','#C9D3D9',16)+E(150,250,30,9,'#000','opacity=".2"')+E(150,246,26,8,'#C9D3D9','stroke="#56646C" stroke-width="3"')
+R(186,158,58,46,'url(#metal)',10,'stroke="#56646C" stroke-width="3"')+R(202,146,26,16,'url(#metal)',3,'stroke="#56646C" stroke-width="3"')+R(206,200,18,14,'#8B99A2')
+E(280,186,8,46,'#000','opacity=".14"')+L('M244 180h20','#56646C',12)+`<g transform="translate(272 178)"><circle r="42" fill="none" stroke="#1D222C" stroke-width="17"/><circle r="42" fill="none" stroke="#D93A24" stroke-width="12"/>${L('M-42 0H42M0-42V42','#D93A24',10)}<circle r="13" fill="#A82A17"/><circle r="4" fill="#E8EEF0"/>${L('M-22-62A66 66 0 0 1 62-22','#1D222C',12)}${L('M-22-62A66 66 0 0 1 62-22','#FFD23F',7)}${P('M76-32L63-4L45-28z','#FFD23F','stroke="#1D222C" stroke-width="3"')}</g>`,'세면대 아래 밸브를 시계 방향으로 돌리는 그림'),
breaker:()=>{
let sw='';
for(let i=0;i<4;i++){const x=92+i*56,off=i===2;sw+=R(x,88,44,104,off?'#FFE9A8':'#F4F5F2',5,'stroke="#59626A" stroke-width="2.5"')+R(x+10,102,24,76,'#2A3036',4)+R(x+12,off?140:104,20,36,off?'#D93A24':'#4C9BE0',4)+R(x+12,off?140:104,20,8,'#fff',3,'opacity=".35"')+E(x+22,208,5,5,off?'#8A8F94':'#3BE06F')}
return svg('400 280',R(0,0,400,280,'#E8D9BC')+R(0,0,400,280,'url(#shade)')+R(72,44,276,200,'#000',14,'opacity=".18"')+R(62,34,276,200,'#D3D8DC',14,'stroke="#59626A" stroke-width="3"')+R(76,70,248,154,'#BCC3C8',8)+R(150,44,100,18,'#59626A',4)+L('M164 53h72','#D3D8DC',3)+sw+P('M220 106h12v16h9l-15 17-15-17h9z','#FFD23F','stroke="#1D222C" stroke-width="2.5"'),'분전함에서 차단기 한 개를 아래로 내린 그림');
}
};

const workArt={
faucet:after=>wallTiles(320,220,'#83BDB7')+R(0,168,320,52,'#F4F8F8')+E(150,182,104,18,'#C4D6DA')+E(150,185,88,11,'#DCE9EC')+E(86,171,20,6,'#000','opacity=".18"')+pipe('M86 170V76q0-30 34-30h38q28 0 28 30v14','#C9D3D9',20)+R(66,154,40,16,'url(#metal)',5,'stroke="#56646C" stroke-width="2"')+R(170,88,32,12,'url(#metal)',3,'stroke="#56646C" stroke-width="2"')+L('M86 74l-44-10','#56646C',13)+L('M86 74l-44-10','#C9D3D9',8)+(after?L('M216 92l14-8M220 110h18M214 128l13 9','#FFF6B8',5):drip(186,104,58,0)+drip(186,104,58,.55)+E(186,180,26,7,'#8FDBFF')),
sink:after=>R(0,0,320,220,'#F7EEDC')+Array.from({length:8},(_,i)=>L(`M${i*46} 0V220`,'#C9B68F',1.5)).join('')+R(0,0,320,220,'url(#shade)')+R(0,70,320,150,'#B9C3C9')+E(160,142,136,62,'#7F919B')+E(160,138,130,58,'#E7EEF1')+E(160,146,112,46,'#AEC0C8')+E(160,156,34,13,'#54636B')+E(160,154,26,9,'#8FA1AA')+L('M146 154h28M150 149h20M150 159h20','#3E4A50',2)+(after?L('M84 112l-9-10M108 102l-3-14M232 116l12-9','#FFF6B8',5)+P('M80 150q14 26 52 34','none','stroke="#fff" stroke-width="6" opacity=".7"'):E(160,146,108,43,'#93B6BC')+L('M80 134q20-9 40 0t40 0t40 0t38 0','#E4F4F5',3)+E(122,156,13,6,'#E9A15C')+E(196,142,11,6,'#C5DBA0')+R(172,164,26,9,'#8A7560',4)+E(214,162,8,5,'#F0E6C8'))+pipe('M160 0V26q0 24 0 36','#C9D3D9',22)+R(146,58,28,12,'url(#metal)',3,'stroke="#56646C" stroke-width="2"'),
door:after=>R(0,0,320,220,'#D9906F')+R(0,0,320,220,'url(#shade)')+R(0,188,320,32,'#9C6A41')+R(100,20,120,170,'#2A1D19')+(after?'':P('M192 26h24v162l-10-1z','#FFD36B')+P('M108 190h108l-22 28H60z','#FFD36B','opacity=".5"'))+`<g${after?'':' transform="rotate(-7 106 188)"'}>${R(106,26,108,162,'#B9824F',2,'stroke="#6E4426" stroke-width="3"')}${R(120,40,80,56,'none',2,'stroke="#8A5A33" stroke-width="3"')}${R(120,110,80,66,'none',2,'stroke="#8A5A33" stroke-width="3"')}<circle cx="196" cy="108" r="7" fill="#E8C766" stroke="#8A6420" stroke-width="2"/>${R(106,48,8,24,'#5A5F66')}${R(106,148,8,24,'#5A5F66')}</g>`+L('M98 190V18H222V190','#F3DFC6',10)+(after?L('M238 60l14-8M242 88h18M236 114l13 9','#FFF6B8',5):L('M214 200q14 6 28-3M208 210q20 9 44-4','#4A2C17',4))
};
const otherArt=after=>R(0,0,320,220,'#AEB6BC')+R(0,0,320,220,'url(#shade)')+E(160,190,90,10,'#000','opacity=".2"')+R(90,100,140,86,'#C8321F',10)+R(90,100,140,24,'#E2513C',8)+L('M130 100V80h60v20','#4A4F55',10)+R(148,118,24,20,'#E8C766',4)+(after?L('M240 80l18-14M246 110h22','#FFF6B8',6):'');

$('fees').innerHTML=S.times.map(t=>`<li data-fee="${t.id}"><b>${esc(t.name)}</b><strong>${won(t.fee)}</strong><span>${esc(t.note)}</span></li>`).join('');
$('rates').innerHTML=S.faults.map(f=>`<tr data-row="${f.id}"><th scope="row"><b>${esc(f.name)}</b><span>${esc(f.note||'')}</span></th><td>약 ${fmtMin(f.minutes)}</td><td class="price">${f.min.toLocaleString('ko-KR')}~${won(f.max)}</td></tr>`).join('');
$('costNote').textContent=S.priceNote;
const tipDraw=t=>(tipArt[t.id]||(()=>svg('320 220',otherArt(false))))();
$('tips').innerHTML=S.beforeVisit.map((t,i)=>`<article class="tip"><div class="art">${t.image?`<img src="${esc(t.image)}" alt="${esc(t.title)}" data-tip="${i}">`:tipDraw(t)}</div><div class="txt"><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></article>`).join('');
$('tips').querySelectorAll('[data-tip]').forEach(img=>img.addEventListener('error',()=>{img.parentElement.innerHTML=tipDraw(S.beforeVisit[+img.dataset.tip])},{once:true}));
$('flow').innerHTML=S.steps.map((t,i)=>`<li><i aria-hidden="true">${i+1}</i><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></li>`).join('');
const shot=(w,after)=>{
const src=after?w.after:w.before,word=after?'고친 뒤':'고치기 전';
const art=svg('320 220',(workArt[w.id]||otherArt)(after),`${esc(w.title)} ${word} 그림`);
return `<figure class="${after?'after':'before'}"><div class="art">${src?`<img src="${esc(src)}" alt="${esc(w.title)} ${word}">`:art}</div><figcaption>${word}</figcaption></figure>`;
};
$('pairs').innerHTML=S.works.map(w=>`<article class="pair"><h3>${esc(w.title)}</h3><p>${esc(w.caption)}</p><div class="two">${shot(w,false)}${shot(w,true)}</div></article>`).join('');
$('pairs').querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{const fig=img.closest('figure'),w=S.works[[...$('pairs').children].indexOf(img.closest('.pair'))],after=fig.classList.contains('after');img.parentElement.innerHTML=svg('320 220',(workArt[w.id]||otherArt)(after),`${esc(w.title)} 그림`);if(!$('pairs').querySelector('img'))$('photoNote').textContent=''},{once:true}));
if(S.works.some(w=>w.before||w.after))$('photoNote').textContent=S.photoNote;else $('photoNote').textContent='같은 자리를 고치기 전과 후로 나란히 보여 드립니다.';

const workerSvg=()=>svg('560 400',R(0,0,560,400,'url(#evening)',0)+E(470,70,30,30,'#FFF3C4')+P('M0 250l60-40 50 30 70-54 60 50 80-30 70 36 90-44 80 40v100H0z','#3C3F66','opacity=".55"')+R(0,318,560,82,'#5B5F68')+R(0,318,560,8,'#8A8F99')+L('M20 370h60M140 370h60M260 370h60M380 370h60M500 370h60','#E9E4D4',6)
+E(196,340,190,14,'#000','opacity=".32"')+P('M28 160q0-18 18-18h222v178H28z','#F6F4EE','stroke="#2B303A" stroke-width="3"')+P('M268 178h52q14 0 24 14l30 44q8 12 8 26v58H268z','#F6F4EE','stroke="#2B303A" stroke-width="3"')+P('M282 192h36q8 0 14 8l26 40h-76z','#9FD0EC','stroke="#2B303A" stroke-width="3"')+P('M292 196h14l-18 40h-4z','#fff','opacity=".7"')+R(28,262,354,30,'#2F5D8C')+R(28,292,354,6,'#FFD23F')+R(60,128,170,10,'#2B303A',4)+L('M70 134h150M90 116v18M130 116v18M170 116v18M210 116v18M84 116h132','#8B99A2',5)+`<text x="148" y="222" text-anchor="middle" font-size="${Math.min(40,220/Math.max(S.name.length,1))}" style="font-family:'Black Han Sans','Malgun Gothic',sans-serif" fill="#14273D">${esc(S.name)}</text>`+[92,320].map(x=>`<circle cx="${x}" cy="318" r="33" fill="#1D222C"/><circle cx="${x}" cy="318" r="15" fill="#C9D3D9"/><circle cx="${x}" cy="318" r="5" fill="#59626A"/>`).join('')+R(368,268,14,16,'#FFE9A8',3)
+E(458,366,62,10,'#000','opacity=".32"')+P('M432 270h50l8 92h-24l-9-66-9 66h-24z','#2B3A55')+R(420,356,34,12,'#1D222C',5)+R(460,356,34,12,'#1D222C',5)+P('M420 200q10-24 37-24t37 24l8 78h-90z','#2F5D8C','stroke="#1F3C66" stroke-width="3"')+P('M444 178l13 24 13-24z','#F6F4EE')+R(414,260,86,16,'#6E4426',3)+R(424,268,20,24,'#8A5A33',3)+L('M490 208q26 30 14 70','#2F5D8C',20)+L('M424 208q-22 26-26 62','#2F5D8C',20)+E(503,284,10,11,'#F0C7A8')+E(398,276,10,11,'#F0C7A8')+E(457,148,30,32,'#F0C7A8')+P('M426 142q0-34 31-34t31 34z','#FFD23F','stroke="#8A6420" stroke-width="2"')+R(422,138,56,9,'#FFD23F',4)+E(447,155,3,4,'#2B2420')+E(467,155,3,4,'#2B2420')+L('M448 168q9 7 18 0','#8A4A34',3)
+R(362,296,70,44,'#C8321F',6,'stroke="#7A1D10" stroke-width="2"')+R(362,296,70,12,'#E2513C',5)+L('M382 296v-14h30v14','#2B303A',6)+R(390,310,14,11,'#E8C766',2),'공구함을 든 수리 기사와 작업 차');
$('workerArt').innerHTML=S.worker.image?`<img src="${esc(S.worker.image)}" alt="${esc(S.worker.name)}">`:workerSvg();
if(S.worker.image)$('workerArt').firstChild.addEventListener('error',()=>{$('workerArt').innerHTML=workerSvg()},{once:true});
$('workerBio').innerHTML=`<p class="role">${esc(S.worker.role)}</p><h2>${esc(S.worker.name)}</h2><p>${esc(S.worker.bio)}</p>`;

const tag=Math.max(130,S.name.length*23+36);
$('map').innerHTML=svg('560 260',R(0,0,560,260,'#E9E2CC')+[[20,18,110,62],[150,18,90,62],[356,18,90,62],[462,18,80,62],[20,168,80,74],[118,168,122,74],[356,168,186,74]].map(([x,y,w,h])=>R(x+5,y+6,w,h,'#000',6,'opacity=".13"')+R(x,y,w,h,'#C9BFA4',6)+R(x+8,y+8,w-16,h-16,'#D8CFB6',4)).join('')+R(0,100,560,48,'#8A8F99')+R(268,0,60,260,'#8A8F99')+L('M10 124h240M346 124h206','#FFF6D8',4,'stroke-dasharray="20 14"')+L('M298 8v78M298 164v90','#FFF6D8',4,'stroke-dasharray="20 14"')+[0,1,2,3,4].map(i=>R(246,103+i*9,18,5,'#fff')).join('')+[[252,40],[252,200],[342,60],[342,216]].map(([x,y])=>E(x+2,y+6,13,7,'#000','opacity=".18"')+E(x,y,12,12,'#4E8A5A')).join('')+E(402,100,22,7,'#000','opacity=".3"')+P('M402 98q-28-34-28-52a28 28 0 1 1 56 0q0 18-28 52z','#D93A24','stroke="#7A1D10" stroke-width="3"')+E(402,46,10,10,'#fff')+R(402-tag/2,106,tag,44,'#14273D',22)+`<text x="402" y="136" text-anchor="middle" font-size="23" font-weight="700" fill="#fff">${esc(S.name)}</text>`,'가게 위치를 표시한 약도');
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

try{
const old=JSON.parse(sessionStorage.getItem(KEY_C)||'null');
if(old){
touched=true;
if(S.themes.some(t=>t.id===old.themeId))themeId=old.themeId;
if(S.times.some(t=>t.id===old.timeId))timeId=old.timeId;
if(Array.isArray(old.chosen))chosen=old.chosen.filter(id=>S.faults.some(f=>f.id===id));
}
}catch{}

const layout=()=>{draw();names();update()};
document.body.dataset.d=themeId;
layout();
if(touched)syncText();
[narrow,matchMedia('(max-width:1179px)'),matchMedia('(max-width:1279px)')].forEach(m=>m.addEventListener('change',layout));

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
