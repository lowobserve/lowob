/* Enhance the original Round 4 service radar in place. */
(()=>{'use strict';
const root=document.querySelector('.round4-system .lw-radar'); if(!root)return;
const stage=root.querySelector('.r4-647fc4efdf0a'), sweep=root.querySelector('.r4-edfcca9adeca');
const dots=[...root.querySelectorAll('.lw-blip')];if(!stage||!sweep||dots.length!==39)return;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const toggle=document.createElement('button');toggle.type='button';toggle.className='radar-motion-toggle';stage.append(toggle);
let paused=motion.matches, visible=false, raf=0,last=0,angle=340,locked=null,holdUntil=0,lastLock=0;
const norm=a=>(a%360+360)%360;
const densityMobile=matchMedia('(max-width:767px)');
const positions=dots.map(dot=>({dot,a:norm(Math.atan2(dot.offsetLeft-430,430-dot.offsetTop)*180/Math.PI),until:0}));
densityMobile.addEventListener?.('change',()=>{for(const p of positions){p.a=norm(Math.atan2(p.dot.offsetLeft-430,430-p.dot.offsetTop)*180/Math.PI);p.until=0;p.dot.classList.remove('is-swept','is-locked');}locked=null;});
function lock(dot,t=performance.now()){if(locked)locked.classList.remove('is-locked');locked=dot;dot.classList.add('is-locked');lastLock=t;}
function hold(dot){holdUntil=performance.now()+6000;lock(dot);}
function label(){toggle.setAttribute('aria-label',paused?'Resume radar sweep':'Pause radar sweep');toggle.title=paused?'Resume radar sweep':'Pause radar sweep';toggle.setAttribute('aria-pressed',String(paused));}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
let mobileGeometry='';
function measureMobile(){
 if(!densityMobile.matches)return;
 const box=stage.getBoundingClientRect(); if(!box.width||!box.height)return;
 const key=box.width+':'+box.height+':'+root.clientWidth;
 if(key===mobileGeometry)return; mobileGeometry=key;
 for(const p of positions){if(!p.dot.hasAttribute('data-radar-featured'))continue;
  const b=p.dot.querySelector('.lw-dot').getBoundingClientRect();
  p.a=norm(Math.atan2(b.left+b.width/2-box.left-box.width/2,box.top+box.height/2-b.top-b.height/2)*180/Math.PI);
 }
}
function start(){if(!raf&&!paused&&visible&&!document.hidden){mobileGeometry='';last=performance.now();raf=requestAnimationFrame(tick);}}
function tick(t){raf=0;if(paused||!visible||document.hidden)return;measureMobile();const prev=angle;angle=norm(angle+Math.min(50,t-last)*360/18000);last=t;if(densityMobile.matches)sweep.style.setProperty('transform',`rotate(${norm(angle-340)}deg)`,'important');else sweep.style.setProperty('transform',`rotate(${norm(angle-340)}deg)`);const crossed=[];for(const p of positions){if(densityMobile.matches&&!p.dot.hasAttribute('data-radar-featured')){p.until=0;p.dot.classList.remove('is-swept','is-locked');continue;}const hit=prev<=angle?p.a>prev&&p.a<=angle:p.a>prev||p.a<=angle;if(hit){p.until=t+1800;crossed.push(p.dot);}p.dot.classList.toggle('is-swept',t<p.until);}
if(crossed.length&&t>holdUntil&&t-lastLock>3600&&!root.contains(document.activeElement))lock(crossed[0],t);raf=requestAnimationFrame(tick);}
for(const dot of dots){dot.addEventListener('pointerenter',()=>hold(dot));dot.addEventListener('focus',()=>hold(dot));}
toggle.addEventListener('click',()=>{paused=!paused;label();if(paused)stop();else {if(densityMobile.matches)toggle.blur();start();}});
motion.addEventListener?.('change',e=>{paused=e.matches;label();if(paused)stop();else start();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();});
if('IntersectionObserver'in window){const observer=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)start();else stop();});function observe(){observer.disconnect();stop();visible=false;observer.observe(densityMobile.matches?root:stage);}observe();densityMobile.addEventListener?.('change',observe);}else{visible=true;start();}
root.dataset.motionReady='true';label();
})();
