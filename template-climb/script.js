{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const R=n=>Math.round(n*10)/10;
const still=matchMedia('(prefers-reduced-motion: reduce)');

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const KEY_C='climb-plan';
const pick=(list,id)=>list.some(x=>x.id===id)?id:list[0].id;
let theme=pick(S.themes,S.start);
let grade=pick(S.grades,S.initialGrade);
let use=pick(S.uses,S.initialUse);
let rentals=S.rentals.filter(r=>(S.initialRentals||[]).includes(r.id)).map(r=>r.id);
let people=Math.min(S.maxPeople,Math.max(1,S.initialPeople||1));
let restored=false;
try{const o=JSON.parse(sessionStorage.getItem(KEY_C)||'null');
if(o){restored=!!o.touched;theme=pick(S.themes,o.theme);grade=pick(S.grades,o.grade);use=pick(S.uses,o.use);
rentals=S.rentals.filter(r=>(o.rentals||[]).includes(r.id)).map(r=>r.id);
people=Math.min(S.maxPeople,Math.max(1,+o.people||1))}}catch{}
let touched=restored;
const savePlan=()=>{try{sessionStorage.setItem(KEY_C,JSON.stringify({theme,grade,use,rentals,people,touched}))}catch{}};

const seeded=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647;

const drawWall=(W,H,matH)=>{
const floor=H-matH;
const narrow=W<=1040;
const seams=narrow?[[0,0],[.2,.11],[.74,.86],[1,1]]:[[0,0],[.15,.09],[.36,.43],[.64,.57],[.8,.86],[1,1]];
const fills=['--p1','--p2','--p3','--p4','--p5'];
const fold=[.34,.22,.3,.19,.27];
let faces='',folds='',holes='',tone='';
const rnd=seeded(7);
for(let i=0;i<seams.length-1;i++){
const [at,ab]=seams[i],[bt,bb]=seams[i+1];
const tl=at*W,bl=ab*W,tr=bt*W,br=bb*W;
const ly=fold[i%5]*floor,ry=fold[(i+2)%5]*floor+34;
const lx=tl+(bl-tl)*ly/floor,rx=tr+(br-tr)*ry/floor;
const low=`M${R(lx)} ${R(ly)}L${R(rx)} ${R(ry)}L${R(br)} ${floor}H${R(bl)}Z`,up=`M${R(tl)} 0H${R(tr)}L${R(rx)} ${R(ry)}L${R(lx)} ${R(ly)}Z`;
faces+=`<path d="${low}" style="fill:var(${fills[i%5]})"/><path d="${up}" style="fill:var(${fills[(i+3)%5]})"/>`;
tone+=`<path d="${low}" fill="#000" opacity="${i%2?.04:0}"/><path d="${up}" fill="#000" opacity=".1"/>`;
folds+=`<path d="M${R(lx)} ${R(ly+4)}L${R(rx)} ${R(ry+4)}" style="stroke:var(--fold-lo)" stroke-width="7" opacity=".8" fill="none"/><path d="M${R(lx)} ${R(ly-1)}L${R(rx)} ${R(ry-1)}" style="stroke:var(--fold-hi)" stroke-width="3" fill="none"/>`;
if(i)folds+=`<path d="M${R(tl-4)} 0L${R(bl-4)} ${floor}" style="stroke:var(--fold-lo)" stroke-width="8" opacity=".75"/><path d="M${R(tl+1)} 0L${R(bl+1)} ${floor}" style="stroke:var(--fold-hi)" stroke-width="3"/>`;
}
for(let y=34,row=0;y<floor-10;y+=62,row++)for(let x=26+(row%2)*37;x<W;x+=74){
holes+=`<circle cx="${x}" cy="${y}" r="4.2" style="fill:var(--fold-lo)" opacity=".7"/><path d="M${x-4} ${y+2}a4.4 4.4 0 0 0 8 0" fill="none" style="stroke:var(--fold-hi)" stroke-width="1.3"/>`;
}
let chalk='';
for(let i=0;i<(narrow?14:34);i++){
const x=rnd()*W,y=floor*.22+rnd()*floor*.75,r=8+rnd()*16;
chalk+=`<g transform="translate(${R(x)} ${R(y)}) rotate(${R(rnd()*70-35)})" fill="#fff"><ellipse rx="${R(r)}" ry="${R(r*.45)}" opacity=".07"/>`;
for(let d=0;d<9;d++)chalk+=`<circle cx="${R(rnd()*r*2.4-r*1.2)}" cy="${R(rnd()*r-r*.5)}" r="${R(.7+rnd()*2)}" opacity="${R(.12+rnd()*.25)}"/>`;
if(i%3===0)chalk+=`<path d="M-9 8q-2 14 1 26M-2 6q0 18 3 30M6 8q2 12 4 22" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".13"/>`;
chalk+='</g>';
}
let lights='';
const lamps=narrow?[.16,.84]:[.12,.4,.68,.93];
lamps.forEach(f=>{const x=f*W,w=narrow?.55:1;
lights+=`<path d="M${x-12} 14L${R(x-170*w)} ${R(floor*.64)}Q${x} ${R(floor*.84)} ${R(x+170*w)} ${R(floor*.64)}L${x+12} 14Z" fill="#FFF1CC" opacity=".07"/>`;
[[190,200],[140,150],[92,100],[50,56]].forEach(([rx,ry])=>lights+=`<ellipse cx="${x}" cy="${R(floor*.5)}" rx="${R(rx*w)}" ry="${R(ry*w)}" fill="#FFF1CC" opacity=".04"/>`)});
const vol=(cx,cy,r,rot)=>{
const pt=a=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r],a=rot,A=pt(a),B=pt(a+2.25),C=pt(a+4.1),P=[cx-r*.1,cy-r*.12];
const poly=(q,extra)=>`<path d="M${q.map(v=>v.map(R).join(' ')).join('L')}Z" ${extra}/>`;
const faces=[[A,B],[B,C],[C,A]].map(([u,v])=>{const nx=(u[0]+v[0])/2-cx,ny=(u[1]+v[1])/2-cy,l=(-nx*.5-ny*.86)/(Math.hypot(nx,ny)||1);return{q:[u,v,P],l}});
let o=poly([A,B,C].map(([x,y])=>[x+r*.2,y+r*.34]),'fill="#000" opacity=".34"');
faces.forEach(f=>{o+=poly(f.q,'style="fill:var(--vol)"')+poly(f.q,`fill="${f.l>0?'#fff':'#000'}" opacity="${R(Math.min(.42,Math.abs(f.l)*.42))}"`)});
[A,B,C].forEach(v=>o+=`<path d="M${v.map(R).join(' ')}L${P.map(R).join(' ')}" style="stroke:var(--fold-hi)" stroke-width="1.6" fill="none"/>`);
[[A,P],[B,P],[C,P]].forEach(([u,v])=>{const x=(u[0]*.55+v[0]*.45),y=(u[1]*.55+v[1]*.45);o+=`<circle cx="${R(x)}" cy="${R(y+6)}" r="3.4" fill="#000" opacity=".5"/>`});
return o;
};
const volumes=narrow?vol(W*.12,floor*.6,62,.5)+vol(W*.9,floor*.36,54,2.2):vol(W*.2,floor*.53,92,.4)+vol(W*.5,floor*.8,74,2.5)+vol(W*.685,floor*.37,100,1.3);
let rig=`<rect width="${W}" height="9" fill="#17141C"/><rect y="9" width="${W}" height="3" fill="#000" opacity=".3"/>`;
lamps.forEach(f=>{const x=f*W;rig+=`<path d="M${x-7} 8h14l2 7h-18z" fill="#2C2933"/><path d="M${x-15} 15h30l-3 9h-24z" fill="#4A4655"/><ellipse cx="${x}" cy="24" rx="12" ry="3.4" fill="#FFF2C4"/>`});
const grain=`<defs><pattern id="ply" width="420" height="300" patternUnits="userSpaceOnUse"><g fill="none" style="stroke:var(--grain)" stroke-width="1.3">${Array.from({length:17},(_,i)=>{const y=i*18+4;return `<path d="M0 ${y}C70 ${y-9+(i%3)*5} 130 ${y+12-(i%4)*4} 210 ${y}S350 ${y-10+(i%5)*4} 420 ${y}" opacity="${i%3?.5:.9}"/>`}).join('')}<path d="M96 96c22-9 58-9 82 0c-24 9-60 9-82 0zM84 96c30-17 78-17 108 0c-30 17-78 17-108 0zM292 228c14-7 38-7 52 0c-14 7-38 7-52 0z"/></g></pattern></defs>`;
let mat='';
const mt=floor;
mat+=`<rect y="${mt-16}" width="${W}" height="16" fill="#000" opacity=".22"/>`;
mat+=`<path d="M0 ${mt}H${W}V${mt+20}H0Z" style="fill:var(--mat-top)"/><rect y="${mt+20}" width="${W}" height="${matH-20}" style="fill:var(--mat)"/><rect y="${mt}" width="${W}" height="3" fill="#fff" opacity=".22"/><path d="M0 ${mt+25}H${W}" style="stroke:var(--seam)" stroke-width="1.6" stroke-dasharray="7 6" fill="none"/>`;
for(let x=narrow?118:236;x<W;x+=narrow?140:272)mat+=`<path d="M${x} ${mt}l-9 20v${matH}" fill="none" stroke="#000" stroke-width="4" opacity=".45"/><path d="M${x+4} ${mt}l-9 20v${matH}" fill="none" style="stroke:var(--seam)" stroke-width="1.2"/>`;
$('wall').setAttribute('viewBox',`0 0 ${W} ${H}`);
$('wall').innerHTML=grain+faces+tone+holes+chalk+folds+`<rect width="${W}" height="${floor}" fill="url(#ply)" opacity=".16"/>`+volumes+lights+rig+mat;
$('skin').setAttribute('viewBox',`0 0 ${W} ${H}`);
$('skin').innerHTML=`<rect width="${W}" height="${floor}" fill="url(#ply)" opacity=".12"/><g opacity=".55">${folds}</g>`;
return seams.map(([a,b])=>y=>a*W+(b-a)*W*y/floor);
};

