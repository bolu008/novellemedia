"use strict";
/* TABLECRAFT — Novelle Media portfolio concept. Demo data only; localStorage persistence. */
const U = id => `https://images.unsplash.com/${id}?q=80&w=1400&auto=format&fit=crop`;

const DISHES = [
 {id:"charred-leek",name:"Charred Leek & Whipped Goat Cheese",course:"Starters",price:14,tags:["vegetarian"],img:"photo-1546069901-ba9599a7e63c",desc:"Ember-charred leeks, whipped goat cheese, honey, toasted seeds and grilled sourdough.",ingredients:["Leek","Goat cheese","Honey","Pumpkin seeds","Sourdough","Thyme"],allergens:["Milk","Gluten"],kcal:420,spice:0,time:"15 min"},
 {id:"seared-scallops",name:"Seared Scallops, Brown Butter",course:"Starters",price:19,tags:["gluten-free"],img:"photo-1551218808-94e220e084d2",desc:"Hand-dived scallops, brown butter, cauliflower silk and lemon pearls.",ingredients:["Scallops","Butter","Cauliflower","Lemon","Chives"],allergens:["Molluscs","Milk"],kcal:380,spice:0,time:"12 min"},
 {id:"burrata-heirloom",name:"Burrata & Heirloom Tomato",course:"Starters",price:16,tags:["vegetarian","gluten-free"],img:"photo-1540420773420-3366772f4999",desc:"Creamy burrata, heirloom tomatoes, basil oil and aged balsamic.",ingredients:["Burrata","Tomato","Basil","Balsamic","Olive oil"],allergens:["Milk"],kcal:460,spice:0,time:"10 min"},
 {id:"spiced-soup",name:"Roasted Pepper & Chilli Soup",course:"Starters",price:12,tags:["vegan","gluten-free","spicy"],img:"photo-1547592180-85f173990554",desc:"Slow-roasted peppers, smoked chilli, coconut and herb oil. Warming, with a gentle kick.",ingredients:["Red pepper","Chilli","Coconut","Onion","Garlic","Coriander"],allergens:[],kcal:310,spice:2,time:"10 min"},
 {id:"garden-bowl",name:"Garden Grain Bowl",course:"Mains",price:18,tags:["vegan"],img:"photo-1512621776951-a57141f2eefd",desc:"Ancient grains, charred greens, avocado, pickled onion and green goddess dressing.",ingredients:["Quinoa","Kale","Avocado","Edamame","Tahini","Lemon"],allergens:["Sesame","Soya"],kcal:640,spice:0,time:"18 min"},
 {id:"salmon-miso",name:"Miso-Glazed Salmon",course:"Mains",price:29,tags:["gluten-free"],img:"photo-1467003909585-2f8a72700288",desc:"Miso-lacquered salmon, sesame greens, ginger dashi and crispy skin.",ingredients:["Salmon","Miso","Ginger","Pak choi","Sesame"],allergens:["Fish","Soya","Sesame"],kcal:720,spice:0,time:"22 min"},
 {id:"ribeye",name:"Dry-Aged Ribeye, Bone-Marrow Butter",course:"Mains",price:38,tags:["gluten-free"],img:"photo-1600891964092-4316c288032e",desc:"28-day aged ribeye, bone-marrow butter, triple-cooked chips and watercress.",ingredients:["Beef","Butter","Potato","Watercress","Garlic"],allergens:["Milk"],kcal:980,spice:0,time:"30 min"},
 {id:"wild-mushroom-pasta",name:"Wild Mushroom Tagliatelle",course:"Mains",price:22,tags:["vegetarian"],img:"photo-1473093295043-cdd812d0e601",desc:"Hand-cut pasta, wild mushrooms, parmesan, truffle oil and crispy sage.",ingredients:["Pasta","Mushrooms","Parmesan","Truffle","Sage","Cream"],allergens:["Gluten","Egg","Milk"],kcal:780,spice:0,time:"20 min"},
 {id:"harissa-chicken",name:"Harissa Half Chicken",course:"Mains",price:26,tags:["spicy","gluten-free"],img:"photo-1504674900247-0877df9cc836",desc:"Harissa-marinated chicken, charred lemon, herbed couscous alternative of cauliflower rice.",ingredients:["Chicken","Harissa","Lemon","Cauliflower","Herbs"],allergens:[],kcal:810,spice:3,time:"28 min"},
 {id:"aubergine-katsu",name:"Aubergine Katsu Curry",course:"Mains",price:21,tags:["vegan","spicy"],img:"photo-1455619452474-d2be8b1e70cd",desc:"Panko aubergine, spiced curry sauce, pickled ginger and steamed rice.",ingredients:["Aubergine","Curry spices","Rice","Ginger","Spring onion"],allergens:["Gluten"],kcal:740,spice:2,time:"24 min"},
 {id:"sea-bass",name:"Pan-Fried Sea Bass",course:"Mains",price:31,tags:["gluten-free"],img:"photo-1432139555190-58524dae6a55",desc:"Sea bass, fennel, citrus beurre blanc and samphire.",ingredients:["Sea bass","Fennel","Orange","Butter","Samphire"],allergens:["Fish","Milk"],kcal:680,spice:0,time:"24 min"},
 {id:"margherita",name:"Wood-Fired Margherita",course:"Mains",price:17,tags:["vegetarian"],img:"photo-1565299624946-b28f40a0ae38",desc:"San Marzano tomato, fior di latte, basil and cold-pressed olive oil on blistered dough.",ingredients:["Dough","Tomato","Mozzarella","Basil"],allergens:["Gluten","Milk"],kcal:860,spice:0,time:"14 min"},
 {id:"chocolate-fondant",name:"Dark Chocolate Fondant",course:"Desserts",price:13,tags:["vegetarian"],img:"photo-1551024506-0bccd828d307",desc:"Molten-centred fondant, salted caramel and vanilla bean ice cream.",ingredients:["Chocolate","Butter","Egg","Caramel","Vanilla"],allergens:["Egg","Milk","Gluten"],kcal:620,spice:0,time:"16 min"},
 {id:"berry-pavlova",name:"Berry Pavlova",course:"Desserts",price:12,tags:["vegetarian","gluten-free"],img:"photo-1565958011703-44f9829ba187",desc:"Crisp meringue, mascarpone cloud and macerated seasonal berries.",ingredients:["Egg white","Mascarpone","Berries","Mint"],allergens:["Egg","Milk"],kcal:480,spice:0,time:"10 min"},
 {id:"panna-cotta",name:"Vanilla Panna Cotta",course:"Desserts",price:11,tags:["vegetarian","gluten-free"],img:"photo-1488477181946-6428a0291777",desc:"Silky vanilla panna cotta, poached rhubarb and almond crumble.",ingredients:["Cream","Vanilla","Rhubarb","Almond"],allergens:["Milk","Nuts"],kcal:440,spice:0,time:"10 min"},
 {id:"citrus-spritz",name:"Blood Orange Spritz (0%)",course:"Drinks",price:9,tags:["vegan","gluten-free"],img:"photo-1470337458703-46ad1756a187",desc:"Blood orange, rosemary, tonic and smoked salt. Zero alcohol, all ceremony.",ingredients:["Blood orange","Rosemary","Tonic"],allergens:[],kcal:110,spice:0,time:"5 min"},
 {id:"house-red",name:"House Red — Demo Pour",course:"Drinks",price:11,tags:["vegan","gluten-free"],img:"photo-1510812431401-41d2bd2722f3",desc:"A generous demo pour described for the concept menu; production would list the real cellar.",ingredients:["Grapes"],allergens:["Sulphites"],kcal:150,spice:0,time:"5 min"},
 {id:"espresso-tonic",name:"Espresso Tonic",course:"Drinks",price:7,tags:["vegan","gluten-free"],img:"photo-1514362545857-3bc16c4c7d1b",desc:"Double espresso over artisan tonic, orange oils and ice.",ingredients:["Coffee","Tonic","Orange"],allergens:[],kcal:60,spice:0,time:"5 min"}
];

