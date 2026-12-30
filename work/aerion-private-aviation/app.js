"use strict";
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const money=n=>"$"+Math.round(n).toLocaleString("en-US");
const store={get(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};

const IMG={
 jet:"https://images.unsplash.com/photo-1540339832862-474599807836?auto=format&fit=crop&w=1400&q=80",
 wing:"https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=80",
 tarmac:"https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1400&q=80",
 cabin:"https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1400&q=80",
 terminal:"https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1400&q=80",
 window:"https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?auto=format&fit=crop&w=1400&q=80",
 engine:"https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=1400&q=80",
 sky:"https://images.unsplash.com/photo-1473862170180-84427c485aca?auto=format&fit=crop&w=1400&q=80",
 nose:"https://images.unsplash.com/photo-1520437358207-323b43b50729?auto=format&fit=crop&w=1400&q=80"};

const AIRCRAFT=[
 {id:"a1",name:"Aerion A-7 Meridian",cls:"Light Jet",seats:7,range:2100,speed:465,alt:45000,bags:6,rate:4200,img:IMG.jet,desc:"A nimble light jet profile for short hops between business capitals, with a club-four cabin layout in this demo specification.",features:["Club-four seating (demo layout)","Enclosed lavatory","Wi-Fi-ready cabin (demo spec)","Short-field capable profile"]},
 {id:"a2",name:"Aerion A-9 Stratus",cls:"Light Jet",seats:8,range:2600,speed:480,alt:45000,bags:8,rate:4900,img:IMG.tarmac,desc:"A step up in cabin volume for regional routes, presented here as a demo fleet profile with illustrative figures.",features:["Eight-seat demo layout","Refreshment centre","Baggage for eight","Quiet-cabin demo spec"]},
 {id:"a3",name:"Aerion M-10 Vantage",cls:"Midsize Jet",seats:9,range:3400,speed:500,alt:47000,bags:10,rate:6400,img:IMG.wing,desc:"A midsize profile balancing range and cabin height for cross-continent demo itineraries.",features:["Stand-up cabin (demo spec)","Divan seating option","Full galley profile","Transcontinental demo range"]},
 {id:"a4",name:"Aerion M-12 Halcyon",cls:"Midsize Jet",seats:10,range:3900,speed:515,alt:47000,bags:12,rate:7300,img:IMG.cabin,desc:"A super-midsize demo profile with a two-zone cabin concept for work and rest on longer sectors.",features:["Two-zone cabin concept","Lie-flat seat profile","Satellite connectivity (demo spec)","Crew rest concept"]},
 {id:"a5",name:"Aerion H-14 Sovereign",cls:"Heavy Jet",seats:13,range:5200,speed:540,alt:51000,bags:16,rate:9800,img:IMG.nose,desc:"A heavy-jet demo profile for intercontinental sectors, with a three-zone cabin concept.",features:["Three-zone cabin concept","Full galley and bar profile","Lie-flat berthing for six","Intercontinental demo range"]},
 {id:"a6",name:"Aerion H-16 Meridian X",cls:"Heavy Jet",seats:14,range:6100,speed:555,alt:51000,bags:18,rate:11400,img:IMG.engine,desc:"The longest-range profile in this demo fleet, drawn for overnight ocean crossings.",features:["Overnight berthing concept","Shower-suite concept","Conference grouping","Ocean-crossing demo range"]},
 {id:"a7",name:"Aerion T-6 Coastline",cls:"Turboprop",seats:6,range:1200,speed:320,alt:31000,bags:6,rate:2600,img:IMG.sky,desc:"A turboprop demo profile for short coastal and island sectors where smaller airfields matter.",features:["Short-strip profile","Six-seat demo layout","Large baggage door concept","Island-sector range"]},
 {id:"a8",name:"Aerion T-8 Highlands",cls:"Turboprop",seats:8,range:1500,speed:340,alt:33000,bags:8,rate:3100,img:IMG.window,desc:"A larger turboprop demo profile for regional routes into mountain and coastal airfields.",features:["Eight-seat demo layout","Pressurised cabin profile","Cargo-flex concept","Regional demo range"]}];

const CITIES=[
 {code:"LOS",city:"Lagos",country:"Nigeria",lat:6.58,lon:3.32,img:"https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",note:"West Africa gateway in this demo route list."},
 {code:"ABV",city:"Abuja",country:"Nigeria",lat:9.01,lon:7.26,img:IMG.sky,note:"Capital-city sector, short hop from Lagos in the demo network."},
 {code:"ACC",city:"Accra",country:"Ghana",lat:5.61,lon:-0.19,img:IMG.window,note:"Coastal West Africa demo destination."},
 {code:"LHR",city:"London",country:"United Kingdom",lat:51.47,lon:-0.45,img:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",note:"North Atlantic business capital in the demo network."},
 {code:"CDG",city:"Paris",country:"France",lat:49.01,lon:2.55,img:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",note:"Continental Europe demo destination."},
 {code:"GVA",city:"Geneva",country:"Switzerland",lat:46.24,lon:6.11,img:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80",note:"Alpine gateway in the demo route list."},
 {code:"DXB",city:"Dubai",country:"UAE",lat:25.25,lon:55.36,img:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",note:"Gulf hub in the demo network."},
 {code:"JFK",city:"New York",country:"United States",lat:40.64,lon:-73.78,img:"https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",note:"Transatlantic demo destination."},
 {code:"SIN",city:"Singapore",country:"Singapore",lat:1.36,lon:103.99,img:"https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",note:"Southeast Asia demo destination."},
 {code:"NCE",city:"Nice",country:"France",lat:43.67,lon:7.22,img:IMG.wing,note:"Riviera demo destination."}];

const ARTICLES=[
 {id:"reading-a-route-map",tag:"Operations",title:"Reading a route map like a flight planner",mins:5,img:IMG.wing,body:["A route map is a promise drawn in arcs. Each curve compresses wind, altitude, airspace and time into a single elegant line — but the planner behind it is reading far more than distance.","Great-circle distance is only the starting point. Planners layer in forecast winds, which can add or save the better part of an hour on a long sector, then check alternates, fuel policy and the arrival window that matters to the passengers.","This is a demo journal article written for the AERION portfolio concept. It describes general planning ideas and does not describe a real operator's procedures."]},
 {id:"choosing-cabin-class",tag:"Fleet Guide",title:"Light, midsize or heavy: choosing a cabin class",mins:6,img:IMG.cabin,body:["Cabin class is really a question about the shape of your day. Short sectors reward a light jet's agility; overnight ocean crossings ask for berthing, a proper galley and room to move.","Seat count is the least interesting number on the spec sheet. Range with reserves, baggage volume, cabin height and cruise speed decide whether a schedule is comfortable or merely possible.","Figures on this site are demo specifications for a portfolio concept, not the performance data of any real aircraft."]},
 {id:"the-quiet-hour",tag:"On Board",title:"The quiet hour: designing calm at 45,000 feet",mins:4,img:IMG.window,body:["Above the weather, the cabin becomes a room with a horizon. Lighting temperature, seat pitch and the rhythm of service matter more than any single luxury object.","Designers of calm cabins think in sequences: boarding without friction, a first drink at top of climb, light that follows the destination's clock rather than the departure's.","A demo article for this portfolio concept — an essay on cabin design principles, not a description of a real fleet."]},
 {id:"estimator-honesty",tag:"Charter",title:"Why our estimator shows a range, not a number",mins:4,img:IMG.terminal,body:["A single precise price for a flight that has not been planned yet would be false precision. Positioning, airport fees, crew duty and catering all move the final figure.","That is why the AERION demo estimator returns a range and labels itself clearly. In a production product, this is where a real quoting engine and operations team would take over.","Everything priced on this site is demo data for a Novelle Media portfolio concept. No booking or payment is taken here."]}];

function haversine(a,b){const R=6371,dLa=(b.lat-a.lat)*Math.PI/180,dLo=(b.lon-a.lon)*Math.PI/180;const h=Math.sin(dLa/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLo/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(h)))}
function cityByCode(c){return CITIES.find(x=>x.code===c)}
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}

/* chrome */
function initChrome(){
 const burger=$(".burger"),drawer=$(".drawer");
 if(burger&&drawer){const close=()=>{drawer.classList.remove("open");burger.setAttribute("aria-expanded","false")};
  burger.addEventListener("click",()=>{drawer.classList.add("open");burger.setAttribute("aria-expanded","true");$(".drawer-panel button",drawer).focus()});
  drawer.addEventListener("click",e=>{if(e.target===drawer||e.target.closest("[data-close]"))close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){close();$$(".modal.open").forEach(m=>m.classList.remove("open"))}})}
 const page=location.pathname.split("/").pop()||"index.html";
 $$("nav.main a,.drawer-panel a").forEach(a=>{if(a.getAttribute("href")===page)a.setAttribute("aria-current","page")});
 /* page transition */
 const fade=document.createElement("div");fade.id="pagefade";document.body.appendChild(fade);
 if(!reduced)$$("a[href$='.html'],a[href*='.html?']").forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();fade.style.opacity="1";setTimeout(()=>location.href=a.href,320)}));
 /* reveals + counters + route map */
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("inview");$$("[data-count]",en.target).forEach(runCounter);if(en.target.hasAttribute("data-count"))runCounter(en.target);io.unobserve(en.target)}}),{threshold:.18});
 $$(".reveal,.routemap,.counters").forEach(el=>io.observe(el));
 /* parallax */
 const heroBg=$(".hero-bg");
 if(heroBg&&!reduced)addEventListener("scroll",()=>{heroBg.style.transform=`translateY(${scrollY*.28}px)`},{passive:true});
 /* magnetic */
 if(!reduced&&matchMedia("(pointer:fine)").matches)$$(".magnetic").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener("mouseleave",()=>b.style.transform="")});
}
function runCounter(el){if(el._done)return;el._done=true;const end=+el.dataset.count;if(reduced){el.textContent=end.toLocaleString();return}
 const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1600);el.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}

