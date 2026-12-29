/* Lumen Bank — concept portfolio app logic. Demo only: no real money, accounts or credentials. */
(function(){
"use strict";
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=(n,cur="GBP")=>{const sym=(window.LUMEN&&LUMEN.symbols[cur])||"£";
  return (n<0?"−":"")+sym+Math.abs(n).toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2});};
const store={
  get(k,f){try{const v=localStorage.getItem("lumen:"+k);return v?JSON.parse(v):f;}catch(e){return f;}},
  set(k,v){try{localStorage.setItem("lumen:"+k,JSON.stringify(v));}catch(e){}},
  del(k){try{localStorage.removeItem("lumen:"+k);}catch(e){}}
};
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- toast ---------- */
function toast(msg){
  let box=$(".toasts"); if(!box){box=document.createElement("div");box.className="toasts";box.setAttribute("aria-live","polite");document.body.appendChild(box);}
  const t=document.createElement("div");t.className="toast";t.textContent=msg;box.appendChild(t);
  setTimeout(()=>{t.classList.add("out");setTimeout(()=>t.remove(),420);},3600);
}

/* ---------- modal ---------- */
function openModal(html){
  let back=$(".modal-back");
  if(!back){back=document.createElement("div");back.className="modal-back";back.innerHTML='<div class="modal" role="dialog" aria-modal="true"></div>';document.body.appendChild(back);
    back.addEventListener("click",e=>{if(e.target===back)closeModal();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});}
  const m=$(".modal",back);
  m.innerHTML='<button class="modal-close" aria-label="Close dialog">✕</button>'+html;
  $(".modal-close",m).addEventListener("click",closeModal);
  requestAnimationFrame(()=>back.classList.add("open"));
  const f=$("input,select,textarea,button:not(.modal-close)",m); if(f)f.focus();
  return m;
}
function closeModal(){const b=$(".modal-back");if(b)b.classList.remove("open");}

/* ---------- chrome: drawer, transitions, glow, reveal ---------- */
function initChrome(){
  const burger=$(".burger"),drawer=$(".drawer");
  if(burger&&drawer){
    const links=$$("a",drawer);links.forEach((a,i)=>a.style.transitionDelay=(i*55)+"ms");
    burger.addEventListener("click",()=>{drawer.classList.add("open");burger.setAttribute("aria-expanded","true");});
    const close=()=>{drawer.classList.remove("open");burger.setAttribute("aria-expanded","false");};
    const dc=$(".drawer-close",drawer); if(dc)dc.addEventListener("click",close);
    links.forEach(a=>a.addEventListener("click",close));
    document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  }
  /* page transition on internal links */
  if(!reduced)$$('a[href$=".html"],a[href*=".html?"]').forEach(a=>{
    a.addEventListener("click",e=>{
      if(e.metaKey||e.ctrlKey||a.target==="_blank")return;
      e.preventDefault();document.body.classList.add("leaving");
      setTimeout(()=>{location.href=a.getAttribute("href");},270);
    });
  });
  /* cursor glow */
  if(!reduced&&matchMedia("(pointer:fine)").matches){
    const glow=document.createElement("div");glow.className="cursor-glow";document.body.appendChild(glow);
    let tx=innerWidth/2,ty=innerHeight/3,x=tx,y=ty;
    addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;});
    (function loop(){x+=(tx-x)*.07;y+=(ty-y)*.07;glow.style.left=x+"px";glow.style.top=y+"px";requestAnimationFrame(loop);})();
  }
  /* scroll reveals */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.14});
  $$(".reveal").forEach(el=>io.observe(el));
  /* card spotlight tracking */
  $$(".card").forEach(c=>c.addEventListener("pointermove",e=>{
    const r=c.getBoundingClientRect();
    c.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
    c.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
  }));
  /* magnetic buttons */
  if(!reduced&&matchMedia("(pointer:fine)").matches)$$(".magnetic").forEach(b=>{
    b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();
      b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`;});
    b.addEventListener("pointerleave",()=>{b.style.transform="";});
  });
  /* tilt */
  if(!reduced&&matchMedia("(pointer:fine)").matches)$$("[data-tilt]").forEach(el=>{
    el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();
      const rx=((e.clientY-r.top)/r.height-.5)*-11, ry=((e.clientX-r.left)/r.width-.5)*13;
      el.style.transform=`perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;});
    el.addEventListener("pointerleave",()=>{el.style.transform="";});
  });
  /* animated counters */
  const cio=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;cio.unobserve(e.target);
    const el=e.target,end=parseFloat(el.dataset.count),dec=+(el.dataset.decimals||0),
      pre=el.dataset.prefix||"",suf=el.dataset.suffix||"",t0=performance.now(),dur=reduced?1:1700;
    (function tick(t){const p=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-p,4);
      el.textContent=pre+(end*ease).toLocaleString("en-GB",{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;
      if(p<1)requestAnimationFrame(tick);})(t0);
  }),{threshold:.5});
  $$("[data-count]").forEach(el=>cio.observe(el));
  /* progress bars */
  const pio=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.style.width=e.target.dataset.w+"%";pio.unobserve(e.target);}
  }),{threshold:.4});
  $$(".progress i[data-w],.bar i[data-w]").forEach(el=>pio.observe(el));
  /* accordion */
  $$(".acc-item").forEach(item=>{
    const btn=$(".acc-btn",item),body=$(".acc-body",item);if(!btn||!body)return;
    btn.addEventListener("click",()=>{
      const open=item.classList.contains("open");
      $$(".acc-item.open").forEach(o=>{o.classList.remove("open");$(".acc-body",o).style.maxHeight="0";
        $(".acc-btn",o).setAttribute("aria-expanded","false");});
      if(!open){item.classList.add("open");body.style.maxHeight=body.scrollHeight+"px";
        btn.setAttribute("aria-expanded","true");}
    });
  });
  /* tabs */
  $$("[data-tabs]").forEach(group=>{
    const btns=$$(".tab-btn",group);
    btns.forEach(btn=>btn.addEventListener("click",()=>{
      btns.forEach(b=>{b.classList.remove("active");b.setAttribute("aria-selected","false");});
      btn.classList.add("active");btn.setAttribute("aria-selected","true");
      $$(".tab-panel",group).forEach(p=>p.classList.toggle("active",p.id===btn.dataset.tab));
    }));
  });
}

