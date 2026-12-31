// print a month's notes, pages and lectures as plain text for proofreading
const fs=require('fs');const S='/home/claude/app/src/';const [,, what,a,b]=process.argv;
const order=['icons','people','days','pages','extras','pics','january','february','march','april','may','june','july','august','september','october','november','december','roles'].filter(f=>fs.existsSync(S+f+'.js'));
const code=order.map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n');
const R=new Function(code+`;return {DAY,PG,LEC,P,WHODAY}`)();
const T=x=>String(x).replace(/<svg[\s\S]*?<\/svg>/g,'[drawing]').replace(/<\/p>\s*<p>/g,'\n    ').replace(/<[^>]+>/g,'').replace(/\{(?:P:)?(\w+)\}/g,(m,i)=>R.P[i]?i[0].toUpperCase()+i.slice(1):m).replace(/\{=(\w+)\}/g,(m,i)=>i[0].toUpperCase()+i.slice(1));
if(what==='days')for(let d=+a;d<=+b;d++){const x=R.DAY[d];console.log(`\n== ${d} ${x.t}\n b: ${T(x.b)}\n a: ${T(x.a)}\n q: ${T(x.q)}\n r: ${T(x.r)}`)}
if(what==='pages')for(const[k,p]of Object.entries(R.PG))if(p.d>=+a&&p.d<=+b)console.log(`\n== ${k} [${p.d}] ${p.t}\n  s: ${T(p.s)}\n`+p.b.map(x=>`  # ${x[0]}${x[2]?` (from ${x[2]})`:''}\n    ${T(x[1])}`).join('\n')+`\n  x: ${(p.x||[]).join(' ')} | src: ${(p.src||[]).map(z=>z[0]).join('; ')}`);
if(what==='lec')for(const l of R.LEC)if(l.at>=+a&&l.at<=+b)console.log(`\n== ${l.id} [${l.at}] ${l.t}\n  s: ${T(l.s)}\n`+l.b.map(x=>`  # ${x[0]}\n    ${T(x[1])}`).join('\n')+`\n  ask: ${l.ask}`);
if(what==='people')for(const[k,p]of Object.entries(R.P)){const so=(p.so||[]).filter(z=>z[0]>=+a&&z[0]<=+b);if(so.length)console.log(`\n== ${k} (${p.n?.[0]?.[0]||p.n?.[0]||''}) ${T(p.ro||'')} met ${p.met}\n`+so.map(z=>`   ${z[0]}: ${T(z[1])}`).join('\n')+(p.d>=+a?`\n   re: ${p.re||''}\n   ti: ${JSON.stringify(p.ti||[])}\n   al: ${JSON.stringify(p.al||[])}`:''))}
