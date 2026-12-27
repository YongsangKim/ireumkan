{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const still=matchMedia('(prefers-reduced-motion:reduce)');

const roomArt=()=>{
let floor='';
for(let i=-9;i<=9;i++)floor+=`M${600+i*62} 372L${600+i*190} 560`;
const joints=[[388,90],[408,150],[434,40],[466,130],[502,70],[540,170]].map(([y,o])=>Array.from({length:8},(_,k)=>`M${o+k*165} ${y}h34`).join('')).join('');
const slats=Array.from({length:14},(_,i)=>`<rect x="${366+i*19}" y="70" width="11" height="200" rx="2" fill="#a8683c"/><rect x="${374+i*19}" y="70" width="3" height="200" fill="#6d3b1c"/>`).join('');
const whites=Array.from({length:20},(_,i)=>`M${398+i*9.4} 321v17`).join('');
const blacks=Array.from({length:19},(_,i)=>[2,6].includes(i%7)?'':`<rect x="${404+i*9.4}" y="321" width="6" height="10" fill="#141116"/>`).join('');
return `<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="창으로 저녁 햇빛이 드는 방에 업라이트 피아노와 그랜드 피아노가 놓인 연습실 그림">
<defs><linearGradient id="rw" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#f6dfae"/><stop offset="1" stop-color="#c98a57"/></linearGradient><linearGradient id="rf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8a4f2a"/><stop offset="1" stop-color="#c2834c"/></linearGradient><linearGradient id="rs" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7db1d6"/><stop offset=".65" stop-color="#f7d9a8"/><stop offset="1" stop-color="#f0a86a"/></linearGradient><linearGradient id="rl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#4a454e"/><stop offset=".4" stop-color="#1b181d"/><stop offset="1" stop-color="#09080a"/></linearGradient><radialGradient id="rg"><stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="372" fill="url(#rw)"/><rect y="372" width="1200" height="188" fill="url(#rf)"/>
<path d="${floor}" stroke="#5e3015" stroke-width="1.6" opacity=".6"/><path d="${joints}" stroke="#5e3015" stroke-width="1.6" opacity=".6"/><rect y="362" width="1200" height="12" fill="#6d3b1c"/><rect y="372" width="1200" height="14" fill="#000" opacity=".16"/>
<rect x="60" y="44" width="240" height="252" fill="#fff6e2"/><rect x="72" y="56" width="216" height="228" fill="url(#rs)"/><path d="M72 250q30-34 60-12t62-20 94 10v56H72Z" fill="#8f6a78"/><circle cx="232" cy="190" r="22" fill="#fff0bd"/><path d="M180 56V284M72 160H288" stroke="#fff6e2" stroke-width="9"/><rect x="50" y="292" width="260" height="14" rx="3" fill="#fffaf0"/><rect x="56" y="306" width="248" height="7" fill="#000" opacity=".18"/>
<path d="M36 30H96Q92 170 64 214Q94 260 92 352H36Z" fill="#8e1b30"/><path d="M324 30H264Q268 170 296 214Q266 260 268 352H324Z" fill="#8e1b30"/><path d="M52 34Q56 160 48 348M76 34Q72 140 62 208M308 34Q304 160 312 348M284 34Q288 140 298 208" stroke="#5e0d1d" stroke-width="7" fill="none"/><rect x="28" y="24" width="304" height="10" rx="5" fill="#b98b3e"/>
<path d="M90 390H290L520 556H230Z" fill="#ffe7b0" opacity=".3"/><path d="M188 390L372 556M140 456H376" stroke="#8a4f2a" stroke-width="8" opacity=".5"/>
<rect x="356" y="60" width="284" height="220" rx="4" fill="#3f2112"/>${slats}
<ellipse cx="514" cy="456" rx="160" ry="14" fill="#000" opacity=".35"/>
<rect x="382" y="200" width="224" height="250" rx="4" fill="url(#rl)"/><rect x="374" y="190" width="240" height="16" rx="4" fill="#2c272f"/><path d="M378 193H610" stroke="#8d8593" stroke-width="2"/><rect x="398" y="220" width="192" height="72" rx="3" fill="none" stroke="#57505c" stroke-width="2"/>
<path d="M448 242h92v56h-92Z" fill="#fbf3df"/><path d="M456 254h76M456 262h76M456 270h76M456 278h76M494 242v56" stroke="#7a6650" stroke-width="1.2"/><path d="M430 298h128v7H430Z" fill="#3b353f"/>
<rect x="372" y="312" width="244" height="9" fill="#38323c"/><rect x="389" y="321" width="207" height="17" fill="#fbf4e2"/><path d="${whites}" stroke="#a89678"/>${blacks}<rect x="372" y="338" width="244" height="13" fill="#211d24"/><path d="M372 339H616" stroke="#6a626f" stroke-width="2"/>
<path d="M386 351h14v98h-14ZM588 351h14v98h-14Z" fill="#171419"/><rect x="406" y="366" width="176" height="68" rx="3" fill="none" stroke="#39343e" stroke-width="2"/><path d="M472 440h8v12h-8ZM492 440h8v12h-8ZM512 440h8v12h-8Z" fill="#d6a84e"/>
<ellipse cx="494" cy="508" rx="78" ry="9" fill="#000" opacity=".35"/><path d="M438 458l-6 50M550 458l6 50M462 458v40M526 458v40" stroke="#1b181d" stroke-width="9" stroke-linecap="round"/><rect x="424" y="440" width="140" height="22" rx="8" fill="#9a1b2e"/><path d="M430 445h128" stroke="#d94a5c" stroke-width="3" stroke-linecap="round"/>
<circle cx="900" cy="150" r="150" fill="url(#rg)"/><path d="M900 0V92" stroke="#2c1a10" stroke-width="3"/><path d="M856 126Q862 90 900 90T944 126Z" fill="#b98b3e"/><ellipse cx="900" cy="127" rx="44" ry="7" fill="#fff3c4"/>
<ellipse cx="930" cy="506" rx="230" ry="24" fill="#000" opacity=".35"/>
<path d="M742 290L1010 112Q1090 130 1128 292Z" fill="url(#rl)"/><path d="M764 286L1008 130Q1070 146 1106 284Z" fill="#6b3018"/><path d="M790 282L1010 152M822 282L1030 168M858 282L1052 190M896 282L1072 214" stroke="#d6a84e" stroke-width="1.6" opacity=".8"/><path d="M742 290L1010 112" stroke="#9d95a3" stroke-width="2"/><path d="M1012 290L1040 138" stroke="#2c272f" stroke-width="6"/>
<path d="M700 292H1110Q1164 298 1146 340Q1130 362 1060 366Q1010 372 994 392H700Z" fill="url(#rl)"/><path d="M704 295H1110Q1150 299 1148 322" stroke="#a49cab" stroke-width="2.5" fill="none"/><path d="M720 372Q880 366 990 372" stroke="#4a454e" stroke-width="2" fill="none"/>
<path d="M664 340H806V366H664Z" fill="#fbf4e2"/><path d="${Array.from({length:14},(_,i)=>`M${674+i*10} 340v26`).join('')}" stroke="#a89678"/>${Array.from({length:13},(_,i)=>[2,6].includes(i%7)?'':`<rect x="${671+i*10}" y="340" width="6.5" height="16" fill="#141116"/>`).join('')}<path d="M656 326h14v66h-14ZM656 366H806v24H656Z" fill="#1b181d"/><path d="M658 368H804" stroke="#6a626f" stroke-width="2"/>
<path d="M692 388h22l-6 112h-10ZM960 390h24l-6 108h-12ZM1096 362h22l-6 112h-10Z" fill="#121014"/><path d="M696 390l2 108M965 392l2 104M1100 364l2 108" stroke="#57505c" stroke-width="3"/><circle cx="703" cy="503" r="7" fill="#d6a84e"/><circle cx="972" cy="501" r="7" fill="#d6a84e"/><circle cx="1107" cy="477" r="7" fill="#d6a84e"/>
<path d="M812 390v82M842 390v82M820 446h16" stroke="#1b181d" stroke-width="5"/><path d="M808 474h38" stroke="#d6a84e" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="1166" cy="432" rx="42" ry="8" fill="#000" opacity=".35"/><path d="M1138 380h50l-8 52h-34Z" fill="#a9502e"/><path d="M1134 374h58v10h-58Z" fill="#c4663c"/><path d="M1163 376C1110 340 1116 290 1130 268C1152 296 1166 330 1163 376C1160 310 1166 250 1192 226C1204 270 1190 340 1163 376Z" fill="#35664a"/></svg>`};

const faceArt=(i,t)=>{
const k=i%2,id='fa'+i,
bg=[['#9a1b2e','#4e0914'],['#2a4a82','#101f42']][k],cloth=[['#f4e6c8','#cdb98f'],['#3f5a46','#23362a']][k],hair=[['#2b1a14','#6a4433'],['#17120f','#4a403a']][k];
const back=k?'':`<path d="M118 190C104 80 170 52 206 54C282 56 302 122 292 196C286 262 310 300 322 340C280 366 244 344 236 300L170 300C160 350 122 362 82 340C108 300 122 262 118 190Z" fill="${hair[0]}"/>`;
const front=k?`<path d="M134 178C118 104 156 66 206 66C260 62 290 100 278 176C272 146 262 132 250 122C214 140 170 142 146 132C138 146 136 160 134 178Z" fill="${hair[0]}"/><path d="M160 98Q200 70 252 92M170 116Q214 100 260 116" stroke="${hair[1]}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M136 182C128 108 160 74 210 76C252 76 282 108 278 178C258 160 244 132 236 112C212 142 176 160 136 182Z" fill="${hair[0]}"/><path d="M152 144Q190 126 224 92M146 112Q168 86 204 82" stroke="${hair[1]}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const glasses=k?`<g fill="#fff" fill-opacity=".14" stroke="#2b2320" stroke-width="4"><rect x="152" y="172" width="44" height="32" rx="12"/><rect x="220" y="172" width="44" height="32" rx="12"/></g><path d="M196 182q12-6 24 0M152 182l-16-4M264 182l14-4" stroke="#2b2320" stroke-width="4" fill="none"/>`:'';
return `<svg viewBox="0 0 416 480" role="img" aria-label="${esc(t.name)} ${esc(t.role)} 그림">
<defs><linearGradient id="${id}b" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#f7d3b6"/><stop offset="1" stop-color="#d9a384"/></linearGradient><clipPath id="${id}c"><path d="M20 480V208C20 90 104 12 208 12S396 90 396 208V480Z"/></clipPath></defs>
<g clip-path="url(#${id}c)"><rect width="416" height="480" fill="url(#${id}b)"/><path d="M20 150L250 12H330L20 260Z" fill="#fff" opacity=".1"/>
${[96,108,120,132,144].map(y=>`<path d="M20 ${y}Q120 ${y-34} 208 ${y}T396 ${y-6}" stroke="#f2c870" stroke-width="1.6" fill="none" opacity=".55"/>`).join('')}<g fill="#f2c870"><ellipse cx="74" cy="124" rx="11" ry="8" transform="rotate(-20 74 124)"/><path d="M83 122V76h4v46Z"/><ellipse cx="340" cy="108" rx="11" ry="8" transform="rotate(-20 340 108)"/><path d="M349 106V62h4v44Z"/></g>
${back}<path d="M46 480C52 350 110 318 172 298H244C306 318 364 350 370 480Z" fill="${cloth[0]}"/><path d="M290 326C344 354 366 390 370 480H304C312 420 306 364 290 326Z" fill="${cloth[1]}"/><path d="M96 480C100 430 106 404 116 386" stroke="${cloth[1]}" stroke-width="5" fill="none"/>
<path d="M174 244H242V304Q208 346 174 304Z" fill="url(#${id}s)"/><path d="M174 252Q208 292 242 252V274Q208 308 174 274Z" fill="#8a4a30" opacity=".28"/>
${k?`<path d="M172 298L208 346L170 362L150 310ZM244 298L208 346L246 362L266 310Z" fill="#f4ecdc"/><path d="M208 346V480" stroke="#1b2a20" stroke-width="4"/><g fill="#d6a84e"><circle cx="208" cy="380" r="5"/><circle cx="208" cy="412" r="5"/></g>`:`<path d="M170 300Q208 368 246 300" stroke="#cdb98f" stroke-width="9" fill="none"/><circle cx="208" cy="348" r="7" fill="#d6a84e"/>`}
<ellipse cx="139" cy="196" rx="12" ry="18" fill="#eec2a4"/><ellipse cx="277" cy="196" rx="12" ry="18" fill="#d9a384"/>
<path d="M140 168C140 108 172 90 208 90S276 108 276 168C276 236 246 280 208 280S140 236 140 168Z" fill="url(#${id}s)"/>
<g fill="#e58f7c" opacity=".35"><ellipse cx="164" cy="222" rx="15" ry="9"/><ellipse cx="252" cy="222" rx="15" ry="9"/></g>
<path d="M158 170q16-10 32-2M226 168q16-8 32 2" stroke="${hair[0]}" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M165 189q10-10 20 0M231 189q10-10 20 0" stroke="#2b1a14" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<path d="M208 190q-2 22-9 30q7 7 17 2" stroke="#b97f62" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M185 240q23 20 46 0" stroke="#9c3f3a" stroke-width="5" fill="#fff" stroke-linejoin="round"/>
${front}${glasses}${k?'':'<g fill="#d6a84e"><circle cx="139" cy="220" r="6"/><circle cx="277" cy="220" r="6"/></g>'}
<rect y="416" width="416" height="10" fill="#8f1a2c"/><rect y="426" width="416" height="54" fill="#fbf4e2"/><path d="${Array.from({length:13},(_,n)=>`M${n*32+32} 426v54`).join('')}" stroke="#b7a684" stroke-width="2"/>${[0,1,3,4,5,7,8,10,11,12].map(n=>`<rect x="${n*32+22}" y="426" width="20" height="33" rx="2" fill="#17141a"/>`).join('')}<rect y="426" width="416" height="6" fill="#000" opacity=".25"/></g>
<path d="M20 480V208C20 90 104 12 208 12S396 90 396 208V480" fill="none" stroke="#d6a84e" stroke-width="10"/></svg>`};

const frontArt=()=>{
const win=(x,y,w,h)=>`<rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" fill="#3c1d14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd98a"/><path d="M${x} ${y}H${x+w}V${y+14}H${x}Z" fill="#000" opacity=".18"/>`;
return `<svg viewBox="0 0 640 520" role="img" aria-label="이층 창에 불이 켜지고 피아노가 보이는 학원 건물 그림">
<defs><pattern id="br" width="44" height="22" patternUnits="userSpaceOnUse"><rect width="44" height="22" fill="#b4583c"/><path d="M0 .5H44M0 11.5H44M11 0V11M33 11V22" stroke="#8d3f2a" stroke-width="2"/></pattern><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1e2b55"/><stop offset=".7" stop-color="#6b5b86"/><stop offset="1" stop-color="#e59a72"/></linearGradient></defs>
<rect width="640" height="520" rx="10" fill="url(#sky)"/><circle cx="560" cy="70" r="24" fill="#fbeec4"/><circle cx="550" cy="62" r="22" fill="#27335d"/>
<rect x="70" y="70" width="440" height="390" fill="url(#br)"/><path d="M450 70H510V460H450Z" fill="#000" opacity=".18"/><rect x="58" y="54" width="464" height="22" fill="#e9dcc0"/><rect x="66" y="76" width="448" height="10" fill="#000" opacity=".25"/>
${win(100,112,246,126)}${win(380,112,96,126)}
<path d="M128 182L236 144Q276 152 292 182Z" fill="#241d22"/><path d="M126 182H284Q300 184 294 198H126Z" fill="#17141a"/><path d="M140 198v34M208 198v30M278 196v36" stroke="#17141a" stroke-width="8"/><path d="M258 182L266 148" stroke="#17141a" stroke-width="4"/><circle cx="318" cy="182" r="15" fill="#3a2520"/><path d="M298 238Q300 198 318 198T340 238Z" fill="#3a2520"/><path d="M428 112v126M380 176h96M223 112v26" stroke="#3c1d14" stroke-width="6"/><circle cx="223" cy="140" r="9" fill="#fff6d8"/><path d="M92 244H354V256H92ZM372 244H484V256H372Z" fill="#e9dcc0"/>
<rect x="92" y="272" width="392" height="44" rx="4" fill="#2a1210"/><text x="288" y="303" text-anchor="middle" font-size="28" textLength="${Math.min(340,S.name.length*34)}" lengthAdjust="spacingAndGlyphs" fill="#f5d58f" font-family="'Nanum Myeongjo',serif" font-weight="800">${esc(S.name)}</text>
<path d="M92 328H330L344 358H78Z" fill="#f3e6c6"/>${[0,1,2,3].map(n=>`<path d="M${120+n*58} 328h29l${(n-1.3)*3+4} 30h-32Z" fill="#9a1b2e"/>`).join('')}<path d="M86 358h250v8H86Z" fill="#000" opacity=".25"/>
${win(104,374,210,72)}<path d="M174 374v72M244 374v72" stroke="#3c1d14" stroke-width="6"/>
<rect x="372" y="338" width="100" height="122" fill="#3c1d14"/><rect x="382" y="348" width="80" height="112" fill="#7a3a22"/><rect x="394" y="360" width="56" height="48" fill="#ffd98a"/><circle cx="450" cy="420" r="5" fill="#f5d58f"/>
<path d="M0 460H640V510Q640 520 630 520H10Q0 520 0 510Z" fill="#5d5660"/><path d="M0 460H640V470H0Z" fill="#8b838e"/><path d="M104 470H314L360 512H140Z" fill="#ffd98a" opacity=".28"/><path d="M360 460h124v10H360Z" fill="#d8ccb4"/>
<ellipse cx="584" cy="468" rx="44" ry="7" fill="#000" opacity=".35"/><path d="M579 466V330h10v136Z" fill="#4a2a1c"/><circle cx="584" cy="300" r="46" fill="#3f6b4c"/><circle cx="558" cy="332" r="30" fill="#345c41"/><circle cx="606" cy="328" r="32" fill="#4c7c57"/>
<ellipse cx="36" cy="468" rx="26" ry="5" fill="#000" opacity=".35"/><path d="M33 466V304h6v162Z" fill="#211b22"/><circle cx="36" cy="292" r="30" fill="#ffd98a" opacity=".3"/><path d="M24 278h24l-4 28H28Z" fill="#ffe7ad" stroke="#211b22" stroke-width="4"/></svg>`};

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);

