{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmtMin=m=>{const h=Math.floor(m/60),r=m%60;return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`};
const v=n=>`style="fill:var(${n})"`;
const sv=n=>`style="stroke:var(${n})"`;

const CARS={
light:{rear:968,bp:[485,287,1,0],lp:[420,279,0,-1],wp:[538,202,-.87,-.49],vb:[350,100,660,420],xf:478,xr:882,r:55,ar:66,
body:'M392 372C378 352 378 312 392 294C408 276 448 262 502 254L558 154C566 138 582 132 602 132H916C944 132 958 144 964 166L978 262C986 292 986 348 972 372',
front:392,cowl:[506,254],top:[564,150],
glass:'M572 248L614 158Q620 148 634 148H738V248Z',glass2:'M754 148H904Q934 148 940 172L950 244Q950 248 944 248H754Z',
ws:'M510 252L566 152L600 150L556 250Z',head:'M392 294Q404 282 432 278L436 304Q412 310 388 310Z',tail:'M966 196Q978 230 978 268L962 268Q958 230 956 196Z',
beam:[392,296],bat:[446,276,.56],doors:'M560 256L556 362M746 250V364M938 250Q944 300 930 322',handle:[[700,272],[890,272]],mirror:[556,240],pins:{}},
sedan:{rear:1116,bp:[255,340,-1,0],lp:[288,277,-.2,-1],wp:[578,205,-.8,-.6],vb:[170,108,996,412],xf:404,xr:952,r:63,ar:76,
body:'M242 372C226 356 226 314 242 294C262 274 390 260 516 248L620 172C652 148 700 144 764 146C832 148 868 160 900 182L978 240C1044 244 1102 250 1118 268C1134 290 1136 346 1122 372',
front:242,cowl:[520,247],top:[640,162],
glass:'M590 244L664 172Q688 160 758 160V244Z',glass2:'M776 160Q846 160 888 188L950 236Q958 244 944 244H776Z',
ws:'M522 246L634 164L668 160L578 244Z',head:'M240 296Q262 280 312 274L314 298Q276 310 232 312Z',tail:'M1076 256Q1120 260 1126 288L1088 292Q1074 274 1076 256Z',
beam:[240,298],bat:[262,320,.8],doors:'M556 254L548 362M768 250V364M958 250Q952 296 916 312',handle:[[724,268],[906,266]],mirror:[572,236],pins:{}},
suv:{rear:1112,bp:[261,326,-1,0],lp:[294,253,-.1,-1],wp:[550,181,-.8,-.6],vb:[176,84,984,436],xf:408,xr:944,r:72,ar:87,
body:'M250 372C234 352 234 292 248 270C266 248 390 236 506 230L580 138C592 122 610 118 640 118H1000C1052 118 1074 130 1088 158L1116 236C1134 270 1134 340 1118 372',
front:250,cowl:[510,230],top:[590,134],
glass:'M578 224L636 144Q646 134 664 134H786V224Z',glass2:'M804 134H960Q970 134 972 144V224H804ZM990 134Q1052 134 1066 150L1096 216Q1100 224 1088 224H990Z',
ws:'M514 228L586 134L622 132L566 226Z',head:'M246 272Q270 254 326 250L326 278Q290 286 240 290Z',tail:'M1100 214Q1124 250 1126 296L1108 296Q1100 250 1090 214Z',
beam:[246,272],bat:[264,310,.8],doors:'M556 236L548 362M794 232V364M982 232V292Q970 300 952 300',handle:[[744,250],[926,250]],mirror:[562,220],pins:{}}
};
const SILL=372,COL=680;

const pin=(p,x,y,dx=0,dy=0)=>`<g class="pin pin-${p}" data-part="${p}" data-at="${x} ${y} ${dx} ${dy}" transform="translate(${x} ${y})"><g class="ps"><circle r="17"/><path class="pl" d="M-7 0H7M0-7V7"/><path class="ck" d="M-8 0L-2 6 8-6"/></g></g>`;

const wheel=(cx,cy,r,brake)=>{
const rim=r*.64,c=2*Math.PI*(r-5),seg=c/34;
const spokes=(fill)=>[0,72,144,216,288].map(a=>`<path d="M${-r*.07} ${-r*.12}L${-r*.12} ${-rim*.86}Q0 ${-rim*.94} ${r*.12} ${-rim*.86}L${r*.07} ${-r*.12}Z" transform="rotate(${a})" fill="${fill}"/>`).join('');
return `<g transform="translate(${cx} ${cy})">
<g class="o-tire"><circle r="${r}" fill="#47403a"/><circle r="${r-2}" fill="none" stroke="#6a6058" stroke-width="3" stroke-dasharray="${seg*.3} ${seg*2.2}"/><circle r="${(r+rim)/2}" fill="none" stroke="#5a524a" stroke-width="3"/>
<g fill="none" stroke="#a39485" stroke-width="2.4" stroke-linecap="round"><path d="M${-r*.9} ${-r*.1}l9 5-4 7 8 6"/><path d="M${r*.45} ${-r*.76}l-3 9 8 5-2 8"/><path d="M${-r*.2} ${r*.88}l5-9-7-6"/><path d="M${r*.8} ${r*.35}l-10 1-3 8"/></g>
<circle r="${rim}" fill="#968c7e"/>${spokes('#736a5e')}<circle r="${rim}" fill="none" stroke="#5f574d" stroke-width="4"/><circle r="${r*.14}" fill="#6b5f50"/><g fill="#8a5a2e"><circle cx="${rim*.5}" cy="${rim*.45}" r="${r*.08}"/><circle cx="${-rim*.55}" cy="${-rim*.2}" r="${r*.05}"/><circle cx="${rim*.1}" cy="${-rim*.6}" r="${r*.045}"/></g></g>
<g class="n-tire"><circle r="${r}" fill="#111315"/><circle r="${r-5}" fill="none" stroke="#3d4246" stroke-width="10" stroke-dasharray="${seg*.58} ${seg*.42}"/><circle r="${r-11}" fill="none" stroke="#000" stroke-width="3"/><circle r="${(r+rim)/2-3}" fill="#1b1e21" stroke="#41474c" stroke-width="2"/>
<circle r="${rim}" fill="url(#alloy)"/><circle r="${rim*.86}" fill="#2a2f33"/>${spokes('url(#alloy)')}<circle r="${rim}" fill="none" stroke="#f6f8f9" stroke-width="4"/><circle r="${r*.17}" fill="#d9dee1" stroke="#6c757b" stroke-width="2"/><g fill="#5b6368">${[0,72,144,216,288].map(a=>`<circle cy="${-r*.1}" r="${r*.028}" transform="rotate(${a+36})"/>`).join('')}</g><path d="M${-r*.78} ${-r*.34}A${r*.85} ${r*.85} 0 0 1 ${-r*.2} ${-r*.83}" fill="none" stroke="#fff" opacity=".35" stroke-width="4" stroke-linecap="round"/></g>
${brake?`<g class="n-brake"><circle r="${rim+3}" fill="#171b1e"/><circle r="${rim-3}" fill="url(#alloy)"/><circle r="${rim*.66}" fill="none" stroke="#8d969c" stroke-width="2"/><g fill="#3d454a">${Array.from({length:12},(_,i)=>`<circle cy="${-rim*.77}" r="${r*.035}" transform="rotate(${i*30})"/>`).join('')}</g><circle r="${rim*.36}" fill="#5c656b"/><circle r="${rim*.15}" fill="#c9cfd3"/><path d="M${rim*.2} ${-rim*.98}A${rim} ${rim} 0 0 1 ${rim*.98} ${rim*.2}L${rim*.58} ${rim*.12}A${rim*.6} ${rim*.6} 0 0 0 ${rim*.12} ${-rim*.58}Z" fill="#d6291e" stroke="#fff" stroke-width="3"/><circle r="${rim+5}" fill="none" style="stroke:var(--mark)" stroke-width="5"/></g>`:''}
</g>`};

const xray=(x,y,w,h)=>`<rect x="${x-7}" y="${y-7}" width="${w+14}" height="${h+14}" rx="10" fill="#101619" style="stroke:var(--mark)" stroke-width="4"/>`;
const battery=(x,y,k)=>`<g data-part="battery" transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})"><g class="o-battery"><rect x="${x-7}" y="${y-7}" width="76" height="54" rx="10" fill="#2a3034" stroke="#e8e4da" stroke-width="3" stroke-dasharray="7 5"/><rect x="${x+2}" y="${y+7}" width="58" height="33" rx="4" fill="#77725f"/><rect x="${x+2}" y="${y+7}" width="58" height="9" fill="#a39e8b"/><rect x="${x+8}" y="${y}" width="10" height="8" fill="#8d5a48"/><rect x="${x+43}" y="${y}" width="10" height="8" fill="#8f938f"/><path d="M${x+10} ${y+28}h10m-5-5v10M${x+42} ${y+28}h10" stroke="#d8d4c6" stroke-width="3"/><g fill="#cfe6d8"><circle cx="${x+11}" cy="${y+7}" r="6"/><circle cx="${x+18}" cy="${y+10}" r="4"/><circle cx="${x+6}" cy="${y+12}" r="3"/></g></g><g class="n-battery">${xray(x,y,62,40)}<rect x="${x+2}" y="${y+7}" width="58" height="33" rx="4" fill="#2c6fb0"/><rect x="${x+2}" y="${y+7}" width="58" height="9" fill="#d9e4ee"/><rect x="${x+8}" y="${y}" width="10" height="8" fill="#d6453a"/><rect x="${x+43}" y="${y}" width="10" height="8" fill="#c9ced2"/><path d="M${x+10} ${y+28}h10m-5-5v10M${x+42} ${y+28}h10" stroke="#fff" stroke-width="3"/><path d="M${x+34} ${y+18}l-8 13h6l-3 9 10-13h-6z" fill="#ffd23f"/></g></g>`;