const SHAPES={
jug:{body:'M-23 -4C-22 -17 -8 -20 4 -18C17 -16 25 -8 23 2C21 13 10 17 -2 16C-16 15 -24 8 -23 -4Z',top:'<path d="M-15 -4C-12 -12 9 -13 15 -3C9 1 -8 2 -15 -4Z" fill="#000" opacity=".42"/><path d="M-15 -4C-8 2 9 2 15 -3" fill="none" stroke="#fff" stroke-width="2.6" opacity=".6"/>',bolt:[0,9]},
edge:{body:'M-26 -5Q-24 -10 -18 -10L20 -11Q27 -10 26 -4L21 7Q18 11 10 11L-14 10Q-21 9 -23 4Z',top:'<path d="M-25 -5Q-22 -9 -17 -9L20 -10Q25 -9 25 -5L19 -2L-18 -1Z" fill="#fff" opacity=".42"/><path d="M-18 -1L19 -2" stroke="#000" stroke-width="2" opacity=".35"/>',bolt:[0,4]},
sloper:{body:'M-22 6C-25 -10 -12 -22 2 -21C17 -20 25 -8 23 6C21 16 8 19 -2 18C-13 18 -21 15 -22 6Z',top:'<ellipse cx="-6" cy="-10" rx="11" ry="7" transform="rotate(-22 -6 -10)" fill="#fff" opacity=".38"/><path d="M-19 8C-10 17 12 17 21 5C18 16 -12 20 -19 8Z" fill="#000" opacity=".3"/>',bolt:[2,4]},
pocket:{body:'M-18 -10C-10 -20 12 -19 19 -8C26 4 16 17 1 17C-14 18 -24 7 -22 -1C-22 -5 -20 -8 -18 -10Z',top:'<ellipse cx="-6" cy="-5" rx="5.6" ry="6.6" fill="#000" opacity=".62"/><ellipse cx="7" cy="-5" rx="5.6" ry="6.6" fill="#000" opacity=".62"/><path d="M-11 -2q5 7 10 0M2 -2q5 7 10 0" fill="none" stroke="#fff" stroke-width="1.8" opacity=".6"/>',bolt:[0,9]}
};

const lum=c=>{const n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255].reduce((a,v,i)=>{v/=255;return a+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0)};
const ink=c=>{const l=lum(c);return (l+.05)/(lum('#120A18')+.05)>1.05/(l+.05)?'#120A18':'#FFFFFF'};
const holdArt=(g,p,k,rot)=>{
const s=SHAPES[g.shape]||SHAPES.jug,[bx,by]=s.bolt;
k*=.86;
return `<g transform="translate(${R(p.x)} ${R(p.y)}) scale(${R(k*1.02)})"><g transform="rotate(${rot})"><path class="flat" d="${s.body}"/><path d="${s.body}" transform="translate(5 11) scale(1.04)" fill="#000" opacity=".34"/><path d="${s.body}" transform="translate(1 5)" fill="${g.color}"/><path d="${s.body}" transform="translate(1 5)" fill="#000" opacity=".4"/><path d="${s.body}" fill="${g.color}" stroke="${g.id==='black'?'#9C98AE':'#1A1020'}" stroke-width="1.6" stroke-opacity=".75"/>${s.top}<circle cx="-13" cy="-9" r="1.3" fill="#fff" opacity=".8"/><circle cx="14" cy="6" r="1" fill="#000" opacity=".35"/><circle cx="${bx}" cy="${by}" r="4.6" fill="#C9CDD4" stroke="#40444E" stroke-width="1.4"/><circle cx="${bx}" cy="${by}" r="1.9" fill="#40444E"/></g></g>`;
};