const STEPS={C:0,D:1,E:2,F:3,G:4,A:5,B:6},SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11},SOL={C:'도',D:'레',E:'미',F:'파',G:'솔',A:'라',B:'시'};
const parse=n=>{const m=/^([A-G])(#?)(\d)$/.exec(n);return{id:n,l:m[1],sharp:m[2]==='#',o:+m[3]}};
const step=n=>n.o*7+STEPS[n.l];
const hz=n=>440*2**(((n.o+1)*12+SEMI[n.l]+(n.sharp?1:0)-69)/12);
const sol=n=>SOL[n.l]+(n.sharp?'♯':'');
const CODES={KeyA:'C4',KeyW:'C#4',KeyS:'D4',KeyE:'D#4',KeyD:'E4',KeyF:'F4',KeyT:'F#4',KeyG:'G4',KeyY:'G#4',KeyH:'A4',KeyU:'A#4',KeyJ:'B4',KeyK:'C5'};
const LETTER=Object.fromEntries(Object.entries(CODES).map(([c,n])=>[n,c.slice(3)]));

let ac,out,muted=false;
const audio=()=>{
if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C();out=ac.createDynamicsCompressor();out.connect(ac.destination)}
if(ac.state==='suspended')ac.resume();
return ac};
const sound=n=>{
if(muted||!audio())return;
const t=ac.currentTime,f=hz(n),len=Math.max(.9,2.2-(n.o-4)*.6),lp=ac.createBiquadFilter(),g=ac.createGain();
lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*10),t);lp.frequency.exponentialRampToValueAtTime(f*2.2,t+len*.7);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.006);g.gain.exponentialRampToValueAtTime(.1,t+.22);g.gain.exponentialRampToValueAtTime(.0001,t+len);
lp.connect(g);g.connect(out);
[[1,1,'triangle'],[2.002,.32,'sine'],[3.005,.16,'sine'],[4.012,.07,'sine'],[1.003,.35,'sine']].forEach(([m,a,type])=>{const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=f*m;v.gain.setValueAtTime(a,t);v.gain.exponentialRampToValueAtTime(a*(m>1.5?.12:.8),t+len*.6);o.connect(v);v.connect(lp);o.start(t);o.stop(t+len+.05)})};