const car=k=>{
const c=CARS[k],{xf,xr,r,ar}=c,wy=SILL+4,pf=xf+ar+30,pr=xr-ar-30,[bx,by]=c.beam;
const d=`${c.body}H${xr+ar}A${ar} ${ar} 0 0 0 ${xr-ar} ${SILL}H${xf+ar}A${ar} ${ar} 0 0 0 ${xf-ar} ${SILL}Z`;
const ox=pf+24;
const [ax,ay]=c.cowl,[tx,ty]=c.top,br=r*.64+7,bd=.707;
const wsBox=c.ws;
return `
<ellipse cx="${(xf+xr)/2}" cy="506" rx="${(xr-xf)/2+150}" ry="20" fill="#000" opacity=".3" filter="url(#soft)"/>
<g><rect x="${COL-26}" y="66" width="52" height="432" rx="6" style="fill:var(--lift)"/><rect x="${COL+8}" y="66" width="18" height="432" style="fill:var(--lift-lo)"/><rect x="${COL-9}" y="74" width="12" height="418" fill="#111" opacity=".5"/><rect x="${COL-34}" y="56" width="68" height="16" rx="4" style="fill:var(--lift-lo)"/><path d="M${COL-58} 498H${COL+58}L${COL+68} 512H${COL-68}Z" style="fill:var(--lift-lo)"/><g fill="#1a1d1f"><circle cx="${COL-48}" cy="505" r="3.5"/><circle cx="${COL+48}" cy="505" r="3.5"/></g></g>
<g fill="none" stroke-linejoin="round"><path d="M${pf+60} 380H${xr-ar-4}L${xr-ar+30} 368M${c.rear-34} 377h36" stroke="#4a4f52" stroke-width="11"/><path d="M${pf+60} 377H${xr-ar-4}" stroke="#aab1b5" stroke-width="3"/></g>
<rect x="${COL+44}" y="372" width="${Math.max(40,pr-COL-62)}" height="24" rx="12" fill="#6d7478"/><path d="M${COL+52} 377H${pr-26}" stroke="#c3c9cc" stroke-width="3" stroke-linecap="round"/>
<g data-part="oil"><path d="M${ox} 368H${ox+84}L${ox+74} 396Q${ox+70} 400 ${ox+62} 400H${ox+22}Q${ox+14} 400 ${ox+10} 396Z" fill="#8b9398"/><g class="o-oil"><path d="M${ox+10} 376H${ox+74}L${ox+68} 394H${ox+16}Z" fill="#0d0b09"/><path d="M${ox+18} 370q8 16 2 28M${ox+60} 368q-4 18 6 28" stroke="#141009" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${ox+42} 400q-9 16 0 22q9-6 0-22z" fill="#0d0b09"/><ellipse cx="${ox+42}" cy="456" rx="5" ry="8" fill="#0d0b09"/><ellipse cx="${ox+44}" cy="508" rx="44" ry="7" fill="#0d0b09" opacity=".75"/></g>
<g class="n-oil"><rect x="${ox+10}" y="374" width="64" height="22" rx="5" fill="#f2a814" stroke="#fff" stroke-width="3"/><path d="M${ox+16} 381q14-6 28 0t24-1" stroke="#ffe390" stroke-width="4" fill="none"/><path d="M${ox-4} 362H${ox+88}L${ox+76} 402Q${ox+72} 408 ${ox+62} 408H${ox+22}Q${ox+12} 408 ${ox+8} 402Z" fill="none" style="stroke:var(--mark)" stroke-width="4"/></g><rect x="${ox+36}" y="398" width="12" height="6" rx="2" fill="#4a5054"/></g>
<path d="${d}" fill="url(#paint)" stroke="#1b1f22" stroke-width="2.5" stroke-linejoin="round"/>
<clipPath id="bodyclip"><path d="${d}"/></clipPath>
<g clip-path="url(#bodyclip)"><rect x="200" y="${SILL-30}" width="960" height="34" fill="#23282b"/><rect x="200" y="${SILL-30}" width="960" height="4" fill="#fff" opacity=".22"/><path d="M230 ${ay+34}Q640 ${ay+6} 1140 ${ay+22}" stroke="#fff" stroke-width="9" opacity=".45" fill="none"/><path d="M230 ${ay+70}Q660 ${ay+56} 1140 ${ay+66}" stroke="#000" stroke-width="12" opacity=".13" fill="none"/></g>
<g fill="none" stroke="#14181b" stroke-width="9" opacity=".9"><path d="M${xf+ar} ${SILL}A${ar} ${ar} 0 0 0 ${xf-ar} ${SILL}M${xr+ar} ${SILL}A${ar} ${ar} 0 0 0 ${xr-ar} ${SILL}"/></g>
<g fill="url(#glass)" stroke="#1b1f22" stroke-width="5" stroke-linejoin="round"><path d="${c.glass}"/><path d="${c.glass2}"/></g>
<g fill="#fff" opacity=".3"><path d="M${tx+66} ${ty+6}h26l-58 ${ay-ty-20}h-26z"/><path d="M${tx+108} ${ty+6}h8l-58 ${ay-ty-20}h-8z"/><path d="M${tx+214} ${ty+6}h20l-52 ${ay-ty-20}h-20z"/></g>
<path d="${c.doors}" fill="none" stroke="#000" stroke-width="2.5" opacity=".45"/>
${c.handle.map(([x,y])=>`<rect x="${x}" y="${y}" width="34" height="9" rx="4.5" fill="#e6e9ea" stroke="#40474b" stroke-width="1.5"/>`).join('')}
<g data-part="wiper"><path d="${wsBox}" fill="url(#glass)" stroke="#1b1f22" stroke-width="4" stroke-linejoin="round"/>
<g class="o-wiper"><clipPath id="wsclip"><path d="${wsBox}"/></clipPath><g clip-path="url(#wsclip)"><path d="${wsBox}" fill="#a58d62" opacity=".5"/><g fill="#5e4a2c"><circle cx="${(ax+tx)/2+4}" cy="${(ay+ty)/2+10}" r="9"/><circle cx="${(ax+tx)/2+30}" cy="${(ay+ty)/2-22}" r="7"/><circle cx="${ax+26}" cy="${ay-18}" r="11"/><circle cx="${tx+14}" cy="${ty+18}" r="5"/></g></g><path d="M${ax+14} ${ay-4}L${ax+34} ${ay-36}L${ax+30} ${ay-52}L${ax+52} ${ay-70}" fill="none" stroke="#6b4a2a" stroke-width="5" stroke-linejoin="round"/></g>
<g class="n-wiper"><path d="M${ax+22} ${ay-8}L${(ax+tx)/2+22} ${(ay+ty)/2-6}" stroke="#0b0d0e" stroke-width="6" stroke-linecap="round"/><path d="M${ax+30} ${ay-22}L${tx+12} ${ty+22}" stroke="#0b0d0e" stroke-width="3" stroke-linecap="round"/><path d="M${tx+10} ${ty+8}L${ax+18} ${ay-14}" stroke="#fff" stroke-width="7" opacity=".7" stroke-linecap="round"/><path d="${wsBox}" fill="none" style="stroke:var(--mark)" stroke-width="5" stroke-linejoin="round"/></g></g>
<path d="M${c.mirror[0]} ${c.mirror[1]}q-2-24 22-24l14 4v20q-18 8-36 0z" fill="url(#paint)" stroke="#1b1f22" stroke-width="2.5"/>
<g data-part="light"><g class="o-light"><path d="${c.head}" fill="#b89a4e" stroke="#3b3320" stroke-width="3"/><path d="M${bx+10} ${by+4}l22-10M${bx+28} ${by+8}l30-14" stroke="#7b6228" stroke-width="5" stroke-linecap="round"/></g>
<g class="n-light"><path d="M${bx+4} ${by-10}L${bx-190} ${by-44}V${by+84}L${bx+4} ${by+10}Z" fill="url(#beam)"/><path d="${c.head}" fill="#f4fbff" stroke="#27343c" stroke-width="3"/><circle cx="${bx+28}" cy="${by-2}" r="9" fill="#fff6a8" stroke="#8aa4b4" stroke-width="3"/><circle cx="${bx+52}" cy="${by-8}" r="6" fill="#d6ecfa" stroke="#8aa4b4" stroke-width="2"/></g></g>
<path d="${c.tail}" fill="#c4332a" stroke="#4a100c" stroke-width="2.5"/>
<g data-part="brake">${wheel(xf,wy,r,true)}</g><g data-part="tire">${wheel(xr,wy,r,false)}</g>
<circle data-part="tire" cx="${xf}" cy="${wy}" r="${r-7}" fill="none" stroke="transparent" stroke-width="14"/>
${[pf,pr].map(x=>`<g><path d="M${COL} 420L${x} 414" stroke="#15181a" stroke-width="21" stroke-linecap="round"/><path d="M${COL} 420L${x} 414" style="stroke:var(--lift)" stroke-width="15" stroke-linecap="round"/><path d="M${COL} 417L${x} 411" stroke="#fff" opacity=".35" stroke-width="3"/><rect x="${x-9}" y="${SILL+11}" width="18" height="${414-SILL-13}" fill="#8c959a"/><rect x="${x-9}" y="${SILL+11}" width="6" height="${414-SILL-13}" fill="#d5dadd"/><rect x="${x-22}" y="${SILL}" width="44" height="12" rx="3" fill="#1c2023"/><rect x="${x-18}" y="${SILL+2}" width="36" height="3" fill="#697176"/></g>`).join('')}
<rect x="${COL-34}" y="398" width="68" height="46" rx="6" style="fill:var(--lift-lo)"/><rect x="${COL-24}" y="406" width="48" height="8" rx="3" fill="#000" opacity=".3"/>
${battery(...c.bat)}
${pin('tire',xr,wy)}${pin('brake',xf-br*bd,wy+br*bd,-bd,bd)}${pin('oil',ox+14,402,-.5,.87)}${pin('battery',...c.bp)}${pin('wiper',...c.wp)}${pin('light',...c.lp)}`};

