/* MEDCARE — Novelle Media portfolio concept (demo only).
   All data is fictional demo data stored only in the visitor's browser (localStorage).
   No real doctors, diagnoses, prescriptions or payments. */
(function(){
"use strict";
var U=function(id,w){return "https://images.unsplash.com/"+id+"?w="+(w||900)+"&q=80&auto=format&fit=crop";};

var DOCTORS=[
 {id:"amara-osei",name:"Dr Amara Osei",specialty:"General Medicine",languages:["English","French"],modes:["video","chat"],fee:45,availability:"today",img:"photo-1559839734-2b71ea197ec2",alt:"Clinician in a white coat outdoors (demo stock photo)",focus:"Everyday illness, health checks and follow-up care",about:"Demo profile. Amara is a fictional general practitioner created for this portfolio concept. In a production platform this space would hold verified credentials, registration details and a real biography."},
 {id:"daniel-reyes",name:"Dr Daniel Reyes",specialty:"Cardiology",languages:["English","Spanish"],modes:["video"],fee:85,availability:"tomorrow",img:"photo-1622253692010-333f2da6031d",alt:"Clinician in blue scrubs with a stethoscope (demo stock photo)",focus:"Heart-health reviews and blood-pressure follow-up",about:"Demo profile. Daniel is a fictional cardiologist created for this portfolio concept. No real medical advice is offered anywhere on this site."},
 {id:"priya-nair",name:"Dr Priya Nair",specialty:"Dermatology",languages:["English"],modes:["video","chat"],fee:65,availability:"today",img:"photo-1594824476967-48c8b964273f",alt:"Clinician in teal scrubs (demo stock photo)",focus:"Skin concerns, rashes and photo-based reviews",about:"Demo profile. Priya is a fictional dermatologist created for this portfolio concept. Photo reviews here are illustrative only."},
 {id:"tomas-lindqvist",name:"Dr Tomas Lindqvist",specialty:"Mental Health",languages:["English","French"],modes:["video","chat"],fee:70,availability:"week",img:"photo-1612349317150-e413f6a5b16d",alt:"Clinician with a stethoscope (demo stock photo)",focus:"Stress, sleep and low-mood support conversations",about:"Demo profile. Tomas is a fictional mental-health clinician created for this portfolio concept. If you are in crisis, contact local emergency services or a crisis line."},
 {id:"sofia-marino",name:"Dr Sofia Marino",specialty:"Women's Health",languages:["English","Spanish","Portuguese"],modes:["video"],fee:75,availability:"tomorrow",img:"photo-1582750433449-648ed127bb54",alt:"Clinician smiling in a clinic (demo stock photo)",focus:"Cycle health, contraception and menopause reviews",about:"Demo profile. Sofia is a fictional women's-health doctor created for this portfolio concept."},
 {id:"james-okafor",name:"Dr James Okafor",specialty:"Pediatrics",languages:["English","French"],modes:["video","chat"],fee:55,availability:"today",img:"photo-1537368910025-700350fe46c7",alt:"Doctor examining a child with a parent nearby (demo stock photo)",focus:"Child health questions and parent guidance",about:"Demo profile. James is a fictional pediatrician created for this portfolio concept. For a seriously unwell child, seek urgent in-person care."},
 {id:"lena-haddad",name:"Dr Lena Haddad",specialty:"General Medicine",languages:["English","Arabic","French"],modes:["chat","video"],fee:40,availability:"week",img:"photo-1651008376811-b90baee60c1f",alt:"Clinician in scrubs (demo stock photo)",focus:"Prescription reviews and ongoing-condition check-ins",about:"Demo profile. Lena is a fictional general practitioner created for this portfolio concept."},
 {id:"marcus-chen",name:"Dr Marcus Chen",specialty:"Physiotherapy",languages:["English"],modes:["video"],fee:50,availability:"tomorrow",img:"photo-1579684385127-1ef15d508118",alt:"Clinician wearing a face mask (demo stock photo)",focus:"Movement, posture and recovery exercise plans",about:"Demo profile. Marcus is a fictional physiotherapist created for this portfolio concept."},
 {id:"nina-petrova",name:"Dr Nina Petrova",specialty:"Dermatology",languages:["English","Arabic"],modes:["chat"],fee:60,availability:"week",img:"photo-1550831107-1553da8c8464",alt:"Doctor consulting with a patient (demo stock photo)",focus:"Acne, eczema and long-term skin-care plans",about:"Demo profile. Nina is a fictional dermatologist created for this portfolio concept."}
];

var ARTICLES=[
 {id:"sleep-basics",title:"Sleep, simplified: a calmer evening routine",category:"Wellbeing",read:"5 min read",img:"photo-1506126613408-eca07ce68773",alt:"Person meditating at sunset (stock photo)",excerpt:"Small, repeatable evening habits that help your body wind down — no gadgets required.",body:["Good sleep rarely comes from one big change. It usually comes from a short, repeatable wind-down that tells your body the day is ending: dimmer light, a shower, the same few quiet minutes in the same order.","Try anchoring your wake-up time first, even on weekends, and keep the last hour before bed screen-light where you can. If you are still awake after about twenty minutes, get up, do something calm in low light, and return when you feel sleepy.","This article is general information for a portfolio demo, not medical advice. Persistent sleep problems are worth discussing with a qualified clinician."]},
 {id:"heart-checks",title:"What a routine heart-health check actually covers",category:"Heart Health",read:"6 min read",img:"photo-1505751172876-fa1923c5c528",alt:"Stethoscope resting on a heart shape (stock photo)",excerpt:"Blood pressure, cholesterol, family history — what each number means and why it matters.",body:["A routine heart-health review typically looks at blood pressure, cholesterol, blood sugar, smoking status, activity levels and family history together, rather than treating any single number in isolation.","Telehealth can be a convenient first step for reviewing results and habits, while measurements and tests still happen with validated devices or in person where needed.","This article is general information for a portfolio demo, not medical advice or a diagnosis. Chest pain or severe breathlessness needs urgent emergency care."]},
 {id:"skin-photo",title:"Taking a clear photo for a skin review",category:"Skin",read:"4 min read",img:"photo-1576091160399-112ba8d25d1d",alt:"Clinician reviewing information on a tablet (stock photo)",excerpt:"Lighting, distance and focus tips that help a clinician see what you see.",body:["Natural light beats flash. Stand near a window, tap to focus on the area, and take one close image plus one from further away so location and scale are clear.","Avoid filters and beauty modes, and note when the change first appeared and whether it itches, hurts or has changed. That context matters as much as the image.","This article is general information for a portfolio demo. A changing mole or a rapidly spreading rash should be assessed promptly in person."]},
 {id:"move-more",title:"The ten-minute movement rule for busy days",category:"Movement",read:"4 min read",img:"photo-1476480862126-209bfaa8edc8",alt:"Person running at sunrise (stock photo)",excerpt:"Short bouts of movement add up. Here is how to fit them into a real schedule.",body:["You do not need an hour. A brisk ten-minute walk after a meal, stairs instead of the lift, or a short mobility break between meetings all count toward an active day.","Stack movement onto habits you already have: calls while walking, a stretch while the kettle boils, a lap of the block after lunch.","This article is general information for a portfolio demo, not a personal exercise prescription. Stop and seek advice if exercise causes pain or dizziness."]},
 {id:"balanced-plate",title:"Building a balanced plate without the maths",category:"Nutrition",read:"5 min read",img:"photo-1512621776951-a57141f2eefd",alt:"Colourful bowls of vegetables and grains (stock photo)",excerpt:"Half vegetables, a palm of protein, a fist of grains — a visual guide that travels well.",body:["A simple visual split works in most kitchens: fill half the plate with vegetables or salad, a quarter with protein, and a quarter with whole grains or starchy vegetables.","Add flavour with herbs, citrus and good oils rather than relying on salt and sugar, and keep water as the default drink.","This article is general information for a portfolio demo, not personalised nutrition advice."]},
 {id:"video-visit",title:"Your first video visit: what to prepare",category:"Telehealth",read:"4 min read",img:"photo-1576091160550-2173dba999ef",alt:"Stethoscope beside a laptop during a telehealth session (stock photo)",excerpt:"A quiet room, your medication list and three questions — the five-minute prep that helps.",body:["Choose a quiet, private, well-lit space and test your camera and microphone a few minutes early. Headphones help both privacy and clarity.","Have a list of current medications, allergies and recent test results to hand, and write down your top three questions so nothing important is forgotten.","This article describes how a production telehealth visit might work. MEDCARE here is a portfolio demo — no real consultations take place."]
 }
];

/* ---------- pure logic (unit-tested in Node) ---------- */
function hashStr(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h);}
var SLOT_TIMES=["09:00","09:40","10:20","11:00","11:40","13:00","13:40","14:20","15:00","15:40","16:20","17:00"];
function slotsFor(doctorId,dateISO){
  return SLOT_TIMES.map(function(t){
    var taken=hashStr(doctorId+"|"+dateISO+"|"+t)%5===0; /* deterministic demo availability */
    return {time:t,taken:taken};
  });
}
function nextAvailable(doctorId,fromISO){
  var base=fromISO?new Date(fromISO+"T12:00:00"):new Date();
  for(var d=0;d<14;d++){
    var dt=new Date(base);dt.setDate(base.getDate()+d);
    var iso=dt.toISOString().slice(0,10);
    var free=slotsFor(doctorId,iso).filter(function(s){return !s.taken;});
    if(free.length)return {date:iso,time:free[0].time};
  }
  return null;
}
function filterDoctors(list,f){
  f=f||{};
  var out=list.filter(function(d){
    if(f.query){var q=f.query.toLowerCase();var hay=(d.name+" "+d.specialty+" "+d.focus).toLowerCase();if(hay.indexOf(q)===-1)return false;}
    if(f.specialty&&f.specialty!=="all"&&d.specialty!==f.specialty)return false;
    if(f.language&&f.language!=="all"&&d.languages.indexOf(f.language)===-1)return false;
    if(f.availability&&f.availability!=="all"&&d.availability!==f.availability)return false;
    if(f.mode&&f.mode!=="all"&&d.modes.indexOf(f.mode)===-1)return false;
    if(f.favouritesOnly&&(!f.favourites||f.favourites.indexOf(d.id)===-1))return false;
    return true;
  });
  if(f.sort==="fee-asc")out.sort(function(a,b){return a.fee-b.fee;});
  else if(f.sort==="fee-desc")out.sort(function(a,b){return b.fee-a.fee;});
  else if(f.sort==="name")out.sort(function(a,b){return a.name.localeCompare(b.name);});
  else if(f.sort==="soonest"){var rank={today:0,tomorrow:1,week:2};out.sort(function(a,b){return rank[a.availability]-rank[b.availability]||a.fee-b.fee;});}
  return out;
}
function generateReference(seed){
  var chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",h=hashStr(String(seed)),out="";
  for(var i=0;i<6;i++){out+=chars[h%chars.length];h=Math.floor(h/chars.length)+hashStr(seed+i)%997;}
  return "MC-"+out;
}
var INTAKE_MAP={skin:"Dermatology",heart:"Cardiology",mood:"Mental Health",child:"Pediatrics",womens:"Women's Health",movement:"Physiotherapy",general:"General Medicine"};
function intakeResult(a){
  a=a||{};
  var specialty=INTAKE_MAP[a.area]||"General Medicine";
  var urgency="routine",guidance="A routine appointment in the next few days is a reasonable next step for many non-urgent concerns.";
  if(a.redFlag==="yes"){urgency="emergency";guidance="Seek urgent emergency care now — call your local emergency number or go to your nearest emergency department. Do not wait for an online appointment.";}
  else if(a.severity==="severe"||a.duration==="sudden"){urgency="urgent";guidance="Consider same-day urgent care or speaking to a clinician today, especially if symptoms are worsening.";}
  else if(a.severity==="moderate"||a.duration==="weeks"){urgency="soon";guidance="Book an appointment within the next day or two and monitor symptoms in the meantime.";}
  return {specialty:specialty,urgency:urgency,guidance:guidance,disclaimer:"This guided intake is a demo only. It is not a diagnosis and does not replace medical advice. For emergencies, seek urgent care immediately."};
}
function validatePatient(p){
  p=p||{};var e={};
  if(!p.name||p.name.trim().length<2)e.name="Please enter the patient's full name.";
  if(!p.email||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email.trim()))e.email="Please enter a valid email address.";
  if(!p.phone||p.phone.replace(/[\s()+-]/g,"").length<7)e.phone="Please enter a valid phone number.";
  if(!p.reason||p.reason.trim().length<4)e.reason="Please add a short reason for the visit.";
  if(!p.consent)e.consent="Please confirm you understand this is a demo booking.";
  return e;
}
function validateContact(c){
  c=c||{};var e={};
  if(!c.name||c.name.trim().length<2)e.name="Please enter your name.";
  if(!c.email||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim()))e.email="Please enter a valid email address.";
  if(!c.topic)e.topic="Please choose a topic.";
  if(!c.message||c.message.trim().length<10)e.message="Please write a message of at least 10 characters.";
  return e;
}
function validateMessage(m){
  m=m||{};var e={};
  if(!m.doctorId)e.doctorId="Please choose who this demo message is for.";
  if(!m.subject||m.subject.trim().length<3)e.subject="Please add a subject.";
  if(!m.body||m.body.trim().length<10)e.body="Please write at least 10 characters.";
  return e;
}
var api={DOCTORS:DOCTORS,ARTICLES:ARTICLES,SLOT_TIMES:SLOT_TIMES,slotsFor:slotsFor,nextAvailable:nextAvailable,filterDoctors:filterDoctors,generateReference:generateReference,intakeResult:intakeResult,validatePatient:validatePatient,validateContact:validateContact,validateMessage:validateMessage,hashStr:hashStr};
if(typeof module!=="undefined"&&module.exports){module.exports=api;}
if(typeof document==="undefined")return;

