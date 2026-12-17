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
const CAP=10,open=new Set();
const byId=id=>rows.findIndex(r=>r.id===id);
{const i=byId(decodeURIComponent(location.hash.slice(1)));if(i>=0)open.add(rows[i].closest("[data-ev-month]"))}
function page(){
  const all=f.sector||f.region||f.month||text.trim();
  months.forEach(m=>{let b=m.querySelector(".evd-more");const L=[...m.querySelectorAll("[data-ev-row]")];
    const live=L.filter(r=>!r.classList.contains("is-past")),cut=!all&&!open.has(m)&&live.length>CAP+3;
    if(cut)live.slice(CAP).forEach(r=>r.hidden=true);
    if(cut&&!b){b=document.createElement("button");b.type="button";b.className="evd-more";b.style.cssText="margin:18px 0 0;padding:13px 20px;min-height:44px;border:1px solid #4a4a4a;border-radius:999px;background:transparent;color:#f3f3ef;font:inherit;font-size:15px;cursor:pointer";
      b.addEventListener("click",()=>{const first=live[CAP];open.add(m);run(false);const a=first&&first.querySelector("h3 a");if(a)a.focus({preventScroll:true})});m.appendChild(b)}
    if(b){b.hidden=!cut;b.textContent="Show all "+L.length+(m.querySelector("h2")?" in "+m.querySelector("h2").textContent.replace(" 2027",""):"")}});
}
function run(push){
  let n=0;const words=text.toLowerCase().split(/\s+/).filter(Boolean);
  rows.forEach((r,i)=>{const ok=(!f.sector||r.dataset.sector===f.sector)&&(!f.region||r.dataset.region===f.region)&&(!f.month||(" "+r.dataset.months+" ").includes(" "+f.month+" "))&&words.every(w=>hay[i].includes(w));r.hidden=!ok;if(ok)n++});
  months.forEach(m=>{m.hidden=!m.querySelector("[data-ev-row]:not([hidden])")});
  page();
  links.forEach(a=>a.setAttribute("aria-pressed",String(f[a.dataset.f]===a.dataset.v)));
  if(status)status.textContent=n===rows.length?rows.length+" events":n+" of "+rows.length+" events match";
  if(push){const h=Object.entries(f).filter(x=>x[1]).map(x=>x[0]+"="+x[1]).join("&");try{history.replaceState(null,"",h?"#"+h:location.pathname+location.search)}catch(e){}}
}
links.forEach(a=>{a.setAttribute("role","button");a.addEventListener("click",ev=>{if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.button)return;ev.preventDefault();f[a.dataset.f]=a.dataset.v;run(true)})});
if(q)q.addEventListener("input",()=>{text=q.value;run(false)});
location.hash.slice(1).split("&").forEach(p=>{const[k,v]=p.split("=");if(k==="q"&&q&&v){try{q.value=text=decodeURIComponent(v)}catch(e){}return}if(k in f&&links.some(a=>a.dataset.f===k&&a.dataset.v===v))f[k]=v});
run(false);
{const r=rows[byId(decodeURIComponent(location.hash.slice(1)))];if(r)r.scrollIntoView()}
addEventListener("hashchange",()=>{const r=rows[byId(decodeURIComponent(location.hash.slice(1)))];if(r){open.add(r.closest("[data-ev-month]"));run(false);r.scrollIntoView()}});
})();
