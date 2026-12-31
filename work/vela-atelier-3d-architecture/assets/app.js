/* VELA ATELIER — portfolio concept. All data below is fictional demo data.
   Projects are concept studies; there are no clients, testimonials or results. */
(function(){
"use strict";
var U=function(id,w){return "https://images.unsplash.com/photo-"+id+"?w="+(w||1200)+"&q=80&auto=format&fit=crop";};

var PROJECTS=[
 {id:"courtyard-house",title:"The Courtyard House",type:"Residence",location:"Lisbon, Portugal",status:"Concept study",year:"2026",area:"Demo area · 240 m²",scope:"Architecture + interiors",
  img:"1600585154340-be6161a56a0c",img2:"1600607687939-ce8a6c25118c",img3:"1600566753086-00f18fb6b3ea",
  alt:"Concept residence exterior with pale stone walls and deep window reveals",
  short:"A family house organised around a shaded internal court, so every room borrows light and air from the centre.",
  body:["This concept study explores how a narrow urban plot can still hold a calm, daylit interior. Rather than pushing rooms to the street facade, the plan folds around a planted courtyard; circulation becomes a slow gallery edge, and the main living space opens on two sides.","Materials are kept deliberately quiet — lime plaster, pale oak and honed limestone — so the changing quality of daylight does the decorative work. Deep window reveals double as reading seats, and a single stair volume anchors the composition.","As a portfolio concept, the study is presented to show spatial thinking, material direction and the interactive 3D workflow, not as a built commission."],
  palette:[["Lime plaster","#ece4d4"],["Pale oak","#c8a97e"],["Honed limestone","#d8d0bf"],["Olive textile","#5d6248"]]},
 {id:"reading-rooms",title:"Reading Rooms",type:"Cultural",location:"Copenhagen, Denmark",status:"Research",year:"2026",area:"Demo area · 1,150 m²",scope:"Spatial concept + wayfinding",
  img:"1487958449943-2429e8be8625",img2:"1524758631624-e2822e304c36",img3:"1497366216548-37526070297c",
  alt:"White cultural building facade with a regular grid of tall windows",
  short:"A public reading pavilion imagined as a sequence of quiet rooms, each tuned to a different depth of focus.",
  body:["Reading Rooms is a research concept for a small public library: instead of one open hall, visitors choose between a bright newspaper room, a dimmer long-stay room and a near-silent archive room. Acoustic softness increases as you move deeper into the plan.","Tall, evenly spaced windows keep the facade composed while interior shelving walls create the sense of enclosure. Furniture is loose and low, so sightlines stay open and staff can reconfigure the rooms for evening talks.","The study demonstrates how the studio approaches public interiors — atmosphere first, then the plan that produces it."],
  palette:[["White brick","#efece4"],["Smoked oak","#7a5c42"],["Wool felt","#9a917f"],["Brass","#a8824f"]]},
 {id:"dune-retreat",title:"Dune Retreat",type:"Hospitality",location:"Marrakech, Morocco",status:"Concept study",year:"2025",area:"Demo area · 680 m²",scope:"Hospitality concept + interiors",
  img:"1582719478250-c89cae4dc85b",img2:"1611892440504-42a792e24d32",img3:"1445019980597-93fa8acb246c",
  alt:"Serene hotel suite concept with warm neutral textiles and soft daylight",
  short:"Twelve imagined suites stepped into a slope, each with a private terrace framing the same horizon.",
  body:["Dune Retreat is a hospitality concept study: a low, rammed-earth-toned building that sits into its slope rather than on it. Suites are staggered so no terrace overlooks another, and a shared courtyard pool catches the last light of the day.","Interiors use clay wash, woven cane and unbleached linen — a palette chosen to sit comfortably between desert glare at noon and lamplight at night. The 3D studio on this site lets you test exactly that shift, from day to sunset to night.","No operator, site or client is attached to this study; it is a design exploration for portfolio purposes."],
  palette:[["Clay wash","#c08a63"],["Cane","#cbb489"],["Unbleached linen","#e8e0cf"],["Charcoal stone","#3a362f"]]},
 {id:"atelier-workplace",title:"Atelier Workplace",type:"Workplace",location:"Amsterdam, Netherlands",status:"In development (demo)",year:"2026",area:"Demo area · 920 m²",scope:"Workplace interiors",
  img:"1497366811353-6870744d04b2",img2:"1524758631624-e2822e304c36",img3:"1554995207-c18c203602cb",
  alt:"Workplace concept interior with long shared tables and generous daylight",
  short:"A studio floor planned like a workshop: shared benches at the centre, quiet rooms at the edges.",
  body:["This workplace concept rejects the corridor-and-cells model. Long shared benches run down the middle of the floor for collaborative work, while focus rooms, a materials library and a small presentation stair wrap the perimeter.","A restrained palette of ash, cork and off-white keeps visual noise low; colour arrives through the work itself — models, samples and drawings pinned to a full-height rail.","The status shown is illustrative demo data, included so filtering by status can be tried."],
  palette:[["Ash veneer","#d9c6a5"],["Cork","#b98d5f"],["Off-white","#f0ebdf"],["Slate","#4c4f4a"]]},
 {id:"glass-pavilion",title:"Glass Pavilion House",type:"Residence",location:"Kyoto, Japan",status:"Concept study",year:"2025",area:"Demo area · 180 m²",scope:"Architecture + landscape",
  img:"1512917774080-9991f1c4c750",img2:"1618221195710-dd6b41faaea6",img3:"1600210492486-724fe5c67fb0",
  alt:"Pavilion-style residence concept opening to a garden and pool terrace",
  short:"A single-storey pavilion where the roof plane, not the walls, defines the rooms.",
  body:["The Glass Pavilion House studies the lightest possible enclosure: a broad, thin roof carried on slender columns, with sliding glass and timber screens deciding how open each room feels hour by hour.","Inside, one long living volume is zoned by level changes and furniture rather than partitions — the same spatial idea modelled interactively in this site's 3D studio.","It remains an unbuilt concept, drawn to test proportion, shade and the threshold between room and garden."],
  palette:[["Cedar","#a97c50"],["Rice-paper white","#f2eee3"],["Basalt","#33302b"],["Moss green","#66704f"]]},
 {id:"harbour-hotel",title:"Harbour Hotel Rooms",type:"Hospitality",location:"Reykjavík, Iceland",status:"Research",year:"2026",area:"Demo area · 2,400 m²",scope:"Guestroom concept",
  img:"1566073771259-6a8506099945",img2:"1590490360182-c33d57733427",img3:"1578683010236-d716f9a3f461",
  alt:"Hotel concept exterior at dusk with warm light in the windows",
  short:"Guestrooms tuned for northern light — deep reveals, wool, blackened timber and one big window seat.",
  body:["A research concept for a harbour-side hotel: each room is planned around a single deep window seat, sized for watching weather move across the water. Blackened timber and undyed wool absorb the low, raking light.","Bathrooms borrow daylight through a high internal slot, and lighting scenes shift from bright morning to a low, warm evening — a sequence visitors can rehearse in the 3D studio's lighting modes.","Presented as research, not as a commission; no hotel operator is implied."],
  palette:[["Blackened timber","#2c2925"],["Undyed wool","#ddd3c0"],["Basalt tile","#45423c"],["Pale ash","#d9c6a5"]]},
 {id:"stone-apartment",title:"Stone Apartment",type:"Residence",location:"Milan, Italy",status:"In development (demo)",year:"2026",area:"Demo area · 132 m²",scope:"Interior architecture",
  img:"1600607687920-4e2a09cf159d",img2:"1600121848594-d8644e57abab",img3:"1567016432779-094069958ea5",
  alt:"Apartment interior concept in warm stone tones with arched openings",
  short:"An apartment re-planned around one stone-clad volume that holds kitchen, storage and bathing.",
  body:["Stone Apartment condenses all services into a single travertine-clad block at the centre of the plan, freeing the perimeter for living, sleeping and working in daylight.","Arched openings cut through the block keep views long and borrowed light moving. The rest of the palette — plaster, oak, linen — stays deliberately plain against the stone.","Demo status and area are illustrative; the project is a concept study."],
  palette:[["Travertine","#dccdb2"],["Warm plaster","#eadfc9"],["Oak","#bb9868"],["Linen","#e8e0cf"]]},
 {id:"curve-gallery",title:"Curve Gallery",type:"Cultural",location:"Valencia, Spain",status:"Concept study",year:"2025",area:"Demo area · 860 m²",scope:"Exhibition concept",
  img:"1493397212122-2b85dda8106b",img2:"1487958449943-2429e8be8625",img3:"1503387762-592deb58ef4e",
  alt:"Curved white gallery architecture concept against a clear sky",
  short:"An exhibition route that bends gently, so each artwork is met at an angle rather than head-on.",
  body:["Curve Gallery is a concept for a small exhibition building whose plan is a single, slow bend. Visitors never see the whole show at once; each work appears, is passed, and is glimpsed again from further along the curve.","Walls are thick and white, ceilings high and daylit from a continuous slot. Seating is carved into the wall thickness so the floor stays empty.","An unbuilt study in sequencing and light, shown for portfolio purposes."],
  palette:[["Gallery white","#f4f1ea"],["Polished concrete","#b9b2a4"],["Oak","#bb9868"],["Ochre accent","#c08a3e"]]},
 {id:"loft-office",title:"Loft & Library Office",type:"Workplace",location:"Berlin, Germany",status:"Concept study",year:"2026",area:"Demo area · 540 m²",scope:"Workplace + library",
  img:"1554995207-c18c203602cb",img2:"1497366216548-37526070297c",img3:"1522708323590-d24dbb6b0267",
  alt:"Loft office concept with shelving walls and a long communal table",
  short:"A workplace built around a two-storey library wall, with desks in the quiet shadow of the shelves.",
  body:["This concept pairs a small professional office with a serious working library. The shelving wall is the architecture: it stores, divides, absorbs sound and gives every desk a composed backdrop.","A mezzanine reading level overlooks the main floor, reached by an open stair — the same layered section you can orbit in the interactive model.","Concept only; no tenant or client is represented."],
  palette:[["Walnut","#6b4a33"],["Warm white","#f0ebdf"],["Leather tan","#a9703f"],["Forest green","#3f4a3a"]]}
];

var ARTICLES=[
 {id:"light-first",cat:"Process",date:"Demo article · 2026",read:"6 min read",img:"1600210492486-724fe5c67fb0",
  alt:"Sunlit interior concept with shadows falling across a pale floor",
  title:"Designing with light first, furniture second",
  short:"Why we model the sun before we choose a single chair — and what changes when you do.",
  body:["Most interiors are planned as furniture arrangements and lit as an afterthought. We work the other way round. Before a sofa is placed, we ask where the morning light lands, how deep the afternoon shade falls, and which wall will hold the last of the day.","That order matters because light is the one material every room already owns. A pale plaster wall facing east behaves like a soft lamp at breakfast and a quiet backdrop by noon; the same wall painted charcoal would need artificial light to do either job.","In our concept studies we test this in three passes — day, sunset and night — using the interactive model you can try in the 3D studio. If a room only works in one of the three, the plan changes, not the lamps.","Furniture then follows the light: reading seats go where the sun pools, screens where glare would otherwise sit, and dining tables where evening lamplight can gather. It is a slower start and a calmer result."]},
 {id:"material-honesty",cat:"Materials",date:"Demo article · 2026",read:"5 min read",img:"1618220179428-22790b461013",
  alt:"Interior concept showing layered natural materials in warm tones",
  title:"A short defence of honest materials",
  short:"Stone that looks like stone, timber that ages in public, and why we avoid printed imitations.",
  body:["A material that pretends to be another material always tells on itself — at the edge, at the joint, or after the first year of wear. Honest materials age in the open: oak darkens where hands touch it, limestone records a dropped glass, brass polishes itself at the handle.","That ageing is not damage; it is the building keeping a diary. Clients who choose honest materials are choosing a room that will look more itself in ten years, not less.","Our materials library therefore favours a short list used well — plaster, oak, travertine, wool, cane, clay — over a long list used thinly. Fewer materials, deeper knowledge of how each one behaves.","None of this requires luxury budgets. It requires deciding early, detailing the junctions properly, and letting each material do the job it is good at."]},
 {id:"small-rooms",cat:"Spatial notes",date:"Demo article · 2026",read:"4 min read",img:"1502672260266-1c1ef2d93688",
  alt:"Compact apartment interior concept arranged around a window",
  title:"Small rooms, composed slowly",
  short:"Proportion, one strong volume and borrowed light: three moves that make compact plans feel generous.",
  body:["Small rooms fail when they try to contain a little of everything. They succeed when one strong decision organises the rest — a single storage wall, a deep window seat, a table that is also the desk and the worktop.","The second move is borrowed light. An internal opening, a glazed slot above a door, or a pale ceiling that bounces daylight deeper can change a room more than any piece of furniture.","Finally, proportion: keep the floor as empty as you can, let a few pieces be slightly oversized, and the room reads as intentional rather than cramped.","Our Stone Apartment concept study is built on exactly these three moves, and the 3D studio lets you test how furniture layers change the feeling of the same shell."]},
 {id:"three-lighting-scenes",cat:"Process",date:"Demo article · 2026",read:"5 min read",img:"1615874959474-d609969a20ed",
  alt:"Bedroom concept in soft evening light with layered textiles",
  title:"Every room needs three lighting scenes",
  short:"Morning clarity, evening warmth, and the low scene nobody plans for but everybody uses.",
  body:["Ask how a room is lit and most people describe the ceiling fitting. Ask how it feels at 7am, 7pm and 11pm, and you get three different rooms sharing one plan.","We design for all three. Day is about daylight control — sheer layers, deep reveals, pale surfaces. Sunset is about warmth and direction, the hour when low sun does the decorating. Night is about pools of lamplight at seated height, never a single overhead glare.","The lighting modes in our 3D studio are a simplified rehearsal of this thinking: switch between day, sunset and night and watch the same room change character.","If a scheme only works under one scene, it is not finished yet."]},
 {id:"thresholds",cat:"Spatial notes",date:"Demo article · 2026",read:"6 min read",img:"1600566753086-00f18fb6b3ea",
  alt:"Residence concept threshold between interior and garden terrace",
  title:"Thresholds: the most underrated square metre",
  short:"Doorways, steps and deep reveals do more for how a home feels than most feature walls.",
  body:["We remember rooms, but we feel thresholds. The moment of passing from street to hall, hall to living room, inside to terrace — these few steps set the emotional key for everything after.","A good threshold slows you down slightly. A change of material underfoot, a lower ceiling that releases into a taller room, a window that frames the garden before you reach it: each is a small act of composition.","In our concept studies we spend disproportionate time on these in-between metres, because they are where architecture becomes experience rather than diagram.","Next time a space feels calm without your knowing why, look at its thresholds. The answer is usually there."]},
 {id:"concept-studies",cat:"Studio",date:"Demo article · 2026",read:"4 min read",img:"1503387762-592deb58ef4e",
  alt:"Architectural drawings and model-making tools on a studio table",
  title:"Why we publish concept studies",
  short:"Unbuilt work, honestly labelled, shows how a studio thinks — not just what it has finished.",
  body:["This portfolio is built from concept studies: unbuilt explorations, clearly labelled as such on every page. We think that honesty is more useful than a wall of borrowed photographs.","A concept study shows judgement in the open — how a plan is organised, which materials are chosen and why, how light is handled at three times of day. Those decisions are the actual product a client commissions.","Interactive models help further. Instead of asking you to trust a rendering, we hand you the room: orbit it, restyle it, change the light, save the version you like.","What you see here is a fictional studio presented for portfolio purposes — but the way of working it demonstrates is entirely real."]}
];

var MATERIALS=[
 {id:"lime-plaster",name:"Lime plaster",cat:"Wall",code:"MAT-01",img:"1600607687939-ce8a6c25118c",alt:"Lime plastered interior concept wall in warm off-white",sw:"#ece4d4",
  short:"Breathable, softly uneven, kind to daylight.",use:"Living walls, bedrooms, galleries",
  detail:"Applied in two coats over a mineral base, lime plaster gives walls a depth flat paint cannot imitate. It regulates humidity, takes pigment beautifully and repairs invisibly — a practical finish disguised as a poetic one."},
 {id:"travertine",name:"Honed travertine",cat:"Stone",code:"MAT-02",img:"1620626011761-996317b8d101",alt:"Travertine-clad bathroom concept with honed stone surfaces",sw:"#dccdb2",
  short:"Warm stone with a matte, tactile grain.",use:"Floors, bathrooms, stair treads",
  detail:"We specify honed rather than polished travertine: the matte surface hides water marks, feels warm underfoot and pairs quietly with oak and plaster. Vein direction is set out on drawings, never left to chance on site."},
 {id:"pale-oak",name:"Pale oak",cat:"Timber",code:"MAT-03",img:"1616486338812-3dadae4b4ace",alt:"Pale oak joinery and flooring in a calm living room concept",sw:"#c8a97e",
  short:"The studio's default timber — calm and repairable.",use:"Floors, joinery, staircases",
  detail:"European oak, brushed and finished with hard-wax oil rather than lacquer, so scratches can be spot-repaired instead of triggering a full refinish. Boards are laid to run toward the main light source."},
 {id:"walnut",name:"American walnut",cat:"Timber",code:"MAT-04",img:"1618221195710-dd6b41faaea6",alt:"Walnut panelling in a moody living room concept",sw:"#6b4a33",
  short:"Depth and gravity for libraries and evening rooms.",use:"Shelving, panelling, dining furniture",
  detail:"Walnut is our evening timber: it absorbs lamplight rather than reflecting it, which makes rooms feel lower, warmer and more enclosed. Used sparingly, it anchors paler palettes."},
 {id:"clay-wash",name:"Clay wash",cat:"Wall",code:"MAT-05",img:"1615873968403-89e068629265",alt:"Clay-washed bedroom concept wall in terracotta tones",sw:"#c08a63",
  short:"Earth pigment, matte and deeply warm.",use:"Bedrooms, hospitality suites, dining rooms",
  detail:"A clay-based paint with visible movement in the brushwork. It flatters skin tones and candlelight alike, which is why it appears in our hospitality concepts — try it as a wall finish in the 3D studio."},
 {id:"wool-boucle",name:"Wool bouclé",cat:"Textile",code:"MAT-06",img:"1586023492125-27b2c045efd7",alt:"Bouclé upholstered chair in a neutral interior concept",sw:"#e3dac9",
  short:"Sculptural upholstery that softens acoustics.",use:"Sofas, armchairs, headboards",
  detail:"Looped wool bouclé turns simple furniture forms into soft sculpture and measurably calms reverberation in hard-surfaced rooms. We specify undyed yarns where possible."},
 {id:"cane",name:"Woven cane",cat:"Textile",code:"MAT-07",img:"1598928506311-c55ded91a20c",alt:"Cane-fronted cabinetry in a relaxed living room concept",sw:"#cbb489",
  short:"Light, airy screening with a hand-made rhythm.",use:"Cabinet fronts, screens, headboards",
  detail:"Cane webbing filters light and sightlines without closing a room down. It ventilates cabinetry, softens joinery and introduces a fine pattern that pairs well with plain plaster."},
 {id:"brushed-brass",name:"Brushed brass",cat:"Metal",code:"MAT-08",img:"1556912167-f556f1f39fdf",alt:"Brushed brass fittings in a kitchen concept",sw:"#a8824f",
  short:"Unlacquered, so it polishes where hands touch it.",use:"Handles, taps, lighting, rails",
  detail:"We leave brass unlacquered on purpose. Touch points brighten, untouched areas deepen, and the fitting records its own use — the opposite of a finish that only looks good on day one."}
];

/* ---------- helpers ---------- */
function $(s,c){return (c||document).querySelector(s);}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function store(key,fallback){try{var v=localStorage.getItem(key);return v?JSON.parse(v):fallback;}catch(e){return fallback;}}
function save(key,val){try{localStorage.setItem(key,JSON.stringify(val));}catch(e){}}
var toastTimer=null;
function toast(msg){var t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},3600);}
window.VelaData={PROJECTS:PROJECTS,ARTICLES:ARTICLES,MATERIALS:MATERIALS,img:U,store:store,save:save,toast:toast,esc:esc};

