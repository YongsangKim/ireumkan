{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const still=matchMedia('(prefers-reduced-motion:reduce)');
const narrow=matchMedia('(max-width:1099px)'),middle=matchMedia('(max-width:1279px)');
const KEY_P='tea-plan';
const span=m=>m<60?`${m}분`:`${Math.floor(m/60)}시간${m%60?` ${m%60}분`:''}`;
const fmt=s=>{const m=Math.floor(s/60),r=s%60;return m?(r?`${m}분 ${r}초`:`${m}분`):`${r}초`};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rnd=n=>{const x=Math.sin(n*91.7+4.3)*43758.5453;return x-Math.floor(x)};

const has=(list,id)=>list.some(x=>x.id===id);
const st={
tea:has(S.teas,S.initialTea)?S.initialTea:S.teas[0].id,
time:S.initialTime,temp:S.initialTemp,
snacks:S.initialSnacks.filter(i=>has(S.snacks,i)),
people:S.people.initial,
seat:has(S.seats,S.initialSeat)?S.initialSeat:S.seats[0].id,
theme:has(S.themes,S.start)?S.start:S.themes[0].id
};
let restored=false;
try{const o=JSON.parse(sessionStorage.getItem(KEY_P)||'null');if(o){
if(has(S.teas,o.tea))st.tea=o.tea;if(o.time>=S.brew.min&&o.time<=S.brew.max)st.time=o.time;if(S.brew.temps.includes(o.temp))st.temp=o.temp;
if(Array.isArray(o.snacks))st.snacks=o.snacks.filter(i=>has(S.snacks,i));if(o.people>=S.people.min&&o.people<=S.people.max)st.people=o.people;
if(has(S.seats,o.seat))st.seat=o.seat;if(has(S.themes,o.theme))st.theme=o.theme;restored=true}}catch{}
let touched=restored;
const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_P,JSON.stringify(st))}catch{}};

const kindOf=id=>['green','white','oolong','black','flower','barley'].includes(id)?id:'green';
const leafOpen=(fill,vein,w,h)=>`<path stroke="#1d1a08" stroke-opacity=".45" stroke-width="1.5" d="M${-w} 0C${-w*.5} ${-h} ${w*.45} ${-h} ${w} -1C${w*.45} ${h} ${-w*.5} ${h} ${-w} 0Z" fill="${fill}"/><path d="M${-w-4} 1Q0 -2 ${w*.8} -1M${-w*.3} -1L${w*.1} ${-h*.55}M${w*.1} -1L${w*.45} ${h*.5}" stroke="${vein}" stroke-width="1.3" fill="none"/>`;
const petals=(n,len,w,fill)=>[...Array(n)].map((_,i)=>`<ellipse cx="${len/2}" rx="${len/2}" ry="${w}" fill="${fill}" transform="rotate(${i*360/n})"/>`).join('');
const LEAF={
green:{c:'<path d="M-15 1C-6 -4 6 -4 15 -1C6 3 -6 4 -15 1Z" fill="#5f7a2a"/><path d="M-12 1Q0 -1 13 -1" stroke="#b9c96b" stroke-width="1" fill="none"/>',o:leafOpen('#7f9b34','#c9da7e',19,11)},
white:{c:'<path d="M-17 2C-6 -8 9 -7 19 -2C8 5 -6 7 -17 2Z" fill="#b9bd9a"/><path d="M-12 1Q2 -5 15 -2M-10 3Q0 0 10 0" stroke="#fbfbf0" stroke-width="1.6" fill="none"/>',o:leafOpen('#a9b176','#f4f4dc',20,10)+'<path d="M-4 -3Q8 -9 20 -5" stroke="#eeeede" stroke-width="3" fill="none" stroke-linecap="round"/>'},
oolong:{c:'<circle r="9" fill="#3d5230"/><path d="M-5 2Q-4 -6 3 -5Q8 -1 3 4Q-1 5 0 0" stroke="#8ea262" stroke-width="1.8" fill="none"/><circle cx="-3" cy="-4" r="2" fill="#a3b579"/>',o:leafOpen('#5d7a35','#b5c778',21,15)},
black:{c:'<path d="M-15 3Q-8 -6 -1 0T15 -3" stroke="#3a1c10" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-12 1Q-7 -4 -2 0" stroke="#8a5434" stroke-width="1.2" fill="none"/>',o:leafOpen('#3f1a0a','#a8603a',19,10)},
flower:{c:petals(9,11,3,'#d6b12a')+'<circle r="5" fill="#8d6a12"/>',o:petals(16,19,3.2,'#f2d63c')+petals(11,12,2.8,'#fbe878')+'<circle r="6" fill="#c8900c"/><circle cx="-1.5" cy="-1.5" r="2.5" fill="#f0bd35"/>'},
barley:{c:'<ellipse rx="9" ry="5.6" fill="#9a6526"/><ellipse cx="-2" cy="-2" rx="4.5" ry="2" fill="#d2a35c"/><path d="M-8 1Q0 3 8 0" stroke="#5a330f" stroke-width="1.4" fill="none"/>',o:'<ellipse rx="10" ry="7" fill="#b07a34"/><ellipse cx="-2" cy="-2.5" rx="5" ry="2.4" fill="#e1b670"/><path d="M-9 1Q0 4 9 0" stroke="#6b3f14" stroke-width="1.6" fill="none"/>'}
};
const icon=id=>{const k=kindOf(id),g=LEAF[k].c,p=k==='flower'?[[0,0,0,1.25]]:k==='barley'?[[-6,-5,-30,1],[8,0,35,1],[-4,8,10,1]]:k==='oolong'?[[-7,-4,0,.95],[7,-1,60,1],[-2,9,120,.85]]:[[-2,-8,-28,.95],[2,1,12,1],[-3,9,-8,.9]];
return `<svg viewBox="-22 -22 44 44" aria-hidden="true">${p.map(([x,y,r,s])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`).join('')}</svg>`};

const POT_C=[420,392];
const shadow=(cx,cy,rx,ry,o=.34)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#140800" opacity="${o}" filter="url(#blur)"/>`;
const drop=(x,y,rx,ry)=>`<g transform="translate(${x} ${y})"><ellipse cx="3" cy="3" rx="${rx}" ry="${ry}" fill="#140800" opacity=".3"/><ellipse rx="${rx}" ry="${ry}" fill="#dff0f4" opacity=".34"/><ellipse cx="${-rx*.3}" cy="${-ry*.3}" rx="${rx*.3}" ry="${ry*.25}" fill="#fff" opacity=".95"/></g>`;
const slats=()=>[...Array(11)].map((_,i)=>{const t=(i+1)/12,x1=330+645*t,x2=290+720*t;return `<path d="M${x1} 278L${x2} 506" stroke="var(--wood3)" stroke-width="5" opacity=".75"/><path d="M${x1+4} 278L${x2+5} 506" stroke="#ffe2b8" stroke-width="1.4" opacity=".3"/>`}).join('');

