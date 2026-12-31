(function(){
'use strict';
var D=window.WL_DATA,L=window.WL_LOGIC,esc=L.escapeHtml;
function $(s,r){return (r||document).querySelector(s);} function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function showById(id){return D.shows.filter(function(s){return s.id===id;})[0];}
function epById(id){return D.episodes.filter(function(e){return e.id===id;})[0];}
function hostById(id){return D.hosts.filter(function(h){return h.id===id;})[0];}
function epsOfShow(id){return D.episodes.filter(function(e){return e.showId===id;}).sort(function(a,b){return b.number-a.number;});}
function param(n){return new URLSearchParams(location.search).get(n);}
function toast(msg){var t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show');},2600);}

/* ---------- persistent player (WebAudio demo tone loop) ---------- */
var now=store('wl_now')||{id:D.episodes[0].id,pos:0,speed:1,vol:.6};
if(!epById(now.id))now.id=D.episodes[0].id;
var playing=false,ctx=null,osc=null,osc2=null,gain=null,patternTimer=null,tickTimer=null,basePos=now.pos||0,startedAt=0,step=0;
function ep(){return epById(now.id);}
function curPos(){if(!playing)return basePos;return Math.min(ep().demoDuration,basePos+(performance.now()-startedAt)/1000*now.speed);}
function saveNow(){now.pos=Math.floor(curPos());store('wl_now',now);}
function queue(){return store('wl_queue')||[];}
function setQueue(q){store('wl_queue',q);document.dispatchEvent(new CustomEvent('wl-queue'));}
function renderPlayer(){var e=ep(),s=showById(e.showId);
 $('#p-img').src=s.img;$('#p-img').alt=s.title+' cover artwork (stock photo)';
 $('#p-title').textContent=e.title;$('#p-sub').textContent=s.title+' · Ep '+e.number+' · demo audio excerpt';
 $('#p-play').textContent=playing?'❚❚':'▶';$('#p-play').setAttribute('aria-label',playing?'Pause demo audio':'Play demo audio');
 $('#p-end').textContent=L.formatTime(e.demoDuration);
 var seek=$('#p-seek');seek.max=e.demoDuration;seek.value=Math.floor(curPos());
 $('#p-cur').textContent=L.formatTime(curPos());
 $('#p-speed').value=String(now.speed);$('#p-vol').value=now.vol;
 $$('[data-play-ep]').forEach(function(b){var on=b.getAttribute('data-play-ep')===now.id&&playing;
  b.textContent=on?'❚❚':'▶';b.setAttribute('aria-label',(on?'Pause ':'Play demo audio: ')+(epById(b.getAttribute('data-play-ep'))||{}).title);});
}
function startAudio(){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!ctx){ctx=new AC();gain=ctx.createGain();gain.connect(ctx.destination);}
 if(ctx.state==='suspended')ctx.resume();
 stopOsc();gain.gain.value=now.vol*.12;
 osc=ctx.createOscillator();osc.type='sine';osc.frequency.value=ep().freq;
 osc2=ctx.createOscillator();osc2.type='triangle';osc2.frequency.value=ep().freq/2;
 var g2=ctx.createGain();g2.gain.value=.5;osc.connect(gain);osc2.connect(g2);g2.connect(gain);
 osc.start();osc2.start();
 var scale=[1,1.25,1.5,1.25,1.125,1.5,2,1.5];
 clearInterval(patternTimer);
 patternTimer=setInterval(function(){if(!osc)return;step++;
  osc.frequency.setTargetAtTime(ep().freq*scale[step%scale.length],ctx.currentTime,.06);
  osc2.frequency.setTargetAtTime(ep().freq/2*scale[(step+2)%scale.length],ctx.currentTime,.06);},420/now.speed);
}
function stopOsc(){[osc,osc2].forEach(function(o){if(o){try{o.stop();}catch(e){}try{o.disconnect();}catch(e){}}});osc=osc2=null;clearInterval(patternTimer);}
function play(){playing=true;startedAt=performance.now();startAudio();
 clearInterval(tickTimer);tickTimer=setInterval(function(){renderPlayer();
  document.dispatchEvent(new CustomEvent('wl-time',{detail:{pos:curPos(),id:now.id}}));
  if(curPos()>=ep().demoDuration-.2){next(1);}saveNow();},300);
 renderPlayer();}
function pause(){basePos=curPos();playing=false;stopOsc();clearInterval(tickTimer);saveNow();renderPlayer();}
function loadEpisode(id,autoplay,atPos){if(!epById(id))return;now.id=id;basePos=atPos||0;now.pos=basePos;
 if(playing||autoplay){playing=false;stopOsc();play();}else renderPlayer();saveNow();}
function next(dir){var q=queue();var id=q.length?L.queueNext(q,now.id,dir):null;
 if(!id){var i=D.episodes.indexOf(ep());id=D.episodes[(i+dir+D.episodes.length)%D.episodes.length].id;}
 loadEpisode(id,true,0);toast('Now playing demo audio: '+ep().title);}
window.WLPlayer={playEpisode:function(id,at){loadEpisode(id,true,at||0);},
 seekTo:function(sec){basePos=Math.max(0,Math.min(ep().demoDuration,sec));
  if(playing){startedAt=performance.now();}saveNow();renderPlayer();},
 toggle:function(){playing?pause():play();},state:function(){return{id:now.id,pos:curPos(),playing:playing};}};
function bindPlayer(){
 $('#p-play').addEventListener('click',function(){playing?pause():play();});
 $('#p-next').addEventListener('click',function(){next(1);});
 $('#p-prev').addEventListener('click',function(){if(curPos()>4){window.WLPlayer.seekTo(0);}else next(-1);});
 $('#p-back').addEventListener('click',function(){window.WLPlayer.seekTo(curPos()-15);});
 $('#p-fwd').addEventListener('click',function(){window.WLPlayer.seekTo(curPos()+15);});
 $('#p-seek').addEventListener('input',function(e){window.WLPlayer.seekTo(Number(e.target.value));});
 $('#p-vol').addEventListener('input',function(e){now.vol=Number(e.target.value);if(gain)gain.gain.value=now.vol*.12;saveNow();});
 $('#p-speed').addEventListener('change',function(e){basePos=curPos();startedAt=performance.now();now.speed=Number(e.target.value);
  if(playing)startAudio();saveNow();toast('Playback speed '+now.speed+'×');});
 renderPlayer();
}
/* shared actions (event delegation) */
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-play-ep],[data-queue-ep],[data-save-ep],[data-follow-show]');
 if(!b)return;
 if(b.hasAttribute('data-play-ep')){var id=b.getAttribute('data-play-ep');
  if(id===now.id){playing?pause():play();}else{loadEpisode(id,true,0);toast('Playing demo audio — a generated tone loop, not a real episode.');}}
 if(b.hasAttribute('data-queue-ep')){var qid=b.getAttribute('data-queue-ep');setQueue(L.addToQueue(queue(),qid));
  toast('Added to your queue. Queue is saved in this browser only.');}
 if(b.hasAttribute('data-save-ep')){var sid=b.getAttribute('data-save-ep'),saved=store('wl_saved')||[];
  if(saved.indexOf(sid)>-1){saved=saved.filter(function(x){return x!==sid;});toast('Removed from your library.');}
  else{saved.push(sid);toast('Saved to your library (this browser only).');}
  store('wl_saved',saved);syncSaveButtons();}
 if(b.hasAttribute('data-follow-show')){var fid=b.getAttribute('data-follow-show'),fol=store('wl_follows')||[];
  if(fol.indexOf(fid)>-1){fol=fol.filter(function(x){return x!==fid;});toast('Unfollowed show.');}
  else{fol.push(fid);toast('Following — saved in this browser only.');}
  store('wl_follows',fol);syncSaveButtons();}
});
function syncSaveButtons(){var saved=store('wl_saved')||[],fol=store('wl_follows')||[];
 $$('[data-save-ep]').forEach(function(b){var on=saved.indexOf(b.getAttribute('data-save-ep'))>-1;
  b.setAttribute('aria-pressed',on);b.textContent=on?'★ Saved':'☆ Save';});
 $$('[data-follow-show]').forEach(function(b){var on=fol.indexOf(b.getAttribute('data-follow-show'))>-1;
  b.setAttribute('aria-pressed',on);b.textContent=on?'✓ Following':'＋ Follow show';});}