/* ---------- chrome: header, mobile nav, reveal, faq ---------- */
var header=$("header.site");
if(header){var onScroll=function(){header.classList.toggle("compact",window.scrollY>40);};window.addEventListener("scroll",onScroll,{passive:true});onScroll();}
var burger=$(".burger"),mnav=$(".mobile-nav");
if(burger&&mnav){burger.addEventListener("click",function(){var open=mnav.classList.toggle("open");burger.setAttribute("aria-expanded",open?"true":"false");});}
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver" in window&&!reduced){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  $$(".rv").forEach(function(el){io.observe(el);});
}else{$$(".rv").forEach(function(el){el.classList.add("in");});}
$$(".faq-item").forEach(function(item){
  var q=$(".faq-q",item),a=$(".faq-a",item);if(!q||!a)return;
  q.addEventListener("click",function(){
    var open=item.classList.contains("open");
    $$(".faq-item.open").forEach(function(o){o.classList.remove("open");$(".faq-a",o).style.maxHeight="0px";$(".faq-q",o).setAttribute("aria-expanded","false");});
    if(!open){item.classList.add("open");a.style.maxHeight=a.scrollHeight+"px";q.setAttribute("aria-expanded","true");}
  });
});
var yr=$("#year");if(yr)yr.textContent=new Date().getFullYear();

