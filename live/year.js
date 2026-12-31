// year.js: a check of the whole year's content, without a browser
const fs=require('fs');const S='/home/claude/app/src/';
const order=['icons','people','days','pages','extras','pics','january','february','march','april','may','june','july','august','september','october','november','december','roles'];
const X=new Function(order.map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+';return {P,PG,DAY,WHODAY,WALL,AFTER,SHOW,FACE,LEC,PIC,THREAD,ICON,CLAN,ROLE,CHECK}')();
const {P,PG,DAY,WHODAY,WALL,AFTER,SHOW,FACE,LEC,PIC,THREAD,ICON,CLAN,ROLE}=X;const out=[],say=(...a)=>out.push(a.join(' '));
const plan=JSON.parse(fs.readFileSync(S+'plan.json','utf8'));
console.log('days',Object.keys(DAY).length,'people',Object.keys(P).length,'deep dives',Object.keys(PG).length,'lectures',LEC.length,'pictures',Object.keys(PIC).length);
for(let d=1;d<=364;d++){const a=DAY[d];if(!a){say(d,'no notes');continue}
  for(const k of ['t','b','a','q','r'])if(!a[k])say(d,'no',k);
  if(!WALL[d]||!WALL[d].length)say(d,'no picture');if(!(d in WHODAY))say(d,'no cast');
  for(const g of a.g||[]){if(!PG[g])say(d,'missing page',g);else if(PG[g].d>d)say(d,'page',g,'opens on',PG[g].d)}
  for(const id of (WHODAY[d]||'').split(' ').filter(Boolean)){if(!P[id])say(d,'missing person',id);else if(P[id].d>d)say(d,id,'is introduced on',P[id].d)}}
// tokens
const walk=(o,f,path='')=>{if(typeof o==='string')f(o,path);else if(o&&typeof o==='object')for(const k in o)walk(o[k],f,path+'.'+k)};
for(const [n,o] of Object.entries({DAY,PG,LEC,PIC,THREAD,ROLE,P}))walk(o,(s,p)=>{for(const m of s.matchAll(/\{(?:P:|=)?(\w+)(?:@\w+)?\}/g))if(!P[m[1]])say(n+p,'unknown name',m[0]);
  const t=s.replace(/<[^>]+>/g,' ');if(/['"]/.test(t)&&!/^https?:/.test(s)&&!/style=|d="|viewBox/.test(s)&&!/data-/.test(s))say(n+p,'straight quote:',t.slice(0,80));
  const u=t.replace(/“[^”]*”/g,'');if(/—/.test(u)&&!/src|\.re$/.test(p))say(n+p,'dash:',u.slice(Math.max(0,u.indexOf('—')-30),u.indexOf('—')+30));
  if(/\b(colour|favour|honour|grey|theatre|neighbour|travell|realis|recognis|organis|centre|moustache)/i.test(t)&&!/“[^”]*\b(colour|favour|honour|grey|theatre|neighbour|travell|realis|recognis|organis|centre|moustache)/i.test(t)&&!/https?:/.test(s)&&!/\.ic$/.test(p))say(n+p,'British spelling:',(t.match(/\S*(colour|favour|honour|grey|theatre|neighbour|travell|realis|recognis|organis|centre|moustache)\S*/i)||[''])[0])});
// pages
const linked=new Set();for(const d in DAY)(DAY[d].g||[]).forEach(g=>linked.add(g));for(const k in PG)(PG[k].x||[]).forEach(g=>linked.add('x:'+g));for(const id in P)(P[id].rows||[]).forEach(g=>linked.add('x:'+g));LEC.forEach(l=>(l.x||[]).forEach(g=>{linked.add('x:'+g);if(!PG[g])say(l.id,'missing page',g)}));
for(const k in PG){const p=PG[k];if(!linked.has(k)&&p.d<365)say('page',k,'day',p.d,linked.has('x:'+k)?'only linked from other pages':'not linked at all');(p.x||[]).forEach(g=>{if(!PG[g])say(k,'missing page',g)});if(!p.src||!p.src.length)say(k,'no sources');(p.src||[]).forEach(s=>{if(!/^https?:\/\//.test(s[1]))say(k,'bad source',s)});if(!SHOW[k])say(k,'no picture')}
// pictures: one wall each, unless it has another caption
const at={};for(const d in WALL)WALL[d].forEach(x=>{const k=Array.isArray(x)?x[0]:x;if(!PIC[k])say(d,'missing picture',k);(at[k]=at[k]||[]).push([d,Array.isArray(x)])});for(const k in at)if(at[k].length>1&&at[k].filter(z=>!z[1]).length>1)say('picture',k,'is on days',at[k].map(z=>z[0]).join(', '));
for(const o of [AFTER,SHOW,FACE])for(const d in o)o[d].forEach(x=>{const k=Array.isArray(x)?x[0]:x;if(!PIC[k])say(d,'missing picture',k)});
// lectures
LEC.forEach((l,i)=>{const z=new Date(Date.UTC(2027,0,l.at)),n=z.toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'});if(z.getUTCDay())say(l.id,'isn’t a Sunday');if(n!==l.date)say(l.id,l.date,'should be',n);if(!l.src||!l.src.length)say(l.id,'no sources');if(!PIC[l.pic])say(l.id,'missing picture',l.pic)});
// people
for(const id in P){const p=P[id];if(!ICON[p.ic]&&p.ic!=='frame')say(id,'no icon',p.ic);const so=p.so||[];for(let i=1;i<so.length;i++)if(so[i][0]<so[i-1][0])say(id,'days out of order',so[i-1][0],so[i][0]);if(so.length&&so[0][0]<p.d)say(id,'line on',so[0][0],'before day',p.d);(p.ti||[]).forEach(t=>{if(!P[t[0]])say(id,'missing tie',t[0])});(p.rows||[]).forEach(g=>{if(!PG[g])say(id,'missing page',g)});const seen=new Set();so.forEach(s=>{if(seen.has(s[0]))say(id,'two lines on',s[0]);seen.add(s[0])})}
for(const id in ROLE)for(const r of ROLE[id])if(!P[id])say('role for nobody',id);
const inClan=new Set(CLAN.flatMap(c=>c[1].split(' ')));for(const id of inClan)if(id&&!P[id])say('clan: nobody called',id);for(const id in P)if(!inClan.has(id)&&id!=='aunt')say('in no family group:',id);
for(const k in THREAD){const n=Object.keys(THREAD[k].n).map(Number);if(n.some(d=>d<1||d>364))say('thread',k,'bad day');const gaps=[];n.sort((a,b)=>a-b).forEach((d,i)=>{if(i&&d-n[i-1]>25)gaps.push(n[i-1]+'-'+d)});console.log('thread',k,n.length,'notes, last',n[n.length-1],gaps.length?'gaps '+gaps.join(' '):'')}
const srcs=new Set();for(const k in PG)PG[k].src.forEach(s=>srcs.add(s[1]));LEC.forEach(l=>(l.src||[]).forEach(s=>srcs.add(s[1])));console.log('different sources',srcs.size,'on',new Set([...srcs].map(u=>new URL(u).host)).size,'sites');
console.log(out.length,'things to look at');out.forEach(o=>console.log(' ',o));
