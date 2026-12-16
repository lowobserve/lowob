/* groundcontrol v2: page script. No libraries. */
const DC=(()=>{const SVG="http://www.w3.org/2000/svg",NS=new Set(["svg","g","path","rect","circle","line","polyline","polygon","text"]);
const get=(s,p)=>{if(p==="true")return true;if(p==="false")return false;let v=s;for(const k of p.split("."))v=v==null?v:v[k];return v};
const fill=(a,s)=>a.length===1&&typeof a[0]!=="string"?get(s,a[0][0]):a.map(x=>typeof x==="string"?x:(v=>v==null?"":v)(get(s,x[0]))).join("");
let refs=[];
const attr=(el,k,v)=>{const c=el._a||(el._a={});
 if(k==="ref"){if(!c.ref&&v){c.ref=1;refs.push([v,el])}return}
 if(k.startsWith("on")){const e=k.slice(2);if(!(k in c))el.addEventListener(e,ev=>el._a[k]&&el._a[k](ev));c[k]=v;return}
 if(k==="value"){if(el.value!==String(v??""))el.value=v??"";return}
 if(c[k]===v)return;c[k]=v;
 if(k.startsWith("aria-"))el.setAttribute(k,String(v));else if(v===false||v==null)el.removeAttribute(k);else el.setAttribute(k,v===true?"":v)};
const make=(n,s)=>{const el=NS.has(n[0])?document.createElementNS(SVG,n[0]):document.createElement(n[0]);for(const k in n[1])if(typeof n[1][k]==="string")el.setAttribute(k,n[1][k]);return el};
const end=c=>{let d=0;for(c=c.nextSibling;c;c=c.nextSibling)if(c.nodeType===8){if(c.data==="[")d++;else if(c.data==="]"){if(!d)return c;d--}}};
const run=(p,list,s,cur,stop)=>{for(const n of list){
 if(n.$!==undefined){const t=String(fill(n.$,s)??"");if(cur&&cur!==stop&&cur.nodeType===3){if(cur.data!==t)cur.data=t;cur=cur.nextSibling}else p.insertBefore(document.createTextNode(t),cur||null);continue}
 if(n.for||n.if){let o=cur&&cur!==stop&&cur.nodeType===8&&cur.data==="["?cur:null,e;
  if(o)e=end(o);else{o=document.createComment("[");e=document.createComment("]");p.insertBefore(o,cur||null);p.insertBefore(e,cur||null)}
  let c=o.nextSibling;if(n.for)for(const it of get(s,n.for)||[])c=run(p,n.c,{...s,[n.as]:it},c,e);else if(get(s,n.if))c=run(p,n.c,s,c,e);
  while(c!==e){const x=c.nextSibling;c.remove();c=x}cur=e.nextSibling;continue}
 let el=cur&&cur!==stop&&cur.nodeType===1&&cur.localName===n[0]?cur:null;if(el)cur=el.nextSibling;else{el=make(n,s);p.insertBefore(el,cur||null)}
 one(el,n,s)}return cur};
const one=(el,n,s)=>{for(const k in n[1])if(typeof n[1][k]!=="string"&&k!=="value")attr(el,k,fill(n[1][k],s));
 if(n[3]&&el._d)return;let c=run(el,n[2],s,el.firstChild,null);while(c){const x=c.nextSibling;c.remove();c=x}if(n[3])el._d=1;
 if(n[1].value&&typeof n[1].value!=="string")attr(el,"value",fill(n[1].value,s))};
return {mount(C,I){const x=new C({});x._r=()=>{const s=x.renderVals();for(const i in I){const el=document.querySelector(`[data-i="${i}"]`)||x._el[i];one(el,I[i],s)}const q=refs;refs=[];if(!window.SSR)for(const [f,el] of q)f(el)};
 x._el={};x._r();if(!window.SSR&&x.componentDidMount)x.componentDidMount();return x}}})();
