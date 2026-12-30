
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=n=>"$"+n.toFixed(2);
const PRODUCTS=[
{id:"halo-hub",name:"Halo Hub Mini",cat:"Control",price:129,img:"https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80",alt:"Compact smart speaker hub on a side table",desc:"The calm centre of the home. One small hub that coordinates lights, climate and security scenes without a wall of switches.",specs:["Wi-Fi + Thread-ready radio (demo spec)","Works with popular voice assistants","USB-C powered","Matte recycled-aluminium shell"]},
{id:"lumen-panel",name:"Lumen Wall Panel",cat:"Lighting",price:189,img:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",alt:"Warmly lit modern living room interior",desc:"A glass wall panel that washes a room in tunable light — bright for mornings, low and warm for film nights.",specs:["Tunable white to full colour (demo spec)","Dimmable 1–100%","Wall or stand mount","Scene presets built in"]},
{id:"glow-strip",name:"Glow Strip 3m",cat:"Lighting",price:59,img:"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80",alt:"Glowing filament light bulbs against a dark background",desc:"Flexible ambient strip for shelves, headboards and media units. Cut to length, stick, and set the mood.",specs:["3 metre flexible strip","Adhesive backing","App + hub control","Music-reactive mode"]},
{id:"climate-dial",name:"Climate Dial",cat:"Climate",price:149,img:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",alt:"Bright living room with sofa and plants",desc:"A satisfying physical dial for temperature, with a soft halo that shifts colour as the room warms or cools.",specs:["Rotary dial + touch face","Room humidity sensing","Schedule + away mode","Battery or wired power"]},
{id:"air-sense",name:"Air Sense Sensor",cat:"Climate",price:79,img:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",alt:"Calm bedroom with soft bedding and natural light",desc:"Quietly tracks air quality, humidity and temperature so scenes can react before you notice a stuffy room.",specs:["CO₂, humidity, temperature","E-ink style display","12-month battery (demo claim-free spec)","Wall or shelf placement"]},
{id:"sentinel-cam",name:"Sentinel Camera",cat:"Security",price:199,img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",alt:"Modern house exterior at dusk",desc:"A discreet indoor/outdoor camera with a privacy shutter you can see and hear close. Your footage stays yours.",specs:["Physical privacy shutter","Local recording option","Motion zones","Weather-sealed housing"]},
{id:"door-sense",name:"Door & Window Sense",cat:"Security",price:39,img:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80",alt:"Bright hallway interior with doors",desc:"Slim contact sensors that tell the house when a door opens — and arm the night scene when the last one closes.",specs:["2-pack included","Peel-and-stick fitting","Tamper alert","2-year battery (demo spec)"]},
{id:"orbit-speaker",name:"Orbit Speaker",cat:"Audio",price:229,img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=80",alt:"Premium speaker on a wooden surface",desc:"Room-filling sound in a sculptural orb. Pair two for stereo, or let one follow your evening scene.",specs:["360° acoustic design","Stereo pairing","Multi-room grouping","Fabric finish options"]},
{id:"scene-remote",name:"Scene Remote",cat:"Control",price:49,img:"https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80",alt:"Smart home devices arranged on a table",desc:"Four tactile buttons for Morning, Focus, Movie and Night. No phone, no voice, just press and settle in.",specs:["4 programmable scenes","Magnetic wall dock","Tactile backlit buttons","USB-C rechargeable"]}
];
const ARTICLES=[
{id:"calm-tech",title:"Calm technology: a home that whispers",cat:"Design",img:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",alt:"Serene luxury living room",body:["The best smart home is the one you stop noticing. Lights ease up instead of snapping on. The heating anticipates the morning rather than reacting to a shiver. Nothing beeps for attention.","At Halo Home we design for that quiet. Every device in this concept range is built around scenes — Morning, Focus, Movie, Night — so a single gesture sets light, temperature and sound together.","This article is portfolio-concept editorial written for the Novelle Media demonstration site. It describes design intent, not a shipping product."]},
{id:"lighting-scenes",title:"Lighting scenes that change how a room feels",cat:"Guides",img:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",alt:"Living room with layered lighting",body:["Brightness is only half the story. Colour temperature and direction shape whether a room feels alert or restful.","Try the live demo room on this site: raise brightness for a morning scene, then drop it and warm the glow for movie night. The same room, two completely different moods.","Layer a ceiling source, a wall wash and one low accent, and most rooms gain three usable moods without new furniture."]},
{id:"privacy-first",title:"Privacy-first security, explained plainly",cat:"Security",img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",alt:"House with pool illuminated at night",body:["A camera in the home should be easy to switch off — visibly. A physical shutter, a clear armed state, and local recording options are the baseline we design to in this concept.","Security scenes should also be legible: one glance tells you whether the house is armed, and disarming should take one deliberate action, not a treasure hunt through menus.","No certifications are claimed for these concept devices; this is a design study for portfolio purposes."]},
{id:"energy-habits",title:"Small energy habits, visible in one dashboard",cat:"Energy",img:"https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",alt:"Sunlit apartment living space",body:["You cannot manage what you cannot see. A simple live estimate — lights, climate, standby — turns vague intentions into a number you can nudge down.","In the demo room, watch the estimated draw change as you dim lights or lower the target temperature. The figures are illustrative demo estimates, not meter readings.","The habit that matters most is the away scene: one press that dims, cools and arms as you leave."]}
];
const store={get(k,d){try{return JSON.parse(localStorage.getItem("halo_"+k))??d}catch(e){return d}},set(k,v){localStorage.setItem("halo_"+k,JSON.stringify(v))}};
let cart=store.get("cart",[]);
function saveCart(){store.set("cart",cart);renderCart()}
function cartCount(){return cart.reduce((a,i)=>a+i.qty,0)}
function cartSubtotal(){return cart.reduce((a,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return a+(p?p.price:i.price)*i.qty},0)}
function addToCart(id,qty=1,finish="Standard",price=null,name=null){
 const key=id+"|"+finish;const ex=cart.find(i=>i.key===key);
 if(ex)ex.qty+=qty;else cart.push({key,id,qty,finish,price:price??(PRODUCTS.find(p=>p.id===id)||{}).price??0,name:name||(PRODUCTS.find(p=>p.id===id)||{}).name||id});
 saveCart();toast("Added to cart (demo) — "+(name||(PRODUCTS.find(p=>p.id===id)||{}).name));openCart();
}
function toast(msg){const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200)}
function openCart(){$("#drawer")?.classList.add("open");$("#scrim")?.classList.add("open")}
function closeCart(){$("#drawer")?.classList.remove("open");$("#scrim")?.classList.remove("open")}
function renderCart(){
 $$(".cart-count").forEach(e=>e.textContent=cartCount());
 const box=$("#cartItems");if(!box)return;
 if(!cart.length){box.innerHTML='<p class="muted">Your demo cart is empty. Browse the shop and add a device.</p>'}
 else box.innerHTML=cart.map(i=>`<div class="lineitem"><div><strong>${i.name}</strong><div class="small muted">${i.finish} · demo price</div><span class="qty"><button aria-label="Decrease quantity of ${i.name}" data-dec="${i.key}">−</button>${i.qty}<button aria-label="Increase quantity of ${i.name}" data-inc="${i.key}">+</button></span></div><div><strong>${money(i.price*i.qty)}</strong><br><button class="iconbtn" data-remove="${i.key}">Remove</button></div></div>`).join("");
 const sub=cartSubtotal();const el=$("#cartSubtotal");if(el)el.textContent=money(sub);
 $$("[data-inc]").forEach(b=>b.onclick=()=>{cart.find(i=>i.key===b.dataset.inc).qty++;saveCart()});
 $$("[data-dec]").forEach(b=>b.onclick=()=>{const it=cart.find(i=>i.key===b.dataset.dec);it.qty--;if(it.qty<1)cart=cart.filter(i=>i!==it);saveCart()});
 $$("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(i=>i.key!==b.dataset.remove);saveCart()});
}
/* room state */
const defaultRoom={lights:true,brightness:75,temp:21,security:false,scene:"Morning"};
let room=store.get("room",defaultRoom);
function applyRoom(){
 store.set("room",room);
 const sceneEl=$("#roomScene");if(!sceneEl)return;
 const glow=$("#roomGlow"),shade=$("#roomShade"),bg=$("#roomBg");
 const b=room.lights?room.brightness/100:0;
 glow.style.opacity=b;shade.style.opacity=room.lights?String(0.55-0.45*b):"0.72";
 bg.style.filter=`brightness(${room.lights?0.55+0.55*b:0.42}) saturate(${room.lights?1:0.55})`;
 const warm=room.scene==="Movie"||room.scene==="Night";
 glow.style.background=warm?`radial-gradient(420px 260px at 30% 35%,rgba(255,170,90,.9),transparent 65%),radial-gradient(380px 240px at 75% 30%,rgba(167,139,250,.6),transparent 65%)`:`radial-gradient(420px 260px at 30% 35%,rgba(255,226,160,.9),transparent 65%),radial-gradient(380px 240px at 75% 30%,rgba(34,211,238,.55),transparent 65%)`;
 $("#hudLights").textContent=room.lights?room.brightness+"%":"Off";
 $("#hudTemp").textContent=room.temp.toFixed(1)+"°C";
 $("#hudSec").textContent=room.security?"Armed":"Disarmed";
 $("#hudScene").textContent=room.scene;
 const watts=Math.round((room.lights?18+room.brightness*0.9:2)+Math.max(0,(room.temp-16))*38+(room.security?6:2)+12);
 $("#energyOut").textContent=watts+" W";
 $("#energyCost").textContent="≈ "+money(watts/1000*24*0.30)+" / day at a demo rate of $0.30/kWh";
 const ls=$("#lightSwitch");ls.setAttribute("aria-checked",room.lights);$("#lightState").textContent=room.lights?"On":"Off";
 const ss=$("#secSwitch");ss.setAttribute("aria-checked",room.security);$("#secState").textContent=room.security?"Armed":"Disarmed";
 $("#brightRange").value=room.brightness;$("#brightVal").textContent=room.brightness+"%";
 $("#tempRange").value=room.temp;$("#tempVal").textContent=room.temp.toFixed(1)+"°C";
 $$("[data-scene]").forEach(btn=>btn.setAttribute("aria-pressed",btn.dataset.scene===room.scene));
}
function initRoom(){
 if(!$("#roomScene"))return;
 $("#lightSwitch").onclick=()=>{room.lights=!room.lights;room.scene="Custom";applyRoom()};
 $("#secSwitch").onclick=()=>{room.security=!room.security;applyRoom();toast(room.security?"Security armed (demo)":"Security disarmed (demo)")};
 $("#brightRange").oninput=e=>{room.brightness=+e.target.value;if(room.brightness>0)room.lights=true;applyRoom()};
 $("#tempRange").oninput=e=>{room.temp=+e.target.value;applyRoom()};
 $$("[data-scene]").forEach(btn=>btn.onclick=()=>{
   const s=btn.dataset.scene;room.scene=s;
   if(s==="Morning")Object.assign(room,{lights:true,brightness:90,temp:21,security:false});
   if(s==="Movie")Object.assign(room,{lights:true,brightness:28,temp:20,security:false});
   if(s==="Night")Object.assign(room,{lights:true,brightness:8,temp:18.5,security:true});
   if(s==="Away")Object.assign(room,{lights:false,brightness:0,temp:16,security:true});
   applyRoom();toast(s+" scene applied (demo)");
 });
 applyRoom();
}
/* shop */
function productCard(p){return `<article class="card reveal in"><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.alt}" loading="lazy"></a><div class="pad"><span class="tag">${p.cat}</span><h3><a href="product.html?id=${p.id}" style="text-decoration:none">${p.name}</a></h3><p class="muted small">${p.desc}</p><p class="price">${money(p.price)} <span class="small muted">demo price</span></p><button class="btn small" data-add="${p.id}">Add to cart</button> <a class="btn ghost small" href="product.html?id=${p.id}">Details</a></div></article>`}
function bindAdd(c=document){$$("[data-add]",c).forEach(b=>b.onclick=()=>addToCart(b.dataset.add))}
function initShop(){
 const grid=$("#shopGrid");if(!grid)return;
 let cat="All";
 function render(){
  const q=($("#search").value||"").toLowerCase(),sort=$("#sort").value;
  let list=PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&(p.name+" "+p.cat+" "+p.desc).toLowerCase().includes(q));
  if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML=list.length?list.map(productCard).join(""):'<p class="muted">No devices match that search. Try another term or category.</p>';
  $("#shopCount").textContent=list.length+" device(s) shown · demo catalogue";
  bindAdd(grid);
 }
 $$("[data-cat]").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;$$("[data-cat]").forEach(x=>x.setAttribute("aria-pressed",x===b));render()});
 $("#search").oninput=render;$("#sort").onchange=render;render();
}
function initProduct(){
 const box=$("#productDetail");if(!box)return;
 const id=new URLSearchParams(location.search).get("id")||PRODUCTS[0].id;
 const p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0];
 document.title=p.name+" — Halo Home (Portfolio Concept)";
 box.innerHTML=`<div class="grid2"><div class="carousel"><img id="pImg" src="${p.img}" alt="${p.alt}"><div class="cap"><strong>${p.name}</strong><div class="small muted">Concept product imagery (stock)</div></div></div>
 <div class="glass"><span class="tag">${p.cat}</span><h1 style="font-size:2.4rem">${p.name}</h1><p class="lead">${p.desc}</p>
 <p class="price" style="font-size:1.6rem">${money(p.price)} <span class="small muted">demo price</span></p>
 <label for="finish">Finish</label><select id="finish"><option>Graphite</option><option>Moonlight White</option><option>Violet Mist</option></select>
 <label for="qty">Quantity</label><input id="qty" type="number" min="1" max="9" value="1">
 <p style="margin-top:1.2rem"><button class="btn" id="addBtn">Add to cart</button> <a class="btn ghost" href="demo.html">Try the live room</a></p>
 <h3>Concept specifications</h3><ul>${p.specs.map(s=>"<li>"+s+"</li>").join("")}</ul>
 <p class="small muted">Portfolio-concept device. Specifications and price are illustrative demo content; no compatibility certification is claimed. Designed to work with popular voice assistants in this concept.</p></div></div>`;
 $("#addBtn").onclick=()=>addToCart(p.id,Math.max(1,Math.min(9,+$("#qty").value||1)),$("#finish").value);
 const rel=$("#related");if(rel){rel.innerHTML=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(PRODUCTS.filter(x=>x.cat!==p.cat)).slice(0,3).map(productCard).join("");bindAdd(rel)}
}
/* bundle */
const ROOMS=[{name:"Living Room",items:["lumen-panel","orbit-speaker","scene-remote"]},{name:"Bedroom",items:["glow-strip","air-sense","climate-dial"]},{name:"Entry & Security",items:["sentinel-cam","door-sense","halo-hub"]}];
function initBundle(){
 const box=$("#bundleRooms");if(!box)return;
 box.innerHTML=ROOMS.map((r,ri)=>`<div class="glass"><h3>${r.name}</h3>${r.items.map(id=>{const p=PRODUCTS.find(x=>x.id===id);return `<label style="display:flex;gap:.7rem;align-items:flex-start;font-weight:600"><input type="checkbox" class="bundle-item" value="${id}" style="width:auto;margin-top:.35rem"> <span>${p.name}<br><span class="small muted">${money(p.price)} demo price</span></span></label>`}).join("")}</div>`).join("");
 function update(){
  const chosen=$$(".bundle-item:checked").map(i=>PRODUCTS.find(p=>p.id===i.value));
  const separate=chosen.reduce((a,p)=>a+p.price,0);
  const discount=chosen.length>=3?0.15:chosen.length===2?0.08:0;
  const total=separate*(1-discount);
  $("#bundleCount").textContent=chosen.length;
  $("#bundleSeparate").textContent=money(separate);
  $("#bundleSaving").textContent=money(separate-total)+(discount?" ("+Math.round(discount*100)+"% demo bundle saving)":" — add 2+ devices for a demo saving");
  $("#bundleTotal").textContent=money(total);
  return{chosen,total,separate};
 }
 box.onchange=update;update();
 $("#addBundle").onclick=()=>{
   const{chosen,total}=update();
   if(!chosen.length){toast("Choose at least one device for your bundle.");return}
   const name="Custom Bundle ("+chosen.map(p=>p.name).join(", ")+")";
   store.set("bundle",{items:chosen.map(p=>p.name),total,savedAt:new Date().toISOString()});
   addToCart("bundle-"+Date.now(),1,"Bundle",Math.round(total*100)/100,name);
 };
}
/* checkout */
function totals(promo){
 const sub=cartSubtotal();const delivery=sub===0?0:(sub>=150?0:9.95);
 const disc=promo==="HALO10"?sub*0.10:0;const tax=(sub-disc)*0.08;
 return{sub,delivery,disc,tax,total:sub-disc+delivery+tax};
}
function initCheckout(){
 const box=$("#checkoutBox");if(!box)return;
 let step=1,promo="";
 function summary(){
  const t=totals(promo);
  $("#sumLines").innerHTML=cart.length?cart.map(i=>`<div class="lineitem"><span>${i.name} × ${i.qty}<br><span class="small muted">${i.finish}</span></span><strong>${money(i.price*i.qty)}</strong></div>`).join(""):'<p class="muted">Cart is empty. <a href="shop.html">Browse the shop</a>.</p>';
  $("#sumSub").textContent=money(t.sub);$("#sumDel").textContent=t.delivery===0?"Free (demo)":money(t.delivery);
  $("#sumDisc").textContent="-"+money(t.disc);$("#sumTax").textContent=money(t.tax);$("#sumTotal").textContent=money(t.total);
 }
 function show(){
  [1,2,3].forEach(n=>{$("#step"+n).hidden=n!==step;$("#pill"+n).classList.toggle("on",n===step)});
  summary();
 }
 $("#applyPromo").onclick=()=>{promo=$("#promo").value.trim().toUpperCase();$("#promoMsg").textContent=promo==="HALO10"?"HALO10 applied — 10% demo discount.":"That demo code was not recognised. Try HALO10.";summary()};
 $("#toStep2").onclick=()=>{
   const name=$("#coName").value.trim(),email=$("#coEmail").value.trim(),addr=$("#coAddr").value.trim(),city=$("#coCity").value.trim(),zip=$("#coZip").value.trim();
   let err="";if(name.length<2)err="Please enter your full name.";else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))err="Please enter a valid email address.";else if(addr.length<5||!city||zip.length<3)err="Please complete address, city and postcode/ZIP.";
   $("#err1").textContent=err;if(err)return;if(!cart.length){$("#err1").textContent="Your cart is empty — add a device first.";return}
   step=2;show();
 };
 $("#back1").onclick=()=>{step=1;show()};
 $("#toStep3").onclick=()=>{
   const card=$("#coCard").value.replace(/\s/g,""),exp=$("#coExp").value.trim(),cvc=$("#coCvc").value.trim();
   let err="";if(!/^\d{12,19}$/.test(card))err="Enter a demo card number (12–19 digits). No real payment is taken.";else if(!/^\d{2}\/\d{2}$/.test(exp))err="Expiry must be MM/YY.";else if(!/^\d{3,4}$/.test(cvc))err="CVC must be 3–4 digits.";
   $("#err2").textContent=err;if(err)return;
   const t=totals(promo);const ref="HALO-"+Math.random().toString(36).slice(2,8).toUpperCase();
   const orders=store.get("orders",[]);orders.unshift({ref,items:cart.map(i=>({name:i.name,qty:i.qty,finish:i.finish,price:i.price})),total:t.total,name:$("#coName").value.trim(),email:$("#coEmail").value.trim(),date:new Date().toISOString(),status:"Demo order placed"});
   store.set("orders",orders);cart=[];saveCart();
   $("#confirmRef").textContent=ref;$("#confirmTotal").textContent=money(t.total);step=3;show();
 };
 show();
}
/* faq/contact/dashboard/journal */
function initFaq(){$$(".faq button").forEach(b=>b.onclick=()=>{const ans=document.getElementById(b.getAttribute("aria-controls"));const open=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",!open);ans.hidden=open;b.querySelector("span").textContent=open?"+":"−"})}
function initContact(){
 const f=$("#contactForm");if(!f)return;
 f.onsubmit=e=>{e.preventDefault();
  const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),msg=$("#ctMsg").value.trim();
  let err="";if(name.length<2)err="Please enter your name.";else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))err="Please enter a valid email.";else if(msg.length<10)err="Please write a message of at least 10 characters.";
  $("#ctErr").textContent=err;if(err)return;
  const list=store.get("enquiries",[]);list.unshift({name,email,topic:$("#ctTopic").value,msg,date:new Date().toISOString()});store.set("enquiries",list);
  f.reset();$("#ctOk").textContent="Thank you — your demo enquiry was saved in this browser only (localStorage). See it on the dashboard.";toast("Enquiry saved (demo)");
 };
}
function initJournal(){
 const grid=$("#journalGrid");if(grid){grid.innerHTML=ARTICLES.map(a=>`<article class="card"><a href="article.html?id=${a.id}"><img src="${a.img}" alt="${a.alt}" loading="lazy"></a><div class="pad"><span class="tag">${a.cat}</span><h3><a href="article.html?id=${a.id}" style="text-decoration:none">${a.title}</a></h3><a class="btn ghost small" href="article.html?id=${a.id}">Read article</a></div></article>`).join("")}
 const box=$("#articleBox");if(box){
  const id=new URLSearchParams(location.search).get("id")||ARTICLES[0].id;const a=ARTICLES.find(x=>x.id===id)||ARTICLES[0];
  document.title=a.title+" — Halo Home Journal (Portfolio Concept)";
  box.innerHTML=`<span class="tag">${a.cat}</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">${a.title}</h1><img src="${a.img}" alt="${a.alt}" style="border-radius:24px;height:420px;width:100%;object-fit:cover;margin:1.2rem 0">${a.body.map(p=>`<p class="lead" style="max-width:72ch">${p}</p>`).join("")}<p><a class="btn ghost" href="journal.html">← Back to journal</a></p>`;
 }
}
function initDashboard(){
 const box=$("#dashBox");if(!box)return;
 function render(){
  const orders=store.get("orders",[]),enq=store.get("enquiries",[]),bundle=store.get("bundle",null);
  $("#dashOrders").innerHTML=orders.length?orders.map((o,i)=>`<div class="lineitem"><div><strong>${o.ref}</strong> · ${o.status}<div class="small muted">${new Date(o.date).toLocaleString()} · ${o.items.map(x=>x.name+" × "+x.qty).join(", ")}</div></div><div><strong>${money(o.total)}</strong><br><button class="iconbtn" data-cancel="${i}">Cancel demo order</button></div></div>`).join(""):'<p class="muted">No demo orders yet. Complete a demo checkout and it will appear here.</p>';
  $("#dashEnq").innerHTML=enq.length?enq.map(e=>`<div class="lineitem"><div><strong>${e.topic}</strong> — ${e.name}<div class="small muted">${e.msg}</div></div><span class="small muted">${new Date(e.date).toLocaleDateString()}</span></div>`).join(""):'<p class="muted">No enquiries saved yet. Send one from the contact page.</p>';
  $("#dashBundle").innerHTML=bundle?`<p><strong>${bundle.items.join(", ")}</strong></p><p class="muted">Demo bundle total ${money(bundle.total)} · saved ${new Date(bundle.savedAt).toLocaleString()}</p>`:'<p class="muted">No bundle saved yet. Build one in the bundle builder.</p>';
  $("#dashRoom").innerHTML=`<p>Scene <strong>${room.scene}</strong> · Lights <strong>${room.lights?room.brightness+"%":"Off"}</strong> · Temperature <strong>${room.temp.toFixed(1)}°C</strong> · Security <strong>${room.security?"Armed":"Disarmed"}</strong></p><p><a class="btn ghost small" href="demo.html">Open live demo room</a></p>`;
  $$("[data-cancel]").forEach(b=>b.onclick=()=>{const o=store.get("orders",[]);o.splice(+b.dataset.cancel,1);store.set("orders",o);render();toast("Demo order cancelled")});
 }
 $("#clearAll").onclick=()=>{["orders","enquiries","bundle","cart"].forEach(k=>localStorage.removeItem("halo_"+k));cart=[];saveCart();render();toast("Demo data cleared from this browser")};
 render();
}
/* carousel */
function initCarousel(){
 const img=$("#carImg");if(!img)return;
 const slides=[
  {src:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",alt:"House with pool illuminated at night",cap:"Evening scene — exterior glow, interior calm"},
  {src:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",alt:"Serene luxury living room",cap:"Living room — layered light, one press"},
  {src:"https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1400&q=80",alt:"Restful bedroom interior",cap:"Bedroom — Night scene dims and arms"},
  {src:"https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=80",alt:"Smart home devices on a table",cap:"The Halo family — hub, sensors, scenes"}];
 let i=0;const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 function show(n){i=(n+slides.length)%slides.length;img.src=slides[i].src;img.alt=slides[i].alt;$("#carCap").textContent=slides[i].cap;$("#carIdx").textContent=(i+1)+" / "+slides.length}
 $("#carPrev").onclick=()=>show(i-1);$("#carNext").onclick=()=>show(i+1);
 if(!reduced)setInterval(()=>{if(!document.hidden)show(i+1)},6000);
 show(0);
}
document.addEventListener("DOMContentLoaded",()=>{
 const burger=$("#burger"),links=$("#navLinks");
 burger?.addEventListener("click",()=>{const open=links.classList.toggle("open");burger.setAttribute("aria-expanded",open)});
 $$("#navLinks a").forEach(a=>{if(a.getAttribute("href")===location.pathname.split("/").pop())a.setAttribute("aria-current","page")});
 $("#cartBtn")?.addEventListener("click",openCart);
 $("#closeCart")?.addEventListener("click",closeCart);
 $("#scrim")?.addEventListener("click",closeCart);
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.12});
 $$(".reveal").forEach(el=>io.observe(el));
 /* magnetic glow buttons */
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches){$$(".btn").forEach(b=>b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.06}px,${(e.clientY-r.top-r.height/2)*.12-2}px)`}));$$(".btn").forEach(b=>b.addEventListener("pointerleave",()=>b.style.transform=""))}
 renderCart();initRoom();initShop();initProduct();initBundle();initCheckout();initFaq();initContact();initJournal();initDashboard();initCarousel();
 const feat=$("#featured");if(feat){feat.innerHTML=PRODUCTS.slice(0,3).map(productCard).join("");bindAdd(feat)}
});
