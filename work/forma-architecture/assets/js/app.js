/* FORMA Architecture — interactions */
(function(){
"use strict";
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const store={
 get(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
const money=n=>"$"+n.toLocaleString("en-US");
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=msg;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),3400)}
window.formaToast=toast;

/* header + drawer */
const header=$("header.site");
addEventListener("scroll",()=>{if(header)header.classList.toggle("scrolled",scrollY>40)},{passive:true});
const burger=$(".burger");
if(burger)burger.addEventListener("click",()=>{const open=document.body.classList.toggle("drawer-open");burger.setAttribute("aria-expanded",open)});
$$(".drawer a").forEach(a=>a.addEventListener("click",()=>document.body.classList.remove("drawer-open")));

/* page transition veil */
document.body.classList.add("enter");
if(!reduced){
 const veil=document.createElement("div");veil.id="pageVeil";veil.innerHTML="<span>FORMA</span>";document.body.appendChild(veil);
 document.addEventListener("click",e=>{
   const a=e.target.closest("a[href]");if(!a)return;
   const href=a.getAttribute("href");
   if(!href||href.startsWith("#")||href.startsWith("mailto:")||href.startsWith("tel:")||a.target==="_blank")return;
   if(/^(https?:)?\/\//.test(href))return;
   e.preventDefault();veil.classList.add("on");
   setTimeout(()=>{location.href=href},560);
 });
}

/* reveal + mask + clip */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{threshold:.14});
$$(".rv,.clip,.mask").forEach(el=>io.observe(el));

/* parallax */
if(!reduced){
 const px=$$("[data-parallax]");
 if(px.length){
  let ticking=false;
  const run=()=>{px.forEach(img=>{const r=img.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=(r.top+r.height/2-innerHeight/2)/innerHeight;img.style.transform=`translateY(${p*46}px) scale(1.08)`});ticking=false};
  addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(run);ticking=true}},{passive:true});run();
 }
}
/* magnetic buttons */
if(!reduced&&matchMedia("(pointer:fine)").matches){
 $$(".magnetic").forEach(el=>{
  el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
  el.addEventListener("mouseleave",()=>el.style.transform="");
 });
}
/* counters */
const cio=new IntersectionObserver(es=>es.forEach(en=>{
 if(!en.isIntersecting)return;cio.unobserve(en.target);
 const el=en.target,end=parseFloat(el.dataset.count),suf=el.dataset.suffix||"";
 if(reduced){el.textContent=end+suf;return}
 const t0=performance.now();
 (function tick(t){const p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3);el.textContent=Math.round(end*e)+suf;if(p<1)requestAnimationFrame(tick)})(t0);
}),{threshold:.5});
$$("[data-count]").forEach(el=>cio.observe(el));

/* horizontal scroll buttons */
$$("[data-hscroll]").forEach(btn=>btn.addEventListener("click",()=>{
 const track=$(btn.dataset.hscroll);if(track)track.scrollBy({left:parseInt(btn.dataset.dir)*560,behavior:reduced?"auto":"smooth"});
}));

/* accordion */
$$(".acc-item").forEach(item=>{
 const btn=$(".acc-btn",item),body=$(".acc-body",item);
 btn.addEventListener("click",()=>{
  const open=item.classList.toggle("open");
  btn.setAttribute("aria-expanded",open);
  body.style.maxHeight=open?body.scrollHeight+"px":"0";
 });
});

/* carousel */
$$(".carousel").forEach(car=>{
 const slides=$$(".slide",car),dotsWrap=car.parentElement.querySelector(".dots");
 let i=0,timer;
 slides.forEach((_,n)=>{const d=document.createElement("button");d.setAttribute("aria-label","Show slide "+(n+1));if(n===0)d.classList.add("on");d.addEventListener("click",()=>go(n,true));if(dotsWrap)dotsWrap.appendChild(d)});
 function go(n,user){i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle("on",k===i));if(dotsWrap)$$("button",dotsWrap).forEach((d,k)=>d.classList.toggle("on",k===i));if(user)restart()}
 function restart(){clearInterval(timer);if(!reduced)timer=setInterval(()=>go(i+1),4600)}
 restart();
});