const staff=$('staff'),paper=$('paper'),noteLayer=$('notes');
const played=[];
let geo;
const clef=(x,gy,s)=>`<g transform="translate(${x} ${gy}) scale(${s})" fill="none" stroke="#2a1d16" stroke-linecap="round" stroke-linejoin="round"><path stroke-width=".15" d="M-.45 2.3C-.3 2.95.6 2.8.52 2.05L-.12-2.9C-.3-3.7.05-4.4.45-4.6C.82-4.3.82-3.4.35-2.85C-.15-2.2-1.05-1.6-1.08-.4C-1.1.6-.35 1.2.35 1.12C1 1.05 1.3.5 1.08-.1C.9-.65.2-.8-.2-.45C-.55-.1-.42.42.02.55"/><path stroke-width=".3" d="M-1.06-.55C-1.12.5-.45 1.14.25 1.13M.5-4.4C.72-4 .66-3.4.35-2.9"/><circle cx="-.36" cy="2.32" r=".3" fill="#2a1d16" stroke="none"/></g>`;
const layout=()=>{
const w=Math.round(staff.clientWidth),h=Math.round(staff.clientHeight);if(!w||!h)return;
const small=w<600,two=!small&&w<900,s=small?Math.min(12,(h-40)/8.4):Math.min(26,Math.max(10,(h-(two?66:44))/8.4));
const block=s*8.1,top=Math.max(2,(h-block-(small?32:two?50:28))/2)+s*2+(small?6:4);
const left=small?8:28,x0=left+s*(small?4.2:4.6),x1=w-(small?8:30);
geo={two,w,h,s,top,bottom:top+s*4,left,x0,x1,small,gap:(x1-x0)/12,label:top+s*4+s*2.1+(small?11:18)};
staff.setAttribute('viewBox',`0 0 ${w} ${h}`);
paper.innerHTML=[0,1,2,3,4].map(i=>`<path d="M${left} ${top+i*s}H${x1}" stroke="#6d5a46" stroke-width="1.3"/>`).join('')+`<path d="M${left} ${top}V${top+s*4}M${x1} ${top}V${top+s*4}M${x1-6} ${top}V${top+s*4}" stroke="#6d5a46" stroke-width="1.6" fill="none"/>`+clef(left+s*1.6,top+s*3,s);
drawNotes(false)};
const note=(n,x,color,ghost)=>{
const {s,bottom}=geo,rel=step(n)-30,y=bottom-rel*s/2,down=rel>=4;
let o='';
for(let k=-2;k>=rel;k-=2)o+=`<path d="M${x-s*.95} ${bottom-k*s/2}H${x+s*.95}" stroke="${color}" stroke-width="1.5"/>`;
for(let k=10;k<=rel;k+=2)o+=`<path d="M${x-s*.95} ${bottom-k*s/2}H${x+s*.95}" stroke="${color}" stroke-width="1.5"/>`;
const sx=down?x-s*.6:x+s*.6,sw=ghost?1.5:Math.max(1.4,s*.11);
o+=`<path d="M${sx} ${y}V${down?y+s*3.1:y-s*3.1}" stroke="${color}" stroke-width="${sw}"/>`;
o+=`<ellipse cx="${x}" cy="${y}" rx="${s*.66}" ry="${s*.47}" transform="rotate(-20 ${x} ${y})" fill="${ghost?'none':color}" stroke="${color}" stroke-width="${ghost?1.6:1}"/>`;
if(n.sharp){const a=x-s*1.22,u=s*.2;o+=`<path d="M${a-u} ${y-s*.75}V${y+s*.85}M${a+u} ${y-s*.85}V${y+s*.75}" stroke="${color}" stroke-width="1.3"/><path d="M${a-u*2.2} ${y-s*.2}L${a+u*2.2} ${y-s*.48}M${a-u*2.2} ${y+s*.46}L${a+u*2.2} ${y+s*.18}" stroke="${color}" stroke-width="${Math.max(1.8,s*.17)}"/>`}
return o};
const drawNotes=fresh=>{
if(!geo)return;
const {x0,gap,label,small,w,two}=geo,font=`font-family="'Gothic A1','Malgun Gothic',sans-serif" font-weight="700" text-anchor="middle"`;
if(!played.length){
const guide=S.melody.slice(0,12).map(parse),gx=i=>x0+gap*(i+.62),free=gap*(12-guide.length),room=!two&&free>=190;
noteLayer.innerHTML=guide.map((n,i)=>note(n,gx(i),'#b39b7a',true)+`<text x="${gx(i)}" y="${label}" ${font} font-size="${small?13:15}" fill="#6b5844">${sol(n)}</text>`).join('')+`<text x="${room?x0+gap*guide.length+free/2:w/2}" y="${room?label:label+(small?17:20)}" ${font} font-size="${small?13:16}" fill="#9a1b2e">보이는 대로 눌러 보세요</text>`;
staff.setAttribute('aria-label','따라 쳐 볼 가락: '+guide.map(sol).join(', ')+'. 건반을 누르면 누른 음이 적힙니다.');return}
noteLayer.innerHTML=played.map((n,i)=>{const last=i===played.length-1,c=last?'#9a1b2e':'#2a1d16';const ly=label+(small&&i%2?15:0);return `<g${last&&fresh&&!still.matches?' class="drop"':''}>${note(n,x0+gap*(i+.62),c)}<text x="${x0+gap*(i+.62)}" y="${ly}" ${font} font-size="${small?13:15}" fill="${c}">${sol(n)}</text></g>`}).join('');
staff.setAttribute('aria-label','오선보에 적힌 음: '+played.map(sol).join(', '))};
const write=n=>{played.push(n);if(played.length>12)played.shift();drawNotes(true)};

