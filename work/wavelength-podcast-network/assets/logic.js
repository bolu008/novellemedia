(function(root,factory){var d=factory();if(typeof module!=='undefined'&&module.exports)module.exports=d;root.WL_LOGIC=d;})(typeof self!=='undefined'?self:this,function(){
function norm(s){return String(s||'').toLowerCase().trim();}
function filterShows(shows,opts){opts=opts||{};var q=norm(opts.query),g=opts.genre||'All',f=opts.format||'All';
 return shows.filter(function(s){var hay=norm(s.title+' '+s.desc+' '+s.genre+' '+s.format);
  return(!q||hay.indexOf(q)>-1)&&(g==='All'||s.genre===g)&&(f==='All'||s.format===f);});}
function sortShows(shows,mode,episodes){var list=shows.slice();
 function count(s){return episodes?episodes.filter(function(e){return e.showId===s.id;}).length:0;}
 if(mode==='az')list.sort(function(a,b){return a.title.localeCompare(b.title);});
 else if(mode==='chart')list.sort(function(a,b){return a.chart-b.chart;});
 else if(mode==='episodes')list.sort(function(a,b){return count(b)-count(a)||a.title.localeCompare(b.title);});
 else if(mode==='genre')list.sort(function(a,b){return a.genre.localeCompare(b.genre)||a.title.localeCompare(b.title);});
 return list;}
function searchEpisodes(eps,q){q=norm(q);if(!q)return eps.slice();
 return eps.filter(function(e){return norm(e.title+' '+e.summary+' '+(e.tags||[]).join(' ')).indexOf(q)>-1;});}
function queueNext(queue,currentId,dir){if(!queue.length)return null;var i=queue.indexOf(currentId);
 if(i===-1)return dir<0?queue[queue.length-1]:queue[0];
 var n=i+(dir<0?-1:1);if(n<0)n=queue.length-1;if(n>=queue.length)n=0;return queue[n];}
function addToQueue(queue,id){var q=queue.slice();if(q.indexOf(id)===-1)q.push(id);return q;}
function moveInQueue(queue,id,dir){var q=queue.slice(),i=q.indexOf(id),n=i+dir;
 if(i===-1||n<0||n>=q.length)return q;var t=q[i];q[i]=q[n];q[n]=t;return q;}
function transcriptSearch(lines,q){q=norm(q);if(!q)return[];
 var out=[];lines.forEach(function(l,idx){if(norm(l.text).indexOf(q)>-1)out.push(idx);});return out;}
function highlight(text,q){if(!q)return escapeHtml(text);
 var esc=escapeHtml(text),eq=escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return esc.replace(new RegExp('('+eq+')','gi'),'<mark>$1</mark>');}
function escapeHtml(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function formatTime(sec){sec=Math.max(0,Math.floor(sec||0));var m=Math.floor(sec/60),s=sec%60;
 return m+':'+(s<10?'0':'')+s;}
function validateUpload(v){v=v||{};var e={};
 if(!v.title||v.title.trim().length<4)e.title='Give the episode a title of at least 4 characters.';
 if(!v.showId)e.showId='Choose which show this episode belongs to.';
 if(!v.genre)e.genre='Choose a genre.';
 if(!v.description||v.description.trim().length<30)e.description='Write a description of at least 30 characters.';
 var d=Number(v.durationMin);if(!d||d<1||d>600)e.durationMin='Enter a duration between 1 and 600 minutes.';
 if(!v.language)e.language='Choose a language.';
 if(v.publishDate&&isNaN(Date.parse(v.publishDate)))e.publishDate='Enter a valid publish date.';
 return e;}
function makeRef(prefix,seed){var s=String(seed||Date.now()),h=0;
 for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;
 return prefix+'-'+h.toString(36).toUpperCase().slice(0,6).padStart(6,'0');}
function demoAnalytics(){return{label:'Demo analytics — sample data for this concept, not real listener figures',
 weeks:['W1','W2','W3','W4','W5','W6','W7','W8'],plays:[42,55,49,68,74,66,88,96],
 completion:[61,64,63,67,70,68,72,74]};}
return{filterShows:filterShows,sortShows:sortShows,searchEpisodes:searchEpisodes,queueNext:queueNext,
addToQueue:addToQueue,moveInQueue:moveInQueue,transcriptSearch:transcriptSearch,highlight:highlight,
escapeHtml:escapeHtml,formatTime:formatTime,validateUpload:validateUpload,makeRef:makeRef,demoAnalytics:demoAnalytics};
});
