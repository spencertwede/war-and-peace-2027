// dump.js: every word the readers see, as plain text, one piece to a line: where|text
const fs=require('fs');const S='/home/claude/app/src/';
const order=['icons','people','days','pages','extras','pics','january','february','march','april','may','june','july','august','september','october','november','december','roles'];
const X=new Function(order.map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+';return {P,PG,DAY,WHODAY,WALL,AFTER,SHOW,FACE,LEC,PIC,THREAD,ROLE,EDK}')();
const {P,PG,DAY,WALL,AFTER,SHOW,FACE,LEC,PIC,THREAD,ROLE,EDK}=X,ei=EDK.indexOf('app');
let D=364; /* the day it's being read on: a baby grows up, and goes by another name */
const now=id=>{let r=P[id];for(const g of P[id].grow||[])if(D>=g[0])r=g[1];return r};
const nm=(id,full)=>{const p=now(id);return (full?(p.pre||''):'')+(p.n[ei]||p.n[2]||p.n[0])};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),OPENS=/(?:<(?:p|li|d[dt]|t[dh]|h\d|figcaption)\b[^>]*>|[.!?][”’)]*\s)(?:<[^>]+>|[“(])*$/,STARTS=/^(?:<[^>]+>|[“(])*$/,opens=(z,i)=>i<90&&STARTS.test(z.slice(0,i))||OPENS.test(z.slice(Math.max(0,i-90),i));
const T=s=>String(s).replace(/\{(P:|=)?(\w+)(?:@(\w+))?\}/g,(m,k,id,ed,i,z)=>P[id]?(opens(z,i)?cap:x=>x)(nm(id,k==='P:')):m).replace(/<\/(p|li|h\d|figcaption|td|dt|dd|text|b|section|figure)>/g,'$& ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const out=[],o=(k,s)=>{s=T(s);if(s)out.push(k+'|'+s)};
for(let d=1;d<=364;d++){const a=DAY[d];D=d;for(const k of 'tbaqr')o(`${d}.${k}`,a[k]);for(const [w,l] of [['wall',WALL[d]],['after',AFTER[d]]])(l||[]).forEach(x=>{if(Array.isArray(x))o(`${d}.${w}`,x[1])})}
for(const l of LEC){D=l.d||364;o(l.id+'.t',l.t);o(l.id+'.s',l.s);l.b.forEach((s,i)=>{if(s[0])o(`${l.id}.h${i}`,s[0]);o(`${l.id}.b${i}`,s[1])});o(l.id+'.ask',l.ask)}
for(const k in PG){const p=PG[k];D=p.d||364;o(`page.${k}.t`,p.t);o(`page.${k}.s`,p.s);p.b.forEach((s,i)=>{if(s[0])o(`page.${k}.h${i}`,s[0]);o(`page.${k}.b${i}`,s[1])});(SHOW[k]||[]).forEach(x=>{if(Array.isArray(x))o(`page.${k}.cap`,x[1])})}
D=364;for(const id in P){const p=P[id];o(`who.${id}.ro`,p.ro);if(p.ob)o(`who.${id}.ob`,p.ob);if(p.re)o(`who.${id}.re`,p.re);(p.so||[]).forEach(s=>o(`who.${id}.${s[0]}`,s[1]));(p.ti||[]).forEach(t=>o(`who.${id}.ti`,t[1]));(p.al||[]).forEach(a=>{o(`who.${id}.al`,a[0]);o(`who.${id}.al2`,a[1])})}
for(const id in ROLE)ROLE[id].forEach(r=>{D=r[0];o(`role.${id}.${r[0]}`,r[1])});
for(const k in THREAD){o(`thread.${k}.t`,THREAD[k].t);o(`thread.${k}.q`,THREAD[k].q);for(const d in THREAD[k].n)D=+d,o(`thread.${k}.${d}`,THREAD[k].n[d])}
D=364;for(const k in PIC){o(`pic.${k}.a`,PIC[k].a||'');o(`pic.${k}.t`,PIC[k].t);if(PIC[k].n)o(`pic.${k}.n`,PIC[k].n)}
fs.writeFileSync('/home/claude/out/all.txt',out.join('\n')+'\n');console.log(out.length,'pieces',out.join(' ').split(/\s+/).length,'words');