/* ---------- card builders ---------- */
function showCard(s){var h=hostById(s.hostId),n=epsOfShow(s.id).length;
 return '<article class="card reveal"><a class="thumb" href="show.html?id='+s.id+'"><img src="'+s.img+'" alt="'+esc(s.title)+' cover artwork (stock photo)" loading="lazy"></a>'+
 '<div class="body"><div><span class="tag coral">'+esc(s.genre)+'</span> <span class="tag">'+esc(s.format)+'</span></div>'+
 '<h3><a href="show.html?id='+s.id+'" style="text-decoration:none">'+esc(s.title)+'</a></h3><p>'+esc(s.desc)+'</p>'+
 '<p class="meta">with '+esc(h.name)+' · '+esc(s.cadence)+' · '+n+' demo episodes listed</p>'+
 '<div class="card-actions"><a class="btn small primary" href="show.html?id='+s.id+'">Open show</a>'+
 '<button class="btn small" data-follow-show="'+s.id+'" aria-pressed="false">＋ Follow show</button></div></div></article>';}
function epRow(e,extra){var s=showById(e.showId);
 return '<article class="ep-row '+(extra||'')+'"><button class="play-dot" data-play-ep="'+e.id+'" aria-label="Play demo audio: '+esc(e.title)+'">▶</button>'+
 '<img src="'+s.img+'" alt="" loading="lazy"><div style="flex:1;min-width:0"><span class="ep-num">'+esc(s.title)+' · EP '+e.number+'</span>'+
 '<h3 style="font-size:1.15rem"><a href="episode.html?id='+e.id+'" style="text-decoration:none">'+esc(e.title)+'</a></h3>'+
 '<p class="meta">'+e.date+' · '+e.durationMin+' min episode · demo excerpt '+L.formatTime(e.demoDuration)+'</p></div>'+
 '<div style="display:flex;flex-direction:column;gap:.4rem"><button class="btn small" data-queue-ep="'+e.id+'">＋ Queue</button>'+
 '<button class="btn small" data-save-ep="'+e.id+'" aria-pressed="false">☆ Save</button></div></article>';}