/* carousel */
function initCarousel(root){if(!root)return;const track=$(".carousel-track",root),slides=$$(".slide",root);let i=0;
 const dots=$(".dots",root);slides.forEach((_,n)=>{const d=document.createElement("button");d.setAttribute("aria-label","Go to slide "+(n+1));d.setAttribute("aria-pressed",n===0?"true":"false");d.addEventListener("click",()=>go(n));dots.appendChild(d)});
 function go(n){i=(n+slides.length)%slides.length;track.style.transform=`translateX(-${i*100}%)`;$$("button",dots).forEach((d,k)=>d.setAttribute("aria-pressed",k===i?"true":"false"))}
 $("[data-prev]",root).addEventListener("click",()=>go(i-1));$("[data-next]",root).addEventListener("click",()=>go(i+1));
 if(!reduced)setInterval(()=>{if(!document.hidden)go(i+1)},6000)}

/* fleet */
function aircraftCard(a){return `<article class="card reveal inview"><div class="imgwrap"><img class="ph" src="${a.img}" alt="${a.name} — stock photograph of an aircraft for this demo fleet profile" loading="lazy"></div><div class="pad"><span class="tag">${a.cls} · Demo profile</span><h3>${a.name}</h3><p>${a.desc}</p><div class="specrow"><span>Seats<b>${a.seats}</b></span><span>Range (demo)<b>${a.range.toLocaleString()} nm</b></span><span>Cruise<b>Mach ${(a.speed/660).toFixed(2)}</b></span></div><p style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1.2rem"><a class="btn" href="aircraft.html?id=${a.id}">View aircraft</a><button class="btn ghost-dark" data-quick="${a.id}">Quick view</button></p></div></article>`}
function initFleet(){const grid=$("#fleetGrid");if(!grid)return;
 const q=$("#fq"),cls=$("#fcls"),seats=$("#fseats"),sort=$("#fsort"),count=$("#fleetCount");
 function render(){let list=AIRCRAFT.filter(a=>(!q.value||(a.name+a.cls).toLowerCase().includes(q.value.toLowerCase()))&&(!cls.value||a.cls===cls.value)&&(!seats.value||a.seats>=+seats.value));
  if(sort.value==="range")list.sort((a,b)=>b.range-a.range);if(sort.value==="seats")list.sort((a,b)=>b.seats-a.seats);if(sort.value==="rate")list.sort((a,b)=>a.rate-b.rate);
  grid.innerHTML=list.length?list.map(aircraftCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No demo aircraft match</h3><p>Try widening the seat or class filters.</p></div>`;
  count.textContent=list.length+" of "+AIRCRAFT.length+" demo fleet profiles shown";
  $$("[data-quick]",grid).forEach(b=>b.addEventListener("click",()=>quickView(b.dataset.quick)))}
 [q,cls,seats,sort].forEach(el=>el.addEventListener("input",render));render()}
function quickView(id){const a=AIRCRAFT.find(x=>x.id===id);const m=$("#quickModal");if(!a||!m)return;
 $("#quickBody").innerHTML=`<img src="${a.img}" alt="${a.name} stock photograph"><div style="padding:1.8rem"><span class="tag">${a.cls} · Demo profile</span><h3>${a.name}</h3><p>${a.desc}</p><div class="specrow"><span>Seats<b>${a.seats}</b></span><span>Range<b>${a.range.toLocaleString()} nm</b></span><span>Altitude<b>${a.alt.toLocaleString()} ft</b></span><span>Demo rate<b>${money(a.rate)}/hr</b></span></div><p style="margin-top:1.4rem;display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn" href="aircraft.html?id=${a.id}">Full detail</a><button class="btn ghost-dark" data-close-modal>Close</button></p></div>`;
 m.classList.add("open");$("[data-close-modal]",m).addEventListener("click",()=>m.classList.remove("open"));m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("open")})}

/* aircraft detail */
function initAircraft(){const root=$("#aircraftDetail");if(!root)return;
 const id=new URLSearchParams(location.search).get("id")||"a5";const a=AIRCRAFT.find(x=>x.id===id)||AIRCRAFT[0];
 document.title=a.name+" — AERION (Portfolio Concept)";
 const gallery=[a.img,IMG.cabin,IMG.window,IMG.wing].filter((v,i,arr)=>arr.indexOf(v)===i);
 root.innerHTML=`<div class="carousel" id="acCar"><div class="car-btns"><button data-prev aria-label="Previous photo">←</button><button data-next aria-label="Next photo">→</button></div><div class="carousel-track">${gallery.map((g,i)=>`<figure class="slide" style="margin:0"><img src="${g}" alt="${a.name} gallery stock photograph ${i+1}"><figcaption><span class="coord">${a.cls.toUpperCase()} · DEMO PROFILE</span><h2 style="margin:.2rem 0">${a.name}</h2></figcaption></figure>`).join("")}</div></div><div class="dots" aria-label="Gallery position"></div>
 <div class="split" style="margin-top:3rem;align-items:start"><div><p class="eyebrow">Demo specification</p><h2>Drawn for the sector, sized for the day.</h2><p class="lede">${a.desc}</p><ul class="hairlist">${a.features.map((f,i)=>`<li><span class="n">0${i+1}</span><span>${f}</span></li>`).join("")}</ul><p style="display:flex;gap:.7rem;flex-wrap:wrap"><a class="btn magnetic" href="charter.html?cls=${encodeURIComponent(a.cls)}">Estimate a charter</a><a class="btn ghost-dark" href="fleet.html">Back to fleet</a></p></div>
 <dl class="kv"><div><dt>Seats (demo)</dt><dd>${a.seats}</dd></div><div><dt>Range (demo)</dt><dd>${a.range.toLocaleString()} nm</dd></div><div><dt>Cruise (demo)</dt><dd>${a.speed} kt</dd></div><div><dt>Ceiling (demo)</dt><dd>${a.alt.toLocaleString()} ft</dd></div><div><dt>Baggage (demo)</dt><dd>${a.bags} cases</dd></div><div><dt>Demo hourly rate</dt><dd>${money(a.rate)}</dd></div></dl></div>
 <p class="notice" style="margin-top:2.5rem"><strong>Demo profile:</strong> ${a.name} is a fictional aircraft profile created for this Novelle Media portfolio concept. Figures are illustrative demo specifications, not a real aircraft's certified performance.</p>`;
 initCarousel($("#acCar"));initChromeExtras()}

/* estimator + request */
const CLASS_RATES={"Turboprop":2900,"Light Jet":4600,"Midsize Jet":6900,"Heavy Jet":10600};
function fillCities(sel,def){sel.innerHTML=CITIES.map(c=>`<option value="${c.code}"${c.code===def?" selected":""}>${c.city} (${c.code}) — ${c.country}</option>`).join("")}
function estimate(from,to,cls,pax,trip){const a=cityByCode(from),b=cityByCode(to);if(!a||!b||from===to)return null;
 const km=haversine(a,b),nm=Math.round(km*.54),hours=Math.max(.8,km/780+.6),legs=trip==="return"?2:1;
 const base=hours*CLASS_RATES[cls]*legs+1800*legs+(pax>8?900:0);
 return{km,nm,hours:+(hours*legs).toFixed(1),low:base*.9,high:base*1.18,legs}}
function initCharter(){const form=$("#charterForm");if(!form)return;
 const from=$("#from"),to=$("#to");fillCities(from,"LOS");fillCities(to,"LHR");
 const preCls=new URLSearchParams(location.search).get("cls");if(preCls&&CLASS_RATES[preCls])$("#cls").value=preCls;
 const fields={from,to,cls:$("#cls"),pax:$("#pax"),trip:$("#trip"),date:$("#date"),ret:$("#retdate"),name:$("#cname"),email:$("#cemail"),phone:$("#cphone"),notes:$("#notes")};
 fields.date.min=new Date().toISOString().slice(0,10);
 function sync(){const est=estimate(from.value,to.value,fields.cls.value,+fields.pax.value||1,fields.trip.value);
  $("#sumRoute").textContent=cityByCode(from.value).city+" → "+cityByCode(to.value).city+(fields.trip.value==="return"?" → "+cityByCode(from.value).city:"");
  $("#sumMeta").textContent=fields.cls.value+" · "+fields.pax.value+" passenger(s) · "+(fields.trip.value==="return"?"Return":"One-way");
  $("#sumDate").textContent=fields.date.value||"Date to choose";
  if(est){$("#sumDist").textContent=est.km.toLocaleString()+" km · "+est.nm.toLocaleString()+" nm · ~"+est.hours+" block hrs (demo)";
   $("#sumEst").textContent=money(est.low)+" – "+money(est.high)}
  else{$("#sumDist").textContent="Choose two different cities";$("#sumEst").textContent="—"}
  $("#retWrap").style.display=fields.trip.value==="return"?"":"none";return est}
 Object.values(fields).forEach(f=>f.addEventListener("input",sync));sync();
 $("#swap").addEventListener("click",()=>{[from.value,to.value]=[to.value,from.value];sync()});
 $("#saveRoute").addEventListener("click",()=>{const est=sync();if(!est)return toast("Choose two different cities first.");
  const saved=store.get("aerion_saved_routes");saved.unshift({id:Date.now(),from:from.value,to:to.value,cls:fields.cls.value,trip:fields.trip.value,low:Math.round(est.low),high:Math.round(est.high),km:est.km});store.set("aerion_saved_routes",saved);toast("Demo route saved to your dashboard (this browser only).")});
 /* steps */
 let step=1;const show=n=>{step=n;$$(".step").forEach((s,i)=>s.classList.toggle("on",i===n-1));$$(".steps span").forEach((s,i)=>s.classList.toggle("on",i<n));$("#stepLabel").textContent="Step "+n+" of 4"};
 function invalid(el,msg){el.setAttribute("aria-invalid","true");const e=el.parentElement.querySelector(".err");if(e){e.textContent=msg;e.classList.add("show")}el.focus();return false}
 function clearErr(el){el.removeAttribute("aria-invalid");const e=el.parentElement.querySelector(".err");if(e)e.classList.remove("show")}
 Object.values(fields).forEach(f=>f.addEventListener("input",()=>clearErr(f)));
 function validate(n){if(n===1){if(from.value===to.value)return invalid(to,"Departure and destination must differ.");if(+fields.pax.value<1||+fields.pax.value>14)return invalid(fields.pax,"Passengers must be between 1 and 14 for this demo.")}
  if(n===2){if(!fields.date.value)return invalid(fields.date,"Choose a departure date.");if(fields.trip.value==="return"&&(!fields.ret.value||fields.ret.value<fields.date.value))return invalid(fields.ret,"Return date must be on or after departure.")}
  if(n===3){if(fields.name.value.trim().length<2)return invalid(fields.name,"Please add your name.");if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email.value))return invalid(fields.email,"Please add a valid email address.");if(fields.phone.value.replace(/\D/g,"").length<7)return invalid(fields.phone,"Please add a contact phone number.")}
  return true}
 $$("[data-next-step]").forEach(b=>b.addEventListener("click",()=>{if(validate(step))show(Math.min(4,step+1))}));
 $$("[data-prev-step]").forEach(b=>b.addEventListener("click",()=>show(Math.max(1,step-1))));
 form.addEventListener("submit",e=>{e.preventDefault();if(!validate(1)||!validate(2)||!validate(3))return;
  const est=sync();const ref="AER-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const req={ref,from:from.value,to:to.value,cls:fields.cls.value,pax:+fields.pax.value,trip:fields.trip.value,date:fields.date.value,ret:fields.ret.value||"",name:fields.name.value.trim(),email:fields.email.value.trim(),phone:fields.phone.value.trim(),notes:fields.notes.value.trim(),low:Math.round(est.low),high:Math.round(est.high),km:est.km,status:"Demo request saved",created:new Date().toISOString()};
  const all=store.get("aerion_requests");all.unshift(req);store.set("aerion_requests",all);
  $("#confirmBox").innerHTML=`<p class="eyebrow">Request saved — demo only</p><h2>Reference ${ref}</h2><p>Your demo charter request for <strong>${cityByCode(req.from).city} → ${cityByCode(req.to).city}</strong> on ${req.date} is saved in this browser's localStorage. <strong>No payment was taken, no aircraft was booked, and nothing was sent to a real operator.</strong> Demo estimate range: ${money(req.low)} – ${money(req.high)}.</p><p style="display:flex;gap:.7rem;flex-wrap:wrap"><a class="btn" href="dashboard.html">View in dashboard</a><a class="btn ghost-dark" href="fleet.html">Browse fleet</a></p>`;
  $("#confirmBox").hidden=false;form.hidden=true;$("#confirmBox").scrollIntoView({behavior:reduced?"auto":"smooth"});toast("Demo request "+ref+" saved locally.")})}