const bwheel=(cx,cy,r,front)=>{
const c=2*Math.PI*(r-5),seg=c/32;
const spokes=(col,w)=>Array.from({length:6},(_,i)=>`<path d="M0 0L6 ${-r+20}" transform="rotate(${i*60})" stroke="${col}" stroke-width="${w}"/>`).join('');
return `<g transform="translate(${cx} ${cy})">
<g class="o-tire"><circle r="${r-10}" fill="none" stroke="#4a433c" stroke-width="20"/><circle r="${r-2}" fill="none" stroke="#6d635a" stroke-width="3" stroke-dasharray="${seg*.3} ${seg*2}"/><g fill="none" stroke="#a89888" stroke-width="2.4"><path d="M${-r+8} -6l8 6-6 8"/><path d="M${r*.5} ${-r*.68}l-2 9 8 4"/><path d="M${-r*.3} ${r*.8}l8-5-4-7"/></g>${spokes('#877d70',7)}<circle r="${r-22}" fill="none" stroke="#877d70" stroke-width="6"/></g>
<g class="n-tire"><circle r="${r-10}" fill="none" stroke="#121416" stroke-width="20"/><circle r="${r-5}" fill="none" stroke="#474d52" stroke-width="9" stroke-dasharray="${seg*.55} ${seg*.45}"/><circle r="${r-13}" fill="none" stroke="#000" stroke-width="2.5"/>${spokes('url(#alloy)',9)}<circle r="${r-22}" fill="none" stroke="#eef1f3" stroke-width="6"/><circle r="${r-20}" fill="none" style="stroke:var(--mark)" stroke-width="2"/></g>
${front?`<g><circle r="30" fill="#8c6a4a"/><circle r="30" fill="none" stroke="#5d4128" stroke-width="3"/><circle r="13" fill="#4d453c"/></g><g class="n-brake"><circle r="34" fill="url(#alloy)" stroke="#fff" stroke-width="2"/><g fill="#3d454a">${Array.from({length:10},(_,i)=>`<circle cy="-25" r="3" transform="rotate(${i*36})"/>`).join('')}</g><circle r="13" fill="#59636a"/><path d="M8-38A39 39 0 0 1 38 8L20 5A21 21 0 0 0 5-20Z" fill="#d6291e" stroke="#fff" stroke-width="2.5"/><circle r="44" fill="none" style="stroke:var(--mark)" stroke-width="5"/></g>`:''}
<circle r="8" fill="#cfd4d7" stroke="#40474b" stroke-width="3"/></g>`};

