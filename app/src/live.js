/* ---------- the live club: everything goes through one private Google Sheet ---------- */
var homeHelp=false,KEYS=null,Q=[],B={m:{}},LAST=0,busy=false,fails=0,inflight=0,KEYP=null,needFull=true,gone='';
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},load=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const today=()=>{if(window.__day)return window.__day;const n=new Date();return Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-D0)/864e5)+1};
const setDay=()=>{const d=today(),o=S.day,p=S.pre;S.pre=d<1?1-d:0;S.day=Math.min(365,Math.max(1,d));return o!==S.day||p!==S.pre};   // December 31 and January 1 are both S.day 1; only S.pre tells them apart
const API=()=>(WP.base||'https://script.google.com/macros/s/')+KEYS.api+'/exec';
const byNum=a=>[...new Set(a)].sort((x,y)=>x-y);
const SETK=['ed','chap','wpm','fs','thread','remind','extra','unit','share','opened','ready','aud','rate','hear','talk'];
const progOf=()=>JSON.stringify({read:byNum(S.read),recap:byNum(S.recap),done:S.done}),setOf=()=>JSON.stringify(Object.fromEntries(SETK.map(k=>[k,S[k]])));

/* private things are scrambled here, with a key made from the personal link */
const b64=u=>{let s='';for(const c of u)s+=String.fromCharCode(c);return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const keyOf=()=>KEYP=KEYP||crypto.subtle.digest('SHA-256',new TextEncoder().encode('wp27:'+KEYS.tok)).then(h=>crypto.subtle.importKey('raw',h,'AES-GCM',false,['encrypt','decrypt']));
const enc=async t=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyOf(),new TextEncoder().encode(t));return b64(iv)+'.'+b64(new Uint8Array(c))};
const dec=async v=>{const [i,c]=v.split('.');return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(i)},await keyOf(),un64(c)))};

/* what changed since the last time? */
function mineMap(){const o={};for(const m of S.mine)o[(m.g[0]==='me'?'note:':'post:')+m.id]=m.g[0]==='me'?JSON.stringify({d:m.d,x:m.x,ts:m.ts}):JSON.stringify([m.d,m.g,m.x,m.ts]);
  for(const l of S.lines)o['line:'+l.id]=JSON.stringify({d:l.d,x:l.x});for(const i in S.checks)if(S.checks[i])o['chk:'+i]=JSON.stringify(S.checks[i]);if(S.letter)o['letter']=JSON.stringify(S.letter);
  for(const k in S.rx)o['rx:'+k.slice(1)]=S.rx[k];return o}
function push(op,same){if(same)Q=Q.filter((o,i)=>i<inflight||!same(o));Q.push(op)}
let soon=0;
function changed(){
  if(!KEYS||!S.me)return;
  const p=progOf(),t=setOf(),m=mineMap();
  if(p!==B.prog){push({a:'prog',v:JSON.parse(p)},o=>o.a==='prog');B.prog=p}
  if(t!==B.set){push({a:'set',v:JSON.parse(t)},o=>o.a==='set');B.set=t}
  for(const k in m)if(B.m[k]!==m[k]){const [h,...r]=k.split(':'),id=r.join(':');
    if(h==='post'){const v=JSON.parse(m[k]);push({a:'post',id,d:v[0],g:v[1],x:v[2],ts:v[3]},o=>o.a==='post'&&o.id===id)}
    else if(h==='rx')push({a:'rx',id,e:m[k]},o=>o.a==='rx'&&o.id===id);
    else push({a:'priv',k,p:m[k]},o=>o.a==='priv'&&o.k===k)}
  for(const k in B.m)if(!(k in m)){const [h,...r]=k.split(':'),id=r.join(':');
    if(h==='post')push({a:'del',id},o=>o.a==='post'&&o.id===id);else if(h==='rx')push({a:'rx',id,e:''},o=>o.a==='rx'&&o.id===id);else push({a:'priv',k,p:null},o=>o.a==='priv'&&o.k===k)}
  B.m=m;store('wp27-q',{Q,B,LAST});
  if(Q.length){clearTimeout(soon);soon=setTimeout(sync,350)}
}
const missing=()=>{const w=new Set();for(const id in S.posts){const p=S.posts[id];if(p.x==null&&S.done[p.d])w.add(p.d)}return [...w]};

