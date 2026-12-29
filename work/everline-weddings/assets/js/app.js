
(function(){
"use strict";
const D=window.EVERLINE||{weddings:[],venues:[],packages:[],articles:[],checklist:[]};
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=n=>"$"+Math.round(n).toLocaleString("en-US");
const store={get(k,f){try{const v=localStorage.getItem("everline_"+k);return v?JSON.parse(v):f}catch(e){return f}},set(k,v){try{localStorage.setItem("everline_"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("everline_"+k)}catch(e){}}};
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const params=new URLSearchParams(location.search);

/* toast */
let toastT;function toast(msg){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),3400)}

/* veil + page transitions */
const veil=$("#veil");
window.addEventListener("load",()=>setTimeout(()=>veil&&veil.classList.add("done"),250));
setTimeout(()=>veil&&veil.classList.add("done"),1600);
if(!reduced)$$('a[href$=".html"],a[href*=".html?"]').forEach(a=>{a.addEventListener("click",e=>{const href=a.getAttribute("href");if(a.target==="_blank"||e.metaKey||e.ctrlKey)return;e.preventDefault();if(veil){veil.classList.remove("done");veil.classList.add("leaving")}setTimeout(()=>location.href=href,340)})});

/* header + drawer */
const header=$("header.site");
addEventListener("scroll",()=>header&&header.classList.toggle("scrolled",scrollY>40),{passive:true});
const drawer=$("#drawer"),scrim=$("#scrim");
function setDrawer(open){drawer&&drawer.classList.toggle("open",open);scrim&&scrim.classList.toggle("on",open);const b=$("#burger");b&&b.setAttribute("aria-expanded",open)}
$("#burger")?.addEventListener("click",()=>setDrawer(true));
$("#drawerX")?.addEventListener("click",()=>setDrawer(false));
scrim?.addEventListener("click",()=>setDrawer(false));
addEventListener("keydown",e=>{if(e.key==="Escape"){setDrawer(false);closeModal()}});

/* reveals with stagger */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.14});
$$(".reveal").forEach((el,i)=>{el.style.transitionDelay=(el.dataset.delay||(i%3)*0.12)+"s";io.observe(el)});

/* parallax */
if(!reduced){const px=$$("[data-parallax]");let ticking=false;
 addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();const p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform=`translateY(${p*parseFloat(el.dataset.parallax||30)}px)`});ticking=false})},{passive:true})}

/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const end=parseFloat(e.target.dataset.count),pre=e.target.dataset.prefix||"",suf=e.target.dataset.suffix||"";const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1600),ease=1-Math.pow(1-p,3);e.target.textContent=pre+Math.round(end*ease).toLocaleString()+suf;if(p<1)requestAnimationFrame(step)};reduced?e.target.textContent=pre+end.toLocaleString()+suf:requestAnimationFrame(step)}),{threshold:.5});
$$("[data-count]").forEach(el=>cio.observe(el));

/* magnetic buttons */
if(!reduced&&matchMedia("(pointer:fine)").matches)$$(".magnetic").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener("mouseleave",()=>b.style.transform="")});

/* petals canvas */
const cv=$("#petals");
if(cv&&!reduced){const ctx=cv.getContext("2d");let W,H,petals=[];
 const resize=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};resize();addEventListener("resize",resize);
 const cols=["rgba(232,180,184,.55)","rgba(217,142,150,.4)","rgba(185,151,91,.35)","rgba(255,255,255,.6)"];
 for(let i=0;i<42;i++)petals.push({x:Math.random()*2000,y:Math.random()*1200,r:3+Math.random()*7,s:.25+Math.random()*.7,ph:Math.random()*6.28,c:cols[i%4],rot:Math.random()*6.28});
 (function draw(t){ctx.clearRect(0,0,W,H);petals.forEach(p=>{p.y+=p.s;p.x+=Math.sin(t/1400+p.ph)*.45;p.rot+=.004;if(p.y>H+20){p.y=-20;p.x=Math.random()*W}ctx.save();ctx.translate(p.x%(W+40),p.y);ctx.rotate(p.rot);ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,p.r,p.r*.55,0,0,6.29);ctx.fill();ctx.restore()});requestAnimationFrame(draw)})(0)}

