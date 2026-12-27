// The space behind the site. The ring was drawn once in 3D and saved as pictures; here they are only moved, scaled and faded, which costs a computer almost nothing
{const $=i=>document.getElementById(i),site=window.site,E=window.early,still=matchMedia('(prefers-reduced-motion:reduce)').matches,D=Math.PI/180;
const mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),st=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const gl=$('gl'),pic=$('pic'),co=$('co'),wk=$('wk'),sky=$('sky');let sw=0,sh=0,tall=false;E.scene=1;E.level=1;
// a layer is only touched when something about it changes
const put=(e,o,t)=>{o=+o.toFixed(3);if(e._o!==o){e._o=o;e.style.opacity=o;const v=o>0?'visible':'hidden';if(e._v!=v)e.style.visibility=e._v=v}if(t!=null&&o>0&&e._t!==t)e.style.transform=e._t=t};
// ---- the first screen's ring, and the slice of it at the top of every page: how far down its bright edge is at a given x
const pose=()=>tall?[108*D,15.5,7*D,-3.4*D]:[110*D,15,-1*D,-4.4*D],side=()=>Math.tan((tall?4:2.8)*D)*1.374*sh;
const arc=(x,up)=>{const w=innerWidth,h=innerHeight;const[a0,Y,yaw,p]=pose(),px=Math.cos(a0)*41,pz=Math.sin(a0)*41,cy=Math.cos(yaw),sy=Math.sin(yaw),c=Math.cos(p),s=Math.sin(p),t=Math.tan(20*D);let far=0,y=h*.84;for(let i=0;i<720;i++){const a=i/720*2*Math.PI,X=Math.cos(a)*22-px,Z=Math.sin(a)*22-pz,vx=X*cy-Z*sy,z=X*sy+Z*cy,vy=-Y*c+z*s,q=-(Y*s+z*c);if(q<1)continue;const x1=(vx/(t*w/h*q)+1)/2*w;if(Math.abs(x1-x)<14&&q>far){far=q;y=(1-vy/(t*q))/2*h+up}}return y};site.arc=x=>{tall=innerWidth<innerHeight;sh=innerHeight;return arc(x,side())};
// the highest point of the first ring: from there it grows into the ring of the companies
let top_=null;const crest=()=>{const k=sw+'x'+sh;if(!top_||top_.k!=k){let b=[sw/2,1e9];for(let x=sw*(tall?.55:.35);x<sw*(tall?1.5:.95);x+=sw/60){const y=arc(x,0);if(y<b[1])b=[x,y]}top_={k,x:b[0],y:b[1]}}return[top_.x,top_.y+E.shift]};
// ---- the companies: where every planet and logo stands on the picture of the ring. The picture is stretched a little to suit the window
const RB=24.2,V={wide:{e:.5445427,d:55.992517,y:-4.06961,h:800,w:1900,H:1180},tall:{e:1.0646508,d:197.323854,y:11.3355742,h:780,w:600,H:600}},gap=()=>sw<620?6:12,slim=dx=>mix(1,sw<620?.62:.86,dx*dx);
const at=(v,a,r,y)=>{const x=Math.cos(a)*r,z=Math.sin(a)*r,Y=y-v.y,q=v.d-Y*Math.sin(v.e)-z*Math.cos(v.e),f=v.h/2/Math.tan(23*D)/q;return[x*f,-(Y*Math.cos(v.e)-z*Math.sin(v.e))*f,q,f]};
let fit=null;const frameUp=()=>{if(fit&&fit.w==sw&&fit.h==sh)return fit;const ph=sw<620,v=V[tall?'tall':'wide'],W=tall?(ph?112:200):cl(sw*.165,120,225),Hh=tall?(ph?26:44):cl(sw*.032,28,44),L=tall?(ph?4:18):cl(sw*.02,12,34),top=64+(tall?18:12),bot=sh-(tall?24:cl(sh*.03,14,26)),m=(ph?1.35:tall?1.55:1.32);
 const box=(kx,ky)=>{let x=0,a=1e9,b=-1e9;for(let i=0;i<72;i++){const u=i*5*D,p=at(v,u,RB,.35),n=at(v,u,RB+1,.35),r=m*p[3]*(kx+ky)/2;let X=p[0]*kx,Y=p[1]*ky,dx=(n[0]-p[0])*kx,dy=(n[1]-p[1])*ky;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const s=slim(dx),o=r+gap()+Math.abs(dx)*W*s/2+Math.abs(dy)*Hh*s/2;X+=dx*o;Y+=dy*o;x=Math.max(x,Math.abs(X)+W*s/2);a=Math.min(a,Y-Hh/2);b=Math.max(b,Y+Hh/2)}return[x,a,b]};
 let kx=.2,ky=.2;for(let k=.2;k<4;k*=1.012){const b=box(k,k*.8);if(b[0]>sw/2-L)break;kx=k}for(let k=.2;k<4;k*=1.012){const b=box(kx,k);if(b[2]-b[1]>bot-top)break;ky=k}
 const lo=tall?.92:.84,hi=tall?1.1:1.2;ky=Math.min(ky,kx*hi);kx=Math.min(kx,ky/lo);const b=box(kx,ky);return fit={w:sw,h:sh,v,kx,ky,m,cy:(top+bot)/2-(b[1]+b[2])/2}};