const sceneSvg=()=>`<svg preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<defs>
<filter id="blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--wood1)"/><stop offset="1" style="stop-color:var(--wood2)"/></linearGradient>
<linearGradient id="white" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe9ec"/><stop offset=".22" stop-color="#ffffff"/><stop offset=".6" stop-color="#e9f1f2"/><stop offset=".88" stop-color="#b7cad1"/><stop offset="1" stop-color="#cbdde1"/></linearGradient>
<radialGradient id="inside" cx=".66" cy=".68" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e3eef0"/><stop offset="1" stop-color="#a9c0c8"/></radialGradient>
<linearGradient id="pooled" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#8fc0cd" stop-opacity="0"/><stop offset="1" stop-color="#7fb3c3" stop-opacity=".55"/></linearGradient>
<linearGradient id="deep" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a0e00" stop-opacity=".3"/><stop offset=".55" stop-color="#2a0e00" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
<clipPath id="potIn"><path d="M352 304C306 332 302 420 332 452C352 476 488 476 508 452C538 420 534 332 488 304Z"/></clipPath>
<clipPath id="cupIn"><ellipse cx="690" cy="356" rx="103" ry="41"/></clipPath>
<filter id="near" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="3.5"/></filter>
<clipPath id="onObj"><path d="M578 356C579 414 586 458 628 478Q690 498 752 478C794 458 801 414 802 356C802 297 578 297 578 356Z"/><ellipse cx="690" cy="508" rx="134" ry="30"/><path d="M838 268Q846 284 842 330Q846 362 872 368H928Q956 360 958 326Q960 296 950 270C950 240 838 240 838 268Z"/><path d="M838 448Q846 486 920 486Q994 486 1002 448C1002 404 838 404 838 448Z"/><path d="M778 168C744 184 742 232 768 250Q790 262 814 250C840 232 838 184 804 168V140H778Z"/></clipPath>
</defs>
<g transform="translate(-22 0)">
<g id="vase">
${shadow(838,252,70,18,.34)}
<path d="M778 168C744 184 742 232 768 250Q790 262 814 250C840 232 838 184 804 168V140H778Z" fill="url(#white)"/><path d="M778 168C744 184 742 232 768 250Q790 262 814 250C840 232 838 184 804 168V140H778Z" fill="url(#pooled)"/>
<ellipse cx="791" cy="140" rx="17" ry="6" fill="#f7fbfb"/><ellipse cx="791" cy="141" rx="10" ry="3.5" fill="#6f8a90"/>
<path d="M766 196Q756 222 772 242" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M791 142C786 104 800 82 838 58M799 98C780 82 770 66 772 44M818 74C842 74 862 66 876 50" stroke="#4a2c1a" stroke-width="5" fill="none" stroke-linecap="round"/>
${[[838,58,1.1],[772,46,1],[876,50,.9],[806,86,.8],[850,72,.7],[780,70,.65]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,72,144,216,288].map(a=>`<circle cx="${(10*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(10*Math.sin(a*Math.PI/180)).toFixed(1)}" r="8.5" fill="#fff6f0"/>`).join('')}<circle r="6" fill="#f2b9b0"/><circle r="2.5" fill="#b4553f"/></g>`).join('')}
</g>
<g id="tray">
<path d="M322 292H1000L1052 560H330Z" fill="#140800" opacity=".34" filter="url(#blur)"/>
<path d="M290 506H1010V530Q1010 542 996 542H304Q290 542 290 530Z" style="fill:var(--wood3)"/>
<path d="M342 262H963Q975 262 977 274L1010 506H290L328 274Q330 262 342 262Z" fill="url(#wood)"/>
<path d="M352 277H953L984 491H318Z" style="fill:var(--wood2)"/>
<g>${slats()}</g>
<path d="M352 277H953L955 288H351Z" fill="#140800" opacity=".3"/><path d="M352 277L318 491H328L361 279Z" fill="#140800" opacity=".3"/>
<path d="M292 507H1008" stroke="#ffe2b8" stroke-width="2" opacity=".55"/><path d="M340 264H962" stroke="#ffe2b8" stroke-width="2" opacity=".4"/>
<path d="M520 470Q548 452 588 462Q636 462 622 478Q604 494 560 486Q512 490 520 470Z" fill="#dff0f4" opacity=".22"/><path d="M536 468Q556 460 576 463" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>
${drop(548,501,7,4)}${drop(505,492,5,3)}${drop(846,500,9,5)}${drop(868,489,4,2.5)}${drop(366,466,6,3.5)}
</g>
<g id="pitcher">
${shadow(934,362,82,26)}
<path d="M838 268Q846 284 842 330Q846 362 872 368H928Q956 360 958 326Q960 296 950 270Z" fill="url(#white)"/>
<path d="M838 268Q846 284 842 330Q846 362 872 368H928Q956 360 958 326Q960 296 950 270Z" fill="url(#pooled)"/>
<ellipse cx="895" cy="269" rx="56" ry="20" fill="#f7fbfb"/><ellipse cx="896" cy="270" rx="48" ry="15" fill="url(#inside)"/>
<path d="M846 262Q826 258 814 250Q820 270 842 282Z" fill="#eef5f6"/>
<path d="M952 286C990 282 992 340 950 344" stroke="#d3e2e6" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M954 284C986 284 988 326 962 338" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M858 288Q852 326 866 352" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>
</g>
<g id="dish">
${shadow(936,462,92,32)}
<path d="M838 448Q846 486 920 486Q994 486 1002 448Z" fill="url(#white)"/>
<ellipse cx="920" cy="448" rx="82" ry="34" fill="#fafdfd"/><ellipse cx="920" cy="450" rx="70" ry="27" fill="url(#inside)"/>
<g id="dry"></g>
<path d="M838 448Q848 480 920 482" stroke="#9ab4bd" stroke-width="1.5" fill="none"/>
</g>
<g id="scoop" transform="translate(84 6)">
<path d="M768 512L880 530" stroke="#140800" stroke-width="13" stroke-linecap="round" opacity=".28" filter="url(#blur)"/>
<path d="M756 500Q770 488 792 496L880 516Q890 521 884 527Q878 530 868 527L780 512Q758 514 756 500Z" fill="#c99a55"/><path d="M764 500Q776 495 790 500L876 520" stroke="#f0cd8c" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>
<g id="plate"></g>
<g id="cup">
<ellipse cx="716" cy="526" rx="150" ry="36" fill="#140800" opacity=".5" filter="url(#blur)"/>
<ellipse cx="698" cy="512" rx="136" ry="34" fill="#140800" opacity=".55" filter="url(#near)"/>
<path d="M556 496Q560 540 690 540Q820 540 824 496Z" style="fill:var(--wood3)"/>
<ellipse cx="690" cy="496" rx="134" ry="35" fill="url(#wood)"/><ellipse cx="690" cy="495" rx="120" ry="29" fill="none" stroke="#ffe2b8" stroke-width="2.5" opacity=".65"/>
<ellipse cx="702" cy="498" rx="70" ry="17" fill="#140800" opacity=".6" filter="url(#near)"/>
<path d="M650 478L652 496Q690 508 728 496L730 478Z" fill="url(#white)"/><path d="M652 496Q690 508 728 496" stroke="#b9936d" stroke-width="3" fill="none"/>
<path d="M578 356C579 414 586 458 628 478Q690 498 752 478C794 458 801 414 802 356Z" fill="url(#white)"/>
<path d="M578 356C579 414 586 458 628 478Q690 498 752 478C794 458 801 414 802 356Z" fill="url(#pooled)"/>
<g fill="none" stroke="#2c5c93" stroke-linecap="round"><path d="M600 434C634 446 660 420 694 432S752 448 786 424" stroke-width="7" opacity=".82"/><path d="M646 440Q656 456 674 454M724 438Q736 420 756 422" stroke-width="3.5" opacity=".65"/></g>
<path d="M620 392L632 412L626 428M632 412L648 418M760 388L748 402L756 416M706 456L716 470" stroke="#7f9da6" stroke-width="1" fill="none" opacity=".55"/>
<path d="M592 378Q592 446 630 470" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".95"/>
<path d="M786 396Q782 448 752 468" stroke="#f2fbff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="690" cy="356" rx="112" ry="46" fill="#fbfdfd"/>
<ellipse cx="690" cy="356" rx="103" ry="41" fill="url(#inside)"/>
<g clip-path="url(#cupIn)"><ellipse id="tea" cx="690" cy="420" rx="0" ry="0"/><ellipse id="teaShade" cx="690" cy="420" rx="0" ry="0" fill="url(#deep)"/><path id="teaShine" d="" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".75"/>
<ellipse cx="690" cy="385" rx="30" ry="6" fill="none" stroke="#9fbfca" stroke-width="2" opacity=".35"/>
<path d="M592 346Q618 322 668 316" stroke="#6f929e" stroke-width="8" fill="none" opacity=".18"/></g>
<ellipse cx="690" cy="356" rx="107.5" ry="43.5" fill="none" stroke="#fff" stroke-width="4"/>
<path d="M582 361Q602 400 690 402Q778 400 798 361" stroke="#a9c3cc" stroke-width="1.4" fill="none"/>
</g>
<g clip-path="url(#onObj)" stroke="#1a0c02" fill="none" opacity=".15" filter="url(#near)"><path d="M700 100L430 620M842 100L572 620M984 100L714 620M1126 100L856 620M1268 100L998 620" stroke-width="17"/><path d="M420 238L1100 300M420 410L1100 472" stroke-width="14"/></g>
<g class="steam" id="steam" display="none" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" filter="url(#soft)"><path d="M652 340C630 312 668 292 648 260S660 216 650 196"/><path d="M696 346C718 318 680 290 702 260S694 210 708 188"/><path d="M736 338C722 314 754 298 738 270S748 234 742 220"/></g>
<g id="potShadow">${shadow(450,478,132,34,.55)}<ellipse cx="428" cy="470" rx="88" ry="13" fill="#140800" opacity=".5" filter="url(#near)"/></g>
<path id="stream" d="M697 249C722 256 727 302 726 384" fill="none" stroke-width="11" stroke-linecap="round" opacity="0"/>
<path id="streamHi" d="M699 250C718 260 723 304 722 374" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0"/>
<g id="pot">
<path d="M352 304C306 332 302 420 332 452C352 476 488 476 508 452C538 420 534 332 488 304Z" fill="none" stroke="#123f44" stroke-width="7" opacity=".32"/><path d="M506 400C536 392 536 346 564 322L578 333C556 356 560 420 516 432" fill="none" stroke="#123f44" stroke-width="6" opacity=".34"/><path d="M346 326C262 310 254 440 340 444" stroke="#123f44" stroke-width="27" fill="none" stroke-linecap="round" opacity=".22"/>
<path d="M346 326C262 310 254 440 340 444" stroke="#eaf7f8" stroke-width="22" fill="none" stroke-linecap="round" opacity=".55"/><path d="M346 326C262 310 254 440 340 444" stroke="#fff" stroke-width="3" fill="none" opacity=".9" transform="translate(-5 -3)"/>
<path d="M506 400C536 392 536 346 564 322L578 333C556 356 560 420 516 432Z" fill="#e6f5f6" opacity=".5" stroke="#fff" stroke-width="2.5"/>
<path d="M352 304C306 332 302 420 332 452C352 476 488 476 508 452C538 420 534 332 488 304Z" fill="#dff1f2" opacity=".3"/>
<g clip-path="url(#potIn)"><g id="water"><rect id="liquid" x="200" y="338" width="440" height="260"/><ellipse id="surface" cx="420" cy="338" rx="104" ry="13"/></g><g id="leaves"></g><path d="M490 304C538 332 538 432 500 462C470 480 430 476 430 476C500 450 520 380 490 304Z" fill="#173b40" opacity=".13"/></g>
<path d="M352 304C306 332 302 420 332 452C352 476 488 476 508 452C538 420 534 332 488 304" fill="none" stroke="#f4ffff" stroke-width="3.5"/>
<path d="M334 450Q420 482 506 450" fill="none" stroke="#fff" stroke-width="7" opacity=".55"/>
<path d="M340 346Q322 392 338 434" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" opacity=".8"/><path d="M356 322Q348 328 344 336" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M502 372Q508 400 498 430" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
<g clip-path="url(#potIn)" stroke="#1a0c02" opacity=".13" fill="none"><path d="M470 280L380 480M560 290L470 490" stroke-width="16"/></g>
<ellipse cx="420" cy="304" rx="70" ry="19" fill="#eefafa" opacity=".5" stroke="#fff" stroke-width="4"/>
<path d="M356 302C362 268 478 268 484 302Q420 322 356 302Z" fill="#e4f4f5" opacity=".45" stroke="#fff" stroke-width="2.5"/>
<path d="M374 292Q386 279 406 277" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M404 278Q396 250 420 248Q444 250 436 278Q420 286 404 278Z" style="fill:var(--wood1)"/><ellipse cx="414" cy="257" rx="7" ry="4" fill="#ffe2b8" opacity=".75"/>
</g>
</g>
</svg>`;

const snackArt={
yakgwa:(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="7" cy="12" rx="32" ry="16" fill="#140800" opacity=".3"/><g transform="scale(1 .6)"><g transform="translate(0 12)">${[0,60,120,180,240,300].map(a=>`<circle cx="${18*Math.cos(a*Math.PI/180)}" cy="${18*Math.sin(a*Math.PI/180)}" r="15" fill="#7a3d0c"/>`).join('')}<circle r="20" fill="#7a3d0c"/></g>${[0,60,120,180,240,300].map(a=>`<circle cx="${18*Math.cos(a*Math.PI/180)}" cy="${18*Math.sin(a*Math.PI/180)}" r="15" fill="#c97a22"/>`).join('')}<circle r="22" fill="#c97a22"/><circle r="11" fill="none" stroke="#8d4a10" stroke-width="3"/><path d="M-22 -8Q-14 -24 2 -27" stroke="#ffd48a" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#f7e2a8"><ellipse cx="2" cy="-2" rx="4" ry="2.5"/><ellipse cx="-4" cy="5" rx="4" ry="2.5"/></g></g></g>`,
yanggaeng:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-26 8L30 4L44 18L-12 24Z" fill="#140800" opacity=".3"/><path d="M-28 -12L20 -18L32 -6L-16 0Z" fill="#7b2f36"/><path d="M-16 0L32 -6V10L-16 16Z" fill="#4d151d"/><path d="M-28 -12L-16 0V16L-28 4Z" fill="#39090f"/><path d="M-20 -10L16 -15" stroke="#e7a6a8" stroke-width="3" stroke-linecap="round"/></g>`,
gotgam:(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="7" cy="12" rx="28" ry="14" fill="#140800" opacity=".3"/><ellipse cy="8" rx="28" ry="17" fill="#8e3608"/><ellipse rx="28" ry="17" fill="#d86a1c"/><ellipse rx="21" ry="12" fill="#f09a3e"/><path d="M-12 -2Q-6 -10 0 -3Q8 -10 13 0Q8 9 1 3Q-8 10 -12 -2Z" fill="#c9a066" stroke="#7b5124" stroke-width="2"/><path d="M-24 -6Q-14 -16 0 -16" stroke="#ffd9a0" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`
};
const artOf=id=>snackArt[id]||snackArt.yakgwa;
const plateSvg=()=>{const sel=S.snacks.filter(s=>st.snacks.includes(s.id)),spots=[[[-4,-4]],[[-36,-10],[34,8]],[[-36,-14],[34,-15],[-2,17]],[[-40,-16],[30,-18],[-34,13],[36,11]]];
const n=sel.length,pos=spots[Math.min(n,4)-1]||[];
return `${shadow(178,478,132,44,.3)}<path d="M50 454Q62 508 160 510Q258 508 270 454Z" style="fill:var(--wood3)"/><ellipse cx="160" cy="454" rx="112" ry="48" fill="url(#wood)"/><ellipse cx="160" cy="456" rx="96" ry="39" style="fill:var(--wood2)"/><ellipse cx="160" cy="456" rx="70" ry="27" fill="none" style="stroke:var(--wood3)" stroke-width="2" opacity=".7"/><path d="M54 450Q70 414 140 407" stroke="#ffe2b8" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
${sel.slice(0,4).map((s,i)=>{const [dx,dy]=pos[i],a=artOf(s.id);return a(160+dx-13,450+dy-2)+a(160+dx+17,450+dy+9)}).join('')}`};

const lattice=()=>`<svg viewBox="0 0 1360 736" preserveAspectRatio="xMidYMid slice"><defs><filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient><mask id="fm"><rect width="1360" height="736" fill="url(#fade)"/></mask></defs>
<g mask="url(#fm)"><g transform="translate(560 -60) skewX(-32) rotate(7)" filter="url(#soft)">
<g fill="#fff3cf" opacity=".13">${[0,1,2,3].map(c=>[0,1,2,3].map(r=>`<rect x="${c*150+14}" y="${r*170+14}" width="130" height="150"/>`).join('')).join('')}</g>
<g fill="#160b00" opacity=".22">${[0,1,2,3,4].map(c=>`<rect x="${c*150-4}" y="0" width="${c%4?14:30}" height="700"/>`).join('')}${[0,1,2,3,4].map(r=>`<rect x="-4" y="${r*170-4}" width="624" height="${r%4?14:30}"/>`).join('')}</g></g></g></svg>`;

const tea=()=>S.teas.find(t=>t.id===st.tea)||S.teas[0];
const seatOf=()=>S.seats.find(s=>s.id===st.seat)||S.seats[0];
const strength=()=>{const t=tea();return clamp((st.time/t.time)*clamp(1+(st.temp-t.temp)/45,.35,1.7),0,3)};
const brewColor=e=>{const t=tea(),[a,b,c]=t.color;return e<=1?mix(a,b,Math.pow(e,1.15)):mix(b,c,clamp((e-1)/1,0,1))};
const tastes=()=>{const t=tea(),e=strength(),[as,sw,ar,ro]=t.taste,hot=Math.max(0,st.temp-t.temp)/30;
return [clamp(as*Math.pow(e,1.8)*.6+(e>1?(e-1)*2:0)+hot,0,5),clamp(sw*Math.min(e,1)*(e>1?Math.max(.4,1-(e-1)*.55):1),0,5),clamp(ar*Math.min(e*1.2,1)*(e>1.2?Math.max(.55,1-(e-1.2)*.4):1),0,5),clamp(ro*Math.min(e,1.25),0,5)]};

const tasteSvg=()=>{const v=tastes(),names=['떫은맛','단맛','향','구수함'],cx=115,cy=88,R=60;
const r=v.map(x=>8+x/5*(R-8)),p=[[cx,cy-r[0]],[cx+r[1],cy],[cx,cy+r[2]],[cx-r[3],cy]],k=.56;
const d=`M${p[0]}C${cx+r[1]*k} ${cy-r[0]} ${cx+r[1]} ${cy-r[0]*k} ${p[1]}C${cx+r[1]} ${cy+r[2]*k} ${cx+r[1]*k} ${cy+r[2]} ${p[2]}C${cx-r[3]*k} ${cy+r[2]} ${cx-r[3]} ${cy+r[2]*k} ${p[3]}C${cx-r[3]} ${cy-r[0]*k} ${cx-r[3]*k} ${cy-r[0]} ${p[0]}Z`;
const col=brewColor(strength()),txt=(x,y,a,s)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" font-weight="700" style="fill:var(--ink)">${s}</text>`;
return `<svg viewBox="0 0 230 176" role="img" aria-label="맛 그림. ${names.map((n,i)=>n+' 5 중 '+Math.round(v[i])).join(', ')}">
<g fill="none" style="stroke:var(--btn-line)" stroke-width="1"><circle cx="${cx}" cy="${cy}" r="${R}"/><circle cx="${cx}" cy="${cy}" r="${R*.55}" stroke-dasharray="3 4"/><path d="M${cx} ${cy-R}V${cy+R}M${cx-R} ${cy}H${cx+R}"/></g>
<path data-shape d="${d}" fill="${col}" fill-opacity=".82" style="stroke:var(--ink)" stroke-width="2.5"/>
${txt(cx,17,'middle',names[0])}${txt(cx+R+7,cy+5,'start',names[1])}${txt(cx,cy+R+19,'middle',names[2])}${txt(cx-R-7,cy+5,'end',names[3])}</svg>`};

const drawTaste=()=>{const box=$('taste'),html=tasteSvg(),old=box.querySelector('svg');if(!old){box.innerHTML=html;return}
const t=document.createElement('div');t.innerHTML=html;const next=t.firstChild,shape=old.querySelector('[data-shape]'),from=next.querySelector('[data-shape]');
old.setAttribute('aria-label',next.getAttribute('aria-label'));for(const k of ['d','fill'])shape.setAttribute(k,from.getAttribute(k))};

document.title=S.name;
document.querySelector('.order').classList.toggle('many',S.snacks.length>3||S.seats.length>3);
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
const SWATCH={matcha:['#34502a','#f5efdc'],porcelain:['#d5e5ea','#1b3a6b'],persimmon:['#e98f42','#4a1f08']};
$('themes').innerHTML=S.themes.map(t=>{const [a,b]=SWATCH[t.id]||SWATCH.matcha;return `<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}" aria-pressed="false" style="--a:${a};--b:${b}"><i></i></button>`}).join('');
$('teas').innerHTML=S.teas.map(t=>`<button type="button" data-tea="${t.id}" aria-pressed="false">${icon(t.id)}${esc(t.name)}</button>`).join('');
$('temps').innerHTML=S.brew.temps.map(t=>`<button type="button" data-temp="${t}" aria-pressed="false">${t}도</button>`).join('');
$('snacks').innerHTML=S.snacks.map(s=>`<button type="button" data-snack="${s.id}" aria-pressed="false">${esc(s.name)}<small>+${s.price.toLocaleString('ko-KR')}</small></button>`).join('');
$('seats').innerHTML=S.seats.map(s=>`<button type="button" data-seat="${s.id}" aria-pressed="false">${esc(s.name)}<small></small></button>`).join('');
const range=$('time');range.min=S.brew.min;range.max=S.brew.max;range.step=S.brew.step;range.value=st.time;
$('lattice').innerHTML=lattice();
$('scene').innerHTML=sceneSvg();
const svg=$('scene').querySelector('svg');

let pot={p:0},cup={level:0,color:'#ffffff'},pouring=0,leafEls=[];

const buildLeaves=fall=>{const k=kindOf(st.tea),n=k==='flower'?7:k==='barley'?30:18;
$('leaves').innerHTML=[...Array(n)].map((_,i)=>{const row=rnd(i+3),x=420+(rnd(i)-.5)*(k==='barley'?150:146),top=k==='flower'&&i<3,y=top?352+rnd(i+9)*26:k==='barley'?462-row*30:458-row*48-(i%6===0?30:0),r=k==='flower'?rnd(i+5)*40:rnd(i+5)*140-70;
return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)})"><g class="${fall?'fall':''}" style="animation-delay:${(i*45)%600}ms"><g class="lf"><g class="c">${LEAF[k].c}</g><g class="o">${LEAF[k].o}</g></g></g></g>`}).join('');
leafEls=[...$('leaves').querySelectorAll('.lf')];
$('dry').innerHTML=[...Array(k==='flower'?9:k==='barley'?34:24)].map((_,i)=>{const a=rnd(i+11)*6.28,d=Math.sqrt(rnd(i+20));return `<g transform="translate(${(920+Math.cos(a)*d*48).toFixed(1)} ${(449+Math.sin(a)*d*15-(1-d)*9).toFixed(1)}) rotate(${(rnd(i+31)*180-90).toFixed(0)}) scale(${k==='flower'?.95:.9})">${LEAF[k].c}</g>`}).join('')};

