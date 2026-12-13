
(function(){
  const cv=document.getElementById('ai-globe'); if(!cv||!window.LowobAIGlobe) return;
  const card=document.getElementById('ai-globe-card'),gk=document.getElementById('ai-gk'),gn=document.getElementById('ai-gn'),gt=document.getElementById('ai-gt'),ga=document.getElementById('ai-ga');
  let pending=null;
  new window.LowobAIGlobe(cv,function(sel){
    if(!sel){card.hidden=true;return}
    gk.textContent=sel.kind; gn.textContent=sel.name; gt.textContent=sel.text; ga.textContent=sel.cta+' →';
    if(String(sel.href).indexOf('ask:')===0){pending=sel.href.slice(4);ga.setAttribute('href','#ai-q');ga.removeAttribute('target')}
    else{pending=null;ga.setAttribute('href',/^https:\/\//.test(sel.href)?sel.href:'#');ga.setAttribute('target','_blank');ga.setAttribute('rel','noopener')}
    card.hidden=false;
  });
  ga.addEventListener('click',function(e){if(pending&&window.lowobAsk){e.preventDefault();card.hidden=true;window.lowobAsk(pending)}});
  document.getElementById('ai-gx').addEventListener('click',function(){card.hidden=true});
})();