const narrow=matchMedia('(max-width:760px)'),keys=$('keys');
let oct=4,focusId='C4';
const names=o=>['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'].map(x=>x+o);
const keyEl=id=>keys.querySelector(`[data-n="${id}"]`);
const build=()=>{
const list=narrow.matches?names(oct):[...names(4),...names(5)],whites=list.filter(x=>!x.includes('#')).length,shift={C:-.1,D:.1,F:-.13,G:0,A:.13};
if(!list.includes(focusId))focusId=list[0];
let wi=0;
keys.innerHTML=list.map(id=>{const n=parse(id),black=n.sharp,letter=LETTER[id];
const pos=black?` style="left:calc(${(wi+shift[n.l]*.6)*100/whites}% - ${31/whites}%);width:${62/whites}%"`:'';
if(!black)wi++;
return `<button type="button" class="key ${black?'black':'white'}" data-n="${id}" tabindex="${id===focusId?0:-1}" aria-label="${n.o}옥타브 ${sol(n)}"${pos}>${letter?`<i>${letter}</i>`:''}${black?'':`<span>${sol(n)}</span>`}</button>`}).join('');
$('range').textContent=narrow.matches?(oct===4?'가운데 옥타브':'높은 옥타브'):'';
$('octDown').disabled=oct===4;$('octUp').disabled=oct===5};
const timers=new Map();
const down=id=>{const k=keyEl(id);if(!k)return;clearTimeout(timers.get(id));k.classList.add('on')};
const up=(id,wait=0)=>{timers.set(id,setTimeout(()=>keyEl(id)?.classList.remove('on'),wait))};
const press=(id,hold)=>{const n=parse(id);down(id);sound(n);write(n);if(!hold)up(id,220)};
const held=new Map();
keys.addEventListener('pointerdown',e=>{const k=e.target.closest('.key');if(!k||(e.pointerType==='mouse'&&e.button!==0))return;held.set(e.pointerId,k.dataset.n);press(k.dataset.n,true)});
keys.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||!held.has(e.pointerId))return;const k=e.target.closest('.key');if(!k||held.get(e.pointerId)===k.dataset.n)return;up(held.get(e.pointerId),60);held.set(e.pointerId,k.dataset.n);press(k.dataset.n,true)});
const release=e=>{const id=held.get(e.pointerId);if(!id)return;held.delete(e.pointerId);up(id,110)};
addEventListener('pointerup',release);addEventListener('pointercancel',release);
keys.addEventListener('contextmenu',e=>e.preventDefault());
keys.addEventListener('click',e=>{const k=e.target.closest('.key');if(k&&e.detail===0)press(k.dataset.n)});
keys.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const all=[...keys.children],i=all.indexOf(document.activeElement),next=all[i+(e.key==='ArrowRight'?1:-1)];if(!next)return;all[i].tabIndex=-1;next.tabIndex=0;focusId=next.dataset.n;next.focus()});
document.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable]'))return;let id=CODES[e.code];if(!id)return;if(narrow.matches){const n=+id.slice(-1)-4+oct;id=id.slice(0,-1)+n;if(!keyEl(id)){const t=parse(id);sound(t);write(t);return}}e.preventDefault();press(id,true)});
document.addEventListener('keyup',e=>{let id=CODES[e.code];if(!id)return;if(narrow.matches)id=id.slice(0,-1)+(+id.slice(-1)-4+oct);up(id,100)});
$('octDown').onclick=()=>{oct=4;build()};$('octUp').onclick=()=>{oct=5;build()};
narrow.addEventListener('change',()=>{stop();build()});