/* ---------- home: selected works, materials teaser, journal teaser ---------- */
function workCard(p,i){
  return '<article class="work-card rv'+(i?" d"+i:"")+'"><a class="imgzoom" href="project.html?id='+p.id+'" aria-label="View concept study: '+esc(p.title)+'"><img src="'+U(p.img,1400)+'" alt="'+esc(p.alt)+'" loading="lazy"></a>'+
  '<div class="work-meta"><h3><a href="project.html?id='+p.id+'">'+esc(p.title)+'</a></h3><span class="where">'+esc(p.type)+' · '+esc(p.location)+'<br>'+esc(p.status)+'</span></div><p>'+esc(p.short)+'</p></article>';
}
var homeWorks=$("#home-works");
if(homeWorks){homeWorks.innerHTML=[PROJECTS[0],PROJECTS[4],PROJECTS[2]].map(workCard).join("");
  $$(".rv",homeWorks).forEach(function(el){el.classList.add("in");});}

var matTeaser=$("#mat-teaser-list"),matPreview=$("#mat-preview");
if(matTeaser&&matPreview){
  var picks=MATERIALS.slice(0,5);
  matPreview.innerHTML=picks.map(function(m,i){return '<img src="'+U(m.img,1200)+'" alt="'+esc(m.alt)+'" class="'+(i===0?"on":"")+'" data-mat-img="'+m.id+'" loading="lazy">';}).join("");
  matTeaser.innerHTML=picks.map(function(m,i){
    return '<button type="button" class="mat-item" data-mat="'+m.id+'" aria-pressed="'+(i===0?"true":"false")+'"><span class="sw" style="background:'+m.sw+'"></span><span><h3>'+esc(m.name)+'</h3><p>'+esc(m.short)+'</p></span><span class="code">'+m.code+'</span></button>';
  }).join("");
  $$(".mat-item",matTeaser).forEach(function(btn){
    btn.addEventListener("click",function(){
      $$(".mat-item",matTeaser).forEach(function(b){b.setAttribute("aria-pressed","false");});
      btn.setAttribute("aria-pressed","true");
      $$("img",matPreview).forEach(function(im){im.classList.toggle("on",im.getAttribute("data-mat-img")===btn.getAttribute("data-mat"));});
    });
  });
}
function journalCard(a){
  return '<article class="j-card rv in"><a class="imgzoom" href="article.html?id='+a.id+'"><img src="'+U(a.img,1000)+'" alt="'+esc(a.alt)+'" loading="lazy"></a>'+
  '<div class="j-meta"><span class="cat">'+esc(a.cat)+'</span><span>'+esc(a.date)+'</span><span>'+esc(a.read)+'</span></div>'+
  '<h3><a href="article.html?id='+a.id+'">'+esc(a.title)+'</a></h3><p>'+esc(a.short)+'</p></article>';
}
var homeJournal=$("#home-journal");
if(homeJournal)homeJournal.innerHTML=ARTICLES.slice(0,3).map(journalCard).join("");
var journalGrid=$("#journal-grid");
if(journalGrid){
  var cats=["All"].concat(ARTICLES.map(function(a){return a.cat;}).filter(function(v,i,arr){return arr.indexOf(v)===i;}));
  var jf=$("#journal-filters");
  if(jf){jf.innerHTML=cats.map(function(c,i){return '<button type="button" class="phase-tab" data-cat="'+esc(c)+'" aria-selected="'+(i===0?"true":"false")+'">'+esc(c)+'</button>';}).join("");
    $$(".phase-tab",jf).forEach(function(b){b.addEventListener("click",function(){
      $$(".phase-tab",jf).forEach(function(x){x.setAttribute("aria-selected","false");});b.setAttribute("aria-selected","true");
      var c=b.getAttribute("data-cat");
      journalGrid.innerHTML=ARTICLES.filter(function(a){return c==="All"||a.cat===c;}).map(journalCard).join("");
    });});
  }
  journalGrid.innerHTML=ARTICLES.map(journalCard).join("");
}

