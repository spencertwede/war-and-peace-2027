/* ---------- the recording, played in the page ----------
   The next two unread chapters are fetched ahead and kept on the device, so play starts at once.
   A file can be in three places: the small copies next door (all 365, on one site), the older and bigger ones
   (the first half only, while that site's still up), and the Internet Archive. A place that fails goes to the
   back of the line for the rest of the day. */
const au=document.createElement('audio');au.preload='auto';au.setAttribute('playsinline','');document.body.append(au);
const mbar=document.createElement('div');mbar.id='mini';mbar.hidden=true;document.body.append(mbar);
let AU={d:0,i:0,busy:false,err:false},READY={},prepping=false,shown='',looked=-1;
const RATES=[1,1.15,1.3,1.5,.85],DOWN=new Set(),HERE=location.href.split('#')[0];
const files=d=>{const e=AUD.d[d-1];return e?[[e[0],e[1],e[2]]].concat(e[3]?[[e[0],e[3],e[4]]]:[]):[]};
const lengthOf=d=>files(d).reduce((t,f)=>t+f[2],0),before=(d,i)=>files(d).slice(0,i).reduce((t,f)=>t+f[2],0);
const near=(d,i)=>{const [v,n]=files(d)[i];return new URL(`../war-and-peace-2027-audio-2/v${v+1}/${String(n).padStart(3,'0')}.m4a`,HERE).href};
const older=(d,i)=>files(d)[i][0]<2?[near(d,i).replace('-audio-2/','-audio/').replace('.m4a','.mp3')]:[];
const far=(d,i)=>mp3(files(d)[i][0],files(d)[i][1]).replace('//www.','//');
const siteOf=u=>/\.m4a$/.test(u)?'near':/archive\.org/.test(u)?'far':'older',mimeOf=u=>/\.m4a$/.test(u)?'audio/mp4':'audio/mpeg';
const places=(d,i)=>{const a=[near(d,i),...older(d,i),far(d,i)];return [...a.filter(u=>!DOWN.has(siteOf(u))),...a.filter(u=>DOWN.has(siteOf(u)))]};
const kid=(d,i)=>d+'-'+i,clockOf=s=>{s=Math.max(0,Math.round(s));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const spot=()=>AU.d?before(AU.d,AU.i)+(au.currentTime||0):0;
const sources=(d,i)=>READY[kid(d,i)]?[READY[kid(d,i)]]:places(d,i);
function aim(d,i,t,n=0){AU.d=d;AU.i=i;AU.n=n;AU.err=false;if(!n||!AU.s)AU.s=sources(d,i);au.src=AU.s[Math.min(n,AU.s.length-1)];au.playbackRate=au.defaultPlaybackRate=S.rate||1;
  if(t>0){const f=()=>{try{au.currentTime=t}catch(e){}};au.readyState>0?f():au.addEventListener('loadedmetadata',f,{once:true})}}
function toSpot(d,t){const f=files(d);let i=0;while(i<f.length-1&&t>=f[i][2]){t-=f[i][2];i++}return[i,t]}
function playDay(d){
  if(AU.d===d&&au.src&&!AU.err){if(au.paused)au.play().catch(()=>{});else au.pause();return}
  if(AU.err)DOWN.clear();remember();const from=S.aud&&S.aud.d===d&&S.aud.t<lengthOf(d)-8?S.aud.t:0,[i,t]=toSpot(d,from);
  if(AU.warm===d&&i===0&&au.getAttribute('src')&&!au.error&&!READY[kid(d,0)]){AU.d=d;AU.i=0;AU.n=0;AU.err=false;AU.s=sources(d,0)}else aim(d,i,t);AU.warm=0;AU.busy=true;au.play().catch(()=>{});tellPhone();paint();
  if(!S.hear){S.hear=true;save()}setTimeout(prep,4000);
}
function seek(t){const d=AU.d;if(!d)return;t=Math.min(lengthOf(d)-1,Math.max(0,t));const [i,x]=toSpot(d,t),on=!au.paused;if(i===AU.i)au.currentTime=x;else{aim(d,i,x);if(on)au.play().catch(()=>{})}paint()}
function remember(quiet){if(!AU.d)return;const t=Math.round(spot());if(t<3)return;S.aud={d:AU.d,t:t>lengthOf(AU.d)-8?0:t};quiet?keepLocal():save()}
au.addEventListener('playing',()=>{AU.busy=false;AU.err=false;paint()});
au.addEventListener('waiting',()=>{AU.busy=true;paint()});
au.addEventListener('canplay',()=>{if(AU.busy&&au.paused===false)AU.busy=false;paint()});
au.addEventListener('pause',()=>{if(!au.ended)remember();paint()});
au.addEventListener('ratechange',()=>paint());
let kept=0;au.addEventListener('timeupdate',()=>{paint();if(Date.now()-kept>10000){kept=Date.now();remember(true)}});
au.addEventListener('error',()=>{if(!au.getAttribute('src'))return;if(!AU.d){AU.warm=0;au.removeAttribute('src');return}const s=AU.s||[];
  if(READY[kid(AU.d,AU.i)]){delete READY[kid(AU.d,AU.i)];aim(AU.d,AU.i,au.currentTime||0);au.play().catch(()=>{});return}
  if(AU.n<s.length-1){if(navigator.onLine!==false)DOWN.add(siteOf(s[AU.n]));const t=S.aud&&S.aud.d===AU.d?toSpot(AU.d,S.aud.t)[1]:0;aim(AU.d,AU.i,t,AU.n+1);au.play().catch(()=>{});return}
  AU.busy=false;AU.err=true;paint()});
au.addEventListener('ended',()=>{const d=AU.d,f=files(d);if(AU.i<f.length-1){aim(d,AU.i+1,0);au.play().catch(()=>{});return}
  S.aud={d,t:0};AU={d:0,i:0};au.removeAttribute('src');save();paint();
  if(!isRead(d))offer(`That was Day ${d}`,'I’ve read it',()=>{if(!isRead(d))S.read.push(d);save();unplace(d);toDay(d,'after')})});
function offer(m,t,f){noToast();ttAt=Date.now();const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.innerHTML=`<span>${m}</span>`;const b=document.createElement('button');b.textContent=t;b.onclick=()=>{e.remove();f()};e.append(b);document.body.append(e)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&AU.d)remember(au.paused?false:true)});