$('metro').innerHTML=`<svg viewBox="0 0 110 180"><defs><linearGradient id="wood" x1="0" x2="1"><stop offset="0" stop-color="#8a4a26"/><stop offset=".45" stop-color="#a9623a"/><stop offset="1" stop-color="#4c2210"/></linearGradient><linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#fbe3a1"/><stop offset=".5" stop-color="#c99a45"/><stop offset="1" stop-color="#7d5a1f"/></linearGradient></defs><ellipse cx="62" cy="174" rx="48" ry="6" fill="#000" opacity=".38"/><path d="M39 8H71L98 164H12Z" fill="url(#wood)"/><path d="M71 8 98 164H86L65 8Z" fill="#2b1108" opacity=".35"/><path d="M42 20H66L80 126H28Z" fill="#f3e6c6"/><path d="M42 20H66L67 28H41Z" fill="#000" opacity=".18"/><path d="${[0,1,2,3,4,5,6,7,8].map(i=>`M46 ${38+i*9}h6M58 ${38+i*9}h6`).join('')}" stroke="#5b4632" stroke-width="1.2"/><g class="arm"><path d="M55 136V18" stroke="#35302b" stroke-width="3.2" stroke-linecap="round"/><path d="M45 50H65L62 66H48Z" fill="url(#brass)"/></g><path d="M16 130H94L98 164H12Z" fill="url(#wood)"/><path d="M16 130H94V134H16Z" fill="#f4c27e" opacity=".4"/><circle cx="55" cy="147" r="7" fill="url(#brass)"/><path d="M10 164H100V172H10Z" fill="#3a190b"/></svg>`;