/* ---------- projects catalogue ---------- */
var cat=$("#catalogue");
if(cat){
  var fType=$("#f-type"),fLoc=$("#f-location"),fStatus=$("#f-status"),fSearch=$("#f-search"),count=$("#result-count");
  function uniq(key){return PROJECTS.map(function(p){return p[key];}).filter(function(v,i,a){return a.indexOf(v)===i;});}
  function fill(sel,vals,label){sel.innerHTML='<option value="">'+label+'</option>'+vals.map(function(v){return '<option value="'+esc(v)+'">'+esc(v)+'</option>';}).join("");}
  fill(fType,uniq("type"),"All types");fill(fLoc,uniq("location"),"All locations");fill(fStatus,uniq("status"),"All statuses");
  var params=new URLSearchParams(location.search);
  if(params.get("type"))fType.value=params.get("type");
  if(params.get("location"))fLoc.value=params.get("location");
  if(params.get("status"))fStatus.value=params.get("status");
  if(params.get("q"))fSearch.value=params.get("q");
  function render(){
    var q=fSearch.value.trim().toLowerCase();
    var list=PROJECTS.filter(function(p){
      return (!fType.value||p.type===fType.value)&&(!fLoc.value||p.location===fLoc.value)&&(!fStatus.value||p.status===fStatus.value)&&
      (!q||(p.title+" "+p.type+" "+p.location+" "+p.short).toLowerCase().indexOf(q)>-1);
    });
    count.textContent=list.length+" concept "+(list.length===1?"study":"studies")+" shown · demo catalogue";
    cat.innerHTML=list.length?list.map(function(p){
      return '<article class="p-card"><a class="imgzoom" href="project.html?id='+p.id+'"><img src="'+U(p.img,1000)+'" alt="'+esc(p.alt)+'" loading="lazy"></a>'+
      '<div class="work-meta"><h3><a href="project.html?id='+p.id+'">'+esc(p.title)+'</a></h3><span class="where">'+esc(p.location)+'</span></div>'+
      '<p class="muted small" style="margin-top:6px">'+esc(p.short)+'</p>'+
      '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><span class="tag">'+esc(p.type)+'</span><span class="tag clay">'+esc(p.status)+'</span><span class="tag">'+esc(p.year)+'</span></div></article>';
    }).join(""):'<div class="empty" style="grid-column:1/-1"><h3>No concept studies match</h3><p>Try widening the filters — this is a small demo catalogue of nine studies.</p><button type="button" class="btn" id="clear-filters">Clear all filters</button></div>';
    var cf=$("#clear-filters");
    if(cf)cf.addEventListener("click",function(){fType.value=fLoc.value=fStatus.value="";fSearch.value="";render();});
    var qs=new URLSearchParams();
    if(fType.value)qs.set("type",fType.value);if(fLoc.value)qs.set("location",fLoc.value);
    if(fStatus.value)qs.set("status",fStatus.value);if(fSearch.value)qs.set("q",fSearch.value);
    history.replaceState(null,"",location.pathname+(qs.toString()?"?"+qs.toString():""));
  }
  [fType,fLoc,fStatus].forEach(function(s){s.addEventListener("change",render);});
  fSearch.addEventListener("input",render);
  render();
}