/* ---------- browser helpers ---------- */
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function store(key,fallback){try{var v=localStorage.getItem(key);return v?JSON.parse(v):fallback;}catch(e){return fallback;}}
function save(key,v){try{localStorage.setItem(key,JSON.stringify(v));}catch(e){}}
function doctorById(id){return DOCTORS.filter(function(d){return d.id===id;})[0]||null;}
function fmtDate(iso){var d=new Date(iso+"T12:00:00");return d.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"});}
function availLabel(a){return a==="today"?"Available today (demo)":a==="tomorrow"?"Available tomorrow (demo)":"Available this week (demo)";}
var toastTimer=null;
function toast(msg){var t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},3400);}
function openModal(id){var m=$("#"+id);if(m){m.classList.add("open");var f=m.querySelector("button,input,select,textarea");if(f)f.focus();}}
function closeModal(m){if(m)m.classList.remove("open");}
$$(".modal").forEach(function(m){
  m.addEventListener("click",function(e){if(e.target.classList.contains("scrim")||e.target.closest("[data-close-modal]"))closeModal(m);});
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){$$(".modal.open").forEach(closeModal);closeDrawer();}});

/* header compact + drawer */
var header=$("header.site");
if(header){var onScroll=function(){header.classList.toggle("compact",window.scrollY>40);};window.addEventListener("scroll",onScroll,{passive:true});onScroll();}
var drawer=$("#drawer"),burger=$("#burger");
function closeDrawer(){if(drawer){drawer.classList.remove("open");if(burger)burger.setAttribute("aria-expanded","false");}}
if(burger&&drawer){
  burger.addEventListener("click",function(){drawer.classList.add("open");burger.setAttribute("aria-expanded","true");});
  drawer.addEventListener("click",function(e){if(e.target.classList.contains("scrim")||e.target.closest("[data-close-drawer]")||e.target.closest("a"))closeDrawer();});
}
/* reveal */
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver" in window&&!reduced){
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});},{threshold:.12});
  $$(".reveal").forEach(function(el){io.observe(el);});
}else{$$(".reveal").forEach(function(el){el.classList.add("in");});}

