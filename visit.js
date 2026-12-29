// 방문 기록(구글 애널리틱스). 가게 이름, 글귀, 이름, 연락처, 문의 내용은 보내지 않는다.
(()=>{
window.visit=()=>{};
const me=new URLSearchParams(location.search).get('me');
let skip=me==='1';
try{if(me==='1')localStorage.setItem('uvibe-me','1');else if(me==='0')localStorage.removeItem('uvibe-me');else skip=localStorage.getItem('uvibe-me')==='1'}catch{}
const id=window.SITE?.gaId;
if(skip||!/^G-[A-Z0-9]+$/.test(id||'')||location.hostname!=='template.uvibe.kr')return;
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments)}
window.visit=(name,value)=>gtag('event',name,value);
gtag('js',new Date());
gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s);
})();