const chipArt=(g,p,k)=>`<g transform="translate(${R(p.x)} ${R(p.y)}) scale(${R(k)})"><ellipse cx="3" cy="9" rx="12" ry="6" fill="#000" opacity=".3"/><path d="M-12 1Q-8 -7 2 -7Q13 -5 12 3Q4 9 -5 8Q-12 7 -12 1Z" fill="${g.color}" stroke="${g.id==='black'?'#9C98AE':'#1A1020'}" stroke-width="1.3" stroke-opacity=".75"/><path d="M-9 -1Q-3 -6 7 -4" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/><circle cy="2" r="2.4" fill="#C9CDD4" stroke="#40444E"/></g>`;

let geo=null,lanes=[];
const build=()=>{
const scene=$('scene'),W=scene.clientWidth,H=scene.clientHeight;
const wide=innerWidth>1040;
const matH=wide?80:64;
const seamAt=drawWall(W,H,matH);
const floor=H-matH;
const h1=document.querySelector('h1');
const bottom=h1.offsetTop+h1.offsetHeight;
const top=bottom+(wide?78:76);
const ground=floor+8;
const k=wide?Math.min(1.1,Math.max(.8,(floor-bottom)/470)):Math.min(1,Math.max(.8,W/430));
const kf=wide?Math.min(1.55,Math.max(1,(floor-bottom)/340)):Math.min(1.12,Math.max(.92,(floor-bottom)/390));
const startY=Math.max(top+120,ground-148*kf);
const n=S.grades.length;
const boardLeft=wide?$('board').offsetLeft:W;
const x0=34+68*kf,x1=boardLeft-30-68*kf;
lanes=S.grades.map((g,r)=>{
const size=g.size||1,len=g.path.length;
const us=g.path.map(p=>p[0]),lo=Math.min(...us),hi=Math.max(...us),mid=(lo+hi)/2;
const vmax=Math.max(1,...g.path.map(p=>p[1]));
const seam=wide&&g.follow!=null?seamAt[Math.min(g.follow,seamAt.length-2)]:null;
const holds=g.path.map(([u,v],i)=>{
const y=startY-(startY-top)*(wide?v:v/vmax);
let x;
if(seam)x=seam(y)+u*30*k;
else if(!wide){const uu=g.follow!=null?u*.1:u-(g.follow!=null?0:mid),ext=g.follow!=null?.2:hi-lo;x=W/2+uu*Math.min(720,(W-86-80*kf)/(ext||1))}
else x=x0+u*(x1-x0);
return{x,y,z:size*[1.12,.94,1.22,.82,1.04,.9][(i+r)%6]};
});
const chips=[],feet=[];
let L=null,Rf=null;
holds.forEach((h,j)=>{
if(!j)return;
const p=holds[j-1],mx=(h.x+p.x)/2,y=Math.min(floor-10*kf,(h.y+p.y)/2+142*kf);
const add=(side,yy)=>{
const x=mx+side*30*kf;
const old=holds.slice(0,Math.max(0,j-1)).find(c=>Math.hypot(c.x-x,c.y-yy)<34*kf)||chips.find(c=>Math.hypot(c.x-x,c.y-yy)<(c.side===side?58:34)*kf);
if(old)return old;
const c={x,y:yy,side};
if(!holds.some(h=>Math.hypot(h.x-x,h.y-yy)<40*k))chips.push(c);
return c};
const smear=side=>({x:mx+side*30*kf,y:Math.min(floor-10*kf,y-4*kf)});
const far=f=>Math.abs(f.x-mx)>78*kf||f.y-y>74*kf||y-f.y>60*kf;
if(j===1){L=add(-1,y);Rf=add(1,y-12*kf)}
else if(j%2){Rf=add(1,y);if(far(L))L=smear(-1)}
else{L=add(-1,y);if(far(Rf))Rf=smear(1)}
feet[j]=[L,Rf];
});
return{g,holds,chips,feet};
});
geo={W,H,k,kf,wide,top,floor,boardLeft};
const svg=$('route');
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
svg.innerHTML=`<g id="lanes">${lanes.map((l,r)=>{
const h0=l.holds[0],end=l.holds[l.holds.length-1];
const tx=Math.max(34*k,Math.min(h0.x,l.holds[1].x)-64*kf*.8);
return `<g class="lane" data-lane="${r}"><g class="only">${l.chips.map(c=>chipArt(l.g,c,kf*.82)).join('')}<g transform="translate(${R(tx)} ${R(h0.y+4)}) rotate(-5) scale(${R(Math.max(1,k))})"><rect x="-28" y="-10" width="56" height="20" fill="${l.g.color}" stroke="#1A1020" stroke-width="1"/><text y="5.5" text-anchor="middle" font-size="15" font-weight="600" fill="${ink(l.g.color)}">시작</text></g></g>${l.holds.map((p,i)=>`<g class="hold" data-i="${i}" role="button" aria-label="${esc(l.g.name)} 길 ${i+1}번 홀드">${holdArt(l.g,p,k*p.z,((i*47+r*31)%50)-25)}<circle class="ring" cx="${R(p.x)}" cy="${R(p.y)}" r="${R(27*k*p.z)}"/></g>`).join('')}<g class="only" transform="translate(${R(end.x)} ${R(end.y-52*k)}) scale(${R(k)})"><path d="M-17 -13h34v6h-34z" fill="#3A3742"/><path d="M0 -8v6" stroke="#3A3742" stroke-width="3"/><g class="bell"><path d="M-14 17C-9 13 -11 -3 0 -3C11 -3 9 13 14 17Z" fill="#E8B33C" stroke="#5E3F08" stroke-width="1.6"/><path d="M-6 12C-6 4 -4 0 0 0" fill="none" stroke="#FFF0B8" stroke-width="2.6" stroke-linecap="round"/><rect x="-16" y="15" width="32" height="5" rx="2.5" fill="#F5CB60" stroke="#5E3F08" stroke-width="1.4"/><circle cy="23" r="3.6" fill="#8A5E12"/></g><path class="waves" d="M-22 0q-7 9 0 19M-30 -5q-12 14 0 30M22 0q7 9 0 19M30 -5q12 14 0 30" fill="none" stroke="#FFF3B0" stroke-width="3" stroke-linecap="round"/></g></g>`}).join('')}</g><circle class="glow" id="glow" r="${R(30*k)}" fill="none" stroke="#FF7A1A" stroke-width="4"/><g id="shade" opacity=".26" transform="translate(16 14)"></g><g id="man"></g>`;
placeGrades();
paintLanes();
setPose(poseFor(cur),false);
};

const placeGrades=()=>{
const step=(geo.boardLeft-40)/S.grades.length;
$('grades').querySelectorAll('button').forEach((b,r)=>b.style.left=geo.wide?R(20+step*(r+.5))+'px':'');
};

const gi=()=>S.grades.findIndex(g=>g.id===grade);
let cur=1,pose=null,anim=0,timer=0;