const paintPot=()=>{const e=strength(),col=brewColor(e),u=clamp(e,0,1),k=kindOf(st.tea);
$('liquid').setAttribute('fill',col);$('surface').setAttribute('fill',mix(col,'#ffffff',.38));
const op=clamp(.2+e*.6,.2,.93);$('liquid').setAttribute('fill-opacity',op);$('surface').setAttribute('fill-opacity',op);
leafEls.forEach(g=>{g.setAttribute('transform',`scale(${(k==='barley'?.9+u*.25:.8+u*.35).toFixed(2)})`);const [c,o]=g.children;
c.setAttribute('opacity',clamp(1.5-u*1.6,0,1).toFixed(2));o.setAttribute('opacity',clamp(u*1.5-.25,0,1).toFixed(2));o.setAttribute('transform',`scale(${(.45+u*.55).toFixed(2)})`)})};

const poseDraw=()=>{const p=pot.p,a=35*p,dx=-14+126*p,dy=-180*p;
$('pot').setAttribute('transform',`translate(${dx} ${dy}) rotate(${a} ${POT_C})`);
$('water').setAttribute('transform',`rotate(${-a} ${POT_C})`);
$('potShadow').setAttribute('opacity',1-p*.6);$('potShadow').setAttribute('transform',`translate(${dx*.8} 0)`)};
const cupDraw=()=>{const l=cup.level,y=414-l*48,rx=l?52+l*46:0,ry=l?15+l*22:0;
for(const id of ['tea','teaShade']){const el=$(id);el.setAttribute('cy',y);el.setAttribute('rx',rx);el.setAttribute('ry',ry)}
$('tea').setAttribute('fill',cup.color);$('tea').setAttribute('fill-opacity',.93);
$('teaShine').setAttribute('d',l>.3?`M${690-rx*.62} ${y+ry*.34}Q${690-rx*.35} ${y+ry*.62} ${690+rx*.05} ${y+ry*.68}`:'')};
const stream=on=>{$('stream').setAttribute('opacity',on?.9:0);$('streamHi').setAttribute('opacity',on?.8:0);if(on)$('stream').setAttribute('stroke',cup.color)};
const steam=on=>{$('steam').setAttribute('display',on?'inline':'none')};
const poured=()=>cup.level>.5;
const pourLabel=()=>$('pour').textContent=pouring?'따르는 중':poured()?'다시 따르기':'따르기';
const emptyCup=()=>{pouring=0;pot.p=0;cup.level=0;poseDraw();cupDraw();stream(false);steam(false);pourLabel()};
const describe=()=>$('scene').setAttribute('aria-label',`나무 차판 위 유리 주전자에 ${tea().name}가 ${fmt(st.time)} 우러났고, 백자 찻잔은 ${poured()?'차로 채워져 김이 오릅니다':'비어 있습니다'}. 다과 접시에는 ${S.snacks.filter(s=>st.snacks.includes(s.id)).map(s=>s.name).join(', ')||'아무것도 없습니다'}`);