const ZONES = [
 {id:"window",name:"Window",blurb:"Street-facing banquettes and golden-hour light."},
 {id:"terrace",name:"Terrace",blurb:"Heated outdoor tables under festoon lights."},
 {id:"bar",name:"Chef's Bar",blurb:"Counter seats watching the pass."},
 {id:"private",name:"Private Room",blurb:"One long table behind the wine wall."}
];
const TABLES = [
 {id:"W1",zone:"window",capacity:2,shape:"round"},{id:"W2",zone:"window",capacity:2,shape:"round"},
 {id:"W3",zone:"window",capacity:4,shape:"rect"},{id:"W4",zone:"window",capacity:4,shape:"rect"},
 {id:"T1",zone:"terrace",capacity:2,shape:"round"},{id:"T2",zone:"terrace",capacity:4,shape:"rect"},
 {id:"T3",zone:"terrace",capacity:6,shape:"rect"},{id:"T4",zone:"terrace",capacity:4,shape:"round"},
 {id:"B1",zone:"bar",capacity:2,shape:"round"},{id:"B2",zone:"bar",capacity:2,shape:"round"},
 {id:"B3",zone:"bar",capacity:4,shape:"rect"},
 {id:"P1",zone:"private",capacity:10,shape:"rect"},{id:"P2",zone:"private",capacity:8,shape:"rect"}
];
const SLOTS = ["17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30"];

const ARTICLES = [
 {id:"art-of-the-table",title:"The Art of the Table: Why Layout Is Hospitality",cat:"Hospitality",read:"5 min",img:"photo-1414235077428-338989a2e8c0",excerpt:"A floor plan is a promise. How spacing, sightlines and zones shape the way a meal feels.",body:["Walk into a dining room and you feel it before you taste anything: the distance between tables, the path a server takes, whether your chair faces a wall or a window. Layout is not decoration — it is the first course.","Good operators zone a room the way chefs plate a dish. Window seats sell light. Bar counters sell theatre. A private room sells privacy. Each zone carries a different pace, and pacing is what turns a booking into an evening.","That is why TABLECRAFT treats tables as inventory with character, not identical units. Capacity matters, but so does fit: a table for two at the window and a table for two at the bar are two different products.","When availability is honest and specific, guests choose better, no-shows drop in spirit if not in statistics, and the room fills the way it was designed to."]},
 {id:"seasonal-menu",title:"Writing a Menu That Reads Like a Story",cat:"Kitchen",read:"4 min",img:"photo-1476124369491-e7addf5db371",excerpt:"Course order, naming and the quiet psychology of the page a guest reads first.",body:["A menu is the most-read document in any restaurant. Guests scan it for safety — something familiar — then for adventure. The craft is ordering those two impulses so neither wins too early.","Starters should wake the palate, not fill it. Mains carry the argument. Desserts are the encore, priced and named so saying yes feels easy.","Dietary clarity is part of the story too. When vegetarian, vegan and gluten-free dishes are labelled plainly, nobody has to interrogate a server — and the kitchen's care shows on the page.","In this concept, every dish carries ingredients and allergens up front, because trust is an ingredient too."]},
 {id:"peak-hours",title:"Peak Hours, Calm Rooms: Pacing a Friday Night",cat:"Operations",read:"6 min",img:"photo-1514933651103-005eec06c04b",excerpt:"Staggered slots, honest waitlists and why 19:30 is a cliff edge.",body:["Every restaurant knows the cliff: the half hour when everyone wants to arrive at once. The kitchen feels it, the bar feels it, and guests feel it most of all.","Staggering slots by fifteen or thirty minutes smooths the wave. Showing real availability — rather than accepting every request and hoping — keeps the room calm and the food on time.","A waitlist, handled honestly, is a kindness. It tells guests where they stand and gives the host stand a bench of ready tables when plans change.","This demo models that pacing with deterministic availability, so you can feel how a Friday fills without a single real booking."]},
 {id:"private-dining",title:"Private Dining Without the Awkwardness",cat:"Events",read:"4 min",img:"photo-1517248135467-4c7edcad34c4",excerpt:"One long table, a set menu and the details that make a group feel looked after.",body:["Groups fail on logistics, not goodwill: unclear menus, split bills, a table that seats eight squeezed for ten. Private dining done well removes every one of those frictions before the night begins.","A set menu with choices, agreed in advance, lets the kitchen perform and lets guests relax. Capacity honesty matters — a table for eight should seat eight comfortably.","The enquiry flow in this concept captures party size, occasion and dietary needs up front, because the best events are mostly decided before anyone sits down."]},
 {id:"zero-proof",title:"Zero-Proof, Full Ceremony",cat:"Drinks",read:"3 min",img:"photo-1470337458703-46ad1756a187",excerpt:"The drinks list grew up: spritzes and tonics that keep the ritual, drop the alcohol.",body:["The most interesting corner of a modern drinks list is often the alcohol-free one. Blood orange, rosemary, smoked salt — ceremony without compromise.","Guests choosing zero-proof are not opting out of the evening; they are opting into flavour. Lists that treat those drinks as an afterthought miss the point and the sale.","Our concept menu gives them equal billing, equal description and equal care."]},
 {id:"host-stand",title:"The Host Stand Is a Control Room",cat:"Operations",read:"5 min",img:"photo-1552566626-52f8b828add9",excerpt:"Covers by day, zone occupancy, peak curves — what a manager actually watches.",body:["From the door, a good host reads the whole room: which zones are turning, where the kitchen is in its rhythm, which table will free up in twenty minutes.","Modern tools simply make that reading visible. Covers by day show the week's shape. Peak-hour curves show where staffing should bend. Zone occupancy shows whether the terrace is carrying its weight.","The insights panel in this concept is demo data, clearly labelled — but the questions it answers are the real ones every manager asks."]}
];

