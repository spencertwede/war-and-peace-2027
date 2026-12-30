const fs=require('fs'),http=require('http'),path=require('path'),vm=require('vm');
const SITE='/home/claude/site/',PORT=+process.argv[2]||8001;
class Sheet{constructor(n){this.n=n;this.d=[];this.hidden=false}
 getLastRow(){for(let i=this.d.length;i>0;i--)if((this.d[i-1]||[]).some(v=>v!==''&&v!=null))return i;return 0}
 getMaxRows(){return 1000}
 getRange(r,c,nr=1,nc=1){const s=this,o={getValues(){const a=[];for(let i=0;i<nr;i++){const w=[];for(let j=0;j<nc;j++){const v=(s.d[r-1+i]||[])[c-1+j];w.push(v==null?'':v)}a.push(w)}return a},getValue(){return this.getValues()[0][0]},
  setValues(a){if(a.length!==nr||a.some(x=>x.length!==nc))throw new Error(`size mismatch ${a.length}x${a[0].length} into ${nr}x${nc} on ${s.n}`);a.forEach((w,i)=>w.forEach((v,j)=>{const R=s.d[r-1+i]=s.d[r-1+i]||[];if(typeof v==='string'&&v[0]==="'")v=v.slice(1);else if(typeof v==='string'&&v[0]==='=')v='#FORMULA!';R[c-1+j]=v}));return o},setValue(v){return this.setValues([[v]])},
  setNumberFormat(){return o},setFontWeight(){return o},setBackground(){return o},setFontColor(){return o}};return o}
 appendRow(a){this.getRange(this.getLastRow()+1,1,1,a.length).setValues([a])} setFrozenRows(){} hideColumns(){} hideSheet(){this.hidden=true}}
const book={s:{Sheet1:new Sheet('Sheet1')},getSheetByName(n){return this.s[n]||null},insertSheet(n){return this.s[n]=new Sheet(n)},deleteSheet(x){delete this.s[x.n]},setActiveSheet(){},getId:()=>'BOOK',getSpreadsheetTimeZone:()=>'America/Denver',setSpreadsheetTimeZone(){}};
const props={},mail=[],trig=[],log=[];let url='http://x/dev';
const fmt=(d,z,f)=>f==='yyyy-MM-dd'?(global.__today||'2026-12-29'):d.toISOString();
const G={console,JSON,Math,Date,String,Number,Array,Object,
 SpreadsheetApp:{getActiveSpreadsheet:()=>book,openById:()=>book,flush(){},getUi:()=>({ButtonSet:{OK:1,YES_NO:2},Button:{YES:'yes'},alert:(t,m)=>{log.push(m);return 'yes'},createMenu:()=>{const m={addItem:()=>m,addSeparator:()=>m,addToUi(){}};return m}})},
 PropertiesService:{getScriptProperties:()=>({setProperty:(k,v)=>props[k]=v,getProperty:k=>props[k]})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
 ContentService:{MimeType:{JSON:1},createTextOutput:t=>({t,setMimeType(){return this}})},HtmlService:{createHtmlOutput:t=>({t,setTitle(){return this}})},
 Utilities:{getUuid:()=>require('crypto').randomUUID(),formatDate:fmt},ScriptApp:{getService:()=>({getUrl:()=>url}),getProjectTriggers:()=>trig,deleteTrigger:t=>trig.splice(trig.indexOf(t),1),newTrigger:f=>({timeBased(){return this},everyDays(){return this},atHour(){return this},inTimezone(){return this},create(){trig.push({getHandlerFunction:()=>f})}})},
 MailApp:{sendEmail:o=>mail.push(o),getRemainingDailyQuota:()=>100-mail.length},UrlFetchApp:{fetch:u=>({getContentText:()=>fs.readFileSync(SITE+u.split('/').pop(),'utf8')})},Session:{getScriptTimeZone:()=>'America/Denver',getEffectiveUser:()=>({getEmail:()=>'spencer@example.com'})},Logger:{log:m=>log.push(m)}};
vm.createContext(G);vm.runInContext(fs.readFileSync(__dirname+'/Code.gs','utf8'),G);
const run=f=>vm.runInContext(f+'()',G);
let slow=0,down=false,reqs=[];
http.createServer((q,r)=>{const u=new URL(q.url,'http://x');r.setHeader('Access-Control-Allow-Origin','*');
 if(u.pathname==='/_ctl'){let b='';q.on('data',c=>b+=c).on('end',()=>{let v;try{v=eval(b)}catch(e){v='ERR '+e.stack}r.end(JSON.stringify(v===undefined?null:v))});return}
 if(q.method==='POST'){let b='';q.on('data',c=>b+=c).on('end',()=>{if(down){r.destroy();return}setTimeout(()=>{const o=G.doPost({postData:{contents:b}});reqs.push([b,o.t]);r.end(o.t)},slow)});return}
 let f=path.join(SITE,decodeURIComponent(u.pathname));if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f)){r.statusCode=404;r.end('no');return}
 const t={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'}[path.extname(f)]||'text/plain';r.setHeader('Content-Type',t+(t.startsWith('text')?'; charset=utf-8':''));r.end(fs.readFileSync(f))}).listen(PORT,()=>console.log('up'));
