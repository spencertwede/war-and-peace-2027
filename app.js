(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const LIVE=!!window.WP,J=k=>JSON.parse($('#'+k).textContent);
const DATA=LIVE?WP.plan:J('plan'),TEXT=LIVE?{}:J('text'),DIM=LIVE?WP.dim:J('dim'),IMG=LIVE?DIM:J('img'),AUD=LIVE?WP.audio:J('audio');
const PLAN=DATA.plan,PARTS=DATA.parts,N=PLAN.length;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const src=k=>LIVE?(DIM[k]?`img/${k}.webp`:''):IMG[k]||'';
const img=(k,alt,cls='')=>`<img src="${src(k)}" alt="${esc(alt)}"${cls?` class="${cls}"`:''}>`;

/* ---------- calendar and book ---------- */
const D0=Date.UTC(2027,0,1),dt=d=>new Date(D0+(d-1)*864e5);
const fmt=(d,o)=>new Intl.DateTimeFormat('en-US',Object.assign({timeZone:'UTC'},o)).format(dt(d));
const long=d=>fmt(d,{weekday:'long',month:'long',day:'numeric'}),short=d=>fmt(d,{month:'long',day:'numeric'}),mini=d=>fmt(d,{month:'short',day:'numeric'});
const dow=d=>(5+d-1)%7;
const NUM=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen'];
const VT=['','Volume One','Volume Two','Volume Three','Volume Four','Epilogue'],VY=['','1805','1806 to 1812','1812','1812 to 1813','1813 to 1820'];
const start=[];PARTS.reduce((a,p,i)=>(start[i]=a,a+p[2]),1);
const partOf=d=>PLAN[d-1][0],volOf=d=>d>N?5:PARTS[partOf(d)][0];
const words=d=>PLAN[d-1][2];

/* ---------- state ---------- */
const KEY=LIVE?'wp27':'war-and-peace-2027-demo';
const MINE={};
const fresh=()=>LIVE?{day:1,pre:0,read:[],recap:[],done:{},mine:[],rx:{},posts:{},rxon:{},me:'',owner:'',ed:'app',chap:25,wpm:238,fs:19,thread:null,lines:[],checks:{},letter:null,opened:false,g:'',share:[],unit:'day',extra:5,remind:true,late:[],stash:[],ready:{},who:{},groups:{},aud:null,rate:1,hear:false,talk:0,seen:{}}:({preset:'day9',day:9,read:[],recap:[],done:{},mine:[],rx:{},ed:'briggs',chap:25,wpm:238,fs:19,thread:null,lines:[],checks:{},letter:null,opened:false,g:'family',share:['family','friends'],unit:'day',extra:5,remind:true,late:[],stash:[]});
let S=fresh();
const keepLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const save=()=>{keepLocal();keepDraft();if(LIVE)changed()};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.day)S=Object.assign(fresh(),o)}catch(e){}
let uid=Date.now();
const PRESET={
  day1:{day:1,t:'The first day',s:'Friday, January 1. Write the sealed letter and choose a thread.'},
  day9:{day:9,t:'An ordinary day',s:'Saturday, January 9. One chapter, one question, two groups.'},
  behind:{day:9,t:'Three chapters behind',s:'The same Saturday, with catching up to do.'},
  sunday:{day:10,t:'A Sunday',s:'January 10, with the Sunday lecture.'},
  jan31:{day:31,t:'The end of January',s:'Sunday, January 31. The war has started.'},
  last:{day:365,t:'The last day',s:'December 31. The sealed letter opens.'}
};
function preset(k){
  const p=PRESET[k],keep={ed:S.ed,chap:S.chap,wpm:S.wpm,fs:S.fs,thread:S.thread,letter:S.letter,lines:S.lines,checks:S.checks,unit:S.unit,extra:S.extra,remind:S.remind};
  const typed=S.mine.filter(m=>m.typed).concat(S.stash||[]);
  S=Object.assign(fresh(),keep,{preset:k,day:p.day});
  const upto={day1:0,day9:8,behind:6,sunday:9,jan31:30,last:N}[k];
  for(let d=1;d<=upto;d++){S.read.push(d);S.done[d]=MINE[d]?'post':'skip';if(MINE[d])S.mine.push({id:++uid,d,g:MINE[d][0],x:MINE[d][1],t:MINE[d][2]})}
  S.stash=[];
  for(const m of typed)if(k==='behind'&&m.d>6||m.d>p.day)S.stash.push(m);else{S.mine=S.mine.filter(q=>q.typed||q.d!==m.d);S.mine.push(m);S.done[m.d]='post';if(!S.read.includes(m.d))S.read.push(m.d)}
  save();
}
if(!LIVE&&!S.read.length&&S.preset==='day9'&&!S.mine.length)preset('day9');
const newId=()=>LIVE?`${S.me}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`:++uid;
const GK=()=>Object.keys(GROUP),faces=()=>{const a=[];Object.values(GROUP).forEach(G=>G.m.slice(0,2).forEach(w=>a.includes(w)||a.push(w)));return a.slice(0,4)};