/* ---------- pure logic (also unit-tested in Node) ---------- */
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return Math.abs(h)}
/* Deterministic demo availability: peak slots fill faster. */
function isTableBookedDemo(date,time,tableId){
  const peak = (time==="19:00"||time==="19:30"||time==="20:00") ? 58 : (time==="18:30"||time==="20:30") ? 42 : 26;
  return (hashStr(`${date}|${time}|${tableId}`)%100) < peak;
}
function tableStatus(date,time,party,table,userBookings){
  const takenByUser = (userBookings||[]).some(b=>b.date===date&&b.time===time&&b.tableId===table.id&&b.status!=="cancelled");
  if(takenByUser) return "booked";
  if(isTableBookedDemo(date,time,table.id)) return "booked";
  if(table.capacity < party) return "small";
  return "free";
}
function availableTables(date,time,party,userBookings,zone){
  return TABLES.filter(t=>(!zone||zone==="any"||t.zone===zone)&&tableStatus(date,time,party,t,userBookings)==="free");
}
function slotFreeCount(date,time,party,userBookings){return availableTables(date,time,party,userBookings).length}
function makeRef(prefix,seed){
  const chars="ABCDEFGHJKMNPQRSTUVWXYZ23456789";let out="";
  let h=hashStr(seed+Date.now()+Math.random());
  for(let i=0;i<6;i++){h=Math.imul(h^ (h>>>13),16777619);out+=chars[Math.abs(h)%chars.length]}
  return `${prefix}-${out}`;
}
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||"").trim())}
function validPhone(v){return /^[+()\-.\s\d]{7,}$/.test(String(v||"").trim())}
function filterDishes(dishes,{q="",course="All",tags=[],sort="featured"}={}){
  let out=dishes.filter(d=>{
    if(course!=="All"&&d.course!==course)return false;
    if(tags.length&&!tags.every(t=>d.tags.includes(t)))return false;
    if(q){const hay=(d.name+" "+d.desc+" "+d.ingredients.join(" ")).toLowerCase();if(!hay.includes(q.toLowerCase()))return false}
    return true;
  });
  if(sort==="price-asc")out=[...out].sort((a,b)=>a.price-b.price);
  if(sort==="price-desc")out=[...out].sort((a,b)=>b.price-a.price);
  if(sort==="name")out=[...out].sort((a,b)=>a.name.localeCompare(b.name));
  return out;
}
function validateGuest(g){
  const errors={};
  if(!g.name||g.name.trim().length<2)errors.name="Please enter the guest name.";
  if(!validEmail(g.email))errors.email="Enter a valid email address.";
  if(!validPhone(g.phone))errors.phone="Enter a valid phone number.";
  return errors;
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={DISHES,TABLES,ZONES,SLOTS,ARTICLES,hashStr,isTableBookedDemo,tableStatus,availableTables,slotFreeCount,makeRef,validEmail,validPhone,filterDishes,validateGuest};
}