/* ---------- generic filter helper ---------- */
function wireFilter(opts){
  const {grid,search,chips,empty}=opts;let cat="all",q="";
  function apply(){
    let shown=0;
    $$("[data-cat]",grid).forEach(card=>{
      const ok=(cat==="all"||card.dataset.cat===cat)&&
        card.textContent.toLowerCase().includes(q);
      card.style.display=ok?"":"none";
      if(ok){shown++;card.classList.remove("pop");void card.offsetWidth;card.classList.add("pop");}
    });
    if(empty)empty.classList.toggle("show",shown===0);
    const c=$("[data-result-count]");if(c)c.textContent=shown;
  }
  if(search)search.addEventListener("input",()=>{q=search.value.trim().toLowerCase();apply();});
  if(chips)$$(".chip-btn",chips).forEach(b=>b.addEventListener("click",()=>{
    $$(".chip-btn",chips).forEach(x=>{x.classList.remove("active");x.setAttribute("aria-pressed","false");});
    b.classList.add("active");b.setAttribute("aria-pressed","true");cat=b.dataset.filter;apply();
  }));
  apply();
}

/* ---------- accounts page ---------- */
function initAccounts(){
  const grid=$("#accountGrid");if(!grid)return;
  grid.innerHTML=LUMEN.accounts.map((a,i)=>`
    <article class="card pop" data-cat="${a.cat}" style="animation-delay:${i*70}ms">
      <div style="display:flex;justify-content:space-between;align-items:start">
        <div class="icon" aria-hidden="true">${a.icon}</div><span class="tag">${a.tag}</span>
      </div>
      <h3>${a.name}</h3><p>${a.blurb}</p>
      <p style="margin-top:1rem"><span class="price-big" style="font-size:1.9rem">${a.fee===0?"£0":"£"+a.fee.toFixed(2)}</span>
      <small style="color:var(--muted)"> / month · ${a.rate} (demo)</small></p>
      <ul class="check-list">${a.perks.map(p=>`<li>${p}</li>`).join("")}</ul>
      <div style="display:flex;gap:.6rem;flex-wrap:wrap">
        <a class="btn btn-primary btn-small" href="signup.html?account=${a.id}">Open demo account</a>
        <button class="btn btn-ghost btn-small" data-compare="${a.id}">Compare</button>
      </div>
    </article>`).join("");
  wireFilter({grid,search:$("#accountSearch"),chips:$("#accountChips"),empty:$("#accountEmpty")});
  const chosen=new Set(store.get("compare",[]));
  function renderCompare(){
    const bar=$("#compareBar");if(!bar)return;
    const list=LUMEN.accounts.filter(a=>chosen.has(a.id));
    bar.innerHTML=list.length?`<h3 style="margin-bottom:1rem">Comparing ${list.length} account${list.length>1?"s":""} (demo)</h3>
      <div class="table-wrap"><table><thead><tr><th>Account</th><th>Monthly fee</th><th>Rate (demo)</th><th>Highlights</th><th></th></tr></thead>
      <tbody>${list.map(a=>`<tr><td><strong>${a.name}</strong></td><td>${a.fee===0?"Free":"£"+a.fee.toFixed(2)}</td>
      <td>${a.rate}</td><td>${a.perks.slice(0,2).join(" · ")}</td>
      <td><button class="btn btn-danger btn-small" data-uncompare="${a.id}">Remove</button></td></tr>`).join("")}</tbody></table></div>`
      :`<p class="demo-note">Tap <strong>Compare</strong> on any account to build a side-by-side table here.</p>`;
    $$("[data-uncompare]",bar).forEach(b=>b.addEventListener("click",()=>{
      chosen.delete(b.dataset.uncompare);store.set("compare",[...chosen]);renderCompare();syncBtns();
    }));
  }
  function syncBtns(){$$("[data-compare]").forEach(b=>{
    const on=chosen.has(b.dataset.compare);
    b.textContent=on?"✓ In compare":"Compare";b.setAttribute("aria-pressed",on);});}
  $$("[data-compare]").forEach(b=>b.addEventListener("click",()=>{
    const id=b.dataset.compare;
    if(chosen.has(id))chosen.delete(id);
    else{if(chosen.size>=3){toast("Compare up to 3 accounts at a time.");return;}chosen.add(id);}
    store.set("compare",[...chosen]);renderCompare();syncBtns();
  }));
  renderCompare();syncBtns();
}