const pour=()=>{if(pouring)return;cup.level=0;cup.color=brewColor(strength());cupDraw();steam(false);
const done=()=>{pouring=0;pot.p=0;cup.level=1;poseDraw();cupDraw();stream(false);steam(true);pourLabel();describe()};
if(still.matches){done();return}
const id=pouring=performance.now();pourLabel();
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const step=now=>{if(pouring!==id)return;const t=now-id;
if(t<700){pot.p=ease(clamp(t/700,0,1));poseDraw()}
else if(t<2200){pot.p=1;poseDraw();cup.level=ease(clamp((t-700)/1500,0,1));cupDraw();stream(true)}
else if(t<2900){stream(false);cup.level=1;cupDraw();steam(true);pot.p=1-ease((t-2200)/700);poseDraw()}
else{done();return}
requestAnimationFrame(step)};
requestAnimationFrame(step)};

const KEY='shop-ask',form=$('form'),kinds=S.kinds,result=$('result');
const sideCup=(t,w)=>`<svg viewBox="0 0 160 130" width="${w}" role="img" aria-label="${esc(t.name)} 빛이 담긴 잔"><ellipse cx="86" cy="112" rx="68" ry="14" fill="#14284a" opacity=".18"/><ellipse cx="80" cy="106" rx="66" ry="15" fill="#8a5a34"/><ellipse cx="80" cy="103" rx="58" ry="11" fill="#a87347"/><path d="M65 92L63 104Q80 111 97 104L95 92Z" fill="#dce7ea"/><path d="M22 34C22 70 30 90 54 97Q80 105 106 97C130 90 138 70 138 34Z" fill="#f4f9f9" stroke="#8aa7b3" stroke-width="1.5"/><path d="M114 40C116 66 110 84 96 93Q128 88 134 46Z" fill="#b9ced5"/><path d="M31 46Q32 74 48 88" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M34 62C52 72 66 58 82 66S112 76 128 58" stroke="#2c5c93" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="34" rx="58" ry="20" fill="#fff" stroke="#8aa7b3" stroke-width="1.5"/><ellipse cx="80" cy="34" rx="52" ry="16" fill="#dbe8ea"/><ellipse cx="80" cy="37" rx="47" ry="12.5" fill="${t.color[1]}"/><path d="M46 38Q56 46 78 47" stroke="#fff" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/></svg>`;
$('cups').innerHTML=S.teas.map(t=>`<li>${sideCup(t,132)}<div class="cup-text"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p></div><span class="cup-brew">${t.temp}도, ${fmt(t.time)}</span><strong>${won(t.price)}</strong><button type="button" data-see="${t.id}" aria-label="${esc(t.name)} 우려 보기">우려 보기</button></li>`).join('');

