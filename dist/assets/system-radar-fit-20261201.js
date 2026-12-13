(()=>{
 'use strict';
 const root=document.querySelector('.round4-system .lw-radar');
 const stage=root?.querySelector(':scope > .r4-647fc4efdf0a');
 if(!stage)return;
 const narrow=matchMedia('(max-width:767px)');
 function fit(){
  if(!narrow.matches){for(const key of ['--fit-scale','--fit-x','--fit-y','--fit-height'])root.style.removeProperty(key);return;}
  const w=root.clientWidth;if(!w)return;
  const box=stage.getBoundingClientRect(), scale=box.width/860;if(!scale)return;
  let left=0,right=860,top=0,bottom=860;
  for(const el of stage.querySelectorAll('.lw-blip-label, .lw-dot, a:not(.lw-blip), a:not(.lw-blip) > span')){
   const b=el.getBoundingClientRect();if(!b.width||!b.height)continue;
   left=Math.min(left,(b.left-box.left)/scale);right=Math.max(right,(b.right-box.left)/scale);
   top=Math.min(top,(b.top-box.top)/scale);bottom=Math.max(bottom,(b.bottom-box.top)/scale);
  }
  const next=Math.min(1,(w-4)/(right-left));
  root.style.setProperty('--fit-scale',String(next));
  root.style.setProperty('--fit-x',`${(w-next*(right-left))/2-left*next}px`);
  root.style.setProperty('--fit-y',`${2-top*next}px`);
  root.style.setProperty('--fit-height',`${Math.ceil((bottom-top)*next+4)}px`);
 }
 fit();window.addEventListener('resize',fit);narrow.addEventListener?.('change',fit);
 if('ResizeObserver' in window){let width=0;new ResizeObserver(()=>{if(root.clientWidth!==width){width=root.clientWidth;fit();}}).observe(root);}
 document.fonts?.ready.then(fit);window.addEventListener('load',fit,{once:true});
})();