/* routes */
function initRoutes(){const grid=$("#routeGrid");if(!grid)return;
 grid.innerHTML=CITIES.map(c=>`<article class="card reveal"><div class="imgwrap"><img class="ph" src="${c.img}" alt="${c.city}, ${c.country} — stock photograph" loading="lazy"></div><div class="pad"><span class="tag">${c.code} · ${Math.abs(c.lat).toFixed(2)}°${c.lat>=0?"N":"S"} ${Math.abs(c.lon).toFixed(2)}°${c.lon>=0?"E":"W"}</span><h3>${c.city}</h3><p>${c.note}</p><p class="coord" style="color:#3d7ca6">FROM LAGOS · ${haversine(cityByCode("LOS"),c).toLocaleString()} KM (DEMO)</p><p><a class="btn ghost-dark" href="charter.html">Estimate to ${c.city}</a></p></div></article>`).join("")}

/* membership */
function initMembership(){const btns=$$("[data-billing]");if(!btns.length)return;
 btns.forEach(b=>b.addEventListener("click",()=>{btns.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
  $$("[data-monthly]").forEach(el=>{const m=+el.dataset.monthly;el.textContent=b.dataset.billing==="annual"?money(m*10):money(m)});
  $$("[data-per]").forEach(el=>el.textContent=b.dataset.billing==="annual"?"/ year (demo, 2 months included)":"/ month (demo)")}))}