const poseFor=j=>{
const l=lanes[gi()],k=geo.kf;
const a=l.holds[j],b=l.holds[j-1];
const [lh,rh]=a.x<b.x?[a,b]:[b,a];
const [lf,rf]=l.feet[j];
const sx=(lh.x+rh.x)/2*.7+(lf.x+rf.x)/2*.3;
const s={x:sx,y:(lh.y+rh.y)/2+40*k};
const hip={x:sx*.6+(lf.x+rf.x)/2*.4,y:s.y+50*k};
for(let n=0;n<10;n++){
[[lh,-1],[rh,1]].forEach(([h,d])=>{const dx=h.x-(s.x+d*15*k),dy=h.y-s.y,dist=Math.hypot(dx,dy),max=58*k;if(dist>max){const f=(dist-max)/dist;s.x+=dx*f;s.y+=dy*f}});
[[lf,-1],[rf,1]].forEach(([f,d])=>{const dx=f.x-(hip.x+d*9*k),dy=f.y-hip.y,dist=Math.hypot(dx,dy),max=80*k;if(dist>max){const q=(dist-max)/dist;hip.x+=dx*q*.7;hip.y+=dy*q*.7}});
const dx=hip.x-s.x,dy=Math.max(20*k,hip.y-s.y),len=Math.hypot(dx,dy),want=Math.min(58*k,Math.max(46*k,len)),m=(s.x+hip.x)/2,my=(s.y+hip.y)/2;
s.x=m-dx/len*want/2;s.y=my-dy/len*want/2;hip.x=m+dx/len*want/2;hip.y=my+dy/len*want/2;
}
const low=lh.y>rh.y?lh:rh,high=low===lh?rh:lh;
if(Math.abs(low.y-(s.y-23*k))<34*k){const side=Math.sign(high.x-low.x)||(low===lh?1:-1);if(side*(s.x-low.x)<42*k){const d=low.x+side*42*k-s.x;s.x+=d;hip.x+=d*.6}}
const next=l.holds[j+1];
return{lh:{...lh},rh:{...rh},lf:{x:lf.x,y:lf.y},rf:{x:rf.x,y:rf.y},s,hip,look:next?(next.x<s.x?-1:1):1};
};

const ik=(a,b,l1,l2,side)=>{
let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
if(d>l1+l2){const f=d/(l1+l2)*1.001;l1*=f;l2*=f}
d=Math.max(d,Math.abs(l1-l2)+.5);
const base=Math.atan2(dy,dx),ang=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));
const c1={x:a.x+Math.cos(base+ang)*l1,y:a.y+Math.sin(base+ang)*l1},c2={x:a.x+Math.cos(base-ang)*l1,y:a.y+Math.sin(base-ang)*l1};
return (c1.x-c2.x)*side>0?c1:c2;
};

const seg=(a,b,w1,w2,fill)=>{
const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,r1=w1/2,r2=w2/2;
return `<path d="M${R(a.x+nx*r1)} ${R(a.y+ny*r1)}L${R(b.x+nx*r2)} ${R(b.y+ny*r2)}A${R(r2)} ${R(r2)} 0 0 0 ${R(b.x-nx*r2)} ${R(b.y-ny*r2)}L${R(a.x-nx*r1)} ${R(a.y-ny*r1)}A${R(r1)} ${R(r1)} 0 0 0 ${R(a.x+nx*r1)} ${R(a.y+ny*r1)}Z"${fill?` fill="${fill}"`:''}/>`;
};
const shine=(a,b,w,c)=>`<path d="M${R(a.x-w)} ${R(a.y)}L${R(b.x-w)} ${R(b.y)}" stroke="${c}" stroke-width="${R(w*.8)}" stroke-linecap="round" fill="none"/>`;

