{
const N=window.NM,$=i=>document.getElementById(i),q=(s,e=document)=>[...e.querySelectorAll(s)],bell=$('bell');let ac;
/* صوت الجرس مولد في المتصفح */
function ding(){try{ac??=new AudioContext();const t=ac.currentTime,o=ac.createGain();o.gain.value=.22;o.connect(ac.destination);[[2093,1,2.6],[4186*1.003,.45,1.7],[5587,.28,1.1],[8372,.12,.6]].forEach(([f,g,d])=>{const a=ac.createOscillator(),v=ac.createGain();a.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.004);v.gain.exponentialRampToValueAtTime(.0004,t+d);a.connect(v).connect(o);a.start(t);a.stop(t+d)})}catch(e){}}
$('rg').onclick=$('rg2').onclick=()=>{ding();bell.classList.remove('ring');void bell.offsetWidth;bell.classList.add('ring','sv')};
const KEY=[[0,'#040714','#0B1536','#1A2450','#E9ECF7','#8FA4E033',26],[5,'#0A1233','#2A2F66','#7A5672','#E9ECF7','#8FA4E033',40],[6.5,'#24407F','#C98C8A','#F2C38B','#FFE7B8','#FFC98088',62],[9,'#3D74B8','#8FBBDC','#F1DDB8','#FFF6DC','#FFF0C077',34],[13,'#2F6FC0','#74AEE0','#D9E6EC','#FFFDF2','#FFFFFF77',20],[16.5,'#3868A8','#C9A98C','#F0C485','#FFE9BE','#FFD08088',42],[18.3,'#22285C','#B4566A','#F0964F','#FFD79A','#FF9A5088',64],[20,'#0A1030','#2B2558','#6B3F5F','#E9ECF7','#8FA4E033',34],[24,'#040714','#0B1536','#1A2450','#E9ECF7','#8FA4E033',26]];
const hx=h=>[1,3,5,7].map(i=>parseInt(h.slice(i,i+2)||'ff',16)),mix=(a,b,t)=>'rgba('+hx(a).map((v,i)=>{const x=v+(hx(b)[i]-v)*t;return i<3?Math.round(x):(x/255).toFixed(2)})+')';
const now=z=>new Date().toLocaleTimeString('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'});
function skies(){$('pn').innerHTML=Object.entries(N.TO).map(([k,v])=>{const t=now(v.z),h=+t.slice(0,2)+t.slice(3)/60,i=KEY.findIndex((x,j)=>h>=x[0]&&h<KEY[j+1]?.[0]),a=KEY[i],b=KEY[i+1],m=(h-a[0])/(b[0]-a[0]);return`<button data-to="${k}" aria-pressed="${k==N.S.to}" style="--a:${mix(a[1],b[1],m)};--b:${mix(a[2],b[2],m)};--c:${mix(a[3],b[3],m)};--s:${mix(a[4],b[4],m)};--sg:${mix(a[5],b[5],m)};--y:${a[6]+(b[6]-a[6])*m}%"><i></i><u></u><span><time>${t}</time>${N.T(...v.c)}</span><b>${N.T(v.a,v.e)}</b></button>`}).join('')}
const wm=()=>q('.wm').forEach(a=>{a.href='https://wa.me/201043087200?text='+encodeURIComponent(N.T('مرحبًا نيمورا\n'+a.dataset.a,'Hello NEMORA\n'+a.dataset.e));a.target='_blank';a.rel='noopener'});
N.on.push(k=>{if(k=='lang'){skies();wm()}});setInterval(skies,60000);
const im=$('bim'),cs=$('cs'),st=q('#sts li');
N.scroll.push((y,h)=>{st.forEach(l=>l.classList.toggle('on',N.still||l.getBoundingClientRect().top<h*.74));if(N.still)return;const b=bell.getBoundingClientRect();if(b.bottom>0&&!bell.classList.contains('ring'))im.style.transform=`scale(${1.12-Math.min(1,Math.max(0,1-b.top/h))*.12})`;const c=cs.getBoundingClientRect().top;cs.style.setProperty('--k',innerWidth<861?0:Math.min(1,Math.max(0,(c-h*.3)/(h*.6))))});
bell.addEventListener('animationend',e=>{if(e.animationName=='wv'&&e.target.matches(':nth-child(3)'))bell.classList.remove('ring')});
skies();wm();
}