/* journal + article */
function initJournal(){const grid=$("#journalGrid");if(!grid)return;
 grid.innerHTML=ARTICLES.map(a=>`<article class="card reveal"><div class="imgwrap"><img class="ph" src="${a.img}" alt="Stock photograph for article: ${a.title}" loading="lazy"></div><div class="pad"><span class="tag">${a.tag} · ${a.mins} min read</span><h3>${a.title}</h3><p>${a.body[0].slice(0,130)}…</p><p><a class="btn ghost-dark" href="article.html?id=${a.id}">Read article</a></p></div></article>`).join("")}
function initArticle(){const root=$("#articleRoot");if(!root)return;
 const a=ARTICLES.find(x=>x.id===new URLSearchParams(location.search).get("id"))||ARTICLES[0];
 document.title=a.title+" — AERION Journal (Portfolio Concept)";
 root.innerHTML=`<p class="eyebrow">${a.tag} · ${a.mins} minute read · Demo article</p><h1 style="font-size:clamp(2.2rem,5vw,3.8rem)">${a.title}</h1><img src="${a.img}" alt="Stock photograph illustrating: ${a.title}" style="width:100%;height:440px;object-fit:cover;border-radius:24px;margin:2rem 0"><div class="article-body">${a.body.map(p=>`<p>${p}</p>`).join("")}<p><a class="btn ghost-dark" href="journal.html">Back to journal</a></p></div>`}