let tune=[];
const stop=()=>{tune.forEach(clearTimeout);tune=[];$('listen').textContent='들어 보기';$('metro').classList.remove('tick');keys.querySelectorAll('.on').forEach(k=>k.classList.remove('on'))};
$('listen').onclick=()=>{
if(tune.length){stop();return}
audio();
if(narrow.matches){const o=+S.melody[0].slice(-1);if(o!==oct){oct=o;build()}}
played.length=0;drawNotes(false);
$('listen').textContent='멈추기';$('metro').classList.add('tick');
tune=S.melody.map((id,i)=>setTimeout(()=>{if(narrow.matches&&+id.slice(-1)!==oct){oct=+id.slice(-1);build()}press(id)},i*480));
tune.push(setTimeout(stop,S.melody.length*480+500))};
$('mute').onclick=()=>{muted=!muted;$('mute').setAttribute('aria-pressed',muted);if(out){out.disconnect();if(!muted)out.connect(ac.destination)}};
$('clear').onclick=()=>{stop();played.length=0;drawNotes(false)};

const KEY_C='piano-plan';
let plan={...S.initial,theme:S.start};
try{Object.assign(plan,JSON.parse(sessionStorage.getItem(KEY_C)||'{}'))}catch{}
const fix=(v,list,d)=>list.includes(v)?v:list.includes(d)?d:list[0];
plan.learner=fix(plan.learner,S.learners.map(x=>x.id),S.initial.learner);
plan.times=fix(plan.times,S.times,S.initial.times);
plan.length=fix(plan.length,S.lengths,S.initial.length);
plan.theme=fix(plan.theme,S.themes.map(x=>x.id),S.start);
const seg=(el,key,list)=>{$(el).innerHTML=list.map(([v,t])=>`<button type="button" data-v="${v}">${esc(t)}</button>`).join('');
$(el).onclick=e=>{const b=e.target.closest('button');if(!b)return;plan[key]=list.find(([v])=>String(v)===b.dataset.v)[0];choose()}};
seg('learners','learner',S.learners.map(x=>[x.id,x.name]));
seg('times','times',S.times.map(x=>[x,x+'번']));
seg('lengths','length',S.lengths.map(x=>[x,x+'분']));
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}" title="${esc(t.name)}"><i></i></button>`).join('');
const DAYS=Object.keys(S.hours).filter(d=>S.hours[d]);
const openSlot=(d,t)=>DAYS.includes(d)&&t>=S.hours[d][0]&&t<S.hours[d][1];
const freeSlot=(d,t)=>openSlot(d,t)&&!(S.timetable.taken[d]||[]).includes(t);
if(!plan.time||!freeSlot(plan.time.day,plan.time.slot))plan.time=null;
plan.touched=!!plan.touched;
const priceOf=(who,len,times)=>{const v=who.fee?.[len]?.[S.times.indexOf(times)];return Number.isFinite(v)?won(v):'상담 후 안내'};
const current=()=>{const who=S.learners.find(x=>x.id===plan.learner);return{who,price:priceOf(who,plan.length,plan.times),time:plan.time?`${plan.time.day}요일 ${plan.time.slot}`:''}};

