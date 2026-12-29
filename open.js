/* الحرير يرتفع مع التمرير ثم يفتح صندوق السفر */
{const F=60,IW=1440,IH=648,im=[];let ctx,E,cur=-1,last=-1,p0=0;
const near=i=>{for(let d=0;d<F;d++){if(im[i-d]?.ok)return i-d;if(im[i+d]?.ok)return i+d}return-1};
const load=i=>new Promise(r=>{if(im[i])return r();const m=im[i]=new Image;m.onload=()=>{m.ok=1;if(Math.abs(i-cur)<9)paint();r()};m.onerror=r;m.src='u/'+String(i).padStart(2,'0')+'.webp'});
function paint(){const c=E.el,w=c.clientWidth,h=c.clientHeight,q=Math.min(devicePixelRatio||1,1.6);if(!w)return;if(c.width!=Math.round(w*q)||c.height!=Math.round(h*q)){c.width=Math.round(w*q);c.height=Math.round(h*q)}
 const n=near(cur);if(n<0)return;const port=matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches,sd=E.isEn()?1:-1,ss=E.ss,end=ss(.8,1,p0);ctx.setTransform(q,0,0,q,0,0);ctx.fillStyle='#F4EEE2';ctx.fillRect(0,0,w,h);
 let s,x,y;if(port){s=Math.min(w/720,h*.62/648);x=w/2;y=h*(.265+.255*ss(.03,.14,p0))}else{s=Math.max(h/IH,w*1.36/IW)*(1+.05*end);x=w/2+sd*w*.175;y=h/2}
 ctx.drawImage(im[n],x-IW*s/2,y-IH*s/2,IW*s,IH*s);
 if(port){const t=y-IH*s/2,b=y+IH*s/2,f=(a,z)=>{const g=ctx.createLinearGradient(0,a,0,z);g.addColorStop(0,'#F4EEE2');g.addColorStop(1,'#F4EEE200');ctx.fillStyle=g;ctx.fillRect(0,Math.min(a,z)-1,w,Math.abs(z-a)+2)};f(t,t+60*s*3);f(b,b-60*s*1.0)}}
window.NMH={text(p,bw,ss){[[.13,.17,.33,.37],[.41,.45,.6,.64],[.65,.69,.86,.92]].forEach(([a,b,c,d],i)=>{const v=ss(a,b,p)*(1-ss(c,d,p)),e=bw[i];e.style.opacity=v;e.style.transform=`translateY(${(1-ss(a,b,p))*46-ss(c,d,p)*30}px)`})},
init(e){E=e;ctx=e.el.getContext('2d');const o=[0];for(const k of[8,4,2,1])for(let i=0;i<F;i+=k)o.includes(i)||o.push(i);load(0).then(async()=>{let j=1;const w=async()=>{while(j<o.length)await load(o[j++])};for(let k=0;k<5;k++)w()});
 return p=>{p0=p;cur=Math.round(Math.min(1,Math.max(0,(p-.03)/.75))*(F-1));paint()}}}}