/* ---------- project detail ---------- */
var detail=$("#project-detail");
if(detail){
  var pid=new URLSearchParams(location.search).get("id");
  var p=PROJECTS.filter(function(x){return x.id===pid;})[0]||PROJECTS[0];
  document.title=p.title+" — Vela Atelier (concept study)";
  detail.innerHTML=
   '<div class="page-hero wrap" style="padding-bottom:34px"><p class="crumbs"><a href="index.html">Home</a> / <a href="projects.html">Projects</a> / '+esc(p.title)+'</p>'+
   '<h1>'+esc(p.title)+'</h1><p class="lede">'+esc(p.short)+'</p>'+
   '<div style="margin-top:24px;display:flex;gap:8px;flex-wrap:wrap"><span class="tag clay">'+esc(p.status)+' — not a client commission</span><span class="tag">'+esc(p.type)+'</span><span class="tag">'+esc(p.location)+'</span></div></div>'+
   '<div class="wrap"><div class="imgzoom detail-hero"><img src="'+U(p.img,1800)+'" alt="'+esc(p.alt)+'"></div>'+
   '<p class="caption"><span>Stock imagery for concept presentation</span><span>'+esc(p.year)+' · demo data</span></p></div>'+
   '<section class="wrap" style="padding-top:64px"><div class="detail-grid"><div class="body">'+p.body.map(function(t){return "<p>"+esc(t)+"</p>";}).join("")+
   '<h2 style="font-family:var(--serif);font-size:30px;font-weight:460;margin:36px 0 6px">Material palette</h2><div class="palette-row">'+
   p.palette.map(function(c){return '<span class="chip"><i style="background:'+c[1]+'"></i>'+esc(c[0])+'</span>';}).join("")+'</div>'+
   '<p style="margin-top:34px"><a class="btn solid" href="studio-3d.html">Restyle a room like this in 3D <span class="arr">→</span></a></p></div>'+
   '<aside><dl class="spec">'+
   '<div><dt>Status</dt><dd>'+esc(p.status)+'</dd></div><div><dt>Type</dt><dd>'+esc(p.type)+'</dd></div>'+
   '<div><dt>Location</dt><dd>'+esc(p.location)+'</dd></div><div><dt>Scope</dt><dd>'+esc(p.scope)+'</dd></div>'+
   '<div><dt>Area</dt><dd>'+esc(p.area)+'</dd></div><div><dt>Year</dt><dd>'+esc(p.year)+'</dd></div>'+
   '<div><dt>Client</dt><dd>None — concept study</dd></div></dl>'+
   '<p class="small muted" style="margin-top:18px">This project is a fictional portfolio concept. Imagery is stock photography and would be replaced with licensed or commissioned photography in production.</p></aside></div>'+
   '<div class="gallery" style="margin-top:70px"><div class="imgzoom"><img src="'+U(p.img2,1400)+'" alt="Interior view for the '+esc(p.title)+' concept study" loading="lazy"></div>'+
   '<div class="imgzoom"><img src="'+U(p.img3,1100)+'" alt="Detail view for the '+esc(p.title)+' concept study" loading="lazy"></div></div></section>';
  var next=PROJECTS[(PROJECTS.indexOf(p)+1)%PROJECTS.length];
  var nx=$("#next-project");
  if(nx)nx.innerHTML='<p class="eyebrow">Next concept study</p><h2 style="font-family:var(--serif);font-size:clamp(34px,5vw,60px);font-weight:400;margin:18px 0 26px"><a href="project.html?id='+next.id+'">'+esc(next.title)+' <span style="color:var(--clay)">→</span></a></h2><p class="muted">'+esc(next.type)+' · '+esc(next.location)+' · '+esc(next.status)+'</p>';
}