const isRead=d=>S.read.includes(d)||S.recap.includes(d);
const top=()=>{const t=S.read.concat(S.recap).reduce((a,b)=>Math.max(a,b),0);return t>=N&&S.day>N?365:t};
const mins=d=>Math.max(1,Math.round(words(d)/S.wpm));
const sumMin=a=>Math.max(1,Math.round(a.reduce((t,d)=>t+words(d),0)/S.wpm));
const hm=m=>m<60?`${m} minute${m===1?'':'s'}`:`${Math.floor(m/60)} hour${m>=120?'s':''}${m%60?` ${m%60} min`:''}`;
const due=()=>{const a=[];for(let d=1;d<=Math.min(S.day,N);d++)if(!isRead(d))a.push(d);return a};
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`,andList=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];

/* ---------- names in every edition ---------- */
const EI=()=>{const i=EDK.indexOf(S.ed);return i<0?1:i};
/* a baby grows up, and goes by another name; and who people are changes over the year (roles.js) */
const now=id=>{let r=P[id];for(const g of P[id].grow||[])if(S.day>=g[0])r=g[1];return r};
const roOf=(id,lim)=>{let r=P[id].ro;for(const x of ROLE[id]||[])if(x[0]<=lim)r=x[1];return r};
const nameOf=(id,full,ed)=>{const p=now(id),i=ed?EDK.indexOf(ed):EI();return (full?(p.pre||''):'')+(p.n[i]||p.n[2]||p.n[0])};
const fullOf=id=>{const p=now(id);return (p.f&&(p.f[EI()]||p.f[0]))||nameOf(id,1)};
const btn=(id,txt)=>`<button class="nm" data-a="person" data-id="${id}">${esc(txt)}</button>`;
/* a name's a button, and a browser will happily start the next line with the comma that comes after one */
const TAIL=/^(?:’\p{L}{1,2}(?!\p{L}))?[.,;:!?”’)…]*/u,GLUE=/([“(]?)(<button class="nm"[^>]*>[^<]{1,26}<\/button>)((?:’\p{L}{1,2}(?!\p{L}))?[.,;:!?”’)…]*)/gu,glue=h=>h.replace(GLUE,(m,a,b,c)=>a||c?`<span class="nb">${m}</span>`:m);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* a name that begins small (“the baby”, “de Beausset”) gets its capital at the start of a sentence */
const OPENS=/(?:<(?:p|li|d[dt]|t[dh]|h\d|figcaption)\b[^>]*>|[.!?][”’)]*\s)(?:<[^>]+>|[“(])*$/,STARTS=/^(?:<[^>]+>|[“(])*$/,opens=(z,i)=>i<90&&STARTS.test(z.slice(0,i))||OPENS.test(z.slice(Math.max(0,i-90),i));
const T=(s,flat)=>glue(String(s).replace(/\{(P:|=)?(\w+)(?:@(\w+))?\}/g,(m,k,id,ed,i,z)=>{let t=nameOf(id,k==='P:',ed);if(opens(z,i))t=cap(t);return flat||k==='='?esc(t):btn(id,t)}).replace(/@(\w+)(?=")/g,(m,k)=>IMG[k]?src(k):m));
const bare=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
/* two people can share a name (there are two Dunyashas, and a boy and a bear called Mishka): SAME keeps them all, and whoIs picks the one who's in that day's chapter */
const LOOK=new Map(),SAME=new Map(),put=(t,id)=>{const o=LOOK.get(t);if(o&&o!==id)SAME.set(t,[...new Set([...(SAME.get(t)||[o]),id])]);LOOK.set(t,id)},SKIPBARE=new Set(['marya','aunt','oldprince','vicomte','mishka']);
for(const id in P){const p=P[id],add=t=>{if(t){put(t,id);put(bare(t),id)}};
  p.n.forEach(n=>{if(!SKIPBARE.has(id)&&n)add(n);if(p.pre&&n)add(p.pre+n)});
  (p.f||[]).forEach(add);for(const g of p.grow||[]){g[1].n.forEach(add);g[1].f.forEach(add)}p.al.forEach(a=>{if(/^[A-Z]/.test(a[0])&&!/[ ,]/.test(a[0])&&!['Marie','Masha'].includes(a[0]))add(a[0])});}
['the little princess','The little princess','little princess'].forEach(t=>put(t,'lise'));
['Bruin','Míshka','Mishka','The bear','the bear','THE BEAR'].forEach(t=>put(t,'mishka'));
['the vicomte','The vicomte','Vicomte','the viscount','Mortemart','le Vicomte de Mortemart'].forEach(t=>put(t,'vicomte'));
['Morio','the abbé','the abbé’s'].forEach(t=>put(t,'morio'));['the aunt','The aunt','my aunt','her aunt','old aunt','ma tante'].forEach(t=>put(t,'aunt'));
const REAL=new Map(Object.entries({'Duc d’Enghien':'enghien','the duke':'enghien','Duke of Enghien':'enghien','Monsieur Buonaparte':'napoleon','Buonaparte':'napoleon','Buonapartes':'napoleon','Bonaparte':'napoleon','Napoleon':'napoleon','Emperor Alexander':'alexander','Dowager Empress Márya Fëdorovna':'alexander','Empress Márya Fëdorovna':'alexander','Dowager Empress':'alexander','Novosíltsev':'road','Genoa and Lucca':'road','Malta':'road'}));
const APPX={'Vasíli Dmítrich':'denisov','Vasíli Fëdorovich':'denisov','young Bolkónski':'andrey','that Bolkónski':'andrey','Liza Meinen':'lise','little Princess Bolkónskaya':'lise','young Princess Bolkónskaya':'lise','Monsieur Pierre':'pierre','Pétrusha':'pierre','Mlle. Schérer':'anna','Annette Schérer':'anna','Annette':'anna','General Koutouzoff':'kutuzov','Princess Drubetskáya':'annamikh','Princess Anna Mikháylovna':'annamikh','Le charmant Hippolyte':'ippolit','Hélène':'elen','Borénka':'boris','Kiríl Vladímirovich':'bezukhov','Count Kiríl Vladímirovich':'bezukhov','Kiríl Vladímirovich Bezúkhov':'bezukhov','Basile':'vasili','the Englishman':'stevens','The Englishman':'stevens','Princess Márya Bolkónskaya':'marya','well-known Prince Bolkónski':'oldprince'};
const rx=keys=>new RegExp('(^|[^\\p{L}’])('+keys.slice().sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}])','gu');
const whoIs=(t,d)=>{if(d>=348&&/^Nik[oó]lenka$/.test(t))return 'littlen';const c=SAME.get(t);if(!c)return LOOK.get(t);const w=(WHODAY[d]||'').split(' ');return c.find(i=>w.includes(i))||c.filter(i=>P[i].d<=d).pop()||c[0]};
const RTALK=rx([...LOOK.keys()]);
const linkTalk=s=>glue(esc(s).replace(RTALK,(m,pre,n)=>pre+btn(whoIs(n,S.day),n)));
/* the Epilogue's children have their aunts' and uncles' names, and Princess Marya has become a countess */
const MARYAS=[336,342,343,344,345,346,347,348,349,350,351,352],
 NTH={345:['Natásha',4,8,'littlenat'],352:['Nikólenka',1,1,'nikolai']};
function linkBook(root,d){
  const map=new Map(LOOK),cast=(WHODAY[d]||'').split(' ');for(const t of SAME.keys())map.set(t,whoIs(t,d));for(const k in APPX)map.set(k,APPX[k]);
  for(const [t,id] of [...map])if(P[id]&&(P[id].d>d+60||P[id].cast)&&!cast.includes(id))map.delete(t);  /* a namesake who turns up months later, or “the corporal”, who could be any corporal */
  if([4,8].includes(d))map.set('Bolkónski','andrey');if(d===9){map.set('Kurágin','anatole');map.set('Anatole Kurágin','anatole')}
  map.delete('the bear');map.delete('The bear');if(d===298)map.delete('Karp');  /* a different Karp */
  if(MARYAS.includes(d)){map.set('Márya','marya');map.set('Countess Márya','marya');if(d===345){map.set('Másha','marya');map.set('Marie','marya')}}if(d>=348)map.set('Nikólenka Bolkónski','littlen').set('Nikólenka','littlen');if(d===352)map.set('Mítenka','mitya');const nth=NTH[d],cnt={};
  const re=rx([...map.keys(),...REAL.keys()]),seen=new Set(),tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];
  while(tw.nextNode())if(!tw.currentNode.parentElement.closest('button'))list.push(tw.currentNode);
  for(const n of list){const s=n.nodeValue;re.lastIndex=0;if(!re.test(s))continue;re.lastIndex=0;const f=document.createDocumentFragment();let last=0,m;
    while(m=re.exec(s)){const at=m.index+m[1].length,nm=m[2];if(/Márya$/.test(nm)&&/^ \p{Lu}\p{L}+vna/u.test(s.slice(at+nm.length)))continue;cnt[nm]=(cnt[nm]||0)+1;let head=s.slice(last,at),q='';if(nm.length<27&&/[“(‘]$/.test(head)){q=head.slice(-1);head=head.slice(0,-1)}f.append(head);const b=document.createElement('button');b.className='nm';const id=nth&&nm===nth[0]&&cnt[nm]>=nth[1]&&cnt[nm]<=nth[2]?nth[3]:map.get(nm);
      if(id){b.dataset.a='person';b.dataset.id=id}else{b.dataset.a='peek';b.dataset.id=REAL.get(nm)}
      const key=id||REAL.get(nm);if(!seen.has(key)){seen.add(key);b.classList.add('first')}b.textContent=nm;last=at+nm.length;const tail=nm.length<27?TAIL.exec(s.slice(last))[0]:'';if(q||tail){const g=document.createElement('span');g.className='nb';g.append(q,b,tail);f.append(g);last+=tail.length}else f.append(b)}
    f.append(s.slice(last));n.replaceWith(f)}
}

/* ---------- where a day falls in your edition ---------- */
const kind=()=>{const n=ED[S.ed].num;return n==='app'?'app':n===365||(n===0&&S.chap===28)?365:361};
function loc(d){
  const [pi,c]=PLAN[d-1],[v,p]=PARTS[pi],k=kind(),ep=v===5;
  let place=ep?`Epilogue, Part ${NUM[p]}`:`${['oxford','signet','edmonds'].includes(S.ed)?'Book '+NUM[v]:VT[v]}, Part ${NUM[p]}`;
  if(k===365||S.ed==='garnett')place=ep?(k===365?(p===1?'First Epilogue':'Second Epilogue'):`Epilogue, Part ${NUM[p]}`):`${k===365?'Book':'Part'} ${NUM[pi+1]}`;
  if(k==='app'||k===365)return{place,ch:`Chapter ${c}`,how:''};
  if(pi===0){if(d<=10)return{place,ch:DAY[d].l[0],how:DAY[d].l[1]};return{place,ch:`Chapter ${c-3}`,how:''}}
  return{place,ch:`Chapter ${c}`,how:''};
}

/* ---------- pieces ---------- */
const av=(w)=>`<span class="av" style="background:${WHO[w].c}" aria-hidden="true">${WHO[w].n[0]}</span>`;
const obj=(id,un)=>`<span class="obj${un?' un':''}">${icon(P[id].ic)}</span>`;
const thumb=k=>{const p=PG[k],q=p.pic||(SHOW[k]&&[].concat(SHOW[k][0])[0]);return q&&PIC[q]?`<img class="th" src="${src(q)}" alt="">`:p.ic?`<span class="obj">${icon(p.ic)}</span>`:`<span class="obj"><span class="letters">${{names:'И Б',englishes:'Aa'}[k]||'Aa'}</span></span>`};
const pgMin=k=>Math.max(2,Math.round((JSON.stringify(PG[k].b).replace(/<[^>]+>/g,' ').split(/\s+/).length+40)/110));
const lecMin=l=>Math.max(3,Math.round(JSON.stringify(l.b).replace(/<[^>]+>/g,' ').split(/\s+/).length/130));
const row=k=>`<a class="row" href="#page-${k}">${thumb(k)}<span><b>${T(PG[k].t,1)}</b><span class="note">${KIND[PG[k].k]}, ${pgMin(k)} min</span></span></a>`;
const lrow=l=>`<a class="row" href="#${l.id}"><img class="th" src="${src(l.pic)}" alt=""><span><b>${T(l.t,1)}</b><span class="note">Sunday, ${l.date}. ${lecMin(l)} min</span></span></a>`;
const you=`<a class="me" href="#you" aria-label="You: edition, groups and settings">You</a>`;
/* every page that isn't one of the four tabs gets this instead, and it stays put while you scroll: one step back on the left, all the way out on the right */
const CROSS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/></svg>';
const placeName=h=>{const m=h.match(/^(day|read)-(\d+)$/),k=h.slice(5);if(m)return m[1]==='read'?'the chapter':+m[2]===S.day?'today':`Day ${m[2]}`;
  if(h.startsWith('who-')&&P[h.slice(4)])return cap(nameOf(h.slice(4),1));if(h.startsWith('page-')&&PG[k]){const t=T(PG[k].t,1);return t.length<27?t:'the last page'}
  return h.startsWith('lecture-')?'the lecture':{talk:'Talk',explore:'Explore',plan:'Plan',thread:'your thread',letter:'your letter',you:'your page'}[h]||'today'};
const lbar=()=>`<div class="lbar"><div class="wrap"><button class="lb" data-a="out1"><span aria-hidden="true">‹</span><span>Back to ${placeName(NAV.n?NAV.l[NAV.n-1].h:above(hNow()))}</span></button><button class="xb" data-a="out" aria-label="Close">${CROSS}</button></div></div>`;
const bar=(l)=>`<div class="bar wrap${l?'':' plain'}"><a class="brand" href="#today">War and Peace, 2027</a>${l?`<span class="when">${l}</span>`:''}${you}</div>`;
function hero(d,o={}){
  const a=DAY[d],w=WALL[d]||[],v=volOf(d),[p,c]=PLAN[d-1],pl=v===5?`Epilogue, Part ${NUM[PARTS[p][1]]}`:`${VT[v]}, Part ${NUM[PARTS[p][1]]}`;
  return `${o.out?lbar():''}<section class="wall v${v}">${o.out?`<div class="wrap kick"><p>${o.when}</p></div>`:bar(o.when||long(d))}<div class="hero2">${w.length?wallrow(w,1):''}<div class="wrap head"><div class="num${d>99?' w3':d>9?' w2':''}"><span class="vh">Day </span>${d}</div><div class="txt"><h1>${a?T(a.t,1):`Day ${d}`}</h1><p class="sub">${pl}</p></div></div></div></section>`;
}
const label=(k,extra)=>{const p=PIC[k],n=extra||p.n;return `<b>${p.a||'Tolstoy Museum'}</b>${T(p.t,1)}${n?`<span class="say2">${T(n,1)}</span>`:''}`};
const fig=(k,extra,big)=>{const p=PIC[k],d=DIM[k]||[1,1];return `<figure class="work${p.p?' print':''}" style="--r:${(d[0]/d[1]).toFixed(3)}"><button data-a="look" data-k="${k}"${extra?` data-n="${esc(extra)}"`:''} aria-label="Look closer: ${esc(T(p.t,1))}"><img src="${src(k)}" alt="${esc(T(p.t,1))}"${big?'':' loading="lazy"'}></button><figcaption>${label(k,extra)}</figcaption></figure>`};
const then=d=>AFTER[d]?`<div class="then">${AFTER[d].map(x=>Array.isArray(x)?fig(x[0],x[1]):fig(x)).join('')}</div>`:'';
const wallrow=(list,big)=>`<div class="walk" data-n="${list.length}"><div class="works" tabindex="0" role="group" aria-label="${plural(list.length,'picture')}">${list.map((x,i)=>Array.isArray(x)?fig(x[0],x[1],big&&!i):fig(x,'',big&&!i)).join('')}</div>${list.length>1?`<div class="steps2"><button data-a="walk" data-n="-1" aria-label="Previous picture">‹</button><span class="count">1 of ${list.length}</span><button data-a="walk" data-n="1" aria-label="Next picture">›</button></div>`:''}</div>`;
const tomb=c=>`<figcaption class="tomb"><b>${c[0]}</b>${T(c[1],1)}${c[2]?`<br>${T(c[2],1)}`:''}</figcaption>`;
const whoRow=d=>WHODAY[d]?`<div><h3>In this chapter</h3><div class="who" style="margin-top:.7rem">${WHODAY[d].split(' ').map(id=>`<button data-a="person" data-id="${id}">${obj(id)}${esc(cap(nameOf(id,1)))}</button>`).join('')}</div></div>`:'';

/* recordings: LibriVox, read by Mark Nelson, one file per chapter of the Maude translation */
const mp3=(v,n)=>AUD.u[v].replace(/%0(\d)d/,(m,w)=>String(n).padStart(+w,'0'));
const listen=d=>{const e=AUD.d[d-1];if(!e)return '';const m=Math.round((e[2]+(e[4]||0))/60),one=(n,t)=>`<a class="link" href="${mp3(e[0],n)}" target="_blank" rel="noopener">${t}</a>`;return `<p>${one(e[1],`Listen to Day ${d}, ${m} min`)}${e[3]?` and ${one(e[3],'its last page')}`:''} <span class="note">Read by Mark Nelson for LibriVox</span></p>`};
/* reading block */
function readBlock(d){
  const L=loc(d),own=S.ed!=='app',m=mins(d),done=isRead(d),t=LIVE||TEXT[d];
  const where=own?`<div class="where"><b>${L.ch}</b>${L.place}. ${ED[S.ed].s}${L.how?`<br>${T(L.how,1)}`:''}</div>`:`<div class="where"><b>${L.ch}</b>${L.place}</div>`;
  const openw=own&&d<=S.day+7?`<p class="note">In this app’s translation it starts: ${esc(PLAN[d-1][3])}…</p>`:'';
  if(done)return `<div class="stack-s">${where}<div class="btns"><span class="note">${S.recap.includes(d)&&!S.read.includes(d)?'You read the recap.':'You’ve read this.'}</span>${t?`<a class="link" href="#read-${d}">Open the text</a>`:''}<button class="link" data-a="unread" data-d="${d}">Mark as not read</button></div>${LIVE?playRow(d):''}</div>`;
  const hear=LIVE?playRow(d):listen(d);
  const read=t?`<a class="btn${own?'':' go'}" href="#read-${d}">Read it here, ${m} min</a>`:'',mark=`<button class="btn${own?' go':''}" data-a="read" data-d="${d}">I’ve read it</button>`;
  return `<div class="stack">${where}<div class="btns">${own?mark+read:read+mark}</div>${openw}${hear}${t?'':'<p class="note">The text for this day will be here in the finished app.</p>'}</div>`;
}

/* conversation */
const theirs=(g,d)=>LIVE?Object.values(S.posts).filter(m=>m.d===d&&m.g.includes(g)):TALK.map((m,i)=>({i,g:m[0],d:m[1],w:m[2],t:m[3],x:m[4],r:m[5]||{}})).filter(m=>m.g===g&&m.d===d&&!(S.preset==='day1'&&m.t.includes('pm')));
const clock=t=>{const m=t.match(/(\d+):(\d+) (am|pm)/);return m?((+m[1]%12)+(m[3]==='pm'?12:0))*60+ +m[2]:9e9};
const cnt=(r,skip)=>{const o={};for(const e in r||{}){const n=r[e].filter(w=>w!==skip).length;if(n)o[e]=n}return o};
const when=(t,d)=>{const z=new Date(t),h=z.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).toLowerCase(),n=Math.round((Date.UTC(z.getFullYear(),z.getMonth(),z.getDate())-D0)/864e5)+1;return n===d?h:`${z.toLocaleDateString('en-US',{month:'short',day:'numeric'})}, ${h}`};
function msgs(g,d){
  if(LIVE)return theirs(g,d).filter(m=>m.x!=null&&WHO[m.w]).map(m=>({key:'p'+m.id,w:m.w,x:m.x,t:when(m.t,d),k:m.t,r:cnt(m.r,S.me)})).concat(S.mine.filter(m=>m.d===d&&m.g.includes(g)).map(m=>({mine:1,id:m.id,x:m.x,t:when(m.ts,d),g:m.g,k:m.ts,r:cnt(S.rxon[m.id])}))).sort((p,q)=>p.k-q.k);
  const a=theirs(g,d).map(m=>({...m,k:clock(m.t)})),b=S.mine.filter(m=>m.d===d&&m.g.includes(g)).map(m=>({mine:1,id:m.id,x:m.x,t:m.t,g:m.g,k:m.typed?1e4+m.id/1e13:clock(m.t),r:{}})),c=S.late.filter(m=>m.d===d&&m.g===g).map(m=>({...m,k:1e4+m.id/1e13,r:m.r||{}}));
  return a.concat(b,c).sort((p,q)=>p.k-q.k);
}
/* a message is new if somebody else wrote it, on a day you've opened, since you'd last seen them all. S.talk is that time, and it travels with you; S.seen is only this device, until there's nothing left to see */
const FRESH=new Set(),isNew=m=>m.x!=null&&m.t>(S.talk||0)&&!S.seen[m.id]&&!!S.done[m.d]&&!!WHO[m.w]&&m.g.some(g=>GROUP[g]);
const news=g=>LIVE?Object.values(S.posts).filter(m=>isNew(m)&&(!g||m.g.includes(g))):[],DOT='<i class="dot"></i>';
function dot(){const a=$('#tabs a[href="#talk"]'),n=news().length;if(a)a.innerHTML=`Talk${n?`${DOT}<span class="vh">, ${plural(n,'new message')}</span>`:''}`}
let eye=null,settle=0;
function watch(){
  if(eye)eye.disconnect();const a=$$('.msg[data-n]');if(!a.length||!window.IntersectionObserver)return;
  eye=new IntersectionObserver(z=>{let hit=false;for(const e of z)if(e.isIntersecting&&!document.hidden){const n=e.target.dataset.n;hit=true;S.seen[n]=1;FRESH.add(n);eye.unobserve(e.target)}if(hit){clearTimeout(settle);settle=setTimeout(caughtUp,500)}},{threshold:.4});
  a.forEach(e=>eye.observe(e));
}
function caughtUp(){
  const up=!needFull&&Object.keys(S.seen).length>0&&!news().length;
  if(up){S.talk=Object.values(S.posts).reduce((n,m)=>Math.max(n,m.t||0),S.talk||0);S.seen={}}
  dot();up?save():keepLocal();
}
const RX=['❤️','😂','🤔','😮'];
/* “New” only means something next to a message that isn't: one you've seen, or one of yours that came first */
function bubbles(a,g,d){
  const nw=m=>LIVE&&m.key?FRESH.has(m.key.slice(1))||isNew(S.posts[m.key.slice(1)]):false,me=Math.min(...a.filter(m=>m.mine).map(m=>m.k)),old=a.some(m=>!m.mine&&!nw(m));
  return a.map(m=>bubble(m,g,d,nw(m)&&(old||m.k>me))).join('');
}
function bubble(m,g,d,nw){
  const key=m.key||(m.mine?'m'+m.id:m.i!=null?'t'+m.i:'l'+m.id),my=S.rx[key];
  const r=RX.map(e=>[e,(m.r[e]||0)+(my===e?1:0)]).filter(z=>z[1]);
  const other=m.mine&&m.g.length>1?` Also in ${m.g.filter(z=>z!==g&&GROUP[z]).map(z=>GROUP[z].n).join(', ')}`:'';
  return `<div class="msg${m.mine?' mine':''}"${LIVE&&m.key&&isNew(S.posts[m.key.slice(1)])?` data-n="${m.key.slice(1)}"`:''}>${m.mine?'':av(m.w)}<div><p class="by">${m.mine?'You':WHO[m.w].n}<span>${m.t}${other}</span>${nw?'<b class="nw">New</b>':''}</p><div class="bub">${linkTalk(m.x)}</div><div class="rx">${r.map(z=>`<button class="${my===z[0]?'on':''}" data-a="rx" data-k="${key}" data-e="${z[0]}" aria-label="${z[0]} ${z[1]}">${z[0]} ${z[1]}</button>`).join('')}${m.mine?`<button data-a="edit" data-id="${m.id}">Edit</button><button data-a="del" data-id="${m.id}">Delete</button>`:`<button data-a="rxopen" data-k="${key}" aria-label="React to ${WHO[m.w].n}">React</button>`}</div></div></div>`;
}
/* on a day, each group says how many messages it has, in words on a line of its own: "Family 2" reads like a group called Family 2 */
const count=n=>n?plural(n,'message'):'None yet';
const seg=(d)=>GK().length<2?'':`<div class="seg${d?' told':''}" role="tablist" aria-label="Group">${Object.keys(GROUP).map(g=>`<button role="tab" aria-selected="${S.g===g}" data-a="group" data-g="${g}">${GROUP[g].n}${d?` <small>${count(msgs(g,d).length)}</small>`:g!==S.g&&news(g).length?DOT:''}</button>`).join('')}</div>`;
function convo(d){
  const g=S.g,a=msgs(g,d),notes=S.mine.filter(m=>m.d===d&&m.g[0]==='me');
  return `<div class="stack-l" id="conv"><div class="stack"><div class="btns" style="justify-content:space-between"><h2>Conversation</h2>${seg(d)}</div>
    <div class="msgs" id="msgs">${a.length?bubbles(a,g,d):`<p class="note">Nobody in ${GROUP[g].n} has written about Day ${d} yet. You can go first.</p>`}<p class="typing" id="typing" hidden></p></div>
    <form class="say" data-a="say" data-d="${d}"><label class="vh" for="say">Message ${GROUP[g].n}</label><input id="say" autocomplete="off" placeholder="Message ${GROUP[g].n}"><button class="btn go">Send</button></form></div>
    ${notes.length?`<div class="stack-s"><h3>Your private notes</h3>${notes.map(m=>`<p class="quote">${linkTalk(m.x)}</p>`).join('')}</div>`:''}</div>`;
}
/* an answer or a letter you haven’t finished is still there if the phone reloads the page */
const DRAFT=(()=>{try{return JSON.parse(localStorage.getItem(KEY+'-draft')||'{}')||{}}catch(e){return {}}})();
function keepDraft(){try{localStorage.setItem(KEY+'-draft',JSON.stringify(DRAFT))}catch(e){}}
function ask(d){
  const q=d>N?LASTQ:DAY[d]&&DAY[d].q,dr=DRAFT[d]||'';
  const n=g=>theirs(g,d).length;
  const label=S.share[0]==='me'?'Keep it to yourself':`Post to ${andList(S.share.map(g=>GROUP[g].n))}`;
  const say=GK().filter(n).map((g,i)=>`${i?n(g):plural(n(g),'message')} in ${GROUP[g].n}`).join(', ');
  return `<div class="stack"><p class="q">${q?T(q):'The question for this day isn’t written yet. What did you think?'}</p>
    <label class="vh" for="ans">Your answer</label><textarea id="ans" data-d="${d}" placeholder="A sentence is plenty.">${esc(dr)}</textarea>
    <div class="chips" role="group" aria-label="Who sees it">${Object.keys(GROUP).map(g=>`<button class="chip" data-a="share" data-g="${g}" aria-pressed="${S.share.includes(g)}">${GROUP[g].n}</button>`).join('')}<button class="chip" data-a="share" data-g="me" aria-pressed="${S.share[0]==='me'}">Only me</button></div>
    <div class="btns"><button class="btn go" data-a="post" data-d="${d}" id="postbtn"${dr.trim()?'':' disabled'}>${label}</button><button class="btn" data-a="skip" data-d="${d}">Skip today</button></div>
    <div class="locked"><span class="faces">${faces().map(av).join('')}</span><span>${say?`${say}. Post or skip to see ${GK().reduce((t,g)=>t+n(g),0)===1?'it':'them'}.`:'You’d be the first to write today.'}</span></div></div>`;
}

/* thread, lecture, further reading */
function threadCard(d){
  if(!S.thread)return `<div class="stack-s"><h2>Pick a thread</h2><p>One person or idea to watch for all year. You get a line about it on the days it turns up, and one question at the end of each month.</p><a class="btn" href="#thread">See the threads</a></div>`;
  const t=THREAD[S.thread],n=t.n[d],mine=S.lines.filter(l=>l.d===d);
  if(!isRead(d))return n?`<div class="stack-s"><h2>Your thread: ${T(t.t,1)}</h2><p>It turns up in this chapter. The note is waiting for you afterwards.</p></div>`:'';
  return `<div class="stack-s"><h2>Your thread: ${T(t.t,1)}</h2><p>${n?T(n):DAY[d]?'Quiet today.':'The note for this day isn’t written yet.'}</p>${mine.map(l=>`<p class="quote">${linkTalk(l.x)}</p>`).join('')}<div class="btns"><button class="link" data-a="addline" data-d="${d}">Add a line of your own</button><a class="link" href="#thread">Open your thread</a></div></div>`;
}
const further=d=>{const g=DAY[d]&&DAY[d].g;return g?`<div class="stack-s"><h2>If you have a few more minutes</h2><div class="rows">${g.map(k=>PG[k]?row(k):'').join('')}</div></div>`:''};
const lecOf=d=>LEC.find(l=>l.at===d);
const lecCard=l=>`<div class="stack-s"><h2>Sunday lecture</h2><p>${T(l.s,1)}</p>${top()<l.at-1?`<p class="note">It talks about everything up to Day ${l.at-1}, so you may want to catch up first.</p>`:''}<div class="rows">${lrow(l)}</div></div>`;
function letterCard(){
  if(S.letter)return `<div class="stack-s"><h2>Your letter is sealed</h2><p>It opens on December 31.</p><button class="link" data-a="unseal">Break the seal and start again</button></div>`;
  return `<div class="stack-s"><h2>Write to yourself</h2><p>A few lines about what you expect from this book, and from this year. You’ll get them back on December 31.</p><a class="btn" href="#letter">Write the letter</a></div>`;
}

/* catch up */
function catchUp(full){
  const a=due();if(!a.length)return '';
  const m=sumMin(a),back=a.filter(d=>d!==S.day),bm=back.length?sumMin(back):0,days=Math.max(1,Math.ceil(bm/S.extra)),end=S.day+days-1,first=a[0];
  const steps=a.length<=5?`<div class="steps">${a.map((d,i)=>`<button class="${i?'':'next'}" data-a="goday" data-d="${d}"><b>Day ${d}</b><span>${mins(d)} min${d===S.day?', today':''}</span></button>`).join('')}</div>`:'';
  return `<div class="stack"><p class="big">Pick up at Day ${first}</p><p class="lead">${plural(a.length,'chapter')}, about ${hm(m)}, and you’re level with everyone.</p>${steps}
    ${full&&back.length?`<div class="stack-s"><h3>Or spread it out</h3><div class="chips" role="group" aria-label="Extra minutes a day">${[5,10,15,20].map(e=>`<button class="chip" data-a="extra" data-e="${e}" aria-pressed="${S.extra===e}">${e} min</button>`).join('')}</div><p>With ${S.extra} extra minutes a day you’ll be caught up ${end<=S.day?'today':`on ${long(Math.min(end,365))}`}.</p></div>`:''}
    <div class="btns">${full?'':`<a class="link" href="#plan">Spread it out</a>`}<button class="link" data-a="recaps">Read the short version instead</button></div></div>`;
}

/* ---------- views ---------- */
const paper=(...a)=>a.filter(Boolean).map(h=>`<section class="paper"><div class="wrap">${h}</div></section>`).join('');
function dayView(d,today){
  if(d>N)return lastDay();
  const a=DAY[d],r=isRead(d),dn=S.done[d],lec=lecOf(d),miss=due(),late=today&&miss.length>1;
  const when=d===S.day?long(d):d<S.day?`Day ${d}, ${short(d)}`:`Day ${d}, coming ${short(d)}`;
  const intro=`<div class="stack-l col">${a&&!r?`<p class="lead">${T(a.b)}</p>`:''}${readBlock(d)}${r?'':whoRow(d)}</div>`;
  const after=r?(dn?(a?`<div class="two"><div class="stack-l"><div class="stack-s"><h2>After you’ve read</h2><p class="lead">${T(a.a)}</p>${then(d)}</div>${whoRow(d)}</div><div>${convo(d)}</div></div>`:convo(d)):`<div class="two"><div class="stack-s"><h2>After you’ve read</h2><p class="lead">${a?T(a.a):'The note for this day isn’t written yet.'}</p>${then(d)}</div><div>${ask(d)}</div></div>`):`<div class="locked"><span class="faces">${faces().map(av).join('')}</span><span>${(()=>{const n=new Set(GK().flatMap(g=>theirs(g,d).map(m=>LIVE?m.id:m.g+m.i))).size;return n?`${plural(n,'message')} waiting for you after the chapter.`:'The conversation opens after you’ve read.'})()}</span></div>`;
  const nx=d<S.day&&r&&dn&&due()[0]?`<div class="btns"><button class="btn go" data-a="goday" data-d="${due()[0]}">Next up: Day ${due()[0]}, ${mins(due()[0])} min</button></div>`:'';
  return hero(d,{when,out:/^day-/.test(hNow())})+(LIVE&&today?paper(readyCard()):'')+(late?paper(catchUp(false)):'')+paper(intro)+`<div id="after"></div>`+paper(nx?after+`<div style="margin-top:1.75rem">${nx}</div>`:after)+
    paper(lec?`<div class="col">${lecCard(lec)}</div>`:'',d===1?`<div class="two">${letterCard()}${threadCard(d)||'<div></div>'}</div>`:threadCard(d)?`<div class="col">${threadCard(d)}</div>`:'',r&&further(d)?`<div class="col">${further(d)}</div>`:'',r&&d===N?`<div class="stack-s col"><h2>${S.day>N?'There’s one more page':'Come back tomorrow'}</h2><p>${S.day>N?'':'There’s no chapter. '}There’s one last question${S.letter?', and your letter opens':''}.</p>${S.day>N?'<div class="btns"><a class="btn go" href="#today">Go to the last day</a></div>':''}</div>`:'');
}
function talkView(){
  const g=S.g,G=GROUP[g];let h='';if(!G)return `<section class="wall v${volOf(S.day)}">${bar('')}<div class="wrap" style="padding-block:.4rem 1.6rem"><h1 class="big">Talk</h1><p>You aren’t in a group yet.</p></div></section>`;
  const hi=Math.min(S.day,LIVE?365:10),lo=LIVE?Math.max(1,hi-back+1):1;
  for(let d=hi;d>=lo;d--){
    const n=msgs(g,d).length,been=d>N||isRead(d),open=been&&S.done[d];
    h+=`<section class="paper"><div class="wrap"><div class="stack col"><div class="btns" style="justify-content:space-between;flex-wrap:nowrap;align-items:baseline"><h2><a href="#day-${d}" style="color:inherit;text-decoration:none">Day ${d}${DAY[d]?`. ${T(DAY[d].t,1)}`:d>N?'. No chapter today':''}</a></h2><span class="note" style="white-space:nowrap">${mini(d)}</span></div>
      ${open?`<div class="msgs">${bubbles(msgs(g,d),g,d)||'<p class="note">Nothing here yet.</p>'}</div><form class="say" data-a="say" data-d="${d}"><label class="vh" for="say${d}">Message ${G.n} about Day ${d}</label><input id="say${d}" autocomplete="off" placeholder="Message ${G.n}"><button class="btn go">Send</button></form>`:`<div class="locked"><span class="faces">${G.m.slice(0,3).map(av).join('')}</span><span>${LIVE&&!theirs(g,d).length?`Nobody has written yet. ${been?'Post or skip':'Read the chapter'} to join in.`:`${plural(LIVE?theirs(g,d).length:n,'message')}. ${been?'Post or skip':'Read the chapter'} to open ${(LIVE?theirs(g,d).length:n)===1?'it':'them'}.`}</span></div><div class="btns"><button class="btn" data-a="goday" data-d="${d}">Go to Day ${d}</button></div>`}</div></div></section>`}
  if(lo>1)h+=`<section class="paper"><div class="wrap"><button class="btn" data-a="older">Show earlier days</button></div></section>`;
  const rd=Math.min(G.m.length,theirs(g,hi).reduce((s,m)=>s.add(m.w),new Set).size);
  return `<section class="wall v${volOf(S.day)}">${bar('')}<div class="wrap" style="padding-block:.4rem 1.6rem"><div class="stack-s"><h1 class="big">${G.n}</h1><p>${G.m.length?`${G.m.map(w=>WHO[w].n).join(', ')} and you. ${rd?`${rd} of ${G.m.length} ${rd===1?'has':'have'} written today.`:'Nobody else has written today yet.'}`:'Just you so far.'}</p></div></div></section>${paper(seg()+newLine(g))}${h}`;
}
/* where the new ones are: they can be on a day that's a long way down the page */
function newLine(g){const a=[...new Set(news(g).map(m=>m.d))].sort((x,y)=>y-x);return a.length?`<p class="newline">New since you last looked: ${a.slice(0,5).map(d=>`<button class="link" data-a="newday" data-d="${d}">Day ${d}</button>`).join(', ')}${a.length>5?`, and ${plural(a.length-5,'more day')}`:''}</p>`:''}
let QS='',back=7;
function exploreView(){
  const seen=Math.max(top(),0),ids=Object.keys(P).filter(id=>id!=='aunt'),met=ids.filter(id=>P[id].d<=Math.max(seen,1)&&(P[id].d<=seen||S.day>=1&&P[id].d<=seen));
  const pages=Object.keys(PG).filter(k=>PG[k].d<=Math.max(seen,1)),lecs=LEC.filter(l=>l.at<=Math.min(S.day,seen+1));
  const qs=bare(QS.trim().toLowerCase());
  const hitP=id=>{const p=P[id];return [...now(id).n,...(p.f||[]),...p.al.map(a=>a[0]),p.ru].some(x=>x&&bare(x.toLowerCase()).includes(qs)||x&&x.toLowerCase().includes(QS.trim().toLowerCase()))},hitG=k=>bare((T(PG[k].t,1)+' '+T(PG[k].s,1)).toLowerCase()).includes(qs);
  const pp=qs?met.filter(hitP):met,gg=qs?pages.filter(hitG):pages,ll=qs?lecs.filter(l=>bare((l.t+l.s).toLowerCase()).includes(qs)):lecs;
  const by=k=>gg.filter(x=>PG[x].k===k);
  const fold=(h,a,f)=>{const n=!qs&&a.length>6?4:a.length,z=n<a.length?a.slice().reverse():a;return a.length?`<div class="stack-s"><h2>${h}</h2><div class="rows pair">${z.slice(0,n).map(f).join('')}</div>${n<a.length?`<details class="clan"><summary>All ${a.length}, from the start</summary><div class="rows pair">${a.map(f).join('')}</div></details>`:''}</div>`:''};
  const sec=(k)=>fold(k==='people'?'Real people':KIND[k],by(k).sort((x,y)=>PG[x].d-PG[y].d),row);
  const tile=id=>`<button data-a="person" data-id="${id}">${obj(id,P[id].ic==='frame')}${esc(cap(nameOf(id,1)))}</button>`,grid=a=>`<div class="grid">${a.map(tile).join('')}</div>`;
  const late=[...new Set([4,3,2,1,0].flatMap(i=>(WHODAY[seen-i]||'').split(' ')).reverse())].filter(id=>pp.includes(id)).slice(0,9),left=new Set(pp);
  const clans=[...CLAN.map(([h,s])=>[h,s.split(' ').filter(id=>left.delete(id))]),['Everyone else',[]]];clans[clans.length-1][1]=[...left];
  const people=qs||pp.length<16?`<div class="stack"><h2>People you’ve met</h2>${grid(pp)}${qs?'':'<p class="note">Each person is shown by something Tolstoy gives them. More arrive as you read.</p>'}</div>`:`<div class="stack"><h2>In the last few chapters</h2>${grid(late)}</div><div class="stack-s" style="margin-top:2rem"><h2>Everyone you’ve met</h2><div>${clans.filter(c=>c[1].length).map(([h,a])=>`<details class="clan"><summary>${T(h,1)} <span>${a.length}</span></summary>${grid(a)}</details>`).join('')}</div><p class="note">Each person is shown by something Tolstoy gives them. More arrive as you read.</p></div>`;
  return `<div id="ex">${paper(pp.length?people:'',
    fold('Sunday lectures',ll,lrow),sec('history'),sec('place'),sec('life'),sec('book'),sec('people'),
    !(pp.length+gg.length+ll.length)?`<p>${qs?`Nothing on view matches “${esc(QS)}”. People appear here once you’ve met them.`:'The people appear here once you’ve read the first chapter.'}</p>`:'')}</div>`;
}
const exploreShell=()=>`<section class="wall v${volOf(S.day)}">${bar('')}<div class="wrap" style="padding-block:.4rem 1.6rem"><h1 class="big">Look something up</h1></div></section>${paper(`<label class="vh" for="find">Search people, events and ideas</label><input class="search" id="find" type="search" value="${esc(QS)}" placeholder="Try Andrew, Andrei or Andrey" autocomplete="off">`)}<div id="exwrap">${exploreView()}</div>`;

function wing(v){
  const ps=PARTS.map((p,i)=>i).filter(i=>PARTS[i][0]===v),s=start[ps[0]],e=start[ps[ps.length-1]]+PARTS[ps[ps.length-1]][2]-1,o=dow(s),rows=Math.floor((o+e-s)/7)+1;
  const pos=d=>[(o+d-s)%7,Math.floor((o+d-s)/7)],at=(c,r)=>{const d=s+r*7+c-o;return c<0||c>6||d<s||d>e?0:d},pr=d=>d?partOf(d):-1;
  let cells='',path='';const doors=new Set();
  ps.slice(1).forEach(i=>{const b=start[i],[c,r]=pos(b);doors.add(c>0?`L${c},${r}`:`T${c},${r}`)});
  {const [c,r]=pos(s);doors.add(`L${c},${r}`)}{const [c,r]=pos(e);doors.add(`R${c},${r}`)}
  const edge=(x1,y1,x2,y2,door)=>{if(!door){path+=`M${x1} ${y1}L${x2} ${y2}`;return}const f=.2,ax=x1+(x2-x1)*f,ay=y1+(y2-y1)*f,bx=x2-(x2-x1)*f,by=y2-(y2-y1)*f;path+=`M${x1} ${y1}L${ax} ${ay}M${bx} ${by}L${x2} ${y2}`};
  for(let d=s;d<=e;d++){const [c,r]=pos(d),me=pr(d);
    if(pr(at(c-1,r))!==me)edge(c,r,c,r+1,doors.has(`L${c},${r}`));if(pr(at(c,r-1))!==me)edge(c,r,c+1,r,doors.has(`T${c},${r}`));
    if(!at(c+1,r))edge(c+1,r,c+1,r+1,doors.has(`R${c},${r}`));if(!at(c,r+1))edge(c,r+1,c+1,r+1,false);
    const rd=S.read.includes(d),rc=!rd&&S.recap.includes(d),cl=(rd?' read':rc?' recap':d<S.day?' due':'')+(d===S.day?' now':'')+(c===0?' sun':'');
    cells+=`<button class="cell${cl}"${d===s?` style="grid-column-start:${o+1}"`:''} data-a="goday" data-d="${d}" aria-label="Day ${d}, ${short(d)}, ${mins(d)} minutes${rd?', read':d===S.day?', today':''}">${S.unit==='min'?mins(d):d}</button>`}
  const rooms=ps.map(i=>{const a=start[i],b=a+PARTS[i][2]-1,ra=pos(a)[1],rb=pos(b)[1];return `<span class="room" style="left:50%;top:${((ra+rb+1)/2/rows*100).toFixed(1)}%" aria-hidden="true">${PARTS[i][1]}</span>`}).join('');
  const w=ps.reduce((t,i)=>t+PARTS[i][3],0);
  return `<div class="wing v${v}"><h2>${VT[v]}</h2><p class="note">${VY[v]}. ${mini(s)} to ${mini(e)}, ${hm(Math.round(w/S.wpm))}</p><div class="plan">${rooms}${cells}<svg viewBox="0 0 7 ${rows}" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"/></svg></div></div>`;
}
function planView(){
  const all=due(),a=all.some(d=>d<S.day)?all:[],rd=S.read.length,wait=!a.length&&all.length;
  const A0=Date.UTC(1812,5,1),A1=Date.UTC(1812,11,1),px=t=>((t-A0)/(A1-A0)*100),yd=d=>{const z=dt(d);return px(Date.UTC(1812,z.getUTCMonth(),z.getUTCDate()))};
  const war=`<div class="stack v3"><h2>1812, on the same days</h2><p class="col">In the second half of the book, your calendar starts to run beside the real one. Circles are when it happened. Bars are when you’ll read it.</p><div class="war">${WAR.map(w=>`<div><h3>${w[0]}</h3><p class="note">${w[1]}, 1812. You: ${mini(w[3])}${w[4]!==w[3]?` to ${mini(w[4])}`:''}</p><div class="ax"><span class="you" style="left:${yd(w[3]).toFixed(1)}%;width:${(yd(w[4])-yd(w[3])).toFixed(1)}%"></span><span class="real" style="left:${px(Date.parse(w[2]+'T00:00Z')).toFixed(1)}%"></span></div><div class="mo" aria-hidden="true"><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span></div></div>`).join('')}</div></div>`;
  return `<section class="wall v${volOf(S.day)}">${bar('')}<div class="wrap" style="padding-block:.4rem 1.6rem"><div class="stack-s"><h1 class="big">${rd?`${rd} of ${N} read`:`${N} chapters, ${PARTS.length} rooms`}</h1><p>${rd>=N?'All of it.':a.length?`${plural(a.length,'chapter')} to catch up, about ${hm(sumMin(a))}.`:wait?`You’re up to date. Today’s chapter takes about ${hm(mins(S.day))}.`:'You’re level with everyone.'}</p></div></div></section>`+
  paper(a.length&&S.day<=N?`<div class="col">${catchUp(true)}</div>`:'',
  `<div class="stack-l"><div class="stack"><div class="btns" style="justify-content:space-between"><h2>The year, room by room</h2><div class="seg" role="group" aria-label="Show">${[['day','Days'],['min','Minutes']].map(u=>`<button data-a="unit" data-u="${u[0]}" aria-pressed="${S.unit===u[0]}">${u[1]}</button>`).join('')}</div></div>
    <p class="col">Each square is a day. Each room is one part of the book, and the doors lead from one to the next.${S.unit==='min'?` The number is your reading time, at ${S.wpm} words a minute.`:''}</p>
    <div class="key v${volOf(S.day)}"><span><i class="k1"></i>Read</span><span><i class="k2"></i>Today</span><span><i class="k3"></i>Sunday lecture</span></div></div>
    <div class="wings">${[1,2,3,4,5].map(wing).join('')}</div><p class="note">December 31 has no chapter. It’s for your letter, and for looking back.</p></div>`,war);
}
function youView(){
  const e=ED[S.ed];
  return `${lbar()}<section class="wall v${volOf(S.day)}"><div class="wrap" style="padding-block:.4rem 1.6rem"><h1 class="big">You</h1></div></section>`+paper(
  `<div class="stack col"><h2>Your edition</h2><div class="where"><b>${e.t}</b>${cap(e.by)}${e.y?`, ${e.y}`:''}</div><p>Every name in the app follows your edition. ${T('{P:andrey}')} is yours${S.ed==='maude'?'':`, though someone in your groups may write ${T('{=andrey@maude}')}`}. Tap any spelling and it’s the same man.</p><button class="btn" data-a="editions">Change edition</button></div>`,
  `<div class="stack col"><h2>Your reading pace</h2><p>All the times in the app use this. The average reader does about 240 words a minute.</p><div class="step"><button data-a="wpm" data-n="-10" aria-label="Slower">−</button><b style="min-width:9.5rem;text-align:center">${S.wpm} words a minute</b><button data-a="wpm" data-n="10" aria-label="Faster">+</button></div><button class="btn" data-a="timeme">Time me</button></div>`,
  `<div class="stack col"><h2>Your year</h2><div class="rows"><a class="row" href="#thread" style="grid-template-columns:1fr"><span><b>${S.thread?`Thread: ${T(THREAD[S.thread].t,1)}`:'Choose a thread'}</b><span class="note">${S.thread?`Next check-in ${CHECK.find((c,i)=>Date.UTC(2027,i+1,0)>=dt(Math.min(S.day,365)).getTime())||'done'}`:'One person or idea to watch for all year'}</span></span></a><a class="row" href="#letter" style="grid-template-columns:1fr"><span><b>${S.letter?'Your sealed letter':'Write your sealed letter'}</b><span class="note">${S.letter?'Opens December 31':'It’s not too late'}</span></span></a></div></div>`,
  `<div class="stack col"><h2>Your groups</h2>${Object.values(GROUP).map(G=>`<div class="stack-s"><h3>${G.n}</h3><div class="kv">${G.m.map(w=>`<div><span class="mem">${av(w)}<span>${WHO[w].n}<br><span class="note">${THREAD[G.th[w]]?`Following ${T(THREAD[G.th[w]].t,1)}`:'No thread yet'}</span></span></span><span class="note">${(ED[WHO[w].ed]||ED.app).s}</span></div>`).join('')}</div></div>`).join('')}<p class="note">${LIVE?(GK().length>1?'Your groups can’t see each other’s conversations.':'Only this group sees what you post here.'):'Family can’t see Friends, and Friends can’t see Family.'}</p></div>`,
  `<div class="stack col"><h2>Reminders</h2><div class="kv"><div><span>One email a day, only if I haven’t read</span><button class="chip" data-a="remind" aria-pressed="${S.remind}">${S.remind?'On':'Off'}</button></div></div></div>`,LIVE?`<div class="stack col"><h2>Recordings</h2><div class="kv"><div><span>Have the next chapter ready when I open the app<br><span class="note">Uses 2 to 3 MB a day</span></span><button class="chip" data-a="hear" aria-pressed="${!!S.hear}">${S.hear?'On':'Off'}</button></div></div></div>`:'',LIVE?`<div class="stack-s col"><h2>On your Home Screen</h2><p>It opens like an app from there.</p><button class="btn" data-a="home">Show me how</button></div>`:'',LIVE?`<div class="stack-s col"><h2>Who can see what</h2><p>What you post goes to the groups you pick, and nobody else in the club.</p><p>Everything is kept in a private Google Sheet that belongs to ${esc(S.owner||'the person who invited you')}. Your letter, private notes and thread are scrambled before they leave this device, so nobody reads them there by accident.</p><p>Your link is your key. Anyone who has it can read and write as you, so don’t pass it on.</p></div>`:'');
}
const pastChecks=a=>a.length?`<div class="stack-s"><h3>What you wrote before</h3><ul class="sofar">${a.map(z=>`<li><span>${z[0]}</span><span>${linkTalk(z[1])}</span></li>`).join('')}</ul></div>`:'';
function threadView(){
  const cur=S.thread&&THREAD[S.thread];
  const head=`${lbar()}<section class="wall v${volOf(S.day)}"><div class="wrap" style="padding-block:.4rem 1.6rem"><div class="stack-s"><h1 class="big">${cur?T(cur.t,1):'Follow one thing all year'}</h1><p>${cur?T(cur.q,1):'It’s a big book. A thread gives you something to hold.'}</p></div></div></section>`;
  const list=`<div class="stack-s col"><h2>${cur?'Other threads':'The threads'}</h2><div class="opts">${Object.keys(THREAD).filter(k=>k!==S.thread).map(k=>`<button data-a="thread" data-t="${k}"><b>${T(THREAD[k].t,1)}</b><span class="note">${T(THREAD[k].q,1)}</span></button>`).join('')}</div></div>`;
  if(!cur)return head+paper(list);
  const seen=Math.max(top(),0),who=Object.values(GROUP).flatMap(G=>Object.entries(G.th).filter(z=>z[1]===S.thread&&WHO[z[0]]).map(z=>WHO[z[0]].n)).filter((x,i,a)=>a.indexOf(x)===i);
  const notes=Object.keys(cur.n).map(Number).filter(d=>d<=seen),own=S.lines.slice().sort((a,b)=>a.d-b.d),days=[...new Set(notes.concat(own.map(l=>l.d)))].sort((a,b)=>a-b);
  const nexti=CHECK.findIndex((c,i)=>Date.UTC(2027,i+1,0)>=dt(Math.min(S.day,365)).getTime()),ci=nexti<0?CHECK.length-1:nexti,past=CHECK.map((c,i)=>[c.slice(0,3),i<ci&&S.checks[i]]).filter(z=>z[1]);
  return head+paper(`<div class="stack-s col"><h2>So far</h2>${days.length?daysList(days,d=>d,d=>`<li><a href="#day-${d}" class="link" style="padding:.1rem 0">Day ${d}</a><span>${notes.includes(d)?T(cur.n[d]):''}${own.filter(l=>l.d===d).map(l=>`<span class="quote" style="display:block;margin-top:.35rem">${linkTalk(l.x)}</span>`).join('')}</span></li>`):'<p>Your first note turns up when you’ve read a chapter it appears in.</p>'}<button class="btn" data-a="addline" data-d="${Math.min(Math.max(seen,1),S.day)}">Add a line of your own</button></div>`,
    `<div class="stack col"><h2>Check-in, ${CHECK[ci]}</h2><p>${ci>10?'Look back over the year. What changed, them or you?':'Look back over the month. What do you see in this thread now that you didn’t on the first day?'}</p><label class="vh" for="chk">Your check-in</label><textarea id="chk" data-i="${ci}" placeholder="You can start early and come back.">${esc(S.checks[ci]||'')}</textarea>${who.length?`<p class="note">${andList(who)} ${who.length>1?'are':'is'} following this one too.</p>`:''}${pastChecks(past)}</div>`,list);
}
const seal=`<svg class="seal" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3c9 0 14 6 22 9s16 5 19 14-1 16 2 25 5 17-2 25-15 7-22 14-12 9-21 8-14-7-23-9S9 83 7 74s2-15-1-24S4 32 11 25s15-7 22-13S41 3 50 3z" fill="#8c1e2e"/><circle cx="50" cy="50" r="31" fill="none" stroke="#5f121e" stroke-width="3"/><text x="50" y="63" text-anchor="middle" font-family="Commissioner,sans-serif" font-weight="700" font-size="36" fill="#5f121e">27</text></svg>`;
const envelope=(cls,to)=>`<div class="desk"><div class="env ${cls}"><svg viewBox="0 0 162 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 81 58 162 0" fill="none" stroke="#c9c9c2" stroke-width="1"/><path d="M0 100 62 44M162 100 100 44" fill="none" stroke="#dcdcd5" stroke-width="1"/></svg>${seal}<span class="to">${to}</span></div></div>`;
let justSealed=false;
function letterView(){
  const head=t=>`${lbar()}<section class="wall v${volOf(S.day)}"><div class="wrap" style="padding-block:.4rem 1.6rem"><h1 class="big">${t}</h1></div></section>`;
  if(S.letter){const a=justSealed;justSealed=false;return head('Sealed until December 31')+paper(`<div class="stack-l col">${envelope(a?'in':'','Open December 31, 2027')}<div class="btns" style="justify-content:center"><a class="btn go" href="#today">Back to today</a><button class="link" data-a="unseal">Break the seal and start again</button></div></div>`)}
  return head('To me, on December 31')+paper(`<div class="stack-l col"><div class="stack-s"><p class="lead">${LIVE?'You won’t see this again until the last day. It’s scrambled before it leaves your device, so nobody else will come across it.':'Nobody else can read this, and you can’t either until the last day.'}</p><ul class="prose" style="padding:0"><li class="note">What do you expect from this book?</li><li class="note">What would you like this year to be?</li><li class="note">What should you ask yourself in December?</li></ul></div>
    <div class="desk"><div class="letterpaper"><label class="vh" for="letter">Your letter</label><textarea id="letter" placeholder="Dear me,">${esc(DRAFT.letter||'')}</textarea></div></div>
    <div class="btns"><button class="btn go" data-a="seal" id="sealbtn"${(DRAFT.letter||'').trim()?'':' disabled'}>Seal it</button><a class="link" href="#today">Not now</a></div></div>`);
}
const LASTQ='Which of them would you like to have at dinner tonight?';
function lastDay(){
  const L=S.letter,txt=L?L.x:SAMPLE_LETTER,mine=S.mine.slice().sort((a,b)=>a.d-b.d||(LIVE?a.ts-b.ts:a.id-b.id)),left=due().length;
  const list=(a,f)=>`<ul class="sofar">${a.map(f).join('')}</ul>`,said=m=>`<li><span>Day ${m.d}</span><span>${linkTalk(m.x)}<br><span class="note">${m.g[0]==='me'?'Private note':andList(m.g.filter(g=>GROUP[g]).map(g=>GROUP[g].n))}</span></span></li>`;
  const month=m=>fmt(Math.min(m.d,365),{month:'long'}),wrote=!mine.length?'<p>You kept it all to yourself. That’s allowed.</p>':mine.length<16?list(mine,said):`<div>${[...new Set(mine.map(month))].map(n=>[n,mine.filter(m=>month(m)===n)]).map(([n,a])=>`<details class="clan"><summary>${n} <span>${a.length}</span></summary>${list(a,said)}</details>`).join('')}</div>`;
  const kept=S.lines.slice().sort((a,b)=>a.d-b.d),checks=CHECK.map((c,i)=>[c.slice(0,3),i<11&&S.checks[i]]).filter(z=>z[1]);
  return `<section class="wall v5">${bar(long(365))}<div class="hero2">${wallrow(['wanderer'],1)}<div class="wrap head"><div class="num w3">365</div><div class="txt"><h1>${left?'The last day of the year':'You read War and Peace'}</h1><p class="sub">No chapter today.</p></div></div></div></section>`+paper(
  left?`<div class="stack col">${catchUp(false)}<p class="note">There isn’t a deadline. It’ll all still be here in January.</p></div>`:'',
  LIVE&&!L?'':`<div class="stack col"><h2>A letter for you</h2>${S.opened?`<div class="desk"><div class="letterpaper in"><p class="txt">${esc(txt)}</p></div></div>${L?'':'<p class="note">This is a sample. Go to the first day in the demo strip above, write your own, and it will be here.</p>'}`:`<p>You wrote it ${LIVE?'at the start':'on January 1'} and sealed it.</p>${envelope('','Open December 31, 2027')}<div class="btns" style="justify-content:center"><button class="btn go" data-a="open">Open it</button></div>`}</div>`,
  GK().length?`<div class="col">${S.done[365]?convo(365):ask(365)}</div>`:'',
  `<div class="stack col"><h2>Your year</h2><div class="stat"><b>${N-left}</b><span>chapters, ${hm(Math.round(PLAN.reduce((t,p,i)=>t+(left&&!isRead(i+1)?0:p[2]),0)/S.wpm))} of reading</span><b>${mine.length}</b><span>${mine.length===1?'thing':'things'} you wrote down</span><b>${LIVE?LEC.length:52}</b><span>Sunday lectures</span><b>584</b><span>million miles, once around the sun</span></div></div>`,
  `<div class="stack col"><h2>Everything you wrote</h2>${LIVE?'':'<p>In the finished app this becomes a small book you can print, one page for each day you wrote something.</p>'}${wrote}${kept.length?`<h2 style="margin-top:1rem">Lines you kept</h2>${list(kept,l=>`<li><a class="link" style="padding:.1rem 0" href="#day-${l.d}">Day ${l.d}</a><span>${linkTalk(l.x)}</span></li>`)}`:''}</div>`,
  S.thread?`<div class="stack col"><h2>Your thread: ${T(THREAD[S.thread].t,1)}</h2>${pastChecks(checks)}<p>One last check-in. What changed, them or you?</p><div class="btns"><a class="btn" href="#thread">Open your thread</a></div></div>`:'',
  `<div class="stack-s col"><h2>If you have a few more minutes</h2><div class="rows">${['afterward','whatnext'].filter(k=>PG[k]).map(row).join('')}</div></div>`,
  `<div class="stack col"><h2>Tomorrow’s January 1</h2><p class="lead">It’ll be a July evening in Petersburg, in 1805. ${T('{anna}’s got a cough. {vasili}')} is the first to arrive.</p><div class="then">${fig('talleyrand','The first picture of the year.')}</div><div class="btns"><button class="btn go" data-a="goday" data-d="1">Go back to Day 1</button></div></div>`);
}
// anything marked with a later day (or, with data-to, an earlier one) is taken out before the page is drawn
const upTo=h=>{if(!/data-d=/.test(h))return h;const t=document.createElement('template'),n=Math.max(top(),1);t.innerHTML=h;t.content.querySelectorAll('[data-d]:not([data-a])').forEach(e=>{if(+e.dataset.d>n||(e.dataset.to&&top()>+e.dataset.to))e.remove();else{e.removeAttribute('data-d');e.removeAttribute('data-to')}});return t.innerHTML};
function pageView(k){
  const p=PG[k];if(!p)return dayView(S.day,1);
  return `${lbar()}<section class="wall v${volOf(S.day)}"><div class="wrap" style="padding-block:.6rem 1.4rem"><div class="col"><div class="stack-s"><p>${KIND[p.k]}, ${pgMin(k)} min</p><h1 class="big">${T(p.t,1)}</h1><p class="lead">${T(p.s,1)}</p></div></div></div>${SHOW[k]?wallrow(SHOW[k],1)+'<div style="height:1.6rem"></div>':''}</section>`+
  paper(`<div class="prose">${p.b.filter(s=>!s[2]||s[2]<=top()).map(s=>`<section>${s[0]?`<h2>${T(s[0],1)}</h2>`:''}${T(upTo(s[1]))}</section>`).join('')}</div>`,
  `<div class="two"><div class="prose src stack-s"><h2>Where this comes from</h2><ul>${p.src.map(s=>`<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></div><div class="stack-s"><h2>Nearby</h2><div class="rows">${p.x.filter(x=>PG[x]&&PG[x].d<=Math.max(top(),1)).map(row).join('')}</div></div></div>`);
}
function lecView(id){
  const l=LEC.find(z=>z.id===id);if(!l)return dayView(S.day,1);
  return `${lbar()}<section class="wall v${volOf(l.at)}"><div class="wrap" style="padding-block:.6rem 1.4rem"><div class="stack-s col"><p>Sunday lecture, ${l.date}. ${lecMin(l)} min</p><h1 class="big">${T(l.t,1)}</h1><p class="lead">${T(l.s,1)}</p></div></div>${wallrow(SHOW[id]||[l.pic],1)}<div style="height:1.6rem"></div></section>`+
  paper(`<div class="prose lead">${l.b.map(s=>`<section>${s[0]?`<h2>${T(s[0],1)}</h2>`:''}${T(s[1])}</section>`).join('')}</div>`,`<div class="stack col"><h2>Take this to your groups</h2><p class="q">${T(l.ask)}</p><button class="btn go" data-a="goday" data-d="${Math.min(l.at,S.day)}">Go to Day ${l.at}</button></div>`,`<div class="stack-s col"><h2>Go further</h2><div class="rows">${l.x.filter(x=>PG[x]&&PG[x].d<=Math.max(top(),1)).map(row).join('')}</div>${l.src?`<div class="prose src"><h2 style="margin-top:1.4rem">Where this comes from</h2><ul>${l.src.map(z=>`<li><a href="${esc(z[1])}" target="_blank" rel="noopener">${z[0]}</a></li>`).join('')}</ul></div>`:''}</div>`);
}
/* by the fall somebody like Pierre has two hundred lines: show the last few, and fold the rest away by volume */
function daysList(a,day,li){
  const n=a.length>12?a.length-6:0,old=a.slice(0,n),ul=x=>`<ul class="sofar">${x.map(li).join('')}</ul>`;
  return ul(a.slice(n))+(n?`<div class="stack-s" style="margin-top:1.4rem"><h3>Before that</h3><div>${[...new Set(old.map(x=>volOf(day(x))))].map(v=>{const b=old.filter(x=>volOf(day(x))===v);return `<details class="clan"><summary>${VT[v]} <span>${b.length}</span></summary>${ul(b)}</details>`}).join('')}</div></div>`:'');
}
function personView(id){
  const p=P[id];if(!p)return exploreShell();
  const so=p.so.filter(s=>s[0]<=top());
  const forms=namesTable(id);
  return `${lbar()}<section class="wall v${volOf(S.day)}"><div class="wrap" style="padding-block:.9rem 1.9rem"><div style="display:grid;grid-template-columns:7.5rem minmax(0,1fr);gap:1.3rem;align-items:center"><div style="--ibg:var(--wall)">${icon(p.ic)}</div><div class="stack-s"><h1 class="big">${esc(cap(fullOf(id)))}</h1><p>${T(roOf(id,top()),1)}</p></div></div>${p.ob?`<p class="tomb">${T(p.ob,1)}</p>`:''}</div>${FACE[id]?wallrow(FACE[id],1)+'<div style="height:1.6rem"></div>':''}</section>`+paper(
    `<div class="two"><div class="stack-s"><h2>What you know so far</h2>${so.length?daysList(so,s=>s[0],s=>`<li><a class="link" style="padding:.1rem 0" href="#day-${s[0]}">Day ${s[0]}</a><span>${T(s[1])}</span></li>`):'<p>You haven’t met yet.</p>'}${p.re?`<p style="margin-top:1rem">${p.re}</p>${p.src?`<p class="note">Source: ${p.src.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(', ')}</p>`:''}`:''}</div><div class="stack-l">${tiesBlock(id)}</div></div>`,
    `<div class="stack-s col"><h2>${p.thing?'In other editions':'The same person, everywhere'}</h2>${p.say?`<p>Say it: ${p.say}</p>`:''}${forms}${p.ru?`<p class="note">In Russian: <span lang="ru">${p.ru}</span></p>`:''}</div>`,
    id==='dolokhov'&&top()>=9?`<div class="col rows">${row('dolokhovs')}</div>`:(p.rows||[]).some(x=>PG[x]&&PG[x].d<=Math.max(top(),1))?`<div class="stack-s col"><h2>Go further</h2><div class="rows">${p.rows.filter(x=>PG[x]&&PG[x].d<=Math.max(top(),1)).map(row).join('')}</div></div>`:'',THREAD[id]&&S.thread!==id?`<div class="stack-s col"><h2>Follow ${esc(nameOf(id))} all year</h2><button class="btn" data-a="thread" data-t="${id}">Make this my thread</button></div>`:'');
}
function namesTable(id){
  const p={al:P[id].al,...now(id)},m=new Map();EDK.forEach((e,i)=>{const n=(p.f&&p.f[i])||null;if(!n)return;const k=n;(m.get(k)||m.set(k,[]).get(k)).push(e)});
  if(!m.size)return `<p><b>${esc(nameOf(id,1))}</b> in every edition.</p>`;
  const rows=[...m].map(([n,es])=>`<tr><td>${esc(n)}</td><td>${es.map(e=>ED[e].s+(e===S.ed?' (yours)':'')).join(', ')}</td></tr>`).join('');
  return `<table class="nt">${rows}${p.al.map(a=>`<tr><td>${esc(a[0])}</td><td>${cap(T(a[1],1))}</td></tr>`).join('')}</table>`;
}
const tiesBlock=id=>P[id].ti.length?`<div class="stack-s"><h2 style="font-size:1.1875rem">Connected to</h2><div class="ties">${P[id].ti.filter(t=>P[t[0]].d<=Math.max(top(),1)).map(t=>`<button data-a="person" data-id="${t[0]}">${obj(t[0],P[t[0]].ic==='frame')}<span class="lab"><b>${esc(cap(nameOf(t[0],1)))}</b><span>${t[1]}</span></span></button>`).join('')}</div></div>`:'';

/* ---------- reader ---------- */
let RD=0,rdTop=0;
function readerView(d){
  RD=d;const t=TEXT[d];if(!t&&LIVE){fetch(`text/${d}.html`).then(r=>{if(!r.ok)throw 0;return r.text()}).then(x=>{TEXT[d]=x;if(location.hash==='#read-'+d)render()}).catch(()=>{const p=$('#opening');if(p)p.innerHTML=`The chapter didn’t load. <button class="link" data-a="again">Try again</button>`});return `<section class="paper"><div class="wrap"><p class="lead" id="opening" style="padding-block:4rem">Opening Day ${d}…</p></div></section>`}if(!t)return dayView(d);
  let i=0;const h=t.replace(/<fn n="([^"]*)">/g,(m,n)=>`<button class="fn" data-a="fn" data-n="${n}" aria-label="Translation">${++i}</button>`);
  const [pi,c]=PLAN[d-1],v=PARTS[pi];
  return `<div class="v${v[0]}"><div class="rbar"><div class="wrap"><button class="lb" data-a="back"><span aria-hidden="true">‹</span><span>Back</span></button><span class="mid">Day ${d}<span id="left">, ${mins(d)} min</span></span><span class="rb">${LIVE&&files(d).length?`<button data-a="pp" data-d="${d}" aria-label="Listen while you read" class="ppr">${PLAY}</button>`:''}<button data-a="size" aria-label="Text size">Aa</button></span></div><div class="prog" id="prog"></div></div>
  <div class="bookpage"><article class="book" id="book" lang="en" style="--fs:${S.fs}px"><p class="vh">${VT[v[0]]}, Part ${NUM[v[1]]}, Chapter ${c}</p>${h}</article>
  <div class="endcap stack">${isRead(d)?`<a class="btn" href="#day-${d}">Back to Day ${d}</a>`:`<button class="btn go" data-a="readdone" data-d="${d}">I’ve read it</button>`}<p class="note">Text: Louise and Aylmer Maude, in the Standard Ebooks edition.</p></div></div></div>`;
}
/* put the phone down in the middle of a chapter, and it opens there next time */
const ATK=KEY+'-at';let atT=0;
const place=()=>{try{return JSON.parse(localStorage.getItem(ATK)||'null')}catch(e){return null}},unplace=d=>{const p=place();if(p&&p.d===d)try{localStorage.removeItem(ATK)}catch(e){}};
function putPlace(){const b=$('#book');if(!b)return;const r=b.getBoundingClientRect(),f=(60-r.top)/r.height;try{localStorage.setItem(ATK,JSON.stringify({d:RD,f:+f.toFixed(4)}))}catch(e){}}
function resume(d){const p=place(),b=$('#book');if(!b||!p||p.d!==d||p.f<.05||p.f>.93)return false;const r=b.getBoundingClientRect();scrollTo(0,r.top+scrollY+p.f*r.height-60);toast('You’re back where you stopped',()=>scrollTo(0,0),'Start over');return true}
function onScroll(){const b=$('#book');if(!b)return;clearTimeout(atT);atT=setTimeout(putPlace,400);const r=b.getBoundingClientRect(),f=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/r.height)),p=$('#prog'),l=$('#left');p.style.transform=`scaleX(${f})`;const m=Math.ceil(words(RD)/S.wpm*(1-f));l.textContent=f>.985?', the end':`, ${Math.max(1,m)} min left`}

/* ---------- sheets ---------- */
function sheet(html,label){
  const last=document.activeElement;closeSheet(1);noToast();const v=document.createElement('div');v.className='veil v'+volOf(S.day);v.last=last;
  v.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="xb x" data-a="close" aria-label="Close">${CROSS}</button><div class="sbody stack">${html}</div></div>`;
  document.body.append(v);document.documentElement.style.overflow='hidden';$('.x',v).focus({preventScroll:true});tidy();return v}
function closeSheet(q){
  const v=$('.veil');if(!v)return;v.remove();
  if(!q&&v.under){document.body.append(v.under);$('.x',v.under).focus({preventScroll:true})}
  else{document.documentElement.style.overflow='';if(!q&&v.last&&v.last.isConnected)v.last.focus({preventScroll:true})}
  tidy()}
function personSheet(id,ctx){
  const p=P[id],lim=ctx?Math.max(top(),ctx-1):top(),so=p.so.filter(s=>s[0]<=lim).slice(-3);
  const mine=nameOf(id,1),q=now(id),others=[...new Set(EDK.flatMap((e,i)=>q.n[i]?[(p.pre||'')+q.n[i]]:[]))].filter(n=>n!==mine&&bare(n)!==bare(mine));
  const uniq=[...new Map(others.map(n=>[bare(n),n])).values()];
  const eds=n=>EDK.filter((e,i)=>q.n[i]&&bare((p.pre||'')+q.n[i])===bare(n)&&!(q.n[i]==='the bear')).map(e=>ED[e].s).join(', ');
  sheet(`<div class="top"><div class="pcard">${obj(id,p.ic==='frame')}<div class="stack-s"><p class="name">${esc(cap(mine))}</p><p class="note">${T(roOf(id,lim),1)}</p></div></div></div>
    ${so.length?`<ul class="sofar">${so.map(s=>`<li><span>Day ${s[0]}</span><span>${T(s[1],1)}</span></li>`).join('')}</ul>`:`<p>${ctx&&p.d>=ctx?'You’re meeting now.':'You haven’t met yet.'}</p>`}
    ${FACE[id]?`<div class="strip">${FACE[id].map(f=>`<button data-a="look" data-k="${f[0]}"${f[1]?` data-n="${esc(f[1])}"`:''} aria-label="${esc(T(PIC[f[0]].t,1))}"><img src="${src(f[0])}" alt=""></button>`).join('')}</div>`:''}
    ${uniq.length||p.al.length?`<div class="stack-s"><h3>Also called</h3><ul class="alias">${uniq.map(n=>`<li><b>${esc(cap(n))}</b><span>${eds(n)}</span></li>`).join('')}${p.al.map(a=>`<li><b>${esc(a[0])}</b><span>${cap(T(a[1],1))}</span></li>`).join('')}</ul></div>`:''}
    <div class="btns">${p.say?`<span class="note" style="flex-basis:100%">Say it: ${p.say}</span>`:''}<a class="btn" href="#who-${id}" data-a="closego">More about ${esc(id==='andrey'||id==='vasili'||id==='ippolit'||id==='anatole'||id==='marya'?nameOf(id,1):nameOf(id))}</a></div>`,mine);
}
function look(k,extra){const p=PIC[k],under=$('.veil');if(under)under.remove();const v=sheet(`<div class="top"><p class="lab2">${label(k,extra)}</p></div><img class="full" src="${src(k)}" alt="${esc(T(p.t,1))}"><p class="note">Image: <a href="${p.u?'https://commons.wikimedia.org/?curid='+p.u:SRC[p.s][1]}" target="_blank" rel="noopener">${p.u?'Wikimedia Commons':SRC[p.s][0]}</a></p>`,T(p.t,1));v.classList.add('wide');v.under=under}
function peek(k){const p=PG[k];sheet(`<div class="top"><h2>${T(p.t,1)}</h2></div>${p.pic?`<div style="display:grid;grid-template-columns:7rem 1fr;gap:1rem;align-items:start">${img(p.pic,'')}<p>${T(p.s,1)}</p></div>`:`<p>${T(p.s,1)}</p>`}<div class="btns"><a class="btn" href="#page-${k}" data-a="closego">Read more, ${pgMin(k)} min</a></div>`,T(p.t,1))}
function editionsSheet(){
  sheet(`<div class="top"><h2>Which copy are you reading?</h2></div><p class="note">The translator’s name is on the title page.</p><div class="opts">${Object.keys(ED).map(k=>`<button data-a="ed" data-k="${k}" aria-pressed="${S.ed===k}"><b>${cap(ED[k].by)}${ED[k].y&&k!=='app'?`, ${ED[k].y}`:''}</b><span class="note">${ED[k].t}${ED[k].fr?`. ${ED[k].fr}`:''}</span></button>`).join('')}</div>`,'Choose your edition');
}
function chapSheet(){sheet(`<div class="top"><h2>How many chapters are in Part One of your copy?</h2></div><p>Look at the contents page, or at the last chapter before Part Two. That tells the app how to line your copy up with everyone else’s.</p><div class="btns"><button class="btn go" data-a="chap" data-n="25">25 chapters</button><button class="btn" data-a="chap" data-n="28">28 chapters</button></div>`,'Match your copy')}
function recapSheet(){const a=due().filter(d=>d<S.day);sheet(`<div class="top"><h2>The short version</h2></div><ul class="sofar">${a.map(d=>`<li><span>Day ${d}</span><span>${DAY[d]?T(DAY[d].r,1):'This recap isn’t written yet.'}</span></li>`).join('')}</ul><div class="btns"><button class="btn go" data-a="recapdone">Skip ahead to today</button></div><p class="note">The chapters stay open if you want to go back to them.</p>`,'The short version')}
let t0=0;const SAMPLE='<p>Pierre was ungainly. Stout, about the average height, broad, with huge red hands; he did not know, as the saying is, how to enter a drawing room and still less how to leave one; that is, how to say something particularly agreeable before going away. Besides this he was absentminded. When he rose to go, he took up instead of his own, the general’s three-cornered hat, and held it, pulling at the plume, till the general asked him to restore it. All his absentmindedness and inability to enter a room and converse in it was, however, redeemed by his kindly, simple, and modest expression.</p>';
const SW=SAMPLE.replace(/<[^>]+>/g,'').split(/\s+/).length;
function timeSheet(on){sheet(on?`<div class="top"><h2>Read this, then tap Done</h2></div><div class="book" style="padding:0;--fs:${S.fs}px">${SAMPLE}</div><div class="btns"><button class="btn go" data-a="timedone">Done</button></div>`:`<div class="top"><h2>Time me</h2></div><p>You’ll get one paragraph from Day 6. Read it at your normal speed.</p><div class="btns"><button class="btn go" data-a="timego">Start</button></div>`,'Time me')}
function demoSheet(){sheet(`<div class="top"><h2>Show me</h2></div><div class="opts">${Object.keys(PRESET).map(k=>`<button data-a="preset" data-k="${k}" aria-pressed="false"><b>${PRESET[k].t}</b><span class="note">${PRESET[k].s}</span></button>`).join('')}<button data-a="wipe"><b>Clear what I typed</b><span class="note">Your posts, letter and thread in this demo.</span></button></div>`,'Demo: choose a day')}

/* ---------- toast ---------- */
let tt,ttAt=0;const noToast=()=>{const t=$('.toast');t&&t.remove()};
function toast(m,undo,lab){noToast();ttAt=Date.now();const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.innerHTML=`<span>${m}</span>`;if(undo){const b=document.createElement('button');b.textContent=lab||'Undo';b.onclick=()=>{undo();t.remove();save();render(1)};t.append(b)}document.body.append(t);clearTimeout(tt);tt=setTimeout(()=>t.remove(),undo?6500:3000)}

/* ---------- router ---------- */
/* where you've been: each page remembers how far down you were and which folds were open, so Back and ✕ put you exactly where you were.
   An open pop-up has its own place in the phone's history, so the phone's own Back closes it. */
const NK=KEY+'-nav',LEAF=/^(who|page|lecture)-|^(thread|letter|you)$/;
let NAV={n:0,l:[{h:'today'}]},swap=0,popping=0,tidying=0,land='';
const hNow=()=>(location.hash||'#today').slice(1),above=h=>/^(who|page|lecture)-/.test(h)?'explore':'today';
const st=()=>{try{return history.state||{}}catch(e){return{}}},mark=()=>{try{history.replaceState({n:NAV.n},'')}catch(e){}};
const navKeep=()=>{try{sessionStorage.setItem(NK,JSON.stringify(NAV))}catch(e){}};
const folds=()=>({o:$$('#app details').map((e,i)=>e.open?i:-1).filter(i=>i>=0),w:$$('#app .works,#app .who').map(e=>e.scrollLeft)});
const unfold=p=>{const d=$$('#app details');(p.o||[]).forEach(i=>d[i]&&(d[i].open=true));const w=$$('#app .works,#app .who');(p.w||[]).forEach((x,i)=>x&&w[i]&&(w[i].scrollLeft=x))};
const leaving=()=>{const p=NAV.l[NAV.n];if(p)Object.assign(p,{y:scrollY},folds())};
function arrive(){
  const n=st().n,h=hNow();
  if(n!=null&&NAV.l[n]&&NAV.l[n].h===h)NAV.n=n;
  else{if(!swap)NAV.l.length=++NAV.n;NAV.l[NAV.n]={h};mark()}
  swap=0;navKeep();
}
function navStart(){
  try{history.scrollRestoration='manual'}catch(e){}
  let o=null;try{o=JSON.parse(sessionStorage.getItem(NK)||'null')}catch(e){}
  const n=st().n;NAV=o&&n!=null&&o.l[n]&&o.l[n].h===hNow()?{n,l:o.l}:{n:0,l:[{h:hNow()}]};if(!st().s)mark();tidy();
  addEventListener('pagehide',()=>{leaving();navKeep()});
}
/* one place in the history for an open pop-up, and none once it's shut. It waits a moment, because shutting one and opening the next can happen in the same breath. */
function tidy(){clearTimeout(tidying);tidying=setTimeout(()=>{if(popping)return;const open=!!$('.veil'),on=!!st().s;
  if(open&&!on)try{history.pushState({n:NAV.n,s:1},'')}catch(e){}else if(!open&&on){popping=1;setTimeout(()=>{popping=0},700);history.back()}},0)}
addEventListener('popstate',()=>{if(popping){popping=0;tidy()}else if($('.veil')&&!st().s)closeSheet()});
const go=h=>{if(hNow()===h)render();else if(st().s)location.replace('#'+h);else location.hash=h};
/* back to a page if we came from it, and otherwise put it in this one's place */
const sameAs=h=>!h||h==='today'||h.startsWith('join-')?'day-'+S.day:h;
const backTo=h=>{const p=NAV.l[NAV.n-1];if(p&&sameAs(p.h)===sameAs(h))history.back();else{swap=1;location.replace('#'+h)}};
const toDay=(d,to)=>{land=to||'';const h=d===S.day?'today':'day-'+d;if(hNow()===h)render();else if(/^read-/.test(hNow()))backTo(h);else go(h)};
let was='';
function render(keep){
  if(LIVE&&gone){linkView(1);return}
  const h=hNow(),y=scrollY,same=keep||was===h;if(!same)FRESH.clear();const had=was===h?folds():null,m=h.match(/^(day|read)-(\d+)$/),app=$('#app');closeSheet(1);const pk=$('.pick');pk&&pk.remove();
  let v,tab='today',cls='v'+volOf(S.day);
  if(m&&+m[2]>=1&&+m[2]<=N){if(m[1]==='read'){v=readerView(+m[2])}else v=dayView(+m[2],+m[2]===S.day);cls='v'+volOf(+m[2])}
  else if(h==='talk'){v=talkView();tab='talk'}else if(h==='explore'){v=exploreShell();tab='explore'}else if(h==='plan'){v=planView();tab='plan'}
  else if(h==='you'){v=youView();tab=''}else if(h==='thread'){v=threadView();tab=''}else if(h==='letter'){v=letterView();tab=''}
  else if(h.startsWith('page-')){v=pageView(h.slice(5));tab='explore'}else if(h.startsWith('lecture-')){v=lecView(h);tab='explore';cls='v'+volOf((LEC.find(l=>l.id===h)||LEC[0]).at)}else if(h.startsWith('who-')){v=personView(h.slice(4));tab='explore'}
  else v=dayView(S.day,1);
  if(LIVE&&homeHelp&&h.startsWith('join-')){v=homeView();tab=''}
  const rd=m&&m[1]==='read'&&TEXT[+m[2]];
  app.className=cls;app.innerHTML=v;$('#tabs').className='tabs '+cls;$('#tabs').hidden=!!rd;if(!LIVE)$('#demo').hidden=!!rd;
  $$('#tabs a').forEach(a=>a.getAttribute('href')==='#'+tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(!LIVE)$('#demonow').textContent=S.day===365?'December 31':`${long(S.day)}${S.preset==='behind'?', behind':''}`;
  if(rd){linkBook($('#book'),+m[2]);onScroll()}
  const p=NAV.l[NAV.n]||{},to=land&&$('#'+land);land='';if(had)unfold(had);
  if(to){const box=to.tagName==='TEXTAREA';scrollTo(0,Math.max(0,to.getBoundingClientRect().top+scrollY-(box?innerHeight*.3:60)));if(box)to.focus({preventScroll:true})}
  else if(same)scrollTo(0,y);else if(p.y!=null){unfold(p);scrollTo(0,p.y)}else if(!(rd&&resume(+m[2])))scrollTo(0,0);
  was=m&&m[1]==='read'&&!rd?'':h;if(LIVE){paint();dot();watch()}
}
addEventListener('hashchange',()=>{if(Date.now()-ttAt>700)noToast();leaving();arrive();render()});addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll,{passive:true});

const here=w=>{const f=$$('.work',w),x=w.scrollLeft+f[0].offsetLeft;if(w.scrollLeft+w.clientWidth>=w.scrollWidth-4)return f.length-1;let b=0;f.forEach((e,i)=>{if(Math.abs(e.offsetLeft-x)<Math.abs(f[b].offsetLeft-x))b=i});return b};
document.addEventListener('scroll',e=>{const w=e.target;if(w.classList&&w.classList.contains('works')){const c=$('.count',w.parentElement);if(c)c.textContent=`${here(w)+1} of ${$$('.work',w).length}`}},true);
/* ---------- actions ---------- */
const nowT=()=>new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).toLowerCase();
function chatter(g,d){
  if(LIVE||S.day>10||S.day===365)return;const a=REPLY[g],m=a[(S.late.length)%a.length],on=()=>S.g===g&&/^#?(today|day-|talk|$)/.test(location.hash);
  setTimeout(()=>{const t=$('#typing');if(t&&on()){t.textContent=`${WHO[m[0]].n} is typing…`;t.hidden=false}},1400);
  setTimeout(()=>{S.late.push({id:++uid,g,d,w:m[0],x:m[1],t:nowT(),r:{}});save();if(on()&&!$('.veil')&&document.activeElement.tagName!=='TEXTAREA'){const f=document.activeElement&&document.activeElement.id,val=f&&$('#'+f)&&$('#'+f).value;render(1);if(f&&$('#'+f)){const e=$('#'+f);if(val!=null&&'value' in e)e.value=val;e.focus({preventScroll:true})}}},3900);
}
function post(d,x,gs){const id=newId();S.mine.push({id,d,g:gs,x,t:nowT(),ts:Date.now(),typed:1});const pd=S.done[d];S.done[d]='post';if(!isRead(d))S.read.push(d);return()=>{S.mine=S.mine.filter(m=>m.id!==id);if(!pd)delete S.done[d];else S.done[d]=pd;DRAFT[d]=x}}
const A={
  person:e=>{const id=e.dataset.id;const inBook=e.closest('#book');personSheet(id,inBook?RD:0)},
  peek:e=>peek(e.dataset.id),look:e=>look(e.dataset.k,e.dataset.n),walk:e=>{const w=$('.works',e.closest('.walk')),f=$$('.work',w),i=here(w);const t=f[Math.max(0,Math.min(f.length-1,i+ +e.dataset.n))];w.scrollTo({left:t.offsetLeft-f[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},close:()=>closeSheet(),closego:e=>go(e.getAttribute('href').slice(1)),
  out1:()=>{if(NAV.n)history.back();else{swap=1;location.replace('#'+above(hNow()))}},
  out:()=>{let i=NAV.n-1;while(i>=0&&LEAF.test(NAV.l[i].h))i--;if(i>=0)history.go(i-NAV.n);else{swap=1;location.replace('#today')}},
  read:e=>{const d=+e.dataset.d;S.read.push(d);S.recap=S.recap.filter(x=>x!==d);save();render(1);toast('Marked as read',()=>{S.read=S.read.filter(x=>x!==d)})},
  readdone:e=>{const d=+e.dataset.d;if(!S.read.includes(d))S.read.push(d);save();unplace(d);toDay(d,'after');toast('Marked as read',()=>{S.read=S.read.filter(x=>x!==d)})},
  unread:e=>{const d=+e.dataset.d;S.read=S.read.filter(x=>x!==d);S.recap=S.recap.filter(x=>x!==d);save();render(1);toast('Marked as not read',()=>S.read.push(d))},
  share:e=>{const g=e.dataset.g;if(g==='me')S.share=['me'];else{let s=S.share.filter(x=>x!=='me');s=s.includes(g)?s.filter(x=>x!==g):s.concat(g);S.share=s.length?GK().filter(x=>s.includes(x)):[g]}save();const y=scrollY;render(1);scrollTo(0,y)},
  post:e=>{const d=+e.dataset.d,x=(DRAFT[d]||'').trim();if(!x)return;const gs=S.share.slice(),u=post(d,x,gs);delete DRAFT[d];if(gs[0]!=='me')S.g=gs[0];save();render(1);toast(gs[0]==='me'?'Saved for you alone':`Posted to ${andList(gs.map(g=>GROUP[g].n))}`,u);if(gs[0]!=='me')gs.forEach((g,i)=>setTimeout(()=>chatter(g,d),i*2600))},
  skip:e=>{const d=+e.dataset.d;S.done[d]='skip';save();render(1);toast('Skipped today’s question',()=>{delete S.done[d]})},
  group:e=>{S.g=e.dataset.g;save();render(1)},
  rx:e=>{const k=e.dataset.k,x=e.dataset.e;S.rx[k]===x?delete S.rx[k]:S.rx[k]=x;save();render(1)},
  rxopen:e=>{const k=e.dataset.k,b=e.parentElement;b.innerHTML=RX.map(x=>`<button data-a="rx" data-k="${k}" data-e="${x}">${x}</button>`).join('');$('button',b).focus({preventScroll:true})},
  edit:e=>{const m=S.mine.find(z=>String(z.id)===e.dataset.id);sheet(`<div class="top"><h2>Edit your message</h2></div><label class="vh" for="ed">Your message</label><textarea id="ed">${esc(m.x)}</textarea><div class="btns"><button class="btn go" data-a="editsave" data-id="${m.id}">Save</button></div>`,'Edit your message');$('#ed').focus()},
  editsave:e=>{const m=S.mine.find(z=>String(z.id)===e.dataset.id),o=m.x,x=$('#ed').value.trim();if(x){m.x=x;m.typed=1}save();render(1);toast('Saved',()=>{m.x=o})},
  del:e=>{const m=S.mine.find(z=>String(z.id)===e.dataset.id);S.mine=S.mine.filter(z=>z!==m);save();render(1);toast(m.g.length>1?'Deleted from every group':'Deleted',()=>S.mine.push(m))},
  goday:e=>{const d=+e.dataset.d;go(d===S.day?'today':'day-'+d)},newday:e=>toDay(+e.dataset.d,'conv'),
  unit:e=>{S.unit=e.dataset.u;save();render(1)},extra:e=>{S.extra=+e.dataset.e;save();render(1)},
  recaps:()=>recapSheet(),recapdone:()=>{const a=due().filter(d=>d<S.day);S.recap=S.recap.concat(a);a.forEach(d=>S.done[d]=S.done[d]||'skip');save();closeSheet(1);go('today');render();toast('You’re at today’s chapter',()=>{S.recap=S.recap.filter(d=>!a.includes(d));a.forEach(d=>delete S.done[d])})},
  editions:()=>editionsSheet(),again:()=>render(),older:()=>{back+=14;render(1)},home:()=>{homeHelp=true;location.hash=`join-${KEYS.api}.${KEYS.tok}`;if(was.startsWith('join-'))render();scrollTo(0,0)},homedone:()=>{homeHelp=false;S.ready=Object.assign({},S.ready,{home:1});save();go('today')},paste:()=>{const m=($('#lk').value||'').match(/join-([\w-]+)\.([\w-]+)/);if(!m){toast('That doesn’t look like the whole link');return}location.hash=`join-${m[1]}.${m[2]}`;location.reload()},
  ed:e=>{S.ed=e.dataset.k;if(LIVE)S.ready=Object.assign({},S.ready,{ed:1});save();if(ED[S.ed].num===0){render(1);chapSheet();return}closeSheet(1);render(1);toast(`Names and chapters now follow ${ED[S.ed].s}`)},
  chap:e=>{S.chap=+e.dataset.n;save();closeSheet(1);render(1);toast('Your copy is lined up')},
  wpm:e=>{S.wpm=Math.min(500,Math.max(100,S.wpm+ +e.dataset.n));save();render(1)},
  timeme:()=>timeSheet(0),timego:()=>{timeSheet(1);t0=performance.now()},timedone:()=>{const m=(performance.now()-t0)/6e4,w=Math.round(SW/m/2)*2;closeSheet(1);if(w>600||w<60){toast('That didn’t look like a normal read. Try again.');return}const o=S.wpm;S.wpm=w;if(LIVE)S.ready=Object.assign({},S.ready,{wpm:1});save();render(1);toast(`Set to ${w} words a minute`,()=>{S.wpm=o})},
  remind:()=>{S.remind=!S.remind;save();render(1)},
  thread:e=>{const o=S.thread;S.thread=e.dataset.t;save();go('thread');render();scrollTo(0,0);toast(`Following ${T(THREAD[S.thread].t,1)}`,()=>{S.thread=o})},
  addline:e=>{const d=+e.dataset.d;sheet(`<div class="top"><h2>Add to your thread</h2></div><label class="note" for="ln">Something you noticed on Day ${d}, or a line you liked</label><textarea id="ln"></textarea><div class="btns"><button class="btn go" data-a="linesave" data-d="${d}">Add it</button></div>`,'Add to your thread');$('#ln').focus()},
  linesave:e=>{const x=$('#ln').value.trim(),d=+e.dataset.d;if(!x)return;const l={id:newId(),d,x};S.lines.push(l);save();render(1);toast('Added to your thread',()=>{S.lines=S.lines.filter(z=>z!==l)})},
  seal:()=>{const x=(DRAFT.letter||'').trim();if(!x)return;S.letter={x};DRAFT.letter='';justSealed=true;save();render();toast('Sealed until December 31')},
  unseal:()=>{const l=S.letter;S.letter=null;DRAFT.letter=l?l.x:'';save();go('letter');render()},
  open:e=>{const v=$('.env');v&&v.classList.add('out');setTimeout(()=>{S.opened=true;save();render(1)},matchMedia('(prefers-reduced-motion:reduce)').matches?0:480)},
  size:()=>{const z=[17,19,21,24],i=z.indexOf(S.fs);S.fs=z[(i+1)%z.length];save();$('#book').style.setProperty('--fs',S.fs+'px');onScroll()},
  back:()=>toDay(RD),
  fn:e=>{sheet(`<div class="top"><p class="q">${esc(e.dataset.n)}</p></div>`,'Translation')},
  demo:()=>demoSheet(),preset:e=>{preset(e.dataset.k);S.opened=false;save();closeSheet(1);go('today');render();scrollTo(0,0)},
  wipe:()=>{try{localStorage.removeItem(KEY)}catch(e){}const ed=S.ed,ch=S.chap;S=fresh();S.ed=ed;S.chap=ch;for(const k in DRAFT)delete DRAFT[k];keepDraft();preset('day9');closeSheet(1);go('today');render();toast('Cleared')},
  quote:()=>{const d=RD,x=picked;clearPick();DRAFT[d]=`“${x}” ${DRAFT[d]||''}`;if(S.done[d]){delete S.done[d]}if(!isRead(d))S.read.push(d);save();toDay(d,'ans')},
  keep:()=>{const l={id:newId(),d:RD,x:`“${picked}”`};S.lines.push(l);save();clearPick();toast(S.thread?'Added to your thread':'Saved. Choose a thread to see it.',()=>{S.lines=S.lines.filter(z=>z!==l)})}
};
document.addEventListener('click',e=>{if(e.target.classList.contains('veil')){closeSheet();return}const tb=e.target.closest('#tabs a');if(tb&&tb.getAttribute('href')==='#'+hNow()){e.preventDefault();render();scrollTo(0,0);return}const b=e.target.closest('[data-a]');if(!b||b.tagName==='FORM')return;const f=A[b.dataset.a];if(f){if(b.tagName!=='A'||b.dataset.a==='closego')e.preventDefault();f(b)}});
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.a!=='say')return;e.preventDefault();const i=$('input',f),x=i.value.trim(),d=+f.dataset.d;if(!x)return;S.mine.push({id:newId(),d,g:[S.g],x,t:nowT(),ts:Date.now(),typed:1});save();const id=i.id;render(1);const n=$('#'+id);n&&n.focus({preventScroll:true});chatter(S.g,d)});
// the letter-number sum from Day 185
const beast=t=>{const s=t.value.normalize('NFD').toLowerCase().replace(/[^a-z]/g,'').split(''),v=c=>{const i='abcdefghiklmnopqrstuvwxyz'.indexOf(c==='j'?'i':c);return i<9?i+1:(i-8)*10},n=s.reduce((a,c)=>a+v(c),0),o=$('#beastout');o.innerHTML=s.length?`${s.map(v).join(' + ')} = <b>${n}</b><br>${n===666?'Oh dear.':n>666?`${n-666} too many. You’re safe.`:`${666-n} short. You’re safe.`}`:''};
document.addEventListener('input',e=>{const t=e.target;if(t.id==='ans'){DRAFT[t.dataset.d]=t.value;keepDraft();$('#postbtn').disabled=!t.value.trim()}else if(t.id==='letter'){DRAFT.letter=t.value;keepDraft();$('#sealbtn').disabled=!t.value.trim()}else if(t.id==='chk'){S.checks[t.dataset.i]=t.value;save()}else if(t.id==='find'){QS=t.value;$('#exwrap').innerHTML=exploreView()}else if(t.dataset.beast!==undefined)beast(t)});
document.addEventListener('keydown',e=>{const v=$('.veil');if(!v)return;if(e.key==='Escape'){closeSheet()}else if(e.key==='Tab'){const f=$$('button,a[href],textarea,input',v).filter(x=>!x.disabled);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
/* pick a line while reading */
let picked='';const clearPick=()=>{const p=$('.pick');p&&p.remove();const s=getSelection();s&&s.removeAllRanges()};
document.addEventListener('selectionchange',()=>{const s=getSelection(),b=$('#book');if(!b)return;const x=s.toString().replace(/\s+/g,' ').trim();if(!x||x.length<4||!b.contains(s.anchorNode)){const p=$('.pick');if(p&&!p.contains(document.activeElement))p.remove();return}
  picked=x.length>280?x.slice(0,277).replace(/\s\S*$/,'')+'…':x;if(!$('.pick')){noToast();const p=document.createElement('div');p.className='pick';p.innerHTML=`<button data-a="quote">Quote in my answer</button><button data-a="keep">Add to my thread</button>`;document.body.append(p);p.addEventListener('pointerdown',e=>e.preventDefault())}});
/* ---------- the recording, played in the page ----------
   The next two unread chapters are fetched ahead and kept on the device, so play starts at once.
   All 365 files are next door on one site. If that can't be reached there's the Internet Archive, which is slower.
   A place that fails goes to the back of the line for the rest of the day. */
const au=document.createElement('audio');au.preload='auto';au.setAttribute('playsinline','');document.body.append(au);
const mbar=document.createElement('div');mbar.id='mini';mbar.hidden=true;document.body.append(mbar);
let AU={d:0,i:0,busy:false,err:false},READY={},prepping=false,shown='',looked=-1;
const RATES=[1,1.15,1.3,1.5,.85],DOWN=new Set(),HERE=location.href.split('#')[0];
const files=d=>{const e=AUD.d[d-1];return e?[[e[0],e[1],e[2]]].concat(e[3]?[[e[0],e[3],e[4]]]:[]):[]};
const lengthOf=d=>files(d).reduce((t,f)=>t+f[2],0),before=(d,i)=>files(d).slice(0,i).reduce((t,f)=>t+f[2],0);
const near=(d,i)=>{const [v,n]=files(d)[i];return new URL(`../war-and-peace-2027-audio-2/v${v+1}/${String(n).padStart(3,'0')}.m4a`,HERE).href};
const far=(d,i)=>mp3(files(d)[i][0],files(d)[i][1]).replace('//www.','//');
const siteOf=u=>/\.m4a$/.test(u)?'near':'far',mimeOf=u=>/\.m4a$/.test(u)?'audio/mp4':'audio/mpeg';
const places=(d,i)=>{const a=[near(d,i),far(d,i)];return [...a.filter(u=>!DOWN.has(siteOf(u))),...a.filter(u=>DOWN.has(siteOf(u)))]};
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


navStart();if(LIVE)boot();else{$('#demobtn').dataset.a='demo';render()}
window.__app={S:()=>S,preset,render,go,linkBook,nav:()=>NAV};
})();