/* favourites */
function favourites(){return store("medcare_favourites",[]);}
function isFav(id){return favourites().indexOf(id)>-1;}
function toggleFav(id){
  var f=favourites(),i=f.indexOf(id);
  if(i>-1){f.splice(i,1);toast("Removed from favourites (saved in this browser).");}
  else{f.push(id);toast("Saved to favourites in this browser.");}
  save("medcare_favourites",f);
  $$('[data-fav="'+id+'"]').forEach(function(b){b.setAttribute("aria-pressed",String(isFav(id)));b.setAttribute("aria-label",(isFav(id)?"Remove ":"Save ")+(doctorById(id)?doctorById(id).name:id)+(isFav(id)?" from":" to")+" favourites");});
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-fav]");if(b){e.preventDefault();toggleFav(b.getAttribute("data-fav"));}
});
var HEART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9C.4 8.9 2.2 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.3 5 18.3 5 21.8 5 23.6 8.9 22 12c-2.5 4.4-10 9-10 9z" transform="scale(.92) translate(1,0)"/></svg>';
function doctorCard(d){
  var next=nextAvailable(d.id);
  return '<article class="card reveal in"><div class="thumb"><img src="'+U(d.img,800)+'" alt="'+esc(d.alt)+'" loading="lazy">'
   +'<button type="button" class="fav-btn" data-fav="'+d.id+'" aria-pressed="'+isFav(d.id)+'" aria-label="'+(isFav(d.id)?"Remove ":"Save ")+esc(d.name)+(isFav(d.id)?" from":" to")+' favourites">'+HEART+'</button></div>'
   +'<div class="body"><span class="badge">'+esc(d.specialty)+' · Demo doctor</span><h3>'+esc(d.name)+'</h3>'
   +'<p class="meta-line">'+esc(d.focus)+'</p>'
   +'<p class="meta-line">'+esc(d.languages.join(" · "))+' · '+esc(d.modes.map(function(m){return m==="video"?"Video":"Chat";}).join(" & "))+'</p>'
   +'<p class="meta-line"><strong style="color:var(--ink)">$'+d.fee+'</strong> demo consultation fee · '+(next?("Next demo slot "+fmtDate(next.date)+" "+next.time):"No demo slots")+'</p></div>'
   +'<div class="foot"><a class="btn ghost small-btn" href="doctor.html?id='+d.id+'">View profile</a><a class="btn small-btn" href="booking.html?doctor='+d.id+'">Book demo visit</a></div></article>';
}

/* ---------- home: featured doctors + carousel + care path ---------- */
var featured=$("#featured-doctors");
if(featured){featured.innerHTML=DOCTORS.slice(0,3).map(doctorCard).join("");}
var homeArticles=$("#home-articles");
if(homeArticles){homeArticles.innerHTML=ARTICLES.slice(0,3).map(articleCard).join("");}

var track=$("#carousel-track");
if(track){
  var slides=$$(".slide",track),idx=0,dotsWrap=$("#carousel-dots");
  slides.forEach(function(_,i){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Go to slide "+(i+1));b.addEventListener("click",function(){go(i);});dotsWrap.appendChild(b);});
  var dots=$$("button",dotsWrap);
  function go(i){idx=(i+slides.length)%slides.length;track.style.transform="translateX(-"+(idx*100)+"%)";dots.forEach(function(d,j){d.setAttribute("aria-current",String(j===idx));});}
  $("#car-prev").addEventListener("click",function(){go(idx-1);});
  $("#car-next").addEventListener("click",function(){go(idx+1);});
  track.setAttribute("tabindex","0");track.setAttribute("aria-label","Care highlights carousel. Use left and right arrow keys.");
  track.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")go(idx-1);if(e.key==="ArrowRight")go(idx+1);});
  var startX=null,dx=0;
  track.addEventListener("pointerdown",function(e){startX=e.clientX;dx=0;track.classList.add("dragging");});
  track.addEventListener("pointermove",function(e){if(startX===null)return;dx=e.clientX-startX;track.style.transform="translateX(calc(-"+(idx*100)+"% + "+dx+"px))";});
  function endDrag(){if(startX===null)return;track.classList.remove("dragging");if(dx<-60)go(idx+1);else if(dx>60)go(idx-1);else go(idx);startX=null;}
  track.addEventListener("pointerup",endDrag);track.addEventListener("pointercancel",endDrag);
  go(0);
}
/* signature: scroll-scrubbed care path */
var careTrack=$("#carepath-track");
if(careTrack&&!reduced&&window.innerWidth>600){
  var fill=$("#carepath-fill"),steps=$$(".care-step");
  var scrub=function(){
    var r=careTrack.getBoundingClientRect(),total=careTrack.offsetHeight-window.innerHeight;
    var p=Math.min(1,Math.max(0,-r.top/Math.max(total,1)));
    if(fill)fill.style.transform="scaleX("+p+")";
    steps.forEach(function(s,i){s.classList.toggle("active",p>=(i/(steps.length))*.92);});
  };
  window.addEventListener("scroll",scrub,{passive:true});window.addEventListener("resize",scrub);scrub();
}else{$$(".care-step").forEach(function(s){s.classList.add("active");});var f=$("#carepath-fill");if(f)f.style.transform="scaleX(1)";}

/* ---------- doctors page ---------- */
var doctorGrid=$("#doctor-grid");
if(doctorGrid){
  var specSel=$("#f-specialty"),langSel=$("#f-language");
  Array.from(new Set(DOCTORS.map(function(d){return d.specialty;}))).sort().forEach(function(s){specSel.insertAdjacentHTML("beforeend",'<option>'+esc(s)+"</option>");});
  Array.from(new Set(DOCTORS.reduce(function(a,d){return a.concat(d.languages);},[]))).sort().forEach(function(s){langSel.insertAdjacentHTML("beforeend",'<option>'+esc(s)+"</option>");});
  var mode="all",favOnly=false;
  function renderDoctors(){
    var list=filterDoctors(DOCTORS,{query:$("#f-query").value,specialty:specSel.value,language:langSel.value,availability:$("#f-availability").value,mode:mode,sort:$("#f-sort").value,favouritesOnly:favOnly,favourites:favourites()});
    $("#doctor-count").textContent=list.length+" demo doctor"+(list.length===1?"":"s")+" found";
    doctorGrid.innerHTML=list.length?list.map(doctorCard).join(""):'<div class="empty" style="grid-column:1/-1"><div class="glyph" aria-hidden="true">◎</div><h3>No demo doctors match</h3><p class="small">Try widening the filters — this is a small fictional demo directory.</p><button type="button" class="btn ghost small-btn" id="clear-filters">Clear all filters</button></div>';
    var cf=$("#clear-filters");if(cf)cf.addEventListener("click",function(){$("#f-query").value="";specSel.value="all";langSel.value="all";$("#f-availability").value="all";$("#f-sort").value="soonest";mode="all";favOnly=false;$$("[data-mode]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-mode")==="all"));});$("#fav-toggle").setAttribute("aria-pressed","false");renderDoctors();});
  }
  doctorGrid.innerHTML='<div class="skeleton" aria-hidden="true"></div><div class="skeleton" aria-hidden="true"></div><div class="skeleton" aria-hidden="true"></div>';
  setTimeout(renderDoctors,reduced?0:380);
  ["f-query","f-specialty","f-language","f-availability","f-sort"].forEach(function(id){$("#"+id).addEventListener("input",renderDoctors);$("#"+id).addEventListener("change",renderDoctors);});
  $$("[data-mode]").forEach(function(b){b.addEventListener("click",function(){mode=b.getAttribute("data-mode");$$("[data-mode]").forEach(function(x){x.setAttribute("aria-pressed",String(x===b));});renderDoctors();});});
  $("#fav-toggle").addEventListener("click",function(){favOnly=!favOnly;this.setAttribute("aria-pressed",String(favOnly));renderDoctors();});
}

