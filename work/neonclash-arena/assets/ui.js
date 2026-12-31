/* NEONCLASH ARENA — browser UI. Demo state in localStorage only. */
(function(){
'use strict';
var N=window.NEON, $=function(s,c){return (c||document).querySelector(s);}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
var LS={entries:'neonclash_entries_v1',bracket:'neonclash_bracket_v1',contact:'neonclash_contact_v1'};
function load(k,f){try{var v=localStorage.getItem(k);return v?JSON.parse(v):f;}catch(e){return f;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function money(n){return '$'+n.toLocaleString('en-US');}
function fmtDate(d){var p=d.split('-');var m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return p[2]+' '+m[+p[1]-1]+' '+p[0];}
function toast(msg){var t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},3400);}
function statusBadge(s){var map={open:['open','● Registration open'],live:['live','● Live (demo)'],soon:['soon','Opening soon'],done:['done','Completed (demo)']};var m=map[s]||['',s];return '<span class="badge '+m[0]+'">'+m[1]+'</span>';}
function tcard(t){
 var pct=Math.round(t.filled/t.slots*100);
 return '<article class="tcard rv in"><div class="thumb">'+statusBadge(t.status)+'<img src="'+N.IMG(t.img)+'" alt="Arena imagery for '+esc(t.title)+' (stock photo, demo event)" loading="lazy"></div>'
 +'<div class="body"><div class="meta"><span><b>'+esc(t.game)+'</b></span><span>'+esc(t.region)+'</span><span>'+fmtDate(t.date)+'</span></div>'
 +'<h3><a href="tournament.html?id='+t.id+'">'+esc(t.title)+'</a></h3>'
 +'<p style="color:var(--mut);font-size:.94rem">'+esc(t.desc)+'</p>'
 +'<div class="prize">'+money(t.prize)+' <small>demo prize pool · fictional</small></div>'
 +'<div><div class="slots" role="img" aria-label="'+t.filled+' of '+t.slots+' demo slots filled"><i style="width:'+pct+'%"></i></div>'
 +'<div class="slots-lbl"><span>'+t.filled+' / '+t.slots+' demo slots</span><span>'+esc(t.format)+'</span></div></div>'
 +'<div class="card-foot"><a class="btn sm ghost" href="tournament.html?id='+t.id+'">View event</a>'
 +(t.status==='open'?'<a class="btn sm" href="join.html?t='+t.id+'">Enter team</a>':'<a class="btn sm ghost" href="bracket.html">View bracket</a>')
 +'</div></div></article>';
}
function matchRow(m){
 var a=N.teamById(m.a),b=N.teamById(m.b);
 var st=m.status==='live'?'<span style="color:var(--rd);font-family:var(--mono);font-size:.72rem">● LIVE (DEMO)</span>'
   :m.status==='done'?'<span class="mono" style="color:var(--gn)">'+esc(m.score||'')+' · final (demo)</span>'
   :'<span class="mono" style="color:var(--dim)">'+fmtDate(m.date)+' · '+esc(m.time)+'</span>';
 return '<tr><td class="mono hide-sm" style="color:var(--dim)">'+fmtDate(m.date)+'<br>'+esc(m.time)+'</td>'
 +'<td class="team"><a href="team.html?id='+a.id+'">'+esc(a.name)+'</a> <span style="color:var(--mg)">vs</span> <a href="team.html?id='+b.id+'">'+esc(b.name)+'</a>'
 +'<div class="meta"><span>'+esc(m.event)+'</span><span>'+esc(m.stage)+'</span></div></td><td>'+st+'</td></tr>';
}
function bracketHTML(state,animate){
 var b=N.computeBracket(state);
 function row(id,sc,w){var t=id?N.teamById(id):null;
  return '<div class="row'+(w&&w===id?' win':'')+'"><span>'+(t?esc(t.name)+' <span class="tag">'+t.tag+'</span>':'<span class="tag">TBD — awaiting winner</span>')+'</span><span class="sc">'+(sc==null?'–':sc)+'</span></div>';}
 function card(m,cls){return '<div class="match '+cls+'">'+row(m.a,m.sa,m.w)+row(m.b,m.sb,m.w)+'</div>';}
 var champ=b.champion?N.teamById(b.champion):null;
 return '<div class="bracket" id="bracketGrid">'
 +'<div class="bcol qf"><h4>Quarter-finals · demo</h4>'+b.qf.map(function(m){return card(m,'stage-1');}).join('')+'</div>'
 +'<div class="bcol sf"><h4>Semi-finals</h4>'+b.sf.map(function(m){return card(m,'stage-2');}).join('')+'</div>'
 +'<div class="bcol fin"><h4>Grand final</h4>'+card(b.f,'stage-3')
 +'<div class="champ stage-3" id="champBox">'+(champ?'Demo champion<b>'+esc(champ.name)+'</b>fictional result':'Champion<b>— TBD —</b>decided in the organiser demo')+'</div></div></div>';
}
function getBracket(){return load(LS.bracket,JSON.parse(JSON.stringify(N.BRACKET_DEFAULT)));}

/* header / nav / reveal */
function chrome(){
 var h=$('header'),burger=$('#burger'),mn=$('#mobileNav');
 window.addEventListener('scroll',function(){if(h)h.classList.toggle('compact',window.scrollY>60);},{passive:true});
 if(burger&&mn)burger.addEventListener('click',function(){var open=mn.classList.toggle('open');burger.setAttribute('aria-expanded',open);});
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el);});
 }else $$('.rv').forEach(function(el){el.classList.add('in');});
}
function countdown(){
 var el=$('#countdown');if(!el)return;
 var target=new Date(el.getAttribute('data-target')+'T15:00:00Z').getTime();
 function tick(){var d=Math.max(0,target-Date.now());var days=Math.floor(d/864e5),h=Math.floor(d/36e5)%24,m=Math.floor(d/6e4)%60,s=Math.floor(d/1e3)%60;
  el.innerHTML=[[days,'days'],[h,'hrs'],[m,'min'],[s,'sec']].map(function(x){return '<div><b>'+String(x[0]).padStart(2,'0')+'</b><span>'+x[1]+'</span></div>';}).join('');}
 tick();setInterval(tick,1000);
}
function scrollBracket(){
 var zone=$('#bracketScroll');if(!zone)return;
 var rail=$('#bracketRail');
 function paint(p){
  $$('.stage-1',zone).forEach(function(el,i){el.classList.toggle('on',p>0.04+i*0.05);});
  $$('.stage-2',zone).forEach(function(el,i){el.classList.toggle('on',p>0.42+i*0.08);});
  $$('.stage-3',zone).forEach(function(el){el.classList.toggle('on',p>0.74);});
  if(rail)rail.style.width=Math.min(100,p*100)+'%';
 }
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||window.innerWidth<621){paint(1);return;}
 function onScroll(){var r=zone.getBoundingClientRect();var total=zone.offsetHeight-window.innerHeight;
  var p=total>0?Math.min(1,Math.max(0,-r.top/total)):1;paint(p);}
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
}