function hostCard(h){var shows=D.shows.filter(function(s){return s.hostId===h.id;});
 return '<article class="card host-card reveal"><a class="thumb" href="host.html?id='+h.id+'"><img src="'+h.img+'" alt="Portrait for fictional host '+esc(h.name)+' (stock photo)" loading="lazy"></a>'+
 '<div class="body"><span class="tag violet">'+esc(h.role)+'</span><h3><a href="host.html?id='+h.id+'" style="text-decoration:none">'+esc(h.name)+'</a></h3>'+
 '<p>'+esc(h.bio)+'</p><p class="meta">Hosts: '+shows.map(function(s){return esc(s.title);}).join(', ')+'</p>'+
 '<div class="card-actions"><a class="btn small primary" href="host.html?id='+h.id+'">Host profile</a></div></div></article>';}

/* ---------- page inits ---------- */
var pages={
home:function(){
 $('#featured-shows').innerHTML=D.shows.slice(0,6).map(showCard).join('');
 var latest=D.episodes.slice().sort(function(a,b){return b.date.localeCompare(a.date);}).slice(0,8);
 $('#latest-rail').innerHTML=latest.map(function(e){return epRow(e,'slide-in');}).join('');
 $('#home-hosts').innerHTML=D.hosts.slice(0,3).map(hostCard).join('');
 $('#genre-tiles').innerHTML=D.genres.slice(0,6).map(function(g){
  return '<a href="shows.html?genre='+encodeURIComponent(g)+'">'+esc(g)+'<span aria-hidden="true">→</span></a>';}).join('');
 var chart=D.shows.slice().sort(function(a,b){return a.chart-b.chart;}).slice(0,5);
 $('#home-chart').innerHTML=chart.map(function(s){return '<li><span class="chart-rank">'+s.chart+'</span><div style="flex:1"><b><a href="show.html?id='+s.id+'">'+esc(s.title)+'</a></b><br><span class="meta">'+esc(s.genre)+' · '+esc(s.format)+'</span></div><span class="tag">Demo chart</span></li>';}).join('');
 var f=$('#newsletter-form');
 f.addEventListener('submit',function(ev){ev.preventDefault();var email=$('#nl-email').value.trim(),err=$('#nl-error');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Enter a valid email address.';return;}
  err.textContent='';var list=store('wl_newsletter')||[];list.push({email:email,at:new Date().toISOString()});store('wl_newsletter',list);
  f.innerHTML='<p class="success"><b>You are on the demo list.</b> This concept stores your email only in this browser (localStorage) — nothing was sent anywhere.</p>';});
 var rail=$('#latest-rail');
 $('#rail-prev').addEventListener('click',function(){rail.scrollBy({left:-380,behavior:'smooth'});});
 $('#rail-next').addEventListener('click',function(){rail.scrollBy({left:380,behavior:'smooth'});});
 buildWave();
},
shows:function(){
 var genreSel=$('#f-genre'),formatSel=$('#f-format');
 D.genres.forEach(function(g){genreSel.insertAdjacentHTML('beforeend','<option>'+esc(g)+'</option>');});
 D.formats.forEach(function(g){formatSel.insertAdjacentHTML('beforeend','<option>'+esc(g)+'</option>');});
 var g0=param('genre');if(g0&&D.genres.indexOf(g0)>-1)genreSel.value=g0;
 function run(){var list=L.sortShows(L.filterShows(D.shows,{query:$('#f-q').value,genre:genreSel.value,format:formatSel.value}),$('#f-sort').value,D.episodes);
  $('#shows-grid').innerHTML=list.length?list.map(showCard).join(''):'<div class="empty" style="grid-column:1/-1"><h3>No shows match</h3><p>Try a different search, genre or format.</p></div>';
  $('#shows-count').textContent=list.length+' of '+D.shows.length+' concept shows';
  observeReveals();syncSaveButtons();}
 ['f-q','f-genre','f-format','f-sort'].forEach(function(id){$('#'+id).addEventListener('input',run);$('#'+id).addEventListener('change',run);});
 $('#f-clear').addEventListener('click',function(){$('#f-q').value='';genreSel.value='All';formatSel.value='All';$('#f-sort').value='chart';run();});
 run();
},
show:function(){var s=showById(param('id'))||D.shows[0],h=hostById(s.hostId),eps=epsOfShow(s.id);
 document.title=s.title+' — WAVELENGTH (portfolio concept)';
 $('#show-detail').innerHTML='<img class="cover" src="'+s.img+'" alt="'+esc(s.title)+' cover artwork (stock photo)">'+
 '<div><span class="tag coral">'+esc(s.genre)+'</span> <span class="tag">'+esc(s.format)+'</span> <span class="tag violet">Demo chart #'+s.chart+'</span>'+
 '<h1 style="font-size:clamp(2.6rem,6vw,4.6rem);margin:.6rem 0">'+esc(s.title)+'</h1><p class="lede">'+esc(s.desc)+'</p>'+
 '<p class="meta">Hosted by <a href="host.html?id='+h.id+'"><b>'+esc(h.name)+'</b></a> · '+esc(s.cadence)+' · '+eps.length+' demo episodes listed</p>'+
 '<div class="hero-actions"><button class="btn primary" data-play-ep="'+eps[0].id+'">▶ Play latest (demo audio)</button>'+
 '<button class="btn" data-follow-show="'+s.id+'" aria-pressed="false">＋ Follow show</button>'+
 '<button class="btn violet" id="queue-all">Queue all episodes</button></div>'+
 '<p class="notice" style="margin-top:1.2rem">Concept show with fictional host. Audio is a generated demo tone loop — no real episodes exist.</p></div>';
 $('#show-episodes').innerHTML=eps.map(function(e){return epRow(e);}).join('');
 $('#queue-all').addEventListener('click',function(){var q=queue();eps.forEach(function(e){q=L.addToQueue(q,e.id);});setQueue(q);toast('All '+eps.length+' episodes added to your queue.');});
 var rel=D.shows.filter(function(x){return x.id!==s.id&&x.genre===s.genre;});
 if(rel.length<3)rel=rel.concat(D.shows.filter(function(x){return x.id!==s.id&&rel.indexOf(x)===-1;}).slice(0,3-rel.length));
 $('#related-shows').innerHTML=rel.slice(0,3).map(showCard).join('');
},
episode:function(){var e=epById(param('id'))||D.episodes[0],s=showById(e.showId),h=hostById(s.hostId);
 document.title=e.title+' — WAVELENGTH (portfolio concept)';
 $('#ep-detail').innerHTML='<img class="cover" src="'+s.img+'" alt="'+esc(s.title)+' cover artwork (stock photo)">'+
 '<div><span class="tag coral">'+esc(s.title)+'</span> <span class="tag">Episode '+e.number+'</span>'+
 '<h1 style="font-size:clamp(2.4rem,5.5vw,4.2rem);margin:.6rem 0">'+esc(e.title)+'</h1><p class="lede">'+esc(e.summary)+'</p>'+
 '<p class="meta">'+e.date+' · '+e.durationMin+' min episode · with '+esc(h.name)+' · tags: '+e.tags.map(esc).join(', ')+'</p>'+
 '<div class="hero-actions"><button class="btn primary" data-play-ep="'+e.id+'">▶ Play demo audio</button>'+
 '<button class="btn" data-queue-ep="'+e.id+'">＋ Add to queue</button>'+
 '<button class="btn" data-save-ep="'+e.id+'" aria-pressed="false">☆ Save</button>'+
 '<a class="btn violet" href="transcript.html?id='+e.id+'">Read transcript</a></div>'+
 '<p class="notice" style="margin-top:1.2rem">Demo audio: the player generates a tone loop in your browser (WebAudio). It is not a real recording and uses no copyrighted audio. Use the bottom player for seek, speed, volume and queue controls.</p></div>';
 var chapters=[[0,'Cold open'],[17,'The moment it changed'],[44,'Why it matters'],[71,'What we heard on playback'],[97,'Clear, not loud']];
 $('#chapters').innerHTML=chapters.map(function(c){return '<li style="margin-bottom:.6rem"><button class="btn small" data-chapter="'+c[0]+'">'+L.formatTime(c[0])+'</button> <b>'+esc(c[1])+'</b></li>';}).join('');
 $$('[data-chapter]').forEach(function(b){b.addEventListener('click',function(){
  if(now.id!==e.id)loadEpisode(e.id,true,Number(b.getAttribute('data-chapter')));
  else{window.WLPlayer.seekTo(Number(b.getAttribute('data-chapter')));if(!playing)play();}
  toast('Jumped to '+b.textContent+' in the demo audio.');});});
 var rel=D.episodes.filter(function(x){return x.showId===s.id&&x.id!==e.id;})
  .concat(D.episodes.filter(function(x){return x.showId!==s.id;}).slice(0,2));
 $('#related-eps').innerHTML=rel.slice(0,4).map(function(x){return epRow(x);}).join('');
},
transcript:function(){var e=epById(param('id'))||D.episodes[0],s=showById(e.showId);
 document.title='Transcript: '+e.title+' — WAVELENGTH (portfolio concept)';
 $('#t-title').textContent=e.title;$('#t-sub').textContent=s.title+' · Episode '+e.number+' · demo transcript (fictional)';
 var lines=D.transcriptSeed.filter(function(l){return l[0]<e.demoDuration;})
  .map(function(l){return{t:l[0],speaker:l[1],text:l[2]};});
 var matches=[],mi=-1;
 function render(q){$('#t-lines').innerHTML=lines.map(function(l,i){
   return '<div class="t-line" id="t-line-'+i+'"><button class="t-time" data-seek="'+l.t+'" aria-label="Seek demo audio to '+L.formatTime(l.t)+'">'+L.formatTime(l.t)+'</button>'+
   '<div><div class="t-speaker">'+esc(l.speaker)+'</div><p style="margin:.2rem 0">'+L.highlight(l.text,q||'')+'</p></div></div>';}).join('');
  $$('[data-seek]').forEach(function(b){b.addEventListener('click',function(){var t=Number(b.getAttribute('data-seek'));
   if(now.id!==e.id)loadEpisode(e.id,true,t);else{window.WLPlayer.seekTo(t);if(!playing)play();}
   toast('Demo audio seeked to '+L.formatTime(t)+'.');});});}
 render('');
 function doSearch(){var q=$('#t-q').value.trim();matches=L.transcriptSearch(lines,q);mi=matches.length?0:-1;render(q);
  $('#t-count').textContent=q?(matches.length?matches.length+' matching line'+(matches.length>1?'s':''):'No matches for “'+q+'”'):'';
  if(mi>-1)jump();}
 function jump(){var el=$('#t-line-'+matches[mi]);if(el){el.scrollIntoView({block:'center',behavior:'smooth'});
  $$('.t-line').forEach(function(x){x.classList.remove('active');});el.classList.add('active');}}
 $('#t-q').addEventListener('input',doSearch);
 $('#t-next').addEventListener('click',function(){if(matches.length){mi=(mi+1)%matches.length;jump();}});
 $('#t-prev').addEventListener('click',function(){if(matches.length){mi=(mi-1+matches.length)%matches.length;jump();}});
 document.addEventListener('wl-time',function(ev){if(ev.detail.id!==e.id)return;var pos=ev.detail.pos,act=-1;
  lines.forEach(function(l,i){if(pos>=l.t)act=i;});
  $$('.t-line').forEach(function(x,i){x.classList.toggle('active',i===act);});});
 $('#t-play').setAttribute('data-play-ep',e.id);
},
hosts:function(){function run(){var q=$('#h-q').value.toLowerCase();
  var list=D.hosts.filter(function(h){return (h.name+' '+h.role+' '+h.bio).toLowerCase().indexOf(q)>-1;});
  $('#hosts-grid').innerHTML=list.length?list.map(hostCard).join(''):'<div class="empty" style="grid-column:1/-1"><h3>No hosts match</h3><p>Try another name or show.</p></div>';
  observeReveals();}
 $('#h-q').addEventListener('input',run);run();},
host:function(){var h=hostById(param('id'))||D.hosts[0];
 document.title=h.name+' — WAVELENGTH (portfolio concept)';
 var shows=D.shows.filter(function(s){return s.hostId===h.id;});
 var eps=D.episodes.filter(function(e){return shows.some(function(s){return s.id===e.showId;});});
 $('#host-detail').innerHTML='<img class="cover" src="'+h.img+'" alt="Portrait for fictional host '+esc(h.name)+' (stock photo)">'+
 '<div><span class="tag violet">'+esc(h.role)+'</span><h1 style="font-size:clamp(2.6rem,6vw,4.6rem);margin:.6rem 0">'+esc(h.name)+'</h1>'+
 '<p class="lede">'+esc(h.bio)+'</p><p class="notice">Fictional host created for this portfolio concept. Portrait is a stock photo.</p></div>';
 $('#host-shows').innerHTML=shows.map(showCard).join('');
 $('#host-eps').innerHTML=eps.map(function(e){return epRow(e);}).join('');},
playlists:function(){
 function renderQueue(){var q=queue(),box=$('#queue-list');
  box.innerHTML=q.length?q.map(function(id,i){var e=epById(id);if(!e)return '';
   return '<div class="ep-row" style="margin-bottom:.8rem"><span class="chart-rank">'+(i+1)+'</span>'+epRowInner(e)+
   '<div style="display:flex;flex-direction:column;gap:.35rem"><button class="btn small" data-move="-1" data-id="'+id+'" aria-label="Move up">↑</button>'+
   '<button class="btn small" data-move="1" data-id="'+id+'" aria-label="Move down">↓</button>'+
   '<button class="btn small" data-remove-q="'+id+'">Remove</button></div></div>';}).join('')
   :'<div class="empty"><h3>Your queue is empty</h3><p>Add episodes from any show or episode page and they will play in order here.</p><a class="btn primary" href="shows.html">Browse shows</a></div>';
  bindQueueBtns();}
 function epRowInner(e){var s=showById(e.showId);
  return '<button class="play-dot" data-play-ep="'+e.id+'" aria-label="Play demo audio: '+esc(e.title)+'">▶</button>'+
  '<div style="flex:1;min-width:0"><span class="ep-num">'+esc(s.title)+' · EP '+e.number+'</span><h3 style="font-size:1.1rem"><a href="episode.html?id='+e.id+'" style="text-decoration:none">'+esc(e.title)+'</a></h3>'+
  '<p class="meta">Demo excerpt '+L.formatTime(e.demoDuration)+'</p></div>';}
 function bindQueueBtns(){
  $$('[data-remove-q]').forEach(function(b){b.addEventListener('click',function(){
   setQueue(queue().filter(function(x){return x!==b.getAttribute('data-remove-q');}));renderQueue();toast('Removed from queue.');});});
  $$('[data-move]').forEach(function(b){b.addEventListener('click',function(){
   setQueue(L.moveInQueue(queue(),b.getAttribute('data-id'),Number(b.getAttribute('data-move'))));renderQueue();});});}
 function renderSaved(){var saved=store('wl_saved')||[],box=$('#saved-list');
  box.innerHTML=saved.length?saved.map(function(id){var e=epById(id);return e?epRow(e):'';}).join('')
   :'<div class="empty"><h3>Nothing saved yet</h3><p>Tap ☆ Save on any episode to build your listener library.</p></div>';
  syncSaveButtons();}
 function renderPlaylists(){var pls=store('wl_playlists')||[],box=$('#playlist-list');
  box.innerHTML=pls.length?pls.map(function(p,pi){
   return '<article class="panel" style="margin-bottom:1rem"><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><h3>'+esc(p.name)+'</h3>'+
   '<button class="btn small" data-del-pl="'+pi+'">Delete playlist</button></div>'+
   (p.episodes.length?p.episodes.map(function(id,ei){var e=epById(id);if(!e)return '';
     return '<div class="ep-row" style="margin-top:.7rem">'+epRowInner(e)+'<button class="btn small" data-del-ple="'+pi+':'+ei+'">Remove</button></div>';}).join('')
    :'<p class="meta">No episodes yet — add one below.</p>')+
   '<div style="display:flex;gap:.6rem;margin-top:1rem;flex-wrap:wrap"><select id="pl-add-'+pi+'" aria-label="Episode to add to '+esc(p.name)+'">'+
   D.episodes.map(function(e){return '<option value="'+e.id+'">'+esc(showById(e.showId).title)+' — '+esc(e.title)+'</option>';}).join('')+
   '</select><button class="btn small violet" data-add-ple="'+pi+'">Add episode</button></div></article>';}).join('')
   :'<div class="empty"><h3>No playlists yet</h3><p>Create your first playlist above — it is stored only in this browser.</p></div>';
  $$('[data-del-pl]').forEach(function(b){b.addEventListener('click',function(){var pls2=store('wl_playlists')||[];
   pls2.splice(Number(b.getAttribute('data-del-pl')),1);store('wl_playlists',pls2);renderPlaylists();});});
  $$('[data-add-ple]').forEach(function(b){b.addEventListener('click',function(){var pi=Number(b.getAttribute('data-add-ple'));
   var pls2=store('wl_playlists')||[];pls2[pi].episodes=L.addToQueue(pls2[pi].episodes,$('#pl-add-'+pi).value);
   store('wl_playlists',pls2);renderPlaylists();toast('Episode added to playlist.');});});
  $$('[data-del-ple]').forEach(function(b){b.addEventListener('click',function(){var parts=b.getAttribute('data-del-ple').split(':');
   var pls2=store('wl_playlists')||[];pls2[Number(parts[0])].episodes.splice(Number(parts[1]),1);
   store('wl_playlists',pls2);renderPlaylists();});});}
 $('#play-queue').addEventListener('click',function(){var q=queue();
  if(!q.length){toast('Your queue is empty — add an episode first.');return;}loadEpisode(q[0],true,0);});
 $('#clear-queue').addEventListener('click',function(){setQueue([]);renderQueue();toast('Queue cleared.');});
 $('#clear-saved').addEventListener('click',function(){store('wl_saved',[]);renderSaved();toast('Library cleared.');});
 $('#pl-create').addEventListener('submit',function(ev){ev.preventDefault();var name=$('#pl-name').value.trim();
  if(name.length<2){$('#pl-error').textContent='Give your playlist a name (2+ characters).';return;}
  $('#pl-error').textContent='';var pls=store('wl_playlists')||[];pls.push({name:name,episodes:[]});
  store('wl_playlists',pls);$('#pl-name').value='';renderPlaylists();toast('Playlist “'+name+'” created.');});
 document.addEventListener('wl-queue',renderQueue);
 renderQueue();renderSaved();renderPlaylists();
},
discover:function(){
 var chart=D.shows.slice().sort(function(a,b){return a.chart-b.chart;});
 $('#discover-chart').innerHTML=chart.map(function(s){var e=epsOfShow(s.id)[0];
  return '<li><span class="chart-rank">'+s.chart+'</span><img src="'+s.img+'" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:10px;border:2px solid var(--ink)">'+
  '<div style="flex:1"><b><a href="show.html?id='+s.id+'">'+esc(s.title)+'</a></b><br><span class="meta">'+esc(s.genre)+' · '+esc(s.format)+' · latest: '+esc(e.title)+'</span></div>'+
  '<button class="play-dot" data-play-ep="'+e.id+'" aria-label="Play latest demo audio from '+esc(s.title)+'">▶</button></li>';}).join('');
 var fresh=D.episodes.slice().sort(function(a,b){return b.date.localeCompare(a.date);}).slice(0,6);
 $('#discover-fresh').innerHTML=fresh.map(function(e){return epRow(e);}).join('');
 var moods={All:null,'Short listens':function(e){return e.durationMin<=35;},'Deep dives':function(e){return e.durationMin>=44;},
  'Interviews':function(e){return showById(e.showId).format==='Interview';},'Stories':function(e){return ['Narrative series','Field recording'].indexOf(showById(e.showId).format)>-1;}};
 function runMood(name){var f=moods[name];var list=f?D.episodes.filter(f):D.episodes.slice(0,6);
  $('#mood-results').innerHTML=list.slice(0,6).map(function(e){return epRow(e);}).join('')||'<div class="empty">No episodes in this mood yet.</div>';
  $$('[data-mood]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-mood')===name);});syncSaveButtons();}
 $$('[data-mood]').forEach(function(b){b.addEventListener('click',function(){runMood(b.getAttribute('data-mood'));});});
 runMood('All');
 $('#discover-genres').innerHTML=D.genres.map(function(g){
  return '<a href="shows.html?genre='+encodeURIComponent(g)+'">'+esc(g)+'<span aria-hidden="true">→</span></a>';}).join('');
},
dashboard:function(){
 var a=L.demoAnalytics();
 $('#demo-label').textContent=a.label;
 var max=Math.max.apply(null,a.plays),W=640,H=240,bw=W/a.plays.length;
 var bars=a.plays.map(function(v,i){var h=v/max*(H-50);
  return '<rect x="'+(i*bw+10)+'" y="'+(H-30-h)+'" width="'+(bw-20)+'" height="'+h+'" rx="6" fill="'+(i%2?'#6c3bff':'#ff4b33')+'"><title>'+a.weeks[i]+': '+v+'k demo plays</title></rect>'+
  '<text x="'+(i*bw+bw/2)+'" y="'+(H-8)+'" text-anchor="middle" font-weight="700">'+a.weeks[i]+'</text>'+
  '<text x="'+(i*bw+bw/2)+'" y="'+(H-38-h)+'" text-anchor="middle" font-weight="800">'+v+'k</text>';}).join('');
 $('#chart-svg').innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Demo analytics bar chart, sample data only" style="width:100%;height:auto">'+bars+'</svg>';
 function renderUploads(){var ups=store('wl_uploads')||[];
  $('#uploads-box').innerHTML=ups.length?'<table><thead><tr><th>Reference</th><th>Episode</th><th>Show</th><th>Status</th><th></th></tr></thead><tbody>'+
   ups.map(function(u,i){return '<tr><td><b>'+esc(u.ref)+'</b></td><td>'+esc(u.title)+'<br><span class="meta">'+esc(u.genre)+' · '+u.durationMin+' min · '+esc(u.language)+'</span></td>'+
    '<td>'+esc((showById(u.showId)||{}).title||u.showId)+'</td><td><span class="tag">Demo draft saved</span></td>'+
    '<td><button class="btn small" data-del-up="'+i+'">Delete</button></td></tr>';}).join('')+'</tbody></table>'
   :'<div class="empty"><h3>No uploads yet</h3><p>Episodes you publish through the upload flow will appear here, read back from this browser.</p><a class="btn primary" href="upload.html">Upload an episode</a></div>';
  $$('[data-del-up]').forEach(function(b){b.addEventListener('click',function(){var ups2=store('wl_uploads')||[];
   ups2.splice(Number(b.getAttribute('data-del-up')),1);store('wl_uploads',ups2);renderUploads();renderCounts();toast('Upload deleted from this browser.');});});}
 function renderCounts(){$('#stat-uploads').textContent=(store('wl_uploads')||[]).length;
  $('#stat-saved').textContent=(store('wl_saved')||[]).length;
  $('#stat-queue').textContent=queue().length;
  $('#stat-follows').textContent=(store('wl_follows')||[]).length;}
 $('#clear-all').addEventListener('click',function(){
  ['wl_uploads','wl_saved','wl_queue','wl_follows','wl_playlists','wl_enquiries','wl_newsletter'].forEach(function(k){localStorage.removeItem(k);});
  renderUploads();renderCounts();toast('All demo data cleared from this browser.');});
 renderUploads();renderCounts();
},
upload:function(){
 var step=1,showSel=$('#u-show'),genreSel=$('#u-genre');
 D.shows.forEach(function(s){showSel.insertAdjacentHTML('beforeend','<option value="'+s.id+'">'+esc(s.title)+'</option>');});
 D.genres.forEach(function(g){genreSel.insertAdjacentHTML('beforeend','<option>'+esc(g)+'</option>');});
 function vals(){return{title:$('#u-title').value,showId:showSel.value,genre:genreSel.value,
  description:$('#u-desc').value,durationMin:$('#u-duration').value,language:$('#u-language').value,
  publishDate:$('#u-date').value,tags:$('#u-tags').value,fileName:$('#u-file').value};}
 function summary(){var v=vals();
  $('#u-summary').innerHTML='<h3>Live summary</h3><p><b>'+esc(v.title||'Untitled episode')+'</b></p>'+
  '<p class="meta">Show: '+esc((showById(v.showId)||{}).title||'—')+' · Genre: '+esc(v.genre||'—')+' · '+(v.durationMin||'—')+' min · '+esc(v.language||'—')+'</p>'+
  '<p>'+esc(v.description||'Your description will appear here as you type.')+'</p>'+
  '<p class="meta">Publish date: '+esc(v.publishDate||'Not set')+' · Tags: '+esc(v.tags||'None')+' · Audio file name: '+esc(v.fileName||'None (demo — no file is uploaded)')+'</p>';}
 function showStep(n){step=n;[1,2,3].forEach(function(i){$('#step-'+i).hidden=i!==n;
  $('#pill-'+i).classList.toggle('on',i===n);});summary();
  window.scrollTo({top:0,behavior:'smooth'});}
 function errorsFor(fields){var e=L.validateUpload(vals()),bad=false;
  fields.forEach(function(f){var el=$('#err-'+f);if(el)el.textContent=e[f]||'';if(e[f])bad=true;});return!bad;}
 $$('#upload-form input,#upload-form select,#upload-form textarea').forEach(function(el){
  el.addEventListener('input',summary);el.addEventListener('change',summary);});
 $('#to-2').addEventListener('click',function(){if(errorsFor(['title','showId','genre','description']))showStep(2);});
 $('#back-1').addEventListener('click',function(){showStep(1);});
 $('#to-3').addEventListener('click',function(){if(errorsFor(['durationMin','language','publishDate']))showStep(3);});
 $('#back-2').addEventListener('click',function(){showStep(2);});
 $('#upload-form').addEventListener('submit',function(ev){ev.preventDefault();
  if(!errorsFor(['title','showId','genre','description','durationMin','language','publishDate'])){showStep(1);return;}
  var v=vals();v.ref=L.makeRef('WL',v.title+Date.now());v.savedAt=new Date().toISOString();
  var ups=store('wl_uploads')||[];ups.unshift(v);store('wl_uploads',ups);
  $('#upload-form').hidden=true;
  $('#upload-success').hidden=false;
  $('#upload-success').innerHTML='<h2>Episode saved ✓</h2><p>Reference <b>'+esc(v.ref)+'</b> — “'+esc(v.title)+'” is stored only in this browser (localStorage). No audio file was uploaded anywhere; this is a portfolio concept.</p>'+
  '<div class="hero-actions"><a class="btn primary" href="dashboard.html">View in creator dashboard</a><a class="btn" href="upload.html">Upload another</a></div>';
  window.scrollTo({top:0,behavior:'smooth'});});
 summary();
},
contact:function(){
 $('#contact-form').addEventListener('submit',function(ev){ev.preventDefault();
  var name=$('#c-name').value.trim(),email=$('#c-email').value.trim(),topic=$('#c-topic').value,msg=$('#c-msg').value.trim(),ok=true;
  function set(id,t){$('#'+id).textContent=t;if(t)ok=false;}
  set('err-c-name',name.length<2?'Enter your name.':'');
  set('err-c-email',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?'':'Enter a valid email address.');
  set('err-c-msg',msg.length<20?'Tell us a little more (20+ characters).':'');
  if(!ok)return;
  var ref=L.makeRef('WL-ENQ',email+Date.now());
  var list=store('wl_enquiries')||[];list.unshift({ref:ref,name:name,email:email,topic:topic,msg:msg,at:new Date().toISOString()});
  store('wl_enquiries',list);
  $('#contact-form').innerHTML='<div class="success"><h3>Message saved ✓</h3><p>Reference <b>'+esc(ref)+'</b>. This concept stores enquiries only in your browser — nothing was emailed. A production site would wire this form to a real inbox or CRM.</p></div>';});
}
};