/* ---------- article ---------- */
var articleEl=$("#article");
if(articleEl){
  var aid=new URLSearchParams(location.search).get("id");
  var a=ARTICLES.filter(function(x){return x.id===aid;})[0]||ARTICLES[0];
  document.title=a.title+" — Vela Atelier Journal (demo)";
  articleEl.innerHTML=
   '<div class="page-hero wrap" style="padding-bottom:30px"><p class="crumbs"><a href="index.html">Home</a> / <a href="journal.html">Journal</a> / '+esc(a.cat)+'</p>'+
   '<h1 style="font-size:clamp(38px,5.6vw,72px);max-width:900px">'+esc(a.title)+'</h1>'+
   '<div class="j-meta" style="display:flex;gap:16px;font-family:var(--mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--faint)"><span style="color:var(--clay)">'+esc(a.cat)+'</span><span>'+esc(a.date)+'</span><span>'+esc(a.read)+'</span><span>Demo editorial content</span></div></div>'+
   '<div class="wrap"><div class="imgzoom article-hero"><img src="'+U(a.img,1800)+'" alt="'+esc(a.alt)+'"></div></div>'+
   '<section class="wrap" style="padding-top:10px"><div class="article-body">'+
   a.body.map(function(t,i){return (i===2?'<blockquote>Light is the one material every room already owns.</blockquote>':"")+"<p>"+esc(t)+"</p>";}).join("")+
   '<p style="border-top:1px solid var(--line);padding-top:26px"><a class="textlink" href="journal.html">← Back to the journal</a> &nbsp;·&nbsp; <a class="textlink" href="studio-3d.html">Try the ideas in the 3D studio</a></p>'+
   '</div></section>';
}

/* ---------- materials page ---------- */
var matGrid=$("#materials-grid");
if(matGrid){
  var mCats=["All"].concat(MATERIALS.map(function(m){return m.cat;}).filter(function(v,i,arr){return arr.indexOf(v)===i;}));
  var mf=$("#material-filters"),md=$("#material-detail");
  function renderMats(catName){
    matGrid.innerHTML=MATERIALS.filter(function(m){return catName==="All"||m.cat===catName;}).map(function(m){
      return '<button type="button" class="mat-card" data-mat-id="'+m.id+'" aria-pressed="false"><span class="imgzoom" style="display:block"><img src="'+U(m.img,800)+'" alt="'+esc(m.alt)+'" loading="lazy"></span>'+
      '<span class="mc-body" style="display:block"><span class="code">'+m.code+' · '+esc(m.cat)+'</span><h3>'+esc(m.name)+'</h3><p>'+esc(m.short)+'</p></span></button>';
    }).join("");
    $$(".mat-card",matGrid).forEach(function(card){card.addEventListener("click",function(){
      $$(".mat-card",matGrid).forEach(function(c){c.setAttribute("aria-pressed","false");});
      card.setAttribute("aria-pressed","true");
      var m=MATERIALS.filter(function(x){return x.id===card.getAttribute("data-mat-id");})[0];
      md.innerHTML='<div><p class="eyebrow">'+m.code+' · '+esc(m.cat)+'</p><h3>'+esc(m.name)+'</h3><p>'+esc(m.detail)+'</p>'+
      '<div class="palette-row"><span class="chip"><i style="background:'+m.sw+'"></i>Sample tone '+m.sw+'</span></div></div>'+
      '<dl class="spec"><div><dt>Typical use</dt><dd>'+esc(m.use)+'</dd></div><div><dt>Category</dt><dd>'+esc(m.cat)+'</dd></div>'+
      '<div><dt>Library code</dt><dd>'+m.code+'</dd></div><div><dt>Availability</dt><dd>Demo library entry</dd></div></dl>';
      md.classList.add("show");
      md.scrollIntoView({behavior:reduced?"auto":"smooth",block:"nearest"});
    });});
  }
  if(mf){mf.innerHTML=mCats.map(function(c,i){return '<button type="button" class="phase-tab" data-cat="'+esc(c)+'" aria-selected="'+(i===0?"true":"false")+'">'+esc(c)+'</button>';}).join("");
    $$(".phase-tab",mf).forEach(function(b){b.addEventListener("click",function(){
      $$(".phase-tab",mf).forEach(function(x){x.setAttribute("aria-selected","false");});b.setAttribute("aria-selected","true");renderMats(b.getAttribute("data-cat"));
    });});}
  renderMats("All");
}