/* ---------- cards page / designer ---------- */
function initCards(){
  const preview=$("#cardPreview");if(!preview)return;
  const nameIn=$("#cardName"),skinRow=$("#skinRow");
  let skin=store.get("cardSkin","mint");
  skinRow.innerHTML=LUMEN.cardSkins.map(s=>
    `<button type="button" class="swatch ${s.id===skin?"active":""}" data-skin="${s.id}"
      style="background:${s.swatch}" aria-label="${s.name} card colour" aria-pressed="${s.id===skin}"></button>`).join("");
  function apply(){
    const s=LUMEN.cardSkins.find(x=>x.id===skin)||LUMEN.cardSkins[0];
    preview.className="bank-card "+s.cls;
    $("#cardSkinName").textContent=s.name;
    $$(".swatch",skinRow).forEach(b=>{const on=b.dataset.skin===skin;
      b.classList.toggle("active",on);b.setAttribute("aria-pressed",on);});
  }
  $$(".swatch",skinRow).forEach(b=>b.addEventListener("click",()=>{
    skin=b.dataset.skin;store.set("cardSkin",skin);apply();
    toast("Card colour updated — looking sharp.");
  }));
  const savedName=store.get("cardName","ALEX MORGAN");
  nameIn.value=savedName;$("#cardHolder").textContent=savedName.toUpperCase()||"YOUR NAME";
  nameIn.addEventListener("input",()=>{
    const v=nameIn.value.replace(/[^a-zA-Z .'-]/g,"").slice(0,24);
    $("#cardHolder").textContent=(v||"YOUR NAME").toUpperCase();
    store.set("cardName",v);
  });
  const freeze=$("#freezeToggle"),status=$("#cardStatus");
  freeze.checked=store.get("cardFrozen",false);
  const syncFreeze=()=>{status.textContent=freeze.checked?"❄ Frozen (demo)":"● Active (demo)";
    status.style.color=freeze.checked?"var(--cyan)":"var(--mint)";
    preview.style.filter=freeze.checked?"saturate(.35) brightness(.85)":"";};
  freeze.addEventListener("change",()=>{store.set("cardFrozen",freeze.checked);syncFreeze();
    toast(freeze.checked?"Card frozen in the demo.":"Card unfrozen in the demo.");});
  const limit=$("#spendLimit"),limitVal=$("#spendLimitVal");
  limit.value=store.get("spendLimit",1500);
  const syncLimit=()=>{limitVal.textContent=money(+limit.value);store.set("spendLimit",+limit.value);};
  limit.addEventListener("input",syncLimit);
  apply();syncFreeze();syncLimit();
}

/* ---------- pricing calculator ---------- */
function initPricing(){
  const plan=$("#feePlan");if(!plan)return;
  const transfers=$("#feeTransfers"),fx=$("#feeFx"),atm=$("#feeAtm");
  const fees={everyday:{monthly:0,transfer:0,fx:.005,atm:0},plus:{monthly:9.99,transfer:0,fx:0,atm:0},
    business:{monthly:12,transfer:.2,fx:.004,atm:1.5},freelancer:{monthly:5,transfer:0,fx:.004,atm:1}};
  function calc(){
    const f=fees[plan.value];
    $("#feeTransfersVal").textContent=transfers.value;
    $("#feeFxVal").textContent=money(+fx.value);
    $("#feeAtmVal").textContent=atm.value;
    const total=f.monthly+(+transfers.value)*f.transfer+(+fx.value)*f.fx+(+atm.value)*f.atm;
    $("#feeResult").textContent=money(total);
    $("#feeYear").textContent=money(total*12)+" per year (demo estimate)";
    $("#feeBreakdown").innerHTML=
      `<div class="summary-row"><span>Plan fee</span><strong>${money(f.monthly)}</strong></div>
       <div class="summary-row"><span>Transfers</span><strong>${money((+transfers.value)*f.transfer)}</strong></div>
       <div class="summary-row"><span>Currency conversion</span><strong>${money((+fx.value)*f.fx)}</strong></div>
       <div class="summary-row"><span>ATM withdrawals</span><strong>${money((+atm.value)*f.atm)}</strong></div>`;
  }
  [plan,transfers,fx,atm].forEach(el=>el.addEventListener("input",calc));calc();
}

/* ---------- tools ---------- */
function initTools(){
  /* currency converter (static demo rates) */
  const amt=$("#fxAmount");
  if(amt){
    const from=$("#fxFrom"),to=$("#fxTo");
    const opts=Object.keys(LUMEN.rates).map(c=>`<option value="${c}">${c}</option>`).join("");
    from.innerHTML=opts;to.innerHTML=opts;from.value="GBP";to.value="USD";
    function conv(){
      const a=parseFloat(amt.value)||0;
      const gbp=a/LUMEN.rates[from.value],out=gbp*LUMEN.rates[to.value];
      $("#fxResult").textContent=money(out,to.value);
      const rate=LUMEN.rates[to.value]/LUMEN.rates[from.value];
      $("#fxRate").textContent=`1 ${from.value} = ${rate.toLocaleString("en-GB",{maximumFractionDigits:4})} ${to.value} · static demo rate, not live`;
    }
    [amt,from,to].forEach(el=>el.addEventListener("input",conv));
    $("#fxSwap").addEventListener("click",()=>{[from.value,to.value]=[to.value,from.value];conv();});
    conv();
  }
  /* loan calculator */
  const loan=$("#loanAmount");
  if(loan){
    const yrs=$("#loanYears"),apr=$("#loanApr");
    function calc(){
      const P=+loan.value,n=+yrs.value*12,r=(+apr.value)/100/12;
      const m=r>0?P*r/(1-Math.pow(1+r,-n)):P/n;
      $("#loanAmountVal").textContent=money(P);
      $("#loanYearsVal").textContent=yrs.value+" years";
      $("#loanAprVal").textContent=(+apr.value).toFixed(1)+"% APR (demo)";
      $("#loanMonthly").textContent=money(m);
      $("#loanTotal").textContent=money(m*n)+" total repayable · "+money(m*n-P)+" interest (demo)";
    }
    [loan,yrs,apr].forEach(el=>el.addEventListener("input",calc));calc();
  }
  /* savings goal */
  const goal=$("#goalTarget");
  if(goal){
    const monthly=$("#goalMonthly"),rate=$("#goalRate");
    function calc(){
      const T=+goal.value,M=+monthly.value,r=(+rate.value)/100/12;
      let bal=0,months=0;
      while(bal<T&&months<1200){bal=bal*(1+r)+M;months++;}
      $("#goalTargetVal").textContent=money(T);
      $("#goalMonthlyVal").textContent=money(M)+" / month";
      $("#goalRateVal").textContent=(+rate.value).toFixed(2)+"% AER (demo)";
      const yrs=Math.floor(months/12),mo=months%12;
      $("#goalTime").textContent=months>=1200?"100+ years":(yrs?yrs+" yr ":"")+mo+" mo";
      $("#goalDetail").textContent="You'd pay in "+money(M*months)+" and earn about "+
        money(Math.max(0,bal-M*months))+" interest (demo projection, not guaranteed)";
    }
    [goal,monthly,rate].forEach(el=>el.addEventListener("input",calc));calc();
  }
}

/* ---------- resources / article ---------- */
function initResources(){
  const grid=$("#articleGrid");if(!grid)return;
  grid.innerHTML=LUMEN.articles.map((a,i)=>`
    <article class="card pop" data-cat="${a.cat}" style="animation-delay:${i*70}ms">
      <span class="tag">${a.cat}</span>
      <h3 style="margin-top:1rem">${a.title}</h3><p>${a.excerpt}</p>
      <p class="demo-note" style="margin:1rem 0">${a.mins} min read · Educational content</p>
      <a class="btn btn-ghost btn-small" href="article.html?slug=${a.slug}">Read article →</a>
    </article>`).join("");
  wireFilter({grid,search:$("#articleSearch"),chips:$("#articleChips"),empty:$("#articleEmpty")});
}
function initArticle(){
  const wrap=$("#articleWrap");if(!wrap)return;
  const slug=new URLSearchParams(location.search).get("slug");
  const a=LUMEN.articles.find(x=>x.slug===slug)||LUMEN.articles[0];
  document.title=a.title+" — Lumen Bank (concept)";
  wrap.innerHTML=`
    <span class="tag">${a.cat}</span>
    <h1 style="font-size:clamp(2.1rem,5vw,3.4rem);margin:1.2rem 0">${a.title}</h1>
    <p class="lead">${a.excerpt}</p>
    <p class="demo-note" style="margin:1.2rem 0 2rem">${a.mins} min read · Educational content from a concept website — not financial advice.</p>
    ${a.body.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join("")}
    <div style="display:flex;gap:.8rem;flex-wrap:wrap;margin-top:2.5rem">
      <button class="btn btn-ghost btn-small" id="copyLink">Copy article link</button>
      <a class="btn btn-primary btn-small" href="resources.html">More resources</a>
    </div>`;
  $("#copyLink").addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(location.href);toast("Link copied.");}
    catch(e){toast("Copy this URL from your address bar.");}
  });
  const rel=$("#relatedGrid");
  if(rel)rel.innerHTML=LUMEN.articles.filter(x=>x.slug!==a.slug).slice(0,3).map(x=>`
    <article class="card"><span class="tag">${x.cat}</span>
    <h3 style="margin-top:1rem">${x.title}</h3><p>${x.excerpt}</p>
    <p style="margin-top:1.1rem"><a class="btn btn-ghost btn-small" href="article.html?slug=${x.slug}">Read →</a></p></article>`).join("");
}