/* ---------- browser layer ---------- */
if(typeof document!=="undefined"){
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={
  get(k,f){try{const v=localStorage.getItem("tablecraft:"+k);return v?JSON.parse(v):f}catch(e){return f}},
  set(k,v){try{localStorage.setItem("tablecraft:"+k,JSON.stringify(v))}catch(e){}}
};
const bookings=()=>store.get("bookings",[]);
const waitlist=()=>store.get("waitlist",[]);
const money=n=>"$"+Number(n).toFixed(0);
const zoneName=id=>(ZONES.find(z=>z.id===id)||{}).name||id;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function fmtDate(iso){if(!iso)return"—";const d=new Date(iso+"T12:00:00");return d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}
function todayISO(offset=0){const d=new Date();d.setDate(d.getDate()+offset);return d.toISOString().slice(0,10)}
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=msg;requestAnimationFrame(()=>t.classList.add("show"));clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
function tagHTML(tags){return tags.map(t=>`<span class="tag ${t==="vegan"?"vegan":t==="spicy"?"spicy":t==="gluten-free"?"gf":""}">${t}</span>`).join("")}
function dishCard(d){return `<article class="card reveal in"><a href="dish.html?id=${d.id}" aria-label="View ${esc(d.name)}"><div class="thumb"><img src="${U(d.img)}" alt="${esc(d.name)}" loading="lazy"></div></a>
 <div class="body"><div class="eyebrow" style="font-size:.64rem">${d.course}</div><h3 style="margin:.45rem 0">${esc(d.name)}</h3><p>${esc(d.desc)}</p>
 <div class="tags">${tagHTML(d.tags)}${d.spice?`<span class="tag spicy">${"🌶".repeat(d.spice)} heat</span>`:""}</div>
 <div class="card-foot"><span class="price">${money(d.price)} <small style="font-size:.68rem;color:var(--muted)">demo</small></span><a class="link-arrow" href="dish.html?id=${d.id}">View dish →</a></div></div></article>`}

/* chrome: drawer, veil, reveals, magnetic-ish buttons */
document.addEventListener("DOMContentLoaded",()=>{
  const burger=$(".burger"),drawer=$(".drawer");
  if(burger&&drawer){
    const setOpen=o=>{drawer.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""};
    burger.addEventListener("click",()=>setOpen(true));
    $$("[data-close-drawer]",drawer).forEach(el=>el.addEventListener("click",()=>setOpen(false)));
    document.addEventListener("keydown",e=>{if(e.key==="Escape")setOpen(false)});
  }
  const veil=document.createElement("div");veil.className="page-veil";veil.textContent="TABLECRAFT";document.body.appendChild(veil);
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$("a[href]").forEach(a=>{
    const href=a.getAttribute("href");
    if(!href||href.startsWith("#")||href.startsWith("http")||href.startsWith("mailto:")||a.target==="_blank")return;
    a.addEventListener("click",e=>{
      if(reduced||e.metaKey||e.ctrlKey)return;
      e.preventDefault();veil.classList.add("go");
      setTimeout(()=>{location.href=href},330);
    });
  });
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  $$(".reveal").forEach(el=>io.observe(el));
  /* parallax */
  const px=$$("[data-parallax]");
  if(px.length&&!reduced){
    addEventListener("scroll",()=>{px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translateY(${(r.top-innerHeight/2)*-0.06}px) scale(1.12)`})},{passive:true});
  }
  initCarousel(); initMenu(); initDish(); initAvailability(); initReservation(); initDashboard(); initInsights(); initJournal(); initArticle(); initForms(); initHome();
});

function initHome(){
  const feat=$("#featured-dishes"); if(feat) feat.innerHTML=DISHES.filter(d=>["seared-scallops","salmon-miso","chocolate-fondant"].includes(d.id)).map(dishCard).join("");
  const zones=$("#zone-cards");
  if(zones){
    const imgs={window:"photo-1414235077428-338989a2e8c0",terrace:"photo-1476124369491-e7addf5db371",bar:"photo-1514933651103-005eec06c04b",private:"photo-1517248135467-4c7edcad34c4"};
    zones.innerHTML=ZONES.map((z,i)=>`<a class="zone-card reveal in" href="availability.html?zone=${z.id}"><img src="${U(imgs[z.id])}" alt="${z.name} seating at Tablecraft (demo imagery)" loading="lazy"><div class="zc"><h3>${z.name}</h3><p>${z.blurb}</p><span class="link-arrow" style="color:var(--orange2)">Check tables →</span></div></a>`).join("");
  }
  const quick=$("#quick-check");
  if(quick){
    quick.addEventListener("submit",e=>{e.preventDefault();
      const d=$("#q-date").value,t=$("#q-time").value,p=$("#q-party").value;
      location.href=`availability.html?date=${d}&time=${t}&party=${p}`;});
    $("#q-date").min=todayISO();$("#q-date").value=todayISO(1);
    $("#q-time").innerHTML=SLOTS.map(s=>`<option ${s==="19:30"?"selected":""}>${s}</option>`).join("");
  }
}

/* carousel */
function initCarousel(){
  const track=$("#car-track"); if(!track)return;
  const slides=[
    {img:"photo-1414235077428-338989a2e8c0",title:"Signature: Seared Scallops, Brown Butter",text:"Hand-dived scallops, cauliflower silk, lemon pearls — the plate the room is known for in this concept.",href:"dish.html?id=seared-scallops"},
    {img:"photo-1467003909585-2f8a72700288",title:"Miso-Glazed Salmon",text:"Lacquered, sesame greens and ginger dashi. Gluten-free and quietly theatrical.",href:"dish.html?id=salmon-miso"},
    {img:"photo-1551024506-0bccd828d307",title:"Dark Chocolate Fondant",text:"A molten centre, salted caramel, vanilla bean ice cream. Order it when you sit down.",href:"dish.html?id=chocolate-fondant"},
    {img:"photo-1514933651103-005eec06c04b",title:"The Chef's Bar",text:"Counter seats at the pass — watch every plate leave the kitchen.",href:"availability.html?zone=bar"}
  ];
  track.innerHTML=slides.map(s=>`<div class="car-slide"><img src="${U(s.img)}" alt="${esc(s.title)}"><div class="car-caption"><h3>${s.title}</h3><p>${s.text}</p><a class="btn light small" style="margin-top:1rem" href="${s.href}"><span>Explore</span></a></div></div>`).join("");
  const dots=$("#car-dots");let i=0,timer;
  dots.innerHTML=slides.map((_,n)=>`<button class="car-dot" aria-label="Go to slide ${n+1}" aria-current="${n===0}"></button>`).join("");
  const go=n=>{i=(n+slides.length)%slides.length;track.style.transform=`translateX(-${i*100}%)`;$$(".car-dot",dots).forEach((d,k)=>d.setAttribute("aria-current",k===i))};
  $$(".car-dot",dots).forEach((d,k)=>d.addEventListener("click",()=>{go(k);restart()}));
  $("#car-prev").addEventListener("click",()=>{go(i-1);restart()});
  $("#car-next").addEventListener("click",()=>{go(i+1);restart()});
  const vp=$("#car-viewport");vp.tabIndex=0;vp.setAttribute("aria-label","Signature dishes carousel. Use arrow keys.");
  vp.addEventListener("keydown",e=>{if(e.key==="ArrowRight")go(i+1);if(e.key==="ArrowLeft")go(i-1)});
  let startX=null;
  vp.addEventListener("pointerdown",e=>startX=e.clientX);
  vp.addEventListener("pointerup",e=>{if(startX===null)return;const dx=e.clientX-startX;if(Math.abs(dx)>45)go(i+(dx<0?1:-1));startX=null});
  const restart=()=>{clearInterval(timer);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)timer=setInterval(()=>go(i+1),6000)};
  vp.addEventListener("mouseenter",()=>clearInterval(timer));vp.addEventListener("mouseleave",restart);restart();
}

/* menu explorer */
function initMenu(){
  const grid=$("#menu-grid"); if(!grid)return;
  const state={q:"",course:"All",tags:new Set(),sort:"featured"};
  const params=new URLSearchParams(location.search);
  if(params.get("course"))state.course=params.get("course");
  const render=()=>{
    const out=filterDishes(DISHES,{q:state.q,course:state.course,tags:[...state.tags],sort:state.sort});
    $("#menu-count").textContent=`${out.length} dish${out.length===1?"":"es"} · demo menu & prices`;
    grid.innerHTML=out.length?out.map(dishCard).join(""):
      `<div class="empty" style="grid-column:1/-1"><h3>Nothing matches that craving</h3><p>Try clearing a filter — the kitchen is generous, the search is literal.</p><button class="btn" id="menu-reset"><span>Clear all filters</span></button></div>`;
    const r=$("#menu-reset"); if(r)r.addEventListener("click",()=>{state.q="";state.course="All";state.tags.clear();state.sort="featured";$("#menu-search").value="";$("#menu-sort").value="featured";syncChips();render()});
  };
  const syncChips=()=>{
    $$("[data-course]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.course===state.course));
    $$("[data-tag]").forEach(c=>c.setAttribute("aria-pressed",state.tags.has(c.dataset.tag)));
  };
  $("#menu-search").addEventListener("input",e=>{state.q=e.target.value;render()});
  $("#menu-sort").addEventListener("change",e=>{state.sort=e.target.value;render()});
  $$("[data-course]").forEach(c=>c.addEventListener("click",()=>{state.course=c.dataset.course;syncChips();render()}));
  $$("[data-tag]").forEach(c=>c.addEventListener("click",()=>{const t=c.dataset.tag;state.tags.has(t)?state.tags.delete(t):state.tags.add(t);syncChips();render()}));
  syncChips();render();
}

function initDish(){
  const el=$("#dish-detail"); if(!el)return;
  const id=new URLSearchParams(location.search).get("id");
  const d=DISHES.find(x=>x.id===id)||DISHES[0];
  document.title=`${d.name} — Tablecraft (Portfolio Concept)`;
  el.innerHTML=`
   <div class="dish-img"><img src="${U(d.img)}" alt="${esc(d.name)}"></div>
   <div><p class="crumbs"><a href="index.html">Home</a> / <a href="menu.html">Menu</a> / ${esc(d.name)}</p>
   <p class="eyebrow">${d.course} · demo dish</p><h1 style="font-size:clamp(2.2rem,4.5vw,3.6rem);margin:.7rem 0">${esc(d.name)}</h1>
   <p class="lead">${esc(d.desc)}</p><div class="tags">${tagHTML(d.tags)}${d.spice?`<span class="tag spicy">${"🌶".repeat(d.spice)} heat level ${d.spice}/3</span>`:""}</div>
   <p class="price" style="font-size:2rem">${money(d.price)} <small style="font-size:.75rem;color:var(--muted)">demo price</small></p>
   <ul class="spec-list">
     <li><b>Ingredients</b><span>${d.ingredients.join(", ")}</span></li>
     <li><b>Allergens</b><span>${d.allergens.length?d.allergens.join(", "):"None of the 14 major allergens in this demo recipe"}</span></li>
     <li><b>Energy</b><span>${d.kcal} kcal (demo)</span></li>
     <li><b>Kitchen time</b><span>${d.time}</span></li>
   </ul>
   <div class="demo-note">Allergen information here is illustrative for the portfolio concept. A production menu would be maintained by the kitchen and verified against real recipes.</div>
   <div style="display:flex;gap:.8rem;flex-wrap:wrap"><a class="btn primary" href="reservations.html"><span>Book a table to try it</span></a><a class="btn ghost" href="menu.html?course=${encodeURIComponent(d.course)}"><span>More ${d.course.toLowerCase()}</span></a></div></div>`;
  const rel=$("#dish-related");
  if(rel)rel.innerHTML=DISHES.filter(x=>x.course===d.course&&x.id!==d.id).slice(0,3).map(dishCard).join("");
}

/* table map renderer shared by availability + booking */
function tableMapHTML(date,time,party,selectedId){
  return ZONES.map(z=>{
    const tables=TABLES.filter(t=>t.zone===z.id);
    return `<div class="map-zone"><h3>${z.name}</h3><div class="tables">${tables.map(t=>{
      const st=tableStatus(date,time,party,t,bookings());
      const label=st==="free"?"Available":st==="booked"?"Booked":"Seats "+t.capacity+" max";
      return `<button type="button" class="table-tile ${t.shape} ${st} ${selectedId===t.id?"selected":""}" data-table="${t.id}" ${st!=="free"?"disabled":""} aria-pressed="${selectedId===t.id}" aria-label="Table ${t.id}, ${z.name}, seats ${t.capacity}, ${label}">
        <span class="shape">${t.id}</span><small>Seats ${t.capacity}</small><span class="status">${label}</span></button>`}).join("")}</div></div>`;
  }).join("");
}
function slotButtonsHTML(date,party,selected){
  return SLOTS.map(s=>{const n=slotFreeCount(date,s,party,bookings());
    return `<button type="button" class="slot ${n===0?"full-slot":""}" data-slot="${s}" aria-pressed="${selected===s}">${s}<span class="left">${n===0?"full — waitlist":n+" table"+(n===1?"":"s")+" free"}</span></button>`}).join("");
}

/* availability page */
function initAvailability(){
  const map=$("#avail-map"); if(!map)return;
  const p=new URLSearchParams(location.search);
  const dateEl=$("#a-date"),partyEl=$("#a-party"),zoneEl=$("#a-zone");
  dateEl.min=todayISO();dateEl.value=p.get("date")||todayISO(1);
  partyEl.value=p.get("party")||"2"; if(p.get("zone"))zoneEl.value=p.get("zone");
  let time=p.get("time")||"19:30", selected=null;
  const render=()=>{
    $("#a-slots").innerHTML=slotButtonsHTML(dateEl.value,+partyEl.value,time);
    $$("#a-slots .slot").forEach(b=>b.addEventListener("click",()=>{time=b.dataset.slot;selected=null;render()}));
    map.innerHTML=tableMapHTML(dateEl.value,time,+partyEl.value,selected);
    if(zoneEl.value!=="any"){ /* dim other zones */
      $$(".map-zone",map).forEach((z,i)=>{z.style.opacity=ZONES[i].id===zoneEl.value?"1":".35"});
    }
    $$("[data-table]",map).forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.table;render()}));
    const free=availableTables(dateEl.value,time,+partyEl.value,bookings());
    $("#avail-summary").innerHTML=free.length
      ? `<strong>${free.length} table${free.length===1?"":"s"} available</strong> on ${fmtDate(dateEl.value)} at ${time} for ${partyEl.value} guest${partyEl.value==="1"?"":"s"} (demo availability). ${selected?`Table <strong>${selected}</strong> selected.`:"Pick a table on the map, then continue."}`
      : `<strong>No tables free</strong> at ${time} on ${fmtDate(dateEl.value)} for ${partyEl.value} guests in this demo. Join the waitlist and we'll hold your place in the queue.`;
    const cta=$("#avail-cta");
    cta.innerHTML=free.length
      ? `<a class="btn primary" href="reservations.html?date=${dateEl.value}&time=${time}&party=${partyEl.value}${selected?`&table=${selected}`:""}"><span>Continue to reservation →</span></a>`
      : `<button class="btn primary" id="open-waitlist"><span>Join the waitlist</span></button>`;
    const wl=$("#open-waitlist"); if(wl)wl.addEventListener("click",()=>openWaitlist({date:dateEl.value,time,party:+partyEl.value}));
  };
  [dateEl,partyEl,zoneEl].forEach(el=>el.addEventListener("change",()=>{selected=null;render()}));
  render();
}

/* waitlist modal (injected) */
function openWaitlist(ctx){
  let modal=$("#waitlist-modal");
  if(!modal){
    modal=document.createElement("div");modal.className="modal";modal.id="waitlist-modal";
    modal.innerHTML=`<div class="scrim" data-close></div><div class="box" role="dialog" aria-modal="true" aria-labelledby="wl-title">
     <button class="close" data-close aria-label="Close waitlist form">✕</button>
     <p class="eyebrow">Waitlist</p><h2 id="wl-title" style="font-size:1.9rem;margin:.5rem 0">Join the waitlist</h2>
     <p style="color:var(--muted)" id="wl-context"></p>
     <form id="wl-form" novalidate style="margin-top:1.4rem"><div class="form-grid">
       <div class="field"><label for="wl-name">Full name</label><input id="wl-name" autocomplete="name"><span class="err"></span></div>
       <div class="field"><label for="wl-phone">Phone</label><input id="wl-phone" type="tel" autocomplete="tel"><span class="err"></span></div>
       <div class="field full"><label for="wl-email">Email</label><input id="wl-email" type="email" autocomplete="email"><span class="err"></span></div>
     </div>
     <div class="demo-note">Demo only — your waitlist place is saved in this browser (localStorage), not sent to a restaurant.</div>
     <button class="btn primary" style="width:100%;justify-content:center" type="submit"><span>Save my place</span></button></form>
     <div id="wl-done" style="display:none;text-align:center"></div></div>`;
    document.body.appendChild(modal);
    $$("[data-close]",modal).forEach(el=>el.addEventListener("click",()=>modal.classList.remove("open")));
    document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.remove("open")});
  }
  $("#wl-context").textContent=`${fmtDate(ctx.date)} · ${ctx.time} · ${ctx.party} guest${ctx.party===1?"":"s"} (demo availability)`;
  $("#wl-form").style.display="";$("#wl-done").style.display="none";
  modal.classList.add("open");$("#wl-name").focus();
  $("#wl-form").onsubmit=e=>{
    e.preventDefault();
    const g={name:$("#wl-name").value,email:$("#wl-email").value,phone:$("#wl-phone").value};
    const errors=validateGuest(g);let ok=true;
    [["name","#wl-name"],["email","#wl-email"],["phone","#wl-phone"]].forEach(([k,sel])=>{
      const f=$(sel).closest(".field");f.classList.toggle("invalid",!!errors[k]);$(".err",f).textContent=errors[k]||"";if(errors[k])ok=false;});
    if(!ok)return;
    const entry={ref:makeRef("TC-WL",g.email+ctx.date+ctx.time),...ctx,...g,status:"waitlist",createdAt:new Date().toISOString()};
    const list=waitlist();list.unshift(entry);store.set("waitlist",list);
    $("#wl-form").style.display="none";
    const done=$("#wl-done");done.style.display="block";
    done.innerHTML=`<div class="success"><div class="tick">✓</div><h3>You're on the list, ${esc(g.name.split(" ")[0])}</h3><div class="ref-code">${entry.ref}</div>
      <p style="color:var(--muted)">Saved in this browser. Manage it any time from your guest dashboard.</p>
      <a class="btn" href="dashboard.html" style="margin-top:1rem"><span>Open guest dashboard</span></a></div>`;
    toast("Waitlist place saved — "+entry.ref);
  };
}

/* reservation flow */
function initReservation(){
  const root=$("#booking-root"); if(!root)return;
  const p=new URLSearchParams(location.search);
  const state={step:1,date:p.get("date")||todayISO(1),time:p.get("time")||"19:30",party:+(p.get("party")||2),
    zone:"any",tableId:p.get("table")||null,occasion:"",name:"",email:"",phone:"",notes:""};
  const dateEl=$("#b-date"),partyEl=$("#b-party"),zoneEl=$("#b-zone");
  dateEl.min=todayISO();dateEl.value=state.date;partyEl.value=String(state.party);
  const summary=()=>{
    const t=TABLES.find(x=>x.id===state.tableId);
    $("#sum-rows").innerHTML=`
      <div class="row"><dt>Date</dt><dd>${fmtDate(state.date)}</dd></div>
      <div class="row"><dt>Time</dt><dd>${state.time}</dd></div>
      <div class="row"><dt>Party</dt><dd>${state.party} guest${state.party===1?"":"s"}</dd></div>
      <div class="row"><dt>Table</dt><dd>${t?`${t.id} · ${zoneName(t.zone)} (seats ${t.capacity})`:"Not chosen yet"}</dd></div>
      <div class="row"><dt>Guest</dt><dd>${esc(state.name)||"—"}</dd></div>
      <div class="row"><dt>Occasion</dt><dd>${esc(state.occasion)||"—"}</dd></div>`;
  };
  const goStep=n=>{
    state.step=n;
    $$(".step-pane").forEach(pn=>pn.classList.toggle("active",+pn.dataset.step===n));
    $$(".step-pill").forEach(pill=>{const s=+pill.dataset.step;pill.classList.toggle("active",s===n);pill.classList.toggle("done",s<n)});
    summary();root.scrollIntoView({behavior:"smooth",block:"start"});
  };
  const renderSlots=()=>{
    $("#b-slots").innerHTML=slotButtonsHTML(state.date,state.party,state.time);
    $$("#b-slots .slot").forEach(b=>b.addEventListener("click",()=>{state.time=b.dataset.slot;state.tableId=null;renderSlots();renderTables();summary()}));
  };
  const renderTables=()=>{
    $("#b-map").innerHTML=tableMapHTML(state.date,state.time,state.party,state.tableId);
    $$("#b-map [data-table]").forEach(b=>b.addEventListener("click",()=>{state.tableId=b.dataset.table;renderTables();summary()}));
    const free=availableTables(state.date,state.time,state.party,bookings(),state.zone==="any"?null:state.zone);
    $("#b-table-note").innerHTML=free.length
      ? `${free.length} table${free.length===1?"":"s"} fit your party at ${state.time} (demo availability). ${state.tableId?`Selected: <strong>${state.tableId}</strong>.`:"Choose one to continue."}`
      : `No tables fit ${state.party} guests at ${state.time} on ${fmtDate(state.date)} in this demo. Try another slot — or join the waitlist.`;
    $("#b-waitlist-wrap").style.display=free.length?"none":"block";
    $("#to-step3").disabled=!state.tableId;
  };
  dateEl.addEventListener("change",()=>{state.date=dateEl.value||todayISO(1);state.tableId=null;renderSlots();renderTables();summary()});
  partyEl.addEventListener("change",()=>{state.party=+partyEl.value;state.tableId=null;renderSlots();renderTables();summary()});
  zoneEl.addEventListener("change",()=>{state.zone=zoneEl.value;renderTables()});
  $("#b-occasion").addEventListener("change",e=>{state.occasion=e.target.value;summary()});
  $("#to-step2").addEventListener("click",()=>{renderTables();goStep(2)});
  $$("[data-back]").forEach(b=>b.addEventListener("click",()=>goStep(+b.dataset.back)));
  $("#to-step3").addEventListener("click",()=>{if(state.tableId)goStep(3)});
  $("#b-waitlist").addEventListener("click",()=>openWaitlist({date:state.date,time:state.time,party:state.party}));
  ["name","email","phone","notes"].forEach(k=>{
    $("#b-"+k).addEventListener("input",e=>{state[k]=e.target.value;summary()});
  });
  $("#to-step4").addEventListener("click",()=>{
    const errors=validateGuest(state);let ok=true;
    ["name","email","phone"].forEach(k=>{const f=$("#b-"+k).closest(".field");f.classList.toggle("invalid",!!errors[k]);$(".err",f).textContent=errors[k]||"";if(errors[k])ok=false});
    if(!ok){toast("Please fix the highlighted fields.");return}
    const t=TABLES.find(x=>x.id===state.tableId);
    $("#review-box").innerHTML=`
      <div class="row" style="display:flex;justify-content:space-between;border-bottom:1px dashed var(--line);padding:.7rem 0"><span>Date & time</span><strong>${fmtDate(state.date)} · ${state.time}</strong></div>
      <div class="row" style="display:flex;justify-content:space-between;border-bottom:1px dashed var(--line);padding:.7rem 0"><span>Table</span><strong>${t.id} · ${zoneName(t.zone)} · seats ${t.capacity}</strong></div>
      <div class="row" style="display:flex;justify-content:space-between;border-bottom:1px dashed var(--line);padding:.7rem 0"><span>Party</span><strong>${state.party} guest${state.party===1?"":"s"}${state.occasion?" · "+esc(state.occasion):""}</strong></div>
      <div class="row" style="display:flex;justify-content:space-between;border-bottom:1px dashed var(--line);padding:.7rem 0"><span>Guest</span><strong>${esc(state.name)}</strong></div>
      <div class="row" style="display:flex;justify-content:space-between;border-bottom:1px dashed var(--line);padding:.7rem 0"><span>Contact</span><strong>${esc(state.email)} · ${esc(state.phone)}</strong></div>
      ${state.notes?`<div class="row" style="display:flex;justify-content:space-between;padding:.7rem 0"><span>Notes</span><strong>${esc(state.notes)}</strong></div>`:""}`;
    goStep(4);
  });
  $("#confirm-booking").addEventListener("click",()=>{
    /* re-check the table is still free before saving */
    const t=TABLES.find(x=>x.id===state.tableId);
    if(!t||tableStatus(state.date,state.time,state.party,t,bookings())!=="free"){
      toast("That table was just taken in the demo — please pick another.");state.tableId=null;renderTables();goStep(2);return;
    }
    const booking={ref:makeRef("TC",state.email+state.date+state.time+state.tableId),date:state.date,time:state.time,party:state.party,
      tableId:state.tableId,zone:t.zone,occasion:state.occasion,name:state.name,email:state.email,phone:state.phone,notes:state.notes,
      status:"confirmed",createdAt:new Date().toISOString()};
    const list=bookings();list.unshift(booking);store.set("bookings",list);
    $("#confirm-box").innerHTML=`<div class="success"><div class="tick">✓</div>
      <h2 style="font-size:2.2rem">Table reserved, ${esc(state.name.split(" ")[0])}</h2>
      <div class="ref-code">${booking.ref}</div>
      <p style="color:var(--muted);max-width:52ch;margin:0 auto">${fmtDate(booking.date)} at ${booking.time} · Table ${booking.tableId} (${zoneName(booking.zone)}) · ${booking.party} guest${booking.party===1?"":"s"}.<br>
      This is a portfolio demo: the reservation is saved only in this browser (localStorage). No real table has been booked and no email was sent.</p>
      <div style="display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;margin-top:1.6rem">
      <a class="btn primary" href="dashboard.html"><span>View in guest dashboard</span></a>
      <a class="btn ghost" href="menu.html"><span>Browse the menu</span></a></div></div>`;
    goStep(5);toast("Reservation saved — "+booking.ref);
  });
  renderSlots();renderTables();summary();
  if(state.tableId){const t=TABLES.find(x=>x.id===state.tableId);if(!t||tableStatus(state.date,state.time,state.party,t,bookings())!=="free")state.tableId=null;renderTables();summary()}
}

/* dashboard */
function initDashboard(){
  const list=$("#dash-list"); if(!list)return;
  const render=()=>{
    const bs=bookings(),ws=waitlist();
    $("#dash-counts").textContent=`${bs.length} reservation${bs.length===1?"":"s"} · ${ws.length} waitlist place${ws.length===1?"":"s"} — stored only in this browser.`;
    if(!bs.length&&!ws.length){
      list.innerHTML=`<div class="empty"><h3>No reservations yet</h3><p>Your dashboard starts empty on purpose — no seeded records. Make a demo reservation and it will appear here, ready to modify or cancel.</p>
       <a class="btn primary" href="reservations.html"><span>Make a reservation</span></a></div>`;
      $("#dash-clear").style.display="none";return;
    }
    $("#dash-clear").style.display="";
    const card=(b,isWait)=>{
      const d=new Date(b.date+"T12:00:00");
      return `<article class="booking-card">
       <div class="date-block"><span>${d.toLocaleDateString("en-GB",{month:"short"})}</span><b>${d.getDate()}</b><span>${d.toLocaleDateString("en-GB",{weekday:"short"})}</span></div>
       <div><span class="status-pill ${isWait?"wait":""}">${isWait?"Waitlist":"Confirmed (demo)"}</span>
        <h3 style="margin:.45rem 0 .2rem">${isWait?"Waitlist":`Table ${b.tableId} · ${zoneName(b.zone)}`} — ${b.time}</h3>
        <p class="meta">${fmtDate(b.date)} · ${b.party} guest${b.party===1?"":"s"} · ${esc(b.name)} · Ref <strong>${b.ref}</strong>${b.occasion?" · "+esc(b.occasion):""}${b.notes?"<br>“"+esc(b.notes)+"”":""}</p></div>
       <div class="actions">
        ${isWait?"":`<button class="btn ghost small" data-modify="${b.ref}"><span>Modify</span></button>`}
        <button class="btn small" data-cancel="${b.ref}" data-wait="${isWait?1:0}"><span>${isWait?"Leave waitlist":"Cancel"}</span></button>
       </div></article>`;
    };
    list.innerHTML=bs.map(b=>card(b,false)).join("")+ws.map(b=>card(b,true)).join("");
    $$("[data-cancel]",list).forEach(btn=>btn.addEventListener("click",()=>{
      if(!confirm("Cancel this "+(btn.dataset.wait==="1"?"waitlist place":"reservation")+"? This only removes the demo record from this browser."))return;
      if(btn.dataset.wait==="1")store.set("waitlist",waitlist().filter(x=>x.ref!==btn.dataset.cancel));
      else store.set("bookings",bookings().filter(x=>x.ref!==btn.dataset.cancel));
      toast("Removed "+btn.dataset.cancel);render();
    }));
    $$("[data-modify]",list).forEach(btn=>btn.addEventListener("click",()=>openModify(btn.dataset.modify,render)));
  };
  $("#dash-clear").addEventListener("click",()=>{
    if(!confirm("Clear ALL demo reservations and waitlist places from this browser?"))return;
    store.set("bookings",[]);store.set("waitlist",[]);toast("Dashboard cleared.");render();
  });
  render();
}
function openModify(ref,rerender){
  const b=bookings().find(x=>x.ref===ref); if(!b)return;
  let modal=$("#modify-modal");
  if(!modal){
    modal=document.createElement("div");modal.className="modal";modal.id="modify-modal";
    modal.innerHTML=`<div class="scrim" data-close></div><div class="box" role="dialog" aria-modal="true" aria-labelledby="mod-title">
     <button class="close" data-close aria-label="Close modify form">✕</button>
     <p class="eyebrow">Modify reservation</p><h2 id="mod-title" style="font-size:1.8rem;margin:.5rem 0 1rem">Change date, time or party</h2>
     <form id="mod-form" novalidate><div class="form-grid">
       <div class="field"><label for="mod-date">Date</label><input id="mod-date" type="date"></div>
       <div class="field"><label for="mod-party">Party size</label><select id="mod-party">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option>${n}</option>`).join("")}</select></div>
       <div class="field full"><label>Time slot (demo availability)</label><div class="slot-grid" id="mod-slots"></div></div>
       <div class="field full"><label>Table</label><div id="mod-tables" class="chips"></div><span class="err" id="mod-err"></span></div>
     </div>
     <div class="demo-note">Availability is re-checked live against the demo floor plan. Your current table is released while you choose.</div>
     <button class="btn primary" style="width:100%;justify-content:center" type="submit"><span>Save changes</span></button></form></div>`;
    document.body.appendChild(modal);
    $$("[data-close]",modal).forEach(el=>el.addEventListener("click",()=>modal.classList.remove("open")));
    document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.remove("open")});
  }
  const state={date:b.date,time:b.time,party:b.party,tableId:b.tableId};
  const others=()=>bookings().filter(x=>x.ref!==ref);
  const dateEl=$("#mod-date"),partyEl=$("#mod-party");
  dateEl.min=todayISO();dateEl.value=state.date;partyEl.value=String(state.party);
  const render=()=>{
    $("#mod-slots").innerHTML=SLOTS.map(s=>{const n=availableTables(state.date,s,state.party,others()).length;
      return `<button type="button" class="slot ${n===0?"full-slot":""}" data-mslot="${s}" aria-pressed="${state.time===s}">${s}<span class="left">${n===0?"full":n+" free"}</span></button>`}).join("");
    $$("#mod-slots [data-mslot]").forEach(btn=>btn.addEventListener("click",()=>{state.time=btn.dataset.mslot;state.tableId=null;render()}));
    const free=availableTables(state.date,state.time,state.party,others());
    $("#mod-tables").innerHTML=free.length?free.map(t=>`<button type="button" class="chip" data-mtable="${t.id}" aria-pressed="${state.tableId===t.id}">${t.id} · ${zoneName(t.zone)} · seats ${t.capacity}</button>`).join("")
      :`<p style="color:var(--muted)">No tables fit that combination in the demo. Try another slot.</p>`;
    $$("#mod-tables [data-mtable]").forEach(btn=>btn.addEventListener("click",()=>{state.tableId=btn.dataset.mtable;render()}));
  };
  dateEl.onchange=()=>{state.date=dateEl.value;state.tableId=null;render()};
  partyEl.onchange=()=>{state.party=+partyEl.value;state.tableId=null;render()};
  render();modal.classList.add("open");
  $("#mod-form").onsubmit=e=>{
    e.preventDefault();
    const err=$("#mod-err");
    if(!state.tableId){err.textContent="Choose an available table to save.";err.style.display="block";return}
    const t=TABLES.find(x=>x.id===state.tableId);
    if(tableStatus(state.date,state.time,state.party,t,others())!=="free"){err.textContent="That table is no longer available — pick another.";err.style.display="block";render();return}
    const list=bookings().map(x=>x.ref===ref?{...x,date:state.date,time:state.time,party:state.party,tableId:state.tableId,zone:t.zone}:x);
    store.set("bookings",list);modal.classList.remove("open");toast("Reservation updated — "+ref);rerender();
  };
}

/* insights (clearly-labelled demo data) */
function initInsights(){
  const root=$("#insights-root"); if(!root)return;
  const covers=[["Mon",86],["Tue",94],["Wed",112],["Thu",138],["Fri",186],["Sat",214],["Sun",158]];
  const peak=[["17:00",32],["18:00",58],["19:00",92],["20:00",100],["21:00",74],["22:00",41]];
  const zones=[["Window",88,"#c7512c"],["Terrace",76,"#e07a3f"],["Chef's Bar",64,"#c99a4a"],["Private Room",52,"#6e2434"]];
  $("#covers-chart").innerHTML=covers.map(([d,v])=>`<div class="bar-col"><div class="bar" data-h="${v/214*100}"><span class="val">${v}</span></div><span class="bar-label">${d}</span></div>`).join("");
  $("#peak-chart").innerHTML=peak.map(([t,v])=>`<div class="hbar-row"><span>${t}</span><div class="hbar-track"><div class="hbar-fill" data-w="${v}"></div></div><span>${v}%</span></div>`).join("");
  $("#zone-legend").innerHTML=zones.map(([n,v,c])=>`<li><i style="background:${c}"></i>${n} — ${v}% demo occupancy</li>`).join("");
  const animate=()=>{
    $$("#covers-chart .bar").forEach((b,i)=>setTimeout(()=>b.style.height=b.dataset.h+"%",i*110));
    $$("#peak-chart .hbar-fill").forEach((b,i)=>setTimeout(()=>b.style.width=b.dataset.w+"%",i*110));
    let acc=0;const total=zones.reduce((s,z)=>s+z[1],0);
    const stops=zones.map(([n,v,c])=>{const start=acc/total*360;acc+=v;return `${c} ${start}deg ${acc/total*360}deg`}).join(",");
    $("#zone-donut").style.background=`conic-gradient(${stops})`;
    /* count-up KPIs */
    $$("[data-count]").forEach(el=>{const target=+el.dataset.count;let cur=0;const step=Math.max(1,Math.round(target/40));
      const tick=()=>{cur=Math.min(target,cur+step);el.textContent=cur+(el.dataset.suffix||"");if(cur<target)requestAnimationFrame(tick)};tick()});
  };
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){animate();io.disconnect()}}),{threshold:.2});
  io.observe(root);
  const mine=$("#insights-mine");
  if(mine){const n=bookings().length;mine.textContent=n?`You currently hold ${n} demo reservation${n===1?"":"s"} in this browser — see the guest dashboard.`:"You hold no demo reservations in this browser yet. The charts above are illustrative demo data, not live trading figures."}
}

/* journal + article */
function initJournal(){
  const grid=$("#journal-grid"); if(!grid)return;
  let cat="All",q="";
  const render=()=>{
    const out=ARTICLES.filter(a=>(cat==="All"||a.cat===cat)&&(a.title+" "+a.excerpt).toLowerCase().includes(q.toLowerCase()));
    grid.innerHTML=out.length?out.map(a=>`<article class="card reveal in"><a href="article.html?id=${a.id}"><div class="thumb"><img src="${U(a.img)}" alt="${esc(a.title)}" loading="lazy"></div></a>
     <div class="body"><div class="tags"><span class="tag">${a.cat}</span><span class="tag gf">${a.read} read</span></div>
     <h3>${esc(a.title)}</h3><p style="margin:.6rem 0">${esc(a.excerpt)}</p><a class="link-arrow" href="article.html?id=${a.id}">Read article →</a></div></article>`).join("")
     :`<div class="empty" style="grid-column:1/-1"><h3>No stories match</h3><p>Try a different category or search term.</p></div>`;
  };
  $$("[data-cat]").forEach(c=>c.addEventListener("click",()=>{cat=c.dataset.cat;$$("[data-cat]").forEach(x=>x.setAttribute("aria-pressed",x===c));render()}));
  $("#journal-search").addEventListener("input",e=>{q=e.target.value;render()});
  render();
}
function initArticle(){
  const el=$("#article-body"); if(!el)return;
  const a=ARTICLES.find(x=>x.id===new URLSearchParams(location.search).get("id"))||ARTICLES[0];
  document.title=`${a.title} — Tablecraft Journal (Portfolio Concept)`;
  el.innerHTML=`<p class="crumbs"><a href="index.html">Home</a> / <a href="journal.html">Journal</a> / ${a.cat}</p>
   <div class="tags"><span class="tag">${a.cat}</span><span class="tag gf">${a.read} read</span><span class="tag">Demo editorial</span></div>
   <h1 style="font-size:clamp(2.2rem,5vw,3.8rem);margin:.8rem 0">${esc(a.title)}</h1>
   <p class="lead">${esc(a.excerpt)}</p>
   <div class="article-hero"><img src="${U(a.img)}" alt="${esc(a.title)}"></div>
   <div class="prose">${a.body.map((p,i)=>i===1?`<blockquote>${esc(a.excerpt)}</blockquote><p>${esc(p)}</p>`:`<p>${esc(p)}</p>`).join("")}
   <div class="demo-note">Written for this Novelle Media portfolio concept. No real restaurant, results or endorsements are claimed.</div>
   <a class="btn" href="journal.html"><span>← Back to journal</span></a></div>`;
  const more=$("#article-more");
  if(more)more.innerHTML=ARTICLES.filter(x=>x.id!==a.id).slice(0,3).map(x=>`<article class="card reveal in"><a href="article.html?id=${x.id}"><div class="thumb"><img src="${U(x.img)}" alt="${esc(x.title)}" loading="lazy"></div></a><div class="body"><span class="tag">${x.cat}</span><h3 style="margin:.6rem 0">${esc(x.title)}</h3><a class="link-arrow" href="article.html?id=${x.id}">Read →</a></div></article>`).join("");
}

/* contact + private dining forms */
function initForms(){
  $$("form[data-demo-form]").forEach(form=>{
    form.addEventListener("submit",e=>{
      e.preventDefault();let ok=true;
      $$("[required]",form).forEach(input=>{
        const f=input.closest(".field");if(!f)return;
        let valid=input.value.trim().length>0;
        if(input.type==="email")valid=validEmail(input.value);
        if(input.type==="tel")valid=validPhone(input.value);
        if(input.type==="date")valid=!!input.value&&input.value>=todayISO();
        f.classList.toggle("invalid",!valid);
        const err=$(".err",f);if(err)err.textContent=valid?"":(input.dataset.error||"This field needs attention.");
        if(!valid)ok=false;
      });
      if(!ok){toast("Please fix the highlighted fields.");return}
      const key=form.dataset.demoForm;
      const data=Object.fromEntries(new FormData(form).entries());
      const ref=makeRef(key==="private"?"TC-EV":"TC-EN",JSON.stringify(data));
      const list=store.get(key==="private"?"events":"enquiries",[]);
      list.unshift({ref,...data,createdAt:new Date().toISOString()});store.set(key==="private"?"events":"enquiries",list);
      const done=$("#"+form.id+"-done");
      form.style.display="none";
      if(done){done.style.display="block";done.innerHTML=`<div class="success"><div class="tick">✓</div><h3>Enquiry saved (demo)</h3><div class="ref-code">${ref}</div>
        <p style="color:var(--muted);max-width:50ch;margin:0 auto">Stored only in this browser (localStorage). In production this would notify the events team via a real backend/CRM — nothing was emailed.</p>
        <button class="btn ghost" style="margin-top:1.2rem" onclick="location.reload()"><span>Send another</span></button></div>`}
      toast("Saved — "+ref);
    });
    $$("input[type=date]",form).forEach(d=>d.min=todayISO(1));
  });
}
}
