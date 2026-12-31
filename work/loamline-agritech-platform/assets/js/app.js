/* LOAMLINE concept app. All user data persists only in this browser (localStorage). */
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem("loamline_"+k))??d}catch(e){return d}},set(k,v){localStorage.setItem("loamline_"+k,JSON.stringify(v))}};
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const uid=p=>p+"-"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200)}
/* header + nav + reveal */
const hdr=$("header.site");addEventListener("scroll",()=>hdr&&hdr.classList.toggle("compact",scrollY>40),{passive:true});
const burger=$(".burger"),nav=$("nav.main");
if(burger&&nav)burger.addEventListener("click",()=>{const open=nav.classList.toggle("open");burger.setAttribute("aria-expanded",open)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));
/* counters */
$$("[data-count]").forEach(el=>{const end=+el.dataset.count;const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();let n=0;const step=Math.max(1,Math.round(end/40));const t=setInterval(()=>{n+=step;if(n>=end){n=end;clearInterval(t)}el.textContent=n},30)}});o.observe(el)});
/* chart helper (canvas, demo data) */
function lineChart(cv,series,labels){
 if(!cv)return;const dpr=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;
 const x=cv.getContext("2d");x.scale(dpr,dpr);const pad=34,max=Math.max(...series.flatMap(s=>s.data))*1.15;
 x.strokeStyle="rgba(27,36,23,.15)";x.fillStyle="#5d6656";x.font="11px IBM Plex Mono";
 for(let i=0;i<=4;i++){const y=pad+(H-pad*1.6)*i/4;x.beginPath();x.moveTo(pad,y);x.lineTo(W-10,y);x.stroke();x.fillText(Math.round(max*(1-i/4)),4,y+4)}
 labels.forEach((l,i)=>x.fillText(l,pad+(W-pad-16)*i/(labels.length-1)-8,H-8));
 series.forEach(s=>{x.strokeStyle=s.color;x.lineWidth=3;x.lineJoin="round";x.beginPath();
  s.data.forEach((v,i)=>{const px=pad+(W-pad-16)*i/(labels.length-1),py=pad+(H-pad*1.6)*(1-v/max);i?x.lineTo(px,py):x.moveTo(px,py)});
  x.stroke();s.data.forEach((v,i)=>{const px=pad+(W-pad-16)*i/(labels.length-1),py=pad+(H-pad*1.6)*(1-v/max);x.fillStyle=s.color;x.beginPath();x.arc(px,py,4,0,7);x.fill()})});
}
/* home mini chart + crop teaser + journal teaser */
lineChart($("#homeChart"),[{data:DEMO_SERIES.moisture,color:"#5c7345"},{data:DEMO_SERIES.rain.map(v=>v*3),color:"#d96c33"}],DEMO_SERIES.labels);
const teaser=$("#cropTeaser");if(teaser)teaser.innerHTML=CROPS.slice(0,4).map(cropCard).join("");
const jt=$("#journalTeaser");if(jt)jt.innerHTML=ARTICLES.slice(0,3).map(articleCard).join("");
function cropCard(c){return `<article class="card crop-card reveal in"><img src="${c.img}" alt="${esc(c.name)} crop" loading="lazy"><div class="body"><span class="tag">${c.season}</span> <span class="tag demo">Demo data</span><h3>${c.name}</h3><p class="mono" style="color:var(--muted);font-size:.8rem">${c.latin}</p><div class="meta"><span>Water · ${c.water}</span><span>${c.days} days</span><span>${c.sun}</span></div><a class="more" href="crop.html?id=${c.id}">View crop →</a></div></article>`}
function articleCard(a){return `<article class="card crop-card reveal in"><img src="${a.img}" alt="" loading="lazy"><div class="body"><span class="tag">${a.cat}</span><h3>${a.title}</h3><p>${a.excerpt}</p><p class="mono" style="font-size:.78rem;color:var(--muted)">${a.mins} min read · concept journal</p><a class="more" href="article.html?id=${a.id}">Read article →</a></div></article>`}
/* newsletter */
const nl=$("#newsletterForm");if(nl)nl.addEventListener("submit",e=>{e.preventDefault();const em=$("#nlEmail").value;const err=$("#nlErr");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent="Enter a valid email address.";$("#nlEmail").setAttribute("aria-invalid","true");return}
 err.textContent="";store.set("newsletter",{email:em,at:new Date().toISOString()});nl.innerHTML=`<p class="ok" role="status">Saved in this browser only — this concept sends no email. Reference <b class="mono">${Logic.makeRef("NL",em)}</b></p>`;toast("Newsletter preference saved locally")});