/* ---------- signup ---------- */
function validateField(input){
  const field=input.closest(".field");if(!field)return true;
  let ok=input.checkValidity()&&input.value.trim()!=="";
  if(input.type==="email")ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  field.classList.toggle("invalid",!ok);
  return ok;
}
function initSignup(){
  const form=$("#signupForm");if(!form)return;
  let step=1;const total=4;
  const params=new URLSearchParams(location.search);
  const pre=params.get("account");
  if(pre){const r=$(`input[name="account"][value="${pre}"]`);if(r)r.checked=true;}
  function show(n){
    step=n;
    $$(".step-panel").forEach(p=>p.classList.toggle("active",+p.dataset.step===n));
    $$(".step-dot").forEach((d,i)=>d.classList.toggle("done",i<n));
    $("#stepBack").style.visibility=n===1?"hidden":"visible";
    $("#stepNext").textContent=n===total?"Open demo account ✓":"Continue →";
    if(n===total)fillReview();
    window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
  }
  function fillReview(){
    const acc=$('input[name="account"]:checked');
    const accName=acc?(LUMEN.accounts.find(a=>a.id===acc.value)||{}).name:acc.value;
    $("#reviewBox").innerHTML=`
      <div class="summary-row"><span>Account</span><strong>${accName||"—"}</strong></div>
      <div class="summary-row"><span>Name</span><strong>${$("#suName").value}</strong></div>
      <div class="summary-row"><span>Email</span><strong>${$("#suEmail").value}</strong></div>
      <div class="summary-row"><span>Country</span><strong>${$("#suCountry").value}</strong></div>
      <div class="summary-row"><span>Card colour</span><strong>${$("#suCard").value}</strong></div>
      <div class="summary-row"><span>Marketing emails</span><strong>${$("#suMarketing").checked?"Yes":"No"}</strong></div>`;
  }
  $("#stepNext").addEventListener("click",()=>{
    if(step===2){
      const ok=[$("#suName"),$("#suEmail"),$("#suDob")].map(validateField).every(Boolean);
      if(!ok){toast("Please check the highlighted fields.");return;}
    }
    if(step===3&&!$("#suConsent").checked){
      toast("Please confirm you understand this is a demo.");return;
    }
    if(step<total){show(step+1);return;}
    /* finish */
    const ref="LMN-"+Math.random().toString(36).slice(2,8).toUpperCase();
    const acc=$('input[name="account"]:checked');
    store.set("demoAccount",{ref,account:acc?acc.value:"everyday",name:$("#suName").value,
      email:$("#suEmail").value,opened:new Date().toISOString()});
    form.style.display="none";
    const done=$("#signupDone");done.style.display="block";done.classList.add("pop");
    $("#signupRef").textContent=ref;
    toast("Demo account opened. Welcome to Lumen (concept).");
  });
  $("#stepBack").addEventListener("click",()=>{if(step>1)show(step-1);});
  $$("#signupForm input").forEach(i=>i.addEventListener("blur",()=>{if(i.required)validateField(i);}));
  show(1);
}

