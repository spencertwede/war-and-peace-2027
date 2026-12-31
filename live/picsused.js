// which pictures are already on the walls: node live/picsused.js            -> every key | artist | title
//                                          node live/picsused.js "regex" …  -> is a title used yet?
const fs=require('fs');const S='/home/claude/app/src/';
const order=['icons','people','days','pages','extras','pics','january','february','march','april','may','june','july','august','september','october','november','december','roles'].filter(f=>fs.existsSync(S+f+'.js'));
const R=new Function(order.map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+`;return {PIC}`)();
const a=process.argv.slice(2);const L=Object.entries(R.PIC).map(([k,p])=>`${k} | ${p.a} | ${String(p.t).replace(/<[^>]+>/g,'')}`);
if(!a.length)console.log(L.join('\n'));
for(const x of a){const m=L.filter(l=>new RegExp(x,'i').test(l));console.log((m.length?'USED  ':'free  ')+x+(m.length?'  -> '+m.slice(0,3).join('  ;  '):''))}