/* accordion */
$$(".acc").forEach(acc=>{const btn=$("button",acc),panel=$(".panelx",acc);btn.addEventListener("click",()=>{const open=acc.classList.toggle("open");btn.setAttribute("aria-expanded",open);panel.style.maxHeight=open?panel.scrollHeight+"px":"0"})});

/* timeline draw */
const tl=$(".timeline .draw");
if(tl)new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){tl.style.height="100%";o.disconnect()}}),{threshold:.2}).observe(tl.parentElement);

/* modal / lightbox */
let lbImgs=[],lbIdx=0;
function openModal(html){let m=$("#modal");if(!m){m=document.createElement("div");m.id="modal";m.className="modal";m.innerHTML='<div class="back"></div><div class="box" role="dialog" aria-modal="true"><button class="x" aria-label="Close">×</button><div class="mcontent"></div></div>';document.body.appendChild(m);$(".back",m).addEventListener("click",closeModal);$(".x",m).addEventListener("click",closeModal)}
 $(".mcontent",m).innerHTML=html;requestAnimationFrame(()=>m.classList.add("open"));$(".x",m).focus()}
function closeModal(){const m=$("#modal");m&&m.classList.remove("open")}
window.openLightbox=function(imgs,idx){lbImgs=imgs;lbIdx=idx;renderLb()};
function renderLb(){openModal(`<div class="lightbox"><img src="${lbImgs[lbIdx]}" alt="Wedding photograph ${lbIdx+1} of ${lbImgs.length}"><div class="lb-nav"><button class="btn ghost small" id="lbPrev">← Previous</button><span>${lbIdx+1} / ${lbImgs.length}</span><button class="btn ghost small" id="lbNext">Next →</button></div></div>`);
 $("#lbPrev").onclick=()=>{lbIdx=(lbIdx-1+lbImgs.length)%lbImgs.length;renderLb()};
 $("#lbNext").onclick=()=>{lbIdx=(lbIdx+1)%lbImgs.length;renderLb()}}