/* the lock screen */
function tellPhone(){
  const m=navigator.mediaSession;if(!m||!window.MediaMetadata)return;const d=AU.d,a=DAY[d];
  m.metadata=new MediaMetadata({title:`Day ${d}${a?`: ${T(a.t,1).replace(/&\w+;/g,'')}`:''}`,artist:'War and Peace, read by Mark Nelson',album:'War and Peace, 2027',artwork:[{src:new URL('icon-512.png',HERE).href,sizes:'512x512',type:'image/png'}]});
  const h={play:()=>au.play(),pause:()=>au.pause(),seekbackward:()=>seek(spot()-15),seekforward:()=>seek(spot()+30),seekto:e=>e.seekTime!=null&&seek(before(AU.d,AU.i)+e.seekTime)};
  for(const k in h)try{m.setActionHandler(k,h[k])}catch(e){}
}

/* fetched ahead */
const ahead=()=>{const a=due();for(let d=S.day+(S.pre?0:1);a.length<2&&d<=N;d++)if(!isRead(d)&&!a.includes(d))a.push(d);return a.slice(0,2)};
async function grab(d,i){
  for(const u of places(d,i))try{const r=await fetch(u);if(r.ok&&!/text|html/.test(r.headers.get('content-type')||'')){const b=await r.blob();if(b.size>50000)return new Blob([b],{type:mimeOf(u)})}else DOWN.add(siteOf(u))}catch(e){}
  return null}
async function probe(){if(looked===S.day)return;looked=S.day;DOWN.clear();const d=ahead()[0];if(!d)return;try{const r=await fetch(near(d,0),{method:'HEAD'});if(!r.ok||/html/.test(r.headers.get('content-type')||''))DOWN.add('near')}catch(e){looked=-1}}
async function prep(){
  if(!document.hidden)await probe();
  if(!S.hear||prepping||document.hidden||!S.me||(navigator.connection&&navigator.connection.saveData))return;prepping=true;
  try{
    const want=ahead(),keys=want.flatMap(d=>files(d).map((f,i)=>kid(d,i))),c=window.caches?await caches.open('wp27-audio'):null,name=k=>new URL('__audio/'+k,HERE).href;
    if(c)for(const r of await c.keys())if(!keys.some(k=>name(k)===r.url)&&!r.url.endsWith('/'+kid(AU.d,AU.i)))await c.delete(r);
    for(const d of want)for(let i=0;i<files(d).length;i++){const k=kid(d,i);if(READY[k])continue;
      let b=null;const hit=c&&await c.match(name(k));if(hit){b=await hit.blob();const t=hit.headers.get('content-type')||'audio/mpeg';if(b.type!==t)b=new Blob([b],{type:t})}
      if(!b){b=await grab(d,i);if(b&&c)try{await c.put(name(k),new Response(b,{headers:{'Content-Type':b.type}}))}catch(e){}}
      if(b){READY[k]=URL.createObjectURL(b);paint()}
      else if(!AU.d&&d===want[0]&&i===0&&!au.getAttribute('src')){aim(d,0,S.aud&&S.aud.d===d?toSpot(d,S.aud.t)[1]:0);au.load();AU.d=0;AU.warm=d}
    }
    for(const k in READY)if(!keys.includes(k)&&k!==kid(AU.d,AU.i)){URL.revokeObjectURL(READY[k]);delete READY[k]}
  }catch(e){}
  prepping=false;paint();
}