const manArt=(p,flat)=>{
const k=geo.kf,{s,hip}=p;
const F=c=>flat?'':c;
const skin='#E8AE85',skinHi='#F7C9A4',pant='#2E3A52',pantHi='#4A5A7C',shirt='#F26B3A',shirtHi='#FF9160';
const ux=(hip.x-s.x),uy=(hip.y-s.y),ul=Math.hypot(ux,uy)||1,nx=uy/ul,ny=-ux/ul;
const pt=(o,a,b=0)=>({x:o.x+nx*a*k+ux/ul*b*k,y:o.y+ny*a*k+uy/ul*b*k});
let out='';
[[p.lf,-1],[p.rf,1]].forEach(([f,d])=>{
const h=pt(hip,d*9,-2),ankle={x:f.x-d*9*k,y:f.y-17*k},knee=ik(h,ankle,42*k,40*k,d);
out+=seg(h,knee,19*k,13*k,F(pant))+seg(knee,ankle,13*k,9*k,F(pant));
if(!flat)out+=shine(h,knee,3*k,pantHi);
out+=`<g transform="translate(${R(f.x-d*7*k)} ${R(f.y-9*k)}) scale(${R(d*k)} ${R(k)})"><path d="M-8 -14Q-1 -17 3 -12L9 -5Q16 -2 14 2Q8 5 -2 2Q-10 -1 -10 -7Z"${flat?'':' fill="#20C3B0"'}/>${flat?'':'<path d="M-10 -5Q-7 2 3 3Q11 5 14 1Q16 5 9 7Q-6 7 -10 -1Z" fill="#14181F"/><path d="M-4 -11L5 -5M-7 -7L2 -2" stroke="#fff" stroke-width="1.6" fill="none"/>'}</g>`;
});
const sl=pt(s,-17,2),sr=pt(s,17,2),wl=pt(hip,-12,-8),wr=pt(hip,12,-8);
const hands=[[p.lh,sl,-1],[p.rh,sr,1]].map(([h,sh,d])=>{
const wrist={x:h.x+d*1*k,y:h.y-7*geo.k*(h.z||1)+9*k},el=ik(sh,wrist,31*k,30*k,d);
let a=seg(sh,el,13*k,9*k,F(skin))+seg(el,wrist,9.5*k,6.5*k,F(skin));
if(!flat)a+=shine(sh,el,2.2*k,skinHi)+seg(pt(s,d*13,3),{x:sh.x+(el.x-sh.x)*.42,y:sh.y+(el.y-sh.y)*.42},15*k,12*k,shirt);
else a+=seg(pt(s,d*13,3),sh,15*k,14*k);
return{a,wrist,h,d};
});
out+=hands.map(x=>x.a).join('');
hands.forEach(({h,d})=>{
const hk=geo.k*(h.z||1);
out+=`<g transform="translate(${R(h.x)} ${R(h.y-7*hk)}) scale(${R(d*k*.9)} ${R(k*.9)})"><path d="M-8 3Q-10 -5 -6 -7Q-3 -8 -2 -5Q-1 -10 3 -9Q6 -9 6 -5Q8 -8 11 -6Q13 -4 12 0L8 9Q5 14 -1 13Q-7 11 -8 3Z"${flat?'':` fill="${skin}" stroke="#8E5A3A" stroke-width="1"`}/>${flat?'':'<path d="M-2 -5L-1 2M6 -5L5 2M-6 -6L-5 0M11 -5L9 1" stroke="#8E5A3A" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M-8 2Q-13 6 -8 10Q-5 9 -5 6" fill="#E8AE85" stroke="#8E5A3A" stroke-width="1"/>'}</g>`;
});
out+=seg(pt(hip,-9,-4),pt(hip,9,-4),19*k,19*k,F(pant));
out+=`<path d="M${R(sl.x)} ${R(sl.y-5*k)}Q${R(pt(s,0,-12).x)} ${R(pt(s,0,-12).y)} ${R(sr.x)} ${R(sr.y-5*k)}Q${R(pt(s,22,12).x)} ${R(pt(s,22,12).y)} ${R(wr.x)} ${R(wr.y)}Q${R(pt(hip,0,0).x)} ${R(pt(hip,0,0).y)} ${R(wl.x)} ${R(wl.y)}Q${R(pt(s,-22,12).x)} ${R(pt(s,-22,12).y)} ${R(sl.x)} ${R(sl.y-5*k)}Z"${flat?'':` fill="${shirt}"`}/>`;
if(!flat)out+=`<path d="M${R(pt(s,-13,4).x)} ${R(pt(s,-13,4).y)}Q${R(pt(s,-10,22).x)} ${R(pt(s,-10,22).y)} ${R(pt(hip,-7,-12).x)} ${R(pt(hip,-7,-12).y)}" stroke="${shirtHi}" stroke-width="${R(5*k)}" stroke-linecap="round" fill="none"/><path d="M${R(pt(s,3,8).x)} ${R(pt(s,3,8).y)}Q${R(pt(s,0,26).x)} ${R(pt(s,0,26).y)} ${R(pt(hip,2,-14).x)} ${R(pt(hip,2,-14).y)}" stroke="#B9431D" stroke-width="${R(2*k)}" fill="none"/><path d="M${R(wl.x)} ${R(wl.y)}L${R(wr.x)} ${R(wr.y)}" stroke="#14181F" stroke-width="${R(5*k)}" fill="none"/>`;
const bag=pt(hip,3,6);
out+=`<g transform="translate(${R(bag.x)} ${R(bag.y)}) scale(${R(k)})"><path d="M-9 -4H9L8 11Q0 17 -8 11Z"${flat?'':' fill="#6B4FB5" stroke="#241545" stroke-width="1.4"'}/>${flat?'':'<ellipse cy="-4" rx="9.5" ry="3.6" fill="#F4F1EA" stroke="#241545" stroke-width="1.4"/><path d="M-4 3h8" stroke="#fff" stroke-width="1.8"/>'}</g>`;
const hd=pt(s,0,-23),lx=p.look;
out+=seg(pt(s,0,-6),hd,11*k,10*k,F(skin));
out+=`<g transform="translate(${R(hd.x+lx*2*k)} ${R(hd.y)}) scale(${R(lx*k)} ${R(k)})"><ellipse cx="1" cy="0" rx="12.5" ry="13.5"${flat?'':` fill="${skin}"`}/><path d="M-12 4C-18 -12 -6 -18 4 -16C12 -15 15 -9 14 -4C9 -8 4 -8 2 -3C0 3 1 9 -4 12C-9 13 -11 9 -12 4Z"${flat?'':' fill="#3A231C"'}/><circle cx="-13" cy="-9" r="7"${flat?'':' fill="#3A231C"'}/>${flat?'':'<circle cx="8.5" cy="-.5" r="1.7" fill="#2A1710"/><path d="M13 1q3 2.5 0 4M6 7.5q3 2 5.5 0" stroke="#8C4A33" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="6" cy="4.5" r="2.4" fill="#F08A70" opacity=".55"/><path d="M-11 -4q4 -3 9 -3" stroke="#20C3B0" stroke-width="2.4" fill="none"/>'}</g>`;
return out;
};

const setPose=(to,animate)=>{
cancelAnimationFrame(anim);
const draw=p=>{pose=p;$('man').innerHTML=manArt(p,false);$('shade').innerHTML=manArt(p,true)};
if(!animate||!pose||still.matches){draw(to);return}
const from=pose,t0=performance.now();
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const step=now=>{
const u=Math.min(1,(now-t0)/380),t=u*u*(3-2*u);
const p={look:to.look};
['lh','rh','lf','rf','s','hip'].forEach(key=>{
p[key]=mix(from[key],to[key],t);if(key==='lh'||key==='rh')p[key].z=to[key].z;
if(key!=='s'&&key!=='hip'&&Math.hypot(to[key].x-from[key].x,to[key].y-from[key].y)>4)p[key].y-=Math.sin(Math.PI*t)*13*geo.kf;
});
draw(p);
if(u<1)anim=requestAnimationFrame(step);
};
anim=requestAnimationFrame(step);
};

const paintLanes=()=>{
const r=gi(),box=$('lanes');
box.querySelectorAll('.lane').forEach(g=>{
const on=+g.dataset.lane===r;
g.classList.toggle('off',!on);
g.classList.remove('ringing');
g.querySelectorAll('.hold').forEach(h=>on?h.setAttribute('tabindex','0'):h.removeAttribute('tabindex'));
});
const sel=box.querySelector(`[data-lane="${r}"]`);
if(box.lastElementChild!==sel)box.append(sel);
const l=lanes[r],k=geo.k;
const taken=l.holds.map(h=>({x:h.x,y:h.y,r:25*k*h.z})).concat(l.chips.map(c=>({x:c.x,y:c.y,r:11*geo.kf})),[{x:l.holds[l.holds.length-1].x,y:l.holds[l.holds.length-1].y-44*k,r:30*k}]);
lanes.forEach((o,i)=>{
const els=box.querySelectorAll(`[data-lane="${i}"] .hold`);
o.holds.forEach((h,n)=>{
const rad=23*k*h.z,hide=i!==r&&taken.some(t=>Math.hypot(t.x-h.x,t.y-h.y)<t.r+rad);
els[n].classList.toggle('hide',hide);
h.hidden=hide;
if(i!==r&&!hide)taken.push({x:h.x,y:h.y,r:rad});
});
});
tell();
};

const tell=(msg)=>{
const l=lanes[gi()],g=l.g,len=l.holds.length,done=cur===len-1;
$('where').textContent=done?`${g.name} 길 끝까지 올랐습니다`:`${g.name} 길 ${cur+1} / ${len}`;
$('tip').textContent=msg||(done?'종이 울렸습니다. 내려오거나 다른 색을 골라 보십시오.':cur===1?`${g.move}. 벽의 ${cur+2}번 홀드를 누릅니다.`:`${g.move}.`);
$('down').disabled=cur===1;
};

