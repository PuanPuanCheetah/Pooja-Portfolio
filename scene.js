// The space behind the site. The ring was drawn once in 3D and saved as pictures; here they are only moved, scaled and faded, which costs a computer almost nothing
{const $=i=>document.getElementById(i),site=window.site,E=window.early,still=matchMedia('(prefers-reduced-motion:reduce)').matches,D=Math.PI/180;
const mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),st=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const gl=$('gl'),pic=$('pic'),co=$('co'),wk=$('wk'),sky=$('sky');let sw=0,sh=0,tall=false;E.scene=1;E.level=1;
// a layer is only touched when something about it changes
const put=(e,o,t)=>{o=+o.toFixed(3);if(e._o!==o){e._o=o;e.style.opacity=o;const v=o>.004?'visible':'hidden';if(e._v!=v)e.style.visibility=e._v=v}if(t!=null&&o>.004&&e._t!==t)e.style.transform=e._t=t};
// ---- the first screen's ring, and the slice of it at the top of every page: how far down its bright edge is at a given x
const pose=()=>tall?[108*D,15.5,7*D,-3.4*D]:[110*D,15,-1*D,-4.4*D],side=()=>Math.tan((tall?4:2.8)*D)*1.374*sh;
site.arc=x=>{const w=innerWidth,h=innerHeight;tall=w<h;sh=h;const[a0,Y,yaw,p]=pose(),px=Math.cos(a0)*41,pz=Math.sin(a0)*41,cy=Math.cos(yaw),sy=Math.sin(yaw),c=Math.cos(p),s=Math.sin(p),t=Math.tan(20*D),up=side();let far=0,y=h*.84;for(let i=0;i<720;i++){const a=i/720*2*Math.PI,X=Math.cos(a)*22-px,Z=Math.sin(a)*22-pz,vx=X*cy-Z*sy,z=X*sy+Z*cy,vy=-Y*c+z*s,q=-(Y*s+z*c);if(q<1)continue;const x1=(vx/(t*w/h*q)+1)/2*w;if(Math.abs(x1-x)<14&&q>far){far=q;y=(1-vy/(t*q))/2*h+up}}return y};
// ---- the companies: where every planet and logo stands on the picture of the ring. The picture is stretched a little to suit the window
const RB=24.2,V={wide:{e:.5445427,d:55.992517,y:-4.06961,h:800,w:1900,H:1180},tall:{e:1.0646508,d:197.323854,y:11.3355742,h:780,w:600,H:600}},gap=()=>sw<620?6:12,slim=dx=>mix(1,sw<620?.62:.86,dx*dx);
const at=(v,a,r,y)=>{const x=Math.cos(a)*r,z=Math.sin(a)*r,Y=y-v.y,q=v.d-Y*Math.sin(v.e)-z*Math.cos(v.e),f=v.h/2/Math.tan(23*D)/q;return[x*f,-(Y*Math.cos(v.e)-z*Math.sin(v.e))*f,q,f]};
let fit=null;const frameUp=()=>{if(fit&&fit.w==sw&&fit.h==sh)return fit;const ph=sw<620,v=V[tall?'tall':'wide'],W=tall?(ph?112:200):cl(sw*.165,120,225),Hh=tall?(ph?26:44):cl(sw*.032,28,44),L=tall?(ph?4:18):cl(sw*.02,12,34),top=64+(tall?18:12),bot=sh-(tall?24:cl(sh*.03,14,26)),m=(ph?1.35:tall?1.55:1.32);
 const box=(kx,ky)=>{let x=0,a=1e9,b=-1e9;for(let i=0;i<72;i++){const u=i*5*D,p=at(v,u,RB,.35),n=at(v,u,RB+1,.35),r=m*p[3]*(kx+ky)/2;let X=p[0]*kx,Y=p[1]*ky,dx=(n[0]-p[0])*kx,dy=(n[1]-p[1])*ky;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const s=slim(dx),o=r+gap()+Math.abs(dx)*W*s/2+Math.abs(dy)*Hh*s/2;X+=dx*o;Y+=dy*o;x=Math.max(x,Math.abs(X)+W*s/2);a=Math.min(a,Y-Hh/2);b=Math.max(b,Y+Hh/2)}return[x,a,b]};
 let kx=.2,ky=.2;for(let k=.2;k<4;k*=1.012){const b=box(k,k*.8);if(b[0]>sw/2-L)break;kx=k}for(let k=.2;k<4;k*=1.012){const b=box(kx,k);if(b[2]-b[1]>bot-top)break;ky=k}
 const lo=tall?.92:.84,hi=tall?1.1:1.2;ky=Math.min(ky,kx*hi);kx=Math.min(kx,ky/lo);const b=box(kx,ky);return fit={w:sw,h:sh,v,kx,ky,m,cy:(top+bot)/2-(b[1]+b[2])/2}};