/* favourites */
const favKey="forma_favs";
const getFavs=()=>store.get(favKey,[]);
function favBtn(slug){const on=getFavs().includes(slug);return `<button class="fav${on?" on":""}" data-fav="${slug}" aria-label="${on?"Remove from":"Save to"} favourites" aria-pressed="${on}">${on?"♥":"♡"}</button>`}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-fav]");if(!b)return;
 e.preventDefault();e.stopPropagation();
 let favs=getFavs();const slug=b.dataset.fav;
 if(favs.includes(slug)){favs=favs.filter(s=>s!==slug);toast("Removed from favourites")}else{favs.push(slug);toast("Saved to favourites ♥")}
 store.set(favKey,favs);
 $$(`[data-fav="${slug}"]`).forEach(x=>{const on=favs.includes(slug);x.classList.toggle("on",on);x.textContent=on?"♥":"♡";x.setAttribute("aria-pressed",on)});
 if(document.body.dataset.page==="dashboard")renderDashboard();
});

/* project card */
function projectCard(p,i){
 return `<article class="pcard rv in">
  <div class="ph"><span class="idx">${String(i+1).padStart(2,"0")}</span>${favBtn(p.slug)}
  <a href="project.html?slug=${p.slug}" aria-label="View ${p.title}"><img src="${U(p.img,1000)}" alt="${p.title} — ${p.sector.toLowerCase()} architecture in ${p.location}" loading="lazy"></a></div>
  <h3><a href="project.html?slug=${p.slug}">${p.title}</a></h3>
  <div class="meta"><span>${p.sector}</span><span>${p.location}</span><span>${p.year}</span><span class="status">${p.status}</span></div>
 </article>`;
}

/* home featured horizontal */
const htrack=$("#featuredTrack");
if(htrack&&typeof PROJECTS!=="undefined"){
 htrack.innerHTML=PROJECTS.slice(0,6).map((p,i)=>`<article class="hcard">
  <a href="project.html?slug=${p.slug}"><div class="ph"><img src="${U(p.img,1200)}" alt="${p.title} in ${p.location}" loading="lazy"></div></a>
  <div class="meta"><span>${String(i+1).padStart(2,"0")} / ${p.sector}</span><span>${p.location} · ${p.year}</span></div>
  <h3><a href="project.html?slug=${p.slug}">${p.title}</a></h3></article>`).join("");
}
/* home selected grid */
const homeGrid=$("#homeProjects");
if(homeGrid&&typeof PROJECTS!=="undefined")homeGrid.innerHTML=PROJECTS.slice(0,3).map(projectCard).join("");

/* projects page */
const pGrid=$("#projectsGrid");
if(pGrid&&typeof PROJECTS!=="undefined"){
 const q=$("#pSearch"),sector=$("#pSector"),status=$("#pStatus"),year=$("#pYear"),sort=$("#pSort"),count=$("#pCount"),favOnly=$("#pFavOnly");
 [...new Set(PROJECTS.map(p=>p.sector))].forEach(s=>sector.insertAdjacentHTML("beforeend",`<option>${s}</option>`));
 [...new Set(PROJECTS.map(p=>p.status))].forEach(s=>status.insertAdjacentHTML("beforeend",`<option>${s}</option>`));
 [...new Set(PROJECTS.map(p=>p.year))].sort((a,b)=>b-a).forEach(y=>year.insertAdjacentHTML("beforeend",`<option>${y}</option>`));
 function render(){
  let list=PROJECTS.filter(p=>{
   const text=(p.title+" "+p.location+" "+p.sector+" "+p.scope).toLowerCase();
   return (!q.value||text.includes(q.value.toLowerCase()))
    &&(sector.value==="All"||p.sector===sector.value)
    &&(status.value==="All"||p.status===status.value)
    &&(year.value==="All"||String(p.year)===year.value)
    &&(!favOnly.checked||getFavs().includes(p.slug));
  });
  if(sort.value==="new")list.sort((a,b)=>b.year-a.year);
  if(sort.value==="old")list.sort((a,b)=>a.year-b.year);
  if(sort.value==="az")list.sort((a,b)=>a.title.localeCompare(b.title));
  count.textContent=`Showing ${list.length} of ${PROJECTS.length} projects`;
  pGrid.innerHTML=list.length?list.map(projectCard).join("")
   :`<div class="empty" style="grid-column:1/-1"><h3>No projects match</h3><p class="muted">Try clearing a filter — or save some favourites first with the ♡ button.</p></div>`;
 }
 [q,sector,status,year,sort,favOnly].forEach(el=>el.addEventListener("input",render));
 render();
}

