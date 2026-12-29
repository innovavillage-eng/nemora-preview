{
const N=window.NM,$=i=>document.getElementById(i),sts=[...document.querySelectorAll('#sts li')],still=N.still;
/* طريق الخطوات والمجسمات */
const pin=$('pin'),r0=$('r0'),r1=$('r1'),bag=$('bg'),pp=$('pp'),hh=pp.querySelector('.hh'),eb=$('eb');let RL=0,RP=[],mobR=false;
function lay(){const W=pin.clientWidth,H=pin.clientHeight,s=N.isEn()?1:-1,mx=x=>N.isEn()?x*W:(1-x)*W;mobR=innerWidth<861;const sh=!mobR&&H<770;pin.classList.toggle('sh',sh);const dn=H-(sh?178:236),up=Math.min(sh?H*.6:H*.575,dn-90);
 RP=mobR?sts.map((_,i)=>[mx(i%2?.8:.2),H*(.2+i*.142)]):sts.map((_,i)=>[mx(.095+i*.162),i%2?up:dn-i*H*.008]);
 const P=mobR?[[mx(.75),H*.09],...RP,[mx(.3),H*.99]]:[[mx(-.08),H*.6],...RP,[mx(1.08),H*.62]];let d=`M${P[0]}`;
 for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];d+=mobR?`C${a[0]} ${(a[1]+b[1])/2} ${b[0]} ${(a[1]+b[1])/2} ${b}`:`C${(a[0]+b[0])/2} ${a[1]} ${(a[0]+b[0])/2} ${b[1]} ${b}`}
 const w=mobR?40:Math.min(78,W*.054);[r0,r1].forEach(p=>{p.setAttribute('d',d);p.setAttribute('stroke-width',w)});RL=r1.getTotalLength();r1.style.strokeDasharray=RL;
 sts.forEach((l,i)=>{const[x,y]=RP[i],hi=!mobR&&i%2;l.classList.toggle('hi',!!hi);l.style.left=(mobR?mx(i%2?.3:.7):x)+'px';l.style.top=(mobR?y:hi?y-w*.95:y+w*.8)+'px'})}
let at=[];const sam=()=>{at=RP.map(p=>{let b=0,m=1e9;for(let k=0;k<=160;k++){const q=r1.getPointAtLength(RL*k/160),d=(q.x-p[0])**2+(q.y-p[1])**2;if(d<m){m=d;b=k/160}}return b})};
function road(){const b=pin.parentNode.getBoundingClientRect(),h=innerHeight;let t=mobR?(h*.62-pin.getBoundingClientRect().top)/pin.clientHeight:-b.top/(b.height-h)*1.02;t=still?1:Math.min(1,Math.max(0,t));if(!mobR&&!still)t=.03+t*.92;
 r1.style.strokeDashoffset=RL*(1-t);const q=r1.getPointAtLength(RL*t),q2=r1.getPointAtLength(Math.min(RL,RL*t+6)),w=bag.clientWidth;const a=mobR?0:Math.atan2(q2.y-q.y,Math.abs(q2.x-q.x)||1)*20;bag.style.transform=`translate(${q.x-w/2}px,${q.y-w/2}px) rotate(${(N.isEn()?1:-1)*a}deg)`;
 sts.forEach((l,i)=>l.classList.toggle('on',t>=at[i]-.02))}
function obj(){if(still)return;const h=innerHeight,b=pp.getBoundingClientRect(),v=Math.min(1,Math.max(0,(h*.86-b.top)/(h*.62))),e=1-(1-v)**3;hh.style.setProperty('--y',(-46*(1-e))+'%');hh.style.setProperty('--r',9*(1-e)+'deg');hh.style.setProperty('--o',Math.min(1,v*3));pp.style.transform=`rotate(${(1-v)*-5}deg)`;
 const c=eb.getBoundingClientRect();eb.style.transform=`rotate(${Math.max(-9,Math.min(9,(c.top-h*.3)/h*16))}deg)`}
const rel=()=>{lay();sam();road();obj()};addEventListener('resize',rel);document.fonts?.ready.then(rel);N.on.push(k=>k=='lang'&&rel());N.scroll.push(()=>{road();obj()});
rel();
}