const logos=[...document.querySelectorAll('#cl li')],title=$('cl').querySelector('h2'),balls=[0,1,2,3,4,5].map(i=>{const e=new Image();e.src=`i/g${i}.webp`;e.alt='';e.className='pb';$('cl').prepend(e);return e});
let ringRun=null,ringKey='',ringOn=null;const LAP=42000,travel=on=>{const F=frameUp(),{v,kx,ky,cy}=F,cx=sw/2,k=(kx+ky)/2,n=logos.length,key=sw+'x'+sh+document.fonts.status+ready;
 if(ringKey!=key){ringKey=key;const was=ringRun?ringRun[0].currentTime%LAP:0;if(ringRun)ringRun.forEach(a=>a.cancel());ringOn=null;const N=120,o={duration:LAP,iterations:Infinity,easing:'linear'};
  const size=logos.map(b=>{b.style.transform='none';const g=b.lastElementChild.getBoundingClientRect();return[g.width,g.height]});
  ringRun=logos.flatMap((b,i)=>{const[w,h]=size[i],A=[],B=[];for(let q=0;q<=N;q++){const a=q/N*2*Math.PI+i/n*2*Math.PI+.35,p=at(v,a,RB,.35),o1=at(v,a,RB+1,.35),r=(tall?(sw<620?1.5:1.35):1.12)*[1.12,.86,1.2,.94,1.1,.9][i]*p[3]*k,x=cx+p[0]*kx,y=cy+p[1]*ky;let dx=(o1[0]-p[0])*kx,dy=(o1[1]-p[1])*ky;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    // the logo stands right beside its own planet, on the outer side of the ring
    const z0=(tall?(sw<620?1.05:1.3):1)*Math.pow(v.d/p[2],.55)/1.6,z=z0*(sw<620?mix(1,Math.min(1,70/(w*z0)),dx*dx):slim(dx)),d=r+gap()+Math.abs(dx)*w*z/2+Math.abs(dy)*h*z/2;
    A.push({transform:`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${(r/50).toFixed(4)})`});B.push({transform:`translate3d(${(x+dx*d).toFixed(2)}px,${(y+dy*d).toFixed(2)}px,0) scale(${z.toFixed(4)})`})}
   return[balls[i].animate(A,o),b.animate(B,o)]});ringRun.forEach(a=>{a.currentTime=was;a.pause()})}
 if(ringOn!==on){ringOn=on;ringRun.forEach(a=>on&&!still?a.play():a.pause())}
 const K=sw+'x'+sh+document.fonts.status;if(title._k!=K){title._k=K;title.style.removeProperty('font-size');title.style.top='0';const ya=at(v,-Math.PI/2,21,0)[1]*ky,yb=at(v,Math.PI/2,21,0)[1]*ky;title.style.translate=`0 ${(cy+mix(ya,yb,.46)).toFixed(1)}px`;
  // the title is sized to the dark space inside the ring, so it never touches the light
  const f=parseFloat(getComputedStyle(title).fontSize),kw=title.offsetWidth/f,kh=title.offsetHeight/f,X=at(v,0,19,0)[0]*kx,Y=(at(v,Math.PI/2,19,0)[1]-at(v,-Math.PI/2,19,0)[1])*ky/2;let z=f;for(;z>12;z-=.5){const h=Math.min(.98,kh*z/2/Y);if(kw*z/2<=X*Math.sqrt(1-h*h)*(sw<620?.89:.80))break}title.style.setProperty('font-size',z+'px','important')}};