const stop=()=>{clearInterval(timer);timer=0;$('auto').textContent='혼자 오르기'};
const climbTo=j=>{
cur=j;
$('glow').classList.remove('on');
setPose(poseFor(cur),true);
const lane=$('route').querySelector(`[data-lane="${gi()}"]`);
lane.classList.toggle('ringing',cur===lanes[gi()].holds.length-1);
tell();
};
const hint=()=>{
const l=lanes[gi()],t=l.holds[cur+1],g=$('glow');
if(!t)return;
g.setAttribute('r',R(30*geo.k*t.z));g.setAttribute('cx',R(t.x));g.setAttribute('cy',R(t.y));
g.classList.remove('on');g.getBoundingClientRect();g.classList.add('on');
tell(`아래부터 차례로 잡습니다. 빛나는 ${cur+2}번 홀드가 다음입니다.`);
};
const grab=i=>{
stop();
if(i===cur+1)climbTo(i);else hint();
};
const choose=id=>{
if(id===grade)return;
stop();grade=id;cur=1;
$('glow').classList.remove('on');
paintLanes();
setPose(poseFor(cur),true);
update(true);
};

const route=$('route');
route.addEventListener('click',e=>{
const m=route.getScreenCTM();
if(!m)return;
const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
const near=(r,max)=>{let best=null;lanes[r].holds.forEach((h,i)=>{if(r!==gi()&&h.hidden)return;const d=Math.hypot(h.x-p.x,h.y-p.y)-(i===cur+1?6:0);if(d<max&&(!best||d<best.d))best={d,r,i}});return best};
let best=near(gi(),30);
if(!best)lanes.forEach((l,r)=>{const c=near(r,24);if(c&&(!best||c.d<best.d))best=c});
if(!best)return;
if(best.r!==gi())choose(S.grades[best.r].id);else grab(best.i);
});
route.addEventListener('keydown',e=>{
if(e.ctrlKey||e.altKey||e.metaKey||(e.key!=='Enter'&&e.key!==' '))return;
const h=e.target.closest?.('.hold');
if(!h)return;
e.preventDefault();grab(+h.dataset.i);
});

$('auto').addEventListener('click',()=>{
if(timer){stop();return}
if(cur===lanes[gi()].holds.length-1)climbTo(1);
$('auto').textContent='멈추기';
const next=()=>{const end=lanes[gi()].holds.length-1;if(cur<end)climbTo(cur+1);if(cur>=end)stop()};
timer=setInterval(next,620);next();
});
$('down').addEventListener('click',()=>{stop();climbTo(1)});


const byIndex=(a,i)=>a[i%a.length];
$('priceList').innerHTML=S.uses.map(u=>`<li><h3>${esc(u.name)}</h3><p class="price">${won(u.price)}</p><p>${esc(u.note)}</p></li>`).join('');
$('rentList').innerHTML=S.rentals.map(r=>`<p><span>${esc(r.name)} 빌리기</span><strong>${won(r.price)}</strong></p>`).join('');

$('stairs').innerHTML=S.grades.map((g,i)=>{
const art=holdArt(g,{x:0,y:0},1.9,-8);
return `<li style="--c:${g.color};--t:${ink(g.color)};--i:${i};--n:${Math.max(1,S.grades.length-1)}"><svg viewBox="-55 -48 110 100" aria-hidden="true">${art}</svg><h3>${esc(g.name)}</h3><div><p class="move">${esc(g.move)}</p><p>${esc(g.how)}</p></div></li>`}).reverse().join('');

const length=S.firstDayLength;
const spans=S.firstDay.map((f,i)=>Math.max(1,(i<S.firstDay.length-1?S.firstDay[i+1].min:length)-f.min));
const tint=i=>byIndex(['#FFC928','#FF7A1A','#3FC27C','#5AA2FF','#FF6B70'],i);
$('timeline').style.setProperty('--n',S.firstDay.length);
$('timebar').innerHTML=spans.map((v,i)=>`<i style="flex:${v};--c:${tint(i)}"></i>`).join('');
$('timeline').innerHTML=S.firstDay.map((f,i)=>`<li style="--c:${tint(i)}"><p class="min">${f.min}분부터 <span>${spans[i]}분 동안</span></p><i></i><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></li>`).join('');

let wallId=S.walls[0].id;
const planSvg=()=>{
const path=[[78,392],[78,62],[522,62],[522,392]];
const legs=path.slice(1).map((b,i)=>Math.hypot(b[0]-path[i][0],b[1]-path[i][1])),L=legs.reduce((a,b)=>a+b,0);
const at=d=>{let i=0;while(i<legs.length-1&&d>legs[i]){d-=legs[i];i++}const a=path[i],b=path[i+1],t=Math.min(1,d/legs[i]),ux=(b[0]-a[0])/legs[i],uy=(b[1]-a[1])/legs[i];return{x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,nx:-uy,ny:ux}};
const total=S.walls.reduce((a,w)=>a+w.width,0);
let d=0;
const parts=S.walls.map((w,i)=>{
const len=w.width/total*L,a=d+7,b=d+len-7;d+=len;
const pts=[at(a)];let acc=0;legs.slice(0,-1).forEach(l=>{acc+=l;if(acc>a&&acc<b)pts.push(at(acc))});pts.push(at(b));
const line=pts.map((p,j)=>`${j?'L':'M'}${R(p.x)} ${R(p.y)}`).join('');
const depth=12+Math.max(0,w.angle)*.9,m=at((a+b)/2);
let over='';
for(let s=a+10;s<b-4;s+=22){const q=at(s);over+=`M${R(q.x+q.nx*16)} ${R(q.y+q.ny*16)}l${R(q.nx*(depth-8))} ${R(q.ny*(depth-8))}`}
return `<g class="seg" data-wall="${w.id}"><path d="${line}" fill="none" stroke="#000" stroke-opacity="0" stroke-width="80"/><path d="${over}" class="over" fill="none" stroke-width="7" stroke-linecap="round"/><path d="${line}" class="base" fill="none" stroke-width="26" stroke-linejoin="round"/><circle cx="${R(m.x)}" cy="${R(m.y)}" r="21" class="dot"/><text x="${R(m.x)}" y="${R(m.y+8)}" text-anchor="middle">${i+1}</text></g>`;
}).join('');
return `<svg viewBox="0 0 600 450" aria-hidden="true"><rect x="30" y="16" width="540" height="420" rx="6" class="floor"/><rect x="156" y="140" width="288" height="200" rx="14" class="pad"/><path d="M156 207H444M156 274H444M252 140V340M348 140V340" class="stitch"/><text x="300" y="246" text-anchor="middle" class="label">안전 매트</text><rect x="262" y="424" width="76" height="14" class="door"/><text x="300" y="412" text-anchor="middle" class="label">출입문</text>${parts}</svg>`;
};
const sectionSvg=w=>{
const t=Math.tan(w.angle*Math.PI/180),wx=y=>236-t*(250-y),top=40;
const hy=132,fy=228,hx=wx(hy),fx=wx(fy);
const sx=Math.min(hx,wx(160))-34,sy=166,px=Math.min(wx(200),sx+20)-26,py=206;
let holds='';for(let y=64;y<240;y+=32)holds+=`<path d="M${R(wx(y))} ${y-8}q-13 4 0 14z" class="h"/>`;
return `<svg viewBox="0 0 380 290" role="img" aria-label="${esc(w.name)}을 옆에서 본 모습, 기울기 ${w.angle}도"><rect x="0" y="250" width="380" height="24" class="pad"/><path d="M${R(wx(top))} ${top}L${R(wx(250))} 250H${R(wx(250)+46)}L${R(wx(top)+46)} ${top}Z" class="slab"/><path d="M${R(wx(top))} ${top}L236 250" class="face"/><path d="M236 250V${top}" class="plumb"/>${holds}<g class="person"><path d="M${R(sx)} ${sy}Q${R(sx-4)} ${sy-30} ${R(hx-8)} ${hy}" /><path d="M${R(sx)} ${sy}L${R(px)} ${py}" class="torso"/><path d="M${R(px)} ${py}Q${R(px+34)} ${py-10} ${R(fx-8)} ${fy}"/><path d="M${R(px)} ${py}L${R(px-4)} ${py+22}L${R(px+6)} ${py+40}"/><circle cx="${R(sx-4)}" cy="${sy-18}" r="13"/></g><text x="300" y="30" text-anchor="middle">${w.angle>0?'넘어옴 ':w.angle<0?'누움 ':'직각 '}${w.angle?Math.abs(w.angle):90}°</text></svg>`;
};
const showWall=id=>{
wallId=id;
const w=S.walls.find(x=>x.id===id)||S.walls[0];
$('plan').querySelectorAll('.seg').forEach(g=>g.classList.toggle('on',g.dataset.wall===w.id));
$('wallBtns').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wall===w.id)));
$('section').innerHTML=sectionSvg(w);
$('wallText').innerHTML=`<h3>${esc(w.name)}</h3><p>${esc(w.text)}</p>`;
};
$('plan').innerHTML=planSvg();
$('wallBtns').innerHTML=S.walls.map((w,i)=>`<button type="button" data-wall="${w.id}">${i+1} ${esc(w.name)}</button>`).join('');
$('plan').addEventListener('click',e=>{const g=e.target.closest?.('.seg');if(g)showWall(g.dataset.wall)});
$('wallBtns').addEventListener('click',e=>{const b=e.target.closest?.('[data-wall]');if(b)showWall(b.dataset.wall)});
showWall(wallId);

