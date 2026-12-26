{
const S=window.SHOP||window.SHOW,root=document.documentElement,base=S.name,spots=[];
const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walk.nextNode()){const n=walk.currentNode,p=n.parentElement;if(n.nodeValue.includes(base)&&!p.closest('script'))spots.push({n,p,text:n.nodeValue,size:p.closest('svg')?+p.getAttribute('font-size'):0})}
const rename=name=>{const v=name||base;spots.forEach(s=>{s.n.nodeValue=s.text.split(base).join(v);if(s.size)s.p.setAttribute('font-size',s.size*Math.min(1,5.5/[...v].length))});
if(S.seal){const c=name?[...name.replace(/\s/g,'')].slice(0,4):[...S.seal.join('')],t=c.length>2?c.slice(0,2).join('')+'\n'+c.slice(2).join(''):c.join('');document.querySelectorAll('.seal').forEach(e=>e.textContent=t)}};
const phrase=text=>{const words=text?text.trim().split(/\s+/):null;
if(window.heroType){window.heroType.set({rows:text?window.splitWord(text):S.title});document.getElementById('stage').setAttribute('aria-label',text||S.title.join(' '))}
else if(S.seal){const h=document.getElementById('title'),gap=i=>Math.abs(words.slice(0,i).join('').length-words.slice(i).join('').length),half=words&&(words.length<2?1:words.map((_,i)=>i).slice(1).sort((x,y)=>gap(x)-gap(y))[0]),lines=words?[words.slice(0,half).join(' '),words.slice(half).join(' ')].filter(Boolean):S.title;
h.replaceChildren(...lines.map(t=>{const e=document.createElement('span');e.textContent=t;return e}));h.style.fontSize='';const long=Math.max(...lines.map(t=>[...t].length));if(long>6)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*6/long+'px'}};
let was={},ready=false;
const calm=document.createElement('style');calm.textContent='*,*::before,*::after{transition:none!important}';
const still=()=>{if(!calm.isConnected)document.head.append(calm);clearTimeout(still.t);still.t=setTimeout(()=>calm.remove(),80)};
if(parent!==window&&!/template-color\//.test(location.pathname))new MutationObserver(still).observe(document.body,{attributes:true,attributeFilter:['data-d']});
const tell=()=>{if(ready)return;ready=true;const near=[...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight);void root.offsetHeight;Promise.race([Promise.all([document.fonts.ready,...near.map(i=>i.decode().catch(()=>{}))]),new Promise(r=>setTimeout(r,1500))]).then(()=>setTimeout(()=>parent.postMessage({kind:'uvibe-ready'},'*'),40))};
if(parent!==window){root.style.scrollbarWidth='thin';if(window.paintShop)document.addEventListener('click',()=>setTimeout(()=>{const c=document.body.dataset.d;if(c)parent.postMessage({kind:'uvibe-color',color:c},'*')}))}
addEventListener('message',e=>{const d=e.data;if(parent===window||e.source!==parent||!d||d.kind!=='uvibe-preview')return;
if(d.still&&!was.still){root.style.overflow='hidden';document.addEventListener('click',x=>{if(x.target.closest('a'))x.preventDefault()},true)}
if(!ready)still();
if(d.name!==was.name&&(d.name||was.name))rename(String(d.name||'').slice(0,10));
if(d.phrase!==was.phrase&&(d.phrase||was.phrase))phrase(String(d.phrase||'').slice(0,14));
if(d.color&&d.color!==was.color&&window.paintShop)window.paintShop(d.color);
was=d;tell()});
if(parent!==window)parent.postMessage({kind:'uvibe-hello'},'*');
}
