const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$('.menu');
if(menu) menu.addEventListener('click',()=>$('.mobilelinks')?.classList.toggle('open'));
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);let old=b.textContent;b.textContent='Copied!';setTimeout(()=>b.textContent=old,1300)}catch(e){b.textContent='Copy unavailable'}}));
const sampleTracks=[
 {title:'Midnight City Lights',artist:'MAYA demo mix',time:'3:42'},
 {title:'Afterglow',artist:'MAYA demo mix',time:'4:08'},
 {title:'Neon Dreams',artist:'MAYA demo mix',time:'3:26'},
 {title:'Beyond the Horizon',artist:'MAYA demo mix',time:'3:51'}
];
let current=0,playing=false,queue=[...sampleTracks];
function renderQueue(){const el=$('#queue');if(!el)return;el.innerHTML='';queue.forEach((t,i)=>{const row=document.createElement('div');row.className='qitem';row.innerHTML=`<div class="thumb"></div><div><b>${escapeHtml(t.title)}</b><small>${escapeHtml(t.artist)}</small></div><span class="time">${escapeHtml(t.time)}</span>`;el.append(row)});const c=$('#trackcount');if(c)c.textContent=queue.length+' tracks'}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function updatePlayer(){const t=queue[current]||sampleTracks[0];const title=$('#nowtitle');if(title)title.textContent=t.title;const artist=$('#nowartist');if(artist)artist.textContent=t.artist;const p=$('#play');if(p)p.textContent=playing?'Ⅱ':'▶';}
if($('#queue')){renderQueue();updatePlayer();$('#play')?.addEventListener('click',()=>{playing=!playing;updatePlayer()});$('#next')?.addEventListener('click',()=>{current=(current+1)%queue.length;updatePlayer()});$('#prev')?.addEventListener('click',()=>{current=(current-1+queue.length)%queue.length;updatePlayer()});$('#addtrack')?.addEventListener('click',()=>{const input=$('#trackinput');const val=input.value.trim();if(!val)return;queue.push({title:val,artist:'Added to demo queue',time:'—'});input.value='';renderQueue()});}