/* dashboard */
if($("#dashChart")){
 lineChart($("#dashChart"),[{data:DEMO_SERIES.moisture,color:"#5c7345"},{data:DEMO_SERIES.temp.map(v=>v*2),color:"#d96c33"}],DEMO_SERIES.labels);
 const fb=$("#fieldTable");fb.innerHTML=DEMO_FIELDS.map(f=>`<tr><td><a href="field.html?id=${f.id}"><strong>${f.name}</strong></a></td><td>${f.crop}</td><td class="mono">${f.area} ha</td><td class="mono">${f.moisture}%</td><td class="mono">${f.temp}°C</td><td><span class="tag">${f.status}</span></td></tr>`).join("");
 renderSaved();
 $("#clearAll").addEventListener("click",()=>{["schedules","tasks","fields"].forEach(k=>localStorage.removeItem("loamline_"+k));renderSaved();toast("Your saved demo records were cleared")});
}
function renderSaved(){
 const box=$("#savedBox");if(!box)return;
 const sch=store.get("schedules",[]),tsk=store.get("tasks",[]),fld=store.get("fields",[]);
 if(!sch.length&&!tsk.length&&!fld.length){box.innerHTML=`<div class="empty"><h3>Nothing saved yet</h3><p>Schedules, harvest tasks and fields you create are stored only in this browser and will read back here.</p><p><a class="btn small" href="irrigation.html">Create a schedule</a> <a class="btn small ghost" href="manager.html">Add a field</a></p></div>`;return}
 box.innerHTML=`<div class="grid g3">
  <div class="card"><span class="num">IRRIGATION</span><h3>${sch.length} schedule${sch.length===1?"":"s"}</h3>${sch.map(s=>`<p class="mono" style="font-size:.85rem">${esc(s.field)} · ${s.start} · ${s.ref} <button class="btn small danger" data-cancel="${s.id}">Cancel</button></p>`).join("")||"<p>None yet.</p>"}</div>
  <div class="card"><span class="num">HARVEST TASKS</span><h3>${tsk.filter(t=>t.done).length}/${tsk.length} done</h3><div class="progress"><i style="width:${Logic.progress(tsk)}%"></i></div><p><a class="more" href="harvest.html">Open planner →</a></p></div>
  <div class="card"><span class="num">YOUR FIELDS</span><h3>${fld.length} field${fld.length===1?"":"s"}</h3>${fld.map(f=>`<p>${esc(f.name)} — ${esc(f.crop)} (${f.area} ha)</p>`).join("")||"<p>None yet.</p>"}<p><a class="more" href="manager.html">Manage →</a></p></div></div>`;
 $$("[data-cancel]",box).forEach(b=>b.addEventListener("click",()=>{store.set("schedules",Logic.removeItem(store.get("schedules",[]),b.dataset.cancel));renderSaved();toast("Schedule cancelled")}));
}
/* crops catalogue */
if($("#cropGrid")){
 const render=()=>{const list=Logic.sortCrops(Logic.filterCrops(CROPS,{q:$("#q").value,season:$("#season").value,water:$("#water").value}),$("#sort").value);
  $("#cropCount").textContent=list.length+" of "+CROPS.length+" crops (demo catalogue)";
  $("#cropGrid").innerHTML=list.length?list.map(cropCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No crops match</h3><p>Try clearing the search or choosing another season.</p><button class="btn small" onclick="document.querySelector('#q').value='';document.querySelector('#season').value='All';document.querySelector('#water').value='All';document.querySelector('#q').dispatchEvent(new Event('input'))">Clear filters</button></div>`};
 ["q","season","water","sort"].forEach(id=>$("#"+id).addEventListener("input",render));render();
}
/* crop detail */
if($("#cropDetail")){
 const c=CROPS.find(x=>x.id===new URLSearchParams(location.search).get("id"))||CROPS[0];
 document.title=c.name+" — LOAMLINE concept";
 $("#cropDetail").innerHTML=`<div class="split"><img class="round" src="${c.img}" alt="${esc(c.name)}"><div><span class="tag">${c.season} sowing</span> <span class="tag demo">Demo data</span><h1 style="font-size:clamp(2.4rem,5vw,4rem)">${c.name}</h1><p class="mono" style="color:var(--muted)">${c.latin}</p><p class="lede">${c.blurb}</p>
 <table><tr><th>Water need</th><td>${c.water}</td></tr><tr><th>Days to harvest (guide)</th><td class="mono">≈ ${c.days}</td></tr><tr><th>Light</th><td>${c.sun}</td></tr><tr><th>Soil</th><td>${c.soil}</td></tr><tr><th>Spacing</th><td>${c.spacing}</td></tr></table>
 <p style="margin-top:1.4rem"><a class="btn" href="irrigation.html?crop=${encodeURIComponent(c.name)}">Plan irrigation</a> <a class="btn ghost" href="crops.html">Back to catalogue</a></p>
 <p class="mono" style="font-size:.75rem;color:var(--muted)">Guide values for this portfolio concept — always follow local agronomy advice.</p></div></div>`;
 const rel=CROPS.filter(x=>x.season===c.season&&x.id!==c.id).slice(0,3);
 $("#relatedCrops").innerHTML=(rel.length?rel:CROPS.slice(1,4)).map(cropCard).join("");
}
/* irrigation scheduler */
if($("#schedForm")){
 const cropSel=$("#sCrop");cropSel.innerHTML=CROPS.map(c=>`<option>${c.name}</option>`).join("");
 const pre=new URLSearchParams(location.search).get("crop");if(pre&&CROPS.some(c=>c.name===pre))cropSel.value=pre;
 let editing=null;
 const read=()=>({field:$("#sField").value.trim(),crop:cropSel.value,start:$("#sStart").value,durationMin:+$("#sDur").value,flowLpm:+$("#sFlow").value,daysPerWeek:+$("#sDays").value,method:$("#sMethod").value});
 const summary=()=>{const s=read(),sum=Logic.scheduleSummary(s);
  $("#schedSummary").innerHTML=`<span class="num">LIVE SUMMARY</span><h3>${esc(s.field||"Your field")} · ${esc(s.crop)}</h3>
  <p class="mono">${s.method} · starts ${s.start||"—"} · ${s.durationMin||0} min × ${s.daysPerWeek||0} days/week</p>
  <div class="readout" style="max-width:none"><div><b>${sum.perRun.toLocaleString()} L</b><span>Per run (est.)</span></div><div><b>${sum.weekly.toLocaleString()} L</b><span>Per week (est.)</span></div><div><b>${sum.monthly.toLocaleString()} L</b><span>Per 4 weeks (est.)</span></div></div>
  <p style="font-size:.85rem;color:var(--muted)">Estimate from your inputs only — no real irrigation is controlled by this concept.</p>`};
 ["sField","sCrop","sStart","sDur","sFlow","sDays","sMethod"].forEach(id=>$("#"+id).addEventListener("input",summary));summary();
 const renderList=()=>{const list=store.get("schedules",[]);
  $("#schedList").innerHTML=list.length?list.map(s=>{const sum=Logic.scheduleSummary(s);return `<div class="list-item"><div><strong>${esc(s.field)}</strong> — ${esc(s.crop)}<br><span class="mono" style="font-size:.82rem">${s.start} · ${s.durationMin} min · ${s.daysPerWeek}×/week · ≈${sum.weekly.toLocaleString()} L/week · ref ${s.ref}</span></div><div style="display:flex;gap:.5rem"><button class="btn small ghost" data-edit="${s.id}">Edit</button><button class="btn small danger" data-del="${s.id}">Cancel</button></div></div>`}).join("")
  :`<div class="empty"><h3>No schedules yet</h3><p>Create your first schedule above. It saves only in this browser.</p></div>`;
  $$("[data-del]").forEach(b=>b.onclick=()=>{store.set("schedules",Logic.removeItem(store.get("schedules",[]),b.dataset.del));renderList();toast("Schedule cancelled")});
  $$("[data-edit]").forEach(b=>b.onclick=()=>{const s=store.get("schedules",[]).find(x=>x.id===b.dataset.edit);if(!s)return;editing=s.id;
   $("#sField").value=s.field;cropSel.value=s.crop;$("#sStart").value=s.start;$("#sDur").value=s.durationMin;$("#sFlow").value=s.flowLpm;$("#sDays").value=s.daysPerWeek;$("#sMethod").value=s.method;
   $("#schedSubmit").textContent="Save changes";summary();scrollTo({top:0,behavior:"smooth"})})};
 renderList();
 $("#schedForm").addEventListener("submit",e=>{e.preventDefault();const s=read(),errs=Logic.validateSchedule(s);
  [["field","sField"],["crop","sCrop"],["start","sStart"],["durationMin","sDur"],["flowLpm","sFlow"],["daysPerWeek","sDays"]].forEach(([k,id])=>{const el=$("#"+id);el.setAttribute("aria-invalid",!!errs[k]);$("#err-"+id).textContent=errs[k]||""});
  if(Object.keys(errs).length)return;
  let list=store.get("schedules",[]);
  if(editing){list=Logic.updateItem(list,editing,s);toast("Schedule updated")}
  else{const ref=Logic.makeRef("IRR",s.field+s.crop+s.start+Date.now());list=Logic.addItem(list,{...s,id:uid("sch"),ref});toast("Schedule saved · "+ref)}
  store.set("schedules",list);editing=null;$("#schedSubmit").textContent="Save schedule";renderList();
  $("#schedDone").innerHTML=`<p class="ok" role="status">Saved in this browser (localStorage). ${editing?"":""}See it read back on the <a href="dashboard.html">dashboard</a>.</p>`});
}
/* harvest planner */
if($("#taskForm")){
 const render=()=>{const list=store.get("tasks",[]).slice().sort((a,b)=>a.due.localeCompare(b.due));
  $("#taskProgress").innerHTML=`<p class="mono">${list.filter(t=>t.done).length}/${list.length} complete · ${Logic.progress(list)}%</p><div class="progress"><i style="width:${Logic.progress(list)}%"></i></div>`;
  $("#taskList").innerHTML=list.length?`<div class="timeline">${list.map(t=>`<div class="tl-item"><div class="list-item ${t.done?"done":""}"><div><strong>${esc(t.title)}</strong><br><span class="mono" style="font-size:.82rem">Due ${t.due} · ${esc(t.stage)}${t.field?" · "+esc(t.field):""}</span></div><div style="display:flex;gap:.5rem"><button class="btn small ${t.done?"ghost":"signal"}" data-toggle="${t.id}">${t.done?"Reopen":"Complete"}</button><button class="btn small danger" data-del="${t.id}">Delete</button></div></div></div>`).join("")}</div>`
  :`<div class="empty"><h3>No harvest tasks yet</h3><p>Add your first task — for example “Check grain moisture” with a due date.</p></div>`;
  $$("[data-toggle]").forEach(b=>b.onclick=()=>{store.set("tasks",Logic.toggleItem(store.get("tasks",[]),b.dataset.toggle));render()});
  $$("[data-del]").forEach(b=>b.onclick=()=>{store.set("tasks",Logic.removeItem(store.get("tasks",[]),b.dataset.del));render();toast("Task deleted")})};
 render();
 $("#taskForm").addEventListener("submit",e=>{e.preventDefault();const t={title:$("#tTitle").value.trim(),due:$("#tDue").value,stage:$("#tStage").value,field:$("#tField").value.trim()};
  const errs=Logic.validateTask(t);$("#err-tTitle").textContent=errs.title||"";$("#err-tDue").textContent=errs.due||"";
  $("#tTitle").setAttribute("aria-invalid",!!errs.title);$("#tDue").setAttribute("aria-invalid",!!errs.due);
  if(Object.keys(errs).length)return;
  store.set("tasks",Logic.addItem(store.get("tasks",[]),{...t,id:uid("tsk"),done:false}));e.target.reset();render();toast("Harvest task added")});
}
/* weather */
if($("#forecast")){
 let unit=store.get("unit","C");
 const render=()=>{$("#forecast").innerHTML=DEMO_FORECAST.map(d=>`<article class="card" style="text-align:center"><p class="mono" style="letter-spacing:.15em">${d.day.toUpperCase()}</p><p style="font-size:2.2rem;margin:.2rem 0" aria-hidden="true">${d.icon}</p>
  <p class="mono"><b>${unit==="C"?d.hi+"°C":Logic.cToF(d.hi)+"°F"}</b> / ${unit==="C"?d.lo+"°C":Logic.cToF(d.lo)+"°F"}</p>
  <p class="mono" style="font-size:.8rem">Rain chance ${d.rain}%<br>Wind ${d.wind} km/h</p><p style="font-size:.9rem">${d.note}</p></article>`).join("");
  $("#unitBtn").textContent="Show °"+(unit==="C"?"F":"C");$("#unitBtn").setAttribute("aria-pressed",unit==="F")};
 render();$("#unitBtn").addEventListener("click",()=>{unit=unit==="C"?"F":"C";store.set("unit",unit);render()});
}
/* field detail */
if($("#fieldDetail")){
 const f=DEMO_FIELDS.find(x=>x.id===new URLSearchParams(location.search).get("id"))||DEMO_FIELDS[0];
 document.title=f.name+" — LOAMLINE concept";
 $("#fieldDetail").innerHTML=`<div class="split"><img class="round" src="${f.img}" alt="${esc(f.name)} demo field"><div><span class="tag demo">Demo field · sample data</span><h1 style="font-size:clamp(2.4rem,5vw,4rem)">${f.name}</h1><p class="lede">${f.note}</p>
 <div class="kpis" style="grid-template-columns:repeat(2,1fr)"><div class="kpi"><b>${f.area} ha</b><span>Area (demo)</span></div><div class="kpi"><b>${f.moisture}%</b><span>Soil moisture (demo)</span></div><div class="kpi"><b>${f.temp}°C</b><span>Soil temp (demo)</span></div><div class="kpi"><b>pH ${f.ph}</b><span>Soil pH (demo)</span></div></div>
 <p style="margin-top:1.2rem">Current crop (demo): <strong>${f.crop}</strong> · Status: <span class="tag">${f.status}</span></p>
 <p><a class="btn" href="irrigation.html">Plan irrigation</a> <a class="btn ghost" href="dashboard.html">Back to dashboard</a></p></div></div>`;
 lineChart($("#fieldChart"),[{data:DEMO_SERIES.moisture.map(v=>Math.max(5,v+(f.moisture-30))),color:"#5c7345"}],DEMO_SERIES.labels);
}
/* manager CRUD */
if($("#fieldForm")){
 let editing=null;
 const render=()=>{const fields=store.get("fields",[]),tasks=store.get("tasks",[]);
  $("#myFields").innerHTML=fields.length?fields.map(f=>`<div class="list-item"><div><strong>${esc(f.name)}</strong> — ${esc(f.crop)}<br><span class="mono" style="font-size:.82rem">${f.area} ha · ${esc(f.soil||"Soil not set")}</span></div><div style="display:flex;gap:.5rem"><button class="btn small ghost" data-fedit="${f.id}">Edit</button><button class="btn small danger" data-fdel="${f.id}">Delete</button></div></div>`).join("")
  :`<div class="empty"><h3>No fields of your own yet</h3><p>The demo fields live on the dashboard. Add yours here — saved only in this browser.</p></div>`;
  $("#myTasks").innerHTML=tasks.length?tasks.map(t=>`<div class="list-item ${t.done?"done":""}"><div><strong>${esc(t.title)}</strong><br><span class="mono" style="font-size:.82rem">Due ${t.due}</span></div><div style="display:flex;gap:.5rem"><button class="btn small signal" data-ttoggle="${t.id}">${t.done?"Reopen":"Complete"}</button><button class="btn small danger" data-tdel="${t.id}">Delete</button></div></div>`).join("")
  :`<div class="empty"><h3>No tasks yet</h3><p>Add tasks in the <a href="harvest.html">harvest planner</a> and manage them here too.</p></div>`;
  $$("[data-fdel]").forEach(b=>b.onclick=()=>{store.set("fields",Logic.removeItem(store.get("fields",[]),b.dataset.fdel));render();toast("Field deleted")});
  $$("[data-fedit]").forEach(b=>b.onclick=()=>{const f=store.get("fields",[]).find(x=>x.id===b.dataset.fedit);editing=f.id;$("#fName").value=f.name;$("#fCrop").value=f.crop;$("#fArea").value=f.area;$("#fSoil").value=f.soil||"";$("#fieldSubmit").textContent="Save changes";scrollTo({top:0,behavior:"smooth"})});
  $$("[data-ttoggle]").forEach(b=>b.onclick=()=>{store.set("tasks",Logic.toggleItem(store.get("tasks",[]),b.dataset.ttoggle));render()});
  $$("[data-tdel]").forEach(b=>b.onclick=()=>{store.set("tasks",Logic.removeItem(store.get("tasks",[]),b.dataset.tdel));render()})};
 render();
 $("#fieldForm").addEventListener("submit",e=>{e.preventDefault();const f={name:$("#fName").value.trim(),crop:$("#fCrop").value.trim(),area:+$("#fArea").value,soil:$("#fSoil").value};
  const errs=Logic.validateField(f);$("#err-fName").textContent=errs.name||"";$("#err-fCrop").textContent=errs.crop||"";$("#err-fArea").textContent=errs.area||"";
  if(Object.keys(errs).length)return;
  let list=store.get("fields",[]);
  list=editing?Logic.updateItem(list,editing,f):Logic.addItem(list,{...f,id:uid("fld")});
  store.set("fields",list);editing=null;$("#fieldSubmit").textContent="Add field";e.target.reset();render();toast("Field saved in this browser")});
 $("#clearMine").addEventListener("click",()=>{["fields","tasks","schedules"].forEach(k=>localStorage.removeItem("loamline_"+k));render();toast("All your saved records cleared")});
}
/* insights */
if($("#articleGrid")){
 const cats=["All",...new Set(ARTICLES.map(a=>a.cat))];
 $("#catBar").innerHTML=cats.map((c,i)=>`<button class="btn small ${i?"ghost":"signal"}" data-cat="${c}" aria-pressed="${i===0}">${c}</button>`).join(" ");
 const render=cat=>{$("#articleGrid").innerHTML=ARTICLES.filter(a=>cat==="All"||a.cat===cat).map(articleCard).join("")};
 $$("[data-cat]").forEach(b=>b.onclick=()=>{$$("[data-cat]").forEach(x=>{x.classList.add("ghost");x.classList.remove("signal");x.setAttribute("aria-pressed","false")});b.classList.remove("ghost");b.classList.add("signal");b.setAttribute("aria-pressed","true");render(b.dataset.cat)});
 render("All");
}
/* article */
if($("#articleBody")){
 const a=ARTICLES.find(x=>x.id===new URLSearchParams(location.search).get("id"))||ARTICLES[0];
 document.title=a.title+" — LOAMLINE concept";
 $("#articleHead").innerHTML=`<span class="tag">${a.cat}</span> <span class="tag demo">Concept journal</span><h1 style="font-size:clamp(2.2rem,5vw,3.8rem)">${a.title}</h1><p class="mono" style="color:var(--muted)">${a.mins} min read · written for this portfolio concept</p><img class="round" style="border-radius:18px;aspect-ratio:16/8;object-fit:cover;width:100%" src="${a.img}" alt="">`;
 const saved=store.get("bookmarks",[]).includes(a.id);
 const btn=$("#bookmarkBtn");btn.textContent=saved?"Saved ✓ (this browser)":"Save article";btn.setAttribute("aria-pressed",saved);
 btn.onclick=()=>{let bm=store.get("bookmarks",[]);bm=bm.includes(a.id)?bm.filter(x=>x!==a.id):[...bm,a.id];store.set("bookmarks",bm);
  btn.textContent=bm.includes(a.id)?"Saved ✓ (this browser)":"Save article";btn.setAttribute("aria-pressed",bm.includes(a.id));toast("Bookmark updated")};
 addEventListener("scroll",()=>{const h=document.documentElement;$("#progressBar").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true});
}
/* contact + settings */
if($("#contactForm")){
 $("#contactForm").addEventListener("submit",e=>{e.preventDefault();
  const c={name:$("#cName").value,email:$("#cEmail").value,message:$("#cMsg").value,topic:$("#cTopic").value};
  const errs=Logic.validateContact(c);
  [["name","cName"],["email","cEmail"],["message","cMsg"]].forEach(([k,id])=>{$("#"+id).setAttribute("aria-invalid",!!errs[k]);$("#err-"+id).textContent=errs[k]||""});
  if(Object.keys(errs).length)return;
  const ref=Logic.makeRef("MSG",c.email+Date.now());
  const msgs=store.get("messages",[]);msgs.push({...c,ref,at:new Date().toISOString()});store.set("messages",msgs);
  $("#contactDone").innerHTML=`<p class="ok" role="status">Message saved in this browser only — this concept has no inbox. Your reference: <b class="mono">${ref}</b></p>`;e.target.reset();toast("Message saved locally · "+ref)});
 const s=store.get("settings",{unit:"C",alerts:"weekly",name:""});
 $("#setName").value=s.name||"";$("#setUnit").value=s.unit;$("#setAlerts").value=s.alerts;
 $("#settingsForm").addEventListener("submit",e=>{e.preventDefault();
  store.set("settings",{name:$("#setName").value.trim(),unit:$("#setUnit").value,alerts:$("#setAlerts").value});
  store.set("unit",$("#setUnit").value);
  $("#settingsDone").innerHTML=`<p class="ok" role="status">Settings saved in this browser (localStorage) and applied to the weather page unit.</p>`;toast("Settings saved")});
}
