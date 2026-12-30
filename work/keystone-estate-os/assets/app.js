/* KEYSTONE ESTATE OS — portfolio concept. Demo data only; localStorage persistence. */
"use strict";
const U=(id,w)=>`https://images.unsplash.com/photo-${id}?q=80&w=${w||1200}&auto=format&fit=crop`;
const PROPERTIES=[
 {id:"ke-01",title:"The Foundry Loft",type:"Apartment",beds:2,baths:2,price:1850,area:"Northern Quarter",furnished:"Furnished",sqft:940,added:2,available:"Now",img:"1502672260266-1c1ef2d93688",gallery:["1502672260266-1c1ef2d93688","1493809842364-78817add7ffb","1554995207-c18c203602cb","1484154218962-a197022b5858"],desc:"A converted warehouse apartment with steel-framed glazing, exposed brick and a double-height living space drawn around a single structural grid.",features:["Steel glazing","Exposed brick","Concierge desk","Bike store","Fibre broadband","Lift access"]},
 {id:"ke-02",title:"Meridian Townhouse",type:"House",beds:4,baths:3,price:3400,area:"Didsbury",furnished:"Unfurnished",sqft:1980,added:5,available:"1 Feb (demo)",img:"1600585154340-be6161a56a0c",gallery:["1600585154340-be6161a56a0c","1600607687939-ce8a6c25118c","1600566753086-00f18fb6b3ea","1556912167-f556f1f39fdf"],desc:"A four-storey townhouse planned like a section drawing: living at garden level, quiet rooms stacked above, light pulled through a central stair void.",features:["South garden","Study floor","Utility room","Garage","Underfloor heating","EPC B (demo)"]},
 {id:"ke-03",title:"Atlas Penthouse",type:"Penthouse",beds:3,baths:3,price:4200,area:"City Centre",furnished:"Furnished",sqft:1740,added:1,available:"Now",img:"1512917774080-9991f1c4c750",gallery:["1512917774080-9991f1c4c750","1600607687920-4e2a09cf159d","1600210492486-724fe5c67fb0","1616486338812-3dadae4b4ace"],desc:"A top-floor residence wrapped in glass on three sides, with a stone-clad core and a terrace dimensioned for dining, planting and skyline.",features:["Wraparound terrace","Stone core","Smart lighting","Two parking bays","Residents' gym","24h concierge"]},
 {id:"ke-04",title:"Cornerstone Cottage",type:"House",beds:3,baths:2,price:1650,area:"Chorlton",furnished:"Part-furnished",sqft:1120,added:9,available:"Now",img:"1568605114967-8130f3a36994",gallery:["1568605114967-8130f3a36994","1484154218962-a197022b5858","1554995207-c18c203602cb","1522708323590-d24dbb6b0267"],desc:"A brick cottage re-planned for modern renting: open kitchen-diner, a proper utility corner and bedrooms that each take a double bed and a desk.",features:["Open kitchen-diner","Garden studio","Wood burner","Driveway","Loft storage","Near tram stop"]},
 {id:"ke-05",title:"Gridline Studio",type:"Studio",beds:1,baths:1,price:950,area:"Ancoats",furnished:"Furnished",sqft:480,added:3,available:"Now",img:"1522708323590-d24dbb6b0267",gallery:["1522708323590-d24dbb6b0267","1560448204-e02f11c3d0e2","1493809842364-78817add7ffb","1502672260266-1c1ef2d93688"],desc:"A compact studio where every centimetre is accounted for: fold-away desk, full-height storage wall and a window seat over the canal.",features:["Canal view","Storage wall","Fold-away desk","Bills option","Co-work lounge","Parcel lockers"]},
 {id:"ke-06",title:"The Surveyor's House",type:"House",beds:5,baths:3,price:3900,area:"Altrincham",furnished:"Unfurnished",sqft:2460,added:14,available:"15 Feb (demo)",img:"1600047509807-ba8f99d2cdde",gallery:["1600047509807-ba8f99d2cdde","1600585154526-990dced4db0d","1600566753190-17f0baa2a6c3","1600210491892-03d54c0aaf87"],desc:"A detached family house with a measured, generous plan — five true bedrooms, a boot room that earns its name and a garden room for work.",features:["Garden room","Boot room","Double garage","Mature garden","En-suite principal","Catchment schools"]},
 {id:"ke-07",title:"Vault Apartment 12",type:"Apartment",beds:2,baths:2,price:2100,area:"City Centre",furnished:"Furnished",sqft:1010,added:4,available:"Now",img:"1560448204-e02f11c3d0e2",gallery:["1560448204-e02f11c3d0e2","1616486338812-3dadae4b4ace","1616594039964-ae9021a400a0","1554995207-c18c203602cb"],desc:"Set inside a former bank vault level, this apartment pairs arched brick ceilings with a calm, gallery-like interior palette.",features:["Arched ceilings","Residents' lounge","Secure parking","Air conditioning","Fibre broadband","Lift access"]},
 {id:"ke-08",title:"Hearthside Terrace",type:"House",beds:3,baths:2,price:1750,area:"Levenshulme",furnished:"Part-furnished",sqft:1085,added:7,available:"Now",img:"1570129477492-45c003edd2be",gallery:["1570129477492-45c003edd2be","1484154218962-a197022b5858","1522708323590-d24dbb6b0267","1493809842364-78817add7ffb"],desc:"A Victorian terrace brought up to date without sanding off its character — fireplaces kept, insulation added, kitchen opened to the yard garden.",features:["Period fireplaces","Yard garden","New boiler (demo)","Cellar storage","Bay windows","Cycle store"]},
 {id:"ke-09",title:"Northlight Duplex",type:"Apartment",beds:3,baths:2,price:2650,area:"Northern Quarter",furnished:"Furnished",sqft:1360,added:6,available:"Now",img:"1493809842364-78817add7ffb",gallery:["1493809842364-78817add7ffb","1502672260266-1c1ef2d93688","1554995207-c18c203602cb","1616486338812-3dadae4b4ace"],desc:"A duplex arranged around north-facing studio glass — even light all day, bedrooms tucked below the mezzanine line.",features:["Mezzanine","Studio glazing","Roof terrace","Two work nooks","Concierge desk","Storage cage"]},
 {id:"ke-10",title:"The Mason's Flat",type:"Apartment",beds:1,baths:1,price:1150,area:"Ancoats",furnished:"Furnished",sqft:640,added:11,available:"Now",img:"1484154218962-a197022b5858",gallery:["1484154218962-a197022b5858","1522708323590-d24dbb6b0267","1560448204-e02f11c3d0e2","1554995207-c18c203602cb"],desc:"A one-bedroom flat in a stone mill conversion — deep window reveals, a reading alcove and a kitchen built for actual cooking.",features:["Mill conversion","Reading alcove","Dishwasher","Communal courtyard","Bike store","Fibre broadband"]},
 {id:"ke-11",title:"Keystone House, Flat 4",type:"Apartment",beds:2,baths:1,price:1450,area:"Chorlton",furnished:"Unfurnished",sqft:820,added:16,available:"1 Mar (demo)",img:"1580587771525-78b9dba3b914",gallery:["1580587771525-78b9dba3b914","1600607687939-ce8a6c25118c","1493809842364-78817add7ffb","1522708323590-d24dbb6b0267"],desc:"A calm two-bed in a low-rise block with shared gardens — the kind of listing landlords keep and tenants renew.",features:["Shared gardens","Balcony","Allocated parking","Long lets welcome","Pet considered","EPC C (demo)"]},
 {id:"ke-12",title:"Observatory Penthouse",type:"Penthouse",beds:4,baths:4,price:5600,area:"City Centre",furnished:"Furnished",sqft:2290,added:2,available:"Now",img:"1600607687939-ce8a6c25118c",gallery:["1600607687939-ce8a6c25118c","1512917774080-9991f1c4c750","1600210492486-724fe5c67fb0","1616594039964-ae9021a400a0"],desc:"A double-height penthouse oriented to the evening sky, with a library wall, private lift lobby and a terrace that reads like a room outdoors.",features:["Private lift lobby","Library wall","Evening terrace","Wine store","Two parking bays","24h concierge"]}
];
const ARTICLES=[
 {id:"a1",cat:"Landlords",mins:6,title:"The rent-roll health check: five numbers to review monthly",img:"1454165804606-c3d57bc86b40",excerpt:"Occupancy, arrears ageing, void days, maintenance ratio and renewal rate — what each one is really telling you.",body:["A portfolio can look healthy from the bank balance alone and still be drifting. The operators who stay ahead review five numbers every month, on the same day, in the same format — so movement is visible before it becomes a problem.","Occupancy tells you how much of your stock is earning; void days tell you how fast it re-lets. Together they separate a pricing problem from a marketing problem. Arrears ageing matters more than the arrears total: a small balance that is 60 days old is a different conversation from a large one that is five days old.","Maintenance ratio — repair spend as a share of rent collected — should be boring. Spikes usually mean deferred work arriving all at once. Finally, renewal rate is your cheapest growth lever: every renewal avoids a void, a re-let fee and a new referencing cycle.","In a production version of Keystone Estate OS, these five figures would be computed from live tenancy and payment data. In this portfolio concept they are illustrated with clearly labelled demo data on the dashboard."]},
 {id:"a2",cat:"Tenants",mins:4,title:"How to report a repair so it gets fixed first time",img:"1621905251189-08b45d6a269e",excerpt:"Category, location, photos and access notes: the four details that cut a second visit out of most jobs.",body:["Most repeat visits are not caused by bad tradespeople — they are caused by thin first reports. 'Boiler broken' could be a pressure drop, a frozen condensate pipe or a failed pump, and each needs a different van stock.","A first-time-fix report has four parts: the category (heating, plumbing, electrical), the exact location in the property, a photo or short video of the symptom, and your access windows. Add anything that changed recently — a new appliance, a leak upstairs, work by another contractor.","Priority honesty helps too. Reserve 'urgent' for safety, security, no heating in cold weather or active water ingress, and your genuinely urgent job will not queue behind someone else's dripping tap.","Try the maintenance tracker in this concept: it models the same Submitted → In review → Scheduled → Resolved workflow a production tenant portal would run against a real repairs backend."]},
 {id:"a3",cat:"Market",mins:7,title:"Reading a rental listing like a surveyor",img:"1560518883-ce09059eeffa",excerpt:"Floor area, aspect, floor level and lease length — the quiet fields that predict how a home actually lives.",body:["Photographs sell the feeling; the specification sells the truth. Before booking a viewing, read the quiet fields: internal floor area, aspect, floor level, heating type and the minimum term.","Floor area per bedroom is a fast sanity check. Below roughly 30 square metres per bedroom, storage and desk space usually suffer. Aspect predicts light and heat: south-west living rooms are glorious in March and warm in August.","Floor level cuts both ways — higher means quieter and lighter, but check lift provision and service-charge exposure. And a twelve-month minimum term with a break clause is a different commitment from a rolling monthly arrangement, even at the same rent.","Every listing in this concept is demo inventory with invented specifications, labelled as such — a production feed would pull verified particulars from the agency CRM."]},
 {id:"a4",cat:"Operations",mins:5,title:"Viewings that respect everyone's calendar",img:"1497366216548-37526070297c",excerpt:"Slot discipline, reminders and honest feedback loops: small operations that lift let-through rates.",body:["A viewing is a three-party appointment disguised as a calendar entry. The applicant, the agent and often the current tenant all rearrange their day around it — so the booking flow has to earn that trust.","Slot discipline comes first: real availability, capped per property, with travel time between appointments. Reminders at 24 hours and two hours cut no-shows more reliably than any penalty clause.","Feedback closes the loop. Applicants who hear an honest outcome within a day apply again; landlords who see structured viewing feedback adjust price or presentation weeks earlier than landlords who hear nothing.","The booking flow in this concept saves viewings to your browser only. Production would sync slots with agent diaries and send confirmations by email and SMS."]},
 {id:"a5",cat:"Landlords",mins:6,title:"Furnished, part or bare: pricing the difference",img:"1554995207-c18c203602cb",excerpt:"Furniture is a yield decision, not a taste decision. How to model it before you buy a sofa.",body:["Furnishing a rental is capital expenditure with a marketing return. The question is never 'do tenants like furniture?' — it is whether the rent premium and shorter voids repay the package before it needs replacing.","Model it plainly: package cost divided by expected life in months gives a monthly furniture cost. Compare that with the achievable premium for furnished stock in the same building or street, and add the value of void days avoided.","Part-furnished is the underrated middle: white goods, window dressings and a proper bed capture most of the convenience premium at a fraction of the replacement risk. Full furnishing earns its keep mainly in city-centre professional stock with short tenancies.","Use the affordability calculator in this concept to sense-check the tenant side of the equation — a premium only holds if the total monthly cost stays inside a sensible share of income."]},
 {id:"a6",cat:"Tenants",mins:5,title:"The 30% rule is a starting point, not a verdict",img:"1554224155-6726b3ff858f",excerpt:"Rent-to-income ratios, deposits and bills: building a monthly picture you can actually sustain.",body:["The old rule — rent under 30% of take-home pay — survives because it is roughly right and easy to remember. But it ignores the three things that actually strain a tenancy: bills, deposit timing and income variability.","A stronger test adds estimated bills and council tax to the rent, then checks the total against a bad month, not an average one. If the home still works on your lowest recent payslip, it will work.","Deposit maths matters at move-in: five weeks' rent held, plus first month upfront, plus overlap with your current place can mean three months of housing cost in a single month. Planning that spike is what keeps it from becoming debt.","The calculator in this concept models exactly this — ratio, bills-inclusive total and upfront cash — with demo figures you can adjust."]}
];
/* ---------- pure logic (tested in Node) ---------- */
function filterProperties(list,f){
 f=f||{};let out=list.filter(p=>{
  if(f.q){const q=f.q.toLowerCase();const hay=(p.title+" "+p.area+" "+p.type+" "+p.desc).toLowerCase();if(!hay.includes(q))return false;}
  if(f.type&&f.type!=="All"&&p.type!==f.type)return false;
  if(f.area&&f.area!=="All"&&p.area!==f.area)return false;
  if(f.furnished&&f.furnished!=="All"&&p.furnished!==f.furnished)return false;
  if(f.beds&&p.beds<Number(f.beds))return false;
  if(f.maxPrice&&p.price>Number(f.maxPrice))return false;
  if(f.minPrice&&p.price<Number(f.minPrice))return false;
  return true;});
 if(f.sort==="price-asc")out.sort((a,b)=>a.price-b.price);
 else if(f.sort==="price-desc")out.sort((a,b)=>b.price-a.price);
 else if(f.sort==="beds")out.sort((a,b)=>b.beds-a.beds);
 else if(f.sort==="newest")out.sort((a,b)=>a.added-b.added);
 return out;
}
function calcAffordability(income,rent,bills,depositWeeks){
 income=Math.max(0,+income||0);rent=Math.max(0,+rent||0);bills=Math.max(0,+bills||0);depositWeeks=Math.max(0,+depositWeeks||0);
 const total=rent+bills;
 const ratio=income>0?total/income*100:0;
 const rentOnly=income>0?rent/income*100:0;
 const deposit=rent*12/52*depositWeeks;
 const upfront=deposit+rent;
 const leftover=income-total;
 const verdict=ratio<=35?"good":ratio<=50?"tight":"over";
 const maxRent=Math.max(0,income*0.35-bills);
 return{total,ratio,rentOnly,deposit,upfront,leftover,verdict,maxRent};
}
const STATUSES=["Submitted","In review","Scheduled","Resolved"];
function nextStatus(s){const i=STATUSES.indexOf(s);return i<0||i>=STATUSES.length-1?null:STATUSES[i+1];}
function makeRef(prefix,seed){const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let n=seed==null?Math.floor(Math.random()*1e9):seed;let s="";for(let i=0;i<6;i++){n=(n*9301+49297)%233280;s+=chars[n%chars.length];}return prefix+"-"+s;}
function validEmail(e){return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e||"").trim());}
function validPhone(p){return String(p||"").replace(/[^\d]/g,"").length>=7;}
function validateBooking(d){
 const errs={};
 if(!d.propertyId)errs.propertyId="Choose a property";
 if(!d.date)errs.date="Choose a date";
 else{const t=new Date(d.date+"T00:00:00");const today=new Date();today.setHours(0,0,0,0);if(isNaN(t)||t<today)errs.date="Date must be today or later";}
 if(!d.slot)errs.slot="Choose a time slot";
 if(!d.name||d.name.trim().length<2)errs.name="Enter your full name";
 if(!validEmail(d.email))errs.email="Enter a valid email address";
 if(!validPhone(d.phone))errs.phone="Enter a valid phone number";
 return errs;
}
function validateMaintenance(d){
 const errs={};
 if(!d.category)errs.category="Choose a category";
 if(!d.priority)errs.priority="Choose a priority";
 if(!d.title||d.title.trim().length<4)errs.title="Give the issue a short title (4+ characters)";
 if(!d.description||d.description.trim().length<12)errs.description="Describe the issue in a little more detail (12+ characters)";
 return errs;
}
function money(n){return"£"+Math.round(+n||0).toLocaleString("en-GB");}
if(typeof module!=="undefined"&&module.exports){module.exports={PROPERTIES,ARTICLES,filterProperties,calcAffordability,nextStatus,makeRef,validEmail,validPhone,validateBooking,validateMaintenance,money,STATUSES};}
/* ---------- browser app ---------- */
if(typeof document!=="undefined"){
const $=(s,c)=> (c||document).querySelector(s);
const $$=(s,c)=>Array.from((c||document).querySelectorAll(s));
const store={
 get(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f;}catch(e){return f;}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function toast(msg){const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200);}
function favs(){return store.get("ke_favs",[]);}
function isFav(id){return favs().includes(id);}
function toggleFav(id){
 let f=favs();const on=f.includes(id);
 f=on?f.filter(x=>x!==id):[...f,id];store.set("ke_favs",f);
 $$("[data-fav]").forEach(b=>{if(b.dataset.fav===id){b.setAttribute("aria-pressed",String(!on));b.textContent=!on?"♥":"♡";}});
 updateFavCount();renderFavDrawer();
 toast(on?"Removed from favourites":"Saved to favourites ♥");
 return !on;
}
function updateFavCount(){const n=favs().length;$$(".fav-count").forEach(el=>{el.textContent=n;el.style.display=n?"grid":"none";});}
function allListings(){return [...store.get("ke_my_listings",[]),...PROPERTIES];}
function propCard(p){
 return `<article class="prop reveal in">
  <div class="ph"><img src="${U(p.img,900)}" alt="${esc(p.title)} — demo property photograph" loading="lazy">
   <span class="badge demo">Demo listing</span>
   <button class="fav" data-fav="${p.id}" aria-pressed="${isFav(p.id)}" aria-label="Save ${esc(p.title)} to favourites">${isFav(p.id)?"♥":"♡"}</button></div>
  <div class="bd"><span class="loc">${esc(p.area)} · ${esc(p.type)}</span>
   <h3><a href="property.html?id=${p.id}">${esc(p.title)}</a></h3>
   <div class="specs"><span>🛏 ${p.beds} bed</span><span>🛁 ${p.baths} bath</span><span>▦ ${p.sqft} sq ft</span><span>${esc(p.furnished)}</span></div>
   <div class="foot"><span class="price">${money(p.price)}<small> /mo demo</small></span>
   <a class="btn small ghost" href="property.html?id=${p.id}">View <span class="arr">→</span></a></div>
  </div></article>`;
}
function bindFavs(scope){$$("[data-fav]",scope).forEach(b=>b.addEventListener("click",e=>{e.preventDefault();toggleFav(b.dataset.fav);}));}
/* carousel */
function initCarousel(root){
 if(!root)return;const track=$(".car-track",root);const slides=$$(".car-slide",root);
 const dotsWrap=$(".car-dots",root);let i=0,timer=null;
 slides.forEach((_,k)=>{const d=document.createElement("button");d.setAttribute("aria-label","Go to slide "+(k+1));d.addEventListener("click",()=>go(k));dotsWrap&&dotsWrap.appendChild(d);});
 function go(k){i=(k+slides.length)%slides.length;track.style.transform=`translateX(-${i*100}%)`;
  $$("button",dotsWrap||root).forEach((d,j)=>d.setAttribute("aria-current",String(j===i)));}
 const prev=$("[data-car-prev]",root),next=$("[data-car-next]",root);
 prev&&prev.addEventListener("click",()=>{go(i-1);restart();});
 next&&next.addEventListener("click",()=>{go(i+1);restart();});
 root.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")go(i-1);if(e.key==="ArrowRight")go(i+1);});
 let sx=null;
 track.addEventListener("pointerdown",e=>{sx=e.clientX;});
 track.addEventListener("pointerup",e=>{if(sx==null)return;const dx=e.clientX-sx;if(Math.abs(dx)>45)go(i+(dx<0?1:-1));sx=null;restart();});
 function restart(){clearInterval(timer);if(!reduced&&root.dataset.autoplay)timer=setInterval(()=>go(i+1),5200);}
 root.addEventListener("mouseenter",()=>clearInterval(timer));
 root.addEventListener("mouseleave",restart);
 go(0);restart();
}
/* shared chrome */
function initChrome(){
 const burger=$(".burger"),menu=$(".mobile-menu");
 if(burger&&menu)burger.addEventListener("click",()=>{const open=menu.classList.toggle("open");burger.setAttribute("aria-expanded",String(open));burger.textContent=open?"✕":"☰";});
 const page=document.body.dataset.page;
 $$(".nav-links a,.mobile-menu a").forEach(a=>{if(a.dataset.nav===page)a.setAttribute("aria-current","page");});
 /* favourites drawer */
 const drawer=$("#fav-drawer"),scrim=$("#scrim");
 function openDrawer(){renderFavDrawer();drawer&&drawer.classList.add("open");scrim&&scrim.classList.add("show");}
 function closeDrawer(){drawer&&drawer.classList.remove("open");scrim&&scrim.classList.remove("show");}
 $$("[data-open-favs]").forEach(b=>b.addEventListener("click",openDrawer));
 $$("[data-close-drawer]").forEach(b=>b.addEventListener("click",closeDrawer));
 scrim&&scrim.addEventListener("click",closeDrawer);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDrawer();$$(".modal.open").forEach(m=>m.classList.remove("open"));}});
 updateFavCount();
 /* reveals + counters + floorplan */
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);
   $$("[data-count]",e.target).forEach(runCount);if(e.target.hasAttribute("data-count"))runCount(e.target);}}),{threshold:.14});
 $$(".reveal,.floorplan").forEach(el=>io.observe(el));
 function runCount(el){if(el._done)return;el._done=true;const end=parseFloat(el.dataset.count);const suf=el.dataset.suffix||"";
  if(reduced){el.textContent=end+suf;return;}const t0=performance.now();
  (function tick(t){const p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(tick);})(t0);}
 /* magnetic buttons */
 if(!reduced&&window.matchMedia("(pointer:fine)").matches){
  $$(".btn").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22}px)`;});
   b.addEventListener("pointerleave",()=>b.style.transform="");});
 }
 /* hero parallax */
 const heroImg=$("[data-parallax]");
 if(heroImg&&!reduced)window.addEventListener("scroll",()=>{const y=window.scrollY;if(y<900)heroImg.style.transform=`scale(1.12) translateY(${y*.07}px)`;},{passive:true});
 /* page transition */
 if(!reduced){$$("a[href$='.html'],a[href*='.html?']").forEach(a=>a.addEventListener("click",e=>{
   if(e.metaKey||e.ctrlKey||a.target==="_blank")return;e.preventDefault();
   const w=$("#wipe");w&&w.classList.add("go");
   setTimeout(()=>{window.location.href=a.getAttribute("href");},330);}));
 }
 /* accordions */
 $$(".acc").forEach(acc=>{const btn=$("button",acc),body=$(".acc-body",acc);
  btn.addEventListener("click",()=>{const open=acc.classList.toggle("open");
   btn.setAttribute("aria-expanded",String(open));body.style.maxHeight=open?body.scrollHeight+"px":"0";});});
}
function renderFavDrawer(){
 const wrap=$("#fav-list");if(!wrap)return;
 const items=allListings().filter(p=>isFav(p.id));
 wrap.innerHTML=items.length?items.map(p=>`<div class="fav-item">
   <img src="${U(p.img,300)}" alt="${esc(p.title)} demo photograph">
   <div style="flex:1"><b>${esc(p.title)}</b><br><small>${esc(p.area)} · ${money(p.price)}/mo demo</small><br>
   <a class="link-btn" href="property.html?id=${p.id}">View →</a>
   <a class="link-btn" href="book-viewing.html?id=${p.id}">Book viewing</a></div>
   <button class="link-btn danger" data-unfav="${p.id}" aria-label="Remove ${esc(p.title)} from favourites">✕</button></div>`).join("")
  :`<div class="empty"><span class="big">♡</span><h3>No favourites yet</h3><p>Tap the heart on any demo listing and it will be saved here, in this browser only.</p><p style="margin-top:1rem"><a class="btn small" href="properties.html">Browse demo listings</a></p></div>`;
 $$("[data-unfav]",wrap).forEach(b=>b.addEventListener("click",()=>toggleFav(b.dataset.unfav)));
}
/* ---------- pages ---------- */
function pageHome(){
 const feat=$("#featured-track");
 if(feat){feat.innerHTML=PROPERTIES.slice(0,5).map(p=>`<div class="car-slide">
   <img src="${U(p.img,1600)}" alt="${esc(p.title)} — demo property photograph">
   <div class="cap"><div><span class="mono" style="color:var(--copper2)">Demo listing · ${esc(p.area)}</span>
   <h3>${esc(p.title)}</h3><p>${p.beds} bed · ${p.baths} bath · ${p.sqft} sq ft · ${esc(p.furnished)}</p></div>
   <div style="text-align:right"><div class="price">${money(p.price)}<small style="font-size:.8rem;color:#cfd9e6">/mo demo</small></div>
   <a class="btn light small" href="property.html?id=${p.id}" style="margin-top:.6rem">View property <span class="arr">→</span></a></div></div></div>`).join("");}
 initCarousel($("#featured-carousel"));
 const grid=$("#home-grid");
 if(grid){grid.innerHTML=PROPERTIES.slice(0,6).map(propCard).join("");bindFavs(grid);}
}
function pageProperties(){
 const grid=$("#prop-grid"),count=$("#result-count");
 const areas=[...new Set(PROPERTIES.map(p=>p.area))];
 const areaSel=$("#f-area");areas.forEach(a=>{const o=document.createElement("option");o.value=a;o.textContent=a;areaSel.appendChild(o);});
 let beds=0;
 $$("#bed-chips .chip").forEach(c=>c.addEventListener("click",()=>{
  $$("#bed-chips .chip").forEach(x=>x.setAttribute("aria-pressed","false"));
  c.setAttribute("aria-pressed","true");beds=Number(c.dataset.beds);render();}));
 function read(){return{q:$("#f-q").value.trim(),type:$("#f-type").value,area:$("#f-area").value,
  furnished:$("#f-furn").value,beds,maxPrice:$("#f-price").value||null,sort:$("#f-sort").value};}
 function render(){
  const list=filterProperties(allListings(),read());
  count.textContent=list.length+" demo propert"+(list.length===1?"y":"ies")+" found";
  grid.innerHTML=list.length?list.map(propCard).join("")
   :`<div class="empty" style="grid-column:1/-1"><span class="big">⌖</span><h3>No demo properties match</h3>
     <p>Loosen a filter or two — the demo inventory is small on purpose.</p>
     <p style="margin-top:1rem"><button class="btn small" id="reset-filters">Reset all filters</button></p></div>`;
  bindFavs(grid);
  const r=$("#reset-filters");r&&r.addEventListener("click",()=>{
   $("#f-q").value="";$("#f-type").value="All";$("#f-area").value="All";$("#f-furn").value="All";
   $("#f-price").value="";$("#f-sort").value="newest";beds=0;
   $$("#bed-chips .chip").forEach((x,i)=>x.setAttribute("aria-pressed",String(i===0)));render();});
 }
 ["f-q","f-type","f-area","f-furn","f-price","f-sort"].forEach(id=>{
  const el=document.getElementById(id);el.addEventListener("input",render);el.addEventListener("change",render);});
 render();
}
function pageProperty(){
 const id=new URLSearchParams(location.search).get("id");
 const p=allListings().find(x=>x.id===id)||PROPERTIES[0];
 document.title=p.title+" (demo listing) — Keystone Estate OS";
 $("#p-crumb").textContent=p.title;
 $("#p-title").textContent=p.title;
 $("#p-sub").textContent=`${p.area} · ${p.type} · ${p.beds} bed · ${p.baths} bath · ${p.sqft} sq ft`;
 $("#p-price").innerHTML=money(p.price)+"<small> /month · demo price</small>";
 $("#p-desc").textContent=p.desc;
 $("#p-feats").innerHTML=p.features.map(f=>`<li>✓ ${esc(f)}</li>`).join("");
 $("#p-specs").innerHTML=[["Type",p.type],["Bedrooms",p.beds],["Bathrooms",p.baths],["Internal area",p.sqft+" sq ft"],
  ["Furnishing",p.furnished],["Area",p.area],["Available",p.available],["Deposit (demo, 5 wks)",money(p.price*12/52*5)],
  ["Status","Demo inventory — not a real available home"]]
  .map(r=>`<tr><th scope="row">${r[0]}</th><td>${esc(r[1])}</td></tr>`).join("");
 $("#gallery-track").innerHTML=(p.gallery||[p.img]).map(g=>`<div class="car-slide">
   <img src="${U(g,1600)}" alt="${esc(p.title)} interior — demo photograph">
   <div class="cap"><div><span class="mono" style="color:var(--copper2)">Demo photography</span><h3>${esc(p.title)}</h3></div></div></div>`).join("");
 initCarousel($("#gallery"));
 const favBtn=$("#p-fav");favBtn.dataset.fav=p.id;
 favBtn.setAttribute("aria-pressed",String(isFav(p.id)));
 favBtn.textContent=isFav(p.id)?"♥ Saved to favourites":"♡ Save to favourites";
 favBtn.addEventListener("click",()=>{const on=toggleFav(p.id);favBtn.textContent=on?"♥ Saved to favourites":"♡ Save to favourites";});
 $("#p-book").href="book-viewing.html?id="+p.id;
 $("#p-calc").href="calculator.html?rent="+p.price;
 const sim=PROPERTIES.filter(x=>x.id!==p.id&&(x.area===p.area||x.type===p.type)).slice(0,3);
 $("#similar-grid").innerHTML=sim.map(propCard).join("");bindFavs($("#similar-grid"));
}
function pageBooking(){
 const sel=$("#b-property");
 allListings().forEach(p=>{const o=document.createElement("option");o.value=p.id;
  o.textContent=`${p.title} — ${p.area} (${money(p.price)}/mo demo)`;sel.appendChild(o);});
 const pre=new URLSearchParams(location.search).get("id");
 if(pre&&allListings().some(p=>p.id===pre))sel.value=pre;
 const dateEl=$("#b-date");const today=new Date();dateEl.min=today.toISOString().slice(0,10);
 let step=1,slot="";
 const slots=["09:30","10:30","11:30","13:00","14:00","15:00","16:00","17:30"];
 function renderSlots(){
  const d=dateEl.value;const seed=d?d.split("").reduce((a,c)=>a+c.charCodeAt(0),0):0;
  $("#slot-grid").innerHTML=slots.map((s,i)=>{
   const taken=d&&(seed+i*7)%5===0;
   return `<button type="button" class="slot" data-slot="${s}" aria-pressed="${slot===s}" ${taken?"disabled":""}>${s}${taken?" · taken":""}</button>`;}).join("");
  $$("#slot-grid .slot").forEach(b=>b.addEventListener("click",()=>{slot=b.dataset.slot;renderSlots();summary();}));
 }
 function data(){return{propertyId:sel.value,date:dateEl.value,slot,
  name:$("#b-name").value,email:$("#b-email").value,phone:$("#b-phone").value,notes:$("#b-notes").value};}
 function summary(){
  const d=data();const p=allListings().find(x=>x.id===d.propertyId);
  $("#sum-property").textContent=p?p.title:"—";
  $("#sum-area").textContent=p?p.area:"—";
  $("#sum-date").textContent=d.date?new Date(d.date+"T00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"—";
  $("#sum-slot").textContent=d.slot||"—";
  $("#sum-name").textContent=d.name||"—";
  $("#sum-rent").textContent=p?money(p.price)+"/mo demo":"—";
 }
 function showStep(n){
  step=n;
  $$(".step-panel").forEach((el,i)=>el.style.display=i===n-1?"block":"none");
  $$(".step-pill").forEach((el,i)=>{el.classList.toggle("active",i===n-1);el.classList.toggle("done",i<n-1);});
  $("#b-back").style.display=n===1?"none":"inline-flex";
  $("#b-next").innerHTML=n===3?'Confirm viewing <span class="arr">→</span>':'Continue <span class="arr">→</span>';
  $("#b-actions").style.display=n===4?"none":"flex";
  window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
 }
 function setErr(id,msg){const el=document.getElementById(id);const m=document.getElementById(id+"-err");
  if(el)el.classList.toggle("err",!!msg);if(m){m.textContent=msg||"";m.classList.toggle("show",!!msg);}}
 function validateStep(){
  const d=data();const errs=validateBooking(d);let ok=true;
  if(step===1){setErr("b-property",errs.propertyId);setErr("b-date",errs.date);
   const m=$("#slot-err");m.textContent=errs.slot||"";m.classList.toggle("show",!!errs.slot);
   ok=!errs.propertyId&&!errs.date&&!errs.slot;}
  if(step===2){setErr("b-name",errs.name);setErr("b-email",errs.email);setErr("b-phone",errs.phone);
   ok=!errs.name&&!errs.email&&!errs.phone;}
  return ok;
 }
 $("#b-next").addEventListener("click",()=>{
  if(step<3){if(validateStep()){showStep(step+1);summary();}else toast("A few details need attention");return;}
  if(step===3){
   if(!validateStep()){showStep(2);return;}
   const d=data();const p=allListings().find(x=>x.id===d.propertyId);
   const ref=makeRef("KE");
   const rec={ref,propertyId:d.propertyId,propertyTitle:p?p.title:"",area:p?p.area:"",
    date:d.date,slot:d.slot,name:d.name.trim(),email:d.email.trim(),phone:d.phone.trim(),
    notes:d.notes.trim(),createdAt:new Date().toISOString(),status:"Requested (demo)"};
   const all=store.get("ke_viewings",[]);all.unshift(rec);store.set("ke_viewings",all);
   $("#confirm-ref").textContent=ref;
   $("#confirm-text").textContent=`${rec.propertyTitle} · ${$("#sum-date").textContent} at ${rec.slot}. Saved to this browser only — a production system would email ${rec.email} and sync the agent diary.`;
   showStep(4);toast("Viewing requested ✓ "+ref);
  }});
 $("#b-back").addEventListener("click",()=>showStep(Math.max(1,step-1)));
 [sel,dateEl,$("#b-name"),$("#b-email"),$("#b-phone")].forEach(el=>el.addEventListener("input",()=>{summary();}));
 dateEl.addEventListener("change",()=>{slot="";renderSlots();summary();});
 renderSlots();summary();showStep(1);
}
function pageMaintenance(){
 const form=$("#m-form");let filter="All";
 function list(){return store.get("ke_maintenance",[]);}
 function save(v){store.set("ke_maintenance",v);}
 function render(){
  const all=list();const items=filter==="All"?all:all.filter(r=>r.status===filter);
  $("#m-count").textContent=all.length+" request"+(all.length===1?"":"s")+" saved in this browser";
  $("#m-list").innerHTML=items.length?items.map(r=>{
   const idx=STATUSES.indexOf(r.status);const nxt=nextStatus(r.status);
   return `<article class="req"><div class="req-top"><div>
     <span class="mono" style="color:var(--copper)">${esc(r.ref)} · ${esc(r.category)}</span>
     <h3 style="font-size:1.2rem;margin:.3rem 0">${esc(r.title)}</h3>
     <p style="color:var(--mut);font-size:.93rem">${esc(r.description)}</p>
     <p style="font-size:.82rem;color:var(--mut);margin-top:.4rem">${esc(r.property||"My home (demo)")} · Raised ${new Date(r.createdAt).toLocaleDateString("en-GB")}</p></div>
     <div style="display:flex;gap:.45rem;flex-wrap:wrap"><span class="pill ${r.priority.toLowerCase()}">${esc(r.priority)}</span>
     <span class="pill ${r.status==="In review"?"review":r.status.toLowerCase()}">${esc(r.status)}</span></div></div>
    <div class="progress" aria-hidden="true">${STATUSES.map((s,i)=>`<span class="${i<=idx?"on":""}"></span>`).join("")}</div>
    <div class="progress-labels">${STATUSES.map(s=>`<span>${s}</span>`).join("")}</div>
    <div class="req-actions">
     ${nxt?`<button class="btn small" data-advance="${r.ref}">Advance to “${nxt}” →</button>`:`<span class="pill resolved">✓ Resolved</span>`}
     ${idx>0?`<button class="link-btn" data-back="${r.ref}">← Move back</button>`:""}
     <button class="link-btn danger" data-del="${r.ref}">Delete request</button>
    </div></article>`;}).join("")
   :`<div class="empty"><span class="big">⚒</span><h3>${all.length?"Nothing with this status":"No maintenance requests yet"}</h3>
     <p>${all.length?"Try another status filter.":"Raise your first demo request with the form — it is stored only in this browser, and you can advance it through the workflow to see the tracker work."}</p></div>`;
  $$("[data-advance]").forEach(b=>b.addEventListener("click",()=>{
   const v=list();const r=v.find(x=>x.ref===b.dataset.advance);if(r){r.status=nextStatus(r.status);save(v);render();toast(r.ref+" → "+r.status);}}));
  $$("[data-back]").forEach(b=>b.addEventListener("click",()=>{
   const v=list();const r=v.find(x=>x.ref===b.dataset.back);if(r){r.status=STATUSES[Math.max(0,STATUSES.indexOf(r.status)-1)];save(v);render();}}));
  $$("[data-del]").forEach(b=>b.addEventListener("click",()=>{
   save(list().filter(x=>x.ref!==b.dataset.del));render();toast("Request deleted");}));
 }
 $$("#m-filters .chip").forEach(c=>c.addEventListener("click",()=>{
  $$("#m-filters .chip").forEach(x=>x.setAttribute("aria-pressed","false"));
  c.setAttribute("aria-pressed","true");filter=c.dataset.filter;render();}));
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const d={category:$("#m-category").value,priority:$("#m-priority").value,
   title:$("#m-title").value,description:$("#m-desc").value,property:$("#m-property").value};
  const errs=validateMaintenance(d);let ok=true;
  [["m-category",errs.category],["m-priority",errs.priority],["m-title",errs.title],["m-desc",errs.description]]
   .forEach(([id,msg])=>{const el=document.getElementById(id),m=document.getElementById(id+"-err");
    el.classList.toggle("err",!!msg);m.textContent=msg||"";m.classList.toggle("show",!!msg);if(msg)ok=false;});
  if(!ok){toast("A few details need attention");return;}
  const rec={ref:makeRef("MT"),...d,title:d.title.trim(),description:d.description.trim(),
   status:"Submitted",createdAt:new Date().toISOString()};
  const v=list();v.unshift(rec);save(v);form.reset();filter="All";
  $$("#m-filters .chip").forEach((x,i)=>x.setAttribute("aria-pressed",String(i===0)));
  render();toast("Request raised ✓ "+rec.ref);
  $("#m-list").scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
 });
 render();
}
function pageCalculator(){
 const pre=new URLSearchParams(location.search).get("rent");
 const ids=["income","rent","bills","weeks"];
 if(pre)$("#c-rent").value=Math.min(6000,Math.max(400,Number(pre)||1600));
 function paint(el){const p=(el.value-el.min)/(el.max-el.min)*100;el.style.setProperty("--fill",p+"%");}
 function render(){
  ids.forEach(id=>paint($("#c-"+id)));
  const income=+$("#c-income").value,rent=+$("#c-rent").value,bills=+$("#c-bills").value,weeks=+$("#c-weeks").value;
  $("#v-income").textContent=money(income);$("#v-rent").textContent=money(rent);
  $("#v-bills").textContent=money(bills);$("#v-weeks").textContent=weeks+" weeks";
  const r=calcAffordability(income,rent,bills,weeks);
  $("#g-num").textContent=r.ratio.toFixed(0)+"%";
  const arc=$("#g-arc");const C=2*Math.PI*84;const frac=Math.min(1,r.ratio/70);
  arc.style.strokeDasharray=C;arc.style.strokeDashoffset=C*(1-frac*.75);
  arc.style.stroke=r.verdict==="good"?"#2e7d5b":r.verdict==="tight"?"#c98a3d":"#b3402e";
  const v=$("#verdict");v.className="verdict "+r.verdict;
  v.textContent=r.verdict==="good"?`✓ Comfortable — housing takes ${r.ratio.toFixed(0)}% of take-home pay, inside the 35% guide.`
   :r.verdict==="tight"?`◐ Tight but workable — ${r.ratio.toFixed(0)}% of take-home pay. Keep a buffer for bills spikes.`
   :`⚠ Stretched — ${r.ratio.toFixed(0)}% of take-home pay. Most agents would ask for a guarantor or a lower rent.`;
  $("#bar-rent").style.width=Math.min(100,r.rentOnly)+"%";
  $("#bar-bills").style.width=Math.min(100,income?bills/income*100:0)+"%";
  $("#bar-left").style.width=Math.min(100,Math.max(0,income?r.leftover/income*100:0))+"%";
  $("#amt-rent").textContent=money(rent)+" · "+r.rentOnly.toFixed(0)+"%";
  $("#amt-bills").textContent=money(bills);
  $("#amt-left").textContent=money(Math.max(0,r.leftover));
  $("#out-total").textContent=money(r.total)+"/mo";
  $("#out-deposit").textContent=money(r.deposit);
  $("#out-upfront").textContent=money(r.upfront);
  $("#out-max").textContent=money(r.maxRent)+"/mo";
 }
 ids.forEach(id=>$("#c-"+id).addEventListener("input",render));
 render();
}
function pageDashboard(){
 const my=()=>store.get("ke_my_listings",[]);
 const viewings=()=>store.get("ke_viewings",[]);
 const maint=()=>store.get("ke_maintenance",[]);
 /* tabs */
 $$(".tab").forEach(t=>t.addEventListener("click",()=>{
  $$(".tab").forEach(x=>x.setAttribute("aria-selected","false"));t.setAttribute("aria-selected","true");
  $$(".tab-panel").forEach(p=>p.style.display=p.id==="tab-"+t.dataset.tab?"block":"none");}));
 function stats(){
  const rentRoll=PROPERTIES.reduce((a,p)=>a+p.price,0);
  $("#st-listings").textContent=PROPERTIES.length+my().length;
  $("#st-rentroll").textContent=money(rentRoll);
  $("#st-viewings").textContent=viewings().length;
  $("#st-maint").textContent=maint().filter(r=>r.status!=="Resolved").length;
  /* occupancy chart — demo series */
  const occ=[82,85,84,88,90,89,92,91,93,92,94,95];
  $("#occ-chart").innerHTML=occ.map((v,i)=>`<div class="col"><i data-h="${v}" title="${v}%"></i><label>${"JFMAMJJASOND"[i]}</label></div>`).join("");
  requestAnimationFrame(()=>setTimeout(()=>$$("#occ-chart i").forEach(el=>el.style.height=el.dataset.h+"%"),60));
  /* maintenance donut */
  const counts=STATUSES.map(s=>maint().filter(r=>r.status===s).length);
  const total=counts.reduce((a,b)=>a+b,0);
  const cols=["#1d4e89","#c98a3d","#5b439e","#2e7d5b"];
  let acc=0;const C=2*Math.PI*70;
  $("#donut").innerHTML=`<circle cx="90" cy="90" r="70" fill="none" stroke="#e9e3d8" stroke-width="26"/>`+
   (total?counts.map((c,i)=>{const frac=c/total;const seg=`<circle cx="90" cy="90" r="70" fill="none" stroke="${cols[i]}" stroke-width="26"
     stroke-dasharray="${frac*C} ${C}" stroke-dashoffset="${-acc*C}" transform="rotate(-90 90 90)"/>`;acc+=frac;return seg;}).join("")
    :`<text x="90" y="95" text-anchor="middle" font-size="13" fill="#5c6a7a">No requests yet</text>`);
  $("#donut-legend").innerHTML=STATUSES.map((s,i)=>`<li><i style="background:${cols[i]}"></i>${s} — <b>${counts[i]}</b></li>`).join("");
  /* rent by area bars */
  const byArea={};PROPERTIES.forEach(p=>byArea[p.area]=(byArea[p.area]||0)+p.price);
  const max=Math.max(...Object.values(byArea));
  $("#area-bars").innerHTML=Object.entries(byArea).sort((a,b)=>b[1]-a[1]).map(([a,v])=>
   `<div class="bar-row"><div class="lab"><span>${esc(a)}</span><span>${money(v)}/mo demo</span></div>
    <div class="bar"><i style="width:0" data-w="${v/max*100}"></i></div></div>`).join("");
  requestAnimationFrame(()=>setTimeout(()=>$$("#area-bars i").forEach(el=>el.style.width=el.dataset.w+"%"),60));
 }
 function renderMine(){
  const rows=my();
  $("#my-list").innerHTML=rows.length?`<div style="overflow:auto"><table class="data"><thead><tr>
    <th>Property</th><th>Area</th><th>Beds</th><th>Demo rent</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(p=>`<tr><td><b>${esc(p.title)}</b><br><small>${esc(p.type)} · your demo listing</small></td>
     <td>${esc(p.area)}</td><td>${p.beds}</td><td>${money(p.price)}/mo</td>
     <td><a class="link-btn" href="property.html?id=${p.id}">View</a>
     <button class="link-btn" data-edit="${p.id}">Edit</button>
     <button class="link-btn danger" data-del-listing="${p.id}">Delete</button></td></tr>`).join("")}
    </tbody></table></div>`
   :`<div class="empty"><span class="big">▦</span><h3>No listings of your own yet</h3>
     <p>Add a demo listing and it will appear in property search, favourites and detail pages — stored only in this browser.</p></div>`;
  $$("[data-del-listing]").forEach(b=>b.addEventListener("click",()=>{
   store.set("ke_my_listings",my().filter(p=>p.id!==b.dataset.delListing));
   renderMine();stats();toast("Listing deleted");}));
  $$("[data-edit]").forEach(b=>b.addEventListener("click",()=>{
   const p=my().find(x=>x.id===b.dataset.edit);if(!p)return;
   $("#l-id").value=p.id;$("#l-title").value=p.title;$("#l-type").value=p.type;
   $("#l-area").value=p.area;$("#l-beds").value=p.beds;$("#l-baths").value=p.baths;
   $("#l-price").value=p.price;$("#l-furn").value=p.furnished;$("#l-sqft").value=p.sqft;
   $("#l-desc").value=p.desc;$("#listing-modal-title").textContent="Edit demo listing";
   $("#listing-modal").classList.add("open");}));
 }
 function renderQueues(){
  const v=viewings(),m=maint();
  $("#viewing-list").innerHTML=v.length?`<div style="overflow:auto"><table class="data"><thead><tr>
    <th>Ref</th><th>Property</th><th>When</th><th>Applicant</th><th>Actions</th></tr></thead><tbody>
    ${v.map(r=>`<tr><td class="mono">${esc(r.ref)}</td><td><b>${esc(r.propertyTitle)}</b><br><small>${esc(r.area)}</small></td>
     <td>${esc(r.date)} · ${esc(r.slot)}</td><td>${esc(r.name)}<br><small>${esc(r.email)}</small></td>
     <td><button class="link-btn danger" data-cancel-viewing="${esc(r.ref)}">Cancel</button></td></tr>`).join("")}
    </tbody></table></div>
    <p style="margin-top:1rem"><button class="link-btn danger" id="clear-viewings">Clear all viewing requests</button></p>`
   :`<div class="empty"><span class="big">◷</span><h3>No viewing requests yet</h3>
     <p>Book a viewing and it will appear here, read back from this browser's storage.</p>
     <p style="margin-top:1rem"><a class="btn small" href="book-viewing.html">Book a viewing</a></p></div>`;
  $("#maint-queue").innerHTML=m.length?`<div style="overflow:auto"><table class="data"><thead><tr>
    <th>Ref</th><th>Issue</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${m.map(r=>`<tr><td class="mono">${esc(r.ref)}</td><td><b>${esc(r.title)}</b><br><small>${esc(r.category)}</small></td>
     <td><span class="pill ${r.priority.toLowerCase()}">${esc(r.priority)}</span></td>
     <td><span class="pill ${r.status==="In review"?"review":r.status.toLowerCase()}">${esc(r.status)}</span></td>
     <td>${nextStatus(r.status)?`<button class="link-btn" data-adv-q="${esc(r.ref)}">Advance →</button>`:"✓"}
     <button class="link-btn danger" data-del-q="${esc(r.ref)}">Delete</button></td></tr>`).join("")}
    </tbody></table></div>
    <p style="margin-top:1rem"><button class="link-btn danger" id="clear-maint">Clear all maintenance requests</button></p>`
   :`<div class="empty"><span class="big">⚒</span><h3>Maintenance queue is empty</h3>
     <p>Raise a request in the tracker and it will queue here for the agent view.</p>
     <p style="margin-top:1rem"><a class="btn small" href="maintenance.html">Open maintenance tracker</a></p></div>`;
  $$("[data-cancel-viewing]").forEach(b=>b.addEventListener("click",()=>{
   store.set("ke_viewings",viewings().filter(r=>r.ref!==b.dataset.cancelViewing));
   renderQueues();stats();toast("Viewing cancelled");}));
  $$("[data-adv-q]").forEach(b=>b.addEventListener("click",()=>{
   const v2=maint();const r=v2.find(x=>x.ref===b.dataset.advQ);
   if(r){r.status=nextStatus(r.status);store.set("ke_maintenance",v2);renderQueues();stats();toast(r.ref+" → "+r.status);}}));
  $$("[data-del-q]").forEach(b=>b.addEventListener("click",()=>{
   store.set("ke_maintenance",maint().filter(r=>r.ref!==b.dataset.delQ));
   renderQueues();stats();toast("Request deleted");}));
  const cv=$("#clear-viewings");cv&&cv.addEventListener("click",()=>{store.set("ke_viewings",[]);renderQueues();stats();toast("Viewings cleared");});
  const cm=$("#clear-maint");cm&&cm.addEventListener("click",()=>{store.set("ke_maintenance",[]);renderQueues();stats();toast("Maintenance queue cleared");});
 }
 $("#add-listing").addEventListener("click",()=>{
  $("#listing-form").reset();$("#l-id").value="";
  $("#listing-modal-title").textContent="Add a demo listing";
  $("#listing-modal").classList.add("open");});
 $$("[data-close-modal]").forEach(b=>b.addEventListener("click",()=>$("#listing-modal").classList.remove("open")));
 $("#listing-form").addEventListener("submit",e=>{
  e.preventDefault();
  const title=$("#l-title").value.trim(),price=Number($("#l-price").value);
  let ok=true;
  const setE=(id,msg)=>{const el=document.getElementById(id),m=document.getElementById(id+"-err");
   el.classList.toggle("err",!!msg);m.textContent=msg||"";m.classList.toggle("show",!!msg);if(msg)ok=false;};
  setE("l-title",title.length<4?"Give the listing a title (4+ characters)":"");
  setE("l-price",!(price>=100&&price<=20000)?"Enter a demo rent between £100 and £20,000":"");
  setE("l-area",!$("#l-area").value.trim()?"Enter an area":"");
  if(!ok)return;
  const id=$("#l-id").value||("mine-"+Date.now().toString(36));
  const rec={id,title,type:$("#l-type").value,area:$("#l-area").value.trim(),
   beds:Number($("#l-beds").value),baths:Number($("#l-baths").value),price,
   furnished:$("#l-furn").value,sqft:Number($("#l-sqft").value)||800,added:0,available:"Now",
   img:"1600585154340-be6161a56a0c",gallery:["1600585154340-be6161a56a0c","1600607687939-ce8a6c25118c","1493809842364-78817add7ffb"],
   desc:$("#l-desc").value.trim()||"A demo listing added from the landlord dashboard in this browser.",
   features:["Your demo listing","Added via dashboard","Stored in this browser"]};
  const rows=my();const i=rows.findIndex(p=>p.id===id);
  if(i>=0)rows[i]=rec;else rows.unshift(rec);
  store.set("ke_my_listings",rows);
  $("#listing-modal").classList.remove("open");
  renderMine();stats();toast(i>=0?"Listing updated ✓":"Listing added ✓ — find it in property search");
 });
 stats();renderMine();renderQueues();
}
function pageJournal(){
 let cat="All";
 function render(){
  const list=ARTICLES.filter(a=>cat==="All"||a.cat===cat);
  $("#journal-grid").innerHTML=list.map(a=>`<article class="post reveal in">
   <a class="ph" href="article.html?id=${a.id}"><img src="${U(a.img,900)}" alt="${esc(a.title)} — editorial photograph" loading="lazy"></a>
   <div class="bd"><span class="mono" style="color:var(--copper)">${esc(a.cat)} · ${a.mins} min read</span>
   <h3><a href="article.html?id=${a.id}">${esc(a.title)}</a></h3><p>${esc(a.excerpt)}</p>
   <a class="go link-btn" href="article.html?id=${a.id}" style="margin-top:auto">Read article →</a></div></article>`).join("");
 }
 $$("#journal-filters .chip").forEach(c=>c.addEventListener("click",()=>{
  $$("#journal-filters .chip").forEach(x=>x.setAttribute("aria-pressed","false"));
  c.setAttribute("aria-pressed","true");cat=c.dataset.cat;render();}));
 render();
}
function pageArticle(){
 const id=new URLSearchParams(location.search).get("id");
 const a=ARTICLES.find(x=>x.id===id)||ARTICLES[0];
 document.title=a.title+" — Keystone Estate OS Journal";
 $("#a-cat").textContent=a.cat+" · "+a.mins+" min read";
 $("#a-title").textContent=a.title;
 $("#a-excerpt").textContent=a.excerpt;
 $("#a-img").src=U(a.img,1600);$("#a-img").alt=a.title+" — editorial photograph";
 $("#a-body").innerHTML=a.body.map((p,i)=>i===1?`<blockquote>${esc(a.excerpt)}</blockquote><p>${esc(p)}</p>`:`<p>${esc(p)}</p>`).join("");
 const more=ARTICLES.filter(x=>x.id!==a.id).slice(0,3);
 $("#more-grid").innerHTML=more.map(x=>`<article class="post reveal in">
  <a class="ph" href="article.html?id=${x.id}"><img src="${U(x.img,900)}" alt="${esc(x.title)} — editorial photograph" loading="lazy"></a>
  <div class="bd"><span class="mono" style="color:var(--copper)">${esc(x.cat)}</span>
  <h3><a href="article.html?id=${x.id}">${esc(x.title)}</a></h3>
  <a class="link-btn" href="article.html?id=${x.id}" style="margin-top:auto">Read →</a></div></article>`).join("");
}
function pageContact(){
 $("#contact-form").addEventListener("submit",e=>{
  e.preventDefault();
  const d={name:$("#ct-name").value,email:$("#ct-email").value,topic:$("#ct-topic").value,message:$("#ct-message").value};
  const errs={name:d.name.trim().length<2?"Enter your name":"",email:validEmail(d.email)?"":"Enter a valid email address",
   message:d.message.trim().length<10?"Tell us a little more (10+ characters)":""};
  let ok=true;
  Object.entries(errs).forEach(([k,msg])=>{const el=$("#ct-"+k),m=$("#ct-"+k+"-err");
   el.classList.toggle("err",!!msg);m.textContent=msg;m.classList.toggle("show",!!msg);if(msg)ok=false;});
  if(!ok){toast("A few details need attention");return;}
  const ref=makeRef("EN");
  const all=store.get("ke_enquiries",[]);all.unshift({ref,...d,createdAt:new Date().toISOString()});
  store.set("ke_enquiries",all);
  $("#contact-form").style.display="none";
  const s=$("#contact-success");s.style.display="block";
  $("#contact-ref").textContent=ref;
  toast("Enquiry saved ✓ "+ref);
 });
}
document.addEventListener("DOMContentLoaded",()=>{
 initChrome();
 const page=document.body.dataset.page;
 ({home:pageHome,properties:pageProperties,property:pageProperty,booking:pageBooking,
   maintenance:pageMaintenance,calculator:pageCalculator,dashboard:pageDashboard,
   journal:pageJournal,article:pageArticle,contact:pageContact}[page]||(()=>{}))();
});
}