/* ---------- doctor detail ---------- */
var detail=$("#doctor-detail");
if(detail){
  var id=new URLSearchParams(location.search).get("id")||DOCTORS[0].id;
  var d=doctorById(id)||DOCTORS[0];
  document.title=d.name+" — "+d.specialty+" (demo) | MEDCARE";
  var next=nextAvailable(d.id);
  var todayISO=new Date().toISOString().slice(0,10);
  var slots=slotsFor(d.id,todayISO).slice(0,8);
  detail.innerHTML=
   '<div class="detail-media"><img src="'+U(d.img,1000)+'" alt="'+esc(d.alt)+'"></div>'
   +'<div style="display:grid;gap:22px;align-content:start"><div style="display:grid;gap:12px;justify-items:start">'
   +'<span class="badge">'+esc(d.specialty)+' · Fictional demo doctor</span><h1 style="font-size:clamp(2rem,4vw,3rem)">'+esc(d.name)+'</h1>'
   +'<p class="lede">'+esc(d.focus)+'.</p></div>'
   +'<div class="kv"><div><b>$'+d.fee+'</b><span>Demo consultation fee</span></div>'
   +'<div><b>'+esc(d.modes.map(function(m){return m==="video"?"Video":"Chat";}).join(" & "))+'</b><span>Visit format (demo)</span></div>'
   +'<div><b>'+esc(d.languages.join(", "))+'</b><span>Languages (demo)</span></div>'
   +'<div><b>'+(next?fmtDate(next.date):"—")+'</b><span>Next demo availability'+(next?" at "+next.time:"")+'</span></div></div>'
   +'<div class="panel" style="display:grid;gap:10px"><h3>About this demo profile</h3><p class="meta-line" style="font-size:.98rem">'+esc(d.about)+'</p>'
   +'<p class="small">No credentials, ratings or patient reviews are shown, because this doctor is fictional. A production platform would display verified registration and qualifications here.</p></div>'
   +'<div><h3 style="margin-bottom:12px">Demo slots today</h3><div class="slot-grid">'
   +slots.map(function(s){return '<span class="slot" aria-disabled="'+s.taken+'" style="'+(s.taken?"opacity:.38;text-decoration:line-through":"")+'">'+s.time+(s.taken?" · taken":"")+"</span>";}).join("")
   +'</div><p class="small" style="margin-top:10px">Deterministic demo availability — taken slots are disabled in booking.</p></div>'
   +'<div class="actions" style="margin-top:0"><a class="btn" href="booking.html?doctor='+d.id+'">Book a demo visit</a>'
   +'<button type="button" class="btn ghost" data-fav="'+d.id+'" aria-pressed="'+isFav(d.id)+'">♡ Favourite</button>'
   +'<a class="btn ghost" href="messages.html?doctor='+d.id+'">Message (demo)</a></div></div>';
}