const man=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-30" r="9" fill="currentColor" stroke="none"/><path d="M0 -18V8M0 -14L-16 0M0 -14L16 0M0 8L-11 32M0 8L11 32"/></g>`;
const NO='<path d="M-20 -20L20 20M20 -20L-20 20" stroke="#D0232B" stroke-width="10"/>';
const PICTO={
under:`<path d="M42 18V170" stroke-width="12"/><g transform="translate(68 66) rotate(8)"><circle cy="-24" r="10" fill="currentColor" stroke="none"/><path d="M0 -12V20M0 -8L-22 -30M0 -8L14 -36M0 20L-20 30M0 20L14 40"/></g>${man(112,138,.9)}<g transform="translate(112 132)">${NO}</g>`,
one:`<path d="M30 164H170" stroke-width="10"/>${man(64,100,1.15)}${man(134,100,1.15)}<g transform="translate(134 96) scale(1.3)">${NO}</g>`,
down:`<path d="M26 168H174" stroke-width="10"/><path d="M40 24V168" stroke-width="12"/>${man(100,74,1.15)}<path d="M136 44V100M124 88L136 102L148 88"/><g transform="translate(108 128) scale(1.2)">${NO}</g>`,
bare:`<circle cx="66" cy="80" r="24" stroke-width="10"/><path d="M66 56l-11-16h22z" fill="currentColor"/><rect x="112" y="46" width="44" height="78" rx="8"/><path d="M126 112h16"/><circle cx="72" cy="142" r="14"/><path d="M86 142H140M126 142v14M140 142v12"/><g transform="translate(100 100) scale(3)"><path d="M-20 -20L20 20" stroke="#D0232B" stroke-width="4"/></g>`,
other:`<path d="M100 50V116" stroke-width="18"/><circle cx="100" cy="148" r="10" fill="currentColor"/>`};
$('signs').innerHTML=S.rules.map(r=>`<li><svg viewBox="0 0 200 200" aria-hidden="true"><rect x="4" y="4" width="192" height="192" rx="24" fill="#FFFDF6" stroke="#1B0D02" stroke-width="7"/><g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" color="#1B0D02">${PICTO[r.id]||PICTO.other}</g></svg><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></li>`).join('');

const face=i=>{
const shirt=byIndex(['#F26B3A','#2FA866','#3B8BF0'],i),hair=byIndex(['#2E1C17','#17151C','#5A3722'],i);
const long=i%2===0;
return `<svg viewBox="0 0 300 340" role="img" aria-label="강사 그림"><rect width="300" height="340" class="bg"/><path d="M0 0H120L84 340H0Z" fill="#fff" opacity=".12"/><g opacity=".9"><circle cx="44" cy="66" r="22" fill="#FFC928"/><circle cx="262" cy="122" r="30" fill="#E5484D"/><circle cx="46" cy="214" r="16" fill="#5AA2FF"/><circle cx="44" cy="66" r="6" fill="#444"/><circle cx="262" cy="122" r="7" fill="#444"/></g>${long?`<path d="M88 126C80 40 220 40 212 126L222 222Q190 236 176 200H124Q108 236 78 222Z" fill="${hair}"/>`:''}<path d="M40 340C44 250 90 220 150 220S256 250 260 340Z" fill="${shirt}"/><path d="M128 184h44v44q-22 20-44 0z" fill="#D99B74"/><ellipse cx="150" cy="134" rx="54" ry="62" fill="#EDB48C"/><path d="${long?'M94 126C92 58 208 58 206 126C190 94 158 84 148 88C134 112 112 122 94 126Z':'M94 122C86 52 176 42 204 82C212 96 210 112 206 122C196 98 180 92 166 92C142 100 116 98 100 92Q96 106 94 122Z'}" fill="${hair}"/><circle cx="128" cy="138" r="5" fill="#2A1710"/><circle cx="172" cy="138" r="5" fill="#2A1710"/><path d="M118 124q10-7 20-1M162 123q10-6 20 1" stroke="${hair}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M150 142q-6 18 4 20" stroke="#A96F4C" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M132 174q18 16 36 0" stroke="#8C3F33" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="112" cy="162" r="9" fill="#F08A70" opacity=".5"/><circle cx="188" cy="162" r="9" fill="#F08A70" opacity=".5"/><path d="M104 232Q150 290 196 232" stroke="#1B1B22" stroke-width="6" fill="none"/><rect x="134" y="262" width="32" height="44" rx="8" fill="#F4F1EA"/></svg>`;
};
$('coaches').innerHTML=S.teachers.map((t,i)=>`<article><div class="portrait" data-i="${i}">${t.image?`<img src="${esc(t.image)}" alt="${esc(t.name)}">`:face(i)}</div><div><p class="role">${esc(t.role)}</p><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p></div></article>`).join('');
$('coaches').querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{const box=img.parentElement;box.innerHTML=face(+box.dataset.i)},{once:true}));