/* project detail + lightbox */
let lbImages=[],lbIndex=0;
function openLightbox(images,i,caption){
 lbImages=images;lbIndex=i;
 let ov=$("#lightbox");
 if(!ov){
  ov=document.createElement("div");ov.id="lightbox";ov.className="overlay";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Image viewer");
  ov.innerHTML=`<div class="lightbox"><img alt=""></div>
   <button class="icon-btn lb-close" aria-label="Close viewer">✕</button>
   <button class="icon-btn lb-nav lb-prev" aria-label="Previous image">←</button>
   <button class="icon-btn lb-nav lb-next" aria-label="Next image">→</button>
   <div class="lb-cap"></div>`;
  document.body.appendChild(ov);
  $(".lb-close",ov).addEventListener("click",()=>ov.classList.remove("on"));
  $(".lb-prev",ov).addEventListener("click",()=>step(-1));
  $(".lb-next",ov).addEventListener("click",()=>step(1));
  ov.addEventListener("click",e=>{if(e.target===ov)ov.classList.remove("on")});
  document.addEventListener("keydown",e=>{if(!ov.classList.contains("on"))return;if(e.key==="Escape")ov.classList.remove("on");if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
 }
 function step(d){lbIndex=(lbIndex+d+lbImages.length)%lbImages.length;show()}
 function show(){$("img",ov).src=U(lbImages[lbIndex],1600);$("img",ov).alt=caption+" — image "+(lbIndex+1);$(".lb-cap",ov).textContent=caption+" · "+(lbIndex+1)+" / "+lbImages.length}
 show();ov.classList.add("on");
}
const detail=$("#projectDetail");
if(detail&&typeof PROJECTS!=="undefined"){
 const slug=new URLSearchParams(location.search).get("slug");
 const idx=Math.max(0,PROJECTS.findIndex(p=>p.slug===slug));
 const p=PROJECTS[idx],prev=PROJECTS[(idx-1+PROJECTS.length)%PROJECTS.length],next=PROJECTS[(idx+1)%PROJECTS.length];
 document.title=p.title+" — FORMA Architecture";
 detail.innerHTML=`
  <p class="breadcrumb"><a href="index.html">Home</a> / <a href="projects.html">Projects</a> / ${p.title}</p>
  <p class="kicker">${p.sector} · ${p.status}</p>
  <h1 class="h-big" style="margin:16px 0 10px">${p.title}</h1>
  <p class="lead">${p.desc}</p>
  <div class="spec-grid">
   <div class="spec"><span>Location</span><b>${p.location}</b></div>
   <div class="spec"><span>Year</span><b>${p.year}</b></div>
   <div class="spec"><span>Area</span><b>${p.area}</b></div>
   <div class="spec"><span>Scope</span><b style="font-size:19px">${p.scope}</b></div>
  </div>
  <div class="gallery">${p.gallery.map((g,i)=>`<button data-lb="${i}" aria-label="Enlarge image ${i+1} of ${p.title}"><img src="${U(g,1200)}" alt="${p.title} view ${i+1}" loading="lazy"></button>`).join("")}</div>
  <div class="prose" style="margin-top:48px"><h2>About the project</h2><p>${p.detail}</p>
  <p>Every FORMA project begins with the site — its light, ground, neighbours and history — before a single line is drawn. If you are planning something similar, a consultation is the best first step.</p>
  <p style="display:flex;gap:14px;flex-wrap:wrap;margin-top:28px"><a class="btn magnetic" href="consultation.html?type=${encodeURIComponent(p.sector)}"><span>Discuss a similar project</span><span class="arrow">→</span></a>
  <button class="btn ghost" data-fav="${p.slug}"><span>${getFavs().includes(p.slug)?"♥ Saved":"♡ Save project"}</span></button></p></div>
  <nav class="prevnext" aria-label="More projects">
   <a href="project.html?slug=${prev.slug}"><small>← Previous project</small><h3>${prev.title}</h3></a>
   <a href="project.html?slug=${next.slug}" style="text-align:right"><small>Next project →</small><h3>${next.title}</h3></a>
  </nav>`;
 $$("[data-lb]",detail).forEach(b=>b.addEventListener("click",()=>openLightbox(p.gallery,parseInt(b.dataset.lb),p.title)));
}

/* team */
const teamGrid=$("#teamGrid");
if(teamGrid&&typeof TEAM!=="undefined"){
 const chips=$$("[data-team-filter]");
 function render(f){
  const list=TEAM.filter(t=>f==="All"||t.group===f);
  teamGrid.innerHTML=list.map(t=>`<article class="tcard rv in"><div class="ph"><img src="${U(t.img,800)}" alt="Portrait of ${t.name}" loading="lazy"></div>
   <h3>${t.name}</h3><p class="meta" style="font-family:var(--mono);font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--accent)">${t.role}</p>
   <p class="muted" style="margin-top:10px">${t.bio}</p></article>`).join("");
 }
 chips.forEach(c=>c.addEventListener("click",()=>{chips.forEach(x=>{x.classList.toggle("on",x===c);x.setAttribute("aria-pressed",x===c)});render(c.dataset.teamFilter)}));
 render("All");
}

/* journal */
const jList=$("#journalList");
if(jList&&typeof ARTICLES!=="undefined"){
 const q=$("#jSearch"),cat=$("#jCat"),count=$("#jCount");
 [...new Set(ARTICLES.map(a=>a.cat))].forEach(c=>cat.insertAdjacentHTML("beforeend",`<option>${c}</option>`));
 function render(){
  const list=ARTICLES.filter(a=>(!q.value||(a.title+" "+a.excerpt).toLowerCase().includes(q.value.toLowerCase()))&&(cat.value==="All"||a.cat===cat.value));
  count.textContent=`Showing ${list.length} of ${ARTICLES.length} articles`;
  jList.innerHTML=list.length?list.map(a=>`<a class="jcard" href="article.html?slug=${a.slug}">
    <span class="date">${new Date(a.date+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}<br>${a.cat} · ${a.read}</span>
    <span><h3>${a.title}</h3><span class="muted">${a.excerpt}</span></span><span class="arrow" style="font-size:26px">→</span></a>`).join("")
   :`<div class="empty"><h3>No articles match</h3><p class="muted">Try a different search or category.</p></div>`;
 }
 [q,cat].forEach(el=>el.addEventListener("input",render));render();
}
const articleEl=$("#articleDetail");
if(articleEl&&typeof ARTICLES!=="undefined"){
 const slug=new URLSearchParams(location.search).get("slug");
 const a=ARTICLES.find(x=>x.slug===slug)||ARTICLES[0];
 const rel=ARTICLES.filter(x=>x.slug!==a.slug).slice(0,3);
 document.title=a.title+" — FORMA Journal";
 articleEl.innerHTML=`
  <p class="breadcrumb"><a href="index.html">Home</a> / <a href="journal.html">Journal</a> / ${a.cat}</p>
  <p class="kicker">${a.cat} · ${a.read} read</p>
  <h1 class="h-big" style="margin:16px 0 18px">${a.title}</h1>
  <p class="lead">${a.excerpt}</p>
  <div class="parallax-box clip in" style="margin:40px 0;height:min(60vh,560px)"><img data-parallax src="${U(a.img,1600)}" alt="Photograph illustrating ${a.title}"></div>
  <div class="prose">${a.body.map(p=>`<p>${p}</p>`).join("")}
  <p style="margin-top:34px"><button class="btn ghost" id="copyLink"><span>Copy article link</span></button></p></div>
  <h2 class="h-med" style="margin:64px 0 8px">Keep reading</h2>
  <div>${rel.map(r=>`<a class="jcard" href="article.html?slug=${r.slug}"><span class="date">${r.cat} · ${r.read}</span><span><h3>${r.title}</h3></span><span class="arrow" style="font-size:26px">→</span></a>`).join("")}</div>`;
 $("#copyLink").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href);toast("Link copied")}catch(e){toast("Copy this URL: "+location.href)}});
}