/* ---------- booking ---------- */
var bookingRoot=$("#booking-root");
if(bookingRoot){
  var params=new URLSearchParams(location.search);
  var state={step:1,doctorId:params.get("doctor")&&doctorById(params.get("doctor"))?params.get("doctor"):null,date:null,time:null,mode:"video",patient:{}};
  var dates=[];for(var i=0;i<7;i++){var dt=new Date();dt.setDate(dt.getDate()+i);dates.push(dt.toISOString().slice(0,10));}
  state.date=dates[0];
  function bookedSlots(doctorId,dateISO,excludeRef){
    return store("medcare_appointments",[]).filter(function(a){return a.doctorId===doctorId&&a.date===dateISO&&a.ref!==excludeRef;}).map(function(a){return a.time;});
  }
  function summaryHTML(){
    var d=state.doctorId?doctorById(state.doctorId):null;
    return '<h3>Visit summary</h3><p class="small" style="margin-top:6px">Demo booking — nothing is charged and no real appointment is made.</p><dl>'
     +'<div class="row"><dt>Doctor</dt><dd>'+(d?esc(d.name):"Not chosen")+'</dd></div>'
     +'<div class="row"><dt>Specialty</dt><dd>'+(d?esc(d.specialty):"—")+'</dd></div>'
     +'<div class="row"><dt>Date</dt><dd>'+(state.date?fmtDate(state.date):"—")+'</dd></div>'
     +'<div class="row"><dt>Time</dt><dd>'+(state.time||"Not chosen")+'</dd></div>'
     +'<div class="row"><dt>Format</dt><dd>'+(state.mode==="video"?"Video visit":"Chat visit")+'</dd></div>'
     +'<div class="row"><dt>Demo fee</dt><dd>'+(d?"$"+d.fee+" (demo)":"—")+'</dd></div></dl>';
  }
  function renderBooking(){
    $$(".steps-bar div").forEach(function(el,i){el.className=i+1<state.step?"done":(i+1===state.step?"current":"");});
    $("#booking-summary").innerHTML=summaryHTML();
    var body=$("#booking-body"),html="";
    if(state.step===1){
      html='<h2 style="font-size:1.5rem;margin-bottom:8px">Choose a demo doctor</h2><p class="small" style="margin-bottom:20px">All nine profiles are fictional and labelled as demo.</p><div class="option-grid" role="group" aria-label="Choose a doctor">'
       +DOCTORS.map(function(d){return '<button type="button" class="radio-card" data-pick-doctor="'+d.id+'" aria-pressed="'+(state.doctorId===d.id)+'"><img src="'+U(d.img,200)+'" alt=""><span style="flex:1"><strong>'+esc(d.name)+'</strong><br><span class="small">'+esc(d.specialty)+' · '+esc(d.languages.join(", "))+' · $'+d.fee+' demo fee</span></span><span class="badge neutral">'+esc(availLabel(d.availability).replace(" (demo)",""))+'</span></button>';}).join("")
       +'</div><div class="actions"><button type="button" class="btn" id="bk-next" '+(state.doctorId?"":"disabled")+'>Continue to date &amp; time</button></div>';
    }else if(state.step===2){
      var taken=bookedSlots(state.doctorId,state.date);
      html='<h2 style="font-size:1.5rem;margin-bottom:8px">Pick a date and time</h2><p class="small" style="margin-bottom:20px">Demo availability is deterministic; taken slots are disabled. Your own saved demo bookings also block their slot.</p>'
       +'<div class="date-row" role="group" aria-label="Choose a date">'+dates.map(function(iso){var d=new Date(iso+"T12:00:00");return '<button type="button" class="date-btn" data-pick-date="'+iso+'" aria-pressed="'+(state.date===iso)+'"><span>'+d.toLocaleDateString(undefined,{weekday:"short"})+'</span><b>'+d.toLocaleDateString(undefined,{day:"numeric",month:"short"})+'</b></button>';}).join("")+'</div>'
       +'<h3 style="margin:26px 0 12px">Available demo slots — '+fmtDate(state.date)+'</h3><div class="slot-grid" role="group" aria-label="Choose a time">'
       +slotsFor(state.doctorId,state.date).map(function(s){var dis=s.taken||taken.indexOf(s.time)>-1;return '<button type="button" class="slot" data-pick-time="'+s.time+'" aria-pressed="'+(state.time===s.time)+'" '+(dis?"disabled":"")+'>'+s.time+(dis?" · taken":"")+'</button>';}).join("")+'</div>'
       +'<h3 style="margin:26px 0 12px">Visit format</h3><div class="chip-row">'
       +doctorById(state.doctorId).modes.map(function(m){return '<button type="button" class="chip" data-pick-mode="'+m+'" aria-pressed="'+(state.mode===m)+'">'+(m==="video"?"Video visit":"Chat visit")+'</button>';}).join("")+'</div>'
       +'<div class="actions"><button type="button" class="btn ghost" id="bk-back">Back</button><button type="button" class="btn" id="bk-next" '+(state.time?"":"disabled")+'>Continue to your details</button></div>';
    }else if(state.step===3){
      var p=state.patient;
      html='<h2 style="font-size:1.5rem;margin-bottom:8px">Patient details</h2><p class="small" style="margin-bottom:20px">Saved only in this browser (localStorage) for the demo dashboard. Never sent anywhere.</p>'
       +'<form id="patient-form" novalidate><div class="form-grid">'
       +'<label>Full name<input name="name" autocomplete="name" value="'+esc(p.name||"")+'"><span class="field-error" data-err="name"></span></label>'
       +'<label>Email<input name="email" type="email" autocomplete="email" value="'+esc(p.email||"")+'"><span class="field-error" data-err="email"></span></label>'
       +'<label>Phone<input name="phone" type="tel" autocomplete="tel" value="'+esc(p.phone||"")+'"><span class="field-error" data-err="phone"></span></label>'
       +'<label>Reason for visit<input name="reason" placeholder="e.g. Persistent cough review" value="'+esc(p.reason||"")+'"><span class="field-error" data-err="reason"></span></label>'
       +'<label class="full" style="display:flex;gap:12px;align-items:flex-start;font-weight:550"><input type="checkbox" name="consent" style="width:auto;margin-top:4px" '+(p.consent?"checked":"")+'> I understand this is a portfolio demo — no real appointment, diagnosis or payment will happen.<span class="field-error" data-err="consent"></span></label>'
       +'</div><div class="actions"><button type="button" class="btn ghost" id="bk-back">Back</button><button type="submit" class="btn">Review demo booking</button></div></form>';
    }else if(state.step===4){
      var d=doctorById(state.doctorId);
      html='<h2 style="font-size:1.5rem;margin-bottom:8px">Review and confirm</h2><p class="small" style="margin-bottom:20px">Check the details, then confirm to generate your demo reference.</p>'
       +'<div class="panel" style="box-shadow:none"><dl style="margin:0;display:grid">'
       +[["Doctor",d.name+" — "+d.specialty+" (demo)"],["When",fmtDate(state.date)+" at "+state.time],["Format",state.mode==="video"?"Video visit":"Chat visit"],["Patient",state.patient.name],["Contact",state.patient.email+" · "+state.patient.phone],["Reason",state.patient.reason],["Demo fee","$"+d.fee+" — not charged"]].map(function(r){return '<div class="row" style="display:flex;justify-content:space-between;gap:18px;padding:12px 0;border-top:1px solid var(--line)"><dt style="color:var(--muted)">'+r[0]+'</dt><dd style="margin:0;font-weight:650;text-align:right">'+esc(r[1])+'</dd></div>';}).join("")
       +'</dl></div><div class="actions"><button type="button" class="btn ghost" id="bk-back">Back</button><button type="button" class="btn" id="bk-confirm">Confirm demo booking</button></div>';
    }else{
      html='<div class="empty" style="border-style:solid"><div class="glyph" aria-hidden="true">✓</div><h2 style="font-size:1.6rem">Demo visit booked</h2>'
       +'<p class="small" style="max-width:46ch">Your reference is <span class="ref">'+esc(state.ref)+'</span>. This appointment exists only in this browser — no real doctor has been notified.</p>'
       +'<div class="actions" style="justify-content:center;margin-top:8px"><a class="btn" href="dashboard.html">View in dashboard</a><a class="btn ghost" href="booking.html">Book another demo visit</a></div></div>';
    }
    body.innerHTML=html;
    $$("[data-pick-doctor]",body).forEach(function(b){b.addEventListener("click",function(){state.doctorId=b.getAttribute("data-pick-doctor");state.time=null;var d=doctorById(state.doctorId);if(d.modes.indexOf(state.mode)===-1)state.mode=d.modes[0];renderBooking();});});
    $$("[data-pick-date]",body).forEach(function(b){b.addEventListener("click",function(){state.date=b.getAttribute("data-pick-date");state.time=null;renderBooking();});});
    $$("[data-pick-time]",body).forEach(function(b){b.addEventListener("click",function(){state.time=b.getAttribute("data-pick-time");renderBooking();});});
    $$("[data-pick-mode]",body).forEach(function(b){b.addEventListener("click",function(){state.mode=b.getAttribute("data-pick-mode");renderBooking();});});
    var nx=$("#bk-next",body);if(nx)nx.addEventListener("click",function(){state.step++;renderBooking();window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});});
    var bk=$("#bk-back",body);if(bk)bk.addEventListener("click",function(){state.step--;renderBooking();});
    var form=$("#patient-form",body);
    if(form)form.addEventListener("submit",function(e){
      e.preventDefault();
      var fd=new FormData(form);
      state.patient={name:fd.get("name"),email:fd.get("email"),phone:fd.get("phone"),reason:fd.get("reason"),consent:!!fd.get("consent")};
      var errs=validatePatient(state.patient);
      $$("[data-err]",form).forEach(function(el){el.textContent=errs[el.getAttribute("data-err")]||"";});
      if(Object.keys(errs).length){toast("Please fix the highlighted fields.");return;}
      state.step=4;renderBooking();
    });
    var cf=$("#bk-confirm",body);
    if(cf)cf.addEventListener("click",function(){
      /* re-check slot at confirm time */
      if(bookedSlots(state.doctorId,state.date).indexOf(state.time)>-1){toast("That slot was just taken in this browser — please pick another.");state.step=2;state.time=null;renderBooking();return;}
      state.ref=generateReference(state.doctorId+state.date+state.time+state.patient.email+Date.now());
      var appts=store("medcare_appointments",[]);
      appts.push({ref:state.ref,doctorId:state.doctorId,date:state.date,time:state.time,mode:state.mode,patient:state.patient.name,email:state.patient.email,reason:state.patient.reason,fee:doctorById(state.doctorId).fee,createdAt:new Date().toISOString()});
      save("medcare_appointments",appts);
      state.step=5;renderBooking();toast("Demo booking saved to this browser.");
    });
  }
  renderBooking();
}