// ---- pointing at a planet of the first screen
{const pls=[...document.querySelectorAll('#pls .pt')],names=[0,1,2,3,4,5].map(i=>$('o'+i)),hot=n=>pls.forEach((g,i)=>g.classList.toggle('hot',i==n)),hit=e=>{if(site.view!='home'||E.seen<.5)return -1;let n=-1,b=99;pls.forEach((g,i)=>{const c=g.getBoundingClientRect(),d=Math.hypot(e.clientX-c.left-c.width/2,e.clientY-c.top-c.height/2);if(d<Math.max(26,c.width/2)&&d<b){b=d;n=i}});return n};
 $('hero').addEventListener('pointermove',e=>{const w=hit(e);hot(w);$('hero').style.cursor=w>=0?'pointer':''});$('hero').addEventListener('click',e=>{const w=hit(e);if(w>=0&&!e.target.closest('a,button'))site.tag(w)});names.forEach((b,i)=>{b.onclick=()=>site.tag(i);b.onpointerenter=b.onfocus=()=>hot(i);b.onpointerleave=b.onblur=()=>hot(-1)})}
// ---- one step
let picX=0,picY=0,warm=0,ready=0;const cl_=$('cl');let S=0,Dv=0,vis=1,scene='home',lt=performance.now();if(site.view!='home'||scrollY>4){vis=0;scene=''}
const endTop=()=>{const c=$('contact');return c.offsetTop+c.offsetHeight-sh};
// how every layer looks at a given place: moving away from the first ring, over the whole of it, and on to the projects with the ring swung to the side
const look=(S,Dv)=>{  const u=S*S*(3-2*S),w=Dv*Dv*(3-2*Dv),F=frameUp();
  // both rings share one highest point, all the way, so the first one turns into the second as if you were moving back from it
  const[hx,hy]=crest(),{v,kx,ky,cy}=F,T0=at(v,-Math.PI/2,21.6,0)[1]*ky,ax=mix(hx,sw/2,u),ay=mix(hy,cy+T0,u),qx=mix(tall?3.9:1.28,1,u),qy=mix(tall?4.3:2.15,1,u),out=mix(1,1.5,w),px_=mix(1,.86,u);
  const L={};L.pic=[Math.max(S<1?.002:0,1-st(.36,.58,S)),`translate3d(${(ax-hx+(1-px_)*(hx-picX)).toFixed(1)}px,${(ay-hy+E.shift+(1-px_)*(hy-E.shift-picY)).toFixed(1)}px,0) scale(${px_.toFixed(4)})`];
  L.co=[Math.max(Dv<1?.002:0,st(.03,.42,S)*(1-st(.08,.62,Dv))),`translate3d(${(ax-v.w/2+w*sw*.28).toFixed(1)}px,${(ay-T0*qy*out-v.H/2).toFixed(1)}px,0) scale(${(kx*qx*out).toFixed(4)},${(ky*qy*out).toFixed(4)})`];
  const g=(tall?(sw<620?1.95:1.55)/1.04:1)*sw/1440,cx=tall?(sw<620?1.585:1.285)*sw:1.0096*sw;L.wk=[Math.max(warm?.002:0,st(.3,.95,Dv)*(tall?.54:.42)),`translate3d(${(cx-733.8*g-720-(1-w)*sw*.22).toFixed(1)}px,${(sh/2-850).toFixed(1)}px,0) scale(${(g*mix(.74,1,w)).toFixed(4)})`];
  L.sky=[1-st(.1,.6,Dv)];L.cl=[Math.max(warm&&Dv<1?.002:0,st(.66,.98,S)*(1-st(.02,.32,Dv)))];L.level=1-st(.01,.16,S);return L};