/* validation helper */
function validateField(input){
 const wrap=input.closest(".field");if(!wrap)return true;
 let ok=true;const v=input.value.trim();
 if(input.required&&!v)ok=false;
 if(ok&&input.type==="email"&&v)ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
 if(ok&&input.type==="tel"&&v)ok=v.replace(/\D/g,"").length>=7;
 wrap.classList.toggle("invalid",!ok);
 return ok;
}
$$("form[data-validate]").forEach(form=>{
 $$("input,select,textarea",form).forEach(i=>i.addEventListener("blur",()=>validateField(i)));
});

/* contact */
const contactForm=$("#contactForm");
if(contactForm){
 contactForm.addEventListener("submit",e=>{
  e.preventDefault();
  const inputs=$$("input,select,textarea",contactForm);
  if(!inputs.map(validateField).every(Boolean)){toast("Please fix the highlighted fields");return}
  const data=Object.fromEntries(new FormData(contactForm));
  const ref="FA-ENQ-"+Math.random().toString(36).slice(2,7).toUpperCase();
  const list=store.get("forma_enquiries",[]);list.push({...data,ref,at:new Date().toISOString()});store.set("forma_enquiries",list);
  contactForm.innerHTML=`<div class="success"><p class="kicker">Enquiry received</p><h2 class="h-med" style="margin-top:14px">Thank you, ${data.name.split(" ")[0]}.</h2>
   <p class="ref">${ref}</p><p class="muted">This is a portfolio concept demo, so your enquiry was saved in this browser only — see it any time on the <a href="dashboard.html" style="text-decoration:underline">dashboard</a>.</p></div>`;
  toast("Enquiry saved · "+ref);
 });
}