/* ---------- dashboard ---------- */
function dashState(){
  let s=store.get("dashboard",null);
  if(!s){s=JSON.parse(JSON.stringify(LUMEN.seedDashboard));store.set("dashboard",s);}
  return s;
}
function initDashboard(){
  const root=$("#dashboardRoot");if(!root)return;
  let s=dashState();
  const save=()=>store.set("dashboard",s);
  function renderKpis(){
    $("#kpiEveryday").textContent=money(s.balances.everyday);
    $("#kpiSavings").textContent=money(s.balances.savings);
    $("#kpiPlus").textContent=money(s.balances.plus);
    $("#kpiTotal").textContent=money(s.balances.everyday+s.balances.savings+s.balances.plus);
  }
  function renderTx(){
    const q=($("#txSearch").value||"").toLowerCase();
    const list=s.transactions.filter(t=>t.name.toLowerCase().includes(q)||t.cat.toLowerCase().includes(q));
    $("#txList").innerHTML=list.length?list.map(t=>`
      <div class="list-row"><div class="tx-icon" aria-hidden="true">${t.icon}</div>
        <div class="grow"><strong>${t.name}</strong><small>${t.cat} · ${t.date}</small></div>
        <strong class="${t.amount>=0?"pos":"neg"}">${t.amount>=0?"+":""}${money(t.amount)}</strong></div>`).join("")
      :`<p class="demo-note" style="padding:1.4rem 0">No demo transactions match your search.</p>`;
  }
  function renderChart(range){
    const d=s.spendSeries[range],max=Math.max(...d.values);
    const W=640,H=220,pad=34;
    const pts=d.values.map((v,i)=>[pad+i*(W-pad*2)/Math.max(1,d.values.length-1),H-30-(v/max)*(H-70)]);
    const line=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
    const area=line+` L${pts[pts.length-1][0]} ${H-30} L${pts[0][0]} ${H-30} Z`;
    $("#spendChart").innerHTML=`
      <defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#3dffc8"/><stop offset="1" stop-color="#c6ff5e"/></linearGradient>
        <linearGradient id="ca" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="rgba(61,255,200,.35)"/><stop offset="1" stop-color="rgba(61,255,200,0)"/></linearGradient></defs>
      <path class="area" d="${area}" fill="url(#ca)"/>
      <path class="line" d="${line}" fill="none" stroke="url(#cg)" stroke-width="3.5" stroke-linecap="round"/>
      ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#050b14" stroke="#3dffc8" stroke-width="2.5">
        <title>${d.labels[i]}: ${money(d.values[i])} spent (demo)</title></circle>
        <text x="${p[0]}" y="${H-8}" fill="#a7b8b2" font-size="12" text-anchor="middle">${d.labels[i]}</text>`).join("")}`;
    const total=d.values.reduce((a,b)=>a+b,0);
    $("#spendTotal").textContent=money(total)+" spent in period (demo)";
  }
  function renderBudgets(){
    $("#budgetList").innerHTML=s.budgets.map(b=>{
      const pct=Math.min(100,Math.round(b.spent/b.limit*100));
      const col=pct>=90?"linear-gradient(90deg,#ff7a7a,#ffd166)":"linear-gradient(90deg,#3dffc8,#c6ff5e)";
      return `<div class="list-row"><div class="grow"><strong>${b.name}</strong>
        <small>${money(b.spent)} of ${money(b.limit)} · ${pct}%</small>
        <div class="progress"><i data-w="${pct}" style="background:${col}"></i></div></div>
        <button class="btn btn-danger btn-small" data-del-budget="${b.id}">Delete</button></div>`;
    }).join("")||`<p class="demo-note">No budgets yet — add your first below.</p>`;
    requestAnimationFrame(()=>$$("#budgetList .progress i").forEach(i=>i.style.width=i.dataset.w+"%"));
    $$("[data-del-budget]").forEach(btn=>btn.addEventListener("click",()=>{
      s.budgets=s.budgets.filter(b=>b.id!==+btn.dataset.delBudget);save();renderBudgets();
      toast("Budget deleted (demo).");
    }));
  }
  function renderGoals(){
    $("#goalList").innerHTML=s.goals.map(g=>{
      const pct=Math.min(100,Math.round(g.saved/g.target*100));
      return `<div class="list-row"><div class="grow"><strong>${g.name}</strong>
        <small>${money(g.saved)} of ${money(g.target)} · ${pct}%</small>
        <div class="progress"><i data-w="${pct}"></i></div></div>
        <button class="btn btn-ghost btn-small" data-topup="${g.id}">+ £50</button></div>`;
    }).join("");
    requestAnimationFrame(()=>$$("#goalList .progress i").forEach(i=>i.style.width=i.dataset.w+"%"));
    $$("[data-topup]").forEach(btn=>btn.addEventListener("click",()=>{
      const g=s.goals.find(x=>x.id===+btn.dataset.topup);
      if(s.balances.everyday<50){toast("Not enough in Everyday (demo).");return;}
      s.balances.everyday-=50;g.saved=Math.min(g.target,g.saved+50);
      s.transactions.unshift({id:Date.now(),icon:"🎯",name:"Top-up: "+g.name,cat:"Savings",
        date:new Date().toISOString().slice(0,10),amount:-50});
      save();renderKpis();renderGoals();renderTx();toast("£50 added to "+g.name+" (demo).");
    }));
  }
  /* transfer */
  $("#transferBtn").addEventListener("click",()=>{
    const from=$("#trFrom").value,to=$("#trTo").value,amt=parseFloat($("#trAmount").value);
    if(from===to){toast("Choose two different accounts.");return;}
    if(!amt||amt<=0){toast("Enter an amount above £0.");return;}
    if(s.balances[from]<amt){toast("Insufficient demo balance in that account.");return;}
    s.balances[from]-=amt;s.balances[to]+=amt;
    const names={everyday:"Everyday",savings:"Vault Savings",plus:"Lumen Plus"};
    s.transactions.unshift({id:Date.now(),icon:"↔️",name:`Transfer ${names[from]} → ${names[to]}`,
      cat:"Transfer",date:new Date().toISOString().slice(0,10),amount:-amt});
    save();renderKpis();renderTx();
    toast(`Moved ${money(amt)} to ${names[to]} (demo).`);
  });
  /* add budget */
  $("#addBudgetBtn").addEventListener("click",()=>{
    const name=$("#newBudgetName").value.trim(),limit=parseFloat($("#newBudgetLimit").value);
    if(!name||!limit||limit<=0){toast("Give the budget a name and a limit.");return;}
    s.budgets.push({id:Date.now(),name,limit,spent:0});
    $("#newBudgetName").value="";$("#newBudgetLimit").value="";
    save();renderBudgets();toast("Budget added (demo).");
  });
  /* range switch */
  $$("[data-range]").forEach(b=>b.addEventListener("click",()=>{
    $$("[data-range]").forEach(x=>{x.classList.remove("active");x.setAttribute("aria-pressed","false");});
    b.classList.add("active");b.setAttribute("aria-pressed","true");renderChart(b.dataset.range);
  }));
  $("#txSearch").addEventListener("input",renderTx);
  /* settings */
  $$("[data-setting]").forEach(t=>{
    t.checked=store.get("setting:"+t.dataset.setting,t.dataset.default==="on");
    t.addEventListener("change",()=>{store.set("setting:"+t.dataset.setting,t.checked);
      toast("Setting saved (demo).");});
  });
  $("#resetDemo").addEventListener("click",()=>{
    const m=openModal(`<h3>Reset demo data?</h3>
      <p>Balances, transactions, budgets and goals return to their starting demo values.</p>
      <div style="display:flex;gap:.7rem;margin-top:1.6rem;flex-wrap:wrap">
        <button class="btn btn-primary btn-small" id="confirmReset">Yes, reset</button>
        <button class="btn btn-ghost btn-small" id="cancelReset">Keep my demo data</button></div>`);
    $("#cancelReset",m).addEventListener("click",closeModal);
    $("#confirmReset",m).addEventListener("click",()=>{
      store.del("dashboard");s=dashState();
      renderKpis();renderTx();renderBudgets();renderGoals();renderChart("30");
      closeModal();toast("Demo data reset.");
    });
  });
  renderKpis();renderTx();renderBudgets();renderGoals();renderChart("30");
}

/* ---------- contact ---------- */
function initContact(){
  const form=$("#contactForm");if(!form)return;
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const ok=[$("#ctName"),$("#ctEmail"),$("#ctMessage")].map(validateField).every(Boolean);
    if(!ok){toast("Please check the highlighted fields.");return;}
    const ref="MSG-"+Math.random().toString(36).slice(2,8).toUpperCase();
    const msgs=store.get("messages",[]);
    msgs.push({ref,name:$("#ctName").value,email:$("#ctEmail").value,
      topic:$("#ctTopic").value,message:$("#ctMessage").value,at:new Date().toISOString()});
    store.set("messages",msgs);
    form.reset();
    openModal(`<div class="success-icon" aria-hidden="true">✓</div>
      <h3 style="text-align:center">Message saved (demo)</h3>
      <p style="text-align:center">This concept site stores enquiries only in your browser — nothing was sent to a real bank.</p>
      <p style="text-align:center;margin-top:1.2rem"><span class="ref-code">${ref}</span></p>`);
  });
}

/* ---------- home mini widgets ---------- */
function initHome(){
  const btn=$("#demoTransferBtn");if(!btn)return;
  btn.addEventListener("click",()=>{
    openModal(`<h3>Demo transfer</h3>
      <p>This is a concept website, so no real money moves here. Open the demo dashboard to try transfers, budgets and savings goals with pretend balances.</p>
      <p style="margin-top:1.4rem"><a class="btn btn-primary btn-small" href="dashboard.html">Try the demo dashboard →</a></p>`);
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  initChrome();initAccounts();initCards();initPricing();initTools();
  initResources();initArticle();initSignup();initDashboard();initContact();initHome();
});
})();
