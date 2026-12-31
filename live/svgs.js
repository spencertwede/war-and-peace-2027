// render svg figures and icons on one sheet
const fs=require('fs'),vm=require('vm');const {chromium}=require('playwright');
(async()=>{const S='/home/claude/app/src/';const order=['icons','people','days','pages','extras','pics','january','february','march','april','may','june','july','august','september','october','november','december','roles'].filter(f=>fs.existsSync(S+f+'.js'));
let src=order.map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+';globalThis.X={PG,ICON,P}';const ctx={console,localStorage:{getItem(){},setItem(){}}};ctx.globalThis=ctx;ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
const {PG,ICON,P}=ctx.X;const css=fs.readFileSync(S+'style.css','utf8');
const pages=(process.argv[2]||'').split(',').filter(Boolean),icons=(process.argv[3]||'').split(',').filter(Boolean),dark=process.argv[4]==='dark';
let h='';for(const p of pages)for(const s of PG[p].b){const m=String(s[1]).match(/<figure[\s\S]*?<\/figure>/g)||[];h+=m.join('')}
h=h.replace(/\{=?(?:P:)?(\w+)(?:@\w+)?\}/g,(m,id)=>P[id]?P[id].n[3]||P[id].n[2]:id);
const ic=icons.map(k=>`<div style="display:inline-block;margin:10px;text-align:center"><svg viewBox="0 0 96 96" width="120" height="120" style="background:var(--floor);border:1px solid #bbb;padding:12px;fill:currentColor">${ICON[k]}</svg><br><svg viewBox="0 0 96 96" width="34" height="34" style="fill:currentColor">${ICON[k]}</svg><br>${k}</div>`).join('');
const b=await chromium.launch();const pg=await b.newPage({viewport:{width:900,height:800},colorScheme:dark?'dark':'light',deviceScaleFactor:1.5});
await pg.setContent(`<html><style>${css}</style><body style="padding:20px"><div style="display:grid;grid-template-columns:400px 400px;gap:20px">${h}</div><div>${ic}</div></body></html>`);await pg.screenshot({path:'/tmp/svgs.png',fullPage:true});await b.close()})();