/* pages */
var pages={
 home:function(){
  var feat=$('#homeFeatured');if(feat)feat.innerHTML=N.TOURNAMENTS.filter(function(t){return t.status==='open';}).slice(0,3).map(tcard).join('');
  var bz=$('#homeBracket');if(bz)bz.innerHTML=bracketHTML(getBracket());
  var up=$('#homeMatches');if(up)up.innerHTML=N.filterMatches(N.MATCHES,{}).filter(function(m){return m.status!=='done';}).slice(0,4).map(matchRow).join('');
  var tt=$('#homeTeams');if(tt)tt.innerHTML=N.TEAMS.slice().sort(function(a,b){return a.seed-b.seed;}).slice(0,5).map(function(t,i){
   return '<tr><td class="seed">#'+t.seed+'</td><td class="team"><a href="team.html?id='+t.id+'">'+esc(t.name)+'</a> <span class="meta">'+t.tag+'</span></td>'
   +'<td class="mono">'+t.wins+'W – '+t.losses+'L</td><td class="hide-sm">'+t.form.map(function(f){return '<span class="form-chip '+f.toLowerCase()+'">'+f+'</span>';}).join(' ')+'</td>'
   +'<td class="hide-sm" style="color:var(--mut)">'+esc(t.region)+'</td></tr>';}).join('');
  countdown();scrollBracket();
  var nl=$('#newsletterForm');if(nl)nl.addEventListener('submit',function(e){e.preventDefault();
   var em=$('#nlEmail').value;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast('Enter a valid email to join the demo list.');return;}
   save('neonclash_newsletter_v1',{email:em,at:new Date().toISOString()});nl.reset();toast('Saved locally — demo list only, nothing was sent.');});
 },
 tournaments:function(){
  var grid=$('#tGrid'),count=$('#tCount');
  function uniq(k){return Array.from(new Set(N.TOURNAMENTS.map(function(t){return t[k];})));}
  function fill(id,vals,label){var s=$(id);s.innerHTML='<option value="">'+label+'</option>'+vals.map(function(v){return '<option>'+esc(v)+'</option>';}).join('');}
  fill('#fGame',uniq('game'),'All games');fill('#fFormat',uniq('format'),'All formats');fill('#fRegion',uniq('region'),'All regions');
  function run(){
   var list=N.filterTournaments(N.TOURNAMENTS,{q:$('#fQ').value,game:$('#fGame').value,format:$('#fFormat').value,region:$('#fRegion').value,status:$('#fStatus').value,sort:$('#fSort').value});
   count.textContent=list.length+' demo tournament'+(list.length===1?'':'s')+' found';
   grid.innerHTML=list.length?list.map(tcard).join(''):'<div class="empty" style="grid-column:1/-1"><h3>No demo tournaments match</h3><p>Try clearing a filter — every event here is fictional demo content.</p><br><button class="btn ghost" id="clearF" type="button">Clear all filters</button></div>';
   var c=$('#clearF');if(c)c.addEventListener('click',function(){['#fQ','#fGame','#fFormat','#fRegion','#fStatus'].forEach(function(id){$(id).value='';});$('#fSort').value='date';run();});
  }
  ['#fQ','#fGame','#fFormat','#fRegion','#fStatus','#fSort'].forEach(function(id){$(id).addEventListener('input',run);$(id).addEventListener('change',run);});
  var q=new URLSearchParams(location.search).get('game');
  if(q&&uniq('game').indexOf(q)>-1)$('#fGame').value=q;
  run();
 },
 tournament:function(){
  var id=new URLSearchParams(location.search).get('id')||'neon-major-2027';
  var t=N.tourneyById(id)||N.TOURNAMENTS[0];
  document.title=t.title+' — NEONCLASH ARENA (portfolio concept)';
  $('#tdHero').innerHTML='<img src="'+N.IMG(t.img)+'" alt="Arena stock imagery for '+esc(t.title)+'" style="height:340px;width:100%;object-fit:cover;clip-path:var(--clip)">';
  $('#tdTitle').textContent=t.title;$('#tdDesc').textContent=t.desc;
  $('#tdMeta').innerHTML=[['Game',t.game],['Format',t.format],['Region',t.region],['Start date',fmtDate(t.date)],['Venue',t.venue],
   ['Demo prize pool',money(t.prize)+' (fictional)'],['Demo slots',t.filled+' / '+t.slots+' filled'],['Status',t.status]]
   .map(function(x){return '<dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd>';}).join('');
  $('#tdCta').innerHTML=t.status==='open'
   ?'<a class="btn" href="join.html?t='+t.id+'">Enter your team</a> <a class="btn ghost" href="bracket.html">Bracket viewer</a>'
   :'<a class="btn ghost" href="tournaments.html">Browse open demo events</a> <a class="btn ghost" href="bracket.html">Bracket viewer</a>';
  var rel=N.TOURNAMENTS.filter(function(x){return x.id!==t.id&&x.game===t.game;}).concat(N.TOURNAMENTS.filter(function(x){return x.id!==t.id&&x.game!==t.game;})).slice(0,3);
  $('#tdRelated').innerHTML=rel.map(tcard).join('');
  var ms=N.MATCHES.filter(function(m){return m.event===t.title;});
  $('#tdMatches').innerHTML=ms.length?ms.map(matchRow).join(''):'<tr><td colspan="3" style="color:var(--mut)">No demo fixtures published for this event yet — check the <a href="schedule.html">match schedule</a>.</td></tr>';
 },
 bracket:function(){
  var host=$('#bracketHost');
  function render(){host.innerHTML=bracketHTML(getBracket());
   $$('.match,.champ',host).forEach(function(el){el.classList.add('on');});}
  render();
  $('#resetBracket').addEventListener('click',function(){save(LS.bracket,JSON.parse(JSON.stringify(N.BRACKET_DEFAULT)));render();toast('Bracket reset to the demo seed results.');});
 },
 teams:function(){
  var grid=$('#teamGrid');
  function render(game){
   var list=N.TEAMS.filter(function(t){return !game||t.game===game;});
   grid.innerHTML=list.map(function(t){
    return '<article class="panel rv in" style="border-top:3px solid '+t.color+'"><div class="meta"><span class="seed">SEED #'+t.seed+' (demo)</span><span>'+esc(t.region)+'</span></div>'
    +'<h3 style="margin:.6rem 0"><a href="team.html?id='+t.id+'" style="color:var(--ink)">'+esc(t.name)+'</a> <span class="mono" style="color:'+t.color+';font-size:.85rem">'+t.tag+'</span></h3>'
    +'<p style="color:var(--mut);font-size:.93rem">'+esc(t.bio)+'</p>'
    +'<div class="meta" style="margin:.9rem 0"><span><b>'+esc(t.game)+'</b></span><span>Demo record '+t.wins+'W – '+t.losses+'L</span></div>'
    +'<div>'+t.form.map(function(f){return '<span class="form-chip '+f.toLowerCase()+'">'+f+'</span>';}).join(' ')+'</div>'
    +'<div class="card-foot"><a class="btn sm ghost" href="team.html?id='+t.id+'">Team profile</a></div></article>';}).join('')
    ||'<div class="empty" style="grid-column:1/-1"><h3>No demo teams in that game yet</h3></div>';
  }
  $$('.chip[data-game]').forEach(function(c){c.addEventListener('click',function(){
   $$('.chip[data-game]').forEach(function(x){x.setAttribute('aria-pressed','false');});
   c.setAttribute('aria-pressed','true');render(c.getAttribute('data-game'));});});
  render('');
 },
 team:function(){
  var id=new URLSearchParams(location.search).get('id')||'void-reapers';
  var t=N.teamById(id)||N.TEAMS[0];
  document.title=t.name+' — NEONCLASH ARENA (portfolio concept)';
  $('#tmName').innerHTML=esc(t.name)+' <span style="color:'+t.color+'">'+t.tag+'</span>';
  $('#tmBio').textContent=t.bio;
  $('#tmMeta').innerHTML=[['Game',t.game],['Region',t.region],['Demo seed','#'+t.seed],['Demo record',t.wins+' wins – '+t.losses+' losses'],['Coach',t.coach],['Status','Fictional demo team']]
   .map(function(x){return '<dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd>';}).join('');
  $('#tmRoster').innerHTML=t.roster.map(function(r,i){return '<tr><td class="seed">0'+(i+1)+'</td><td class="team">'+esc(r[0])+'</td><td style="color:var(--mut)">'+esc(r[1])+'</td><td class="mono hide-sm" style="color:var(--dim)">demo player</td></tr>';}).join('');
  var ms=N.MATCHES.filter(function(m){return m.a===t.id||m.b===t.id;});
  $('#tmMatches').innerHTML=ms.length?ms.map(matchRow).join(''):'<tr><td colspan="3" style="color:var(--mut)">No demo fixtures for this team yet.</td></tr>';
  $('#tmForm').innerHTML=t.form.map(function(f){return '<span class="form-chip '+f.toLowerCase()+'" style="font-size:.85rem;padding:.3rem .6rem">'+f+'</span>';}).join(' ');
 },
 schedule:function(){
  var body=$('#schedBody'),count=$('#schedCount');
  var events=Array.from(new Set(N.MATCHES.map(function(m){return m.event;})));
  $('#sEvent').innerHTML='<option value="">All demo events</option>'+events.map(function(e){return '<option>'+esc(e)+'</option>';}).join('');
  $('#sTeam').innerHTML='<option value="">All demo teams</option>'+N.TEAMS.map(function(t){return '<option value="'+t.id+'">'+esc(t.name)+'</option>';}).join('');
  var status='';
  function run(){var list=N.filterMatches(N.MATCHES,{status:status,event:$('#sEvent').value,team:$('#sTeam').value});
   count.textContent=list.length+' demo match'+(list.length===1?'':'es');
   body.innerHTML=list.length?list.map(matchRow).join(''):'<tr><td colspan="3"><div class="empty"><h3>No demo matches match</h3><p>Clear a filter to see the full fictional schedule.</p></div></td></tr>';}
  $$('.chip[data-status]').forEach(function(c){c.addEventListener('click',function(){
   $$('.chip[data-status]').forEach(function(x){x.setAttribute('aria-pressed','false');});
   c.setAttribute('aria-pressed','true');status=c.getAttribute('data-status');run();});});
  ['#sEvent','#sTeam'].forEach(function(id){$(id).addEventListener('change',run);});
  run();
 },
 join:function(){
  var sel=$('#jTournament');
  sel.innerHTML='<option value="">Choose a demo tournament…</option>'+N.TOURNAMENTS.map(function(t){
   return '<option value="'+t.id+'"'+(t.status!=='open'?' disabled':'')+'>'+esc(t.title)+' — '+esc(t.game)+' ('+t.status+(t.status!=='open'?', entry closed in demo':'')+')</option>';}).join('');
  var pre=new URLSearchParams(location.search).get('t');
  if(pre&&N.tourneyById(pre)&&N.tourneyById(pre).status==='open')sel.value=pre;
  var step=1;
  function data(){return{tournamentId:sel.value,teamName:$('#jTeam').value,tag:$('#jTag').value.toUpperCase(),region:$('#jRegion').value,
   captain:$('#jCaptain').value,email:$('#jEmail').value,
   roster:$$('.roster-in').map(function(i){return i.value;}),agree:$('#jAgree').checked};}
  function summary(){var d=data(),t=N.tourneyById(d.tournamentId);
   $('#sumBody').innerHTML=[['Tournament',t?t.title:'—'],['Game',t?t.game:'—'],['Starts',t?fmtDate(t.date):'—'],
    ['Team',d.teamName||'—'],['Tag',d.tag||'—'],['Region',d.region||'—'],['Captain',d.captain||'—'],
    ['Players',d.roster.filter(function(r){return r.trim();}).length+' / 5 entered'],['Entry fee','Free in this demo']]
    .map(function(x){return '<dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd>';}).join('');}
  function showErrors(errs,keys){
   var map={tournamentId:'#f-tournament',teamName:'#f-team',tag:'#f-tag',region:'#f-region',captain:'#f-captain',email:'#f-email',roster:'#f-roster',agree:'#f-agree'};
   Object.keys(map).forEach(function(k){var f=$(map[k]);if(!f)return;
    var bad=keys.indexOf(k)>-1&&errs[k];f.classList.toggle('bad',!!bad);
    var e=$('.err',f);if(e&&bad)e.textContent=errs[k];});
   return keys.some(function(k){return errs[k];});
  }
  function go(n){step=n;[1,2,3].forEach(function(i){
    $('#step'+i).style.display=i===n?'block':'none';
    var bar=$('#bar'+i);bar.className=i===n?'on':(i<n?'done':'');});
   $('#joinDone').style.display='none';summary();
   var h=$('#step'+n+' h3');if(h)h.setAttribute('tabindex','-1'),h.focus({preventScroll:true});
   window.scrollTo({top:0,behavior:'smooth'});}
  $$('input,select').forEach(function(el){el.addEventListener('input',summary);el.addEventListener('change',summary);});
  $('#toStep2').addEventListener('click',function(){var e=N.validateJoin(data());
   if(!showErrors(e,['tournamentId','teamName','tag','region','captain','email']))go(2);});
  $('#back1').addEventListener('click',function(){go(1);});
  $('#toStep3').addEventListener('click',function(){var e=N.validateJoin(data());
   if(!showErrors(e,['roster'])){var d=data();
    $('#reviewBody').innerHTML='<p style="color:var(--mut)">Check everything, then confirm. This creates a <strong style="color:var(--ink)">demo entry stored only in this browser</strong> — no real registration, payment or email happens.</p>'
    +'<dl class="kv">'+[['Tournament',(N.tourneyById(d.tournamentId)||{}).title],['Team',d.teamName+' ['+d.tag+']'],['Region',d.region],['Captain',d.captain],['Email',d.email],['Roster',d.roster.filter(Boolean).join(', ')]]
     .map(function(x){return '<dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd>';}).join('')+'</dl>';go(3);}});
  $('#back2').addEventListener('click',function(){go(2);});
  $('#confirmJoin').addEventListener('click',function(){var d=data(),e=N.validateJoin(d);
   if(showErrors(e,Object.keys(e))){toast('Please fix the highlighted fields.');return;}
   var ref=N.makeRef(),entries=load(LS.entries,[]);
   entries.push({ref:ref,tournamentId:d.tournamentId,teamName:d.teamName.trim(),tag:d.tag,region:d.region,
    captain:d.captain.trim(),email:d.email.trim(),roster:d.roster.map(function(r){return r.trim();}).filter(Boolean),
    createdAt:new Date().toISOString()});
   save(LS.entries,entries);
   [1,2,3].forEach(function(i){$('#step'+i).style.display='none';$('#bar'+i).className='done';});
   $('#joinDone').style.display='block';$('#doneRef').textContent=ref;
   $('#doneText').textContent=d.teamName+' is entered in '+N.tourneyById(d.tournamentId).title+' (demo). Keep your reference — it is saved in this browser and readable in your player dashboard.';
   window.scrollTo({top:0,behavior:'smooth'});});
  summary();
 },
 dashboard:function(){
  function render(){
   var entries=load(LS.entries,[]);
   $('#dCount').textContent=entries.length;
   $('#dPlayers').textContent=entries.reduce(function(s,e){return s+e.roster.length;},0);
   $('#dEvents').textContent=new Set(entries.map(function(e){return e.tournamentId;})).size;
   var host=$('#entryList');
   if(!entries.length){host.innerHTML='<div class="empty"><h3>No demo entries yet</h3><p>Enter a team in an open demo tournament and it will appear here, read back from this browser\u2019s localStorage.</p><br><a class="btn" href="join.html">Enter a tournament</a></div>';
    $('#clearAll').style.display='none';return;}
   $('#clearAll').style.display='';
   host.innerHTML=entries.map(function(e,i){var t=N.tourneyById(e.tournamentId);
    return '<div class="entry"><div><div class="meta"><span class="mono" style="color:var(--gn)">'+esc(e.ref)+'</span><span>'+esc(t?t.title:e.tournamentId)+'</span><span>'+(t?fmtDate(t.date):'')+'</span></div>'
    +'<h3 style="margin:.4rem 0">'+esc(e.teamName)+' <span class="mono" style="color:var(--cy);font-size:.9rem">['+esc(e.tag)+']</span></h3>'
    +'<p style="color:var(--mut);font-size:.92rem">Captain '+esc(e.captain)+' · '+esc(e.region)+' · Roster: '+esc(e.roster.join(', '))+'</p></div>'
    +'<button class="btn sm ghost" type="button" data-withdraw="'+i+'">Withdraw entry</button></div>';}).join('');
   $$('[data-withdraw]',host).forEach(function(b){b.addEventListener('click',function(){
    var list=load(LS.entries,[]);var gone=list.splice(+b.getAttribute('data-withdraw'),1)[0];
    save(LS.entries,list);render();toast('Withdrew demo entry '+(gone?gone.ref:'')+'.');});});
  }
  $('#clearAll').addEventListener('click',function(){save(LS.entries,[]);render();toast('All demo entries cleared from this browser.');});
  render();
 },
 organiser:function(){
  var state=getBracket();
  function editor(round,label){
   var b=N.computeBracket(state),matches=round==='f'?[b.f]:b[round];
   return '<h3 style="margin:1.8rem 0 1rem">'+label+'</h3>'+matches.map(function(m,i){
    var a=m.a?N.teamById(m.a):null,bb=m.b?N.teamById(m.b):null,dis=(!a||!bb)?' disabled':'';
    return '<div class="score-edit"><span class="tn">'+(a?esc(a.name):'TBD')+'</span>'
    +'<input type="number" min="0" max="9" inputmode="numeric" aria-label="Score for '+(a?esc(a.name):'TBD')+'" id="sc-'+round+'-'+i+'-a" value="'+(m.sa==null?'':m.sa)+'"'+dis+'>'
    +'<span class="mono" style="text-align:center;color:var(--dim)">:</span>'
    +'<input type="number" min="0" max="9" inputmode="numeric" aria-label="Score for '+(bb?esc(bb.name):'TBD')+'" id="sc-'+round+'-'+i+'-b" value="'+(m.sb==null?'':m.sb)+'"'+dis+'>'
    +'<span class="tn r">'+(bb?esc(bb.name):'TBD')+'</span>'
    +'<button class="btn sm cy" type="button" data-save="'+round+':'+i+'"'+dis+'>Save result</button></div>';}).join('');
  }
  function render(){
   $('#orgEditors').innerHTML=editor('qf','Quarter-finals')+editor('sf','Semi-finals')+editor('f','Grand final');
   $('#orgBracket').innerHTML=bracketHTML(state);
   $$('.match,.champ',$('#orgBracket')).forEach(function(el){el.classList.add('on');});
   var champ=N.computeBracket(state).champion;
   $('#orgStatus').textContent=champ?('Demo champion: '+N.teamById(champ).name+' — saved in this browser.'):'No demo champion yet — enter results to advance winners.';
   $$('[data-save]').forEach(function(btn){btn.addEventListener('click',function(){
    var p=btn.getAttribute('data-save').split(':'),round=p[0],i=+p[1];
    var sa=$('#sc-'+round+'-'+i+'-a').value,sb=$('#sc-'+round+'-'+i+'-b').value;
    if(sa===''||sb===''||+sa===+sb){toast('Enter two different scores — a demo match cannot be drawn.');return;}
    state=N.applyResult(state,round,i,sa,sb);save(LS.bracket,state);render();
    toast('Result saved — winners advanced in the bracket.');});});
  }
  $('#orgReset').addEventListener('click',function(){state=JSON.parse(JSON.stringify(N.BRACKET_DEFAULT));save(LS.bracket,state);render();toast('Bracket reset to demo seed results.');});
  render();
 },
 contact:function(){
  var form=$('#contactForm');if(!form)return;
  form.addEventListener('submit',function(e){e.preventDefault();
   var name=$('#cName').value.trim(),email=$('#cEmail').value.trim(),msg=$('#cMsg').value.trim(),topic=$('#cTopic').value;
   var bad=false;
   [['#f-cname',name.length<2],['#f-cemail',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)],['#f-cmsg',msg.length<10]].forEach(function(x){
    $(x[0]).classList.toggle('bad',x[1]);if(x[1])bad=true;});
   if(bad){toast('Please fix the highlighted fields.');return;}
   var ref='ARENA-MSG-'+N.makeRef().slice(6);
   var list=load(LS.contact,[]);list.push({ref:ref,name:name,email:email,topic:topic,msg:msg,at:new Date().toISOString()});
   save(LS.contact,list);form.reset();
   $('#contactDone').style.display='block';$('#contactRef').textContent=ref;
   toast('Demo message saved locally — nothing was sent.');});
 }
};
document.addEventListener('DOMContentLoaded',function(){
 chrome();
 var p=document.body.getAttribute('data-page');
 if(pages[p])pages[p]();
});
})();
