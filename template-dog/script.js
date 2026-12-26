{
const Dog=(()=>{
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hex(a),y=hex(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),f=n=>n.toFixed(1);
const tones=(c,k=0)=>[0,.3,.6,1,1.35,1.7].map(t=>mix(t<=1?mix(c.dark,c.base,t):mix(c.base,c.light,(t-1)/.7),c.deep,k));
const COAT={
cream:{base:'#fbeeda',light:'#fffdf7',dark:'#dcc19b',deep:'#a98a68',face:'#fffaf0',ear:'#f0d9b6'},
silver:{base:'#8d8f96',light:'#c3c5c9',dark:'#5e6068',deep:'#3c3e46',face:'#f4efe6',ear:'#6b6d75'},
gold:{base:'#e5a552',light:'#f8cf8c',dark:'#b87430',deep:'#8a5120',face:'#fae0b4',ear:'#c98238'},
cocoa:{base:'#8f5a3c',light:'#bb8460',dark:'#633a25',deep:'#432516',face:'#e8c6a2',ear:'#74452c'},
apricot:{base:'#efb27c',light:'#fcd8ae',dark:'#c98450',deep:'#9a5d33',face:'#fde8cd',ear:'#dc9760'},
ink:{base:'#3f3d42',light:'#6b686f',dark:'#29272c',deep:'#19181b',face:'#c9a27a',ear:'#312f34'}};
const BODY={
small:{body:[[268,400,52],[322,408,44],[378,400,51]],neck:[[240,330,44],[262,388,50]],head:[238,262,98],muz:[40,31,.4],ear:[.86,-.4,1.02,.46,25,34],near:[[264,414,24,15],[386,412,38,15]],far:[[300,414,20,14],[354,412,30,14]],tail:[[418,376,13],[448,340,14],[448,302,19]],grow:.9},
medium:{body:[[250,352,72],[330,362,58],[410,352,67]],neck:[[224,262,52],[246,330,66]],head:[218,186,94],muz:[46,37,.42],ear:[.78,-.5,1.06,.5,25,34],near:[[242,382,32,19],[422,372,52,19]],far:[[290,380,28,17],[378,372,42,18]],tail:[[462,320,16],[500,284,15],[512,236,17]],grow:1},
large:{body:[[250,294,84],[346,304,67],[444,290,76]],neck:[[212,190,56],[240,264,78]],head:[202,122,92],muz:[50,42,.52],ear:[.8,-.4,1.02,.62,26,35],near:[[240,332,40,23],[458,316,62,23]],far:[[294,330,34,20],[406,316,52,22]],tail:[[508,254,18],[556,276,19],[598,240,15]],grow:1.08}};
const GROUND=520;
const field=(chain,x,y)=>{let best=[1e9,0,0,1];for(let i=0;i<Math.max(1,chain.length-1);i++){const a=chain[i],b=chain[i+1]||a,dx=b[0]-a[0],dy=b[1]-a[1],q=dx*dx+dy*dy,t=q?clamp(((x-a[0])*dx+(y-a[1])*dy)/q,0,1):0,r=a[2]+(b[2]-a[2])*t,vx=x-a[0]-dx*t,vy=y-a[1]-dy*t,l=Math.hypot(vx,vy)||.01,d=l-r;if(d<best[0])best=[d,vx/l,vy/l,r]}return best};
const solid=(chain,grow,fill)=>chain.map(c=>`<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(c[2]+grow)}" fill="${fill}"/>`).join('')+chain.slice(1).map((b,i)=>{const a=chain[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,m=Math.atan2(dy,dx),k=Math.acos(clamp((a[2]-b[2])/l,-1,1)),p=(c,s)=>`${f(c[0]+Math.cos(m+s*k)*(c[2]+grow))} ${f(c[1]+Math.sin(m+s*k)*(c[2]+grow))}`;return `<path d="M${p(a,1)}L${p(b,1)}L${p(b,-1)}L${p(a,-1)}Z" fill="${fill}"/>`}).join('');
const lock=(x,y,ax,ay,bx,by,w,fill,edge,tip)=>{const l=Math.hypot(bx-x,by-y)||1,nx=-(by-y)/l*w/2,ny=(bx-x)/l*w/2,ux=(bx-ax),uy=(by-ay),m=Math.hypot(ux,uy)||1,tx=-uy/m*w/2*tip,ty=ux/m*w/2*tip,cx=ux/m*w*tip*.75,cy=uy/m*w*tip*.75;return `<path d="M${f(x-nx*.7)} ${f(y-ny*.7)}Q${f(ax-nx*1.15)} ${f(ay-ny*1.15)} ${f(bx-tx)} ${f(by-ty)}Q${f(bx+cx)} ${f(by+cy)} ${f(bx+tx)} ${f(by+ty)}Q${f(ax+nx*1.15)} ${f(ay+ny*1.15)} ${f(x+nx*.7)} ${f(y+ny*.7)}" fill="${fill}"${edge?` stroke="${edge}" stroke-width="1.3" stroke-opacity=".3"`:''}/>`};
let uid=0,wide=1;
const shade=(chain,grow,pal)=>{const k='dg'+(++uid),y0=Math.min(...chain.map(c=>c[1]-c[2])),y1=Math.max(...chain.map(c=>c[1]+c[2])),x0=Math.min(...chain.map(c=>c[0]-c[2]))-9,x1=Math.max(...chain.map(c=>c[0]+c[2]))+9;return `<clipPath id="${k}">${solid(chain,grow,'#000')}</clipPath><g clip-path="url(#${k})"><path d="M${f(x0)} ${f(y0+(y1-y0)*.72)}Q${f((x0+x1)/2)} ${f(y0+(y1-y0)*.86)} ${f(x1)} ${f(y0+(y1-y0)*.5)}V${f(y1+9)}H${f(x0)}Z" fill="${pal[1]}" opacity=".5"/><path d="M${f(x0)} ${f(y0-9)}H${f(x1)}V${f(y0+(y1-y0)*.16)}Q${f((x0+x1)/2)} ${f(y0+(y1-y0)*.3)} ${f(x0)} ${f(y0+(y1-y0)*.3)}Z" fill="${pal[4]}" opacity=".6"/></g>`};
const smooth=c=>c.length<3?c:c.slice(1).flatMap((b,i)=>{const a=c[i],p=c[i-1]||a,q=c[i+2]||b;return[0,.25,.5,.75].map(t=>[0,1,2].map(k=>.5*(2*a[k]+(b[k]-p[k])*t+(2*p[k]-5*a[k]+4*b[k]-q[k])*t*t+(3*a[k]-p[k]-3*b[k]+q[k])*t*t*t)))}).concat([c[c.length-1]]);
const fur=(bones,L,pal,o)=>{const chain=smooth(bones);if(o.short)L=3;else L=Math.max(L,8.6);const R=seeded(o.seed||7),gap=(o.gap||15)*wide,ys=chain.map(c=>c[1]-c[2]),ye=chain.map(c=>c[1]+c[2]),xs=chain.map(c=>c[0]-c[2]),xe=chain.map(c=>c[0]+c[2]),y0=Math.min(...ys),y1=Math.max(...ye),x0=Math.min(...xs),x1=Math.max(...xe),list=[],sag=clamp(L/62,.12,1),tip=clamp(1-(L-16)/34,.12,.8),calm=1-.62*clamp((L-32)/36,0,1);
let row=0;for(let y=y0;y<=y1;y+=gap*.84,row++)for(let x=x0+(row%2)*gap/2;x<=x1;x+=gap){const px=x+(R()-.5)*gap*.6,py=y+(R()-.5)*gap*.6,q=R(),z=R(),[d,nx,ny,r]=field(chain,px,py);if(d>(L<8.5?-1:2.5)||L<8.5&&(z>.42||d>-7))continue;const e=clamp(1+d/r,0,1),big=clamp((L-32)/36,0,1),k=o.len?o.len(px,py,e):1,l=L<8.5?9:Math.max(4,L*k*(.8+.42*q)),out=o.radial?Math.pow(e,1.3)*(1-.3*big):clamp((e-(o.edge||.35))/(.95-(o.edge||.35)),0,1)**1.4*calm,g=o.flow?o.flow(px,py):[0,1];
const ax=px+(nx*out*.95+g[0]*(1-out*.8)*.6)*l*.55,ay=py+(ny*out*.95+g[1]*(1-out*.8)*.6)*l*.55;let bx=ax+(nx*out*(.75-sag*.45)+g[0]*(.3+sag*.4))*l*.6,by=ay+(ny*out*(.75-sag*.45)+g[1]*(.24+sag*.62)+big*.5)*l*.6;by=Math.min(by,GROUND-1-q*3);
const v=clamp((py-y0)/(y1-y0||1),0,1),tone=clamp(Math.round(4.5-v*3.3-Math.max(0,nx)*out*.7+(z-.5)*(L<8?.9:1.25)),0,5);list.push([o.rank?o.rank(px,py):-py,lock(px,py,ax,Math.min(ay,GROUND-2),bx,by,L<8.5?2.6:gap*1.15+l*.1,L<8.5?pal[2]:pal[tone],L<8.5?0:pal[0],tip)])}
return solid(chain,L*.2,pal[3])+(L<14&&!o.flat?shade(chain,L*.2,pal):'')+list.sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join('')};
const draw=o=>{wide=o.wide||1;const B=BODY[o.size]||BODY.small,C=COAT[o.coat]||COAT.cream,len=p=>(o.cut&&o.cut[p]!=null?o.cut[p]:o.len)*B.grow,P=tones(C),F=tones(C,.26),[hx,hy,r]=B.head,back=()=>[.42,1],id=o.id||'d';
const paw=(x,w,c,far)=>`<path d="M${f(x-w*1.62)} ${GROUND-1}Q${f(x-w*1.8)} ${f(GROUND-w*1.25)} ${f(x-w*.35)} ${f(GROUND-w*1.3)}Q${f(x+w*1.08)} ${f(GROUND-w*1.2)} ${f(x+w*1.02)} ${GROUND-1}Z" fill="${c}"/>${far?'':`<path d="M${f(x-w*1)} ${GROUND-3}v${f(-w*.45)}M${f(x-w*.35)} ${GROUND-3}v${f(-w*.45)}" stroke="${P[0]}" stroke-width="2.4" stroke-linecap="round"/>`}`;
const leg=(l,i,far)=>{const [x,y,a,b]=l,hind=i===1,ch=hind?[[x,y,a],[x-b*.3,y+(GROUND-y)*.42,b*1.45],[x+b*.75,y+(GROUND-y)*.68,b*.86],[x+b*.1,GROUND-b*.95,b*.9]]:[[x,y,a],[x,(y+GROUND)/2,b*1.02],[x-1,GROUND-b*.95,b*.92]];const pw=paw(x-2,b*1.1,far?F[3]:P[4],far),fl=fur(ch,len('legs')*.8,far?F:P,{flat:1,edge:.6,short:S('legs'),seed:31+i*7+(far?3:0),gap:13,len:(px,py)=>py<y+10?.7:1});return len('legs')<18?fl+pw:pw+fl};
const short=o.len<7,S=p=>o.cut&&o.cut[p]!=null?o.cut[p]<7:short,[qx,qy,qa]=B.near[1],haunch=S('body')&&S('legs')?`<path d="M${f(qx-qa*.9)} ${f(qy+qa*.75)}Q${f(qx-qa*1.25)} ${f(qy-qa*.5)} ${f(qx-qa*.3)} ${f(qy-qa*1.05)}" fill="none" stroke="${P[1]}" stroke-width="4" stroke-linecap="round" opacity=".75"/>`:'';
const T=B.tail,HL=len('head'),long=clamp((HL-26)/26,0,1),FC=C.face,fp=tones({...C,base:mix(C.base,FC,.75),light:FC,dark:mix(C.dark,FC,.35)}),EP=tones({...C,base:C.ear,light:mix(C.ear,C.light,.5),dark:C.dark});
const ex=r*.42,ey=hy+r*.06,er=r*.158,my=hy+r*B.muz[2],[mx,mh]=B.muz,ny=my-mh*.5;
const crown=(px,py)=>{const dx=px-hx,dy=py-(hy+r*.18),l=Math.hypot(dx,dy)||1;return[dx/l+Math.sign(dx)*.25*long,dy/l*(1-long*.6)+.5*long]};
const headLen=(px,py)=>{const d=Math.hypot(px-hx,py-(hy+r*.12))/r,eye=Math.min(Math.hypot(px-hx+ex,py-ey),Math.hypot(px-hx-ex,py-ey))/r;return clamp((d-.42)*1.6,.14,.92)*clamp((eye-.12)*2.6,.25,1)};
const ear=s=>{const [a,b,c,d,w1,w2]=B.ear,ch=[[hx+s*r*a*.9,hy+r*b,w1*.8],[hx+s*r*(a+c)/2*1.04,hy+r*(b+d)/2,w2*.95],[hx+s*r*c,hy+r*d,w2*.82]];return `<g class="ear">${fur(ch,len('ears')*.95,EP,{short:S('ears'),seed:s>0?61:62,gap:13,flow:()=>[s*.12,1]})}</g>`};
const eye=s=>{const x=hx+s*ex;return `<g class="eye"><ellipse cx="${f(x)}" cy="${f(ey)}" rx="${f(er*1.18)}" ry="${f(er*1.28)}" fill="${mix(C.deep,'#1b100b',.55)}"/><ellipse cx="${f(x)}" cy="${f(ey)}" rx="${f(er)}" ry="${f(er*1.12)}" fill="#1c0f0a"/><circle cx="${f(x-er*.3)}" cy="${f(ey-er*.42)}" r="${f(er*.36)}" fill="#fff"/><circle cx="${f(x+er*.36)}" cy="${f(ey+er*.42)}" r="${f(er*.17)}" fill="#fff" opacity=".8"/></g>`};
const brow=s=>`<path d="M${f(hx+s*(ex-er*.9))} ${f(ey-er*1.95)}Q${f(hx+s*ex)} ${f(ey-er*2.45)} ${f(hx+s*(ex+er*1))} ${f(ey-er*1.8)}" fill="none" stroke="${P[0]}" stroke-width="${f(r*.045)}" stroke-linecap="round" opacity=".7"/>`;
const nw=mx*(o.size==='large'?.38:.42),face=`<path d="M${f(hx-mx*.3)} ${f(ny+mh*.86)}Q${f(hx)} ${f(ny+mh*1.9)} ${f(hx+mx*.3)} ${f(ny+mh*.86)}Z" fill="#7a2a2c"/><path d="M${f(hx-mx*.2)} ${f(ny+mh*1.02)}Q${f(hx-mx*.24)} ${f(ny+mh*1.75)} ${f(hx)} ${f(ny+mh*1.78)}Q${f(hx+mx*.24)} ${f(ny+mh*1.75)} ${f(hx+mx*.2)} ${f(ny+mh*1.02)}Z" fill="#f08a8c"/><path d="M${f(hx-mx*.62)} ${f(ny+mh*.62)}Q${f(hx-mx*.36)} ${f(ny+mh*1.08)} ${f(hx)} ${f(ny+mh*.76)}Q${f(hx+mx*.36)} ${f(ny+mh*1.08)} ${f(hx+mx*.62)} ${f(ny+mh*.62)}M${f(hx)} ${f(ny+mh*.2)}V${f(ny+mh*.76)}" fill="none" stroke="#3a1d16" stroke-width="${f(r*.036)}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f(hx-nw)} ${f(ny-nw*.35)}Q${f(hx-nw)} ${f(ny-nw*.95)} ${f(hx)} ${f(ny-nw*.95)}Q${f(hx+nw)} ${f(ny-nw*.95)} ${f(hx+nw)} ${f(ny-nw*.35)}Q${f(hx+nw*.7)} ${f(ny+nw*.6)} ${f(hx)} ${f(ny+nw*.66)}Q${f(hx-nw*.7)} ${f(ny+nw*.6)} ${f(hx-nw)} ${f(ny-nw*.35)}Z" fill="#24130e"/><ellipse cx="${f(hx-nw*.25)}" cy="${f(ny-nw*.58)}" rx="${f(nw*.34)}" ry="${f(nw*.16)}" fill="#fff" opacity=".5"/>`;
const cheeks=[-1,1].map(s=>`<ellipse cx="${f(hx+s*r*.62)}" cy="${f(hy+r*.32)}" rx="${f(r*.13)}" ry="${f(r*.08)}" fill="#ef8f7c" opacity=".38"/>`).join('');
const nk=B.neck[0],sy=hy+r*.98,sw=nk[2]+22+len('body')*.3;
const scarf=`<g class="scarf"><path d="M${f(hx-sw)} ${f(sy-12)}Q${f(hx+6)} ${f(sy+36)} ${f(hx+sw+16)} ${f(sy-6)}L${f(hx+sw+10)} ${f(sy+16)}Q${f(hx+44)} ${f(sy+38)} ${f(hx+10)} ${f(sy+74+r*.1)}Q${f(hx-34)} ${f(sy+44)} ${f(hx-sw+2)} ${f(sy+10)}Z" style="fill:var(--scarf)"/><path d="M${f(hx-sw+2)} ${f(sy+3)}Q${f(hx+6)} ${f(sy+50)} ${f(hx+sw+12)} ${f(sy+8)}" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="5"/>${[[-26,30],[8,48],[42,30],[10,24]].map(([a,b])=>`<circle cx="${f(hx+a)}" cy="${f(sy+b)}" r="5" style="fill:var(--dot)"/>`).join('')}</g>`;
const tie=long>.55&&!o.plain?`<g class="tie" transform="translate(${hx} ${f(hy-r*.9)})">${[-26,-13,0,13,26].map((a,i)=>`<path d="M-9 4Q${-15+a*.5} -26 ${a*1.35} ${-52+Math.abs(a)*.75}Q${9+a*.6} -22 9 4Z" fill="${P[[3,5,4,5,3][i]]}" stroke="${P[0]}" stroke-opacity=".35"/>`).join('')}<path d="M0 4C-14-14-36-14-34 4S-14 22 0 4ZM0 4C14-14 36-14 34 4S14 22 0 4Z" style="fill:var(--scarf)"/><circle cy="4" r="8" style="fill:var(--dot)"/></g>`:'';
const ck='dc'+(++uid);return `<clipPath id="${ck}"><path d="M-200-200H900V${GROUND}H-200Z"/></clipPath><g class="dog" clip-path="url(#${ck})"><g class="tail" style="transform-origin:${T[0][0]}px ${T[0][1]}px">${fur(T,len('tail')*.95,P,{short:S('tail'),seed:5,gap:12,flow:()=>[.55,.75]})}</g>${leg(B.far[0],0,1)}${leg(B.far[1],1,1)}${fur(B.body,len('body'),P,{short:S('body'),seed:11,flow:back})}${leg(B.near[1],1)}${haunch}${leg(B.near[0],0)}${fur(B.neck,len('neck')*.8,P,{short:S('neck'),seed:19,flat:1,flow:()=>[.1,1]})}${scarf}<g class="head" style="transform-origin:${hx}px ${f(hy+r)}px">${fur([[hx,hy-r*.06,r*.96],[hx,hy+r*.12,r*.95]],HL*.95,P,{short:S('head'),seed:23,gap:14,len:headLen,flow:crown,radial:1,rank:(x,y)=>-Math.hypot(x-hx,y-hy-r*.1)})}${ear(-1)}${ear(1)}${[-1,1].map(s=>`<ellipse cx="${f(hx+s*ex)}" cy="${f(ey-er*.3)}" rx="${f(r*.24)}" ry="${f(r*.26)}" fill="${fp[4]}" opacity=".55"/>`).join('')}${cheeks}${fur([[hx-mx*.42,my,mh*.92],[hx+mx*.42,my,mh*.92]],HL*.62,fp,{short:S('head'),seed:41,gap:11,len:(x,y)=>clamp((Math.hypot(x-hx,(y-ny)*1.1)/mx-.35)*1.5,.1,1),flow:(x)=>[(x-hx)/mx*.7,1],radial:1,rank:(x,y)=>-Math.hypot(x-hx,y-ny)})}${face}${eye(-1)}${eye(1)}${brow(-1)}${brow(1)}${tie}</g></g>`};
return{draw,mix,COAT,GROUND}})();

const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),span=m=>[m>=60?Math.floor(m/60)+'시간':'',m%60?m%60+'분':''].filter(Boolean).join(' ');
const PARTS=['body','neck','legs','head','ears','tail'],OTHER='그 밖의 문의',NONE='정하지 않음',LATER='상담 뒤 정합니다',form=$('form'),KEY='shop-ask',result=$('result'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const even=n=>Object.fromEntries(PARTS.map(p=>[p,n])),cutOf=x=>({...even(S.lengths[x.length].fur),...(x.cut||{})});
const state={size:Math.min(S.startSize,S.sizes.length-1),length:Math.min(S.startLength,S.lengths.length-1),care:Math.min(S.startCare,S.cares.length-1),look:-1};
const cost=(c,z,l)=>S.cares[c].prices[z]+S.lengths[l].add,mins=(c,z,l)=>S.cares[c].minutes[z]+S.lengths[l].more;
const photo=(x,art)=>x.image?`<img src="${esc(x.image)}" alt="${esc(x.name)}" loading="lazy">`:art;
const VIEW={small:'44 112 540 412',medium:'56 30 550 494',large:'56 -26 610 550'},TIGHT={small:'78 116 444 404',medium:'70 44 520 476',large:'36 -10 626 530'};
const dogPic=(o,label)=>`<svg viewBox="${TIGHT[o.size]}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${esc(label)}">${Dog.draw({...o,wide:1.3})}</svg>`;

const line='fill="none" stroke-linecap="round" stroke-linejoin="round"';
const PROP={
bath:`<path d="M556 520V424Q556 408 572 408H620Q636 408 636 424V520Z" style="fill:var(--pop)"/><path d="M616 408H620Q636 408 636 424V520H616Z" opacity=".16"/><path d="M582 408V392H610V408ZM590 392V376H602V392ZM574 376V364H606Q616 364 616 376Z" style="fill:var(--paper)"/><path d="M556 440H636V492H556Z" style="fill:var(--paper)"/><circle cx="596" cy="472" r="9" style="fill:var(--deep)"/><circle cx="584" cy="457" r="5" style="fill:var(--deep)"/><circle cx="596" cy="453" r="5" style="fill:var(--deep)"/><circle cx="608" cy="457" r="5" style="fill:var(--deep)"/>`,
part:`<path d="M584 450 612 384H624L602 450ZM612 450 580 384H592L624 450Z" fill="#d9e0e4"/><circle cx="574" cy="368" r="17" fill="none" stroke-width="10" style="stroke:var(--paper)"/><circle cx="630" cy="368" r="17" fill="none" stroke-width="10" style="stroke:var(--paper)"/><circle cx="602" cy="418" r="5" fill="#7f8b91"/><path d="M560 446H634L626 520H568Z" style="fill:var(--pop)"/><path d="M612 446H634L626 520H606Z" opacity=".16"/><path d="M556 440H638V456H556Z" style="fill:var(--paper)"/>`,
full:`<path d="M574 520 568 420Q568 404 582 404H614Q628 404 628 420L622 520Z" style="fill:var(--paper)"/><path d="M606 404H614Q628 404 628 420L622 520H604Z" opacity=".14"/><path d="M586 436H610V470Q610 480 598 480T586 470Z" style="fill:var(--pop)"/><path d="M566 404 572 374H624L630 404Z" fill="#aeb9bf"/><path d="M574 374V358h6v10h5v-10h6v10h5v-10h6v10h5v-10h6v10h5v-10h6v16Z" fill="#e6ebee"/>`};
const FOAM={small:[[196,166,20],[224,150,26],[258,158,22],[340,340,20],[368,330,24],[394,346,17]],medium:[[176,92,21],[206,76,28],[242,86,23],[338,282,21],[372,272,27],[404,286,19]],large:[[158,30,22],[190,14,29],[228,24,24],[352,214,23],[392,204,30],[430,216,21]]};
const foam=z=>FOAM[z].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><path d="M${x-r*.5} ${y+r*.45}A${r*.7} ${r*.7} 0 0 0 ${x+r*.62} ${y+r*.2}" ${line} stroke="#a9cfe0" stroke-width="4"/>`).join('')+[[88,220,13],[116,150,8],[470,232,14],[506,196,8],[70,320,9],[436,176,6]].map(([x,y,r],i)=>`<g class="bubble" style="animation-delay:${-i*.7}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2.5"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.22}" fill="#fff"/></g>`).join('');

const TOOL={
paw:'<ellipse cx="60" cy="78" rx="27" ry="22" class="a"/><ellipse cx="25" cy="52" rx="10" ry="14" transform="rotate(-24 25 52)" class="a"/><ellipse cx="47" cy="33" rx="11" ry="15" transform="rotate(-6 47 33)" class="a"/><ellipse cx="74" cy="33" rx="11" ry="15" transform="rotate(6 74 33)" class="a"/><ellipse cx="96" cy="52" rx="10" ry="14" transform="rotate(24 96 52)" class="a"/>',
comb:'<path class="a" d="M12 28H108V54H12Z"/><path class="b" d="M12 54h5v42h-5zm10 0h5v42h-5zm10 0h5v42h-5zm10 0h5v42h-5zm10 0h5v42h-5zm10 0h5v42h-5zm10 0h5v42h-5zm10 0h5v42h-5zm10 0h5v42h-5zm11 0h5v42h-5z"/><path d="M12 28H108V36H12Z" fill="#fff" opacity=".35"/>',
shower:'<path class="b" d="M88 112C70 96 74 74 64 60L76 50C92 66 88 92 104 106Z"/><path class="a" d="M24 58 66 18Q84 34 78 52L60 68Q40 74 24 58Z"/><path d="M26 74 18 88M40 78 34 96M54 76 52 92M16 60 6 70" fill="none" stroke-width="5" stroke-linecap="round" class="c"/>',
dryer:'<path class="b" d="M56 66H80L88 108H66Z"/><path class="a" d="M30 26H78Q104 26 104 48T78 70H30Z"/><path class="b" d="M20 20H34V76H20Z"/><circle cx="80" cy="48" r="10" fill="#fff" opacity=".4"/><path d="M12 32H4M12 48H0M12 64H4" fill="none" stroke-width="5" stroke-linecap="round" class="c"/>',
scissors:'<path class="b" d="M52 66 92 8Q100 14 96 24L64 74ZM68 66 28 8Q20 14 24 24L56 74Z"/><circle cx="38" cy="90" r="16" fill="none" stroke-width="10" class="d"/><circle cx="82" cy="90" r="16" fill="none" stroke-width="10" class="d"/><circle cx="60" cy="62" r="4" class="a"/>'};
const tool=k=>`<svg viewBox="0 0 120 120" aria-hidden="true">${TOOL[k]||TOOL.paw}</svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');
$('title').innerHTML=S.title.map(t=>`<span>${esc(t)}</span>`).join(' ');
$('sizes').innerHTML=S.sizes.map((z,i)=>`<button type="button" data-size="${i}"><b>${esc(z.name)}</b><small>${esc(z.text)}</small></button>`).join('');
$('guards').style.setProperty('--n',S.lengths.length);$('guards').innerHTML=S.lengths.map((l,i)=>`<button type="button" data-length="${i}" style="--h:${(i+1)/S.lengths.length}"><b>${esc(l.name)}</b><i></i></button>`).join('');
$('len').max=S.lengths.length-1;$('len').style.setProperty('--n',S.lengths.length);
$('cares').innerHTML=S.cares.map((c,i)=>`<button type="button" data-care="${i}"><b>${esc(c.name)}</b><small>${esc(c.text)}</small></button>`).join('');
$('board').innerHTML=`<thead><tr><td></td>${S.sizes.map((z,i)=>`<th scope="col" data-z="${i}">${esc(z.name)}<small>${esc(z.text)}</small></th>`).join('')}</tr></thead><tbody>${S.cares.map((c,j)=>`<tr><th scope="row">${esc(c.name)}<small>${esc(c.text)}</small></th>${S.sizes.map((z,i)=>`<td data-z="${i}" data-j="${j}">${won(c.prices[i])}<small>약 ${span(c.minutes[i])}</small></td>`).join('')}</tr>`).join('')}</tbody>`;
$('adds').innerHTML=S.lengths.map((l,i)=>`<li data-l="${i}"><b>${esc(l.name)}</b><span>${l.add?'+'+won(l.add):'없음'}</span><small>${l.more?'+'+span(l.more):''}</small></li>`).join('');
$('priceNote').textContent=S.priceNote;$('extras').innerHTML=S.extras.map(([n,p])=>`<li><span>${esc(n)}</span><b>${won(p)}</b></li>`).join('');
$('bring').innerHTML=S.bring.map(t=>`<li>${esc(t)}</li>`).join('');
$('steps').innerHTML=S.day.map(d=>`<li>${tool(d.art)}<div><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div><b>${esc(d.time)}</b></li>`).join('');
const lookPic=x=>dogPic({size:S.sizes[x.size].shape,coat:x.coat,len:S.lengths[x.length].fur,cut:cutOf(x)},x.name+' 모습');
$('cards').innerHTML=S.looks.map((x,i)=>`<article><div class="shot${x.image?' photo':''}">${x.image?`<img src="${esc(x.image)}" alt="${esc(x.name)} 모습" data-pic="${i}">`:lookPic(x)}</div><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p><p><b>${esc(S.sizes[x.size].name)}, ${esc(S.cares[x.care].name)} ${won(cost(x.care,x.size,x.length))}</b></p><a href="#ask" data-look="${i}" aria-label="${esc(x.name)} 예약 문의">이 모양으로 문의</a></article>`).join('');
if(S.photoNote&&S.looks.some(x=>x.image)){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=false}
$('cards').querySelectorAll('[data-pic]').forEach(img=>img.addEventListener('error',()=>{const i=+img.dataset.pic,x=S.looks[i],box=img.parentElement;if(!box||!x)return;box.classList.remove('photo');box.innerHTML=lookPic(x);if(!$('cards').querySelector('.shot.photo'))$('photoNote').hidden=true},{once:true}));
$('team').innerHTML=S.people.map(x=>`<article><div class="shot">${photo(x,dogPic({size:x.shape,coat:x.coat,len:x.length,cut:even(x.length)},x.pet))}</div><div><h3>${esc(x.name)} <small>${esc(x.role)}</small></h3><p>${esc(x.text)}</p><p><b>${esc(x.days)}</b></p><p class="pet">${esc(x.pet)}</p></div></article>`).join('');
const inside=(o,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${Dog.draw({...o,wide:1.5,cut:even(o.len)})}</g>`;
$('front').innerHTML=`<svg viewBox="0 0 700 560" role="img" aria-label="둥근 창 너머로 강아지 두 마리가 보이는 가게 앞모습"><defs><clipPath id="win"><path d="M70 470V300A160 160 0 0 1 390 300V470Z"/></clipPath></defs>
<path d="M30 40Q30 20 50 20H650Q670 20 670 40V560H30Z" style="fill:var(--pop)"/><path d="M610 20H650Q670 20 670 40V560H610Z" opacity=".12"/><path d="M52 480V300A178 178 0 0 1 408 300V480Z" style="fill:var(--paper)"/><path d="M70 470V300A160 160 0 0 1 390 300V470Z" style="fill:var(--glass)"/>
<g clip-path="url(#win)"><path d="M70 420H390V470H70Z" style="fill:var(--deep)"/>${inside({size:'large',coat:'gold',len:24},162,176,.48)}${inside({size:'small',coat:'cream',len:24},30,190,.45)}<path d="M150 480 300 120H350L200 480Z" fill="#fff" opacity=".16"/></g><path d="M40 470H420V492H40Z" style="fill:var(--dark)"/>
<path d="M452 560V250Q452 232 470 232H612Q630 232 630 250V560Z" style="fill:var(--dark)"/><path d="M474 262H608V440H474Z" style="fill:var(--glass)"/><path d="M474 440 560 262H598L512 440Z" fill="#fff" opacity=".2"/><path d="M590 468V512" style="stroke:var(--pop)" stroke-width="9" stroke-linecap="round"/><g transform="translate(497 306) scale(.74)" style="fill:var(--paper)">${TOOL.paw.replace(/class="a"/g,'')}</g>
<path d="M410 54H646V176H410Z" style="fill:var(--dark)" transform="rotate(-2 528 115)"/><text x="528" y="142" text-anchor="middle" font-size="84" transform="rotate(-2 528 115)" style="fill:var(--paper);font-family:Dongle,'Malgun Gothic',sans-serif;font-weight:700">${esc(S.name)}</text><path d="M0 554H700V560H0Z" style="fill:var(--dark)"/></svg>`;
$('front').querySelector('text').setAttribute('font-size',84*Math.min(1,5.5/[...S.name].length));

$('kinds').innerHTML=[...S.cares.map(c=>c.name),OTHER].map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="미용" value="${esc(k)}">${esc(k)}</label>`).join('');
const options=(id,list)=>$(id).innerHTML=list.map(t=>`<option>${esc(t)}</option>`).join('');
options('f-size',S.sizes.map(z=>z.name));options('f-len',S.lengths.map(l=>l.name));options('f-look',[NONE,...S.looks.map(x=>x.name)]);

$('pic').innerHTML='<svg id="stage" preserveAspectRatio="xMidYMax meet" role="img"><g id="prop" transform="translate(-366 104) scale(.8)"></g><g id="hero"></g><g id="foam"></g><g id="bits"></g></svg>';
let now=null,frame=0,seen='';
const target=()=>state.look>=0?cutOf(S.looks[state.look]):even(S.lengths[state.length].fur),coat=()=>state.look>=0?S.looks[state.look].coat:S.sizes[state.size].coat;
const put=cut=>{now=cut;const z=S.sizes[state.size];$('hero').innerHTML=Dog.draw({size:z.shape,coat:coat(),len:cut.head,cut,plain:(S.cares[state.care]||{}).art==='bath'})};
const bits=()=>{if(calm)return;const c=Dog.COAT[coat()]||Dog.COAT.cream,[bx,by,bw,bh]=VIEW[S.sizes[state.size].shape].split(' ').map(Number);for(let i=0;i<14;i++){const p=document.createElementNS('http://www.w3.org/2000/svg','path'),x=bx+bw*(.2+Math.random()*.55),y=by+bh*(.35+Math.random()*.3);p.setAttribute('d',`M${x} ${y}q14-18 26-2q10 16-8 18q-22 2-18-16Z`);p.setAttribute('fill',i%2?c.base:c.light);p.setAttribute('class','bit');p.style.setProperty('--y',520-y-14+'px');p.style.setProperty('--x',Math.random()*120-60+'px');p.style.setProperty('--r',Math.random()*300-150+'deg');p.style.animationDelay=Math.random()*.18+'s';p.onanimationend=()=>p.remove();$('bits').append(p)}};
const wag=()=>{const h=$('hero');h.classList.remove('wag');void h.getBoundingClientRect();h.classList.add('wag')};
const showDog=()=>{const z=S.sizes[state.size],to=target(),key=z.shape+coat(),fresh=key!==seen,from=now;$('stage').setAttribute('viewBox',VIEW[z.shape]);
const name=state.look>=0?S.looks[state.look].name:'털 길이 '+S.lengths[state.length].name;$('stage').setAttribute('aria-label',`미용 테이블 위에 선 ${z.name} 강아지, ${name}`);
const c=S.cares[state.care];$('prop').innerHTML=c?PROP[c.art]||'':'';$('foam').innerHTML=c&&c.art==='bath'?foam(z.shape):'';
cancelAnimationFrame(frame);if(fresh||!from||calm){seen=key;put(to);if(from)wag();return}
if(PARTS.every(p=>from[p]===to[p]))return;if(PARTS.some(p=>from[p]-to[p]>4))bits();wag();let t0=0;const step=t=>{t0=t0||t;const k=Math.min(1,(t-t0)/320),e=1-(1-k)**3;put(Object.fromEntries(PARTS.map(p=>[p,from[p]+(to[p]-from[p])*e])));if(k<1)frame=requestAnimationFrame(step)};frame=requestAnimationFrame(step)};

const press=(attr,n)=>document.querySelectorAll(`button[data-${attr}]`).forEach(b=>b.setAttribute('aria-pressed',+b.dataset[attr]===n));
const sync=()=>{const c=S.cares[state.care],l=S.lengths[state.length],z=S.sizes[state.size],x=S.looks[state.look];
press('size',state.size);press('length',state.length);press('care',state.care);
$('len').value=state.length;$('len').setAttribute('aria-valuetext',l.name);$('len').style.setProperty('--at',S.lengths.length>1?state.length/(S.lengths.length-1):0);
$('lenCap').innerHTML=`${c&&c.keep?'지금 털 길이':'남길 털 길이'} <b>${esc(l.name)}</b> <span>${esc(x?x.name+', '+x.text:l.text)}</span>`;
const price=c?won(cost(state.care,state.size,state.length)):LATER,time=c?'약 '+span(mins(state.care,state.size,state.length)):LATER;
$('won').textContent=price;$('won').classList.toggle('words',!c);$('time').textContent=c?`${c.name}, ${time}`:OTHER;$('guess').textContent=c?`예상 금액 ${price}, ${time.replace(/ /g,'\u00a0')}`:'';$('f-won').value=price;$('f-time').value=time;
document.querySelectorAll('[data-z]').forEach(e=>e.classList.toggle('on',+e.dataset.z===state.size&&(e.dataset.j===undefined||+e.dataset.j===state.care)));
document.querySelectorAll('[data-l]').forEach(e=>e.classList.toggle('on',+e.dataset.l===state.length));
form.querySelectorAll('[name=미용]').forEach((r,i)=>r.checked=i===state.care);$('f-size').selectedIndex=state.size;$('f-len').selectedIndex=state.length;$('f-look').selectedIndex=state.look+1;showDog()};
const setLook=i=>{const x=S.looks[i];state.look=x?i:-1;if(x)Object.assign(state,{size:x.size,length:x.length,care:x.care})};
const change=(k,v)=>{if(k==='look')setLook(v);else{if(state[k]!==v&&(k!=='care'))state.look=-1;state[k]=v}result.textContent='';sync();save()};

const read=()=>Object.fromEntries(new FormData(form));
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old){const find=(list,v)=>list.findIndex(x=>x.name===v);const l=find(S.looks,old['원하는 모양']);if(l>=0)setLook(l);
const z=find(S.sizes,old['강아지 크기']),n=find(S.lengths,old['털 길이']),c=find(S.cares,old['미용']);if(z>=0)state.size=z;if(n>=0)state.length=n;state.care=c>=0?c:old['미용']===OTHER?S.cares.length:state.care;
for(const e of form.elements)if(e.name&&(e.matches('input:not([type=radio]):not([type=hidden]),textarea'))&&old[e.name])e.value=old[e.name]}}catch{}
sync();

document.addEventListener('click',e=>{const b=e.target.closest('[data-size],[data-length],[data-care],[data-look]');if(!b)return;const [k,v]=Object.entries(b.dataset)[0];change(k,+v)});
$('len').addEventListener('input',e=>change('length',+e.target.value));
const day=$('f-date'),names='일월화수목금토';
const checkDay=()=>{const d=day.value?names[new Date(day.value+'T00:00:00Z').getUTCDay()]:'';day.setCustomValidity(d&&!S.hours[d]?`${d}요일은 쉽니다. 다른 날을 골라 주세요.`:'')};
form.addEventListener('input',e=>{const t=e.target;result.textContent='';if(t.name==='미용')change('care',[...form.querySelectorAll('[name=미용]')].indexOf(t));else if(t===$('f-size'))change('size',t.selectedIndex);else if(t===$('f-len'))change('length',t.selectedIndex);else if(t===$('f-look'))change('look',t.selectedIndex-1);else{if(t===day)checkDay();save()}});
form.addEventListener('reset',()=>setTimeout(sync));

const paint=id=>{const list=['tub','night','snow'];document.body.dataset.d=list.includes(id)?id:list[0]};
paint(S.start);window.paintShop=paint;

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);
day.min=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'});checkDay();

form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
