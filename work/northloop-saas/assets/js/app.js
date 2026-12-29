/* Northloop concept site — app logic (portfolio demonstration, demo data in localStorage) */
(function(){
"use strict";
const $=(s,c)=> (c||document).querySelector(s);
const $$=(s,c)=> Array.from((c||document).querySelectorAll(s));
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const money=n=>"$"+Number(n).toLocaleString("en-US",{maximumFractionDigits:0});
const store={
  get(k,f){try{const v=localStorage.getItem("nl_"+k);return v?JSON.parse(v):f;}catch(e){return f;}},
  set(k,v){try{localStorage.setItem("nl_"+k,JSON.stringify(v));}catch(e){}},
  del(k){try{localStorage.removeItem("nl_"+k);}catch(e){}}
};
let toastTimer;
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t);}
  t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),3200);}
function openModal(html){let b=$(".modal-back");if(!b){b=document.createElement("div");b.className="modal-back";b.innerHTML='<div class="modal" role="dialog" aria-modal="true"><button class="icon-btn close" aria-label="Close">✕</button><div class="modal-body"></div></div>';document.body.appendChild(b);
    b.addEventListener("click",e=>{if(e.target===b||e.target.closest(".close"))b.classList.remove("open");});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")b.classList.remove("open");});}
  $(".modal-body",b).innerHTML=html;b.classList.add("open");const c=$(".close",b);if(c)c.focus();}
function initials(name){return name.split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();}

/* ---------- chrome ---------- */
function initChrome(){
  const burger=$(".burger"),drawer=$(".drawer");
  if(burger&&drawer){burger.addEventListener("click",()=>{const open=drawer.classList.toggle("open");burger.setAttribute("aria-expanded",open);});}
  const page=document.body.dataset.page;
  $$(".nav nav a, .drawer a").forEach(a=>{if(a.dataset.nav===page)a.setAttribute("aria-current","page");});
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.12});
    $$(".reveal").forEach(el=>io.observe(el));
  }else{$$(".reveal").forEach(el=>el.classList.add("in"));}
}