/* ---------- process tabs ---------- */
var phaseTabs=$("#phase-tabs");
if(phaseTabs){
  var PHASES=[
   {t:"Listen & measure",d:"Weeks 1–2 (demo)",img:"1503387762-592deb58ef4e",alt:"Studio table with architectural drawings during early design",
    p:"We start with how you live or work, not with a style board. A measured survey, a daylight audit and a long conversation about routines produce the brief every later decision answers to."},
   {t:"Concept & 3D model",d:"Weeks 3–6 (demo)",img:"1600607687939-ce8a6c25118c",alt:"Concept interior visual with layered natural materials",
    p:"The plan is composed and built as an interactive 3D model — the same kind you can orbit on this site — so proportion, light and material choices are judged in space, not on paper alone."},
   {t:"Materials & detail",d:"Weeks 7–12 (demo)",img:"1618220179428-22790b461013",alt:"Material samples and interior finishes arranged for selection",
    p:"A short, honest palette is specified down to junctions and ironmongery. Samples are reviewed in the actual light of the site before anything is ordered."},
   {t:"Build & site care",d:"Programme varies (demo)",img:"1600585154340-be6161a56a0c",alt:"Residence under construction concept with stone facade",
    p:"We stay involved through construction: weekly site reviews, detail sketches where reality disagrees with drawings, and a calm hand on budget decisions."},
   {t:"Settle & style",d:"Final weeks (demo)",img:"1616486338812-3dadae4b4ace",alt:"Finished living room concept styled with textiles and art",
    p:"Furniture, art and textiles are placed against the light studies made at concept stage. The last pass is subtraction — removing whatever the room does not need."}
  ];
  var panel=$("#phase-panel");
  phaseTabs.innerHTML=PHASES.map(function(ph,i){return '<button type="button" class="phase-tab" role="tab" data-i="'+i+'" aria-selected="'+(i===0?"true":"false")+'">0'+(i+1)+' · '+esc(ph.t)+'</button>';}).join("");
  function showPhase(i){
    var ph=PHASES[i];
    panel.innerHTML='<div><p class="eyebrow">Phase 0'+(i+1)+' · '+esc(ph.d)+'</p><h3>'+esc(ph.t)+'</h3><p>'+esc(ph.p)+'</p></div>'+
    '<div class="imgzoom"><img src="'+U(ph.img,1200)+'" alt="'+esc(ph.alt)+'" loading="lazy"></div>';
  }
  $$(".phase-tab",phaseTabs).forEach(function(b){b.addEventListener("click",function(){
    $$(".phase-tab",phaseTabs).forEach(function(x){x.setAttribute("aria-selected","false");});
    b.setAttribute("aria-selected","true");showPhase(+b.getAttribute("data-i"));
  });});
  showPhase(0);
}
})();

/* ---------- consultation booking, contact, dashboard ---------- */
(function(){
"use strict";
var V=window.VelaData;if(!V)return;
function $(s,c){return (c||document).querySelector(s);}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));}
var esc=V.esc,store=V.store,save=V.save,toast=V.toast;

function markInvalid(input,bad){
  var f=input.closest(".field");if(f)f.classList.toggle("invalid",bad);
  input.setAttribute("aria-invalid",bad?"true":"false");return !bad;
}
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());}

/* consultation multi-step */
var book=$("#booking");
if(book){
  var state={type:"Full interior",format:"Studio visit (demo)",budget:"Demo range · £50k–£120k"};
  var steps=$$(".form-step",book),bars=$$(".progress .seg-bar",book),labels=$$(".step-labels span",book);
  var current=0;
  var sum={type:$("#sum-type"),format:$("#sum-format"),budget:$("#sum-budget"),date:$("#sum-date"),name:$("#sum-name"),place:$("#sum-place")};
  function refreshSummary(){
    sum.type.textContent=state.type;sum.format.textContent=state.format;sum.budget.textContent=state.budget;
    var d=$("#bk-date").value;sum.date.textContent=d?new Date(d+"T12:00:00").toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"Not chosen yet";
    sum.name.textContent=$("#bk-name").value.trim()||"—";
    sum.place.textContent=$("#bk-place").value.trim()||"—";
  }
  function radioGroup(attr,key){
    $$("["+attr+"]",book).forEach(function(b){b.addEventListener("click",function(){
      $$("["+attr+"]",book).forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");state[key]=b.getAttribute(attr);refreshSummary();
    });});
  }
  radioGroup("data-bk-type","type");radioGroup("data-bk-format","format");
  $("#bk-budget").addEventListener("change",function(){state.budget=this.value;refreshSummary();});
  ["bk-date","bk-name","bk-place"].forEach(function(id){$("#"+id).addEventListener("input",refreshSummary);});
  var dateInput=$("#bk-date");
  var min=new Date();min.setDate(min.getDate()+2);
  dateInput.min=min.toISOString().slice(0,10);
  function showStep(n){
    current=n;
    steps.forEach(function(s,i){s.classList.toggle("on",i===n);});
    bars.forEach(function(b,i){b.classList.toggle("done",i<=n);});
    labels.forEach(function(l,i){l.classList.toggle("on",i===n);});
    book.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function validateStep(n){
    var ok=true;
    if(n===0){
      ok=markInvalid($("#bk-place"),$("#bk-place").value.trim().length<2)&&ok;
      ok=markInvalid($("#bk-size"),!$("#bk-size").value)&&ok;
    }
    if(n===1){
      var d=$("#bk-date").value;
      ok=markInvalid($("#bk-date"),!d||new Date(d+"T12:00:00")<new Date(min.toISOString().slice(0,10)+"T00:00:00"))&&ok;
      ok=markInvalid($("#bk-time"),!$("#bk-time").value)&&ok;
    }
    if(n===2){
      ok=markInvalid($("#bk-name"),$("#bk-name").value.trim().length<2)&&ok;
      ok=markInvalid($("#bk-email"),!validEmail($("#bk-email").value))&&ok;
      ok=markInvalid($("#bk-consent"),!$("#bk-consent").checked)&&ok;
    }
    if(!ok)toast("Please complete the highlighted fields.");
    return ok;
  }
  $$("[data-next]",book).forEach(function(b){b.addEventListener("click",function(){if(validateStep(current))showStep(Math.min(current+1,2));});});
  $$("[data-back]",book).forEach(function(b){b.addEventListener("click",function(){showStep(Math.max(current-1,0));});});
  $("#bk-submit").addEventListener("click",function(){
    if(!validateStep(2))return;
    var ref="VELA-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+Math.floor(100+Math.random()*900);
    var booking={id:ref,type:state.type,format:state.format,budget:state.budget,
      place:$("#bk-place").value.trim(),size:$("#bk-size").value,date:$("#bk-date").value,time:$("#bk-time").value,
      name:$("#bk-name").value.trim(),email:$("#bk-email").value.trim(),
      notes:$("#bk-notes").value.trim(),createdAt:new Date().toISOString(),status:"Demo booking saved"};
    var all=store("vela_bookings",[]);all.unshift(booking);save("vela_bookings",all);
    $("#booking-flow").style.display="none";
    var conf=$("#booking-confirm");
    conf.innerHTML='<div class="ring" aria-hidden="true">✓</div><p class="eyebrow" style="justify-content:center">Demo confirmation</p>'+
     '<h2>Thank you, '+esc(booking.name.split(" ")[0])+'.</h2>'+
     '<p>Your consultation request has been saved in this browser only (localStorage). No email has been sent and no real appointment exists — this is a portfolio concept.</p>'+
     '<p class="ref">Reference · '+ref+'</p><p>'+esc(booking.type)+' · '+esc(booking.format)+'<br>'+esc(sum.date.textContent)+' at '+esc(booking.time)+'</p>'+
     '<p style="margin-top:28px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn solid" href="dashboard.html">View in dashboard</a><a class="btn" href="studio-3d.html">Style a room in 3D</a></p>';
    conf.classList.add("show");
    conf.scrollIntoView({behavior:"smooth",block:"center"});
  });
  refreshSummary();
}

/* contact form */
var contact=$("#contact-form");
if(contact){
  contact.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=true;
    ok=markInvalid($("#ct-name"),$("#ct-name").value.trim().length<2)&&ok;
    ok=markInvalid($("#ct-email"),!validEmail($("#ct-email").value))&&ok;
    ok=markInvalid($("#ct-subject"),!$("#ct-subject").value)&&ok;
    ok=markInvalid($("#ct-message"),$("#ct-message").value.trim().length<10)&&ok;
    if(!ok){toast("Please complete the highlighted fields.");return;}
    var msgs=store("vela_messages",[]);
    msgs.unshift({name:$("#ct-name").value.trim(),email:$("#ct-email").value.trim(),subject:$("#ct-subject").value,
      message:$("#ct-message").value.trim(),createdAt:new Date().toISOString()});
    save("vela_messages",msgs);
    contact.reset();
    var fb=$("#contact-feedback");
    fb.innerHTML="Message saved in this browser as demo data — nothing was emailed. In production this form would connect to a real inbox or CRM.";
    fb.classList.add("show");
    toast("Demo message saved locally.");
  });
}