// one swipe: the page is already there, and the move is played by the browser itself, start to end, whatever the page is doing.
// Between the first ring and the companies it is the real 3D camera move, recorded once as a one-second film
let flying=null;const flow=['hin','work'].map($),dots=[...document.querySelectorAll('#pls .pt'),...[0,1,2,3,4,5].map(i=>$('o'+i))],film={},FILM={wide:[1800,1080,800,'l'],tall:[600,1000,780,'p']};
const reel=back=>{const n=(tall?'tall':'wide')+(back?'B':'F');if(!film[n]){const[w,h,,k]=FILM[tall?'tall':'wide'],e=document.createElement('video');e.muted=e.playsInline=true;e.setAttribute('muted','');e.setAttribute('playsinline','');e.preload='auto';e.disablePictureInPicture=true;fetch(`mv/${k}-${back?'back':'out'}.mp4`).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{e.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));e.load();return e.play()}).then(()=>{e.pause();e.currentTime=0}).catch(()=>{});e.style.cssText=`position:absolute;left:0;top:0;width:${w}px;height:${h}px;opacity:0;will-change:transform,opacity`;gl.insertBefore(e,wk);film[n]=e}return film[n]};
site.fly=(y0,y1,T,ease,done)=>{if(!sw||scene!='home')return false;const C=$('clients').offsetTop||sh,WK=$('work').offsetTop,back=y1<y0,first=Math.max(y0,y1)<=C+4&&Math.min(y0,y1)<4,v=first&&!still?reel(back):null,go=useFilm=>{const N=36,K={pic:[],co:[],wk:[],sky:[],cl:[],flow:[],dots:[],film:[]},el={pic,co,wk,sky,cl:cl_};if(useFilm){T=1066;ease=p=>p<.5?2*p*p:1-2*(1-p)*(1-p)}
  const F=frameUp(),[fw,fh,fr]=FILM[tall?'tall':'wide'];for(let i=0;i<=N;i++){const p=i/N,y=y0+(y1-y0)*ease(p),S=cl(y/C),L=look(S,cl((y-C)/Math.max(1,WK-C)));for(const n of['pic','co','wk','sky','cl']){let[o,t]=L[n];if(useFilm){const a=back?1-p:p;if(n=='pic'){o=a<.5?1:.002;t=look(0,0).pic[1]}if(n=='co'){o=a<.5?.002:1;t=look(1,0).co[1]}if(n=='cl')o=st(.74,1,a)}K[n].push(t?{opacity:o,transform:t}:{opacity:o})}
   if(useFilm){const a=back?1-p:p,f=st(0,1,a),kx=mix(sh/fr,F.kx,f),ky=mix(sh/fr,F.ky,f),cy=mix(sh/2+E.shift,F.cy,f);K.film.push({opacity:Math.min(1,p*14,(1-p)*9),transform:`translate3d(${(sw/2-fw/2).toFixed(1)}px,${(cy-fh/2).toFixed(1)}px,0) scale(${kx.toFixed(4)},${ky.toFixed(4)})`})}
   K.flow.push({transform:`translate3d(0,${(y1-y).toFixed(1)}px,0)`});K.dots.push({opacity:useFilm?1-st(0,.16,back?1-p:p):L.level})}
  const o={duration:T,easing:'linear',fill:'both'};document.documentElement.classList.add('fly');travel(true);const A=[];if(useFilm)A.push(v.animate(K.film,o));for(const n in el)A.push(el[n].animate(K[n],o));for(const e of flow)A.push(e.animate(K.flow,o));if(Math.min(y0,y1)<C*.3)for(const e of dots){e.style.visibility='visible';A.push(e.animate(K.dots,o))}
  flying=A;scrollTo(0,y1);let over=0;const end=()=>{if(over)return;over=1;flying=null;S=cl(y1/C);Dv=cl((y1-C)/Math.max(1,WK-C));step();A.forEach(a=>a.cancel());document.documentElement.classList.remove('fly');done();if(v){v.pause();try{v.currentTime=0}catch(e){}reel(!back)}};A[0].onfinish=end;setTimeout(end,T+400)};
 // the film is only used when it is really ready to run; otherwise the pictures make the same move
 if(v&&v.readyState>=3){let on=0;const start=f=>{if(!on){on=1;go(f)}};v.playbackRate=1;const p=v.play();p&&p.then(()=>start(true),()=>start(false));setTimeout(()=>start(!v.paused&&v.readyState>=2),140)}else go(false);return true};