$('building').innerHTML=(()=>{
let holds='';
S.grades.forEach((g,i)=>{const x=74+i*(276/Math.max(1,S.grades.length-1));
for(let n=0;n<4;n++)holds+=holdArt(g,{x:x+(n%2?13:-11)+(i%2?4:0),y:398-n*34-(i%3)*5},.52,(n*31+i*17)%40-20)});
let win='';for(let row=0;row<2;row++)for(let c=0;c<4;c++)win+=`<rect x="${92+c*76}" y="${52+row*76}" width="46" height="50" class="win"/><path d="M${115+c*76} ${52+row*76}v50" class="bar"/>`;
let stairs='M470 220';const n=11;for(let i=0;i<n;i++)stairs+=`v${R(220/n)}h-${R(90/n)}`;
return `<svg viewBox="0 0 600 470" role="img" aria-label="건물 뒤 계단으로 지하 1층에 내려가는 모습"><rect x="60" y="30" width="340" height="190" class="house"/><rect x="48" y="18" width="364" height="16" class="trim"/>${win}<rect x="0" y="220" width="600" height="250" class="soil"/><rect x="36" y="244" width="344" height="196" class="room"/><path d="M380 362H412V440H380Z" class="room"/><path d="M48 256H148L168 440H48ZM148 256H262L246 440H168ZM262 256H368V440H246Z" class="rock"/><path d="M148 256L168 440M262 256L246 440" class="seam"/>${holds}<rect x="36" y="420" width="344" height="22" rx="6" class="pad"/><path d="${stairs}H470Z" class="stair"/><path d="M486 190L392 404" class="rail"/><rect x="0" y="216" width="400" height="8" class="trim"/><rect x="470" y="216" width="130" height="8" class="trim"/><g class="sign"><path d="M540 218V128"/><rect x="490" y="92" width="100" height="44" rx="6"/><text x="540" y="121" text-anchor="middle">뒤 계단</text></g><g class="floorname"><rect x="232" y="444" width="1" height="1" fill="none"/><text x="208" y="464" text-anchor="middle">지하 1층</text></g></svg>`})();

const form=$('form'),KEY='climb-ask',kinds=['첫 체험','회원 등록','단체와 생일','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const syncText=()=>{
const ta=$('f-text');
const rest=ta.value.replace(/^\[고른 것\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=`[고른 것] ${$('f-grade').value} / ${$('f-use').value} / ${$('f-people').value} / 빌리기 ${$('f-rent').value} / 합계 ${$('f-won').value}`;
ta.value=rest?`${line}\n\n${rest}`:line;
save();
};
try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

$('themes').innerHTML=S.themes.map((t,i)=>`<button type="button" data-theme="${t.id}" aria-label="${esc(t.name)}"><i data-sw="${t.id}"></i></button>`).join('');
const SW={violet:['#3B2463','#FFD3B0'],sand:['#E7D0A6','#15100A'],cobalt:['#173BA3','#ECFF45']};
document.querySelectorAll('#themes i').forEach(i=>{const [a,b]=SW[i.dataset.sw]||['#888','#eee'];i.style.background=`linear-gradient(135deg,${a} 50%,${b} 50%)`});
$('grades').innerHTML=S.grades.map(g=>`<button type="button" data-grade="${g.id}"><i style="background:${g.color}"></i>${esc(g.name)}</button>`).join('');
$('uses').innerHTML=S.uses.map(u=>`<button type="button" data-use="${u.id}">${esc(u.name)}<small>${won(u.price)}</small></button>`).join('');
$('rentals').innerHTML=S.rentals.map(r=>`<button type="button" data-rent="${r.id}">${esc(r.name)}<small>${won(r.price)}</small></button>`).join('');

const update=sync=>{
const u=S.uses.find(x=>x.id===use),rs=S.rentals.filter(r=>rentals.includes(r.id)),g=S.grades[gi()];
const sum=won((u.price+rs.reduce((a,r)=>a+r.price,0))*people),rent=rs.length?rs.map(r=>r.name).join(', '):'없음';
$('total').textContent=sum;
document.querySelector('#board .go').dataset.kind=use==='trial'?'첫 체험':use==='month'||use==='season'?'회원 등록':'그 밖의 문의';
$('f-grade').value=g.name+' 길';$('f-use').value=u.name;$('f-rent').value=rent;$('f-people').value=people+'명';$('f-won').value=sum;
$('slip').innerHTML=[['난이도',g.name+' 길'],['이용',u.name],['빌리기',rent],['인원',people+'명'],['합계',sum]].map(([a,b])=>`<p><span>${a}</span><span>${esc(b)}</span></p>`).join('');
if(sync){touched=true;syncText()}
$('people').textContent=people+'명';
$('minus').disabled=people<=1;$('plus').disabled=people>=S.maxPeople;
const press=(sel,fn)=>document.querySelectorAll(sel).forEach(b=>b.setAttribute('aria-pressed',String(fn(b.dataset))));
press('[data-grade]',d=>d.grade===grade);
press('[data-use]',d=>d.use===use);
press('[data-rent]',d=>rentals.includes(d.rent));
press('[data-theme]',d=>d.theme===theme);
savePlan();
};
$('grades').addEventListener('click',e=>{const b=e.target.closest?.('[data-grade]');if(b)choose(b.dataset.grade)});
$('uses').addEventListener('click',e=>{const b=e.target.closest?.('[data-use]');if(b){use=b.dataset.use;update(true)}});
$('rentals').addEventListener('click',e=>{const b=e.target.closest?.('[data-rent]');if(!b)return;const id=b.dataset.rent;rentals=rentals.includes(id)?rentals.filter(x=>x!==id):[...rentals,id];update(true)});
$('minus').addEventListener('click',()=>{if(people>1){people--;update(true)}});
$('plus').addEventListener('click',()=>{if(people<S.maxPeople){people++;update(true)}});
window.paintShop=id=>{theme=pick(S.themes,id);document.body.dataset.d=theme;update()};
$('themes').addEventListener('click',e=>{const b=e.target.closest?.('[data-theme]');if(b)window.paintShop(b.dataset.theme)});

document.body.dataset.d=theme;
update(touched);
build();
let last='';
const size=()=>$('scene').clientWidth+'x'+$('scene').clientHeight+(innerWidth>1040);
last=size();
addEventListener('resize',()=>{if(size()!==last){last=size();stop();pose=null;build()}});
document.fonts?.ready.then(()=>{pose=null;build()});
const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});


const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);update(true)}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