/* contact */
function initContact(){const form=$("#contactForm");if(!form)return;
 form.addEventListener("submit",e=>{e.preventDefault();
  const name=$("#name"),email=$("#email"),msg=$("#message");let ok=true;
  [[name,name.value.trim().length>=2,"Please add your name."],[email,/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value),"Please add a valid email."],[msg,msg.value.trim().length>=10,"Please write at least a sentence (10+ characters)."]].forEach(([el,valid,m])=>{const err=el.parentElement.querySelector(".err");el.setAttribute("aria-invalid",valid?"false":"true");if(err){err.textContent=m;err.classList.toggle("show",!valid)}if(!valid&&ok){el.focus();ok=false}});
  if(!ok)return;
  const all=store.get("aerion_enquiries");const ref="ENQ-"+Math.random().toString(36).slice(2,8).toUpperCase();
  all.unshift({ref,name:name.value.trim(),email:email.value.trim(),topic:$("#topic").value,message:msg.value.trim(),created:new Date().toISOString()});store.set("aerion_enquiries",all);
  $("#contactDone").innerHTML=`<h3>Enquiry ${ref} saved — demo only</h3><p>Stored in this browser's localStorage. Nothing was emailed or sent to a real company. See it any time on your <a href="dashboard.html">dashboard</a>.</p>`;
  $("#contactDone").hidden=false;form.reset();toast("Demo enquiry "+ref+" saved locally.")})}