/* ---------- intake ---------- */
var intakeRoot=$("#intake-root");
if(intakeRoot){
  var QUESTIONS=[
   {key:"area",q:"What best describes your concern?",options:[["general","General illness or check-up"],["skin","Skin, rash or mole"],["heart","Heart, chest or blood pressure"],["mood","Mood, stress or sleep"],["child","My child's health"],["womens","Women's health"],["movement","Pain, movement or injury"]]},
   {key:"duration",q:"How long has this been going on?",options:[["sudden","It started suddenly today"],["days","A few days"],["weeks","A few weeks"],["months","Months / ongoing"]]},
   {key:"severity",q:"How much is it affecting you right now?",options:[["mild","Mild — noticeable but manageable"],["moderate","Moderate — affecting daily life"],["severe","Severe — hard to function"]]},
   {key:"redFlag",q:"Are any of these happening right now?",hint:"Chest pain or pressure, severe difficulty breathing, signs of stroke (face/arm/speech changes), uncontrolled bleeding, or thoughts of harming yourself.",options:[["yes","Yes — one or more of these"],["no","No — none of these"]]}
  ];
  var answers={},step=0;
  function renderIntake(){
    if(step>=QUESTIONS.length){
      var r=intakeResult(answers);
      var badgeCls=r.urgency==="emergency"?"danger":(r.urgency==="urgent"?"warn":"");
      intakeRoot.innerHTML='<div style="display:grid;gap:20px"><span class="badge '+badgeCls+'">Suggested next step · Demo only</span>'
       +'<h2 style="font-size:1.7rem">'+(r.urgency==="emergency"?"Please seek urgent care now":"Consider a "+esc(r.specialty)+" appointment")+'</h2>'
       +'<p class="lede">'+esc(r.guidance)+'</p>'
       +'<div class="notice '+(r.urgency==="emergency"?"danger":"")+'" role="note"><strong>Not a diagnosis.</strong><span>'+esc(r.disclaimer)+'</span></div>'
       +'<div class="actions" style="margin-top:0">'+(r.urgency!=="emergency"?'<a class="btn" href="doctors.html">Browse demo '+esc(r.specialty)+' doctors</a>':"")
       +'<button type="button" class="btn ghost" id="intake-restart">Start again</button></div></div>';
      $("#intake-restart").addEventListener("click",function(){answers={};step=0;renderIntake();});
      return;
    }
    var q=QUESTIONS[step];
    intakeRoot.innerHTML='<div style="display:grid;gap:20px"><div><div style="display:flex;justify-content:space-between" class="small"><span>Question '+(step+1)+' of '+QUESTIONS.length+'</span><span>Demo intake · not a diagnosis</span></div>'
     +'<div class="progress" style="margin-top:10px" role="progressbar" aria-valuenow="'+(step+1)+'" aria-valuemin="1" aria-valuemax="'+QUESTIONS.length+'"><i style="width:'+((step+1)/QUESTIONS.length*100)+'%"></i></div></div>'
     +'<h2 style="font-size:1.6rem">'+esc(q.q)+'</h2>'+(q.hint?'<div class="notice danger" role="note"><span>'+esc(q.hint)+'</span></div>':"")
     +'<div class="option-grid" role="group" aria-label="'+esc(q.q)+'">'
     +q.options.map(function(o){return '<button type="button" class="option-btn" data-answer="'+o[0]+'" aria-pressed="'+(answers[q.key]===o[0])+'"><span>'+esc(o[1])+'</span><span aria-hidden="true">→</span></button>';}).join("")
     +'</div>'+(step>0?'<div><button type="button" class="btn ghost small-btn" id="intake-back">← Back</button></div>':"")+'</div>';
    $$("[data-answer]",intakeRoot).forEach(function(b){b.addEventListener("click",function(){answers[q.key]=b.getAttribute("data-answer");step++;renderIntake();});});
    var back=$("#intake-back");if(back)back.addEventListener("click",function(){step--;renderIntake();});
  }
  renderIntake();
}