/* what it looks like */
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z"/></svg>';
function playRow(d){if(!files(d).length)return '';
  return `<div class="hear" data-au="${d}"><button class="pp" data-a="pp" data-d="${d}"></button><div class="hx"><b class="ht"></b><span class="note hs"></span></div><div class="hc" hidden><input type="range" min="0" max="${lengthOf(d)}" step="1" value="0" aria-label="Place in the recording" data-seek="${d}"><div class="hb"><button data-a="hop" data-n="-15">Back 15</button><span class="htime"></span><button data-a="hop" data-n="30">Skip 30</button><button data-a="rate" class="hrate" aria-label="Speed"></button></div></div></div>`}
let sliding=false;
function paint(){
  const on=!!AU.d&&!au.paused,t=spot(),len=AU.d?lengthOf(AU.d):0;
  $$('.hear').forEach(r=>{const d=+r.dataset.au,me=AU.d===d,L=lengthOf(d),saved=S.aud&&S.aud.d===d?S.aud.t:0,b=$('.pp',r),p=me&&on,set=(q,x)=>{const e=$(q,r);if(e.textContent!==x)e.textContent=x};
    const st=p?'1':'0';if(b.dataset.s!==st){b.dataset.s=st;b.innerHTML=p?PAUSE:PLAY;b.setAttribute('aria-label',`${p?'Pause':'Play'} Day ${d}`)}
    b.classList.toggle('busy',me&&AU.busy&&on);
    set('.ht',me&&AU.err?'The recording didn’t load':me||!saved?`Listen to Day ${d}`:`Keep listening to Day ${d}`);
    set('.hs',me&&AU.err?'Check your connection, then press play again.':me&&AU.busy&&on?'Starting…':me?`${clockOf(L-t)} left`:saved?`${Math.max(1,Math.round((L-saved)/60))} min left`:`${Math.round(L/60)} min, read by Mark Nelson${READY[kid(d,0)]?'. Ready to play.':''}`);
    $('.hc',r).hidden=!me;if(me){const s=$('input',r);if(!sliding)s.value=t;s.setAttribute('aria-valuetext',`${clockOf(t)} of ${clockOf(L)}`);s.style.setProperty('--p',(t/L*100).toFixed(2)+'%');set('.htime',`${clockOf(t)} of ${clockOf(L)}`);set('.hrate',`${S.rate||1}×`)}});
  const rp=$('.ppr');if(rp){const p=on&&AU.d===+rp.dataset.d?'1':'0';if(rp.dataset.s!==p){rp.dataset.s=p;rp.innerHTML=p==='1'?PAUSE:PLAY;rp.setAttribute('aria-label',p==='1'?'Pause':'Listen while you read')}}
  const here=$(`.hear[data-au="${AU.d}"]`),h=!AU.d||!!here;if(mbar.hidden!==h)mbar.hidden=h;document.body.classList.toggle('hasmini',!h);
  if(!h){const k=AU.d+(on?'p':'s');if(shown!==k){shown=k;mbar.innerHTML=`<div class="mp"></div><button class="pp" data-a="pp" data-d="${AU.d}" aria-label="${on?'Pause':'Play'}">${on?PAUSE:PLAY}</button><button class="ml" data-a="goday" data-d="${AU.d}"><b>Day ${AU.d}</b><span class="note"></span></button><button data-a="hop" data-n="-15">Back 15</button><button class="mx" data-a="hush" aria-label="Close the player">Close</button>`}
    $('.note',mbar).textContent=AU.err?'Didn’t load':AU.busy&&on?'Starting…':`${clockOf(len-t)} left`;$('.mp',mbar).style.transform=`scaleX(${len?t/len:0})`;$('.pp',mbar).classList.toggle('busy',AU.busy&&on);const tb=$('#tabs');mbar.style.setProperty('--tb',(tb.hidden||getComputedStyle(tb).position!=='fixed'?0:tb.offsetHeight)+'px')}
}
Object.assign(A,{pp:e=>playDay(+e.dataset.d),hop:e=>seek(spot()+ +e.dataset.n),rate:()=>{S.rate=RATES[(RATES.indexOf(S.rate||1)+1)%RATES.length];au.playbackRate=au.defaultPlaybackRate=S.rate;save();paint()},
  hush:()=>{au.pause();remember();AU={d:0,i:0};au.removeAttribute('src');au.load();paint()},hear:()=>{S.hear=!S.hear;save();render(1);if(S.hear)prep();else if(window.caches)caches.delete('wp27-audio')}});
document.addEventListener('input',e=>{if(e.target.dataset.seek){sliding=true;const L=lengthOf(AU.d),v=+e.target.value;e.target.style.setProperty('--p',(v/L*100)+'%');const q=e.target.closest('.hear').querySelector('.htime');q.textContent=`${clockOf(v)} of ${clockOf(L)}`}});
document.addEventListener('change',e=>{if(e.target.dataset.seek){sliding=false;seek(+e.target.value)}});