/* favourites */
function favs(){return store.get("favourites",{venues:[],weddings:[]})}
function toggleFav(kind,id,btn){const f=favs();const arr=f[kind];const i=arr.indexOf(id);if(i>=0){arr.splice(i,1);toast("Removed from favourites")}else{arr.push(id);toast("Saved to favourites ♡")}store.set("favourites",f);if(btn){btn.classList.toggle("on",i<0);btn.setAttribute("aria-pressed",i<0)}}
function favBtn(kind,id){const on=favs()[kind].includes(id);return `<button class="fav ${on?"on":""}" data-fav="${kind}:${id}" aria-pressed="${on}" aria-label="Save to favourites">♡</button>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-fav]");if(!b)return;const[kind,id]=b.dataset.fav.split(":");toggleFav(kind,id,b)});

/* cards */
const weddingCard=(w,i)=>`<article class="card reveal" style="transition-delay:${(i%3)*.12}s"><div class="ph">${favBtn("weddings",w.slug)}<a href="wedding.html?slug=${w.slug}"><img src="${w.img}" alt="${w.title} wedding" loading="lazy"></a></div><div class="body"><div class="meta">${w.style} · ${w.location}</div><h3>${w.title}</h3><p>${w.venue} · ${w.guests} guests · ${w.season}</p><div class="tags">${w.services.map(s=>`<span class="tag">${s}</span>`).join("")}</div><p style="margin-top:1.1rem"><a class="btn ghost small" href="wedding.html?slug=${w.slug}">View wedding</a></p></div></article>`;
const venueCard=(v,i)=>`<article class="card reveal" style="transition-delay:${(i%3)*.12}s"><div class="ph">${favBtn("venues",v.name)}<img src="${v.img}" alt="${v.name}" loading="lazy"></div><div class="body"><div class="meta">${v.type} · ${v.location}</div><h3>${v.name}</h3><p>Up to ${v.capacity} guests · venue hire from ${money(v.price)}</p><div class="tags">${v.features.map(f=>`<span class="tag">${f}</span>`).join("")}</div><p style="margin-top:1.1rem"><a class="btn ghost small" href="consultation.html?venue=${encodeURIComponent(v.name)}">Plan here</a></p></div></article>`;
const articleCard=(a,i)=>`<article class="card reveal" style="transition-delay:${(i%3)*.12}s"><div class="ph"><a href="article.html?slug=${a.slug}"><img src="${a.img}" alt="" loading="lazy"></a></div><div class="body"><div class="meta">${a.cat} · ${a.read} read</div><h3>${a.title}</h3><p>${a.excerpt}</p><p style="margin-top:1.1rem"><a class="btn ghost small" href="article.html?slug=${a.slug}">Read article</a></p></div></article>`;
function paint(grid,html){grid.innerHTML=html||`<div class="empty" style="grid-column:1/-1"><div class="serif">Nothing matches — yet.</div><p>Try a different search or filter.</p></div>`;$$(".reveal",grid).forEach(el=>io.observe(el))}

/* home previews + carousel */
const homeW=$("#homeWeddings");if(homeW)paint(homeW,D.weddings.slice(0,3).map(weddingCard).join(""));
const homeA=$("#homeArticles");if(homeA)paint(homeA,D.articles.slice(0,3).map(articleCard).join(""));
const track=$("#carTrack");
if(track){const slides=D.weddings.slice(0,5);track.innerHTML=slides.map(w=>`<div class="car-slide"><img src="${w.img}" alt="${w.title}"><div class="car-cap"><div class="meta">${w.style} · ${w.location}</div><h3>${w.title}</h3><a href="wedding.html?slug=${w.slug}">View this wedding →</a></div></div>`).join("");
 const dots=$("#carDots");dots.innerHTML=slides.map((_,i)=>`<button aria-label="Slide ${i+1}" class="${i===0?"on":""}"></button>`).join("");
 let idx=0,timer;const go=n=>{idx=(n+slides.length)%slides.length;track.style.transform=`translateX(-${idx*100}%)`;$$("button",dots).forEach((d,i)=>d.classList.toggle("on",i===idx))};
 const auto=()=>{clearInterval(timer);if(!reduced)timer=setInterval(()=>go(idx+1),5200)};auto();
 $("#carPrev").onclick=()=>{go(idx-1);auto()};$("#carNext").onclick=()=>{go(idx+1);auto()};
 $$("button",dots).forEach((d,i)=>d.onclick=()=>{go(i);auto()});
 let sx=null;track.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});
 track.addEventListener("touchend",e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)go(idx+(dx<0?1:-1));sx=null;auto()},{passive:true})}

/* weddings page */
const wGrid=$("#weddingGrid");
if(wGrid){let style="All";const styles=["All",...new Set(D.weddings.map(w=>w.style))];
 $("#weddingChips").innerHTML=styles.map(s=>`<button class="chip ${s==="All"?"on":""}" data-s="${s}">${s}</button>`).join("");
 const render=()=>{const q=($("#weddingSearch").value||"").toLowerCase();const list=D.weddings.filter(w=>(style==="All"||w.style===style)&&(w.title+" "+w.venue+" "+w.location+" "+w.style).toLowerCase().includes(q));paint(wGrid,list.map(weddingCard).join(""));$("#weddingCount").textContent=list.length+" weddings"};
 $$("#weddingChips .chip").forEach(c=>c.onclick=()=>{style=c.dataset.s;$$("#weddingChips .chip").forEach(x=>x.classList.toggle("on",x===c));render()});
 $("#weddingSearch").addEventListener("input",render);render()}

/* wedding detail */
const wDetail=$("#weddingDetail");
if(wDetail){const w=D.weddings.find(x=>x.slug===params.get("slug"))||D.weddings[0];document.title=w.title+" — Everline Weddings";
 wDetail.innerHTML=`<div class="detail-hero"><img class="bgimg" data-parallax="36" src="${w.img}" alt="${w.title}"><div class="shade"></div><div class="inner wrap"><div class="meta" style="color:#f0d9dc">${w.style} · ${w.location} · ${w.season}</div><h1>${w.title}</h1><p>${w.venue} · ${w.guests} guests · Palette: ${w.palette}</p></div></div>
 <section><div class="wrap"><div class="prose reveal"><p>${w.story}</p><p>Planning notes: the supplier team was briefed around one shared palette and a timeline with protected buffers, so photography, catering and entertainment never competed for the same minutes. Guest logistics — transport, signage and a clear order of the day — were treated as design details, not afterthoughts.</p></div>
 <div class="gallery reveal" style="margin-top:3rem">${w.gallery.map((g,i)=>`<button data-lb="${i}" aria-label="Open photo ${i+1}"><img src="${g}" alt="${w.title} photo ${i+1}" loading="lazy"></button>`).join("")}</div>
 <div class="tags reveal" style="margin-top:2rem;justify-content:center">${w.services.map(s=>`<span class="tag">${s}</span>`).join("")}</div>
 <div style="text-align:center;margin-top:2.6rem" class="reveal"><a class="btn blush magnetic" href="consultation.html?style=${encodeURIComponent(w.style)}&venue=${encodeURIComponent(w.venue)}">Plan a wedding like this</a></div></div></section>`;
 $$("[data-lb]",wDetail).forEach(b=>b.onclick=()=>openLightbox(w.gallery,+b.dataset.lb));
 $$(".reveal",wDetail).forEach(el=>io.observe(el))}

/* venues page */
const vGrid=$("#venueGrid");
if(vGrid){let type="All";const types=["All",...new Set(D.venues.map(v=>v.type))];
 $("#venueChips").innerHTML=types.map(t=>`<button class="chip ${t==="All"?"on":""}" data-t="${t}">${t}</button>`).join("");
 const render=()=>{const q=($("#venueSearch").value||"").toLowerCase();const cap=+$("#venueCap").value||0;const sort=$("#venueSort").value;
  let list=D.venues.filter(v=>(type==="All"||v.type===type)&&v.capacity>=cap&&(v.name+" "+v.location+" "+v.type).toLowerCase().includes(q));
  if(sort==="price-asc")list.sort((a,b)=>a.price-b.price);if(sort==="price-desc")list.sort((a,b)=>b.price-a.price);if(sort==="cap")list.sort((a,b)=>b.capacity-a.capacity);
  paint(vGrid,list.map(venueCard).join(""));$("#venueCount").textContent=list.length+" venues"};
 $$("#venueChips .chip").forEach(c=>c.onclick=()=>{type=c.dataset.t;$$("#venueChips .chip").forEach(x=>x.classList.toggle("on",x===c));render()});
 ["venueSearch","venueCap","venueSort"].forEach(id=>$("#"+id).addEventListener("input",render));render()}

/* journal + article */
const jGrid=$("#journalGrid");
if(jGrid){let cat="All";const cats=["All",...new Set(D.articles.map(a=>a.cat))];
 $("#journalChips").innerHTML=cats.map(c=>`<button class="chip ${c==="All"?"on":""}" data-c="${c}">${c}</button>`).join("");
 const render=()=>{const q=($("#journalSearch").value||"").toLowerCase();const list=D.articles.filter(a=>(cat==="All"||a.cat===cat)&&(a.title+" "+a.excerpt+" "+a.cat).toLowerCase().includes(q));paint(jGrid,list.map(articleCard).join(""))};
 $$("#journalChips .chip").forEach(c=>c.onclick=()=>{cat=c.dataset.c;$$("#journalChips .chip").forEach(x=>x.classList.toggle("on",x===c));render()});
 $("#journalSearch").addEventListener("input",render);render()}
const aDetail=$("#articleDetail");
if(aDetail){const a=D.articles.find(x=>x.slug===params.get("slug"))||D.articles[0];document.title=a.title+" — Everline Weddings Journal";
 const rel=D.articles.filter(x=>x.slug!==a.slug).slice(0,3);
 aDetail.innerHTML=`<div class="detail-hero"><img class="bgimg" data-parallax="30" src="${a.img}" alt=""><div class="shade"></div><div class="inner wrap"><div class="meta" style="color:#f0d9dc">${a.cat} · ${a.read} read</div><h1>${a.title}</h1><p>${a.excerpt}</p></div></div>
 <section><div class="wrap"><div class="prose">${a.body.map(p=>`<p>${p}</p>`).join("")}
 <p style="text-align:center;margin-top:2.4rem"><button class="btn ghost" id="copyLink">Copy article link</button></p></div>
 <h2 style="text-align:center;margin:4rem 0 2rem">Keep reading</h2><div class="grid g3">${rel.map(articleCard).join("")}</div></div></section>`;
 $("#copyLink").onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast("Article link copied")}catch(e){toast(location.href)}};
 $$(".reveal",aDetail).forEach(el=>io.observe(el))}

/* budget builder */
const ALLOC=[["Venue, food & drink",48,"#d98e96"],["Photography & film",11,"#b9975b"],["Attire & beauty",8,"#8a9b7e"],["Flowers & styling",9,"#e8b4b8"],["Entertainment",6,"#5f7052"],["Stationery & details",4,"#c9a86a"],["Transport & guest care",4,"#a8b89a"],["Planning & coordination",5,"#7a6d68"],["Contingency",5,"#3d3330"]];
function budgetCalc(guests,total,styleMult){const adj=Math.round(total*styleMult);return{total:adj,perGuest:guests?adj/guests:0,rows:ALLOC.map(([name,pct,color])=>({name,pct,color,amount:adj*pct/100}))}}
const bGuests=$("#bGuests");
if(bGuests){const bTotal=$("#bTotal"),bStyle=$("#bStyle");
 const fillRange=el=>{const p=(el.value-el.min)/(el.max-el.min)*100;el.style.setProperty("--fill",p+"%")};
 const render=animate=>{const g=+bGuests.value,t=+bTotal.value,m=+bStyle.value;fillRange(bGuests);fillRange(bTotal);
  $("#bGuestsVal").textContent=g+" guests";$("#bTotalVal").textContent=money(t);
  const r=budgetCalc(g,t,m);
  $("#bGrand").textContent=money(r.total);$("#bPerGuest").textContent=money(r.perGuest);
  $("#bCatering").textContent=money(r.rows[0].amount/Math.max(g,1))+" / guest";
  $("#allocRows").innerHTML=r.rows.map(row=>`<div class="alloc"><div class="row"><span>${row.name} <small style="color:var(--muted)">${row.pct}%</small></span><b>${money(row.amount)}</b></div><div class="bar"><div class="fill" data-w="${row.pct*1.9}" style="background:${row.color}"></div></div></div>`).join("");
  requestAnimationFrame(()=>$$("#allocRows .fill").forEach(f=>f.style.width=Math.min(100,f.dataset.w)+"%"));
  return r};
 [bGuests,bTotal,bStyle].forEach(el=>el.addEventListener("input",render));render();
 $("#bSave").onclick=()=>{const r=render();store.set("budgetPlan",{guests:+bGuests.value,total:r.total,perGuest:Math.round(r.perGuest),style:bStyle.options[bStyle.selectedIndex].text,savedAt:new Date().toISOString()});toast("Budget plan saved to your dashboard")};
 const saved=store.get("budgetPlan",null);if(saved){bGuests.value=saved.guests;render()}}

/* booking */
const bookRoot=$("#booking");
if(bookRoot){const state={style:params.get("style")||"",venue:params.get("venue")||"",pkg:params.get("package")||"",date:"",time:"",name:"",email:"",guests:"",budget:"",notes:""};
 let step=0;const panes=$$(".steppane",bookRoot),dots=$$(".step-dot",bookRoot);
 const show=n=>{step=n;panes.forEach((p,i)=>p.classList.toggle("on",i===n));dots.forEach((d,i)=>d.classList.toggle("on",i<=n));bookRoot.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});summary()};
 const optWire=(sel,key)=>$$(sel,bookRoot).forEach(o=>{if(o.dataset.v===state[key])o.classList.add("on");o.onclick=()=>{state[key]=o.dataset.v;$$(sel,bookRoot).forEach(x=>x.classList.toggle("on",x===o))}});
 optWire("[data-style]","style");optWire("[data-venue]","venue");optWire("[data-pkg]","pkg");
 const dateEl=$("#bkDate");const today=new Date();today.setDate(today.getDate()+3);dateEl.min=today.toISOString().slice(0,10);
 const slotsEl=$("#bkSlots");
 function renderSlots(){slotsEl.innerHTML="";if(!dateEl.value){slotsEl.innerHTML='<p style="color:var(--muted)">Choose a date to see consultation times.</p>';return}
  const d=new Date(dateEl.value+"T12:00:00");if(d.getDay()===0){slotsEl.innerHTML='<p style="color:var(--muted)">The studio is closed on Sundays — please choose another day.</p>';state.time="";return}
  const seed=[...dateEl.value].reduce((a,c)=>a+c.charCodeAt(0),0);
  ["09:30","11:00","13:00","14:30","16:00","17:30"].forEach((t,i)=>{const taken=(seed+i*3)%5===0;const b=document.createElement("button");b.type="button";b.className="slot"+(state.time===t?" on":"");b.textContent=t+(taken?" · booked":"");b.disabled=taken;b.onclick=()=>{state.time=t;$$(".slot",slotsEl).forEach(x=>x.classList.toggle("on",x===b));summary()};slotsEl.appendChild(b)})}
 dateEl.addEventListener("change",()=>{state.date=dateEl.value;state.time="";renderSlots();summary()});renderSlots();
 function summary(){const s=$("#bkSummary");if(!s)return;s.innerHTML=[["Style",state.style||"—"],["Venue",state.venue||"Not decided"],["Package",state.pkg||"—"],["Consultation",state.date?state.date+(state.time?" at "+state.time:""):"—"],["Guests",state.guests||"—"],["Budget",state.budget||"—"]].map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join("")}
 const err=(id,msg)=>{const e=$("#"+id);if(e){e.textContent=msg;e.classList.toggle("show",!!msg)}return!msg};
 function validate(n){if(n===0)return err("err0",state.style?"":"Please choose a wedding style.");
  if(n===1)return err("err1",state.pkg?"":"Please choose a planning package.");
  if(n===2)return err("err2",state.date&&state.time?"":"Please choose an available date and time.");
  if(n===3){state.name=$("#bkName").value.trim();state.email=$("#bkEmail").value.trim();state.guests=$("#bkGuests").value;state.budget=$("#bkBudget").value;state.notes=$("#bkNotes").value.trim();
   if(state.name.length<2)return err("err3","Please tell us your names.");
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.email))return err("err3","Please enter a valid email address.");
   if(!state.guests||+state.guests<2)return err("err3","Please add an estimated guest count.");
   return err("err3","")}return true}
 $$("[data-next]",bookRoot).forEach(b=>b.onclick=()=>{if(validate(step))show(step+1)});
 $$("[data-back]",bookRoot).forEach(b=>b.onclick=()=>show(step-1));
 $("#bkConfirm").onclick=()=>{if(!validate(3))return;const ref="EW-"+Math.random().toString(36).slice(2,8).toUpperCase();
  store.set("consultation",{...state,ref,createdAt:new Date().toISOString()});
  panes.forEach(p=>p.classList.remove("on"));dots.forEach(d=>d.classList.add("on"));
  const done=$("#bkDone");done.classList.add("on");
  done.innerHTML=`<div class="success"><div class="ringok">♡</div><h2>Your consultation is requested</h2><p>Thank you, ${state.name}. We will write to ${state.email} to confirm ${state.date} at ${state.time}.</p><p class="ref">${ref}</p><p style="margin-top:1.6rem"><a class="btn blush" href="dashboard.html">View your dashboard</a></p></div>`;
  toast("Consultation saved — reference "+ref)};
 summary()}

/* contact */
const cForm=$("#contactForm");
if(cForm)cForm.addEventListener("submit",e=>{e.preventDefault();const name=$("#cName").value.trim(),email=$("#cEmail").value.trim(),msg=$("#cMsg").value.trim();const er=$("#cErr");
 const bad=name.length<2?"Please add your name.":!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"Please enter a valid email.":msg.length<10?"Please tell us a little more (10+ characters).":"";
 er.textContent=bad;er.classList.toggle("show",!!bad);if(bad)return;
 const list=store.get("enquiries",[]);list.push({name,email,topic:$("#cTopic").value,msg,at:new Date().toISOString()});store.set("enquiries",list);
 cForm.innerHTML=`<div class="success"><div class="ringok">✦</div><h3 style="font-size:2rem">Message received</h3><p>Thank you, ${name}. We reply within two working days.</p></div>`;toast("Enquiry saved")});

/* dashboard */
const dash=$("#dashboard");
if(dash){const render=()=>{const cons=store.get("consultation",null),plan=store.get("budgetPlan",null),f=favs(),enq=store.get("enquiries",[]);
  const done=store.get("checklistDone",[]);const pct=Math.round(done.length/D.checklist.length*100);
  $("#dashConsult").innerHTML=cons?`<div class="listrow"><span><b>${cons.style}</b> · ${cons.venue||"Venue TBC"}</span><span class="tag">${cons.ref}</span></div>
   <div class="listrow"><span>Consultation</span><b>${cons.date} at ${cons.time}</b></div>
   <div class="listrow"><span>Package</span><b>${cons.pkg}</b></div>
   <div class="listrow"><span>Guests / budget</span><b>${cons.guests} · ${cons.budget||"—"}</b></div>
   <p style="margin-top:1.2rem"><button class="linkbtn" id="cancelCons">Cancel consultation request</button></p>`
   :`<div class="empty"><div class="serif">No consultation yet</div><p>Book a first conversation and it will appear here.</p><p style="margin-top:1rem"><a class="btn blush small" href="consultation.html">Book consultation</a></p></div>`;
  $("#cancelCons")?.addEventListener("click",()=>{store.del("consultation");toast("Consultation cancelled");render()});
  $("#dashBudget").innerHTML=plan?`<div class="bigstat">${money(plan.total)}</div><p style="color:var(--muted)">${plan.guests} guests · ${money(plan.perGuest)} per guest · ${plan.style}</p><p style="margin-top:1rem"><a class="btn ghost small" href="tools.html">Adjust budget</a></p>`
   :`<div class="empty"><div class="serif">No budget plan saved</div><p>Build one in the planning tools.</p><p style="margin-top:1rem"><a class="btn ghost small" href="tools.html">Open budget builder</a></p></div>`;
  $("#checkPct").textContent=pct+"%";$("#checkBar").style.width=pct+"%";
  $("#checkList").innerHTML=D.checklist.map((item,i)=>`<label class="task ${done.includes(i)?"done":""}"><input type="checkbox" data-task="${i}" ${done.includes(i)?"checked":""}><span>${item}</span></label>`).join("");
  $$("[data-task]").forEach(cb=>cb.onchange=()=>{let d=store.get("checklistDone",[]);const i=+cb.dataset.task;d=cb.checked?[...new Set([...d,i])]:d.filter(x=>x!==i);store.set("checklistDone",d);render()});
  const favVenues=D.venues.filter(v=>f.venues.includes(v.name)),favWed=D.weddings.filter(w=>f.weddings.includes(w.slug));
  $("#dashFavs").innerHTML=(favVenues.length||favWed.length)?
    favVenues.map(v=>`<div class="listrow"><span>♡ ${v.name} <small style="color:var(--muted)">${v.location}</small></span><a href="consultation.html?venue=${encodeURIComponent(v.name)}">Plan here →</a></div>`).join("")+
    favWed.map(w=>`<div class="listrow"><span>♡ ${w.title}</span><a href="wedding.html?slug=${w.slug}">View →</a></div>`).join("")
   :`<div class="empty"><div class="serif">No favourites yet</div><p>Tap the heart on any venue or wedding to save it here.</p></div>`;
  $("#dashEnq").innerHTML=enq.length?enq.map(e=>`<div class="listrow"><span><b>${e.topic}</b> — ${e.msg.slice(0,70)}${e.msg.length>70?"…":""}</span><small>${new Date(e.at).toLocaleDateString()}</small></div>`).join("")
   :`<p style="color:var(--muted)">No enquiries sent from this browser yet.</p>`};
 render();
 $("#clearData").onclick=()=>{["consultation","budgetPlan","favourites","enquiries","checklistDone"].forEach(k=>store.del(k));toast("Demo data cleared");render()}}
})();