/* ---------- dashboard ---------- */
var dashRoot=$("#dashboard-root");
if(dashRoot){
  function renderDash(){
    var appts=store("medcare_appointments",[]).slice().sort(function(a,b){return (a.date+a.time).localeCompare(b.date+b.time);});
    var favs=favourites();
    $("#stat-appts").textContent=appts.length;
    $("#stat-favs").textContent=favs.length;
    $("#stat-msgs").textContent=store("medcare_messages",[]).length;
    if(!appts.length){
      dashRoot.innerHTML='<div class="empty"><div class="glyph" aria-hidden="true">◷</div><h3>No demo appointments yet</h3><p class="small" style="max-width:44ch">Appointments you book in this demo are saved only in this browser and will appear here. Nothing is pre-seeded.</p><a class="btn" href="booking.html">Book a demo visit</a></div>';
    }else{
      dashRoot.innerHTML='<div class="list">'+appts.map(function(a){
        var d=doctorById(a.doctorId)||{name:"Demo doctor",specialty:"",img:DOCTORS[0].img,alt:""};
        return '<article class="appt"><img src="'+U(d.img,300)+'" alt="'+esc(d.alt||"")+'"><div class="grow"><span class="badge neutral" style="width:fit-content">'+esc(d.specialty)+' · Demo</span>'
         +'<h3>'+esc(d.name)+'</h3><p class="meta-line">'+fmtDate(a.date)+' at '+esc(a.time)+' · '+(a.mode==="video"?"Video":"Chat")+' · '+esc(a.reason)+'</p>'
         +'<p class="small">Reference <span class="ref">'+esc(a.ref)+'</span> · Patient '+esc(a.patient)+' · $'+a.fee+' demo fee (not charged)</p></div>'
         +'<div style="display:flex;gap:9px;flex-wrap:wrap"><button type="button" class="btn ghost small-btn" data-reschedule="'+esc(a.ref)+'">Reschedule</button>'
         +'<button type="button" class="btn ghost small-btn" data-cancel="'+esc(a.ref)+'">Cancel</button></div></article>';
      }).join("")+'</div><div class="actions"><button type="button" class="btn ghost" id="clear-appts">Clear all demo appointments</button></div>';
    }
    var favRoot=$("#dash-favourites");
    if(favRoot){
      favRoot.innerHTML=favs.length?'<div class="grid">'+favs.map(function(id){return doctorById(id)?doctorCard(doctorById(id)):"";}).join("")+"</div>"
        :'<div class="empty"><div class="glyph" aria-hidden="true">♡</div><h3>No favourites yet</h3><p class="small">Tap the heart on any demo doctor to save them here.</p><a class="btn ghost" href="doctors.html">Browse demo doctors</a></div>';
    }
    $$("[data-cancel]",dashRoot).forEach(function(b){b.addEventListener("click",function(){
      var ref=b.getAttribute("data-cancel");
      save("medcare_appointments",store("medcare_appointments",[]).filter(function(a){return a.ref!==ref;}));
      toast("Demo appointment "+ref+" cancelled.");renderDash();
    });});
    var clear=$("#clear-appts");if(clear)clear.addEventListener("click",function(){save("medcare_appointments",[]);toast("All demo appointments cleared from this browser.");renderDash();});
    $$("[data-reschedule]",dashRoot).forEach(function(b){b.addEventListener("click",function(){openReschedule(b.getAttribute("data-reschedule"));});});
  }
  function openReschedule(ref){
    var appts=store("medcare_appointments",[]);
    var appt=appts.filter(function(a){return a.ref===ref;})[0];if(!appt)return;
    var box=$("#reschedule-body");
    var dates=[];for(var i=0;i<7;i++){var dt=new Date();dt.setDate(dt.getDate()+i);dates.push(dt.toISOString().slice(0,10));}
    var sel={date:appt.date,time:null};
    function draw(){
      var taken=appts.filter(function(a){return a.doctorId===appt.doctorId&&a.date===sel.date&&a.ref!==ref;}).map(function(a){return a.time;});
      box.innerHTML='<h3 style="font-size:1.3rem;margin-bottom:6px">Reschedule demo visit</h3><p class="small" style="margin-bottom:18px">Reference <span class="ref">'+esc(ref)+'</span> · currently '+fmtDate(appt.date)+' at '+esc(appt.time)+'. Taken slots are re-checked and disabled.</p>'
       +'<div class="date-row">'+dates.map(function(iso){var d=new Date(iso+"T12:00:00");return '<button type="button" class="date-btn" data-rdate="'+iso+'" aria-pressed="'+(sel.date===iso)+'"><span>'+d.toLocaleDateString(undefined,{weekday:"short"})+'</span><b>'+d.toLocaleDateString(undefined,{day:"numeric",month:"short"})+'</b></button>';}).join("")+'</div>'
       +'<div class="slot-grid" style="margin-top:18px">'+slotsFor(appt.doctorId,sel.date).map(function(s){var dis=s.taken||taken.indexOf(s.time)>-1;return '<button type="button" class="slot" data-rtime="'+s.time+'" aria-pressed="'+(sel.time===s.time)+'" '+(dis?"disabled":"")+'>'+s.time+(dis?" · taken":"")+'</button>';}).join("")+'</div>'
       +'<div class="actions"><button type="button" class="btn ghost" data-close-modal>Keep current slot</button><button type="button" class="btn" id="confirm-reschedule" '+(sel.time?"":"disabled")+'>Confirm new slot</button></div>';
      $$("[data-rdate]",box).forEach(function(b){b.addEventListener("click",function(){sel.date=b.getAttribute("data-rdate");sel.time=null;draw();});});
      $$("[data-rtime]",box).forEach(function(b){b.addEventListener("click",function(){sel.time=b.getAttribute("data-rtime");draw();});});
      var cr=$("#confirm-reschedule",box);
      if(cr)cr.addEventListener("click",function(){
        var fresh=store("medcare_appointments",[]);
        var clash=fresh.some(function(a){return a.doctorId===appt.doctorId&&a.date===sel.date&&a.time===sel.time&&a.ref!==ref;});
        if(clash){toast("That slot is no longer free — please choose another.");sel.time=null;draw();return;}
        fresh.forEach(function(a){if(a.ref===ref){a.date=sel.date;a.time=sel.time;}});
        save("medcare_appointments",fresh);
        closeModal($("#reschedule-modal"));toast("Demo visit rescheduled to "+fmtDate(sel.date)+" at "+sel.time+".");renderDash();
      });
    }
    draw();openModal("reschedule-modal");
  }
  renderDash();
}

/* ---------- prescriptions ---------- */
var rxRoot=$("#prescriptions-root");
if(rxRoot){
  var appts=store("medcare_appointments",[]);
  var mine=$("#rx-mine");
  if(mine){
    mine.innerHTML=appts.length?'<div class="list">'+appts.map(function(a){var d=doctorById(a.doctorId)||{name:"Demo doctor"};
      return '<article class="appt"><div class="grow"><h3>'+esc(d.name)+' — '+fmtDate(a.date)+'</h3><p class="meta-line">Reference <span class="ref">'+esc(a.ref)+'</span>. In a production platform, any prescription issued after this visit would appear here. This demo issues none.</p></div><span class="badge neutral">No demo prescription</span></article>';}).join("")+"</div>"
      :'<div class="empty"><div class="glyph" aria-hidden="true">℞</div><h3>No demo visits yet</h3><p class="small" style="max-width:46ch">Book a demo visit first — prescriptions in a real platform only exist after a clinician issues them. Nothing is pre-seeded here.</p><a class="btn" href="booking.html">Book a demo visit</a></div>';
  }
}

/* ---------- messages ---------- */
var msgForm=$("#message-form");
if(msgForm){
  var sel=$("#msg-doctor");
  DOCTORS.forEach(function(d){sel.insertAdjacentHTML("beforeend",'<option value="'+d.id+'">'+esc(d.name)+' — '+esc(d.specialty)+' (demo)</option>');});
  var pre=new URLSearchParams(location.search).get("doctor");
  if(pre&&doctorById(pre))sel.value=pre;
  function renderMessages(){
    var msgs=store("medcare_messages",[]).slice().reverse();
    var root=$("#message-list");
    root.innerHTML=msgs.length?'<div class="list">'+msgs.map(function(m){var d=doctorById(m.doctorId)||{name:"Demo doctor"};
      return '<article class="appt"><div class="grow"><span class="badge neutral" style="width:fit-content">Demo message · saved locally</span><h3>'+esc(m.subject)+'</h3><p class="meta-line">To '+esc(d.name)+' · '+new Date(m.createdAt).toLocaleString()+'</p><p class="meta-line">'+esc(m.body)+'</p></div><button type="button" class="btn ghost small-btn" data-del-msg="'+esc(m.id)+'">Delete</button></article>';}).join("")+"</div>"
      :'<div class="empty"><div class="glyph" aria-hidden="true">✉</div><h3>No demo messages yet</h3><p class="small">Messages you compose here are saved only in this browser. No real doctor receives them.</p></div>';
    $$("[data-del-msg]",root).forEach(function(b){b.addEventListener("click",function(){
      save("medcare_messages",store("medcare_messages",[]).filter(function(m){return m.id!==b.getAttribute("data-del-msg");}));
      toast("Demo message deleted.");renderMessages();
    });});
  }
  msgForm.addEventListener("submit",function(e){
    e.preventDefault();
    var fd=new FormData(msgForm);
    var m={doctorId:fd.get("doctorId"),subject:fd.get("subject"),body:fd.get("body")};
    var errs=validateMessage(m);
    $$("[data-err]",msgForm).forEach(function(el){el.textContent=errs[el.getAttribute("data-err")]||"";});
    if(Object.keys(errs).length){toast("Please fix the highlighted fields.");return;}
    var msgs=store("medcare_messages",[]);
    msgs.push({id:"msg-"+Date.now(),doctorId:m.doctorId,subject:m.subject.trim(),body:m.body.trim(),createdAt:new Date().toISOString()});
    save("medcare_messages",msgs);msgForm.reset();if(pre)sel.value=pre;
    toast("Demo message saved in this browser.");renderMessages();
  });
  renderMessages();
}