/* dashboard */
var dash=$("#dashboard");
if(dash){
  var cfgEl=$("#dash-configs"),bookEl=$("#dash-bookings");
  var WALLS={plaster:"Warm plaster",stone:"Stone grey",clay:"Clay wash",sage:"Sage",ink:"Ink"};
  var FLOORS={oak:"Pale oak",walnut:"Walnut",travertine:"Travertine",concrete:"Polished concrete"};
  var PALS={linen:"Linen & oak",terracotta:"Terracotta",olive:"Olive & brass",charcoal:"Charcoal"};
  var LIGHT={day:"Day",sunset:"Sunset",night:"Night"};
  var SW={plaster:"#ece4d4",stone:"#b9b2a4",clay:"#c08a63",sage:"#9aa184",ink:"#2c2925",oak:"#c8a97e",walnut:"#6b4a33",travertine:"#dccdb2",concrete:"#a9a49a"};
  function fmtDate(iso){try{return new Date(iso).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});}catch(e){return "";}}
  function render(){
    var configs=store("vela_configs",[]),bookings=store("vela_bookings",[]);
    $("#cfg-count").textContent=configs.length+" saved";
    $("#book-count").textContent=bookings.length+" saved";
    cfgEl.innerHTML=configs.length?configs.map(function(c){
      var layers=Object.keys(c.layers||{}).filter(function(k){return c.layers[k];}).join(", ")||"none";
      return '<article class="record"><h3>'+esc(c.name)+'<span class="ref">'+esc(c.id)+'</span></h3><ul>'+
      '<li><span>Wall</span><b><span class="sw-dot" style="background:'+(SW[c.wall]||"#ccc")+'"></span>'+esc(WALLS[c.wall]||c.wall)+'</b></li>'+
      '<li><span>Floor</span><b><span class="sw-dot" style="background:'+(SW[c.floor]||"#ccc")+'"></span>'+esc(FLOORS[c.floor]||c.floor)+'</b></li>'+
      '<li><span>Furniture palette</span><b>'+esc(PALS[c.palette]||c.palette)+'</b></li>'+
      '<li><span>Lighting</span><b>'+esc(LIGHT[c.lighting]||c.lighting)+'</b></li>'+
      '<li><span>Layers on</span><b>'+esc(layers)+'</b></li>'+
      '<li><span>Saved</span><b>'+fmtDate(c.createdAt)+'</b></li></ul>'+
      '<div class="actions"><a class="mini-btn" href="studio-3d.html?config='+encodeURIComponent(c.id)+'">Open in 3D studio</a>'+
      '<button type="button" class="mini-btn danger" data-del-config="'+esc(c.id)+'">Delete</button></div></article>';
    }).join(""):'<div class="empty"><h3>No saved configurations yet</h3><p>Style the room in the 3D studio — wall, floor, palette and light — then save it here.</p><a class="btn" href="studio-3d.html">Open the 3D studio</a></div>';
    bookEl.innerHTML=bookings.length?bookings.map(function(b){
      var d=b.date?new Date(b.date+"T12:00:00").toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"—";
      return '<article class="record"><h3>'+esc(b.type)+'<span class="ref">'+esc(b.id)+'</span></h3><ul>'+
      '<li><span>When</span><b>'+esc(d)+' · '+esc(b.time)+'</b></li>'+
      '<li><span>Format</span><b>'+esc(b.format)+'</b></li>'+
      '<li><span>Project place</span><b>'+esc(b.place)+'</b></li>'+
      '<li><span>Size</span><b>'+esc(b.size)+'</b></li>'+
      '<li><span>Budget guidance</span><b>'+esc(b.budget)+'</b></li>'+
      '<li><span>Booked for</span><b>'+esc(b.name)+'</b></li>'+
      '<li><span>Status</span><b>'+esc(b.status)+'</b></li></ul>'+
      '<div class="actions"><button type="button" class="mini-btn danger" data-cancel-booking="'+esc(b.id)+'">Cancel demo booking</button></div></article>';
    }).join(""):'<div class="empty"><h3>No consultations booked</h3><p>Book a demo consultation and it will appear here, stored only in your browser.</p><a class="btn" href="consultation.html">Book a consultation</a></div>';
    $$("[data-del-config]",cfgEl).forEach(function(b){b.addEventListener("click",function(){
      save("vela_configs",store("vela_configs",[]).filter(function(c){return c.id!==b.getAttribute("data-del-config");}));
      toast("Configuration deleted.");render();
    });});
    $$("[data-cancel-booking]",bookEl).forEach(function(b){b.addEventListener("click",function(){
      save("vela_bookings",store("vela_bookings",[]).filter(function(x){return x.id!==b.getAttribute("data-cancel-booking");}));
      toast("Demo booking cancelled.");render();
    });});
  }
  var clearBtn=$("#clear-all");
  if(clearBtn)clearBtn.addEventListener("click",function(){
    save("vela_configs",[]);save("vela_bookings",[]);save("vela_messages",[]);
    toast("All demo data cleared from this browser.");render();
  });
  render();
}
})();