/* consultation multi-step */
const book=$("#consultForm");
if(book){
 const state={type:"",site:"",budget:"",date:"",time:"",name:"",email:"",phone:"",notes:""};
 const preset=new URLSearchParams(location.search).get("type");
 if(preset)state.type=preset;
 let step=0;const panels=$$(".step-panel",book),bars=$$(".progress i",book);
 const summary=$("#bookSummary");
 function fmtDate(d){return d?new Date(d+"T00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"—"}
 function drawSummary(){
  summary.innerHTML=[["Project type",state.type],["Site status",state.site],["Budget",state.budget],["Date",fmtDate(state.date)],["Time",state.time],["Name",state.name]]
   .map(([k,v])=>`<div class="row"><dt>${k}</dt><dd>${v||"—"}</dd></div>`).join("");
 }
 function show(n){
  step=n;panels.forEach((p,i)=>p.classList.toggle("on",i===n));
  bars.forEach((b,i)=>b.classList.toggle("done",i<=n));
  $("#stepLabel").textContent=`Step ${n+1} of ${panels.length}`;
  drawSummary();window.scrollTo({top:book.offsetTop-130,behavior:reduced?"auto":"smooth"});
 }
 function optGroup(id,key){
  $$(`#${id} .opt`).forEach(o=>{
   if(state[key]&&o.dataset.value===state[key])o.classList.add("on");
   o.addEventListener("click",()=>{$$(`#${id} .opt`).forEach(x=>x.classList.remove("on"));o.classList.add("on");state[key]=o.dataset.value;drawSummary()});
  });
 }
 optGroup("typeOpts","type");optGroup("siteOpts","site");optGroup("budgetOpts","budget");
 const dateInput=$("#bookDate"),slotsEl=$("#slots");
 const today=new Date();today.setDate(today.getDate()+2);
 dateInput.min=today.toISOString().slice(0,10);
 function drawSlots(){
  state.time="";slotsEl.innerHTML="";
  if(!dateInput.value){slotsEl.innerHTML=`<p class="muted" style="grid-column:1/-1">Choose a date to see available times.</p>`;return}
  const d=new Date(dateInput.value+"T00:00");
  if(d.getDay()===0){slotsEl.innerHTML=`<p class="muted" style="grid-column:1/-1">The studio is closed on Sundays — please pick another day.</p>`;return}
  const seed=[...dateInput.value].reduce((a,c)=>a+c.charCodeAt(0),0);
  ["09:00","10:30","12:00","13:30","15:00","16:30"].forEach((t,i)=>{
   const taken=(seed+i*3)%4===0;
   const b=document.createElement("button");b.type="button";b.className="slot";b.textContent=t;b.disabled=taken;
   if(taken)b.title="Already booked";
   b.addEventListener("click",()=>{$$(".slot",slotsEl).forEach(x=>x.classList.remove("on"));b.classList.add("on");state.time=t;drawSummary()});
   slotsEl.appendChild(b);
  });
 }
 dateInput.addEventListener("change",()=>{state.date=dateInput.value;drawSlots();drawSummary()});
 drawSlots();
 function validStep(){
  if(step===0&&!state.type){toast("Choose a project type");return false}
  if(step===1&&(!state.site||!state.budget)){toast("Tell us about the site and budget");return false}
  if(step===2&&(!state.date||!state.time)){toast("Pick a date and time");return false}
  if(step===3){
   state.name=$("#cName").value.trim();state.email=$("#cEmail").value.trim();state.phone=$("#cPhone").value.trim();state.notes=$("#cNotes").value.trim();
   const ok=[$("#cName"),$("#cEmail")].map(validateField).every(Boolean);
   if(!ok){toast("Please add your name and a valid email");return false}
   $("#reviewBox").innerHTML=[["Project",state.type],["Site",state.site],["Budget",state.budget],["When",fmtDate(state.date)+" at "+state.time],["Contact",state.name+" · "+state.email]]
    .map(([k,v])=>`<div class="row" style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--paper2)"><span class="muted">${k}</span><b>${v}</b></div>`).join("");
  }
  return true;
 }
 $$("[data-next]",book).forEach(b=>b.addEventListener("click",()=>{if(validStep())show(Math.min(step+1,panels.length-1))}));
 $$("[data-back]",book).forEach(b=>b.addEventListener("click",()=>show(Math.max(step-1,0))));
 $("#confirmBtn").addEventListener("click",()=>{
  const ref="FA-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const list=store.get("forma_consultations",[]);
  list.push({...state,ref,at:new Date().toISOString()});store.set("forma_consultations",list);
  book.innerHTML=`<div class="success"><p class="kicker">Consultation booked</p>
   <h2 class="h-med" style="margin-top:14px">See you on ${fmtDate(state.date)}, ${state.name.split(" ")[0]}.</h2>
   <p class="ref">${ref}</p>
   <p class="muted">Your ${state.type.toLowerCase()} consultation is set for ${state.time}. This concept demo saved the booking in your browser — manage it on the <a href="dashboard.html" style="text-decoration:underline">dashboard</a>.</p>
   <p style="margin-top:26px;display:flex;gap:14px;flex-wrap:wrap"><a class="btn" href="dashboard.html"><span>Open dashboard</span><span class="arrow">→</span></a><a class="btn ghost" href="projects.html"><span>Browse projects</span></a></p></div>`;
  drawSummary();toast("Consultation booked · "+ref);
 });
 show(0);
}

/* process sticky active step */
const steps=$$(".step");
if(steps.length){
 const sio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){steps.forEach(s=>s.classList.toggle("active",s===en.target))}}),{rootMargin:"-40% 0px -45% 0px"});
 steps.forEach(s=>sio.observe(s));
}