/* dashboard */
function initDashboard(){const root=$("#dashRoot");if(!root)return;
 function render(){const reqs=store.get("aerion_requests"),enqs=store.get("aerion_enquiries"),routes=store.get("aerion_saved_routes");
  const empty=(t,p,href,cta)=>`<div class="empty"><h3>${t}</h3><p>${p}</p><p><a class="btn" href="${href}">${cta}</a></p></div>`;
  root.innerHTML=`
  <div class="counters" style="background:var(--line2);border-color:var(--line2);margin:0 0 3rem">
   <div class="counter" style="background:#fff"><b style="color:var(--ink)">${reqs.length}</b><span>Demo charter requests</span></div>
   <div class="counter" style="background:#fff"><b style="color:var(--ink)">${routes.length}</b><span>Saved demo routes</span></div>
   <div class="counter" style="background:#fff"><b style="color:var(--ink)">${enqs.length}</b><span>Demo enquiries</span></div>
   <div class="counter" style="background:#fff"><b style="color:var(--ink)">Local</b><span>Storage: this browser only</span></div></div>
  <h2>Charter requests</h2>${reqs.length?`<div style="overflow:auto"><table><thead><tr><th>Reference</th><th>Route</th><th>Date</th><th>Class / Pax</th><th>Demo estimate</th><th>Status</th><th></th></tr></thead><tbody>${reqs.map(r=>`<tr><td><strong>${r.ref}</strong></td><td>${cityByCode(r.from)?.city||r.from} → ${cityByCode(r.to)?.city||r.to}${r.trip==="return"?" (return)":""}</td><td>${r.date}${r.ret?" → "+r.ret:""}</td><td>${r.cls} · ${r.pax}</td><td>${money(r.low)} – ${money(r.high)}</td><td>${r.status}</td><td><button class="btn ghost-dark" data-cancel="${r.ref}">Cancel</button></td></tr>`).join("")}</tbody></table></div>`:empty("No charter requests yet","Run the demo estimator and submit a request — it will appear here, stored only in this browser.","charter.html","Start a demo request")}
  <h2 style="margin-top:3.5rem">Saved routes</h2>${routes.length?`<div class="grid g3">${routes.map(r=>`<article class="card"><div class="pad"><span class="tag">${r.from} → ${r.to} · Demo</span><h3>${cityByCode(r.from)?.city} to ${cityByCode(r.to)?.city}</h3><p>${r.km.toLocaleString()} km · ${r.cls} · ${r.trip}</p><p class="price" style="font-size:1.5rem">${money(r.low)} – ${money(r.high)}</p><button class="btn ghost-dark" data-delroute="${r.id}">Remove route</button></div></article>`).join("")}</div>`:empty("No saved routes","Save a route from the charter estimator and it will be pinned here.","charter.html","Open the estimator")}
  <h2 style="margin-top:3.5rem">Enquiries</h2>${enqs.length?`<div class="grid g2">${enqs.map(e=>`<article class="card"><div class="pad"><span class="tag">${e.ref} · ${e.topic}</span><h3>${e.name}</h3><p>${e.message}</p><p class="coord" style="color:#3d7ca6">${e.email}</p><button class="btn ghost-dark" data-delenq="${e.ref}">Delete enquiry</button></div></article>`).join("")}</div>`:empty("No enquiries yet","Messages from the contact form are saved here in this browser.","contact.html","Contact AERION (demo)")}
  ${(reqs.length||enqs.length||routes.length)?`<p style="margin-top:3rem"><button class="btn" id="clearAll">Clear all demo data</button></p>`:""}`;
  $$("[data-cancel]",root).forEach(b=>b.addEventListener("click",()=>{store.set("aerion_requests",store.get("aerion_requests").filter(r=>r.ref!==b.dataset.cancel));toast("Demo request cancelled and removed.");render()}));
  $$("[data-delroute]",root).forEach(b=>b.addEventListener("click",()=>{store.set("aerion_saved_routes",store.get("aerion_saved_routes").filter(r=>String(r.id)!==b.dataset.delroute));render()}));
  $$("[data-delenq]",root).forEach(b=>b.addEventListener("click",()=>{store.set("aerion_enquiries",store.get("aerion_enquiries").filter(e=>e.ref!==b.dataset.delenq));render()}));
  const clear=$("#clearAll",root);if(clear)clear.addEventListener("click",()=>{["aerion_requests","aerion_enquiries","aerion_saved_routes"].forEach(k=>localStorage.removeItem(k));toast("All AERION demo data cleared from this browser.");render()})}
 render()}

function initChromeExtras(){/* re-bind magnetic/reveal for dynamically injected content */
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("inview");io.unobserve(en.target)}}),{threshold:.15});
 $$(".reveal:not(.inview)").forEach(el=>io.observe(el))}

document.addEventListener("DOMContentLoaded",()=>{initChrome();initCarousel($("#homeCarousel"));initFleet();initAircraft();initCharter();initRoutes();initMembership();initJournal();initArticle();initContact();initDashboard();initChromeExtras();
 const y=$("#year");if(y)y.textContent=new Date().getFullYear()});