const logos=[...document.querySelectorAll('#cl li')],title=$('cl').querySelector('h2'),balls=[0,1,2,3,4,5].map(i=>{const e=new Image();e.src=`i/g${i}.webp`;e.alt='';e.className='pb';$('cl').prepend(e);return e});let spin=0;
const travel=()=>{const F=frameUp(),{v,kx,ky,cy}=F,cx=sw/2,k=(kx+ky)/2,n=logos.length;
 logos.forEach((b,i)=>{const e=b.lastElementChild,pe=balls[i],a=spin+i/n*6.28319+.35,p=at(v,a,RB,.35),o1=at(v,a,RB+1,.35),R=(tall?(sw<620?1.5:1.35):1.12)*[1.12,.86,1.2,.94,1.1,.9][i],r=R*p[3]*k;let x=cx+p[0]*kx,y=cy+p[1]*ky,dx=(o1[0]-p[0])*kx,dy=(o1[1]-p[1])*ky;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  pe.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${(r/50).toFixed(4)})`;{const l=Math.round(mix(.6,1,st(v.d+28,v.d-22,p[2]))*20)/20;if(pe._l!=l){pe._l=l;pe.style.filter=l<1?`brightness(${l})`:''}}
  const z0=(tall?(sw<620?1.05:1.3):1)*Math.pow(v.d/p[2],.55)/1.6;if(e._t!=sw){e._t=sw;e._w=0}if(!e._w){const m=e.getBoundingClientRect(),t=new DOMMatrix(getComputedStyle(e).transform).a||1;e._w=m.width/t;e._h=m.height/t}const z=z0*(sw<620?mix(1,Math.min(1,70/(e._w*z0)),dx*dx):slim(dx)),o=r+gap()+Math.abs(dx)*e._w*z/2+Math.abs(dy)*e._h*z/2;
  // the logo stands right beside its own planet, on the outer side of the ring
  b.style.transform=`translate3d(${(x+dx*o).toFixed(2)}px,${(y+dy*o).toFixed(2)}px,0)`;const zi=Math.round(st(v.d+24,v.d-18,p[2])*9);if(b._z!=zi)b.style.zIndex=b._z=zi;e.style.transform=`translate(-50%,-50%) scale(${z.toFixed(3)})`});
 const K=sw+'x'+sh+document.fonts.status;if(title._k!=K){title._k=K;title.style.removeProperty('font-size');title.style.top='0';const ya=at(v,-Math.PI/2,21,0)[1]*ky,yb=at(v,Math.PI/2,21,0)[1]*ky;title.style.translate=`0 ${(cy+mix(ya,yb,.46)).toFixed(1)}px`;
  // the title is sized to the dark space inside the ring, so it never touches the light
  const f=parseFloat(getComputedStyle(title).fontSize),kw=title.offsetWidth/f,kh=title.offsetHeight/f,X=at(v,0,19,0)[0]*kx,Y=(at(v,Math.PI/2,19,0)[1]-at(v,-Math.PI/2,19,0)[1])*ky/2;let z=f;for(;z>12;z-=.5){const h=Math.min(.98,kh*z/2/Y);if(kw*z/2<=X*Math.sqrt(1-h*h)*(sw<620?.89:.80))break}title.style.setProperty('font-size',z+'px','important')}};
// ---- pointing at a planet of the first screen
{const pls=[...document.querySelectorAll('#pls .pt')],names=[0,1,2,3,4,5].map(i=>$('o'+i)),hot=n=>pls.forEach((g,i)=>g.classList.toggle('hot',i==n)),hit=e=>{if(site.view!='home'||E.seen<.5)return -1;let n=-1,b=99;pls.forEach((g,i)=>{const c=g.getBoundingClientRect(),d=Math.hypot(e.clientX-c.left-c.width/2,e.clientY-c.top-c.height/2);if(d<Math.max(26,c.width/2)&&d<b){b=d;n=i}});return n};
 $('hero').addEventListener('pointermove',e=>{const w=hit(e);hot(w);$('hero').style.cursor=w>=0?'pointer':''});$('hero').addEventListener('click',e=>{const w=hit(e);if(w>=0&&!e.target.closest('a,button'))site.tag(w)});names.forEach((b,i)=>{b.onclick=()=>site.tag(i);b.onpointerenter=b.onfocus=()=>hot(i);b.onpointerleave=b.onblur=()=>hot(-1)})}
// ---- one step
let S=0,Dv=0,vis=1,scene='home',lt=performance.now();if(site.view!='home'||scrollY>4){vis=0;scene=''}
const endTop=()=>{const c=$('contact');return c.offsetTop+c.offsetHeight-sh};
function frame(now){requestAnimationFrame(frame);const dt=cl((now-lt)/1000,0,.05);lt=now;if(sw!=innerWidth||sh!=innerHeight){sw=innerWidth;sh=innerHeight;tall=sw<sh;site.place&&site.place()}const hm=site.view=='home';if(E.stale&&hm)E.go();
 const k=a=>1-Math.pow(1-a,dt*60),y=scrollY,C=$('clients').offsetTop||sh;site.move&&site.move();
 const end=hm||site.view=='about'?cl(1-$('contact').getBoundingClientRect().top/sh):0,sn=end>.08?'end':hm?'home':site.view,go=hm?cl(y/C):1,gd=hm?cl((y-C)/Math.max(1,$('work').offsetTop-C)):0;S+=(go-S)*(still?1:k(.3));Dv+=(gd-Dv)*(still?1:k(.3));if(Math.abs(go-S)<5e-4)S=go;if(Math.abs(gd-Dv)<5e-4)Dv=gd;
 const want=sn=='end'?st(.12,.6,end):sn=='home'?st(sh*.55,sh*1.02,$('process').getBoundingClientRect().top):y<site.top+sh?1:0;if(scene!=sn){vis=Math.max(0,vis-dt*5);if(vis<.02){scene=sn;document.body.toggleAttribute('data-end',sn=='end');if(sn=='home'){S=go;Dv=gd}}}else{vis+=(want-vis)*k(.16);if(Math.abs(want-vis)<.004)vis=want}
 put(gl,vis);{const pin=scene=='end'||!hm&&scene==site.view,t=pin?(scene=='end'?endTop():site.top)+'px':'';if(gl._p!==t){gl._p=t;gl.style.position=pin?'absolute':'';gl.style.top=t;gl.style.bottom=pin?'auto':''}}
 if(scene=='home'){// moving away from the first ring, over the whole of it, and on to the projects with the ring swung to the side
  const u=S*S*(3-2*S),w=Dv*Dv*(3-2*Dv),F=frameUp();
  put(pic,1-st(.22,.72,S),`translate3d(0,${(E.shift-u*sh*.16).toFixed(1)}px,0) scale(${mix(1,.8,u).toFixed(4)})`);
  const z=mix(1.7,1,u)*mix(1,1.5,w);put(co,st(.22,.8,S)*(1-st(.08,.62,Dv)),`translate3d(${(sw/2-F.v.w/2+w*sw*.28).toFixed(1)}px,${(F.cy-F.v.H/2+(1-u)*sh*.22).toFixed(1)}px,0) scale(${(F.kx*z).toFixed(4)},${(F.ky*z).toFixed(4)})`);
  const g=(tall?(sw<620?1.95:1.55)/1.04:1)*sw/1440,cx=tall?(sw<620?1.585:1.285)*sw:1.0096*sw;put(wk,st(.3,.95,Dv)*(tall?.54:.42),`translate3d(${(cx-733.8*g-720-(1-w)*sw*.22).toFixed(1)}px,${(sh/2-850).toFixed(1)}px,0) scale(${(g*mix(.74,1,w)).toFixed(4)})`);
  put(sky,1-st(.1,.6,Dv));const on=st(.45,.85,S)*(1-st(.02,.32,Dv));put($('cl'),on);if(on>.004){if(!still)spin+=dt*.15;travel()}E.level=1-st(.01,.16,S);
 }else{put(pic,1,`translate3d(0,${side().toFixed(1)}px,0) scale(1)`);put(co,0);put(wk,0);put(sky,1);put($('cl'),0);E.level=0}
 E.show(E.level*(vis>.02?1:0))}
site.place&&site.place();requestAnimationFrame(frame);document.fonts.ready.then(()=>site.place&&site.place());
// the next pictures are fetched and unpacked while the first screen is being read
{const load=()=>{for(const e of[co,wk]){e.dataset.on=1;const u=(getComputedStyle(e).backgroundImage.match(/url\("?([^")]+)/)||[])[1];if(u){const i=new Image();i.src=u;i.decode&&i.decode().catch(()=>{})}}for(const b of balls)b.decode&&b.decode().catch(()=>{})};setTimeout(load,900)}}