/* dashboard */
function renderDashboard(){
 const root=$("#dashboardRoot");if(!root)return;
 const consults=store.get("forma_consultations",[]),enqs=store.get("forma_enquiries",[]),favs=getFavs();
 const stage=store.get("forma_stage",1);
 const stages=["Discovery","Concept","Planning","Technical","On site","Handover"];
 $("#dashStats").innerHTML=`
  <div class="dash-card"><b>${consults.length}</b><span>Consultations booked</span></div>
  <div class="dash-card"><b>${favs.length}</b><span>Saved projects</span></div>
  <div class="dash-card"><b>${enqs.length}</b><span>Enquiries sent</span></div>`;
 $("#tracker").innerHTML=stages.map((s,i)=>`<div class="stage ${i<stage?"done":i===stage?"now":""}">${s}</div>`).join("");
 $("#consultList").innerHTML=consults.length?consults.map((c,i)=>`<div class="list-row">
   <div><b>${c.type}</b> · ${c.date} at ${c.time}<br><span class="muted">${c.ref} · ${c.site} · Budget ${c.budget}</span></div>
   <button class="small-btn danger" data-cancel="${i}">Cancel</button></div>`).join("")
  :`<div class="empty"><h3>No consultations yet</h3><p class="muted">Book a design consultation and it will appear here.</p><p style="margin-top:18px"><a class="btn" href="consultation.html"><span>Book consultation</span><span class="arrow">→</span></a></p></div>`;
 const favProjects=(typeof PROJECTS!=="undefined")?PROJECTS.filter(p=>favs.includes(p.slug)):[];
 $("#favList").innerHTML=favProjects.length?`<div class="grid3">${favProjects.map(projectCard).join("")}</div>`
  :`<div class="empty"><h3>No saved projects</h3><p class="muted">Tap ♡ on any project to build your shortlist.</p><p style="margin-top:18px"><a class="btn" href="projects.html"><span>Browse projects</span><span class="arrow">→</span></a></p></div>`;
 $("#enqList").innerHTML=enqs.length?enqs.map(e=>`<div class="list-row"><div><b>${e.subject||"General enquiry"}</b><br><span class="muted">${e.ref} · ${e.name} · ${e.email}</span></div></div>`).join("")
  :`<p class="muted">No enquiries yet. <a href="contact.html" style="text-decoration:underline">Contact the studio →</a></p>`;
 $$("[data-cancel]",root).forEach(b=>b.addEventListener("click",()=>{
  const list=store.get("forma_consultations",[]);list.splice(parseInt(b.dataset.cancel),1);store.set("forma_consultations",list);
  toast("Consultation cancelled");renderDashboard();
 }));
}
if($("#dashboardRoot")){
 renderDashboard();
 $("#advanceStage").addEventListener("click",()=>{let s=store.get("forma_stage",1);s=Math.min(5,s+1);store.set("forma_stage",s);renderDashboard();toast("Demo project stage updated")});
 $("#resetStage").addEventListener("click",()=>{store.set("forma_stage",1);renderDashboard()});
 $("#clearData").addEventListener("click",()=>{
  ["forma_consultations","forma_enquiries","forma_favs","forma_stage"].forEach(k=>localStorage.removeItem(k));
  renderDashboard();toast("Demo data cleared");
 });
}
/* footer year */
$$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
})();