/* ---------- articles ---------- */
function articleCard(a){
  return '<article class="card reveal in"><div class="thumb"><img src="'+U(a.img,800)+'" alt="'+esc(a.alt)+'" loading="lazy"></div>'
   +'<div class="body"><span class="badge">'+esc(a.category)+'</span><h3>'+esc(a.title)+'</h3><p class="meta-line">'+esc(a.excerpt)+'</p><p class="small">'+esc(a.read)+' · General information, not medical advice</p></div>'
   +'<div class="foot"><a class="btn ghost small-btn" href="article.html?id='+a.id+'">Read article</a></div></article>';
}
var articleGrid=$("#article-grid");
if(articleGrid){
  var cat="all";
  function renderArticles(){
    var list=ARTICLES.filter(function(a){return cat==="all"||a.category===cat;});
    $("#article-count").textContent=list.length+" article"+(list.length===1?"":"s");
    articleGrid.innerHTML=list.map(articleCard).join("");
  }
  articleGrid.innerHTML='<div class="skeleton" aria-hidden="true"></div><div class="skeleton" aria-hidden="true"></div><div class="skeleton" aria-hidden="true"></div>';
  setTimeout(renderArticles,reduced?0:320);
  $$("[data-cat]").forEach(function(b){b.addEventListener("click",function(){cat=b.getAttribute("data-cat");$$("[data-cat]").forEach(function(x){x.setAttribute("aria-pressed",String(x===b));});renderArticles();});});
}
var articleRoot=$("#article-root");
if(articleRoot){
  var aid=new URLSearchParams(location.search).get("id")||ARTICLES[0].id;
  var art=ARTICLES.filter(function(a){return a.id===aid;})[0]||ARTICLES[0];
  document.title=art.title+" | MEDCARE Journal (demo)";
  articleRoot.innerHTML='<span class="badge">'+esc(art.category)+'</span><h1 style="font-size:clamp(2rem,4.4vw,3.2rem);margin-top:16px">'+esc(art.title)+'</h1>'
   +'<p class="lede" style="margin-top:16px">'+esc(art.excerpt)+'</p><p class="small" style="margin-top:12px">'+esc(art.read)+' · MEDCARE Journal · General information only — not medical advice</p>'
   +'<div class="article-hero"><img src="'+U(art.img,1400)+'" alt="'+esc(art.alt)+'"></div>'
   +'<div class="prose">'+art.body.map(function(p){return "<p>"+esc(p)+"</p>";}).join("")+'</div>'
   +'<div class="notice info" style="margin-top:36px" role="note"><strong>Demo content.</strong><span>This article is sample editorial content for a Novelle Media portfolio concept. For personal medical concerns, speak to a qualified clinician; for emergencies, seek urgent care.</span></div>';
  var more=$("#article-more");
  if(more)more.innerHTML=ARTICLES.filter(function(a){return a.id!==art.id;}).slice(0,3).map(articleCard).join("");
}

/* ---------- plans ---------- */
var planRoot=$("#plans-root");
if(planRoot){
  var PLANS=[
   {id:"essential",name:"Essential",monthly:0,annual:0,blurb:"Browse demo doctors and book pay-per-visit demo appointments.",features:["Demo doctor directory","Pay-per-visit demo booking","Guided demo intake","Local dashboard"]},
   {id:"plus",name:"Plus",monthly:19,annual:190,blurb:"For regular check-ins and ongoing demo care plans.",features:["Everything in Essential","Reduced demo consultation fees","Priority demo slots","Demo messaging"],featured:true},
   {id:"family",name:"Family",monthly:39,annual:390,blurb:"Demo cover for households, with child-health visits included.",features:["Everything in Plus","Up to 4 demo family profiles","Pediatrics demo visits","Annual demo health review"]}
  ];
  var cycle="monthly";
  function renderPlans(){
    planRoot.innerHTML=PLANS.map(function(p){
      var price=cycle==="monthly"?p.monthly:p.annual;
      return '<article class="card plan-card'+(p.featured?" featured":"")+'">'
       +(p.featured?'<span class="badge">Most popular (demo)</span>':'<span class="badge neutral">Demo plan</span>')
       +'<h3 style="font-size:1.35rem">'+p.name+'</h3><p class="meta-line">'+p.blurb+'</p>'
       +'<p class="price">$'+price+'<span> / '+(cycle==="monthly"?"month":"year")+' · demo price</span></p>'
       +'<ul class="check-list">'+p.features.map(function(f){return '<li><span class="tick" aria-hidden="true">✓</span><span>'+esc(f)+'</span></li>';}).join("")+'</ul>'
       +'<button type="button" class="btn'+(p.featured?"":" ghost")+'" data-plan="'+p.id+'" style="margin-top:auto">Choose '+p.name+' (demo)</button></article>';
    }).join("");
    $$("[data-plan]",planRoot).forEach(function(b){b.addEventListener("click",function(){
      save("medcare_plan",{plan:b.getAttribute("data-plan"),cycle:cycle,savedAt:new Date().toISOString()});
      toast("Demo plan saved in this browser — no payment taken.");
      var note=$("#plan-note");if(note)note.textContent="Saved demo plan: "+b.getAttribute("data-plan")+" ("+cycle+"), stored only in this browser. No payment was taken.";
    });});
  }
  $$("[data-cycle]").forEach(function(b){b.addEventListener("click",function(){cycle=b.getAttribute("data-cycle");$$("[data-cycle]").forEach(function(x){x.setAttribute("aria-pressed",String(x===b));});renderPlans();});});
  renderPlans();
  var savedPlan=store("medcare_plan",null);
  if(savedPlan){var note=$("#plan-note");if(note)note.textContent="Saved demo plan: "+savedPlan.plan+" ("+savedPlan.cycle+"), stored only in this browser. No payment was taken.";}
}

/* ---------- contact ---------- */
var contactForm=$("#contact-form");
if(contactForm){
  contactForm.addEventListener("submit",function(e){
    e.preventDefault();
    var fd=new FormData(contactForm);
    var c={name:fd.get("name"),email:fd.get("email"),topic:fd.get("topic"),message:fd.get("message")};
    var errs=validateContact(c);
    $$("[data-err]",contactForm).forEach(function(el){el.textContent=errs[el.getAttribute("data-err")]||"";});
    if(Object.keys(errs).length){toast("Please fix the highlighted fields.");return;}
    var list=store("medcare_contact",[]);
    list.push({id:"ct-"+Date.now(),name:c.name.trim(),email:c.email.trim(),topic:c.topic,message:c.message.trim(),createdAt:new Date().toISOString()});
    save("medcare_contact",list);contactForm.reset();
    toast("Demo enquiry saved in this browser — nothing was sent.");
    var ok=$("#contact-ok");if(ok){ok.hidden=false;ok.textContent="Thank you — your demo enquiry was saved only in this browser (localStorage). A production site would send it to a CRM or inbox.";}
  });
}
})();