const bike=()=>{
const wy=328,r=72;
return `
<ellipse cx="680" cy="506" rx="330" ry="18" fill="#000" opacity=".3" filter="url(#soft)"/>
<g><path d="M520 418L840 492M840 418L520 492" style="stroke:var(--lift-lo)" stroke-width="22" stroke-linecap="round"/><path d="M520 418L840 492M840 418L520 492" style="stroke:var(--lift)" stroke-width="12" stroke-linecap="round"/><circle cx="680" cy="455" r="10" fill="#1c2023"/><path d="M660 492L690 455" stroke="#aeb5ba" stroke-width="12" stroke-linecap="round"/><rect x="470" y="490" width="420" height="18" rx="5" style="fill:var(--lift-lo)"/><rect x="350" y="400" width="660" height="20" rx="5" style="fill:var(--lift)"/><rect x="350" y="412" width="660" height="9" style="fill:var(--lift-lo)"/><path d="M1010 402L1060 446L1052 452L1006 420Z" style="fill:var(--lift-lo)"/><path d="M386 400L398 372H414L420 400ZM520 400L526 372H542L554 400Z" fill="#2a2f33"/></g>
<g data-part="brake">${bwheel(478,wy,r,true)}</g><g data-part="tire">${bwheel(886,wy,r,false)}</g>
<circle data-part="tire" cx="478" cy="${wy}" r="${r-10}" fill="none" stroke="transparent" stroke-width="20"/>
<path d="M886 ${wy}L724 326" stroke="#2b3034" stroke-width="20" stroke-linecap="round"/><path d="M886 ${wy-4}L724 322" stroke="#8a9298" stroke-width="5" stroke-linecap="round"/>
<g data-part="wiper"><g class="o-wiper"><path d="M742 322L886 302M742 352Q814 388 886 356" fill="none" stroke="#8a4f22" stroke-width="10"/><path d="M742 322L886 302M742 352Q814 388 886 356" fill="none" stroke="#3f2412" stroke-width="6" stroke-dasharray="3 9"/><circle cx="886" cy="${wy}" r="26" fill="none" stroke="#7a4a24" stroke-width="7" stroke-dasharray="5 4"/></g>
<g class="n-wiper"><path d="M742 320L886 301M742 352L886 355" fill="none" style="stroke:var(--mark)" stroke-width="16"/><path d="M742 320L886 301M742 352L886 355" fill="none" stroke="#e8ecee" stroke-width="10"/><path d="M742 320L886 301M742 352L886 355" fill="none" stroke="#30373c" stroke-width="6" stroke-dasharray="4 6"/><circle cx="886" cy="${wy}" r="26" fill="none" stroke="#e8ecee" stroke-width="7" stroke-dasharray="6 3"/></g></g>
<path d="M640 340Q560 388 660 388H770L958 328" fill="none" stroke="#2a2e31" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M650 382H768L954 323" fill="none" stroke="#b7bec2" stroke-width="6" stroke-linecap="round"/><path d="M850 370L962 328" stroke="#c9d0d3" stroke-width="30" stroke-linecap="round"/><path d="M854 362L952 325" stroke="#fff" opacity=".6" stroke-width="6" stroke-linecap="round"/>
<path d="M566 214L640 236L812 250L700 330L646 300Z" fill="none" stroke="#22272a" stroke-width="13" stroke-linejoin="round"/>
<path d="M800 254L868 312" stroke="#22272a" stroke-width="15"/><path d="M806 260L860 306" style="stroke:var(--lift)" stroke-width="13" stroke-dasharray="6 5"/>
<g data-part="oil"><path d="M620 286Q640 262 700 268L742 300V344Q736 366 704 368H652Q620 364 612 340Z" fill="url(#alloy)" stroke="#40474b" stroke-width="3"/><g stroke="#5b646a" stroke-width="5"><path d="M632 280H716M628 292H728M624 304H732"/></g><circle cx="668" cy="336" r="26" fill="#9aa2a7" stroke="#40474b" stroke-width="3"/><g class="o-oil"><circle cx="668" cy="336" r="15" fill="#0d0b09"/><path d="M684 362q-9 16 0 22q9-6 0-22z" fill="#0d0b09"/><path d="M646 356q10 6 36 6" stroke="#141009" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="686" cy="401" rx="30" ry="4" fill="#0d0b09" opacity=".75"/></g><g class="n-oil"><circle cx="668" cy="336" r="16" fill="#f2a814" stroke="#fff" stroke-width="3"/><path d="M658 332q8-6 18 0" stroke="#ffe390" stroke-width="4" fill="none"/><circle cx="668" cy="336" r="31" fill="none" style="stroke:var(--mark)" stroke-width="5"/></g></g>
<circle cx="732" cy="337" r="17" fill="#5b646a" stroke="#1c2023" stroke-width="3"/>
<path d="M560 214Q590 160 668 166Q722 176 734 236Q660 262 590 240Z" fill="url(#paint)" stroke="#1b1f22" stroke-width="2.5"/><path d="M588 196Q626 172 684 184" stroke="#fff" opacity=".55" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M726 232Q790 244 842 220L866 226Q868 244 838 250L740 256Z" fill="#202427" stroke="#0e1112" stroke-width="2"/><path d="M742 238Q796 248 846 228" stroke="#fff" opacity=".2" stroke-width="3" fill="none"/>
<path d="M828 248L906 222Q944 224 958 248Q920 244 880 258L836 272Z" fill="url(#paint)" stroke="#1b1f22" stroke-width="2.5"/><rect x="948" y="240" width="18" height="12" rx="4" fill="#c4332a"/>
<path d="M734 256L822 252L780 300L728 296Z" fill="url(#paint)" stroke="#1b1f22" stroke-width="2.5"/>
<path d="M478 ${wy}L566 184" stroke="#22272a" stroke-width="20" stroke-linecap="round"/><path d="M478 ${wy}L540 227" stroke="#d3d9dc" stroke-width="10" stroke-linecap="round"/>
<path d="M410 292Q434 238 500 244Q534 250 546 270" fill="none" stroke="url(#paint)" stroke-width="13" stroke-linecap="round"/>
<path d="M566 184L558 162L604 152" fill="none" stroke="#22272a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M584 156L610 150" stroke="#0e1112" stroke-width="15" stroke-linecap="round"/><path d="M556 162L540 138" stroke="#40474b" stroke-width="4"/><ellipse cx="536" cy="132" rx="16" ry="10" fill="#aebdc6" stroke="#22272a" stroke-width="4"/>
<g data-part="light"><path d="M548 186Q506 180 498 214Q506 246 550 236Z" fill="url(#paint)" stroke="#1b1f22" stroke-width="2.5"/><g class="o-light"><ellipse cx="506" cy="213" rx="13" ry="27" fill="#b89a4e" stroke="#3b3320" stroke-width="3"/><path d="M500 222l12-16M504 232l10-12" stroke="#7b6228" stroke-width="4"/></g><g class="n-light"><path d="M502 196L300 166V300L502 230Z" fill="url(#beam)"/><ellipse cx="506" cy="213" rx="13" ry="27" fill="#f4fbff" stroke="#27343c" stroke-width="3"/><circle cx="506" cy="212" r="7" fill="#fff6a8"/></g></g>
<g data-part="battery"><g class="o-battery"><rect x="743" y="253" width="68" height="48" rx="10" fill="#2a3034" stroke="#e8e4da" stroke-width="3" stroke-dasharray="7 5"/><rect x="752" y="266" width="50" height="28" rx="3" fill="#77725f"/><rect x="752" y="266" width="50" height="7" fill="#a39e8b"/><rect x="758" y="260" width="9" height="7" fill="#8d5a48"/><rect x="787" y="260" width="9" height="7" fill="#8f938f"/><g fill="#cfe6d8"><circle cx="762" cy="266" r="5"/><circle cx="768" cy="269" r="3.5"/></g><path d="M770 280h16" stroke="#d8d4c6" stroke-width="3"/></g><g class="n-battery">${xray(750,260,54,34)}<rect x="752" y="266" width="50" height="28" rx="3" fill="#2c6fb0"/><rect x="752" y="266" width="50" height="7" fill="#d9e4ee"/><rect x="758" y="260" width="9" height="7" fill="#d6453a"/><rect x="787" y="260" width="9" height="7" fill="#c9ced2"/><path d="M780 274l-7 10h5l-2 8 9-11h-5z" fill="#ffd23f"/></g></g>
${pin('tire',937,379,.7,.7)}${pin('brake',445,361,-.707,.707)}${pin('oil',637,336,-1,0)}${pin('battery',743,277,-1,0)}${pin('wiper',814,358,0,1)}${pin('light',499,189,-.5,-.87)}`};

const tool=(x,y,body)=>`<g transform="translate(${x} ${y})"><g transform="translate(5 6)" fill="#000" stroke="#000" opacity=".2">${body}</g><g style="fill:var(--tool);stroke:var(--tool)">${body}</g></g>`;
const wrench=h=>`<path stroke="none" d="M-10 0a12 12 0 0 1 6-15v9h8v-9a12 12 0 0 1 6 15l-6 8v${h}l6 8a12 12 0 0 1-6 15v-9h-8v9a12 12 0 0 1-6-15l6-8v-${h}z"/>`;
const shop=()=>`<defs>
<linearGradient id="paint2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--car-hi)"/><stop offset=".5" style="stop-color:var(--car)"/><stop offset="1" style="stop-color:var(--car-lo)"/></linearGradient>
<linearGradient id="paint" x1="0" y1="120" x2="0" y2="372" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--car-hi)"/><stop offset=".42" style="stop-color:var(--car)"/><stop offset=".6" style="stop-color:var(--car-hi)"/><stop offset=".72" style="stop-color:var(--car)"/><stop offset="1" style="stop-color:var(--car-lo)"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe3ea"/><stop offset=".45" stop-color="#5d7a88"/><stop offset="1" stop-color="#22343e"/></linearGradient>
<linearGradient id="alloy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".5" stop-color="#b4bdc3"/><stop offset="1" stop-color="#6f7a81"/></linearGradient>
<linearGradient id="beam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff6b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6b0" stop-opacity="0"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--floor2)"/><stop offset=".25" style="stop-color:var(--floor)"/><stop offset="1" style="stop-color:var(--floor2)"/></linearGradient>
<linearGradient id="lamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="soft" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="9"/></filter></defs>
<rect x="-400" y="-400" width="2160" height="850" style="fill:var(--wall)"/>
<g style="stroke:var(--wall2)" stroke-width="3" fill="none">${[150,210,270,330,390].map(y=>`<path d="M-400 ${y}H1760"/>`).join('')}${Array.from({length:26},(_,i)=>`<path d="M${-380+i*84} 150v60m42 0v60m-42 0v60m42 0v60m-42 0v58"/>`).join('')}</g>
<rect x="-400" y="388" width="2160" height="60" style="fill:var(--wall2)"/>
<rect x="-400" y="446" width="2160" height="500" fill="url(#floor)"/><rect x="-400" y="444" width="2160" height="5" fill="#000" opacity=".3"/>
<g stroke="#fff" opacity=".09" stroke-width="2">${[-520,-180,160,500,860,1200,1540,1880].map(x=>`<path d="M${680+(x-680)*.45} 448L${x} 600"/>`).join('')}</g>
<g fill="#fff" opacity=".13"><ellipse cx="420" cy="522" rx="150" ry="9"/><ellipse cx="960" cy="528" rx="190" ry="10"/><ellipse cx="960" cy="470" rx="80" ry="3"/></g>
${[760,1100].map(x=>`<g><path d="M${x} 0v24M${x+150} 0v24" stroke="#222" stroke-width="3"/><path d="M${x-14} 46H${x+164}L${x+250} 446H${x-100}Z" fill="url(#lamp)" opacity=".55"/><rect x="${x-20}" y="22" width="190" height="18" rx="5" fill="#3b4246"/><rect x="${x-12}" y="38" width="174" height="10" rx="5" fill="#fffdf0"/></g>`).join('')}
<g class="deco"><rect x="38" y="142" width="186" height="178" rx="6" style="fill:var(--board)"/><rect x="38" y="142" width="186" height="178" rx="6" fill="none" stroke="#000" opacity=".35" stroke-width="5"/><g fill="#000" opacity=".25">${Array.from({length:40},(_,i)=>`<circle cx="${54+(i%8)*22}" cy="${160+Math.floor(i/8)*36}" r="2.2"/>`).join('')}</g>
${tool(68,182,wrench(62))}${tool(102,182,wrench(44))}${tool(134,182,wrench(30))}${tool(172,170,'<rect x="-5" y="12" width="10" height="100" rx="4" stroke="none"/><rect x="-24" y="0" width="48" height="24" rx="4" stroke="none"/>')}${tool(207,176,'<rect x="-4" y="0" width="8" height="58" stroke="none"/><rect x="-10" y="58" width="20" height="44" rx="8" stroke="none"/>')}</g>
<g class="deco" transform="translate(1238 0)"><rect x="-84" y="150" width="8" height="300" fill="#2c3236"/><rect x="76" y="150" width="8" height="300" fill="#2c3236"/>${[236,326,416].map(y=>`<rect x="-86" y="${y}" width="172" height="9" fill="#434b50"/>${[-52,0,52].map(x=>`<rect x="${x-24}" y="${y-62}" width="48" height="62" rx="18" fill="#171a1c"/><path d="M${x-9} ${y-58}v54M${x+9} ${y-58}v54" stroke="#3a4145" stroke-width="5"/>`).join('')}`).join('')}</g>
<g class="deco"><ellipse cx="132" cy="512" rx="62" ry="10" fill="#000" opacity=".3"/><rect x="90" y="414" width="84" height="96" rx="8" fill="#c4463a"/><rect x="146" y="414" width="28" height="96" fill="#000" opacity=".18"/><path d="M90 440H174M90 484H174" stroke="#7d241d" stroke-width="6"/><ellipse cx="132" cy="416" rx="42" ry="9" fill="#2c3236"/></g>`;

