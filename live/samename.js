// two people with one name: who does each chapter mean?   node live/samename.js
const fs=require('fs');const S='/home/claude/app/src/';
const order=['icons','people','days','pages','extras','pics','january','february','march','april','may','june','july','august','september','october','november','december','roles'].filter(f=>fs.existsSync(S+f+'.js'));
const {P,WHODAY}=new Function(order.map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+`;return {P,WHODAY}`)();
const skip=new Set(['marya','aunt','oldprince','vicomte','mishka']),M={};const put=(t,id)=>{if(t)(M[t]=M[t]||new Set()).add(id)};
for(const id in P){const p=P[id];p.n.forEach(n=>{if(!skip.has(id))put(n,id);if(p.pre&&n)put(p.pre+n,id)});(p.f||[]).forEach(f=>put(f,id));p.al.forEach(a=>{if(/^[A-Z]/.test(a[0])&&!/[ ,]/.test(a[0])&&!['Marie','Masha'].includes(a[0]))put(a[0],id)})}
['Bruin','Míshka','Mishka'].forEach(t=>put(t,'mishka'));
const D=Object.entries(M).filter(([,s])=>s.size>1);const T=JSON.parse(fs.readFileSync('/tmp/chapters.json','utf8'));
for(const [t,s] of D){const c=[...s],out=[];T.forEach((x,i)=>{const d=i+1;if(new RegExp('(^|[^\\p{L}’])'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','u').test(x)){const w=(WHODAY[d]||'').split(' ');const id=c.find(i=>w.includes(i))||c.filter(i=>P[i].d<=d).pop()||c[0];out.push(d+':'+id+(c.find(i=>w.includes(i))?'':'?'))}});console.log(t,c.join('/'),'→',out.join(' ')||'(not in the text)')}