$('feeTable').innerHTML=`<table class="fees"><thead><tr><th scope="col">배우는 사람</th>${S.times.map(n=>`<th scope="col">일주일에 ${n}번</th>`).join('')}</tr></thead><tbody>${S.learners.map(w=>`<tr><th scope="row"><b>${esc(w.name)}</b><span>${esc(w.note)}</span></th>${S.times.map(n=>`<td><em>주 ${n}번</em>${S.lengths.map(l=>`<button type="button" data-w="${w.id}" data-n="${n}" data-l="${l}"><span>${l}분</span><strong>${priceOf(w,l,n)}</strong></button>`).join('')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
$('feeTable').onclick=e=>{const b=e.target.closest('button');if(!b)return;plan.learner=b.dataset.w;plan.times=+b.dataset.n;plan.length=+b.dataset.l;choose()};

const slots=S.timetable.slots.filter(t=>DAYS.some(d=>openSlot(d,t)));
$('slots').innerHTML=`<caption class="sr">요일과 시간별 빈자리</caption><thead><tr><th scope="col">시간</th>${DAYS.map(d=>`<th scope="col">${d}</th>`).join('')}</tr></thead><tbody>${slots.map(t=>`<tr><th scope="row">${t}</th>${DAYS.map(d=>!openSlot(d,t)?'<td class="shut"><span class="sr">수업 없음</span></td>':freeSlot(d,t)?`<td><button type="button" data-d="${d}" data-t="${t}" aria-label="${d}요일 ${t} 빈자리">빈자리</button></td>`:'<td><span class="busy">수업 중</span></td>').join('')}</tr>`).join('')}</tbody>`;
$('slots').onclick=e=>{const b=e.target.closest('button');if(!b)return;const same=plan.time&&plan.time.day===b.dataset.d&&plan.time.slot===b.dataset.t;plan.time=same?null:{day:b.dataset.d,slot:b.dataset.t};choose()};

const mini=(notes,i,last)=>{const gap=14,bottom=96,all=notes.map(parse);
let o=[0,1,2,3,4].map(k=>`<path d="M0 ${40+k*gap}H300" stroke="currentColor" stroke-width="1.4"/>`).join('');
o+=`<path d="M299 40V96" stroke="currentColor" stroke-width="${last?7:2}"/>${last?'<path d="M290 40V96" stroke="currentColor" stroke-width="2"/>':''}`;
if(!i)o+=clef(30,82,14).replaceAll('#2a1d16','currentColor');
const x0=i?30:68,w=(284-x0)/all.length;
all.forEach((n,k)=>{const rel=step(n)-30,x=x0+w*(k+.5),y=bottom-rel*gap/2,down=rel>=4,sx=down?x-8.5:x+8.5;
for(let q=-2;q>=rel;q-=2)o+=`<path d="M${x-14} ${bottom-q*gap/2}h28" stroke="currentColor" stroke-width="1.6"/>`;
o+=`<path d="M${sx} ${y}V${down?y+42:y-42}" stroke="currentColor" stroke-width="1.8"/><ellipse cx="${x}" cy="${y}" rx="9.4" ry="6.7" transform="rotate(-20 ${x} ${y})" fill="currentColor"/><text x="${x}" y="146" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${sol(n)}</text>`});
return `<svg viewBox="0 0 300 156" role="img" aria-label="${all.map(sol).join(', ')}">${o}</svg>`};
$('measures').style.setProperty('--n',S.firstMonth.length);
$('measures').innerHTML=S.firstMonth.map((m,i)=>`<li>${mini(m.notes,i,i===S.firstMonth.length-1)}<div><p class="wk">${esc(m.week)}</p><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p><button type="button" data-m="${i}">이 마디 들어 보기</button></div></li>`).join('');
let bar=[];
$('measures').onclick=e=>{const b=e.target.closest('button');if(!b)return;bar.forEach(clearTimeout);audio();bar=S.firstMonth[b.dataset.m].notes.map((n,i)=>setTimeout(()=>sound(parse(n)),i*450))};

const photo=(box,src,alt,art)=>{if(!src){box.innerHTML=art;return}const img=new Image();img.alt=alt;img.onerror=()=>{box.innerHTML=art};box.innerHTML='';box.append(img);img.src=src};
photo($('roomArt'),S.room.image,'연습실',roomArt());
$('roomList').innerHTML=S.room.items.map(t=>`<li>${esc(t)}</li>`).join('');
$('people').innerHTML=S.teachers.map(t=>`<article><div class="face"></div><div class="who"><h3>${esc(t.name)}<small>${esc(t.role)}</small></h3><p>${esc(t.bio)}</p></div></article>`).join('');
document.querySelectorAll('.face').forEach((el,i)=>photo(el,S.teachers[i].image,S.teachers[i].name+' '+S.teachers[i].role,faceArt(i,S.teachers[i])));
$('front').innerHTML=frontArt();
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const form=$('form'),KEY='piano-ask',kinds=['상담 예약','체험 수업','시간 변경','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}

const summary=()=>{const c=current();return `[수업 문의] ${c.who.name} / 주 ${plan.times}번 ${plan.length}분 / 한 달 ${c.price}${c.time?' / '+c.time:''}`};
const syncText=()=>{const ta=$('f-text'),rest=ta.value.replace(/^\[수업 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');ta.value=rest?`${summary()}\n\n${rest}`:summary();save()};
const choose=()=>{plan.touched=true;update();syncText();result.textContent=''};

const update=()=>{
const c=current();
$('fee').textContent=c.price;
$('f-who').value=c.who.name;$('f-count').value=`주 ${plan.times}번`;$('f-len').value=`${plan.length}분`;$('f-fee').value=c.price;$('f-time').value=c.time;
$('feeTable').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===plan.learner&&+b.dataset.n===plan.times&&+b.dataset.l===plan.length));
$('slots').querySelectorAll('button').forEach(b=>{const on=!!plan.time&&plan.time.day===b.dataset.d&&plan.time.slot===b.dataset.t;b.setAttribute('aria-pressed',on);b.textContent=on?'고름':'빈자리'});
$('chosen').textContent=c.time?`${c.time}, ${c.who.name} ${plan.length}분 수업`:'고른 시간이 없습니다.';
$('goTime').hidden=!c.time;
$('slip').innerHTML=[['배우는 사람',c.who.name],['수업',`주 ${plan.times}번, ${plan.length}분`],['원하는 시간',c.time||'시간표에서 고를 수 있습니다'],['한 달 수강료',c.price]].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
[['learners',plan.learner],['times',plan.times],['lengths',plan.length]].forEach(([el,v])=>$(el).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(v))));
$('themes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===plan.theme));
try{sessionStorage.setItem(KEY_C,JSON.stringify(plan))}catch{}};
const paint=id=>{plan.theme=S.themes.some(t=>t.id===id)?id:S.themes[0].id;document.body.dataset.d=plan.theme;update()};
window.paintShop=paint;
$('themes').onclick=e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)};

build();
paint(plan.theme);
if(plan.touched)syncText();
new ResizeObserver(layout).observe(staff);
document.fonts?.ready.then(layout);

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);plan.touched=true;update();syncText()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