const range=p=>`${won(p[0])}~${won(p[1])}`;
const tireSvg=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#15181a"/><circle r="${r-5}" fill="none" stroke="#3d4347" stroke-width="9" stroke-dasharray="9 7"/><circle r="${r*.62}" fill="url(#alloy)"/><circle r="${r*.5}" fill="#2a2f33"/>${[0,72,144,216,288].map(a=>`<path d="M-5-6L-9 ${-r*.52}H9L5-6Z" transform="rotate(${a})" fill="url(#alloy)"/>`).join('')}<circle r="${r*.15}" fill="#dfe3e6" stroke="#5f686e" stroke-width="3"/></g>`;
const shade=`<radialGradient id="vig" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>`;
const frame=(body,label,top=0)=>`<svg viewBox="0 ${-top} 600 ${450+top}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}"><defs>${shade}</defs><rect y="${-top}" width="600" height="${450+top}" style="fill:var(--wall)"/><g style="stroke:var(--wall2)" stroke-width="3" fill="none"><path d="M0 70H600M0 140H600M0 210H600M0 280H600M90 0V70M270 70V140M450 140V210M150 210V280M390 0V70M510 210V280"/></g><rect y="340" width="600" height="110" style="fill:var(--floor)"/><rect y="338" width="600" height="5" fill="#000" opacity=".3"/>${body}<rect y="${-top}" width="600" height="${450+top}" fill="url(#vig)" pointer-events="none"/></svg>`;
const SHOTS=[
()=>frame(`<ellipse cx="300" cy="412" rx="220" ry="18" fill="#000" opacity=".3"/><rect x="190" y="300" width="210" height="112" rx="14" style="fill:var(--lift)"/><rect x="346" y="300" width="54" height="112" fill="#000" opacity=".18"/><ellipse cx="295" cy="300" rx="150" ry="28" fill="#3a4247"/><ellipse cx="295" cy="292" rx="132" ry="22" fill="#6d777e"/><rect x="452" y="70" width="34" height="342" rx="6" style="fill:var(--lift-lo)"/><path d="M470 92H350L330 128" fill="none" stroke="#2b3236" stroke-width="22" stroke-linejoin="round"/><path d="M330 120L312 176" stroke="#c9d0d4" stroke-width="16" stroke-linecap="round"/><path d="M298 170l30 8-8 22-30-10z" fill="#d6291e"/>${tireSvg(268,218,88)}<path d="M214 150A88 88 0 0 1 262 132" fill="none" stroke="#fff" opacity=".35" stroke-width="7" stroke-linecap="round"/><g>${[398,350,302].map((y,i)=>`<rect x="${40+i*3}" y="${y}" width="112" height="44" rx="20" fill="#171a1c"/><path d="M${58+i*3} ${y+14}h76M${58+i*3} ${y+30}h76" stroke="#3a4145" stroke-width="5"/>`).join('')}</g><g fill="#c9d0d4"><rect x="426" y="386" width="18" height="12"/><rect x="398" y="394" width="18" height="12"/></g>`,'타이어 교체기에 올린 바퀴',150).replace('<ellipse cx="300" cy="412"',`<g><path d="M140-150v62M460-150v62" stroke="#222" stroke-width="4"/><rect x="90" y="-92" width="420" height="20" rx="8" fill="#3b4246"/><rect x="104" y="-76" width="392" height="10" rx="5" fill="#fffdf0"/><path d="M104-66H496L580 340H20Z" fill="#fff" opacity=".08"/><rect x="40" y="-30" width="190" height="130" rx="6" style="fill:var(--board)"/>${[70,108,146].map((x,i)=>`<g transform="translate(${x} -4) scale(${1-i*.14})">${wrench(52)}</g>`).join('')}<circle cx="194" cy="34" r="24" fill="none" stroke="#26332d" stroke-width="10"/><path d="M420 100h110v12H420z" fill="#434b50"/><rect x="430" y="56" width="30" height="44" rx="4" fill="#c4463a"/><rect x="468" y="66" width="26" height="34" rx="4" fill="#2f5d8c"/><rect x="500" y="50" width="22" height="50" rx="4" fill="#e6e9ea"/></g><path d="M210 408l-34 24h54zM378 408l34 24h-54z" fill="#2b3236"/><path d="M206 330h130" stroke="#000" opacity=".2" stroke-width="8"/><circle cx="222" cy="370" r="9" fill="#d6291e"/><circle cx="252" cy="370" r="9" fill="#e6e9ea"/><ellipse cx="300" cy="412"`),
()=>frame(`<rect width="600" height="450" fill="#0d1113" opacity=".55"/><rect y="0" width="600" height="120" fill="#20262a"/><g stroke="#000" opacity=".35" stroke-width="10"><path d="M0 40H600M0 100H600M140 0V120M460 0V120"/></g><path d="M-20 190H190Q230 190 250 225T320 260H620" fill="none" stroke="#7b848a" stroke-width="34"/><path d="M-20 181H190Q232 182 254 216T322 249H620" fill="none" stroke="#d3d9dd" stroke-width="7"/><rect x="380" y="226" width="150" height="70" rx="34" fill="#8d969c"/><path d="M404 240H506" stroke="#eef1f3" stroke-width="8" stroke-linecap="round"/><path d="M40 320H420" stroke="#4b5358" stroke-width="22"/><circle cx="120" cy="320" r="36" fill="#59636a"/><circle cx="120" cy="320" r="14" fill="#c9cfd3"/><path d="M70 120L96 190M520 120L500 226" stroke="#3a4247" stroke-width="12"/><circle cx="312" cy="356" r="150" fill="#ffe9a0" opacity=".18"/><circle cx="312" cy="356" r="96" fill="#ffe9a0" opacity=".25"/><path d="M330 372Q392 432 470 452" fill="none" stroke="#111" stroke-width="12"/><path d="M262 330l62-28 24 52-62 28z" style="fill:var(--lift)"/><path d="M262 330l62-28 8 16-62 28z" fill="#fff8d8"/><path d="M300 386q30-24 66-16l40 40q10 30-30 40h-60q-26-30-16-64z" fill="#2f5d8c"/><path d="M322 392l30 30M344 380l34 30" stroke="#1d3d60" stroke-width="7" stroke-linecap="round"/><ellipse cx="214" cy="212" rx="9" ry="13" fill="#d99a1a"/><circle cx="-10" cy="290" r="104" fill="#111315"/><circle cx="-10" cy="290" r="92" fill="none" stroke="#3d4347" stroke-width="14" stroke-dasharray="12 10"/><circle cx="-10" cy="290" r="54" fill="url(#alloy)"/><circle cx="610" cy="300" r="90" fill="#111315"/><circle cx="610" cy="300" r="46" fill="url(#alloy)"/><g fill="none" stroke="#c9d0d4" stroke-width="8">${[0,1,2,3,4].map(i=>`<ellipse cx="86" cy="${134+i*16}" rx="26" ry="9"/>`).join('')}</g><path d="M150 236h90M560 230v60" stroke="#8a4f22" stroke-width="7" opacity=".8"/>`,'작업등을 비춰 차 밑을 살피는 모습'),
()=>frame(`<ellipse cx="300" cy="420" rx="270" ry="20" fill="#000" opacity=".3"/><path d="M600 80Q330 92 190 170Q80 196 62 260Q52 330 90 372H600Z" fill="url(#paint2)" stroke="#1b1f22" stroke-width="4"/><path d="M84 344H600V392H104Z" fill="#23282b"/><path d="M120 212Q260 170 420 178L404 280Q250 296 112 268Z" fill="#f4fbff" stroke="#27343c" stroke-width="6"/><clipPath id="half"><path d="M120 212Q260 170 420 178L404 280Q250 296 112 268Z"/></clipPath><g clip-path="url(#half)"><rect x="262" y="150" width="180" height="160" fill="#c2a14c"/><path d="M280 200l60-10M300 240l80-16M270 268l50-8" stroke="#8a6f28" stroke-width="7" stroke-linecap="round"/></g><circle cx="180" cy="236" r="28" fill="#fff6a8" stroke="#8aa4b4" stroke-width="6"/><circle cx="240" cy="228" r="18" fill="#d6ecfa" stroke="#8aa4b4" stroke-width="4"/><g transform="translate(330 250) rotate(-18)"><ellipse rx="64" ry="22" fill="#e9e3d2" stroke="#6b6557" stroke-width="4"/><rect x="-58" y="6" width="116" height="26" rx="10" fill="#2b3236"/><rect x="-34" y="28" width="96" height="58" rx="22" style="fill:var(--lift)"/><rect x="48" y="44" width="120" height="30" rx="14" fill="#2b3236"/></g><path d="M200 176Q330 96 590 92" fill="none" stroke="#fff" stroke-width="10" opacity=".55"/><path d="M96 316Q300 300 596 306" fill="none" stroke="#000" stroke-width="14" opacity=".12"/><circle cx="560" cy="372" r="96" fill="#111315"/><circle cx="560" cy="372" r="52" fill="url(#alloy)"/><path d="M506 250q40-14 70 10l24 40v60l-58-20q-42-42-36-90z" fill="#2f5d8c"/><path d="M510 252q-30 2-44 26q6 22 32 14l24-10z" fill="#efc3a0"/><path d="M262 150v36M244 168h36M152 140v24M140 152h24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,'전조등 렌즈를 절반 연마한 모습')];
const faceSvg=()=>`<svg viewBox="0 0 400 440" role="img" aria-label="공구를 든 정비사 그림"><rect x="30" y="30" width="340" height="410" rx="170" style="fill:var(--wall)"/><g style="fill:var(--wall2)"><rect x="70" y="150" width="70" height="290"/><rect x="264" y="120" width="70" height="320"/></g><path d="M70 440Q74 300 142 270L200 258L258 270Q326 300 330 440Z" fill="#2f4d6e"/><path d="M258 270Q326 300 330 440H268Z" fill="#000" opacity=".2"/><path d="M168 262L200 318L232 262Z" fill="#e8e2d4"/><path d="M168 262L200 318L172 326L142 270ZM232 262L200 318L228 326L258 270Z" fill="#3d628a"/><path d="M104 330Q112 296 142 280M296 330Q290 298 262 280" fill="none" stroke="#fff" opacity=".18" stroke-width="7" stroke-linecap="round"/><path d="M84 440h252v-22H82Z" fill="#1d3550"/><rect x="184" y="418" width="34" height="22" rx="4" fill="url(#alloy)"/><path d="M118 368h50v36h-50z" fill="#233d59"/><path d="M130 368v-24M146 368v-32" stroke="#c9d0d4" stroke-width="6" stroke-linecap="round"/><path d="M200 318V440" stroke="#16283c" stroke-width="5"/><rect x="236" y="340" width="52" height="40" rx="6" fill="#233d59"/><path d="M178 222H222V268Q200 290 178 268Z" fill="#d9a583"/><g fill="#e4b08c"><ellipse cx="141" cy="182" rx="11" ry="17"/><ellipse cx="259" cy="182" rx="11" ry="17"/></g><ellipse cx="200" cy="178" rx="58" ry="68" fill="#efc3a0"/><path d="M230 126Q262 150 256 196Q246 238 212 246Q244 214 242 174Z" fill="#000" opacity=".08"/><path d="M200 182q-6 22-10 26q8 6 18 0" fill="none" stroke="#c78d6b" stroke-width="4" stroke-linecap="round"/><path d="M178 250Q200 262 222 250V266Q200 282 178 266Z" fill="#000" opacity=".12"/><path d="M142 164Q138 92 200 90Q264 90 258 168Q248 128 224 122Q180 138 142 164Z" fill="#2a2421"/><path d="M140 146Q142 84 202 84Q258 86 260 146Z" style="fill:var(--lift)"/><path d="M138 142H262Q294 146 298 160H140Z" style="fill:var(--lift-lo)"/><g fill="#2a2421"><ellipse cx="178" cy="184" rx="6" ry="7"/><ellipse cx="224" cy="184" rx="6" ry="7"/></g><path d="M168 168q10-6 22 0M212 168q12-6 22 0M182 218q18 12 38 0" fill="none" stroke="#6e4a38" stroke-width="5" stroke-linecap="round"/><g transform="translate(108 334) rotate(-28)"><path d="M-18-92a26 26 0 0 1 10-44v20h16v-20a26 26 0 0 1 10 44L10-70V60L-10 60V-70Z" fill="url(#alloy)" stroke="#3a4247" stroke-width="3"/><circle cy="70" r="18" fill="url(#alloy)" stroke="#3a4247" stroke-width="3"/><circle cy="70" r="7" fill="#2f4d6e"/></g><ellipse cx="124" cy="346" rx="28" ry="24" fill="#efc3a0"/><path d="M106 338h34M106 350h36" stroke="#c78d6b" stroke-width="4" stroke-linecap="round"/></svg>`;
const frontSvg=()=>{const n=[...S.name].length;return `<svg viewBox="0 0 640 470" role="img" aria-label="셔터를 올린 정비소 앞모습"><ellipse cx="320" cy="440" rx="310" ry="16" fill="#000" opacity=".25"/><rect x="40" y="60" width="560" height="380" style="fill:var(--board)"/><rect x="540" y="60" width="60" height="380" fill="#000" opacity=".16"/><rect x="24" y="44" width="592" height="28" rx="4" fill="#2b3236"/><rect x="70" y="92" width="500" height="78" rx="8" style="fill:var(--deep)"/><text x="320" y="146" text-anchor="middle" ${n>6?'textLength="460" lengthAdjust="spacingAndGlyphs"':''} style="fill:var(--deep-ink);font:400 50px 'Do Hyeon','Malgun Gothic',sans-serif">${esc(S.name)}</text><rect x="70" y="192" width="360" height="248" fill="#14181a"/><path d="M70 440L140 372H360L430 440Z" fill="#2c3438"/><g style="fill:var(--lift)"><rect x="150" y="250" width="20" height="160"/><rect x="330" y="250" width="20" height="160"/></g><path d="M162 332Q174 300 214 296L236 270H288L318 298Q342 304 342 332Z" style="fill:var(--car)"/><path d="M232 296L244 278H264V296ZM274 278H284L302 296H274Z" fill="#22343e"/><circle cx="200" cy="336" r="21" fill="#0b0d0e" stroke="#8b9398" stroke-width="6"/><circle cx="304" cy="336" r="21" fill="#0b0d0e" stroke="#8b9398" stroke-width="6"/><rect x="70" y="192" width="360" height="50" fill="#8d969c"/><path d="M70 204H430M70 216H430M70 228H430" stroke="#5c656b" stroke-width="3"/><rect x="70" y="242" width="360" height="9" fill="#3a4247"/><rect x="462" y="210" width="86" height="230" fill="#2b3236"/><rect x="474" y="224" width="62" height="104" fill="url(#glass)"/><rect x="520" y="338" width="10" height="30" rx="4" fill="#e6e9ea"/>${tireSvg(584,412,30)}<g>${[416,392].map(y=>`<rect x="20" y="${y}" width="76" height="24" rx="11" fill="#171a1c"/><path d="M32 ${y+12}h52" stroke="#3a4145" stroke-width="5"/>`).join('')}</g><rect x="0" y="440" width="640" height="6" fill="#2b3236"/></svg>`};
const STEP=[
'<rect x="38" y="18" width="84" height="108" rx="8" style="fill:var(--board)" stroke="#1b1f22" stroke-width="4"/><rect x="50" y="34" width="60" height="80" fill="#fffaf0"/><rect x="62" y="10" width="36" height="20" rx="5" fill="url(#alloy)" stroke="#1b1f22" stroke-width="3"/><path d="M58 52h44M58 68h44M58 84h28" stroke="#3a4247" stroke-width="5" stroke-linecap="round"/><path d="M96 112l34-44 14 10-34 44-18 8z" style="fill:var(--lift)" stroke="#1b1f22" stroke-width="3"/>',
'<ellipse cx="80" cy="128" rx="66" ry="7" fill="#000" opacity=".25"/><rect x="72" y="16" width="16" height="110" style="fill:var(--lift)"/><path d="M22 66Q30 46 52 44L68 24H104L124 46Q142 50 140 66Z" style="fill:var(--car)" stroke="#1b1f22" stroke-width="4"/><path d="M62 44L72 32H86V44ZM92 32H102L114 44H92Z" fill="#22343e"/><circle cx="48" cy="70" r="14" fill="#15181a" stroke="#b4bdc3" stroke-width="5"/><circle cx="116" cy="70" r="14" fill="#15181a" stroke="#b4bdc3" stroke-width="5"/><path d="M44 92H116" style="stroke:var(--lift-lo)" stroke-width="10" stroke-linecap="round"/>',
'<path d="M24 46L76 14H130Q138 14 138 22V74L86 126Q80 132 74 126L24 76Q18 70 24 64Z" style="fill:var(--lift)" stroke="#1b1f22" stroke-width="4" stroke-linejoin="round"/><circle cx="116" cy="36" r="9" fill="#fffaf0" stroke="#1b1f22" stroke-width="4"/><text x="74" y="90" text-anchor="middle" font-size="52" font-weight="700" fill="#1b1405">₩</text>',
'<ellipse cx="80" cy="124" rx="62" ry="7" fill="#000" opacity=".25"/><circle cx="52" cy="64" r="36" fill="#2b3236"/><circle cx="52" cy="64" r="14" fill="url(#alloy)"/><path d="M80 54H144V66L136 74L128 66L120 76L110 66H80Z" fill="url(#alloy)" stroke="#3a4247" stroke-width="3" stroke-linejoin="round"/><path d="M36 96q-14 20 4 30" fill="none" stroke="#3a4247" stroke-width="5"/><rect x="34" y="112" width="30" height="20" rx="5" style="fill:var(--lift)"/>'];
const gaugeSvg=()=>`<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="94" fill="url(#alloy)"/><circle cx="100" cy="100" r="82" fill="#14181a"/>${Array.from({length:25},(_,i)=>`<path d="M100 26v${i%3?7:14}" stroke="${i>18?'#ff6b4a':'#eef1f3'}" stroke-width="${i%3?2:4}" transform="rotate(${-135+i*11.25} 100 100)"/>`).join('')}<path d="M96 104L142 46L106 108Z" fill="#ff5a36"/><circle cx="100" cy="104" r="11" fill="url(#alloy)"/><rect x="62" y="130" width="76" height="28" rx="4" fill="#000"/>${'40000'.split('').map((n,i)=>`<rect x="${65+i*14.4}" y="133" width="13" height="22" fill="#262c30"/><text x="${71.5+i*14.4}" y="150" text-anchor="middle" font-size="16" fill="#fff">${n}</text>`).join('')}<path d="M38 74A70 70 0 0 1 112 32" fill="none" stroke="#fff" opacity=".22" stroke-width="10" stroke-linecap="round"/></svg>`;

const MAX=80000,partOf=id=>S.parts.find(p=>p.id===id);
const buildInfo=()=>{
const sizeBtn=z=>`<button type="button" data-size="${z.id}">${esc(z.name)}</button>`;
$('priceTabs').innerHTML=S.sizes.map(sizeBtn).join('');
$('priceHead').innerHTML=`<tr><th scope="col">손볼 곳</th>${S.sizes.map(z=>`<th scope="col" data-col="${z.id}">${sizeBtn(z)}</th>`).join('')}</tr>`;
$('priceBody').innerHTML=S.parts.map(p=>`<tr data-line="${p.id}"><th scope="row"><button type="button" data-row="${p.id}"><span>${esc(p.name)}${p.bikeName?` · ${esc(p.bikeName)}`:''}</span><small>${esc(p.unit)}${p.bikeName?` / 오토바이 ${esc(p.bikeUnit)}`:''}</small></button></th>${S.sizes.map(z=>`<td data-col="${z.id}">${range(p.price[z.id])}원</td>`).join('')}</tr>`).join('');
$('priceNote').textContent=S.note;
$('whenNote').textContent=S.intervalNote;
$('gauge').innerHTML=gaugeSvg();
const list=S.intervals.filter(i=>partOf(i.part)),ticks=Array.from({length:9},(_,i)=>i);
$('ruler').innerHTML=list.filter(i=>i.to).map(i=>`<div class="track-row"><b>${esc(partOf(i.part).name)}</b><div class="tape" role="img" aria-label="${won(i.from)}에서 ${won(i.to)}킬로미터 사이">${ticks.map(t=>`<i style="left:${t*12.5}%"></i>`).join('')}<em style="left:${Math.min(i.from,MAX)/MAX*100}%;width:${(Math.min(i.to,MAX)-Math.min(i.from,MAX))/MAX*100}%"></em></div><p><strong>${won(i.from)}~${won(i.to)}km</strong> ${esc(i.text)}</p></div>`).join('')+`<div class="scale" aria-hidden="true">${[0,2,4,6,8].map(t=>`<span style="left:${t*12.5}%">${t?t+'만':'0'}${t===8?'km':''}</span>`).join('')}</div>`;
$('terms').innerHTML=list.filter(i=>i.term).map(i=>`<li><b>${esc(partOf(i.part).name)}</b><strong>${esc(i.term)}</strong><p>${esc(i.text)}</p></li>`).join('');
$('steps').innerHTML=S.steps.map((x,i)=>`<li><svg viewBox="0 0 160 140" aria-hidden="true">${STEP[i%STEP.length]}</svg><span class="num">${i+1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join('');
$('shots').innerHTML=S.photos.map((x,i)=>`<figure><div class="pic">${x.image?`<img src="${esc(x.image)}" alt="${esc(x.title)}" data-i="${i}">`:SHOTS[i%SHOTS.length]()}</div><figcaption><b>${esc(x.title)}</b><span>${esc(x.caption)}</span></figcaption></figure>`).join('');
const note=()=>{const on=!!$('shots').querySelector('img');$('photoNote').hidden=!on;$('photoNote').textContent=on?S.photoNote:''};
$('shots').querySelectorAll('img').forEach(m=>m.onerror=()=>{m.parentElement.innerHTML=SHOTS[m.dataset.i%SHOTS.length]();note()});
note();
const m=S.mechanic;
$('face').innerHTML=m.image?`<img src="${esc(m.image)}" alt="${esc(m.name)}">`:faceSvg();
$('face').querySelector('img')?.addEventListener('error',()=>{$('face').innerHTML=faceSvg()});
$('bio').innerHTML=`<p>${esc(m.role)}</p><h2>${esc(m.name)}</h2><p class="say">${esc(m.bio)}</p>`;
$('front').innerHTML=frontSvg();
};

const sizeOf=()=>S.sizes.find(s=>s.id===sizeId)||S.sizes[0];
const PLAN='garage-plan';
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let sizeId=S.sizes.some(s=>s.id===S.initialSize)?S.initialSize:S.sizes[0].id;
let chosen=[],tireIdx=1;
try{const o=JSON.parse(sessionStorage.getItem(PLAN)||'null');if(o){if(S.sizes.some(s=>s.id===o.sizeId))sizeId=o.sizeId;if(S.themes.some(t=>t.id===o.themeId))themeId=o.themeId;if(Array.isArray(o.chosen))chosen=o.chosen.filter(i=>S.parts.some(p=>p.id===i));if(o.tireIdx===0||o.tireIdx===1)tireIdx=o.tireIdx}}catch{}
const keep=()=>{try{sessionStorage.setItem(PLAN,JSON.stringify({sizeId,themeId,chosen,tireIdx}))}catch{}};
const nameOf=p=>sizeId==='bike'&&p.bikeName?p.bikeName:p.name;
const phone=matchMedia('(max-width:760px)'),scene=$('scene');

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('note').textContent=S.note;
const SW={floor:['#6c9c89','#efb126'],signal:['#23201d','#ff8a1f'],steel:['#dadfe2','#a92019']};
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i style="--a:${(SW[t.id]||SW.floor)[0]};--b:${(SW[t.id]||SW.floor)[1]}"></i></button>`).join('');
$('sizes').innerHTML=S.sizes.map(s=>`<button type="button" data-size="${s.id}">${esc(s.name)}</button>`).join('');
$('parts').innerHTML=S.parts.map(p=>`<button type="button" data-btn="${p.id}"><span></span><i aria-hidden="true"></i></button>`).join('');
scene.innerHTML=shop()+'<g id="veh"></g>';

const fit=()=>{
const c=sizeId==='bike'?{vb:[340,100,700,420]}:CARS[sizeId]||CARS.sedan;
scene.setAttribute('viewBox',phone.matches?c.vb.join(' '):'0 0 1360 550');
scene.setAttribute('preserveAspectRatio',phone.matches?'xMidYMid meet':'xMidYMax slice');
const b=scene.getBoundingClientRect(),vb=scene.viewBox.baseVal;
const k=Math.min(b.width/vb.width,b.height/vb.height)||1;
const s=Math.max(1,12/(17*k));
scene.querySelectorAll('.pin').forEach(g=>{const [x,y,dx,dy]=g.dataset.at.split(' ').map(Number);g.setAttribute('transform',`translate(${x+dx*16*s} ${y+dy*16*s})`);g.firstChild.setAttribute('transform',`scale(${s})`)});
};
const has=id=>S.parts.some(p=>p.id===id);
const draw=()=>{$('veh').innerHTML=sizeId==='bike'?bike():car(CARS[sizeId]?sizeId:'sedan');scene.querySelectorAll('.pin').forEach(g=>has(g.dataset.part)||g.remove());fit()};

const update=()=>{
const sz=sizeOf(),qty=sz.tires[tireIdx];
let lo=0,hi=0,min=0;
S.parts.forEach(p=>{const on=chosen.includes(p.id);scene.classList.toggle('on-'+p.id,on);if(!on)return;const n=p.id==='tire'?qty:1;lo+=p.price[sz.id][0]*n;hi+=p.price[sz.id][1]*n;min+=p.min[sz.id]*n});
plan(sz,qty,lo,hi,min);
document.querySelectorAll('[data-btn]').forEach(b=>{const p=S.parts.find(x=>x.id===b.dataset.btn);b.firstChild.textContent=nameOf(p);b.setAttribute('aria-pressed',chosen.includes(p.id))});
document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===sizeId));
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId));
document.querySelectorAll('[data-qty]').forEach(b=>{const i=+b.dataset.qty;b.textContent=sz.tires[i]+'개';b.setAttribute('aria-pressed',chosen.includes('tire')&&i===tireIdx)});
const t=$('total');
t.classList.toggle('empty',!chosen.length);
t.textContent=chosen.length?`${won(lo)}~${won(hi)}원`:'손볼 곳을 눌러 보세요';
$('time').textContent=chosen.length?`${sz.name} ${chosen.length}곳 · 걸리는 시간 약 ${fmtMin(min)}`:`${sz.name} · 비용과 시간이 여기에 나옵니다`;
scene.setAttribute('aria-label',`리프트에 올라간 ${sz.name}. ${chosen.length?'새것으로 바꿔 본 곳: '+S.parts.filter(p=>chosen.includes(p.id)).map(nameOf).join(', '):'아직 고른 곳이 없습니다'}`);
};

$('tires').innerHTML=[0,1].map(i=>`<button type="button" data-qty="${i}"></button>`).join('');
const toggle=id=>{if(!has(id))return;chosen=chosen.includes(id)?chosen.filter(x=>x!==id):[...chosen,id];changed()};
$('parts').addEventListener('click',e=>{const b=e.target.closest('[data-btn]');if(b)toggle(b.dataset.btn)});
const near=(x,y)=>[...scene.querySelectorAll('.pin')].map(g=>{const b=g.getBoundingClientRect();return {id:g.dataset.part,d:Math.hypot(x-b.x-b.width/2,y-b.y-b.height/2),r:Math.max(22,b.width/2)}}).filter(p=>p.d<=p.r).sort((a,b)=>a.d-b.d)[0];
scene.addEventListener('click',e=>{const p=near(e.clientX,e.clientY),g=e.target.closest('[data-part]');if(p)toggle(p.id);else if(g)toggle(g.dataset.part)});
$('tires').addEventListener('click',e=>{const b=e.target.closest('[data-qty]');if(!b)return;const i=+b.dataset.qty;tireIdx=i;if(!chosen.includes('tire'))chosen=[...chosen,'tire'];changed()});
$('sizes').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b)pickSize(b.dataset.size)});

const paint=id=>{themeId=(S.themes.find(t=>t.id===id)||S.themes[0]).id;document.body.dataset.d=themeId;update();keep()};
window.paintShop=paint;
$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

const form=$('form'),KEY='garage-ask',kinds=['정비 문의','타이어 교체','방문 날짜 바꾸기','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}

let summary='';
const syncText=()=>{const ta=$('f-text'),rest=ta.value.replace(/^\[고른 내용\][^\n]*(\n\n|\n|$)/gm,'');
ta.value=summary?(rest?`${summary}\n\n${rest}`:summary):rest;save()};
function plan(sz,qty,lo,hi,min){
const list=S.parts.filter(p=>chosen.includes(p.id)),on=list.length>0;
const names=list.map(p=>p.id==='tire'?`${nameOf(p)} ${qty}개`:nameOf(p)).join(', ');
const cost=on?`${won(lo)}~${won(hi)}원`:'',time=on?`약 ${fmtMin(min)}`:'';
$('f-size').value=sz.name;$('f-parts').value=names||'없음';$('f-tires').value=list.some(p=>p.id==='tire')?qty+'개':'없음';$('f-won').value=cost||'없음';$('f-time').value=time||'없음';
summary=on?`[고른 내용] ${sz.name} / ${names} / ${cost} / ${time}`:'';
$('slip').innerHTML=`<h3>작업 전표</h3><dl><dt>차 크기</dt><dd>${esc(sz.name)}</dd><dt>손볼 곳</dt><dd>${esc(names||'아직 고르지 않았습니다')}</dd><dt>걸리는 시간</dt><dd>${time||'-'}</dd></dl><p><span>예상 금액</span><strong>${cost||'-'}</strong></p><small>${esc(S.note)}</small>`;
document.querySelectorAll('[data-col]').forEach(e=>e.classList.toggle('now',e.dataset.col===sz.id));
document.querySelectorAll('[data-line]').forEach(e=>e.classList.toggle('on',chosen.includes(e.dataset.line)));
document.querySelectorAll('[data-row]').forEach(e=>e.setAttribute('aria-pressed',chosen.includes(e.dataset.row)));
}
function changed(){update();keep();syncText()}
function pickSize(id){if(id===sizeId||!S.sizes.some(z=>z.id===id))return;sizeId=id;draw();changed()}
for(const id of ['priceTabs','priceHead'])$(id).addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b)pickSize(b.dataset.size)});
$('priceBody').addEventListener('click',e=>{const b=e.target.closest('[data-row]');if(b)toggle(b.dataset.row)});

chosen=chosen.filter(has);
buildInfo();draw();paint(themeId);
if(chosen.length)syncText();
addEventListener('resize',fit);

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