const leafShop=S.leafShop.filter(l=>has(S.teas,l.tea)).map(l=>({...l,name:S.teas.find(t=>t.id===l.tea).name}));
$('packs').innerHTML=leafShop.map(l=>`<a href="#ask" data-kind="찻잎 주문" data-line="[찻잎] ${esc(l.name)} ${l.grams}g ${won(l.price)}">${icon(l.tea)}<span><b>${esc(l.name)} ${l.grams}g</b>${won(l.price)}</span><em>주문 문의</em></a>`).join('');

$('homeTeas').innerHTML=S.teas.map(t=>`<button type="button" data-home="${t.id}" aria-pressed="false">${esc(t.name)}</button>`).join('');
$('steps').innerHTML=S.home.steps.map(x=>`<li>${esc(x)}</li>`).join('');
const MIN=60,MAX=600;
let timer={tea:'',total:MIN,left:MIN,end:0,id:0};
$('dial').innerHTML=`<svg viewBox="0 0 320 320" role="img" aria-label="우림 시계"><circle cx="166" cy="170" r="146" fill="#050a1c" opacity=".35"/><circle cx="160" cy="160" r="148" fill="#b98a52"/><circle cx="160" cy="160" r="136" fill="#f6efdd"/><g stroke="#1d2f5e">${[...Array(60)].map((_,i)=>`<path d="M160 32V${i%5?39:46}" stroke-width="${i%5?1.2:3}" transform="rotate(${i*6} 160 160)"/>`).join('')}</g><circle cx="160" cy="160" r="106" fill="none" stroke="#e2d6b8" stroke-width="12"/><circle id="ring" cx="160" cy="160" r="106" fill="none" stroke="#c4561f" stroke-width="12" stroke-linecap="round" transform="rotate(-90 160 160)" stroke-dasharray="666 666"/><g id="hand"><path d="M160 160V62" stroke="#1d2f5e" stroke-width="5" stroke-linecap="round"/></g><circle cx="160" cy="160" r="9" fill="#1d2f5e"/><rect x="104" y="188" width="112" height="44" rx="8" fill="#1d2f5e"/><text id="digits" x="160" y="219" text-anchor="middle" font-size="28" font-weight="700" fill="#f6efdd" font-family="Hahmlet, 'Malgun Gothic', serif">1:00</text></svg>`;
const drawTimer=()=>{const l=Math.ceil(timer.left),f=timer.total?timer.left/timer.total:0;
$('digits').textContent=`${Math.floor(l/60)}:${String(l%60).padStart(2,'0')}`;
$('ring').setAttribute('stroke-dasharray',`${(666*f).toFixed(1)} 666`);$('ring').setAttribute('opacity',f>0?1:0);
$('hand').setAttribute('transform',`rotate(${((timer.total-timer.left)%60*6).toFixed(1)} 160 160)`);
$('run').textContent=timer.id?'잠깐 멈춤':timer.left<timer.total&&timer.left>0?'이어서':'시작'};
const halt=()=>{clearInterval(timer.id);timer.id=0};
const setTimer=s=>{halt();timer.total=timer.left=clamp(s,MIN,MAX);$('timerSay').textContent='';drawTimer()};
const tick=()=>{timer.left=Math.max(0,(timer.end-Date.now())/1000);if(!timer.left){halt();$('timerSay').textContent='다 우러났습니다. 마지막 방울까지 따라 주세요.'}drawTimer()};
$('run').addEventListener('click',()=>{if(timer.id){tick();halt()}else{if(!timer.left)timer.left=timer.total;$('timerSay').textContent='';timer.end=Date.now()+timer.left*1000;timer.id=setInterval(tick,200)}drawTimer()});
$('stop').addEventListener('click',()=>setTimer(timer.total));
$('minus10').addEventListener('click',()=>setTimer(timer.total-10));
$('plus10').addEventListener('click',()=>setTimer(timer.total+10));
$('again').addEventListener('click',()=>setTimer(tea().time+S.home.again));
const homeSync=()=>{const t=tea();
document.querySelectorAll('[data-home]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.home===t.id));
$('facts').innerHTML=[['물 온도',t.temp+'도'],['시간',fmt(t.time)],['잎',t.grams+'g'],['물',t.ml+'ml']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
if(timer.tea!==t.id){timer.tea=t.id;setTimer(t.time)}};

const bigPlate=s=>`<svg viewBox="0 0 320 220" aria-hidden="true"><ellipse cx="172" cy="150" rx="140" ry="52" fill="#2b1204" opacity=".25"/><path d="M28 108Q40 184 160 188Q280 184 292 108Z" fill="#4a2a16"/><ellipse cx="160" cy="108" rx="132" ry="62" fill="#8a5a34"/><ellipse cx="160" cy="110" rx="114" ry="50" fill="#6a4022"/><path d="M40 100Q62 52 140 48" stroke="#ffe2b8" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/><g transform="translate(160 106) scale(1.9) translate(-4 -2)">${s.id==='yakgwa'?artOf(s.id)(-20,-7)+artOf(s.id)(20,7):artOf(s.id)(-20,-10)+artOf(s.id)(24,-6)+artOf(s.id)(0,12)}</g></svg>`;
$('plates').innerHTML=S.snacks.map(s=>`<article>${bigPlate(s)}<h3>${esc(s.name)}</h3><p>${esc(s.text)} ${esc(s.count)}.</p><strong>${won(s.price)}</strong><button type="button" data-plate="${s.id}" aria-pressed="false"></button></article>`).join('');

$('seatList').innerHTML=S.seats.map(s=>`<button type="button" data-room="${s.id}" aria-pressed="false">${s.image?`<img src="${esc(s.image)}" alt="">`:''}<b>${esc(s.name)}</b><span>${esc(s.text)}</span><small></small></button>`).join('');
$('seatList').querySelectorAll('img').forEach(i=>i.addEventListener('error',()=>i.remove()));
const person=(x,y)=>`<circle cx="${x+3}" cy="${y+4}" r="17" fill="#1a0400" opacity=".22"/><circle cx="${x}" cy="${y}" r="17" fill="#e7b75c" stroke="#7a4a14" stroke-width="2"/><circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#7a4a14" stroke-width="1.5" opacity=".6"/>`;
const cupTop=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#f7fbfb" stroke="#8aa7b3"/><circle cx="${x}" cy="${y}" r="5" fill="#b9cf55"/>`;
const floorZone=(id,x,y,w,h,label,body)=>has(S.seats,id)?`<g data-zone="${id}"><rect class="zone" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${body}<rect x="${x+12}" y="${y+12}" width="96" height="32" rx="6" fill="#3a0f28"/><text x="${x+60}" y="${y+34}" text-anchor="middle" font-size="18" font-weight="700" fill="#fbeee2">${esc(S.seats.find(s=>s.id===id).name)}</text></g>`:'';
$('floor').innerHTML=`<svg viewBox="0 0 640 520" role="img" aria-label="찻집을 위에서 본 평면도. 창가, 좌식 방, 마당"><rect x="14" y="18" width="626" height="502" fill="#1a0010" opacity=".3"/><rect width="626" height="502" fill="#d9c7a3"/>
${floorZone('window',16,16,290,180,'',`<g stroke="#b79a6c" stroke-width="2">${[...Array(9)].map((_,i)=>`<path d="M16 ${36+i*18}H306"/>`).join('')}</g><rect x="60" y="16" width="220" height="12" fill="#8fc0cd"/><rect x="66" y="66" width="222" height="44" rx="5" fill="#8a5a34"/><path d="M72 74H282" stroke="#ffe2b8" opacity=".6" stroke-width="3"/>${cupTop(126,88)}${cupTop(230,88)}${person(126,140)}${person(230,140)}`)}
${floorZone('room',320,16,290,290,'',`<rect x="330" y="26" width="270" height="270" fill="#e8cf8e"/><g stroke="#c9a85c" stroke-width="1.5">${[...Array(16)].map((_,i)=>`<path d="M330 ${43+i*16}H600"/>`).join('')}</g><path d="M465 26V296" stroke="#7a4a14" stroke-width="3"/>${[[410,120],[465,108],[520,120],[410,236],[465,248],[520,236]].map(([x,y])=>`<rect x="${x-24}" y="${y-24}" width="48" height="48" rx="12" fill="#7c2f56"/>${person(x,y)}`).join('')}<rect x="380" y="146" width="170" height="64" rx="8" fill="#6a4022"/>${cupTop(412,166)}${cupTop(465,166)}${cupTop(518,166)}${cupTop(412,192)}${cupTop(465,192)}${cupTop(518,192)}`)}
${floorZone('yard',16,210,290,276,'',`<g fill="#a9987c">${[...Array(90)].map((_,i)=>`<circle cx="${(30+rnd(i)*262).toFixed(0)}" cy="${(224+rnd(i+200)*248).toFixed(0)}" r="${(2+rnd(i+400)*3).toFixed(1)}"/>`).join('')}</g><rect x="62" y="292" width="190" height="130" fill="#a87347"/><g stroke="#7a4a22" stroke-width="2">${[...Array(7)].map((_,i)=>`<path d="M62 ${308+i*16}H252"/>`).join('')}</g><rect x="122" y="334" width="70" height="46" rx="6" fill="#5d3719"/>${cupTop(142,357)}${cupTop(172,357)}${person(96,330)}${person(96,388)}${person(218,330)}${person(218,388)}<circle cx="266" cy="250" r="30" fill="#4f7a3a"/><circle cx="252" cy="238" r="18" fill="#6d9a4a"/>`)}
<g><rect x="320" y="320" width="290" height="166" fill="#cbb58c"/><rect x="346" y="346" width="190" height="52" rx="6" fill="#5d3719"/><circle cx="378" cy="372" r="15" fill="#f4f9f9"/><circle cx="424" cy="372" r="11" fill="#e3eef0"/><circle cx="462" cy="372" r="11" fill="#e3eef0"/><text x="465" y="438" text-anchor="middle" font-size="18" font-weight="700" fill="#3a2208">차 내는 곳</text><path d="M556 486H606" stroke="#d9c7a3" stroke-width="10"/><text x="575" y="468" text-anchor="middle" font-size="16" font-weight="700" fill="#3a2208">문</text></g>
<path d="M313 16V486M16 203H313M313 316H610" stroke="#5d3719" stroke-width="8" fill="none"/><rect x="4" y="4" width="618" height="494" fill="none" stroke="#3a1d0c" stroke-width="10"/></svg>`;

$('classList').innerHTML=S.classes.map(c=>`<article><div class="when"><b>${esc(c.day)}</b><span>${span(c.minutes)}, ${c.seats}명까지</span></div><div class="what"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div><div class="how"><strong>${won(c.price)}</strong><a class="go" href="#ask" data-kind="찻자리 수업" data-line="[수업] ${esc(c.title)}, ${esc(c.day)}">수업 문의</a></div></article>`).join('');

const ownerDraw=`<svg viewBox="0 0 440 460" role="img" aria-label="${esc(S.owner.role)}이 주전자로 차를 따르는 그림"><rect width="440" height="460" fill="#e8d8b4"/><g stroke="#7a4a22" stroke-width="7" fill="none"><rect x="30" y="30" width="200" height="220" fill="#f8efd6"/><path d="M96 30V250M164 30V250M30 104H230M30 176H230"/></g>
<ellipse cx="290" cy="392" rx="140" ry="20" fill="#2b1204" opacity=".2"/><path d="M188 400C186 290 214 232 284 232S384 290 384 400Z" fill="#7c2f56"/><path d="M244 262L284 300L324 262L338 400H232Z" fill="#f2e9d6"/><path d="M244 262L284 300L324 262" stroke="#b99f74" stroke-width="3" fill="none"/>
<path d="M266 206H304V242Q285 258 266 242Z" fill="#dfa778"/><circle cx="285" cy="168" r="56" fill="#efbd8e"/><path d="M228 176C214 106 258 90 290 96C336 92 358 132 342 186C336 150 322 140 310 132C290 152 254 156 236 148C232 156 230 164 228 176Z" fill="#2c1a12"/><circle cx="342" cy="112" r="26" fill="#2c1a12"/><path d="M322 96L372 82" stroke="#c99a55" stroke-width="6" stroke-linecap="round"/><path d="M256 176q9 8 18 0M298 176q9 8 18 0" stroke="#2c1a12" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M272 200q14 11 28 0" stroke="#8a3d2a" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="250" cy="192" r="9" fill="#e58f70" opacity=".55"/><circle cx="320" cy="192" r="9" fill="#e58f70" opacity=".55"/>
<path d="M214 290Q156 318 160 336" stroke="#7c2f56" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M360 296Q372 360 300 374" stroke="#6a2449" stroke-width="34" fill="none" stroke-linecap="round"/>
<g transform="rotate(-22 150 320)"><path d="M106 310C106 368 196 368 196 310Q196 286 151 286T106 310Z" fill="#f4f9f9" stroke="#8aa7b3" stroke-width="2"/><path d="M110 318L70 296L76 286L114 300Z" fill="#f4f9f9" stroke="#8aa7b3" stroke-width="2"/><path d="M194 306C230 300 228 350 188 346" stroke="#dce7ea" stroke-width="10" fill="none"/><ellipse cx="151" cy="290" rx="34" ry="9" fill="#dce7ea"/><circle cx="151" cy="278" r="8" fill="#8a5a34"/></g><circle cx="190" cy="340" r="17" fill="#efbd8e"/><circle cx="296" cy="376" r="16" fill="#efbd8e"/>
<path d="M75 312Q60 340 66 386" stroke="#c28733" stroke-width="6" fill="none" stroke-linecap="round"/><rect y="400" width="440" height="60" fill="#8a5a34"/><path d="M0 402H440" stroke="#ffe2b8" stroke-width="3" opacity=".6"/><ellipse cx="68" cy="414" rx="46" ry="10" fill="#2b1204" opacity=".3"/><path d="M28 382C30 414 50 414 68 414S106 414 108 382Z" fill="#f4f9f9"/><ellipse cx="68" cy="382" rx="40" ry="12" fill="#fff" stroke="#8aa7b3"/><ellipse cx="68" cy="384" rx="32" ry="8" fill="#e0b243"/></svg>`;
const O=S.owner;
$('ownerArt').innerHTML=O.image?`<img src="${esc(O.image)}" alt="${esc(O.role)} ${esc(O.name)}">`:ownerDraw;
const oi=$('ownerArt').querySelector('img');if(oi)oi.addEventListener('error',()=>$('ownerArt').innerHTML=ownerDraw);
$('ownerBio').innerHTML=`<h2>${esc(O.role)}</h2><h3>${esc(O.name)}</h3><p>${esc(O.bio)}</p>`;

$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
$('front').innerHTML=`<svg viewBox="0 0 560 460" role="img" aria-label="기와를 얹은 나무 대문과 간판"><ellipse cx="290" cy="424" rx="260" ry="18" fill="#000" opacity=".35"/><rect x="20" y="180" width="520" height="240" fill="#c9b594"/><g stroke="#a38d69" stroke-width="3" fill="none">${[0,1,2,3,4].map(r=>`<path d="M20 ${228+r*48}H540"/>${[0,1,2,3,4,5,6].map(c=>`<path d="M${60+c*78+(r%2)*38} ${180+r*48}v48"/>`).join('')}`).join('')}</g><rect x="150" y="150" width="260" height="270" fill="#4a2a16"/><rect x="168" y="190" width="224" height="230" fill="#f2c56a"/><path d="M168 190H262V420H168Z" fill="#8a5a34"/><path d="M340 190H392V420H340Z" fill="#7a4e2c"/><g stroke="#3f2412" stroke-width="3"><path d="M190 190V420M214 190V420M238 190V420M366 190V420"/></g><circle cx="250" cy="310" r="8" fill="none" stroke="#e7c069" stroke-width="3"/>
<path d="M60 150Q110 96 160 84H400Q450 96 500 150Q400 132 280 132T60 150Z" fill="#28343d"/><g stroke="#56707e" stroke-width="7" fill="none">${[...Array(15)].map((_,i)=>`<path d="M${136+i*20} 88Q${132+i*20.6} 112 ${124+i*22} 136"/>`).join('')}</g><path d="M150 82Q280 66 410 82" stroke="#1a242b" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="196" y="140" width="168" height="44" rx="4" fill="#f6efdd" stroke="#3f2412" stroke-width="5"/><text x="280" y="171" text-anchor="middle" font-size="${Math.min(28,150/Math.max(S.name.length,1))}" font-weight="700" fill="#2b1204" font-family="Hahmlet, 'Malgun Gothic', serif">${esc(S.name)}</text>
<path d="M440 196V222" stroke="#3f2412" stroke-width="4"/><ellipse cx="440" cy="254" rx="26" ry="34" fill="#c43d2c"/><path d="M420 232Q440 222 460 232M416 254H464M420 276Q440 286 460 276" stroke="#f0a08c" stroke-width="2" fill="none"/><path d="M70 420C66 350 90 330 100 300C112 340 132 350 126 420Z" fill="#46663a"/><path d="M98 420V330" stroke="#2f4a24" stroke-width="4"/></svg>`;

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${esc(k)}"${i?'':' checked'}>${esc(k)}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const order=()=>{const t=tea(),sel=S.snacks.filter(s=>st.snacks.includes(s.id)),seat=seatOf();
return {t,sel,seat,sum:t.price*st.people+sel.reduce((a,s)=>a+s.price,0)+seat.price,mins:seat.minutes+sel.length*S.snackMinutes,snack:sel.map(s=>s.name).join(', ')||'없음'}};
const summary=()=>{const o=order();return `[찻자리] ${o.t.name} ${fmt(st.time)} ${st.temp}도 / 다과 ${o.snack} / ${st.people}명 ${o.seat.name} / 합계 ${won(o.sum)}`};
const putLine=(tag,line)=>{const ta=$('f-text'),lines=ta.value.split('\n').filter(x=>!new RegExp(`^\\[(${tag})\\]`).test(x)),rest=lines.join('\n').replace(/\n{3,}/g,'\n\n').replace(/^\n+|\n+$/g,'');
if(tag==='찻자리'){ta.value=rest?`${line}\n\n${rest}`:line}else{const all=rest.split('\n'),at=all.findIndex(x=>x.startsWith('[찻자리]'));all.splice(at+1,0,...(at<0?[line]:['',line]));ta.value=all.join('\n').replace(/\n+$/,'')}save()};
const syncText=()=>putLine('찻자리',summary());
const clearExtra=()=>{const ta=$('f-text');ta.value=ta.value.replace(/^\[(수업|찻잎)\][^\n]*\n*/gm,'').replace(/\n+$/,'');save()};
const fill=()=>{const o=order();
$('f-tea').value=o.t.name;$('f-brew').value=`${fmt(st.time)}, ${st.temp}도`;$('f-snack').value=o.snack;$('f-people').value=st.people+'명';$('f-seat').value=o.seat.name;$('f-won').value=won(o.sum);
$('slip').innerHTML=`<strong>${won(o.sum)}</strong><p>${esc(o.t.name)} ${fmt(st.time)}, ${st.temp}도<br>다과: ${esc(o.snack)}<br>${st.people}명, ${esc(o.seat.name)}<br>머무는 시간 약 ${span(o.mins)}</p>`};

let note='';
const render=()=>{const t=tea(),f=(t.time-S.brew.min)/(S.brew.max-S.brew.min),e=strength();
document.querySelectorAll('[data-tea]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tea===st.tea));
document.querySelectorAll('[data-temp]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.temp===st.temp));
document.querySelectorAll('[data-snack]').forEach(b=>b.setAttribute('aria-pressed',st.snacks.includes(b.dataset.snack)));
if(st.people>seatOf().max){const was=seatOf(),s=S.seats.filter(x=>x.max>=st.people).sort((a,b)=>a.price-b.price)[0];if(s){st.seat=s.id;note=`${was.name} 자리는 ${was.max}명까지라 ${s.name} 자리로 옮겼습니다.`}else{st.people=was.max;note=`${was.name} 자리는 ${was.max}명까지입니다.`}}
$('seatNote').textContent=$('seatNote2').textContent=note;
document.querySelectorAll('[data-room]').forEach(b=>{const s=S.seats.find(x=>x.id===b.dataset.room),full=st.people>s.max;b.disabled=full;b.setAttribute('aria-pressed',s.id===st.seat);b.querySelector('small').textContent=(full?`${s.max}명까지라 지금 인원은 앉을 수 없습니다`:`${s.max}명까지`)+(s.price?`, 방 값 ${won(s.price)}`:'')});
document.querySelectorAll('[data-zone]').forEach(g=>g.classList.toggle('on',g.dataset.zone===st.seat));
document.querySelectorAll('[data-plate]').forEach(b=>{const on=st.snacks.includes(b.dataset.plate);b.setAttribute('aria-pressed',on);b.textContent=on?'상에서 내리기':'상에 올리기'});
document.querySelectorAll('[data-seat]').forEach(b=>{const s=S.seats.find(x=>x.id===b.dataset.seat),full=st.people>s.max;b.disabled=full;b.setAttribute('aria-pressed',s.id===st.seat);b.querySelector('small').textContent=full?`${s.max}명까지`:s.price?'+'+s.price.toLocaleString('ko-KR'):`${s.max}명까지`});
$('timeOut').textContent=fmt(st.time);$('idealOut').textContent=`${t.name}는 ${t.temp}도에 ${fmt(t.time)}`;
range.setAttribute('aria-valuetext',fmt(st.time));range.style.setProperty('--p',(st.time-S.brew.min)/(S.brew.max-S.brew.min)*100+'%');$('mark').style.setProperty('--f',clamp(f,0,1));
$('teaName').textContent=t.name+' '+won(t.price);
$('verdict').textContent=$('say').textContent=e<.7?t.weak:e<=1.3?t.good:t.strong;
drawTaste();
$('count').textContent=st.people+'명';$('less').disabled=st.people<=S.people.min;$('plus').disabled=st.people>=S.people.max;
const sel=S.snacks.filter(s=>st.snacks.includes(s.id)),seat=seatOf();
const sum=t.price*st.people+sel.reduce((a,s)=>a+s.price,0)+seat.price,mins=seat.minutes+sel.length*S.snackMinutes;
$('total').textContent=won(sum);$('stay').textContent=`머무는 시간 약 ${span(mins)}`;
fill();homeSync();paintPot();describe();savePlan()};

const frame=()=>{const n=narrow.matches;const m=!n&&middle.matches;svg.setAttribute('viewBox',n?'250 90 780 520':m?'10 90 1000 500':'0 0 1360 736');svg.setAttribute('preserveAspectRatio',m?'xMidYMax meet':'xMidYMid meet');$('vase').setAttribute('transform',n?'translate(791 250) scale(.74) translate(-791 -250)':'');$('plate').setAttribute('transform',n?'translate(410 548) scale(.84) translate(-160 -456)':'')};

const act=fn=>{touched=true;note='';fn();render();syncText()};
const pickTea=id=>{if(id===st.tea)return;act(()=>{st.tea=id;emptyCup();buildLeaves(true)})};
const toggleSnack=i=>act(()=>{st.snacks=st.snacks.includes(i)?st.snacks.filter(x=>x!==i):[...st.snacks,i];$('plate').innerHTML=plateSvg()});
const pickSeat=id=>{const s=S.seats.find(x=>x.id===id);if(s&&st.people<=s.max)act(()=>st.seat=id)};
$('teas').addEventListener('click',e=>{const b=e.target.closest('[data-tea]');if(b)pickTea(b.dataset.tea)});
$('homeTeas').addEventListener('click',e=>{const b=e.target.closest('[data-home]');if(b)pickTea(b.dataset.home)});
$('cups').addEventListener('click',e=>{const b=e.target.closest('[data-see]');if(b){pickTea(b.dataset.see);$('top').scrollIntoView();document.querySelector(`[data-tea="${b.dataset.see}"]`).focus({preventScroll:true})}});
$('plates').addEventListener('click',e=>{const b=e.target.closest('[data-plate]');if(b)toggleSnack(b.dataset.plate)});
$('seatList').addEventListener('click',e=>{const b=e.target.closest('[data-room]');if(b)pickSeat(b.dataset.room)});
$('floor').addEventListener('click',e=>{const g=e.target.closest('[data-zone]');if(g)pickSeat(g.dataset.zone)});
range.addEventListener('input',()=>act(()=>st.time=+range.value));
$('temps').addEventListener('click',e=>{const b=e.target.closest('[data-temp]');if(b)act(()=>st.temp=+b.dataset.temp)});
$('pour').addEventListener('click',()=>{pour();describe()});
$('snacks').addEventListener('click',e=>{const b=e.target.closest('[data-snack]');if(b)toggleSnack(b.dataset.snack)});
$('seats').addEventListener('click',e=>{const b=e.target.closest('[data-seat]');if(b)pickSeat(b.dataset.seat)});
$('less').addEventListener('click',()=>act(()=>st.people=Math.max(S.people.min,st.people-1)));
$('plus').addEventListener('click',()=>act(()=>st.people=Math.min(S.people.max,st.people+1)));
narrow.addEventListener('change',frame);middle.addEventListener('change',frame);

const paint=id=>{const t=S.themes.find(x=>x.id===id)||S.themes[0];st.theme=t.id;document.body.dataset.d=t.id;
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===t.id));savePlan()};
$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b){touched=true;paint(b.dataset.theme)}});
window.paintShop=paint;

try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}

paint(st.theme);frame();buildLeaves(false);$('plate').innerHTML=plateSvg();poseDraw();cupDraw();render();pourLabel();if(touched)syncText();
form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);touched=true;syncText();const line=a.dataset.line;if(line)putLine('수업|찻잎',line);else clearExtra();savePlan()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});
}
