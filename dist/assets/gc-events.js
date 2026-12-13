/* groundcontrol events database. Without this script every page is a complete list and every filter is a link to its own page. */
(()=>{
const d=new Date(),today=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
/* state by today's date: list rows and the event page */
document.querySelectorAll("[data-ev-start]").forEach(el=>{
  const s=el.dataset.evStart,e=el.dataset.evEnd||s;if(!s)return;
  const past=e<today,on=s<=today&&!past,st=el.querySelector(".evd-state");
  if(st)st.textContent=past?"Past":on?"On now":"";
  if(el.classList.contains("gc-row"))el.classList.toggle("is-past",past);
});
const pg=document.querySelector("[data-ev-page]");
if(pg){const past=(pg.dataset.evEnd||pg.dataset.evStart||"9999")<today;
  document.querySelectorAll("[data-ev-if=past]").forEach(x=>x.hidden=!past);
  document.querySelectorAll("[data-ev-if=upcoming]").forEach(x=>x.hidden=past)}
/* database home: filter in place */
const box=document.querySelector("[data-ev-filters]");if(!box)return;
const rows=[...document.querySelectorAll("[data-ev-row]")],months=[...document.querySelectorAll("[data-ev-month]")],
 links=[...box.querySelectorAll("a[data-f]")],status=document.getElementById("gc-status"),sw=document.querySelector(".evd-search"),q=sw&&sw.querySelector("input");
if(sw)sw.hidden=false;
const f={sector:"",region:"",month:""};let text="";
const hay=rows.map(r=>(r.dataset.q||r.textContent).toLowerCase());
function run(push){
  let n=0;const words=text.toLowerCase().split(/\s+/).filter(Boolean);
  rows.forEach((r,i)=>{const ok=(!f.sector||r.dataset.sector===f.sector)&&(!f.region||r.dataset.region===f.region)&&(!f.month||(" "+r.dataset.months+" ").includes(" "+f.month+" "))&&words.every(w=>hay[i].includes(w));r.hidden=!ok;if(ok)n++});
  months.forEach(m=>{m.hidden=!m.querySelector("[data-ev-row]:not([hidden])")});
  links.forEach(a=>a.setAttribute("aria-pressed",String(f[a.dataset.f]===a.dataset.v)));
  if(status)status.textContent=n+" of "+rows.length+" shown";
  if(push){const h=Object.entries(f).filter(x=>x[1]).map(x=>x[0]+"="+x[1]).join("&");try{history.replaceState(null,"",h?"#"+h:location.pathname+location.search)}catch(e){}}
}
links.forEach(a=>{a.setAttribute("role","button");a.addEventListener("click",ev=>{if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.button)return;ev.preventDefault();f[a.dataset.f]=a.dataset.v;run(true)})});
if(q)q.addEventListener("input",()=>{text=q.value;run(false)});
location.hash.slice(1).split("&").forEach(p=>{const[k,v]=p.split("=");if(k in f&&links.some(a=>a.dataset.f===k&&a.dataset.v===v))f[k]=v});
run(false);
})();