async function sync(){
  if(busy||!KEYS||gone)return;busy=true;const batch=Q.slice(0,40);inflight=batch.length;let ok=false;
  try{
    const ops=[];for(const o of batch)ops.push(o.a==='priv'?{a:'priv',k:o.k,v:o.p==null?'':await enc(o.p)}:o);
    const r=await fetch(API(),{method:'POST',body:JSON.stringify({k:KEYS.tok,full:needFull,since:LAST,want:missing(),ops})}),j=await r.json();
    if(j.err==='link'){gone='link';busy=false;inflight=0;render();return}
    if(j.err)throw new Error(j.err);
    Q.splice(0,batch.length);ok=true;if(fails>1)toast('Everything’s saved');fails=0;await merge(j);needFull=false;store('wp27-q',{Q,B,LAST});Object.keys(S.seen).length?caughtUp():dot();
  }catch(e){fails++;if(fails===2&&Q.length)toast('Not saved yet. It’ll go through when you’re back online.')}
  busy=false;inflight=0;
  if(!S.me&&!ok){waiting();setTimeout(sync,Math.min(30,2**fails)*1000)}
  else if(Q.length)setTimeout(sync,ok?50:Math.min(60,2**fails)*1000);
}
const has=f=>Q.slice(inflight).some(f);
const COLOR=['#8f3b2e','#2d5f8f','#7a6410','#a33a6a','#5b4a96','#2f7048','#8a5a1c','#3a6b78','#7d3f7a','#5a5f2a'];
async function merge(j){
  const sig=()=>JSON.stringify([S.posts,S.rxon,S.mine,S.read,S.recap,S.done,S.set,S.lines,S.checks,!!S.letter,S.ed,S.wpm,S.thread,S.groups,S.who,S.me]),was=sig();
  if(j.who){S.me=j.me;S.who=j.who;S.groups=j.groups;S.owner=j.owner||''}
  people();
  if(j.prog&&!has(o=>o.a==='prog')){S.read=j.prog.read||[];S.recap=j.prog.recap||[];S.done=j.prog.done||{};B.prog=progOf()}
  if(j.set&&!has(o=>o.a==='set')){SETK.forEach(k=>{if(k in j.set)S[k]=j.set[k]});S.share=S.share.filter(g=>g==='me'||GROUP[g]);if(!S.share.length)S.share=GK();B.set=setOf()}
  if(j.priv&&!has(o=>o.a==='priv')){
    const notes=[],lines=[],chk={};let let_=null;
    for(const k in j.priv){let v;try{v=JSON.parse(await dec(j.priv[k]))}catch(e){continue}
      if(k.startsWith('note:'))notes.push({id:k.slice(5),d:v.d,g:['me'],x:v.x,ts:v.ts,typed:1});else if(k.startsWith('line:'))lines.push({id:k.slice(5),d:v.d,x:v.x});else if(k.startsWith('chk:'))chk[k.slice(4)]=v;else if(k==='letter')let_=v}
    S.mine=S.mine.filter(m=>m.g[0]!=='me').concat(notes);S.lines=lines;S.checks=chk;S.letter=let_}
  for(const p of j.posts||[]){const [id,d,w,g,x,t,dl,r]=p,k='p'+id;
    if(w===S.me){if(has(o=>o.id===id))continue;S.mine=S.mine.filter(m=>m.id!==id);if(!dl){S.mine.push({id,d,g,x,ts:t,typed:1});S.rxon[id]=r||{}}else delete S.rxon[id]}
    else{if(dl){delete S.posts[id];delete S.rx[k];continue}const old=S.posts[id];S.posts[id]={id,d,w,g,x:x==null&&old?old.x:x,t,r:r||{}};
      if(!has(o=>o.a==='rx'&&o.id===id)){const e=Object.keys(r||{}).find(e=>r[e].includes(S.me));if(e)S.rx[k]=e;else delete S.rx[k]}}}
  LAST=j.now||LAST;B.m=Object.assign(mineMap(),Object.fromEntries(Q.slice(inflight).filter(o=>o.a!=='prog'&&o.a!=='set').map(o=>{const k=o.a==='priv'?o.k:(o.a==='rx'?'rx:':'post:')+o.id;return [k,mineMap()[k]]})));
  keepLocal();if(sig()!==was)gently();
}
function people(){
  Object.keys(WHO).forEach(k=>delete WHO[k]);Object.keys(GROUP).forEach(k=>delete GROUP[k]);
  Object.keys(S.who||{}).forEach((id,i)=>WHO[id]={n:S.who[id].n,ed:S.who[id].ed||'app',c:COLOR[i%COLOR.length]});
  for(const g in S.groups||{}){const m=S.groups[g].m.filter(w=>w!==S.me&&WHO[w]);GROUP[g]={n:S.groups[g].n,m,th:Object.fromEntries(m.map(w=>[w,(S.who[w]||{}).th]))}}
  if(!GROUP[S.g])S.g=GK()[0]||'';if(!S.share.length)S.share=GK();
}
/* redraw without stealing the cursor or an unfinished sentence */
function gently(){
  const a=document.activeElement,h=(location.hash||'').slice(1);if($('.veil')||a&&a.tagName==='TEXTAREA'||h.startsWith('read-'))return;
  const id=a&&a.id,v=id&&'value' in a?a.value:null;render(1);const n=id&&$('#'+id);if(n){if(v!=null)n.value=v;n.focus({preventScroll:true})}
}
const plainWall=(t,p)=>`<section class="wall v1"><div class="bar wrap"><span class="brand">War and Peace, 2027</span></div><div class="wrap" style="padding-block:2rem 2.2rem"><div class="stack-s col"><h1 class="big">${t}</h1><p class="lead">${p}</p></div></div></section>`;
function waiting(){$('#tabs').hidden=true;$('#app').innerHTML=plainWall('Opening the doors…',fails?'It’s taking longer than usual. Still trying.':'One moment.')}
function linkView(bad){$('#tabs').hidden=true;$('#app').innerHTML=plainWall(bad?'This link doesn’t work any more':'This is a private book club',bad?'Ask the person who invited you for a new one.':'Open the link in your invitation email to come in.')+paper(`<div class="stack col"><label for="lk"><b>Have the link? Paste it here.</b></label><input class="search" id="lk" autocomplete="off" placeholder="https://"><button class="btn go" data-a="paste">Come in</button></div>`)}
function homeView(){
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  return `<section class="wall v1">${bar('')}<div class="wrap" style="padding-block:.4rem 1.6rem"><div class="stack-s"><h1 class="big">Put it on your Home Screen</h1><p>Stay on this page while you do it. That way the icon opens as you.</p></div></div></section>`+paper(`<div class="stack col"><ol class="steps3">${(ios?['Find Share, the square with the arrow. If you can’t see it, tap the three lines or the three dots beside the address bar. It’s in there.','Scroll down and tap Add to Home Screen. You may have to tap View More first.','Leave Open as Web App on, and tap Add.']:['Open your browser’s menu.','Choose Add to Home screen, or Install.','Confirm.']).map(x=>`<li>${x}</li>`).join('')}</ol><p class="note">${ios?'If this page opened inside your mail app, open it in Safari first. The button for that is usually a compass.':'If this page opened inside your mail app, open it in your browser first.'}</p><button class="btn go" data-a="homedone">Done</button></div>`);
}
function readyCard(){
  const r=S.ready||{},n=S.pre,done=[r.ed,r.wpm,S.thread,S.letter,r.home].filter(Boolean).length;if(!n&&(S.day>7||done===5))return '';
  const row=(ok,h,t,s)=>{const i=`<b>${t}</b><span class="note">${s}</span>`;return `<li class="${ok?'ok':''}">${h[0]==='#'?`<a href="${h}">${i}</a>`:`<button data-a="${h}">${i}</button>`}</li>`};
  return `<div class="stack col"><h2>${n?(n===1?'The doors open tomorrow':`The doors open in ${n} days`):'Getting settled'}</h2><p>${n?`We start with one chapter on ${fmt(1,{weekday:'long',month:'long',day:'numeric'})}. Here’s what you can do before then.`:'Five small things, whenever you like.'}</p><ul class="ready">${row(r.ed,'editions','Choose your copy',r.ed?`${ED[S.ed].s}. Names and chapters follow it.`:'So the names and chapter numbers match')}${row(r.wpm,'timeme','Time your reading',r.wpm?`${S.wpm} words a minute`:'One paragraph, and every estimate fits you')}${row(S.thread,'#thread','Pick a thread',S.thread?T(THREAD[S.thread].t,1):'One person or idea to watch all year')}${row(S.letter,'#letter','Write to yourself',S.letter?'Sealed until December 31':'Sealed until December 31')}${row(r.home,'home','Put it on your Home Screen',r.home?'Done':'It opens like an app')}</ul></div>`;
}
let tick=0;
async function boot(){
  const m=location.hash.match(/^#join-([\w-]+)\.([\w-]+)$/),saved=load('wp27-key');
  if(m){KEYS={api:m[1],tok:m[2]};if(!saved||saved.tok!==KEYS.tok){try{['wp27','wp27-q','wp27-at','wp27-draft'].forEach(k=>localStorage.removeItem(k));for(const k in DRAFT)delete DRAFT[k]}catch(e){}S=fresh()}store('wp27-key',KEYS)}else KEYS=saved;
  if(!KEYS){linkView();return}
  const q=load('wp27-q');if(q){Q=q.Q||[];B=q.B||{m:{}};LAST=q.LAST||0}
  setDay();people();if(S.me)render();else waiting();
  setTimeout(prep,S.me?900:2500);await sync();prep();
  setInterval(()=>{if(document.hidden)return;tick++;if(setDay())gently();if(tick%4===0||/^#?(today|talk|day-\d+|)$/.test(location.hash))sync()},15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(setDay())gently();needFull=true;sync();prep()}});addEventListener('online',()=>sync());
}