/* waveform signature: scroll-driven bars */
function buildWave(){var w=$('#wave');if(!w)return;var bars=[];
 for(var i=0;i<56;i++){var b=document.createElement('i');var base=18+Math.abs(Math.sin(i*.55))*72+((i*37)%23);
  b.style.height=base+'px';w.appendChild(b);bars.push(b);}
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function update(){var r=w.getBoundingClientRect();var p=1-Math.max(0,Math.min(1,(r.top)/(window.innerHeight||1)));
  bars.forEach(function(b,i){var s=reduced?1:.35+Math.abs(Math.sin(i*.4+p*6))*(0.4+p*.9);
   b.style.transform='scaleY('+s.toFixed(3)+')';});}
 update();window.addEventListener('scroll',function(){requestAnimationFrame(update);},{passive:true});
 window.addEventListener('resize',update);}

/* reveal on scroll */
var io=null;
function observeReveals(){if(!('IntersectionObserver'in window)){$$('.reveal,.slide-in').forEach(function(el){el.classList.add('in');});return;}
 if(!io)io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
 $$('.reveal:not(.in),.slide-in:not(.in)').forEach(function(el){io.observe(el);});}

/* chrome */
document.addEventListener('DOMContentLoaded',function(){
 bindPlayer();
 var header=$('#site-header');
 window.addEventListener('scroll',function(){header.classList.toggle('compact',window.scrollY>60);},{passive:true});
 var menuBtn=$('#menu-btn'),nav=$('#main-nav');
 menuBtn.addEventListener('click',function(){var open=nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',open);});
 var page=document.body.getAttribute('data-page');
 if(pages[page])pages[page]();
 syncSaveButtons();observeReveals();renderPlayer();
});
})();