class DCLogic{constructor(p){this.props=p;this.state={}}setState(u){this.state={...this.state,...(typeof u==="function"?u(this.state):u)};if(this._q)return;this._q=1;queueMicrotask(()=>{this._q=0;this._r();if(this.componentDidUpdate)this.componentDidUpdate()})}}
/* dates: hide what has passed, keep each list full, refresh "17 days" */
if(!window.SSR)(()=>{const n=new Date(),iso=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit"}).format(n),day=s=>Math.round((Date.parse(s)-Date.parse(iso))/864e5);
 for(const b of document.querySelectorAll("[data-show]")){let k=+b.dataset.show;for(const a of b.children){const e=a.dataset.e||a.dataset.d,past=e&&day(e)<0;a.hidden=past||k<=0;if(!a.hidden)k--;const l=a.querySelector("[data-l]");if(l&&!past){const d=day(a.dataset.d);l.textContent=d<=0?(a.dataset.w||"Today"):d===1?"Tomorrow":d+" days"}}
  if(k===+b.dataset.show)b.insertAdjacentHTML("beforeend",'<p style="margin:0;padding:13px 0;font-size:15px;color:#a3a3a0">Nothing new here yet. The full list has the rest.</p>')}
 const t=document.getElementById("today");if(t)t.innerHTML=n.toLocaleDateString("en-US",{weekday:"long"})+"<br>"+n.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});
 for(const b of document.querySelectorAll("[data-open]"))b.addEventListener("click",()=>{const m=document.getElementById(b.dataset.open),o=m.classList.toggle("open");b.setAttribute("aria-expanded",o);if(o){const f=m.querySelector("a,summary");f&&f.focus()}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")for(const b of document.querySelectorAll('[data-open][aria-expanded="true"]')){document.getElementById(b.dataset.open).classList.remove("open");b.setAttribute("aria-expanded","false");b.focus()}});
 /* search */
 const f=document.getElementById("gcs");if(f){const q=f.querySelector("input"),o=document.getElementById("gcr");let D,at=-1,P;
  const load=()=>P||(P=fetch("/research/ground-control/search-v2.json?v=20261215").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>D=d).catch(()=>{P=null;D=null}));
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const hits=()=>{const w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!w.length||!D)return[];return D.map(r=>{const n=r[0].toLowerCase(),h=n+" "+r[1].toLowerCase()+" "+(r[3]||"").toLowerCase();if(!w.every(x=>h.includes(x)))return 0;return[w.reduce((a,x)=>a+(n.startsWith(x)?4:(" "+n).includes(" "+x)?3:n.includes(x)?2:0),0)+(r[4]&&day(r[4])<0?-5:0),r]}).filter(Boolean).sort((a,b)=>b[0]-a[0]||a[1][0].length-b[1][0].length).slice(0,8).map(x=>x[1])};
  const draw=()=>{const v=q.value.trim();at=-1;if(!v){o.hidden=true;q.setAttribute("aria-expanded","false");return}
   const R=hits();o.innerHTML=R.map((r,i)=>`<a href="${esc(r[2])}" role="option" id="gcr${i}"><span>${esc(r[0])}</span><small>${esc(r[1])}${r[3]?" · "+esc(r[3]):""}</small></a>`).join("")+(R.length?"":`<p>${D?"Nothing in groundcontrol matches that.":"Search didn’t load."}</p>`)+`<a href="/ai/?q=${encodeURIComponent(v)}" role="option" id="gcr${R.length}"><span>Ask <b>lowob</b> AI about “${esc(v)}”</span></a>`;o.hidden=false;q.setAttribute("aria-expanded","true")};
  q.addEventListener("focus",load);q.addEventListener("input",()=>load().then(draw));
  q.addEventListener("keydown",e=>{const L=[...o.querySelectorAll("a")];if(e.key==="Escape"){o.hidden=true;q.setAttribute("aria-expanded","false");return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp"||o.hidden)return;e.preventDefault();at=(at+(e.key==="ArrowDown"?1:L.length))%L.length;if(at<0)at=0;L.forEach((a,i)=>a.setAttribute("aria-selected",i===at));q.setAttribute("aria-activedescendant",L[at].id);L[at].scrollIntoView({block:"nearest"})});
  f.addEventListener("submit",e=>{e.preventDefault();const L=[...o.querySelectorAll("a")];load().then(()=>{if(o.hidden)draw();const a=L[at]||o.querySelector("a");if(a&&q.value.trim())location.href=a.href})});
  document.addEventListener("click",e=>{if(!f.contains(e.target)){o.hidden=true;q.setAttribute("aria-expanded","false")}})}
})();
