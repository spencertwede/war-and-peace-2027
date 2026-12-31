const fs=require('fs'),vm=require('vm');
const order=['icons','people','days','pages','extras','pics','january','february','march','april','may','june','july','august','september','october','november','december','roles'].filter(f=>fs.existsSync(`/home/claude/app/src/${f}.js`));
let src='';for(const f of order)src+=fs.readFileSync(`/home/claude/app/src/${f}.js`,'utf8')+'\n';
src+=';globalThis.X={DAY,PG,LEC,P,WHODAY,THREAD,WALL,AFTER,PIC,SHOW,CLAN,FACE,ICON}';
const ctx={console,localStorage:{getItem(){},setItem(){}}};ctx.globalThis=ctx;ctx.window=ctx;vm.createContext(ctx);
try{vm.runInContext(src,ctx)}catch(e){console.log('ERR',e.message);process.exit(1)}
const {DAY,PG,LEC,THREAD,P,WALL,AFTER,PIC,SHOW,ICON,WHODAY,FACE}=ctx.X;const wc=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\{[^}]*\}/g,'N').trim().split(/\s+/).filter(Boolean).length;
const [a,b]=[+process.argv[2]||61,+process.argv[3]||120];
const mon=(x,y)=>{const o={b:0,a:0,q:0,r:0,n:0};for(let d=x;d<=y;d++){const D=DAY[d];if(!D)continue;o.n++;for(const k of 'baqr')o[k]+=wc(D[k])}return Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='n'?v:Math.round(v/o.n)]))};
console.log('march',mon(61,90),'this',mon(a,b));
for(let d=a;d<=b;d++){const D=DAY[d];if(D)console.log(d,D.t,'| b',wc(D.b),'a',wc(D.a),'q',wc(D.q),'r',wc(D.r))}
const pl=(d1,d2)=>Object.entries(PG).filter(([k,p])=>p.d>=d1&&p.d<=d2).map(([k,p])=>k+':'+p.b.reduce((s,x)=>s+wc(x[1]),0)).join('  ');
console.log('march pages',pl(61,90));console.log('this pages',pl(a,b));console.log('lectures',LEC.map(l=>l.id.slice(8)+':'+l.b.reduce((s,x)=>s+wc(x[1]),0)).join(' '));
// references
for(let d=a;d<=b;d++){for(const id of (WHODAY[d]||'').split(' '))if(!P[id])console.log('no person',d,id);for(const g of DAY[d].g||[])if(!PG[g])console.log('no page',d,g);for(const w of [...(WALL[d]||[]),...(AFTER[d]||[])]){const k=Array.isArray(w)?w[0]:w;if(!PIC[k])console.log('no picture',d,k)}}
for(const [k,p] of Object.entries(PG)){for(const x of p.x||[])if(!PG[x])console.log('page',k,'links to missing',x)}
for(const l of LEC)for(const x of l.x||[])if(!PG[x])console.log('lecture',l.id,'links to missing',x);
for(const [k,v] of Object.entries(SHOW))for(const n of v){const z=Array.isArray(n)?n[0]:n;if(!PIC[z])console.log('show',k,'missing',z)}
for(const [k,p] of Object.entries(P))if(!ICON[p.ic])console.log('no icon',k,p.ic);
for(const k of Object.keys(PG))if(!SHOW[k]&&PG[k].d>=a)console.log('page without a picture',k);
const used=new Set(Object.values(WALL).concat(Object.values(AFTER),Object.values(SHOW)).flat().map(x=>Array.isArray(x)?x[0]:x).concat(Object.values(FACE).flat().map(x=>Array.isArray(x)?x[0]:x),LEC.map(l=>l.pic)));
console.log('pictures never shown:',Object.keys(PIC).filter(k=>!used.has(k)).join(' '));