/* ---------- charts (inline SVG) ---------- */
function lineChart(el,labels,series){
  if(!el)return;
  const W=640,H=240,P=36,max=Math.max.apply(null,series.flatMap(s=>s.data))*1.15||1;
  const x=i=>P+i*(W-2*P)/Math.max(1,labels.length-1), y=v=>H-P-(v/max)*(H-2*P);
  let svg='<svg viewBox="0 0 '+W+" "+H+'" width="100%" role="img" aria-label="Line chart">';
  for(let g=0;g<=3;g++){const gy=P+g*(H-2*P)/3;svg+='<line x1="'+P+'" x2="'+(W-P)+'" y1="'+gy+'" y2="'+gy+'" stroke="#e5e7f2"/>';
    svg+='<text x="4" y="'+(gy+4)+'" font-size="11" fill="#5b6079">'+Math.round(max-(max*g/3))+"</text>";}
  series.forEach(s=>{
    const pts=s.data.map((v,i)=>x(i)+","+y(v)).join(" ");
    svg+='<polyline points="'+pts+'" fill="none" stroke="'+s.color+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
    s.data.forEach((v,i)=>{svg+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="4" fill="#fff" stroke="'+s.color+'" stroke-width="2.5"><title>'+esc(labels[i])+": "+v+"</title></circle>";});
  });
  labels.forEach((l,i)=>{svg+='<text x="'+x(i)+'" y="'+(H-10)+'" font-size="11" fill="#5b6079" text-anchor="middle">'+esc(l)+"</text>";});
  el.innerHTML=svg+"</svg>";
}
function barChart(el,labels,data,color){
  if(!el)return;
  const W=640,H=220,P=36,max=Math.max.apply(null,data)*1.15||1,bw=(W-2*P)/data.length;
  let svg='<svg viewBox="0 0 '+W+" "+H+'" width="100%" role="img" aria-label="Bar chart">';
  data.forEach((v,i)=>{const h=(v/max)*(H-2*P);
    svg+='<rect x="'+(P+i*bw+bw*.18)+'" y="'+(H-P-h)+'" width="'+(bw*.64)+'" height="'+h+'" rx="6" fill="'+color+'"><title>'+esc(labels[i])+": "+v+"</title></rect>";
    svg+='<text x="'+(P+i*bw+bw/2)+'" y="'+(H-10)+'" font-size="11" fill="#5b6079" text-anchor="middle">'+esc(labels[i])+"</text>";});
  el.innerHTML=svg+"</svg>";
}

/* ---------- home ---------- */
function initHome(){
  const d=NL.chartData["30d"];
  lineChart($("#heroChart"),d.labels,[{data:d.revenue,color:"#6d4aff"},{data:d.tasks,color:"#19c2d8"}]);
  renderPlans($("#homePlans"),"monthly",true);
}

/* ---------- plans / pricing ---------- */
function planPrice(plan,billing){return billing==="annual"?Math.round(NL.annualPerSeat(plan)/12):plan.monthly;}
function renderPlans(container,billing,compact){
  if(!container)return;
  container.innerHTML=NL.plans.map(p=>
    '<article class="plan'+(p.featured?" featured":"")+'">'+
    (p.featured?'<span class="tag">Most popular</span>':"")+
    "<h3>"+esc(p.name)+"</h3><p style='color:var(--muted)'>"+esc(p.blurb)+"</p>"+
    '<div class="price">'+money(planPrice(p,billing))+'<span style="font-size:1rem;color:var(--muted);font-weight:600"> / seat / mo</span></div>'+
    '<p style="color:var(--muted);font-size:.92rem">'+(billing==="annual"?"Billed annually ("+money(NL.annualPerSeat(p))+" per seat / year)":"Billed monthly")+"</p>"+
    "<ul>"+p.features.slice(0,compact?4:6).map(f=>"<li>"+esc(f)+"</li>").join("")+"</ul>"+
    '<a class="btn'+(p.featured?"":" ghost")+'" href="signup.html?plan='+p.id+"&billing="+billing+'">Start free trial</a></article>'
  ).join("");
}
function initPricing(){
  let billing="monthly";
  const seats=$("#seats"),seatsOut=$("#seatsOut"),calcPlan=$("#calcPlan"),calcOut=$("#calcOut"),calcNote=$("#calcNote");
  function calc(){
    const plan=NL.plans.find(p=>p.id===calcPlan.value)||NL.plans[1];
    const n=Number(seats.value);
    seatsOut.textContent=n+(n===1?" seat":" seats");
    const perSeat=billing==="annual"?NL.annualPerSeat(plan):plan.monthly*12;
    calcOut.textContent=money(perSeat*n);
    calcNote.textContent="per year · "+plan.name+" plan · "+(billing==="annual"?"annual billing (two months free)":"monthly billing")+" · "+money(planPrice(plan,billing))+" per seat / month";
    const link=$("#calcCta");if(link)link.href="signup.html?plan="+plan.id+"&billing="+billing+"&seats="+n;
  }
  $$(".toggle button").forEach(b=>b.addEventListener("click",()=>{
    billing=b.dataset.billing;
    $$(".toggle button").forEach(x=>x.setAttribute("aria-pressed",x===b));
    renderPlans($("#plans"),billing,false);calc();
  }));
  if(seats){seats.addEventListener("input",calc);calcPlan.addEventListener("change",calc);}
  renderPlans($("#plans"),billing,false);calc();
}

/* ---------- features ---------- */
function initFeatures(){
  const grid=$("#featureGrid"),search=$("#featureSearch"),count=$("#featureCount");
  let cat="All";
  function render(){
    const q=(search.value||"").toLowerCase();
    const list=NL.features.filter(f=>(cat==="All"||f.cat===cat)&&(f.name+" "+f.desc).toLowerCase().includes(q));
    count.textContent="Showing "+list.length+" of "+NL.features.length+" features";
    grid.innerHTML=list.length?list.map(f=>
      '<article class="card reveal in"><div class="icon" aria-hidden="true">'+f.icon+'</div><span class="tag">'+esc(f.cat)+"</span>"+
      "<h3 style='margin-top:12px'>"+esc(f.name)+"</h3><p>"+esc(f.desc)+"</p>"+
      '<button class="btn ghost small" style="margin-top:16px" data-feature="'+f.id+'">View details</button></article>'
    ).join(""):'<div class="empty" style="grid-column:1/-1">No features match that search. Try a different term or category.</div>';
    $$("[data-feature]",grid).forEach(b=>b.addEventListener("click",()=>{
      const f=NL.features.find(x=>x.id===b.dataset.feature);
      openModal('<div class="icon">'+f.icon+'</div><span class="tag">'+esc(f.cat)+"</span><h3 style='font-size:1.5rem;margin:12px 0 8px'>"+esc(f.name)+"</h3><p style='color:var(--muted)'>"+esc(f.detail)+'</p><p style="margin-top:20px"><a class="btn" href="signup.html">Try it in a demo workspace</a></p>');
    }));
  }
  $$("#featureChips .chip").forEach(c=>c.addEventListener("click",()=>{cat=c.dataset.cat;
    $$("#featureChips .chip").forEach(x=>x.setAttribute("aria-pressed",x===c));render();}));
  search.addEventListener("input",render);render();
}

/* ---------- product tour ---------- */
function initProduct(){
  const tabs=$$(".tab"),panels=$$(".tab-panel");
  tabs.forEach(t=>t.addEventListener("click",()=>{
    tabs.forEach(x=>x.setAttribute("aria-selected",x===t));
    panels.forEach(p=>p.classList.toggle("on",p.id==="panel-"+t.dataset.tab));
  }));
  const d=NL.chartData["7d"];
  lineChart($("#tourChart"),d.labels,[{data:d.revenue,color:"#6d4aff"}]);
  barChart($("#tourBars"),["Design","Eng","Marketing","Support","Ops"],[72,88,54,63,79],"#2f7bff");
  const slider=$("#autoSlider"),out=$("#autoOut");
  if(slider){const upd=()=>{const n=Number(slider.value);out.textContent="A team of "+n+" could reclaim roughly "+Math.round(n*1.8)+" hours a week from manual handovers and reminders (illustrative estimate).";};
    slider.addEventListener("input",upd);upd();}
  const rep=$("#reportBtn");
  if(rep)rep.addEventListener("click",()=>{toast("Demo report generated — in a live workspace this would be emailed to your team.");});
}

/* ---------- integrations ---------- */
function initIntegrations(){
  const grid=$("#intGrid"),search=$("#intSearch"),count=$("#intCount"),summary=$("#intSummary");
  let cat="All";
  let connected=store.get("integrations",{slack:true,gdrive:true});
  function render(){
    const q=(search.value||"").toLowerCase();
    const list=NL.integrations.filter(i=>(cat==="All"||i.cat===cat)&&(i.name+" "+i.desc).toLowerCase().includes(q));
    count.textContent="Showing "+list.length+" of "+NL.integrations.length+" integrations";
    const n=Object.values(connected).filter(Boolean).length;
    summary.textContent=n+" connected in this demo workspace";
    grid.innerHTML=list.length?list.map(i=>
      '<article class="card int-card reveal in"><div class="int-head"><div class="int-logo" style="background:'+i.color+'" aria-hidden="true">'+esc(i.name[0])+"</div>"+
      "<div><h3>"+esc(i.name)+'</h3><span class="tag blue">'+esc(i.cat)+"</span></div>"+
      '<label class="switch"><input type="checkbox" data-int="'+i.id+'" '+(connected[i.id]?"checked":"")+' aria-label="Connect '+esc(i.name)+'"><span></span></label></div>'+
      "<p>"+esc(i.desc)+'</p><p style="font-size:.88rem;font-weight:700;color:'+(connected[i.id]?"var(--green)":"var(--muted)")+'">'+(connected[i.id]?"● Connected (demo)":"○ Not connected")+"</p></article>"
    ).join(""):'<div class="empty" style="grid-column:1/-1">No integrations match that search.</div>';
    $$("[data-int]",grid).forEach(sw=>sw.addEventListener("change",()=>{
      connected[sw.dataset.int]=sw.checked;store.set("integrations",connected);
      const i=NL.integrations.find(x=>x.id===sw.dataset.int);
      toast(i.name+(sw.checked?" connected (demo)":" disconnected"));render();
    }));
  }
  $$("#intChips .chip").forEach(c=>c.addEventListener("click",()=>{cat=c.dataset.cat;
    $$("#intChips .chip").forEach(x=>x.setAttribute("aria-pressed",x===c));render();}));
  search.addEventListener("input",render);render();
}

/* ---------- use cases ---------- */
function initUseCases(){
  const grid=$("#ucGrid"),count=$("#ucCount");let team="All";
  function render(){
    const list=NL.useCases.filter(u=>team==="All"||u.team===team);
    count.textContent="Showing "+list.length+" scenario"+(list.length===1?"":"s");
    grid.innerHTML=list.map(u=>
      '<article class="card reveal in"><div class="icon" aria-hidden="true">'+u.icon+'</div>'+
      '<span class="tag">'+esc(u.team)+'</span> <span class="tag blue">'+esc(u.industry)+"</span>"+
      "<h3 style='margin-top:12px'>"+esc(u.title)+"</h3><p>"+esc(u.desc)+"</p>"+
      "<ul style='margin:14px 0 0 18px;color:var(--muted);display:grid;gap:6px'>"+u.points.map(p=>"<li>"+esc(p)+"</li>").join("")+"</ul>"+
      '<button class="btn ghost small" style="margin-top:18px" data-uc="'+u.id+'">Read the scenario</button></article>'
    ).join("");
    $$("[data-uc]",grid).forEach(b=>b.addEventListener("click",()=>{
      const u=NL.useCases.find(x=>x.id===b.dataset.uc);
      openModal('<div class="icon">'+u.icon+'</div><h3 style="font-size:1.45rem;margin-bottom:10px">'+esc(u.title)+'</h3><p style="color:var(--muted)">'+esc(u.detail)+'</p><p style="margin-top:16px;color:var(--muted);font-size:.9rem">Generic illustrative scenario — not a customer story.</p>');
    }));
  }
  $$("#ucChips .chip").forEach(c=>c.addEventListener("click",()=>{team=c.dataset.team;
    $$("#ucChips .chip").forEach(x=>x.setAttribute("aria-pressed",x===c));render();}));
  render();
}

/* ---------- resources / article ---------- */
function articleCard(a){
  return '<article class="card reveal in"><span class="tag">'+esc(a.cat)+'</span>'+
  "<h3 style='margin-top:12px'>"+esc(a.title)+"</h3><p>"+esc(a.excerpt)+"</p>"+
  '<p style="margin-top:14px;color:var(--muted);font-size:.9rem">'+a.mins+' min read</p>'+
  '<a class="btn ghost small" style="margin-top:12px" href="article.html?slug='+a.slug+'">Read article</a></article>';
}
function initResources(){
  const grid=$("#resGrid"),search=$("#resSearch"),count=$("#resCount");let cat="All";
  function render(){
    const q=(search.value||"").toLowerCase();
    const list=NL.articles.filter(a=>(cat==="All"||a.cat===cat)&&(a.title+" "+a.excerpt).toLowerCase().includes(q));
    count.textContent="Showing "+list.length+" of "+NL.articles.length+" resources";
    grid.innerHTML=list.length?list.map(articleCard).join(""):'<div class="empty" style="grid-column:1/-1">No resources match that search.</div>';
  }
  $$("#resChips .chip").forEach(c=>c.addEventListener("click",()=>{cat=c.dataset.cat;
    $$("#resChips .chip").forEach(x=>x.setAttribute("aria-pressed",x===c));render();}));
  search.addEventListener("input",render);render();
}
function initArticle(){
  const slug=new URLSearchParams(location.search).get("slug");
  const a=NL.articles.find(x=>x.slug===slug);
  const box=$("#articleBox");
  if(!a){box.innerHTML='<div class="empty"><h2>Article not found</h2><p style="margin:12px 0 20px">That resource may have moved.</p><a class="btn" href="resources.html">Browse all resources</a></div>';return;}
  document.title=a.title+" — Northloop Resources";
  box.innerHTML='<span class="tag">'+esc(a.cat)+'</span><h1 style="font-size:clamp(1.9rem,4vw,2.8rem);margin-top:16px">'+esc(a.title)+"</h1>"+
    '<div class="meta"><span>'+a.mins+' min read</span><span>Northloop Resources</span></div>'+
    a.body.map(s=>"<h2>"+esc(s[0])+"</h2><p>"+esc(s[1])+"</p>").join("");
  const rel=NL.articles.filter(x=>x.slug!==a.slug&&(x.cat===a.cat)).concat(NL.articles.filter(x=>x.slug!==a.slug&&x.cat!==a.cat)).slice(0,3);
  $("#relatedGrid").innerHTML=rel.map(articleCard).join("");
}

/* ---------- signup wizard ---------- */
function fieldValid(input){
  const f=input.closest(".field");let ok=true;
  if(input.required&&!input.value.trim())ok=false;
  if(ok&&input.type==="email")ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  if(ok&&input.dataset.min)ok=Number(input.value)>=Number(input.dataset.min);
  if(f)f.classList.toggle("invalid",!ok);
  return ok;
}
function initSignup(){
  const q=new URLSearchParams(location.search);
  let step=1;const total=4;
  const planInputs=$$('input[name="plan"]'),billingSel=$("#billing"),seatsInput=$("#suSeats");
  if(q.get("plan"))planInputs.forEach(r=>r.checked=r.value===q.get("plan"));
  if(q.get("billing"))billingSel.value=q.get("billing");
  if(q.get("seats"))seatsInput.value=q.get("seats");
  function selectedPlan(){const r=planInputs.find(x=>x.checked);return NL.plans.find(p=>p.id===(r?r.value:"growth"));}
  function refreshSummary(){
    const plan=selectedPlan(),billing=billingSel.value,seats=Math.max(1,Number(seatsInput.value)||1);
    const perSeatYear=billing==="annual"?NL.annualPerSeat(plan):plan.monthly*12;
    $("#sumPlan").textContent=plan.name;$("#sumBilling").textContent=billing==="annual"?"Annual (two months free)":"Monthly";
    $("#sumSeats").textContent=seats;$("#sumPerSeat").textContent=money(planPrice(plan,billing))+" / seat / mo";
    $("#sumTotal").textContent=money(perSeatYear*seats)+" / year";
    $("#reviewBox").innerHTML="<dl><dt>Plan</dt><dd>"+esc(plan.name)+"</dd><dt>Billing</dt><dd>"+esc(billing)+"</dd><dt>Seats</dt><dd>"+seats+"</dd>"+
      "<dt>Name</dt><dd>"+esc($("#suName").value||"—")+"</dd><dt>Work email</dt><dd>"+esc($("#suEmail").value||"—")+"</dd>"+
      "<dt>Company</dt><dd>"+esc($("#suCompany").value||"—")+"</dd><dt>Workspace</dt><dd>"+esc($("#suWorkspace").value||"—")+".northloop.app</dd>"+
      "<dt>Team size</dt><dd>"+esc($("#suTeamSize").value)+"</dd><dt>Main goal</dt><dd>"+esc($("#suGoal").value)+"</dd>"+
      "<dt>Estimated total</dt><dd>"+money(perSeatYear*seats)+" / year</dd></dl>";
  }
  function show(n){
    step=n;
    $$(".wpanel").forEach(p=>p.classList.toggle("on",Number(p.dataset.step)===n));
    $$(".wstep").forEach(s=>{const i=Number(s.dataset.step);s.classList.toggle("on",i===n);s.classList.toggle("done",i<n);});
    $("#backBtn").style.visibility=n===1?"hidden":"visible";
    $("#nextBtn").textContent=n===total?"Create demo workspace":"Continue";
    if(n===total)refreshSummary();
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function validateStep(n){
    const panel=$('.wpanel[data-step="'+n+'"]');
    let ok=true;
    $$("input[required],select[required]",panel).forEach(i=>{if(!fieldValid(i))ok=false;});
    if(n===1&&!planInputs.some(r=>r.checked)){ok=false;toast("Choose a plan to continue.");}
    if(!ok&&n!==1)toast("Please fix the highlighted fields.");
    return ok;
  }
  ["change","input"].forEach(ev=>{$("#signupForm").addEventListener(ev,refreshSummary);});
  $("#nextBtn").addEventListener("click",()=>{
    if(step<total){if(validateStep(step))show(step+1);return;}
    const plan=selectedPlan();
    const ref="NL-"+Math.random().toString(36).slice(2,8).toUpperCase();
    const ws={ref:ref,plan:plan.id,billing:billingSel.value,seats:Number(seatsInput.value)||1,
      name:$("#suName").value.trim(),email:$("#suEmail").value.trim(),company:$("#suCompany").value.trim(),
      workspace:$("#suWorkspace").value.trim(),goal:$("#suGoal").value,createdAt:new Date().toISOString()};
    store.set("workspace",ws);
    $("#wizardBox").style.display="none";
    const done=$("#signupDone");done.style.display="block";
    $("#doneRef").textContent=ref;
    $("#doneText").textContent="Your demo workspace “"+ws.workspace+"” is ready on the "+plan.name+" plan. This is a portfolio demonstration — no account was created and no email was sent.";
    toast("Demo workspace created");
  });
  $("#backBtn").addEventListener("click",()=>{if(step>1)show(step-1);});
  refreshSummary();show(1);
}

/* ---------- contact ---------- */
function initContact(){
  const form=$("#contactForm");if(!form)return;
  form.addEventListener("submit",e=>{
    e.preventDefault();let ok=true;
    $$("input[required],select[required],textarea[required]",form).forEach(i=>{if(!fieldValid(i))ok=false;});
    if(!ok){toast("Please fix the highlighted fields.");return;}
    const list=store.get("enquiries",[]);
    list.push({name:$("#cName").value.trim(),email:$("#cEmail").value.trim(),topic:$("#cTopic").value,
      message:$("#cMessage").value.trim(),at:new Date().toISOString()});
    store.set("enquiries",list);
    form.reset();
    $("#contactDone").style.display="block";
    toast("Enquiry saved (demo)");
  });
}

/* ---------- dashboard ---------- */
function initDashboard(){
  let tasks=store.get("tasks",null);
  if(!tasks){tasks=JSON.parse(JSON.stringify(NL.seedTasks));store.set("tasks",tasks);}
  let activity=store.get("activity",[{text:"Demo workspace seeded with sample projects and tasks.",at:new Date().toISOString()}]);
  let settings=store.get("settings",{digest:true,reminders:true,approvals:false});
  const ws=store.get("workspace",null);
  if(ws)$("#wsName").textContent=ws.workspace+" workspace · "+ws.plan+" plan (demo)";
  function log(text){activity.unshift({text:text,at:new Date().toISOString()});activity=activity.slice(0,30);store.set("activity",activity);renderFeed();}
  function saveTasks(){store.set("tasks",tasks);}
  /* views */
  $$(".side button").forEach(b=>b.addEventListener("click",()=>{
    $$(".side button").forEach(x=>x.classList.toggle("on",x===b));
    $$(".dview").forEach(v=>v.classList.toggle("on",v.id==="view-"+b.dataset.view));
  }));
  /* KPIs + chart */
  function renderKpis(){
    const done=tasks.filter(t=>t.status==="Done").length;
    $("#kpiTasks").textContent=tasks.length;
    $("#kpiDone").textContent=done;
    $("#kpiProgress").textContent=tasks.length?Math.round(done/tasks.length*100)+"%":"—";
    const ints=store.get("integrations",{slack:true,gdrive:true});
    $("#kpiInts").textContent=Object.values(ints).filter(Boolean).length;
  }
  function renderChart(range){
    const d=NL.chartData[range];
    lineChart($("#dashChart"),d.labels,[{data:d.revenue,color:"#6d4aff"},{data:d.tasks,color:"#19c2d8"}]);
    $("#kpiRevenue").textContent="$"+d.revenue.reduce((a,b)=>a+b,0).toLocaleString()+"k";
  }
  $$("#rangeChips .chip").forEach(c=>c.addEventListener("click",()=>{
    $$("#rangeChips .chip").forEach(x=>x.setAttribute("aria-pressed",x===c));renderChart(c.dataset.range);
  }));
  /* tasks */
  let filter="All";
  function renderTasks(){
    const q=($("#taskSearch").value||"").toLowerCase();
    const list=tasks.filter(t=>(filter==="All"||t.status===filter)&&(t.title+" "+t.project+" "+t.owner).toLowerCase().includes(q));
    $("#taskList").innerHTML=list.length?list.map(t=>
      '<div class="task-item'+(t.status==="Done"?" done":"")+'"><span class="avatar" aria-hidden="true">'+initials(t.owner)+"</span>"+
      '<div style="min-width:200px;flex:1"><div class="t-title">'+esc(t.title)+'</div><small style="color:var(--muted)">'+esc(t.project)+" · "+esc(t.owner)+" · due "+esc(t.due)+"</small></div>"+
      '<span class="tag '+(t.priority==="High"?"amber":t.priority==="Low"?"blue":"")+'">'+esc(t.priority)+"</span>"+
      '<select data-status="'+t.id+'" aria-label="Status for '+esc(t.title)+'">'+
      ["To do","In progress","Done"].map(s=>'<option'+(t.status===s?" selected":"")+">"+s+"</option>").join("")+"</select>"+
      '<button class="icon-btn" data-del="'+t.id+'" aria-label="Delete task '+esc(t.title)+'">🗑</button></div>'
    ).join(""):'<div class="empty">No tasks match. Add one above or clear the filter.</div>';
    $$("[data-status]").forEach(sel=>sel.addEventListener("change",()=>{
      const t=tasks.find(x=>x.id===sel.dataset.status);t.status=sel.value;saveTasks();renderTasks();renderKpis();
      log("Task “"+t.title+"” moved to "+sel.value+".");toast("Task updated");
    }));
    $$("[data-del]").forEach(b=>b.addEventListener("click",()=>{
      const t=tasks.find(x=>x.id===b.dataset.del);
      tasks=tasks.filter(x=>x.id!==b.dataset.del);saveTasks();renderTasks();renderKpis();
      log("Task “"+t.title+"” deleted.");toast("Task deleted");
    }));
  }
  $$("#taskChips .chip").forEach(c=>c.addEventListener("click",()=>{filter=c.dataset.filter;
    $$("#taskChips .chip").forEach(x=>x.setAttribute("aria-pressed",x===c));renderTasks();}));
  $("#taskSearch").addEventListener("input",renderTasks);
  $("#addTaskForm").addEventListener("submit",e=>{
    e.preventDefault();
    const title=$("#ntTitle").value.trim();if(!title){toast("Give the task a title.");return;}
    const t={id:"t"+Date.now(),title:title,project:$("#ntProject").value,owner:$("#ntOwner").value,
      status:"To do",priority:$("#ntPriority").value,due:$("#ntDue").value||"—"};
    tasks.unshift(t);saveTasks();renderTasks();renderKpis();
    log("Task “"+title+"” created in "+t.project+".");toast("Task added");
    e.target.reset();
  });
  /* team */
  $("#teamList").innerHTML=NL.seedTeam.map(m=>
    '<div class="team-row"><span class="avatar" aria-hidden="true">'+initials(m.name)+'</span><div style="flex:1"><b>'+esc(m.name)+'</b><div style="color:var(--muted);font-size:.9rem">'+esc(m.role)+'</div></div>'+
    '<div style="width:180px"><div class="bar"><i style="width:'+m.load+'%"></i></div></div><b>'+m.load+"%</b></div>"
  ).join("");
  /* feed */
  function renderFeed(){
    $("#feed").innerHTML=activity.length?activity.map(a=>
      "<li><span class='avatar' aria-hidden='true'>↻</span><div>"+esc(a.text)+"<time>"+new Date(a.at).toLocaleString()+"</time></div></li>"
    ).join(""):'<li style="color:var(--muted)">No activity yet — add or update a task.</li>';
  }
  /* settings */
  $$("[data-setting]").forEach(sw=>{
    sw.checked=!!settings[sw.dataset.setting];
    sw.addEventListener("change",()=>{settings[sw.dataset.setting]=sw.checked;store.set("settings",settings);
      log("Setting “"+sw.dataset.label+"” turned "+(sw.checked?"on":"off")+".");toast("Setting saved (demo)");});
  });
  $("#resetDemo").addEventListener("click",()=>{
    ["tasks","activity","settings","integrations","enquiries"].forEach(k=>store.del(k));
    toast("Demo data reset — reloading…");setTimeout(()=>location.reload(),700);
  });
  renderKpis();renderChart("30d");renderTasks();renderFeed();
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded",()=>{
  initChrome();
  const page=document.body.dataset.page;
  ({home:initHome,features:initFeatures,product:initProduct,pricing:initPricing,
    integrations:initIntegrations,"use-cases":initUseCases,resources:initResources,
    article:initArticle,signup:initSignup,contact:initContact,dashboard:initDashboard}[page]||function(){})();
});
})();