function frame(now){requestAnimationFrame(frame);step(now)}
function step(now=performance.now()){const dt=cl((now-lt)/1000,0,.05);lt=now;if(sw!=innerWidth||sh!=innerHeight){sw=innerWidth;sh=innerHeight;tall=sw<sh;picX=sw/2;picY=sh*(.62*1.4-.2);site.place&&site.place()}const hm=site.view=='home';if(E.stale&&hm)E.go();
 const k=a=>1-Math.pow(1-a,dt*60),y=scrollY,C=$('clients').offsetTop||sh;site.move&&site.move();
 const end=hm||site.view=='about'?cl(1-$('contact').getBoundingClientRect().top/sh):0,sn=end>.08?'end':hm?'home':site.view,go=hm?cl(y/C):1,gd=hm?cl((y-C)/Math.max(1,$('work').offsetTop-C)):0;S+=(go-S)*(still||site.g?1:k(.45));Dv+=(gd-Dv)*(still||site.g?1:k(.45));if(Math.abs(go-S)<5e-4)S=go;if(Math.abs(gd-Dv)<5e-4)Dv=gd;
 const want=sn=='end'?st(.12,.6,end):sn=='home'?st(sh*.55,sh*1.02,$('process').getBoundingClientRect().top):y<site.top+sh?1:0;if(scene!=sn){vis=Math.max(0,vis-dt*5);if(vis<.02){scene=sn;document.body.toggleAttribute('data-end',sn=='end');if(sn=='home'){S=go;Dv=gd}}}else{vis+=(want-vis)*k(.16);if(Math.abs(want-vis)<.004)vis=want}
 put(gl,vis);{const pin=scene=='end'||!hm&&scene==site.view,t=pin?(scene=='end'?endTop():site.top)+'px':'';if(gl._p!==t){gl._p=t;gl.style.position=pin?'absolute':'';gl.style.top=t;gl.style.bottom=pin?'auto':''}}
 if(scene=='home'){const L=look(S,Dv);put(pic,...L.pic);put(co,...L.co);put(wk,...L.wk);put(sky,...L.sky);put(cl_,...L.cl);E.level=L.level;const on=L.cl[0]>.004||!!flying;if(on||warm&&!ready){travel(on);ready=1}else if(ringOn)travel(false)
 }else{put(pic,1,`translate3d(0,${side().toFixed(1)}px,0) scale(1)`);put(co,0);put(wk,0);put(sky,1);put(cl_,0);E.level=0}
 if(!flying)E.show(E.level*(vis>.02?1:0))}
site.place&&site.place();requestAnimationFrame(frame);document.fonts.ready.then(()=>site.place&&site.place());
// everything the next sections need is unpacked while the first screen is being read
{const all=()=>Promise.all([co,wk,...balls,...document.querySelectorAll('#cl li img')].map(e=>e.decode?e.decode().catch(()=>{}):0)).then(()=>{fit=null;ready=0;warm=1;if(!still)reel(scrollY>4)});setTimeout(all,700)}}
