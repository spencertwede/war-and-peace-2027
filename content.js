// Objects that stand in for Tolstoy's people. 96x96, one color, cut lines in the background color.
const ICON=(()=>{

  const pt=(cx,cy,r,a)=>[(cx+r*Math.cos(a)).toFixed(2),(cy+r*Math.sin(a)).toFixed(2)];
  const star=(cx,cy,R,r,n)=>{let d='';for(let i=0;i<n*2;i++){const p=pt(cx,cy,i%2?r:R,Math.PI*i/n-Math.PI/2);d+=(i?'L':'M')+p.join(' ')}return d+'Z'};
  const c='class="cut"',l='class="ln"';
  const beads=(()=>{let s='';for(let i=0;i<=12;i++){const t=Math.PI*(i/12),x=48-34*Math.cos(t),y=20+38*Math.sin(t),r=i===6?0:2.6+1.7*Math.sin(t);if(r)s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`}return s})();
  return {
    card:`<path d="M12 31 76 18l8 44-64 13z"/><path ${c} d="m22 39 40-8M24 47l48-9.700M26 55l30-6"/><circle cx="72" cy="59" r="8.500"/><circle ${c} cx="72" cy="59" r="4.200"/>`,
    star:`<path d="${star(48,48,40,17,8)}"/><circle ${c} cx="48" cy="48" r="13"/><path ${c} d="M48 39v18M39 48h18"/>`,
    necklace:`${beads}<path d="M48 55l9 10-9 16-9-16z"/><path ${c} d="M39.500 65h17"/>`,
    lorgnette:`<g transform="rotate(-24 48 48)"><path fill-rule="evenodd" d="M30 26a16 16 0 1 0 .1 0zm0 6a10 10 0 1 1-.1 0zM62 26a16 16 0 1 0 .1 0zm0 6a10 10 0 1 1-.1 0z"/><path d="M43 38h6v6h-6zM72 50l8 2-7 38h-7z"/></g>`,
    glass:`<g transform="rotate(16 48 48)"><path d="M28 12h40c2 24-4 36-17 39v24h14v7H31v-7h14V51C32 48 26 36 28 12z"/><path ${c} d="M32 27h32"/></g><circle cx="80" cy="24" r="3"/><circle cx="86" cy="33" r="2"/>`,
    workbag:`<path d="M30 34h36c12 12 16 24 14 36-2 10-10 13-32 13S18 80 16 70c-2-12 2-24 14-36z"/><path d="M34 13c-3 7 0 13 4 17h20c4-4 7-10 4-17-5 4-9 4-14 0-5 4-9 4-14 0z"/><path ${l} d="M22 32c16 5 36 5 52 0"/><path ${c} d="M30 60c6-8 12 8 18 0s12 8 18 0"/><path ${l} d="M60 88 90 50"/><path ${l} style="stroke-width:1.600" d="M90 50c6-8-6-12-2-22"/>`,
    saber:`<path d="M10 74C34 72 62 52 80 14c0 34-26 62-64 68z"/><path d="M8 66l14 20-5 4L3 70z"/><path ${l} d="M12 84c-8 4-8 10-2 9"/><path ${c} d="M26 73c20-6 36-20 46-38"/>`,
    specs:`<path fill-rule="evenodd" d="M25 33a18 18 0 1 0 .1 0zm0 6a12 12 0 1 1-.1 0zM71 33a18 18 0 1 0 .1 0zm0 6a12 12 0 1 1-.1 0z"/><path ${l} style="stroke-width:5" d="M42 47c3-5 9-5 12 0M8 46 3 34M88 46l5-12"/><path d="M17 45l7-4-10 14z M63 45l7-4-10 14z" opacity=".55"/>`,
    dish:`<path d="M14 62a34 34 0 0 1 68 0z"/><path d="M6 66h84l-8 9H14z"/><circle cx="48" cy="22" r="5"/><path ${c} d="M24 54c2-9 8-15 16-18"/>`,
    scales:`<path d="M45 14h6v62h13v7H32v-7h13z"/><circle cx="48" cy="14" r="5"/><path ${l} d="M14 26c20 6 48-2 68-4"/><path ${l} style="stroke-width:1.800" d="M14 26 4 52M14 26l10 26M82 22 72 44M82 22l10 22"/><path d="M1 52h26c-2 9-7 12-13 12S3 61 1 52zM69 44h26c-2 9-7 12-13 12s-11-3-13-12z"/>`,
    door:`<path fill-rule="evenodd" d="M18 8h60v80h-6V14H24v74h-6z"/><path d="M30 18l30 8v58l-30 8z"/><circle ${c} cx="54" cy="56" r="1.800"/><path ${c} d="M36 28l18 4.500v16L36 45zM36 54l12 2.500v16.500L36 77"/>`,
    scroll:`<path d="M20 16h46c8 0 12 5 12 11s-4 9-8 9h-4v44c0 5-4 8-9 8H22c5 0 8-3 8-8V26c0-6-4-10-10-10z"/><path ${c} d="M38 30h20M38 40h20M38 50h14"/><circle cx="68" cy="72" r="10"/><circle ${c} cx="68" cy="72" r="5"/><path d="M62 80l-3 13 9-5 9 5-3-13z"/>`,
    bottle:`<g transform="translate(8 0)"><path d="M34 6h12v18c0 6 11 9 11 20v30H23V44c0-11 11-14 11-20z"/><path ${c} d="M23 50h34M23 64h34M34 13h12"/></g><path d="M4 78 92 86v7H4z"/>`,
    purse:`<path d="M16 42c0-16 14-22 32-22s32 6 32 22c0 26-12 36-32 36S16 68 16 42z"/><path ${c} d="M20 42h56"/><path d="M42 16a6 6 0 1 1 .1 0zM54 16a6 6 0 1 1 .1 0z"/><circle ${c} cx="48" cy="58" r="9"/><ellipse cx="80" cy="84" rx="12" ry="5"/><ellipse cx="80" cy="76" rx="12" ry="5"/><path ${c} d="M69 79c4 3 18 3 22 0"/>`,
    paw:`<path d="M48 46c14 0 28 12 28 25 0 9-7 13-14 12-6-1-9-3-14-3s-8 2-14 3c-7 1-14-3-14-12 0-13 14-25 28-25z"/><ellipse cx="16" cy="46" rx="7" ry="9.500" transform="rotate(-28 16 46)"/><ellipse cx="33" cy="30" rx="7" ry="10" transform="rotate(-10 33 30)"/><ellipse cx="52" cy="26" rx="7" ry="10"/><ellipse cx="70" cy="32" rx="7" ry="10" transform="rotate(14 70 32)"/><ellipse cx="85" cy="49" rx="6.500" ry="9" transform="rotate(30 85 49)"/><path ${l} style="stroke-width:3" d="M10 34 6 27M30 17l-1-8M52 13V5M74 19l3-7M90 38l4-5"/>`,
    letter:`<path d="M8 22h80v54H8z"/><path ${c} d="M8 24l40 30 40-30"/><circle cx="48" cy="54" r="11" class="onbg"/><circle ${c} cx="48" cy="54" r="11"/><path ${c} d="M44 54h8M48 50v8"/>`,
    plate:`<path fill-rule="evenodd" d="M48 20a28 28 0 1 0 .1 0zm0 9a19 19 0 1 1-.1 0z"/><circle cx="48" cy="48" r="13"/><path d="M6 18h2.500v16H11V18h2.500v16H16V18h2.500v20c0 4-2 6-4 6.500V80h-5V44.500C7 44 6 42 6 38zM80 18c8 4 9 14 8 26h-4v36h-5V18z"/>`,
    snuff:`<ellipse cx="48" cy="50" rx="40" ry="27"/><ellipse ${c} cx="48" cy="48" rx="30" ry="19"/><path ${c} style="fill:var(--ibg,#fff);stroke:none" d="M50 33c5 0 8 4 7 9l3 5-3 1c0 5-2 6-6 5v4c5 1 9 3 11 7-7 3-19 4-29 1 2-5 5-7 9-8v-5c-4-9 0-19 8-19z"/>`,
    hat:`<path d="M4 62c14-6 20-30 44-34 24 4 30 28 44 34-14 8-30 6-44 2-14 4-30 6-44-2z"/><path ${c} d="M48 30v32"/><circle ${c} cx="56" cy="46" r="4.500"/><path d="M52 28C54 14 64 6 74 6c-2 8-8 18-17 24z"/>`,
    frame:`<path fill-rule="evenodd" d="M16 8h64v80H16zm7 7v66h50V15z"/><path fill-rule="evenodd" d="M29 21h38v54H29zm2.500 2.500v49h33v-49z"/>`,
  };
})();
const icon=(k,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 96 96" aria-hidden="true">${ICON[k]||ICON.frame}</svg>`;
/* drawn on a 48 grid */
Object.entries({
 book:'<path d="M24 13c-5-4-11-5-18-4v27c7-1 13 0 18 4 5-4 11-5 18-4V9c-7-1-13 0-18 4z"/><path d="M24 14v25" class="ln thin cut"/>',
 wig:'<path d="M12 24c0-9 5-15 12-15s12 6 12 15c-3-3-4-5-5-8-4 2-10 2-14 0-1 3-2 5-5 8z"/><ellipse cx="11" cy="27" rx="5" ry="3"/><ellipse cx="11" cy="33" rx="5" ry="3"/><ellipse cx="37" cy="27" rx="5" ry="3"/><ellipse cx="37" cy="33" rx="5" ry="3"/><path d="M22 34h4l1 8h-6z"/>',
 dividers:'<circle cx="24" cy="9" r="4.500"/><path d="M22 13L11 42M26 13l11 29" class="ln"/><path d="M15 31q9 5 18 0" class="ln thin"/>',
 boot:'<path fill-rule="evenodd" d="M14 6h14v21c4 1 12 3 13 8v5H14zM24 34a3.200 2.400 0 106.400 0 3.200 2.400 0 00-6.400 0z"/><path d="M13 42h29v3H13z"/>',
 mask:'<path fill-rule="evenodd" d="M9 9c10 4 20 4 30 0 1 16-3 28-15 32C12 37 8 25 9 9zm7 10c0 3 6 4 7 1-2-2-5-2-7-1zm9 1c1 3 7 2 7-1-2-1-5-1-7 1zM16 27c4 7 12 7 16 0-5 2-11 2-16 0z"/>',
 laugh:'<path fill-rule="evenodd" d="M24 6a18 18 0 100 36 18 18 0 000-36zM13 25h22c0 8-5 12-11 12s-11-4-11-12z"/><path d="M13 19l5-3 4 3M26 19l4-3 5 3" class="ln thin cut"/>',
 bandage:'<path d="M24 6c-9 0-14 6-14 14 0 4 1 6 1 9 1 8 6 13 13 13s12-5 13-13c0-3 1-5 1-9 0-8-5-14-14-14z"/><path d="M10 16l28 6M10 21l28 6" class="ln cut"/>',
 icon:'<path d="M14 6l10 9L34 6" class="ln thin"/><path fill-rule="evenodd" d="M24 14a11 14 0 100 28 11 14 0 000-28zm0 3.600a7.600 10.400 0 110 20.800 7.600 10.400 0 010-20.800z"/><circle cx="24" cy="25" r="3"/><path d="M18.500 36c0-4 2.500-6 5.500-6s5.500 2 5.500 6z"/>',
 clock:'<path fill-rule="evenodd" d="M24 7a17 17 0 100 34 17 17 0 000-34zm0 4a13 13 0 110 26 13 13 0 010-26z"/><path d="M24 24V14M24 24l6-5" class="ln"/><path d="M12 40l-3 5M36 40l3 5" class="ln"/>',

 doll:'<circle cx="24" cy="13" r="7"/><path d="M24 20l-11 19q11 5 22 0z"/><path d="M19 23l-9 6 1.500 2.400 8-4zm10 0l9 6-1.500 2.400-8-4z"/><path d="M18 40h4v5h-4zm8 0h4v5h-4z"/><path d="M26 6l-2 4 2.500 2-2 4" class="ln thin cut"/>',
 moustache:'<path d="M24 22c-3-4-8-4-10 0-1.600 3-5 4-9 2 1 7 7 9 12 7 3.500-1.400 6-4 7-6 1 2 3.500 4.600 7 6 5 2 11 0 12-7-4 2-7.400 1-9-2-2-4-7-4-10 0z"/>',
 kitten:'<path d="M15 10l5 4h8l5-4 1 9c0 5-3 8-6 9 4 3 6 8 6 14H15c0-6 1-11 5-14-3-1-6-4-6-9z"/><path d="M34 42c6 0 8-4 7-9" class="ln"/><circle cx="20.500" cy="19.500" r="1.500" class="hole"/><circle cx="28.500" cy="19.500" r="1.500" class="hole"/>',
 ice:'<path d="M12 24h24l-9 11v5h6v3H15v-3h6v-5z"/><path d="M14 22a10 9 0 0120 0z"/><path d="M24 13c-4-2-6-5-6-8 3 0 5 1.500 6 4 1-2.500 3-4 6-4 0 3-2 6-6 8z"/>',
 mirror:'<path fill-rule="evenodd" d="M24 5a13 13 0 100 26 13 13 0 000-26zm0 4a9 9 0 110 18 9 9 0 010-18z"/><path d="M22 31h4l1.500 13h-7z"/><path d="M19 16l5-4" class="ln thin"/>',
 rings:'<ellipse cx="15" cy="14" rx="8" ry="4.500" class="ln"/><ellipse cx="29" cy="22" rx="6" ry="3.400" class="ln"/><ellipse cx="38" cy="30" rx="4" ry="2.300" class="ln thin"/><path d="M8 38h22a5 5 0 005-5h5a10 10 0 01-10 10H8z"/>',
 pipe:'<path d="M5 12l24 21" class="ln"/><path d="M27 29h13v3a7 7 0 01-7 7 7 7 0 01-6-10z"/><path d="M33 24c-3-3 3-5 0-9M38 25c-3-3 3-5 0-9" class="ln thin"/>',
 earrings:'<path d="M14 8a4 4 0 014 4M30 8a4 4 0 014 4" class="ln thin"/><circle cx="17" cy="16" r="2.200"/><circle cx="33" cy="16" r="2.200"/><path d="M17 20c5 7 7 10 7 14a7 7 0 01-14 0c0-4 2-7 7-14z"/><path d="M35 20c4 6 6 9 6 13a6 6 0 01-12 0c0-4 2-7 6-13z"/>',
 harp:'<path d="M12 42V12c0-4 6-6 10-2 5 5 9 4 14 1-1 13-8 24-20 31z" class="ln"/><path d="M17 15v23M22 15v19M27 17v12" class="ln thin"/><path d="M9 41h12v3H9z"/>',
 glass2:'<path fill-rule="evenodd" d="M13 13h20l-2.500 29h-15zM17 21l1.500 17h9L29 21z"/><path d="M31 5L23 34" class="ln"/>',
 pup:'<path d="M9 20c0-5 3-7 7-7l3-5 3 5v8h12c4 0 6 2 6 6v14h-5v-8H20v8h-5V27l-6-2z"/><path d="M39 22c4-1 5-4 4-8" class="ln"/><circle cx="16.500" cy="18.500" r="1.500" class="hole"/>',
 notes:'<path d="M7 17l28-5 4 18-28 5z" class="ln"/><path d="M11 38l30-5" class="ln"/><circle cx="23" cy="23.500" r="4.200"/>',
}).forEach(([k,v])=>ICON[k]=`<g transform="scale(2)" class="g2">${v}</g>`);

/* Editions. num: 361 = chapters 3-6 of Part One are split over days 3-9; 365 = original Maude numbering; app = this app */
const ED={
  app:{s:'This app',t:'Read it here',by:'Louise and Aylmer Maude, Russian names restored',y:'2020',num:'app',fr:'French phrases translated on tap'},
  briggs:{s:'Penguin Classics',t:'Penguin Classics',by:'Anthony Briggs',y:'2005',num:361,fr:'French put into English'},
  pv:{s:'Vintage Classics',t:'Vintage Classics',by:'Pevear and Volokhonsky',y:'2007',num:361,fr:'French kept, translated in notes'},
  oxford:{s:'Oxford World’s Classics',t:'Oxford World’s Classics',by:'the Maudes, revised by Amy Mandelker',y:'2010',num:361,fr:'French kept, translated in notes'},
  signet:{s:'Signet Classics',t:'Signet Classics',by:'Ann Dunnigan',y:'1968',num:361,fr:''},
  garnett:{s:'Garnett',t:'Modern Library and others',by:'Constance Garnett',y:'1904',num:0,fr:''},
  edmonds:{s:'Older Penguin',t:'Older Penguin Classics',by:'Rosemary Edmonds',y:'1957',num:0,fr:''},
  maude:{s:'Original Maude',t:'Project Gutenberg, Wordsworth',by:'Louise and Aylmer Maude',y:'1923',num:365,fr:'French put into English'},
  other:{s:'Your edition',t:'Another edition',by:'Any other translation',y:'',num:0,fr:''}
};
const EDK=['app','briggs','pv','oxford','signet','garnett','edmonds','maude'];
/* n: how the narrator names them. Order follows EDK. A null means that form has not been checked. */
const P={
  anna:{ic:'card',ob:'Her invitation',d:1,met:1,ru:'Анна Павловна Шерер',say:'AH-nah PAHV-lov-nah SHAIR-er',
    n:['Anna Pávlovna','Anna Pavlovna','Anna Pavlovna','Anna Pavlovna','Anna Pavlovna','Anna Pavlovna','Anna Pavlovna','Anna Pávlovna'],
    f:['Anna Pávlovna Schérer','Anna Pavlovna Scherer','Anna Pavlovna Scherer','Anna Pavlovna Scherer','Anna Pavlovna Scherer','Anna Pavlovna Scherer','Anna Pavlovna Scherer','Anna Pávlovna Schérer'],
    al:[['Annette','what her friends call her, in French']],
    ro:'Hostess, and maid of honor to the emperor’s mother',
    so:[[1,'Forty, unmarried, and enthusiastic for a living. She arranges marriages and jobs between cups of tea.'],[2,'She runs her party like a spinning mill and is alarmed by {pierre}, who doesn’t know the rules.'],[5,'She can’t stop {pierre} from defending Napoleon, so she joins the attack on him.'],[6,'She forgives him at the door, and quietly gets {lise} to help with the match for {anatole}.']],
    ti:[['vasili','old friend'],['lise','ally in matchmaking']],pg:1},
  vasili:{ic:'star',ob:'The stars on his coat',d:1,met:1,pre:'Prince ',ru:'Василий Сергеевич Курагин',say:'vah-SEE-lee koo-RAH-gin',
    n:['Vasíli','Vasily','Vassily','Vasili','Vasily','Vassily','Vasili','Vasíli'],
    f:['Prince Vasíli Sergéevich Kurágin','Prince Vasily Kuragin','Prince Vassily Sergeevich Kuragin','Prince Vasili Sergeevich Kuragin','Prince Vasily Sergeyevich Kuragin','Prince Vassily Sergyevitch Kuragin','Prince Vasili Kuragin','Prince Vasíli Kurágin'],
    al:[['Basile','what {annamikh} calls him, in French']],
    ro:'Courtier, and father of three expensive children',
    so:[[1,'Bald, scented and bored, he talks like an actor in an old play. {anatole} costs him forty thousand rubles a year, and he would like a rich princess to take over.'],[4,'He knows influence runs out if you spend it. {annamikh} gets some out of him anyway.'],[10,'He has gone to Moscow, where old {bezukhov} is dying. His wife makes him the next heir.']],
    ti:[['elen','daughter'],['ippolit','older son'],['anatole','younger son'],['bezukhov','a relation through his wife']],pg:1},
  elen:{ic:'necklace',ob:'Her diamond necklace',d:1,met:2,pre:'Princess ',ru:'Елена Васильевна Курагина',say:'eh-LEN',
    n:['Elèn','Hélène','Hélène','Hélène','Hélène','Ellen','Hélène','Hélène'],
    f:['Princess Elèna Vasílievna Kurágina','Princess Yelena Kuragin','Princess Elena Vassilievna Kuragin','Princess Elena Vasilievna Kuragina','Princess Elena Vasilyevna Kuragina','Princess Ellen Vassilyevna Kuragin','Hélène','Princess Hélène Kurágina'],
    al:[['Lyolya','family pet name']],
    ro:'{P:vasili}’s daughter, the most beautiful woman in the room',
    so:[[2,'She arrives in a ball dress to collect her father.'],[3,'She doesn’t say a word during the vicomte’s story. She smiles, and copies whatever expression her hostess is wearing.'],[4,'{pierre} looks at her with “rapturous, almost frightened” eyes.']],
    ti:[['vasili','father'],['ippolit','brother'],['anatole','brother']],pg:1},
  ippolit:{ic:'lorgnette',ob:'His lorgnette',d:1,met:2,pre:'Prince ',ru:'Ипполит Васильевич Курагин',say:'ip-pah-LEET',
    n:['Ippolit','Hippolyte','Ippolit','Ippolit','Ippolit','Ippolit','Hippolyte','Hippolyte'],
    f:['Prince Ippolit Kurágin','Prince Hippolyte Kuragin','Prince Ippolit Vassilievich Kuragin','Prince Ippolit Vasilievich Kuragin','Prince Ippolit Kuragin','Prince Ippolit Vassilyevitch Kuragin','Prince Hippolyte Kuragin','Prince Hippolyte Kurágin'],
    al:[['Hippolyte','the French form, used even in editions that call him Ippolit']],
    ro:'{P:vasili}’s older son, a “quiet fool”',
    so:[[3,'He has his sister’s features and none of her luck. Nobody can tell if he’s witty or stupid.'],[5,'His pointless story about a tall maid ends the argument over Napoleon.'],[6,'He wraps {lise} in her shawl for far too long.']],
    ti:[['vasili','father'],['elen','sister'],['anatole','brother']],pg:1},
  anatole:{ic:'glass',ob:'The glass he keeps filling',d:1,met:9,pre:'Prince ',ru:'Анатоль Васильевич Курагин',say:'ah-nah-TOLE',
    n:['Anatole','Anatole','Anatole','Anatole','Anatol','Anatole','Anatole','Anatole'],
    f:['Prince Anatole Kurágin','Prince Anatole Kuragin','Prince Anatole Vassilievich Kuragin','Prince Anatole Vasilievich Kuragin','Prince Anatol Kuragin','Prince Anatole Vassilyevitch Kuragin','Prince Anatole Kuragin','Prince Anatole Kurágin'],al:[],
    ro:'{P:vasili}’s younger son, an “active” fool',
    so:[[1,'His father and {anna} plan to marry him to {marya}, whom he has never met.'],[9,'Handsome, half dressed, and host of a very long night near the Horse Guards’ barracks.'],[10,'His father hushed up his part in the business with the bear, but he was still sent out of Petersburg.']],
    ti:[['vasili','father'],['dolokhov','friend and lodger'],['pierre','drinking companion']],pg:1},
  lise:{ic:'workbag',ob:'Her velvet workbag',d:1,met:2,ru:'Лиза Болконская',say:'LEEZ',
    n:['Liza','Lise','Liza','Lise','Lisa','Lise','Lise','Lise'],
    f:['Princess Lizavéta Kárlovna Bolkónskaya','Princess Lise Bolkonsky','Princess Elizaveta Karlovna Bolkonsky','Princess Elizaveta Karlovna Bolkonskaya','Princess Lisa Bolkonskaya','Princess Lise Bolkonsky','Lisa, or Lise','Princess Elisabeth Bolkónskaya'],
    al:[['the little princess','in every edition'],['Lise','the French form'],['Liza, Lisa','the Russian form']],
    ro:'{P:andrey}’s wife, expecting their first child',
    so:[[2,'Everyone brightens when she sits down with her needlework. She jokes that her husband is off to get himself killed.'],[6,'She agrees to write to {marya} about the match with {anatole}.'],[7,'At home the party voice cracks. She asks her husband why he has changed toward her, and doesn’t get an answer.']],
    ti:[['andrey','husband'],['marya','sister-in-law']],pg:1},
  andrey:{ic:'saber',ob:'The saber he adjusts at the carriage',d:1,met:4,pre:'Prince ',ru:'Андрей Николаевич Болконский',say:'ahn-DRAY bahl-KON-skee',
    n:['Andréy','Andrey','Andrei','Andrei','Andrei','Andrey','Andrei','Andrew'],
    f:['Prince Andréy Nikoláevich Bolkónski','Prince Andrey Bolkonsky','Prince Andrei Nikolaevich Bolkonsky','Prince Andrei Nikolaevich Bolkonsky','Prince Andrei Nikolayevich Bolkonsky','Prince Andrey Nikolayevitch Bolkonsky','Prince Andrei Bolkonsky','Prince Andrew Bolkónski'],
    al:[['André','what his wife calls him, in French'],['Andryusha','family pet name']],
    ro:'Aide to General {kutuzov}, about to leave for the war',
    so:[[4,'He is bored by everyone at the party, his wife most of all. Then he sees {pierre} and smiles.'],[5,'He quotes Napoleon by heart, and steps in when the room turns on {pierre}.'],[6,'Asked why he is going to war, he says the life he leads here doesn’t suit him.'],[8,'He tells {pierre} never to marry, and makes him promise to stay away from {anatole}’s parties.']],
    ti:[['lise','wife'],['marya','sister'],['oldprince','father'],['pierre','closest friend']],pg:1},
  pierre:{ic:'specs',ob:'His spectacles',d:2,met:2,ru:'Пьер Безухов',say:'pyair beh-ZOO-khov',
    n:['Pierre','Pierre','Pierre','Pierre','Pierre','Pierre','Pierre','Pierre'],
    f:['Pierre Bezúkhov','Pierre Bezukhov','Pierre Bezukhov','Pierre Bezukhov','Pierre Bezukhov','Pierre Bezuhov','Pierre Bezuhov','Pierre Bezúkhov'],
    al:[['Pyotr Kirillovich','his formal Russian name'],['Petrusha','what {anatole} shouts across a room'],['Monsieur Pierre','at parties']],
    ro:'Illegitimate son of the dying {bezukhov}',
    so:[[2,'Twenty, large, just back from ten years abroad, and hoping someone here will say something profound.'],[5,'He defends the French Revolution in the worst possible room for it, then disarms everyone with a smile.'],[6,'He has spent three months choosing a career and chosen nothing.'],[8,'He blushes when he calls himself illegitimate. He gives {andrey} his word to stay home tonight.'],[9,'He goes out anyway, breaks a window frame with his bare hands, and dances with a bear.'],[10,'The police have expelled him from Petersburg. All Moscow is talking about it.']],
    ti:[['bezukhov','father'],['andrey','closest friend'],['anatole','the wrong friend']],pg:1},
  annamikh:{ic:'door',ob:'The anteroom door, where she catches him',d:3,met:4,ru:'Анна Михайловна Друбецкая',say:'AH-nah mee-KHY-lov-nah',
    n:['Anna Mikháylovna','Anna Mikhaylovna','Anna Mikhailovna','Anna Mikhailovna','Anna Mikhailovna','Anna Mihalovna','Anna Mihalovna','Anna Mikháylovna'],
    f:['Princess Anna Mikháylovna Drubetskáya','Princess Anna Mikhaylovna Drubetskoy','Princess Anna Mikhailovna Drubetskoy','Princess Anna Mikhailovna Drubetskaya','Princess Anna Mikhailovna Drubetskaya','Princess Anna Mihalovna Drubetskoy','Princess Anna Mihalovna Drubetskoy','Princess Anna Mikháylovna Drubetskáya'],al:[],
    ro:'A princess with an old name, no money and one son',
    so:[[3,'The careworn lady sitting beside the aunt, whom nobody introduces.'],[4,'She came for one reason. She begs, flatters and cries until {P:vasili} promises to move {boris} to the Guards.'],[10,'She got it. Now she’s in Moscow with her rich relations, the Rostovs, and knows all about {bezukhov}’s will.']],
    ti:[['boris','son'],['vasili','her father once gave him his start'],['crostova','relation and hostess']],pg:1},
  boris:{ic:'scroll',ob:'The order that moves him to the Guards',d:4,met:0,ru:'Борис Друбецкой',say:'bah-REES',
    n:['Borís','Boris','Boris','Boris','Boris','Boris','Boris','Borís'],
    f:['Prince Borís Drubetskóy','Boris Drubetskoy','Prince Boris Drubetskoy','Prince Boris Drubetskoy','Prince Boris Drubetskoy','Prince Boris Drubetskoy','Boris Drubetskoy','Prince Borís Drubetskóy'],
    al:[['Borenka','what his mother calls him']],ro:'{annamikh}’s only son, a new officer',
    so:[[4,'He isn’t at the party, but his career is settled there.'],[10,'He is now a cornet in the Semyonov Guards, and grew up in the Rostovs’ house.']],ti:[['annamikh','mother']]},
  vicomte:{ic:'dish',ob:'The dish he’s served up on',d:1,met:2,ru:'виконт де Мортемар',say:'vee-KONT duh mor-tuh-MAR',
    n:['the vicomte','the vicomte','the viscount','the vicomte','the vicomte','the vicomte','the vicomte','the vicomte'],
    f:['Vicomte de Mortemart','Vicomte de Mortemart','Viscount de Mortemart','Vicomte de Mortemart','Vicomte de Mortemart','Vicomte de Mortemart','Vicomte de Mortemart','Vicomte de Mortemart'],al:[],
    ro:'A French nobleman in exile',so:[[3,'{anna} serves him to her guests “like a well-garnished joint of roast beef.” He tells them a story about the Duke of Enghien.'],[5,'He argues for the old royal family. {P:andrey} doesn’t like him.']],ti:[['anna','hostess']]},
  morio:{ic:'scales',ob:'His balance of power',d:1,met:2,ru:'аббат Морио',say:'ah-BAY mo-ree-OH',
    n:['Abbé Morio','Abbé Morio','Abbé Morio','Abbé Morio','Abbé Morio','Abbé Morio','Abbé Morio','Abbé Morio'],f:null,al:[],
    ro:'An Italian with a plan for perpetual peace',so:[[2,'{pierre} thinks his plan is interesting “but hardly feasible,” and tells {anna} so at length.'],[3,'They’re enjoying the argument too much, so she breaks it up.']],
    re:'He has a real model: Scipione Piattoli, an Italian priest who helped draft Poland’s constitution of 1791 and later worked for Prince Czartoryski, who ran Russia’s foreign policy in 1805.',
    src:[['Radical Translations, King’s College London','https://radicaltranslations.org/database/agents/2644/']],ti:[['pierre','sparring partner']]},
  aunt:{ic:'frame',ob:'',d:2,met:2,ru:'',say:'',n:Array(8).fill('the aunt'),f:Array(8).fill('The aunt'),al:[['ma tante','in editions that keep the French']],ro:'A little old lady in a large bow',so:[[2,'Every guest must greet her. “Not one of them wanted to know” her, and nobody goes back.']],ti:[['anna','niece']]},
  bezukhov:{ic:'letter',ob:'His letter to the emperor',d:2,met:0,ru:'Кирилл Владимирович Безухов',say:'beh-ZOO-khov',
    n:['Count Bezúkhov','Count Bezukhov','Count Bezukhov','Count Bezukhov','Count Bezukhov','Count Bezuhov','Count Bezuhov','Count Bezúkhov'],
    f:['Count Kiríl Vladímirovich Bezúkhov','Count Kirill Bezukhov','Count Kirill Vladimirovich Bezukhov','Count Kiril Vladimirovich Bezukhov','Count Kiril Vladimirovich Bezukhov','Count Kirill Vladimirovitch Bezuhov',null,'Count Cyril Bezúkhov'],al:[],
    ro:'One of the great men of Catherine the Great’s time, dying in Moscow',so:[[2,'Father of {pierre}, among others.'],[10,'He owns forty thousand serfs and millions of rubles. {pierre} is his favorite child, and he has written to the emperor about him.']],ti:[['pierre','son'],['vasili','relation by marriage']]},
  marya:{ic:'frame',ob:'',d:1,met:0,pre:'Princess ',ru:'Марья Николаевна Болконская',say:'MAHR-yah',
    n:['Márya','Marya','Marya','Marya','Marya','Marya','Maria','Mary'],
    f:['Princess Márya Nikoláevna Bolkónskaya','Princess Marya Bolkonsky','Princess Marya Nikolaevna Bolkonsky','Princess Marya Nikolaevna Bolkonskaya','Princess Marya Nikolayevna Bolkonskaya','Princess Marya Nikolayevna Bolkonsky','Princess Maria Bolkonsky','Princess Mary Bolkónskaya'],
    al:[['Marie','in French'],['Masha','family pet name']],ro:'{P:andrey}’s sister, not met yet',so:[[1,'Rich, unhappy with her father, and being married off in a conversation she isn’t in.']],ti:[['andrey','brother'],['oldprince','father'],['anatole','the husband being planned']]},
  oldprince:{ic:'frame',ob:'',d:1,met:0,ru:'Николай Андреевич Болконский',say:'nee-kah-LYE',
    n:['old Prince Bolkónski','old Prince Bolkonsky','old Prince Bolkonsky','old Prince Bolkonsky','old Prince Bolkonsky','old Prince Bolkonsky','old Prince Bolkonsky','old Prince Bolkónski'],
    f:['Prince Nikoláy Andréevich Bolkónski','Prince Nikolay Bolkonsky','Prince Nikolai Andreevich Bolkonsky','Prince Nikolai Andreevich Bolkonsky','Prince Nikolai Andreyevich Bolkonsky','Prince Nikolay Andreivitch Bolkonsky','Prince Nikolai Andreyevich Bolkonsky','Prince Nicholas Andréevich Bolkónski'],
    al:[['the King of Prussia','his nickname']],ro:'{P:andrey}’s father, not met yet',so:[[1,'Clever, rich, stingy and difficult. He was made to leave the army under the last emperor and now lives in the country.']],ti:[['andrey','son'],['marya','daughter']]},
  kutuzov:{ic:'hat',ob:'A general’s hat',d:1,met:0,real:1,ru:'Михаил Илларионович Кутузов',say:'koo-TOO-zov',
    n:['Kutúzov','Kutuzov','Kutuzov','Kutuzov','Kutuzov','Kutuzov','Kutuzov','Kutúzov'],
    f:['Mikháil Ilariónovich Kutúzov','Mikhail Kutuzov','Mikhail Ilarionovich Kutuzov','Mikhail Ilarionovich Kutuzov','Mikhail Kutuzov','Mikhail Kutuzov','Kutuzov','Michael Ilariónovich Kutúzov'],al:[],
    ro:'The new commander in chief. A real person',so:[[4,'Every mother in Moscow wants him to take her son as an adjutant. {P:andrey} already has a place.']],ti:[['andrey','aide-de-camp']]},
  dolokhov:{ic:'bottle',ob:'A bottle of rum, on a ledge',d:9,met:9,ru:'Фёдор Иванович Долохов',say:'DOH-lah-khov',
    n:['Dólokhov','Dolokhov','Dolokhov','Dolokhov','Dolokhov','Dolohov','Dolokhov','Dólokhov'],
    f:['Fëdor Iványch Dólokhov','Fedya Dolokhov','Fyodor Ivanovich Dolokhov','Dolokhov','Dolokhov','Dolohov',null,'Dólokhov'],al:[['Fedya','pet name']],
    ro:'Officer, gambler, and no one’s fool',
    so:[[9,'Poor, about twenty-five, and more respected than the rich friend he lives with. He drinks a bottle of rum on a third-floor ledge, wins fifty imperials, and stands there frowning.'],[10,'The ringleader of the business with the bear, or so the visitors say. He has been stripped of his rank.']],ti:[['anatole','friend and landlord']],pg:1},
  stevens:{ic:'purse',ob:'The purse he pays from',d:9,met:9,ru:'Стивенс',say:'',n:Array(8).fill('Stevens'),f:Array(8).fill('Stevens'),al:[],ro:'An English naval officer',so:[[9,'He bets fifty gold coins that {dolokhov} can’t do it.']],ti:[['dolokhov','opponent']]},
  mishka:{ic:'paw',ob:'A paw print',d:9,met:9,ru:'Мишка',say:'MEESH-kah',n:['Míshka','the bear','Bruin','the bear','the bear','the bear','the bear','Bruin'],f:['Míshka, the bear','The bear','Bruin, the bear','The bear','The bear','The bear','The bear','Bruin, the bear'],al:[['Mishka','the usual Russian pet name for a bear']],
    ro:'A bear',so:[[9,'On a chain at {anatole}’s party, being used to frighten people. Leaves with {pierre}.'],[10,'Last seen swimming in the Moyka with a policeman tied to its back.']],ti:[['pierre','dance partner']]},
  crostov:{ic:'plate',ob:'One of eighty places at his table',d:10,met:10,ru:'Илья Андреевич Ростов',say:'eel-YAH rah-STOFF',
    n:['Count Rostóv','Count Rostov','Count Rostov','Count Rostov','Count Rostov','Count Rostov','Count Rostov','Count Rostóv'],
    f:['Count Ilyá Andréevich Rostóv','Count Ilya Rostov','Count Ilya Andreevich Rostov','Count Ilya Andreevich Rostov','Count Ilya Andreyevich Rostov','Count Ilya Andreivitch Rostov','Count Ilya Rostov','Count Ilyá Rostóv'],al:[],
    ro:'The most generous host in Moscow',so:[[10,'He says exactly the same warm words to every guest, and laughs until he shakes at the story of the bear.']],ti:[['crostova','wife']]},
  crostova:{ic:'snuff',ob:'Her snuffbox, with his portrait on the lid',d:10,met:10,ru:'Наталья Ростова',say:'rah-STOH-vah',
    n:['Countess Rostóva','Countess Rostov','Countess Rostov','Countess Rostova','Countess Rostova','Countess Rostov','Countess Rostov','Countess Rostóva'],
    f:['Countess Natálya Rostóva','Countess Natalya Rostov','Countess Natalya Rostov','Countess Natalia Rostova','Countess Natalya Rostova','Countess Natalya Rostov','Countess Natalia Rostov','Countess Natálya Rostóva'],al:[],
    ro:'Mother of the house, worn out by callers',so:[[10,'About forty-five, and tired. She has had twelve children. Today is her name day, and her youngest daughter’s.']],ti:[['crostov','husband'],['annamikh','relation and houseguest']]}
};

/* who belongs with whom, for the Explore page. Anyone not listed falls under "Everyone else" */
const CLAN=[['The Rostovs and their friends','crostov crostova vera nikolai natasha petya sonya boris annamikh berg mitenka shinshin akhros julie iogel'],['The Bolkonskys','oldprince andrey lise marya littlen bourienne tikhon mikhiv alpatych nurse'],['The Kuragins','vasili elen anatole ippolit'],['Around {pierre}','pierre bezukhov catiche dolokhov mivanovna bazdeev willarski stevens mishka lorrain'],['{anna}’s drawing room','anna aunt vicomte morio'],['The army','kutuzov bagration tushin denisov nesvitsky zherkov timokhin bogdanich telyanin lavrushka kirsten langeron miloradovich repnin'],['Emperors, generals and diplomats','tsar konstantin francis dolgorukov czartoryski bilibin mack weyrother murat larrey']];
const clan=(g,ids)=>{const c=CLAN.find(x=>x[0].startsWith(g));if(c)c[1]+=' '+ids;else CLAN.push([g,ids])};

/* loc361: where the day falls in editions that use Tolstoy's 361 chapters */
const DAY={
 1:{t:'A party in July',pic:'talleyrand',cap:['François Gérard','Madame de Talleyrand, about 1804','A hostess of 1804, dressed for exactly this kind of evening.'],
  b:'Petersburg, July 1805. Napoleon has just helped himself to two more Italian cities. A court lady with a cough and strong opinions is waiting for her first guest.',
  a:'The dispatch {anna} asks about was real. A Russian envoy named Novosiltsev had got as far as Berlin, on his way to talk peace in Paris, when France annexed Genoa. On July 10, 1805, he sent back his French passports. So her opening line about Genoa isn’t small talk. It’s that month’s news, and it means war.',
  q:'Everyone at this party is performing a little. Whose performance did you enjoy most, and when do you catch yourself doing the same?',
  r:'At {anna}’s evening party, she and {P:vasili} trade war talk, then get down to business: finding a rich wife for his expensive son {anatole}.',
  l:['Chapter 1',''],g:['road','napoleon','names']},
 2:{t:'The conversation machine',pic:'youngwoman',cap:['Élisabeth Vigée Le Brun','Portrait of a Young Woman, about 1797','Painted during the artist’s years in Russia. Nobody is certain who she was.'],
  b:'The guests arrive. Watch how {anna} runs the room, and which of them makes her nervous.',
  a:'The abbé with a plan for perpetual peace had a model in life. Scipione Piattoli was an Italian priest who helped draft Poland’s constitution of 1791, then worked for Prince Czartoryski, who was running Russia’s foreign policy in 1805. In a room full of people being clever about war, he’s the one with a serious idea. Tolstoy lets a twenty-year-old take him on.',
  q:'{anna} keeps her party running like a machine. What’s the best or worst party you’ve been to, and who was running it?',
  r:'The guests arrive, among them {lise}, the pregnant “little princess,” and {pierre}, the big, awkward, illegitimate son of a dying count. The hostess is nervous about him.',
  l:['Chapter 2',''],g:['salon','names','illegit']},
 3:{t:'A story about a duke',pic:'cabarrus',cap:['François Gérard','Theresia Cabarrus, 1805','A white gown in the fashion of that very year. {elen} comes to the party in one like it.'],
  b:'The party settles into three circles. In one of them a French exile has a story about Napoleon, a duke and an actress.',
  a:'The vicomte’s story is gossip. What happened is worse. In March 1804 French soldiers crossed into neutral Baden and seized the Duke of Enghien at his house. He was tried in the middle of the night at Vincennes and shot in the moat before sunrise. There was no actress. The Russian court went into mourning for him.',
  q:'The vicomte’s story is charming, and almost certainly untrue. Why does everyone in the room want it to be true?',
  r:'The vicomte tells a story about Napoleon and the murdered Duke of Enghien. {elen} is admired, her brother {ippolit} is baffling, and {pierre} argues with an abbé about peace.',
  l:['Chapter 3, first part','Stop when {P:andrey} walks in.'],g:['enghien','french']},
 4:{t:'Somebody’s mother',pic:'alexander',cap:['Unknown engraver','Alexander I of Russia, 1805','The emperor whose ear everyone wants.'],
  b:'Someone new walks in, already bored. And the careworn lady nobody has introduced makes her move.',
  a:'What {annamikh} wants is a word in the emperor’s ear. The Guards were his own regiments, and a place in them could make a young man’s career. Tolstoy calls influence “a capital which has to be economized if it is to last.” {P:vasili} is careful with his. She gets some of it anyway, by being harder to refuse than to help.',
  q:'{annamikh} begs, flatters and cries to get her son a better post. Do you admire her, or wince?',
  r:'{P:andrey}, {lise}’s bored husband, arrives and lights up only for {pierre}. In the hall, {annamikh} talks {P:vasili} into getting her son {boris} into the Guards.',
  l:['Chapter 3, last part, and Chapter 4, first part','From {P:andrey}’s entrance until {annamikh} goes back to the drawing room.'],g:['alexander','serfs']},
 5:{t:'The wrong thing to say',pic:'ironcrown',cap:['Giuseppe Longhi','Napoleon with the iron crown of Lombardy, 1812','The crown from Milan that {P:andrey} is quoting.'],
  b:'The talk turns to Napoleon. One guest hasn’t noticed that everyone is supposed to agree.',
  a:'{P:andrey}’s quotation is real. In Milan on May 26, 1805, Napoleon put the iron crown of the Lombard kings on his own head and announced that God had given it to him, and that anyone who touched it should beware. {andrey} has the line in two languages. For a man on his way to fight Napoleon, he has read him very closely.',
  q:'{pierre} defends Napoleon in the worst possible room for it. When is it worth saying the thing nobody wants to hear?',
  r:'{pierre} shocks everyone by defending Napoleon and the Revolution. {P:andrey} comes to his rescue, and {ippolit} ends the scene with a story no one understands.',
  l:['Chapter 4, last part','From {anna}’s remark about the coronation in Milan.'],g:['napoleon','road']},
 6:{t:'Why are you going?',pic:'twomen',cap:['Caspar David Friedrich','Two Men Contemplating the Moon, about 1825–30','Two friends, up late.'],
  b:'The party breaks up. Two friends go home to talk properly.',
  a:'Listen to who speaks what. {ippolit} flirts in French while two footmen stand there holding the coats, not understanding a word. Then {P:andrey} needs him to move, and says so in Russian. Among people who live in French, the change of language is the insult. A minute later he uses the same voice, “gently and affectionately,” for {pierre}.',
  q:'{pierre} asks his friend why he’s going to war. {andrey} says the life he leads here doesn’t suit him. What do you make of that answer?',
  r:'The guests leave, and {ippolit} flirts with {lise} in front of her husband. At home, {P:andrey} tells {pierre} he’s going to war because this life doesn’t suit him.',
  l:['Chapter 5',''],g:['french','serfs']},
 7:{t:'What have I done to you?',pic:'gervex',cap:['Henri Gervex','Return from the Ball, about 1879','Painted ten years after the novel was finished.'],
  b:'A short chapter, and a private one. {pierre} would rather be anywhere else.',
  a:'{lise} says twice that she’s afraid, and never says of what. Tolstoy has to tell us: she is expecting a child, and feels she can’t mention it in front of {pierre}. He was newly married himself. His wife, Sofya, had four children during the years he worked on this book, and copied out much of it by hand.',
  q:'Whose side were you on in this argument? Did that change by the last line?',
  r:'{lise} asks {P:andrey} why he has changed toward her. He answers coldly, in front of {pierre}, until she gives in.',
  l:['Chapter 6, first part','Stop when {P:andrey} says good night to his wife.'],g:['began']},
 8:{t:'Never, never marry',pic:'tolstoy1862',cap:['Unknown photographer','Tolstoy in 1862, the year he married','He started the novel the following year.'],
  b:'Supper for two, and advice {pierre} didn’t ask for.',
  a:'The man in the photograph had been married about a year when he began this book, and said later that he couldn’t have asked for better conditions. He still gave {P:andrey} one of the bitterest speeches against marriage anyone has written. Notice what sets it off. {andrey} isn’t really talking about his wife. He’s talking about Napoleon, who “was free, he had nothing but his aim to consider.”',
  q:'{andrey} tells {pierre} never to marry until he’s done everything he’s capable of. Is that wisdom, or just misery?',
  r:'Over supper {P:andrey} tells {pierre} never to marry, and makes him promise to stay away from {anatole}’s parties. {pierre} gives his word of honor.',
  l:['Chapter 6, middle part','From the two friends alone until {pierre} gives his word.'],g:['illegit','began']},
 9:{t:'The window ledge',pic:'cabs',cap:['Unknown photographer','Horse cabs by the Neva, about 1900','{pierre} takes an open cab like these.'],
  b:'One in the morning, and still light. {pierre} is on his way home to bed.',
  a:'Check your calendar. The party was in July. In Tolstoy’s Russian, {pierre} walks out of his friend’s house into a June night. It’s a slip, and it’s still there in the standard Russian text. This app’s translation quietly says “summer night.” The Vintage edition says June. Which does yours say?',
  q:'{pierre} gives his word and breaks it the same night. How do you talk yourself out of a promise?',
  r:'{pierre} goes straight to {anatole}’s. {dolokhov} wins a bet by drinking a bottle of rum on a third-floor window ledge, and {pierre} dances with a bear.',
  l:['Chapter 6, last part','From {pierre} leaving the house to the end.'],g:['petersburg','dolokhovs']},
 10:{t:'The name day',pic:'kremlin',cap:['Helen M. James','The Kremlin from the river, 1900','Moscow, the other capital. The story moves here today.'],
  b:'A new city and a new family. Moscow, late August: the Rostovs are expecting eighty for dinner.',
  a:'St. Natalya’s Day fell on August 26 in the old Russian calendar. Tolstoy’s first readers knew that date for another reason. On August 26, 1812, the Russian and French armies met at Borodino, on the road to Moscow. The Rostovs are laying their tables seven years early, to the day.',
  q:'First impressions: the Rostovs’ house, or {anna}’s? Which invitation would you accept?',
  r:'In Moscow, the Rostovs celebrate two name days. The visitors gossip about {pierre}, sent home after a prank with a bear and a policeman, and about who will inherit his father’s fortune.',
  l:['Chapter 7',''],g:['serfs','illegit']}
};
/* Threads: a year-long thing to follow, with a one-line note on days where it surfaces */
const THREAD={
  pierre:{t:'{pierre}',q:'Who does he think he is, and when does that change?',n:{2:'He gets the nod his hostess keeps for “the lowest hierarchy in her drawing room.” Who in that exchange is afraid of whom?',5:'His smile makes people forgive what he just said.',6:'Three months of choosing a career, and nothing chosen.',8:'He says the word “illegitimate” out loud, and blushes.',9:'Follow the exact steps he takes to talk himself out of his promise.',10:'Now he’s gossip. How well does the story fit the {pierre} you’ve met?'}},
  andrey:{t:'{P:andrey}',q:'What is he looking for?',n:{4:'Two faces in one minute: one for his wife, one for {pierre}.',5:'He helps {pierre} out. Is he defending Napoleon, {pierre}, or neither?',6:'“I am going because the life I am leading here does not suit me!” Keep this answer. You’ll want to hold later ones up to it.',7:'He kisses her hand “as he would have done to a stranger.”',8:'He envies Napoleon for one thing. What is it?'}},
  women:{t:'What women can ask for',q:'What can the women in this book ask for, and what does asking cost them?',n:{1:'A princess nobody here has met is being married off over tea.',2:'{lise} jokes that her husband is going to get himself killed. Does anyone answer her?',3:'{elen} doesn’t speak once in this chapter. What does she do instead?',4:'{annamikh} spends everything she has left: her father’s name, her tears, an old smile.',7:'{lise} asks one honest question. Listen to what she gets back.',8:'{andrey} on women. Set it beside what you saw yesterday.',10:'The countess has had twelve children. Tolstoy gives it half a sentence.'}},
  acting:{t:'Acting',q:'Who is performing, who is sincere, and can anyone tell?',n:{1:'“To be an enthusiast had become her social vocation.” Who else is stuck in a part?',2:'Everyone greets the aunt. Nobody wants to.',3:'{elen} borrows her hostess’s expression each time the story lands.',4:'{annamikh}’s face goes cold the moment she has what she came for.',5:'{pierre} is the only one not performing. See how the room deals with it.',7:'{andrey}’s face changes when the door opens.',10:'The count says the same words to every guest. Is that false, or is it kind?'}},
  chance:{t:'Plans and accidents',q:'What do people intend, and what happens instead?',n:{1:'Two people arrange a marriage for two people who aren’t in the room.',3:'In the vicomte’s story, history turns on a fainting fit.',6:'“If no one fought except on his own conviction, there would be no wars.”',8:'{andrey} thinks Napoleon walked “step by step” to his goal. Do you?',9:'A sloping ledge, a full bottle, and one small slip.'}},
  body:{t:'Small physical things',q:'What do lips, hands and shoulders give away?',n:{1:'{P:vasili}’s head: “bald, scented, and shining.”',2:'{lise}’s short upper lip. You’ll see it again by Day 7.',3:'One set of features, two results: {elen} and {ippolit}.',5:'{pierre}’s smile replaces his whole face.',6:'{pierre}’s huge red hands. {andrey}’s small white ones.',7:'The lip again. This time Tolstoy calls it “squirrel-like.”',9:'{dolokhov}’s mouth: two smiles, one at each corner.',10:'The count’s hands, on his knees and around everyone else’s.'}},
  servants:{t:'The people holding the coats',q:'What do the servants see?',n:{1:'A footman in scarlet carried every invitation this morning.',6:'Two footmen wait with the coats while the French goes over their heads.',9:'One footman finishes the wine when he thinks nobody’s looking. Two more tear out the window frame.',10:'Eighty places are being laid. Who’s laying them?'}},
  napoleon:{t:'Napoleon',q:'How many different Napoleons will you meet?',n:{1:'Antichrist, murderer and villain, all before the tea arrives.',3:'A jealous lover in a story from Paris.',5:'A usurper, a great man, a low fellow. The room can’t agree.',6:'{pierre} calls him “the greatest man in the world.”',8:'For {andrey}, he’s the man who was free.'}}
};
/* who is in each day's chapter */
const WHODAY={1:'anna vasili anatole marya oldprince',2:'lise pierre elen ippolit aunt morio vicomte',3:'vicomte elen ippolit lise morio pierre annamikh',4:'andrey pierre annamikh vasili boris elen',5:'pierre andrey vicomte anna ippolit lise',6:'andrey pierre lise ippolit anna vicomte',7:'lise andrey pierre',8:'andrey pierre',9:'pierre dolokhov anatole stevens mishka',10:'crostova crostov annamikh boris bezukhov pierre mishka'};

/* Deep dives. k: people|history|place|life|book. d: first day it's on view. */
const PG={
 napoleon:{k:'history',d:1,t:'Napoleon in 1805',pic:'napoleon',cap:['Unknown artist','Napoleon Bonaparte, mid-1800s'],
  s:'In the summer this book opens, Napoleon is thirty-five. He has been emperor of France for about a year and king of Italy for about two months.',
  b:[['One letter',`<p>{anna} calls him Buonaparte. So did he, once. These are his own signatures, a few months apart. In March 1796 he took command of the French army in Italy, and signed his first report without the Italian <i>u</i>.</p><div class="sigs"><figure><img src="@sigbu" alt="Signature reading Buonaparte"><figcaption>Late 1795</figcaption></figure><figure><img src="@sigbo" alt="Signature reading Bonaparte"><figcaption>March 1796</figcaption></figure></div><p>By 1805 the old spelling had an edge to it. Using it was a way of not accepting him. Tolstoy uses both spellings on purpose, so watch who says which.</p>`],
     ['The iron crown',`<p>On May 26, 1805, in Milan, he put the ancient crown of the Lombard kings on his own head and said that God had given it to him, and whoever touched it should beware.</p><p data-d="5">{P:andrey} quotes the line at the party, in French and then Italian.</p><p>In early June he annexed Genoa. Then he gave Lucca to his sister Elisa. Those are the two cities in the novel’s first sentence.</p>`],
     ['How the room sees him',`<p>Antichrist, usurper, murderer, low fellow, great man. The guests use all of these before the evening is over. Tolstoy doesn’t say who’s right, and Napoleon himself is still a long way off.</p>`]],
  x:['road','enghien'],src:[['Fondation Napoléon: the coronation in Milan','https://new.napoleon.org/wp-content/archives/newsletters/376.html'],['Ida Tarbell, A Life of Napoleon Bonaparte, with his signatures','https://www.gutenberg.org/ebooks/59322'],['World History Encyclopedia: the Ulm campaign','https://www.worldhistory.org/article/2249/ulm-campaign/']]},
 enghien:{k:'history',d:3,t:'The Duke of Enghien',pic:'bruges',cap:['Joseph-Denis Odevaere','Napoleon received at Bruges in 1803, painted 1807'],
  s:'A French prince, shot by night in a castle moat on Napoleon’s orders in March 1804. Sixteen months later the guests at the party are still talking about him.',
  b:[['What happened',`<p>Louis Antoine de Bourbon-Condé was thirty-one and living at Ettenheim, in neutral Baden, just across the Rhine from France. Napoleon’s police were rounding up royalist plotters and had been told to expect a Bourbon prince. On March 15, 1804, French troops crossed the border and seized him.</p><p>He reached the château of Vincennes on March 20. He was tried that night and shot before sunrise.</p>`],
     ['Why Russia took it personally',`<p>Alexander’s court put on mourning for the duke, and relations with Paris were broken off. The killing helped turn Europe’s old ruling families against Napoleon, and pushed Russia toward the alliance that goes to war in this book.</p>`],
     ['The vicomte’s version',`<p>In the vicomte’s telling, the duke and Napoleon are rivals for an actress, and the duke gallantly spares him during a fainting fit. Tolstoy calls it “an anecdote, then current,” which is a polite way to say gossip.</p>`],
     ['{pierre} has a point, sort of',`<p>{pierre} calls the killing “a political necessity.” Napoleon went on saying much the same. In 1821, close to death, he added a note to his will defending the arrest and trial.</p>`,5]],
  x:['napoleon','alexander'],src:[['U.S. National Archives, Madison Papers: the American minister’s report from Paris','https://founders.archives.gov/documents/Madison/02-06-02-0577'],['Napoleon & Empire: the execution','https://www.napoleon-empire.org/en/counter-revolution/enghien-execution.php'],['Encyclopædia Britannica, 1911: Alexander I','https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alexander_I._(tsar)'],['Fondation Napoléon, in French: the note in his will','https://www.napoleon.org/histoire-des-2-empires/articles/lexecution-du-duc-denghien-2/']]},
 road:{k:'history',d:1,t:'The road to war, 1804–1805',pic:'elisa',cap:['Raphael Morghen','Elisa Bonaparte, 1814','She was given Lucca, one of the two cities in the first line.'],
  s:'Everything {anna}’s guests are arguing about happened in the sixteen months before her party.',
  b:[['',`<ol class="tl"><li><b>March 21, 1804</b>The Duke of Enghien is shot at Vincennes.</li><li><b>December 2, 1804</b>Napoleon is crowned emperor in Paris.</li><li><b>April 11, 1805</b>Britain and Russia sign an alliance.</li><li><b>May 26</b>Napoleon is crowned king of Italy in Milan.</li><li><b>Early June</b>France annexes Genoa. Elisa Bonaparte gets Lucca.</li><li><b>July 10</b>Russia’s envoy Novosiltsev, waiting in Berlin, gives up on peace talks and returns his French passports.</li><li class="now"><b>July</b>{anna} gives a party.</li><li><b>August 9</b>Austria joins the alliance.</li></ol>`],
     ['What she means by',`<dl><dt>Malta</dt><dd>Britain had promised by treaty to give up the island, and hadn’t.</dd><dt>Austria “betraying us”</dt><dd>Austria was still hesitating in July. It joined in August.</dd><dt>“This famous Prussian neutrality”</dt><dd>Prussia was the great power that wouldn’t pick a side.</dd><dt>“Burnt his boats”</dt><dd>There’s no going back. {P:vasili} thinks both sides have done it.</dd></dl>`]],
  x:['napoleon','enghien'],src:[['U.S. National Archives, Jefferson Papers: Novosiltsev’s letter of July 10','https://founders.archives.gov/documents/Jefferson/01-47-02-0370'],['Fondation Napoléon: the treaty of April 11, 1805','https://www.napoleon.org/wp-content/archives/newsletters/366.html'],['World History Encyclopedia: War of the Third Coalition','https://www.worldhistory.org/War_of_the_Third_Coalition/']]},
 alexander:{k:'history',d:1,t:'Alexander I and his mother',pic:'alexander',cap:['Unknown engraver','Alexander I of Russia, 1805'],
  s:'Russia’s emperor is twenty-seven. He came to the throne four years ago, on the night his father was strangled.',
  b:[['The palace coup',`<p>On the night of March 23, 1801, a group of officers and courtiers broke in on Emperor Paul I. They wanted him to abdicate. He ended up dead. Alexander had known about the plan to remove his father. How much more he knew is still argued over, and it haunted him.</p><p>{oldprince} was made to leave the army under this same Paul. It’s one line in the first chapter.</p>`],
     ['Two courts',`<p>Paul’s widow, Maria Feodorovna, never let go. By her rule, unique to Russia, the emperor’s mother walked ahead of the emperor’s wife. She kept her own court, ran the empire’s charities, and was firmly against Napoleon.</p><p>{anna} belongs to her. When she closes her eyes at the empress’s name, she’s also telling the room which side she’s on.</p>`]],
  x:['road','salon'],src:[['Fondation Napoléon: Alexander I','https://www.napoleon.org/en/history-of-the-two-empires/biographies/alexander-i/'],['History Today: The Murder of Tsar Paul I','https://www.historytoday.com/archive/months-past/murder-tsar-paul-i'],['KulturNav: Maria Feodorovna','https://kulturnav.org/cf044881-7b96-4783-92e1-c8f98874cd00']]},
 petersburg:{k:'place',d:1,t:'Petersburg, summer 1805',pic:'horseman',cap:['Unknown photographer','Peter the Great and the Admiralty, about 1900','The statue was there in 1805. The building behind it wasn’t yet.'],
  s:'The capital is barely a century old, home to a little over two hundred thousand people, and its center is full of scaffolding.',
  b:[['The city {pierre} drives through',`<p>Peter the Great founded it in 1703 to face west. In 1805 it’s getting a new face. The Kazan Cathedral is going up. Work has just begun on the new stock exchange. The Admiralty, with the golden spire everyone pictures, will be rebuilt starting next year.</p>`],
     ['A night like morning',`<figure class="wide"><img src="@winterpalace" alt="The Winter Palace across the river, with a tall column in front"><figcaption>The Winter Palace from across the Neva, about 1900</figcaption></figure><p>At nearly sixty degrees north, midsummer nights never get properly dark. Officially the white nights run from June 11 to July 2.</p><p data-d="9">{pierre} can see “a long way in the deserted street” after one in the morning. For a party in July, that’s a little late in the season. Russia’s calendar also ran twelve days behind the rest of Europe’s, which makes it later still.</p>`],
     ['Two capitals',`<p>Petersburg is the court, the ministries and French. Moscow is older, looser and more Russian. The story moves there on Day 10. See which one you’d rather live in.</p>`]],
  x:['french','salon'],src:[['Encyclopaedia of St. Petersburg: white nights','https://encspb.ru/object/2803997486?lc=en'],['Architecture and Engineering, St. Petersburg State University of Architecture: the city around 1800','https://aej.spbgasu.ru/index.php/AE/article/download/191/112'],['University of Victoria: Thomas de Thomon and Petersburg’s neoclassical buildings','https://dspace.library.uvic.ca/bitstreams/8e0c2ccb-3029-40b1-b655-0514ba6fca07/download']]},
 names:{k:'life',d:1,t:'How Russian names work',s:'Everyone has three names. Which one a person uses tells you how close they are.',
  b:[['The three parts',`<div class="nparts"><div><b>{=andrey}</b><span>first name</span></div><div><b>Nikolayevich</b><span>“son of Nikolay”</span></div><div><b>Bolkonsky</b><span>family name</span></div></div><p>The middle one is the patronymic, built from the father’s first name. {lise}’s is Karlovna, daughter of Karl.</p>`],
     ['Who calls whom what',`<ul><li><b>First name and patronymic</b> is polite. It’s how the book always speaks of {anna} and {annamikh}.</li><li><b>Pet names</b> are for family. {boris}’s mother calls him Borenka.</li><li><b>French names</b> are for society. {andrey} becomes André, {anna} becomes Annette, and Pyotr has been {pierre} so long that nobody uses anything else.</li></ul>`],
     ['Why the endings change',`<p>A woman’s family name usually ends in <i>a</i>: Bolkonsky’s wife is Bolkonskaya, Rostov’s is Rostova. Some translators keep this. Others, including the Penguin and the Vintage, use one form for everybody.</p>`],
     ['One man, eight books',`<table class="nt"><tr><td>{=andrey@app}</td><td>This app</td></tr><tr><td>{=andrey@briggs}</td><td>Penguin Classics, Garnett</td></tr><tr><td>{=andrey@pv}</td><td>Vintage, Oxford, Signet, older Penguin</td></tr><tr><td>{=andrey@maude}</td><td>Original Maude</td></tr></table><p>The accent marks in this app’s text show which syllable to lean on.</p>`]],
  x:['englishes','french'],src:[['Pevear and Volokhonsky, list of principal characters (publisher’s sample)','https://cdn.penguin.co.uk/dam-assets/books/9781784878955/9781784878955-sample.pdf'],['Clint Hulsey: character lists from six translations','http://leotolstoywar.blogspot.com/2018/08/alternative-character-lists.html']]},
 french:{k:'life',d:1,t:'French at the party',pic:'lachatre',cap:['Élisabeth Vigée Le Brun','Comtesse de la Châtre, 1789','A French countess on the eve of the Revolution. The vicomte’s world was hers.'],
  s:'Tolstoy opened his great Russian novel in French, among people getting ready to fight the French.',
  b:[['How much is there?',`<p>Early critics complained that a third of the book was in French. One of its translators counted: about two percent.</p>`],
     ['What your edition does with it',`<p>The Vintage and Oxford editions keep the French and translate it in notes. The Penguin and the original Maude put nearly all of it into English. In this app a small number marks each French phrase. Tap it for the meaning.</p>`],
     ['Was it really like this?',`<p>Partly. Researchers at the University of Bristol went through Russian archives asking who actually spoke French, to whom, and when. They call the idea of a whole class living in French “simplistic.” It varied by family, by room, and by who was listening. They also warn against treating novels as evidence, this one included.</p>`],
     ['Listen for the switch',`<p>On Day 6 {P:andrey} says “Allow me, sir” to {P:ippolit}, and Tolstoy tells you he says it in Russian. The words are polite. The language isn’t.</p>`,6]],
  x:['salon','names'],src:[['University of Bristol: The History of the French Language in Russia, key findings','https://www.bristol.ac.uk/media-library/sites/arts/research/documents/The%20History%20of%20the%20French%20Language%20in%20Russia%20-%20summary%20of%20key%20findings.pdf'],['Richard Pevear’s introduction (publisher’s sample)','https://cdn.penguin.co.uk/dam-assets/books/9781784878955/9781784878955-sample.pdf']]},
 salon:{k:'life',d:1,t:'Could she have given this party?',pic:'talleyrand',cap:['François Gérard','Madame de Talleyrand, about 1804','Her husband, Napoleon’s foreign minister, had pressed for the Duke of Enghien’s arrest.'],
  s:'An unmarried lady of the court, hosting a mixed party on a Wednesday in July. Historians have argued about whether that was possible.',
  b:[['The case against',`<p>In 2004 the historian Ekaterina Tsimbaeva took the evening apart. A maid of honor, she argued, couldn’t have held a salon of her own. Single men and women couldn’t meet in a house with no master. And there’d have been no ball at the ambassador’s to go on to, because the Petersburg season ended in June, when the court left for the country.</p>`],
     ['The case for',`<p>Other readers of the same sources pushed back. Plenty of maids of honor lived away from court and had ordinary social lives, they said, and the rules she described weren’t rules. The party may be unusual. It isn’t impossible.</p>`],
     ['What Tolstoy is after',`<p>He compares the evening to a spinning mill, and then to a dinner where guests are served like roast beef. He wanted a room where war is still conversation. He may have cared less about the date.</p>`]],
  x:['french','alexander'],src:[['Languagehat: Tolstoy and Anachronism, with the replies','https://languagehat.com/tolstoy-and-anachronism/'],['The Metropolitan Museum of Art: Madame de Talleyrand','https://www.metmuseum.org/toah/works-of-art/2002.31'],['The Napoleon Series: the Enghien affair','https://www.napoleon-series.org/research/miscellaneous/c_enghien.html']]},
 serfs:{k:'life',d:1,t:'The people who serve the tea',pic:'procession',cap:['Ilya Repin','Religious Procession in Kursk Governorate, 1883','Painted a generation after serfdom ended.'],
  s:'Behind every comfort in these chapters is somebody who probably isn’t free to leave.',
  b:[['The numbers',`<p>Eight or nine of every ten people in the empire were peasants, and about half of those belonged to nobles. The nobles were fewer than one person in a hundred. Household servants in a great house were often serfs too.</p>`],
     ['Counting souls',`<p>A fortune was measured in “souls,” meaning male serfs on the tax rolls. Estates were described, and mortgaged, by how many souls came with them.</p><p data-d="10">On Day 10 a guest says that old {bezukhov} owns forty thousand serfs. Petersburg itself had a little over two hundred thousand people.</p>`],
     ['When it ended',`<p>Serfdom was abolished in 1861. Tolstoy, a landowner, began this novel two years later. His first readers would have remembered it perfectly well.</p>`],
     ['Watch the edges',`<p data-d="1" data-to="8">A footman in scarlet delivers the invitations on the first page. Count the servants from here on, and notice how rarely Tolstoy gives one a line.</p><p data-d="9">The footmen here deliver invitations, hold coats, sneak the last of the wine and tear out a window frame because drunk gentlemen are shouting at them. Tolstoy rarely gives them a line. But look how often he shows you their faces.</p>`]],
  x:['petersburg','illegit'],src:[['David Moon, “Serfdom in the Russian Empire”','https://www.taylorfrancis.com/chapters/mono/10.4324/9781315841533-9/serfdom-russian-empire-david-moon'],['Korchmina and Malinowski: income and serfdom in Moscow Province, 1811','https://www.cambridge.org/core/product/C068F77B2724E68C4C10E259983F6395/core-reader']]},
 illegit:{k:'life',d:2,t:'Born outside marriage',pic:'kiprensky',cap:['Orest Kiprensky','Self-Portrait, about 1809'],
  s:'{pierre}’s parents weren’t married. In 1805 that meant no claim to his father’s name, title or money unless someone powerful stepped in.',
  b:[['Half a surname',`<p>Noblemen sometimes gave such a child their own name with the front cut off. Prince Trubetskoy’s son became Betskoy. Prince Repnin’s became Pnin.</p>`],
     ['The man who asked',`<p>In 1802 Repnin’s son, the poet Ivan Pnin, petitioned the emperor on behalf of illegitimate children. He died in 1805, the year this novel opens.</p>`],
     ['The man in the picture',`<p>Orest Kiprensky was the son of a landowner and one of his serfs, and carried an invented surname. When he painted himself in about 1809 he was becoming one of the best portraitists in Russia. He was a few years older than {pierre}.</p>`],
     ['How common was it?',`<p>Parish registers from around 1800 put it at about three births in a hundred.</p>`]],
  x:['serfs','names'],src:[['Olga Glagoleva, “The Illegitimate Children of the Russian Nobility,” Kritika, 2005','https://muse.jhu.edu/article/187740/pdf'],['University of Cambridge: portraits by Kiprensky and others','https://www.cam.ac.uk/node/172132'],['Ivan Pnin','https://en.wikipedia.org/wiki/Ivan_Pnin']]},
 dolokhovs:{k:'people',d:9,t:'The real {dolokhov}s',ic:'bottle',
  s:'Tolstoy had more than one model for the man on the window ledge. The best known was a relation of his own.',
  b:[['“The American”',`<p>Count Fyodor Ivanovich Tolstoy, a cousin of the novelist’s father, was a Guards officer, a card cheat, and a duelist said to have killed eleven men. He got his nickname after he was put off a round-the-world voyage for bad behavior and came home the long way.</p>`],
     ['Two others',`<p>Scholars also point to Alexander Figner, an officer famous for his nerve, and Rufin Dorokhov, whose surname is one letter away.</p>`],
     ['And Tolstoy himself',`<p>As a young officer he drank and gambled hard enough to lose the house he was born in. He knew the inside of rooms like {anatole}’s.</p>`]],
  x:['petersburg','began'],src:[['Russian Life: The Loud American','https://russianlife.com/magazine/sep-oct-2006/the-loud-american'],['“Fyodor Dolokhov: Between a Literary Image and a True Fact”','https://cyberleninka.ru/article/n/leo-tolstoys-fyodor-dolokhov-between-a-literary-image-and-a-true-fact'],['Russia Beyond: Fyodor Tolstoy','https://www.rbth.com/history/327605-russian-nobilitys-most-daring-swashbuckler']]},
 began:{k:'book',d:1,t:'How the book began',pic:'study',cap:['Ilya Repin','Leo Tolstoy in His Study, 1891'],
  s:'Tolstoy meant to write about a man coming home from Siberia in 1856. He kept backing up to explain him, and ended up at a party in 1805.',
  b:[['Backing into it',`<p>His first hero was a Decembrist, one of the officers who rose against the tsar in 1825. To explain 1825 he had to explain 1812. To explain 1812 he had to start in 1805. He never finished the book about the man from Siberia.</p>`],
     ['Fifteen openings',`<p>The scholar Kathryn Feuer counted fifteen different beginnings among his drafts. The one you read on Day 1 is what was left.</p>`],
     ['Sofya’s hand',`<p>He began in 1863, a year after marrying Sofya Behrs, who was eighteen. She had four children in the years he was writing, and made the clean copies of his nearly unreadable drafts, over and over. Their son remembered her copying most of it seven times.</p>`],
     ['Not a novel',`<p>The first part ran in a magazine in 1865 under the title <i>The Year 1805</i>. <i>Crime and Punishment</i> appeared in the same magazine the next year. When people asked what sort of book this was, Tolstoy said it wasn’t a novel, an epic or a history. It was what he had to say, in the only form that would hold it.</p>`]],
  x:['englishes','dolokhovs'],src:[['Richard Pevear’s introduction (publisher’s sample)','https://cdn.penguin.co.uk/dam-assets/books/9781784878955/9781784878955-sample.pdf'],['Mental Floss: facts about War and Peace, citing Feuer and Bartlett','https://www.mentalfloss.com/literature/books/18-novel-facts-about-war-and-peace']]},
 englishes:{k:'book',d:1,t:'One novel, many Englishes',s:'Everyone in your groups can read a different translation and still be on the same day.',
  b:[['Who’s who on the shelf',`<table class="nt"><tr><td>Constance Garnett</td><td>1904. Look for Ellen, Vassily and Dolohov.</td></tr><tr><td>Louise and Aylmer Maude</td><td>1923. They knew Tolstoy. Names are English: Andrew, Nicholas, Mary.</td></tr><tr><td>Rosemary Edmonds</td><td>1957. The older Penguin Classics.</td></tr><tr><td>Ann Dunnigan</td><td>1968. Signet.</td></tr><tr><td>Anthony Briggs</td><td>2005. Penguin Classics today.</td></tr><tr><td>Pevear and Volokhonsky</td><td>2007. Vintage.</td></tr><tr><td>Maude, revised by Mandelker</td><td>2010. Oxford. Russian names and the French are back.</td></tr><tr><td>Maude, Standard Ebooks</td><td>2020. The text in this app. Russian names are back, and it’s free.</td></tr></table>`],
     ['Where the chapters part ways',`<p>Most modern editions follow Tolstoy’s 361 chapters. The Maudes’ version splits a few long ones. Only the first nine days are affected, and each day tells you where to start and stop in your own copy. From Part Two on, the numbers are identical.</p>`],
     ['Compare one line',`<p>On Day 9, {pierre} walks out into the night. In Russian it’s a June night. The Vintage edition says June. This app’s text says summer. Look at yours.</p>`,9]],
  x:['names','began'],src:[['A comparison of the English translations','https://sites.google.com/site/tolstoytranslations/comparing-works-of-translation/tolstoy/war-and-peace'],['Which translation suits whom','https://www.yalom.com/best-war-and-peace-translation/'],['Standard Ebooks: this app’s text','https://standardebooks.org/ebooks/leo-tolstoy/war-and-peace/louise-maude_aylmer-maude']]}
};
const KIND={people:'People',history:'History',place:'Places',life:'Everyday life',book:'The book'};

/* Sunday lectures. at: day it belongs to */
const LEC=[
 {id:'lecture-1',at:3,date:'January 3',t:'What everyone at the party already knew',pic:'ironcrown',cap:['Giuseppe Longhi','Napoleon with the iron crown of Lombardy, 1812'],
  s:'The guests talk in shorthand about a duke, two cities, a crown and a man in Berlin. Here’s what they all knew and we don’t.',
  b:[['',`<p>Walk into any party and people are talking in shorthand. At this one the shorthand is the news, and the news is sixteen months of Napoleon. Tolstoy’s first readers were sixty years late to it. We’re more than two hundred.</p>`],
     ['A night in March',`<figure><img src="@bruges" alt="Napoleon in uniform being received by an official with a red sash"><figcaption>Odevaere’s Napoleon, in 1803. The next year he had a prince shot.</figcaption></figure><p>Start with the duke. In March 1804 French soldiers crossed into neutral Baden, took the thirty-one-year-old Duke of Enghien from his house, and drove him to a castle outside Paris. He was tried in the middle of the night and shot before the sun came up. He belonged to the old French royal family. The Russian court wore mourning for him. When the vicomte gathers his little circle, this is the story he’s about to make charming.</p>`],
     ['A crown he put on himself',`<p>That December Napoleon became an emperor. The following May he went to Milan and took a second crown, the old iron crown of the Lombard kings. He announced that God had given it to him and nobody had better touch it. All Europe heard the line. One of the guests you’ll meet this week can recite it in two languages.</p>`],
     ['Two cities and a sister',`<figure><img src="@elisa" alt="Engraved portrait of Elisa Bonaparte in a lace veil"><figcaption>Elisa Bonaparte, who got Lucca</figcaption></figure><p>Within weeks he had annexed the republic of Genoa and handed Lucca to his sister Elisa, the way you might give someone a vase. So when {anna} says that Genoa and Lucca are now just family estates, there’s a real sister in the joke. The first sentence of this enormous book is gossip.</p>`],
     ['The man in Berlin',`<p>The guests keep asking about a Russian named Novosiltsev. The emperor had sent him to try for peace. He got as far as Berlin, heard about Genoa, and on July 10 wrote that there was no point going on. That’s the news {anna} is after. {P:vasili} gives her the only answer there is: they’ve burned their boats, and we’re about to burn ours.</p>`],
     ['What nobody says',`<p>So the war is already coming, and everybody in the room knows it. Nobody seems frightened, except one person, and she makes it a joke. My husband is deserting me, says {lise}. He’s going to get himself killed.</p><p>Tolstoy could have opened with a map or a battle. He opened with a hostess, because he wanted us to hear what a war sounds like before it starts. It sounds like people being clever.</p>`]],
  ask:'As you read this week, notice who jokes about the war and who doesn’t.',x:['road','enghien','napoleon']},
 {id:'lecture-2',at:10,date:'January 10',t:'Did this party ever happen?',pic:'study',cap:['Ilya Repin','Leo Tolstoy in His Study, 1891'],
  s:'Ten days in, a question scholars like to fight about: could any of it be true?',
  b:[['',`<p>Ten days in, you’ve been to one party, one supper and one very bad idea on a window ledge. Today, a question scholars like to fight about. Could any of it have happened?</p>`],
     ['The case against',`<figure><img src="@talleyrand" alt="A woman in a pale Empire gown standing by a fireplace"><figcaption>Gérard’s Madame de Talleyrand, about 1804: a hostess with a husband</figcaption></figure><p>In 2004 the historian Ekaterina Tsimbaeva took {anna}’s party apart. An unmarried lady of the court couldn’t have hosted it, she argued. And there’d have been no ball at the ambassador’s to go on to, because by July the Petersburg season was over and the court had left for the country.</p>`],
     ['The case for',`<p>Other readers of the same sources pushed back hard. Plenty of maids of honor lived away from court and had ordinary social lives. The rule she described wasn’t a rule. So the party may be unlikely. It isn’t impossible.</p>`],
     ['And the French?',`<p>A team at the University of Bristol went through Russian archives asking who really spoke it. Their answer is that it depended: on the family, the room, and the person you were talking to. The picture of a whole class living in French is too simple. Part of the reason we believe it is novels like this one.</p>`],
     ['The night that changes months',`<figure><img src="@cabs" alt="Horse-drawn cabs on the Neva embankment"><figcaption>Cabs by the Neva, about 1900</figcaption></figure><p>Then there’s the slip. The party is in July. A few hours later {pierre} leaves his friend’s house and, in Tolstoy’s Russian, steps into a June night. The Maudes quietly changed it to “summer.” Perhaps he wanted Petersburg’s white nights, which are at their best in June, and simply took them.</p>`],
     ['The bottle and the bear',`<p>As for {dolokhov}, look at Tolstoy’s own family. Count Fyodor Tolstoy, a cousin of his father’s, cheated at cards, fought duels, and was thrown off a voyage around the world for bad behavior. Next to him, the window ledge looks almost sensible.</p>`],
     ['What he was after',`<p>Tolstoy collected a whole library on the Napoleonic wars. He also said that historians and artists want different things. A historian looks for heroes. An artist should look for people.</p><p>So he’ll get the month wrong and the smile right. You can hold him to the facts, and readers always have. Ask the other question too. Did it feel true?</p>`]],
  ask:'Which moment in these ten days felt most real to you? Would it matter if someone proved it couldn’t have happened?',x:['salon','french','dolokhovs']}
];
/* Made-up readers */
const ME='you';
const WHO={};
const GROUP={};
/* [group, day, who, time, text, reactions] */
const TALK=[];
const REPLY={};
/* 1812 beside the reading: [event, real date, first and last reading day] */
const WAR=[['Napoleon crosses into Russia','June 24','1812-06-24',168,169],['Battle of Borodino','September 7','1812-09-07',208,228],['Napoleon enters Moscow','September 14','1812-09-14',247,254],['Moscow burns','September 14 to 18','1812-09-16',254,262],['The French leave Moscow','October 19','1812-10-19',291,291],['Crossing the Berezina','November 26 to 29','1812-11-27',326,326]];
const CHECK=['January 31','February 28','March 31','April 30','May 31','June 30','July 31','August 31','September 30','October 31','November 30'];
const SAMPLE_LETTER='It’s New Year’s Day and I’ve just met forty people at a party, most of them named some kind of prince. I give myself until March.\n\nWhat I want from this year is to finish something slow. I’d like to be a person who reads for ten minutes before looking at the phone. And I’d like us all to still be talking to each other about it in December.\n\nIf you’re reading this, we did it. Go tell somebody.';

/* Every picture: a artist, t title and date, s where the image came from, p=1 for prints and photographs, l=1 for wide ones */
const SRC={cm:['Wikimedia Commons','https://commons.wikimedia.org/wiki/Category:War_and_Peace_(illustrations)'],se:['Standard Ebooks','https://standardebooks.org/'],td:['Tolstoy Digital','https://github.com/tolstoydigital/TEI'],tb:['Ida Tarbell, A Life of Napoleon Bonaparte','https://www.gutenberg.org/ebooks/59322'],lt:['Aylmer Maude, The Life of Tolstoy','https://www.gutenberg.org/ebooks/52242'],rs:['Russia as Seen and Described by Famous Writers','https://www.gutenberg.org/ebooks/19534'],sm:['Wirt Gerrare, The Story of Moscow','https://www.gutenberg.org/ebooks/46510'],sg:['Ségur, History of the Expedition to Russia','https://www.gutenberg.org/ebooks/18113']};
const NOART='Artist not confirmed';
const PIC={
 talleyrand:{a:'François Gérard',t:'Madame de Talleyrand, about 1804',s:'se',n:'A hostess of 1804, dressed for exactly this kind of evening.'},
 youngwoman:{a:'Élisabeth Vigée Le Brun',t:'Portrait of a Young Woman, about 1797',s:'se',n:'Painted during the artist’s years in Russia. Nobody is certain who she was.'},
 cabarrus:{a:'François Gérard',t:'Theresia Cabarrus, 1805',s:'se',n:'A white gown in the fashion of that very year.'},
 hamelin:{a:'Andrea Appiani',t:'Madame Hamelin, 1798',s:'se',n:'Paris fashion a few years before the story starts.'},
 alexander:{a:'Unknown engraver',t:'Alexander I of Russia, 1805',s:'tb',p:1,n:'The emperor whose ear everyone wants.'},
 alexdawe:{a:NOART,t:'Alexander I of Russia',s:'td',n:'The emperor, older, in a general’s uniform.'},
 ironcrown:{a:'Giuseppe Longhi',t:'Napoleon with the iron crown of Lombardy, 1812',s:'tb',p:1,n:'The crown he took in Milan.'},
 appiani:{a:'Andrea Appiani',t:'Napoleon as King of Italy, about 1805',s:'td',n:'He is wearing the clothes of the Milan coronation.'},
 napoleon:{a:'Unknown artist',t:'Napoleon Bonaparte, mid-1800s',s:'se'},
 bruges:{a:'Joseph-Denis Odevaere',t:'Napoleon received at Bruges in 1803, painted 1807',s:'se'},
 twomen:{a:'Caspar David Friedrich',t:'Two Men Contemplating the Moon, about 1825–30',s:'se',l:1,n:'Two friends, up late.'},
 keats:{a:'Joseph Severn',t:'John Keats in His Study, 1821–23',s:'se',n:'Somebody else who read wherever he happened to sit.'},
 gervex:{a:'Henri Gervex',t:'Return from the Ball, about 1879',s:'se',l:1,n:'Painted ten years after the novel was finished.'},
 mirror:{a:'Georg Friedrich Kersting',t:'At the Mirror, 1827',s:'se'},
 tolstoy1862:{a:'Unknown photographer',t:'Tolstoy in 1862, the year he married',s:'lt',p:1,n:'He started the novel the following year.'},
 sofya:{a:'Unknown photographer',t:'Sofya Bers, who married Tolstoy in 1862',s:'td',p:1},
 cabs:{a:'Unknown photographer',t:'Horse cabs by the Neva, about 1900',s:'rs',p:1,l:1},
 american:{a:NOART,t:'Count Fyodor Tolstoy, “the American”',s:'td',n:'A cousin of Tolstoy’s father, and one of the models for {dolokhov}.'},
 kremlin:{a:'Helen M. James',t:'The Kremlin from the river, 1900',s:'sm',p:1,l:1,n:'Moscow, the other capital.'},
 bertin:{a:'Jean-Auguste-Dominique Ingres',t:'Monsieur Bertin, 1832',s:'se'},
 wanderer:{a:'Caspar David Friedrich',t:'Wanderer above the Sea of Fog, 1818',s:'se'},
 elisa:{a:'Raphael Morghen',t:'Elisa Bonaparte, 1814',s:'tb',p:1,n:'She was given Lucca, one of the two cities in the first line.'},
 novosiltsev:{a:'Stepan Shchukin',t:'Nikolai Novosiltsev, about 1808',s:'td',n:'The envoy everyone at the party is asking about.'},
 hardenberg:{a:NOART,t:'Karl August von Hardenberg, Prussian statesman',s:'td',n:'“I don’t believe a word that Hardenburg says.”'},
 haugwitz:{a:'F. G. Schmidt',t:'Christian von Haugwitz, Prussian statesman',s:'td',p:1,n:'“Or Haugwitz either.”'},
 maria:{a:'After Alexander Roslin',t:'Maria Feodorovna, 1777',s:'td',n:'The emperor’s mother, as a young woman. {anna} is her maid of honor.'},
 paul:{a:NOART,t:'Paul I of Russia',s:'td',n:'Alexander’s father, killed in 1801.'},
 lavater:{a:NOART,t:'Johann Kaspar Lavater',s:'td',p:1,n:'He claimed to read character from people’s faces. {P:vasili} jokes that Lavater would have found no “bump of paternity” on him.'},
 enghien:{a:NOART,t:'The Duke of Enghien',s:'td',n:'Shot at Vincennes in March 1804. He was thirty-one.'},
 george:{a:NOART,t:'Mademoiselle George',s:'td',n:'The actress in the vicomte’s story.'},
 rumyantsev:{a:NOART,t:'Count Nikolai Rumyantsev',s:'td',n:'“I should advise you to appeal to Rumyántsev,” says {P:vasili}.'},
 rousseau:{a:'Maurice Quentin de La Tour',t:'Jean-Jacques Rousseau',s:'td',n:'The vicomte blames his Social Contract for {pierre}’s opinions.'},
 louis17:{a:'Joseph-Marie Vien',t:'Louis XVII in the Temple prison, 1793',s:'se',n:'The boy king the vicomte mourns.'},
 federation:{a:'Charles Thévenin',t:'The Festival of the Federation, 1792',s:'se',l:1,n:'The first anniversary of the Bastille, July 14, 1790. The hopeful side of the Revolution {pierre} defends.'},
 sansculotte:{a:'Louis-Léopold Boilly',t:'The singer Chenard as a sans-culotte, 1792',s:'se'},
 kutuzov:{a:NOART,t:'Mikhail Kutuzov',s:'td',n:'The new commander in chief.'},
 frederick:{a:'Anton Graff',t:'Frederick the Great of Prussia, 1781',s:'td',n:'The best known king of Prussia.'},
 volkonsky:{a:NOART,t:'Prince Nikolai Volkonsky',s:'td',n:'Tolstoy’s grandfather, and the model for {oldprince}.'},
 silhouette:{a:'Unknown artist',t:'Maria Volkonskaya, Tolstoy’s mother, about 1810',s:'td',p:1,n:'The model for {P:marya}. She died before he was two.'},
 ntolstoy:{a:'Alexander Molinari',t:'Count Nikolai Tolstoy',s:'td',n:'Tolstoy’s father. Much of him went into {nikolai}.'},
 tanya:{a:'Unknown photographer',t:'Tatyana Kuzminskaya, born Bers',s:'td',p:1,n:'Tolstoy’s sister-in-law Tanya, the main model for {natasha}.'},
 bers:{a:'Unknown photographer',t:'The Bers sisters, 1858–59',s:'td',p:1,n:'Sofya is on the left, with Tatyana and Elizaveta. Tolstoy married Sofya, and put Tatyana into {natasha}.'},
 talley:{a:'François Gérard',t:'Talleyrand, 1808',s:'td',n:'A real courtier of 1805: Napoleon’s foreign minister.'},
 catherine:{a:NOART,t:'Catherine the Great',s:'td',n:'{bezukhov} was one of the great men of her reign.'},
 maid:{a:'Unknown photographer',t:'Countess Alexandra Tolstaya',s:'td',p:1,n:'A real maid of honor: Tolstoy’s relative and lifelong correspondent.'},
 kiprensky:{a:'Orest Kiprensky',t:'Self-Portrait, about 1809',s:'se'},
 paelinck:{a:'Joseph Paelinck',t:'Self-Portrait, 1812',s:'se'},
 ducreux:{a:'Joseph Ducreux',t:'Self-Portrait, Silence, about 1790',s:'se',n:'He liked to paint himself pulling faces.'},
 pemberton:{a:'Unknown artist',t:'Charles Pemberton, 1800s',s:'se'},
 binney:{a:'Gilbert Stuart',t:'Horace Binney, 1800',s:'se'},
 foucher:{a:'Julie Duvidal de Montferrier',t:'Adèle Foucher, about 1820',s:'se'},
 waldegrave:{a:'Joshua Reynolds',t:'The Ladies Waldegrave, 1780',s:'se',l:1,n:'Three sisters at their needlework. {lise} brings hers to the party.'},
 lachatre:{a:'Élisabeth Vigée Le Brun',t:'Comtesse de la Châtre, 1789',s:'se',n:'A French countess in the year of the Revolution.'},
 procession:{a:'Ilya Repin',t:'Religious Procession in Kursk Governorate, 1883',s:'se',l:1,n:'Painted a generation after serfdom ended.'},
 manifesto:{a:'Boris Kustodiev',t:'Reading of the Manifesto, 1907',s:'td',l:1,n:'Serfs hear that they’re free, in 1861.'},
 mucha:{a:'Alphonse Mucha',t:'The Abolition of Serfdom in Russia, 1914',s:'se',l:1},
 study:{a:'Ilya Repin',t:'Leo Tolstoy in His Study, 1891',s:'se',l:1},
 vaults:{a:'Scherer, Nabholz & Co.',t:'Tolstoy’s study under the vaults, 1890s',s:'td',p:1,l:1,n:'The same room as in Repin’s painting, at Yasnaya Polyana.'},
 year1805:{a:'',t:'The Year 1805, by Count Leo Tolstoy, title page',s:'td',p:1,n:'The first part of the novel, before it was called War and Peace.'},
 officer:{a:'Unknown photographer',t:'Tolstoy as a young officer, 1850s',s:'td',p:1},
 horseman:{a:'Unknown photographer',t:'Peter the Great and the Admiralty, about 1900',s:'rs',p:1,l:1,n:'The statue was there in 1805. The building behind it wasn’t yet.'},
 winterpalace:{a:'Unknown photographer',t:'The Winter Palace from across the Neva, about 1900',s:'rs',p:1,l:1},
 friedland:{a:'Ernest Meissonier',t:'1807, Friedland',s:'se',l:1,n:'Napoleon’s cavalry two years after the party.'},
 retreat:{a:'Vasily Vereshchagin',t:'On the High Road. Retreat, Flight, about 1890',s:'se',l:1},
 chasseur:{a:'Caspar David Friedrich',t:'The Chasseur in the Forest, 1814',s:'se',n:'A lone French cavalryman, on foot, in the snow.'},
 fire:{a:'Unknown engraver',t:'The burning of Moscow, from an 1825 book',s:'sg',p:1,l:1},
 estate:{a:'Unknown photographer',t:'Yasnaya Polyana, the Tolstoy estate',s:'td',p:1,l:1}
};
/* Walls: pictures for each day, first one leads */
const WALL={1:['talleyrand','novosiltsev','maria','lavater'],2:['youngwoman','waldegrave'],3:['cabarrus','enghien','george'],4:['alexander','rumyantsev'],5:['ironcrown','appiani','federation','louis17'],6:['twomen','keats'],7:['gervex','mirror'],8:['tolstoy1862','sofya'],9:['cabs','american'],10:['kremlin','bertin']};
/* People: [picture, why it's here] */
/* pictures that appear only after the chapter has been read */
const AFTER={};
const FACE={
 anna:[['talleyrand'],['maid']],vasili:[['talley']],elen:[['cabarrus'],['hamelin']],ippolit:[['ducreux']],anatole:[['pemberton','A handsome young man of the period.']],
 lise:[['youngwoman'],['waldegrave']],andrey:[['paelinck','A young man of 1812 with “firm, clearcut features” and a tired look.']],pierre:[['kiprensky','He was a few years older than {pierre}, and also born outside marriage.'],['keats']],
 boris:[['binney','Fair, calm and composed.']],vicomte:[['louis17'],['lachatre']],bezukhov:[['catherine']],marya:[['silhouette']],oldprince:[['volkonsky'],['frederick']],kutuzov:[['kutuzov']],dolokhov:[['american']],crostov:[['bertin','{crostov} sits the same way, “putting his hands on his knees with the air of a man who enjoys life.”']]
};
const SHOW={napoleon:['napoleon','appiani','ironcrown'],enghien:['enghien','bruges','george'],road:['elisa','novosiltsev','hardenberg','haugwitz'],alexander:['alexander','maria','paul','alexdawe'],petersburg:['horseman','winterpalace','cabs'],french:['lachatre'],salon:['talleyrand','maid'],serfs:['procession','manifesto','mucha'],illegit:['kiprensky'],dolokhovs:['american'],began:['study','year1805','vaults','sofya','officer'],'lecture-1':['ironcrown','appiani'],'lecture-2':['study','vaults']};

/* January 11 to 31: days, people, threads, pictures */
Object.assign(P,{
  natasha:{ic:'doll',ob:'Mimi, her doll, with the cracked head',d:11,met:11,ru:'Наталья Ильинична Ростова',say:'nah-TAH-shah',
    n:['Natásha','Natasha','Natasha','Natasha','Natasha','Natasha','Natasha','Natásha'],
    f:['Countess Natálya Ilyínichna Rostóva','Countess Natalya Rostov','Countess Natalya Ilyinichna Rostov','Countess Natalia Ilyinichna Rostova','Countess Natalya Ilyinichna Rostova','Countess Natalya Ilyinishna Rostov','Natalia Rostov','Countess Natálya Rostóva'],
    al:[['Natalie','in French'],['Cossack','what {akhros} calls her']],ro:'The Rostovs’ younger daughter, thirteen today',
    so:[[11,'She crashes into the drawing room laughing too hard to explain why. “Not pretty but full of life,” says Tolstoy.'],[13,'From behind the flower tubs she watches two people kiss, then goes and gets a kiss of her own.'],[14,'She tells {vera} that she has never loved anyone.'],[19,'On a dare, she shouts down a formal dinner table to ask what’s for dessert.'],[20,'She cries because {sonya} is crying, then dances with {pierre} and is perfectly happy.']],
    ti:[['crostov','father'],['crostova','mother'],['nikolai','brother'],['vera','sister'],['petya','brother'],['sonya','cousin and best friend'],['boris','promised to her in four years']],pg:1},
  nikolai:{ic:'moustache',ob:'The moustache he is starting to grow',d:11,met:11,ru:'Николай Ильич Ростов',say:'nee-kah-LIE',
    n:['Nikoláy','Nikolay','Nikolai','Nikolai','Nikolai','Nikolay','Nikolai','Nicholas'],
    f:['Count Nikoláy Ilyích Rostóv','Count Nikolay Rostov','Count Nikolai Ilyich Rostov','Count Nikolai Ilyich Rostov','Count Nikolai Ilyich Rostov','Count Nikolay Ilyitch Rostov','Nikolai Rostov','Count Nicholas Rostóv'],
    al:[['Nikolenka','at home'],['Nikolushka','his mother'],['Kolya','short form']],ro:'The Rostovs’ elder son, leaving the university for the hussars',
    so:[[11,'He blushes on entering a room and can’t think of anything to say.'],[12,'He insists the army is his calling, and glances round to see which girls are watching.'],[13,'He tells {sonya} that she alone is everything to him.'],[19,'He announces that Russians must die or conquer, then hears how it sounded.']],
    ti:[['crostov','father'],['crostova','mother'],['natasha','sister'],['sonya','cousin and sweetheart'],['boris','friend from childhood']],pg:1},
  sonya:{ic:'kitten',ob:'The kitten Tolstoy compares her to',d:11,met:11,ru:'Соня, Софья Александровна',say:'SOH-nyah',
    n:['Sónya','Sonya','Sonya','Sonya','Sonya','Sonya','Sonya','Sónya'],
    f:['Sófya Alexándrovna, Sónya','Sofya, Sonya','Sofya Alexandrovna, Sonya','Sofya Alexandrovna, Sonya','Sofya Aleksandrovna, Sonya','Sophie Aleksandrovna Rostov, Sonya','Sonya','Sónya'],
    al:[['Sophie','in French'],['Sonyushka','fond form']],ro:'The Rostovs’ niece, fifteen, brought up with their children',
    so:[[12,'She watches {nikolai} so hard that her polite smile fools no one. When he flirts with {julie}, she leaves the room.'],[13,'He finds her crying in the conservatory. They make up, and kiss.'],[20,'She sobs on the chest in the passage. He’s her cousin, she has no money, and {vera} has told her so.']],
    ti:[['nikolai','cousin and sweetheart'],['natasha','cousin and best friend'],['crostova','aunt']],pg:1},
  petya:{ic:'ice',ob:'The ice pudding he dares his sister to ask about',d:11,met:11,ru:'Петя Ростов',say:'PYEH-tyah',
    n:['Pétya','Petya','Petya','Petya','Petya','Petya','Petya','Pétya'],
    f:['Count Pyotr Ilyích Rostóv','Count Pyotr Rostov','Count Pyotr Ilyich Rostov','Count Pyotr Ilyich Rostov','Count Pyotr Ilyich Rostov','Count Pyotr Ilyitch Rostov','Piotr Rostov','Count Peter Rostóv'],
    al:[['Petrusha','at home']],ro:'The youngest Rostov, plump and rosy',so:[[11,'He tries so hard not to laugh that he shakes.'],[19,'“You won’t ask,” he tells {natasha} at dinner. She asks.']],ti:[['natasha','sister'],['nikolai','brother']]},
  vera:{ic:'mirror',ob:'The looking glass she goes to afterward',d:12,met:12,ru:'Вера Ильинична Ростова',say:'VYEH-rah',
    n:['Véra','Vera','Vera','Vera','Vera','Vera','Vera','Véra'],
    f:['Countess Véra Ilyínichna Rostóva','Countess Vera Rostov','Countess Vera Ilyinichna Rostov','Countess Vera Ilyinichna Rostova','Countess Vera Ilyinichna Rostova','Countess Vera Ilyinishna Rostov','Vera Rostov','Countess Véra Rostóva'],
    al:[['Madame de Genlis','what {nikolai} calls her']],ro:'The Rostovs’ elder daughter, handsome and correct',
    so:[[12,'What she says is true, and everyone still wishes she hadn’t said it.'],[14,'Her mother asks her to leave the room. She goes and breaks up two pairs of sweethearts.'],[20,'{natasha} blames her for {sonya}’s tears.']],
    ti:[['natasha','sister'],['nikolai','brother'],['crostova','mother'],['berg','admirer']],pg:1},
  julie:{ic:'harp',ob:'The harp she plays after dinner',d:12,met:12,ru:'Жюли Карагина',say:'',
    n:['Julie Karágina','Julie Karagin','Julie Karagin','Julie Karagina','Julie Karagina','Julie Karagin',null,'Julie Karágina'],f:['Julie Karágina','Julie Karagin','Julie Karagin','Julie Karagina','Julie Karagina','Julie Karagin',null,'Julie Karágina'],
    al:[],ro:'The caller’s daughter, and rich',so:[[12,'She tells {nikolai} that Thursday’s party was dull without him.'],[19,'She calls his speech about dying or conquering splendid.'],[20,'She plays the harp.']],ti:[['nikolai','flirting with her']]},
  lorrain:{ic:'glass2',ob:'Water and a pinch of cream of tartar',d:15,met:15,ru:'Доктор Лоррен',say:'',n:Array(8).fill('Dr. Lorrain'),f:Array(8).fill('Dr. Lorrain'),
    al:[],ro:'A celebrated Petersburg doctor',so:[[15,'Good-looking, dark-haired, and gives his bad news in Latin.'],[21,'“Tonight, not later,” he says, and walks off pleased with how clearly he put it.']],ti:[['bezukhov','patient']]},
  catiche:{ic:'pup',ob:'The little dog on her lap',d:15,met:15,ru:'Екатерина Семеновна Мамонтова',say:'kah-TEESH',
    n:['Kátish','Katishe','Catiche','Catiche','Katish','Katish',null,'Catiche'],
    f:['Princess Katerína Semënovna','Katerina, or Katishe','Princess Katerina Semyonovna','Princess Katerina Semyonovna','Princess Katerina Semyonovna','Princess Katerina Semyonovna',null,'Princess Catherine Seménovna'],
    al:[['Catiche','in French'],['the eldest princess','the narrator']],ro:'Old {bezukhov}’s eldest niece, who runs his house',
    so:[[15,'Cold and stern, with a long body and short legs. She complains about the noise.'],[16,'She greets {pierre} “as if he were a corpse or a leper.”'],[21,'She’s sure an illegitimate son can’t inherit. Then she hears about the letter, and remembers where it is.']],
    ti:[['bezukhov','uncle'],['vasili','ally, for now'],['annamikh','enemy']],pg:1},
  mitenka:{ic:'notes',ob:'Seven hundred rubles in clean notes',d:17,met:17,ru:'Митенька',say:'MEE-ten-kah',n:['Mítenka','Mitenka','Mitenka','Mitenka','Mitenka','Mitenka',null,'Mítenka'],f:['Mítenka','Mitenka','Mitenka','Mitenka','Mitenka','Mitenka',null,'Mítenka'],
    al:[],ro:'Manager of all {crostov}’s affairs',so:[[17,'He starts to explain something about the money. The count begins breathing hard, and he thinks better of it.']],ti:[['crostov','employer']]},
  akhros:{ic:'earrings',ob:'The ruby earrings she brings {natasha}',d:18,met:18,ru:'Марья Дмитриевна Ахросимова',say:'MAHR-yah DMEE-tree-ev-nah',
    n:['Márya Dmítrievna','Marya Dmitriyevna','Marya Dmitrievna','Marya Dmitrievna','Marya Dmitrievna','Marya Dmitryevna',null,'Márya Dmítrievna'],
    f:['Márya Dmítrievna Akhrosímova','Marya Dmitriyevna Akhrosimov','Marya Dmitrievna Akhrosimov','Marya Dmitrievna Akhrosimova','Marya Dmitrievna Akhrosimova','Marya Dmitryevna Ahrosimov',null,'Márya Dmítrievna Akhrosímova'],
    al:[['le terrible dragon','society']],ro:'The one person in Moscow who says exactly what she thinks',
    so:[[18,'Tall, stout and fifty. She tucks up her sleeves and scolds {pierre} in front of everybody. She always speaks Russian.'],[19,'Four sons in the army, and she doesn’t fret. She holds out against {natasha} for a minute or so.'],[20,'She dances the Daniel Cooper standing nearly still, and it’s magnificent.']],
    ti:[['natasha','her favorite'],['crostov','old friend and dance partner']],pg:1},
  shinshin:{ic:'pipe',ob:'His pipe, with the amber mouthpiece',d:18,met:18,ru:'Петр Николаевич Шиншин',say:'shin-SHEEN',n:['Shinshín','Shinshin','Shinshin','Shinshin','Shinshin','Shinshin',null,'Shinshín'],f:['Pyotr Nikoláevich Shinshín','Shinshin','Shinshin','Shinshin','Shinshin','Pyotr Nikolaitch Shinshin',null,'Shinshín'],
    al:[],ro:'{crostova}’s cousin, a bachelor with a sharp tongue',so:[[18,'He puts his feet up on the sofa and winds {berg} up without {berg} noticing.'],[19,'He asks what the devil Russia is fighting Napoleon for.']],ti:[['crostova','cousin']]},
  berg:{ic:'rings',ob:'The smoke rings he blows',d:18,met:18,ru:'Альфонс Карлович Берг',say:'',n:Array(8).fill('Berg'),f:['Alphonse Kárlovich Berg','Alphonse Berg','Alphonse Karlovich Berg','Alphonse Karlich Berg','Berg','Alphonse Karlitch Berg',null,'Alphonse Kárlovich Berg'],
    al:[],ro:'A Guards lieutenant whose favorite subject is himself',so:[[18,'Clean, pink and pleased. He explains his pay to the ruble, and notes that in wartime a company commander might get killed.']],ti:[['vera','the girl he admires'],['boris','brother officer']],pg:1}
});
Object.assign(P.boris,{}).so.push([11,'He walks in with the others and is the only one who knows what to say.'],[13,'He’s kissed by {natasha}, blushes, and asks her to wait four years.'],[15,'He expects humiliation from the visit, and goes for his mother’s sake.'],[16,'He tells {pierre}, before anyone asks, that he and his mother want nothing from the old count.']);
P.annamikh.so.push([14,'A widow with a lawsuit and one twenty-five-ruble note. She tells {crostova} how she gets in to see important people.'],[15,'She walks past the hall porter in worn-down shoes and takes a seat beside {P:vasili}.'],[17,'She sees the money coming and gets ready for the hug.'],[22,'She brings {pierre} up the back stairs to his father.']);
P.pierre.so.push([15,'He’s staying in his father’s house, and nobody will let him see his father.'],[16,'Alone in his room, he’s Napoleon, and has just captured London.'],[18,'He sits down on the first chair he sees and blocks the way for everyone.'],[20,'{natasha} asks him to dance. He warns her that he mixes up the figures.'],[22,'Strangers stand up for him all of a sudden. He decides that it must all be necessary.']);
P.vasili.so.push([15,'In Moscow he acts grander with {annamikh} than he did in Petersburg.'],[21,'He explains to {catiche}, over and over, what the will means for both of them. His cheek twitches.'],[22,'He takes {pierre}’s hand, which he has never done before.']);
P.bezukhov.so.push([15,'The street outside is covered with straw to quiet the wheels.'],[21,'A sixth stroke. The undertakers are already waiting beyond the gates.']);
P.crostova.so.push([12,'She’s certain that her children tell her everything.'],[14,'She knows the family is living beyond its means, and changes the subject.'],[17,'She gives {annamikh} the money for {boris}’s uniform, and they both cry.']);
P.crostov.so.push([17,'Asked for five hundred rubles, he sends for seven hundred, in clean notes.'],[18,'At dinner he gets two talkers going and sits back to listen.'],[20,'He dances the Daniel Cooper as he did when he was young.']);
Object.assign(DAY,{
 11:{t:'Mimi',b:'The callers are getting ready to leave when something falls over in the next room.',
  a:'Mimi had a model. Tolstoy’s sister-in-law Tanya Bers was given a huge doll by her grandfather, and it went into the book. So did Tanya. Tolstoy said he took her, mixed in his wife Sofya, and out came {natasha}.',
  q:'{natasha} runs into a room full of adults and can’t stop laughing. When did you last laugh like that?',
  r:'{natasha} bursts in with her doll. We meet {nikolai}, {sonya}, {petya} and {boris}, all trying to keep a straight face.',l:['Chapter 8',''],g:['tanya']},
 12:{t:'Cousins',b:'The grown-ups talk about their children. The children are saying more by the way they look at each other.',
  a:'{sonya} and {nikolai} are cousins, and that’s a real obstacle, not just gossip. Keep it in mind until Day 20, when she explains what it would take for them to marry.',
  q:'{crostova} is sure her children tell her everything. What did your parents never find out?',
  r:'{nikolai} is leaving the university for the army. {sonya} adores him, and is miserable when he flirts with {julie}. {vera} manages to make everyone uncomfortable.',l:['Chapter 9',''],g:['tanya']},
 13:{t:'Behind the flower tubs',b:'Three pages, one conservatory, and four people who think they’re alone.',
  a:'This happened too, or something very close to it. When Tanya Bers was a girl she asked a boy to kiss her doll. Tolstoy had heard about it, and used it almost as it was.',
  q:'{boris} says to wait four years. Is he being kind, careful or honest?',
  r:'In the conservatory, {natasha} spies on {sonya} and {nikolai} making up. Then she kisses {boris}, and they agree to be engaged in four years.',l:['Chapter 10',''],g:['tanya']},
 14:{t:'What it costs',b:'{vera} is asked to leave the room. Then two old friends talk about money.',
  a:'Watch how {annamikh} tells it. In Petersburg she had to catch him on his way out and beg. In Moscow it has become a story about how kind {P:vasili} was. Tolstoy says she has quite forgotten the humiliation.',
  q:'{annamikh} says she doesn’t mind what anyone thinks of her, for her son’s sake. Do you believe her?',
  r:'{vera} interrupts the sweethearts and is called Madame de Genlis for it. {annamikh} admits she’s broke, and sets off with {boris} to see his rich godfather.',l:['Chapter 11',''],g:['illegit']},
 15:{t:'Straw on the street',b:'Mother and son go to visit a dying man. She’s ready for anything. He’d rather go home.',
  a:'The straw is there to be kind. It was laid outside the houses of the very sick so the carriage wheels wouldn’t disturb them. Tolstoy mentions it once and moves on, and so does everybody walking over it.',
  q:'{boris} says he’ll be polite for her sake. When have you gone along with something that embarrassed you, for someone you love?',
  r:'{annamikh} takes {boris} to old {bezukhov}’s house and talks her way past the porter, {P:vasili} and the count’s niece.',l:['Chapter 12',''],g:['illegit']},
 16:{t:'London falls',b:'{pierre} is conquering England in his bedroom when a visitor walks in.',
  a:'{pierre} thinks Napoleon can still cross the Channel. He’s behind the news. Napoleon broke up the camp at Boulogne on August 27, 1805, and sent the army toward the Rhine. By the European calendar the Rostovs’ party falls on September 7. The French have been marching east for eleven days.',
  q:'{boris} says something blunt to clear the air. Honest, or a kind of strategy?',
  r:'Nobody will let {pierre} see his father. {boris} comes to invite him to dinner and announces that he wants nothing from the old count. {pierre} is charmed.',l:['Chapter 13',''],g:['calendar']},
 17:{t:'Clean notes',b:'The shortest chapter so far. {crostova} asks her husband for money.',
  a:'How much is seven hundred rubles? Tomorrow a Guards lieutenant will tell you what he earns: 230 rubles every four months. The countess is giving away about a year of an officer’s pay.',
  q:'The friends cry over money, and because “their youth was over.” Which one are they really crying about?',
  r:'{crostova} asks for five hundred rubles, gets seven hundred, and gives it to {annamikh} for {boris}’s uniform.',l:['Chapter 14',''],g:['serfs']},
 18:{t:'Dinner for eighty',b:'Nobody can eat until one particular guest arrives.',
  a:'“{akhros} always spoke in Russian.” That’s worth a sentence of its own in 1805. She uses the same loud voice on counts and on bear-riders, and people are a little afraid of her and love it. Compare the first hostess we met.',
  q:'Who at this table would you want to sit beside, and who would you beg the hostess to move?',
  r:'Everyone waits for {akhros}. {berg} explains his salary. She arrives, scolds {pierre} about the bear, and dinner is served.',l:['Chapter 15',''],g:['french']},
 19:{t:'Pineapple ice',b:'At one end of the table they’re declaring war. At the other there’s a dare.',
  a:'Two people say something reckless in this chapter. {nikolai} says Russians must die or conquer, and everyone feels it was a bit much, himself included. His sister shouts about dessert, and the whole table laughs. Tolstoy puts them side by side.',
  q:'What’s the boldest thing you ever did on a dare?',
  r:'The men argue about the war. {nikolai} makes a speech. {natasha}, dared by {petya}, shouts down the table to ask what’s for dessert, and gets away with it.',l:['Chapter 16',''],g:['calendar']},
 20:{t:'The Daniel Cooper',b:'Tears on a chest in the passage, and then the best dance in the book so far.',
  a:'Notice who fills the doorways when the music starts: the house serfs, “the men on one side and the women on the other,” come to watch their master dance. They’re delighted. They also belong to him.',
  q:'Whose dancing do you remember? Tell us about it.',
  r:'{sonya} cries because {nikolai} is leaving and they can never marry. {natasha} comforts her, then dances with {pierre}. The count and {akhros} dance the Daniel Cooper.',l:['Chapter 17',''],g:['serfs']},
 21:{t:'The will',b:'While they dance at the Rostovs’, a man is dying across town, and two of his relatives do the sums.',
  a:'{P:vasili}’s problem is the law. An illegitimate son can’t inherit unless the emperor agrees to recognize him. The old count wrote a letter asking for it, and never sent it. If that letter still exists, {pierre} could get everything.',
  q:'{P:vasili} says he’s only trying to carry out the count’s wishes. Does he believe it?',
  r:'Old {bezukhov} has his sixth stroke. {P:vasili} tells {catiche} that a will and a letter could give {pierre} the whole fortune. She knows where they are.',l:['Chapter 18',''],g:['illegit']},
 22:{t:'The back stairs',b:'{pierre} is sent for. He has no idea why everyone has started being polite to him.',
  a:'Everybody in the house knows what’s going on except the person it’s about. So we get it through {pierre}: men hiding in the shadows, a door slammed, a stranger offering a chair. He notices everything and understands none of it.',
  q:'When has a whole room known something about you before you did?',
  r:'{annamikh} brings {pierre} up the back stairs to his dying father. Strangers defer to him. He sits like an Egyptian statue and does as he’s told.',l:['Chapter 19',''],g:['illegit']}
});
Object.assign(WHODAY,{11:'natasha nikolai sonya boris petya crostova crostov',12:'sonya nikolai julie vera crostova crostov',13:'natasha boris sonya nikolai',14:'vera natasha annamikh crostova',15:'annamikh boris vasili lorrain catiche',16:'pierre boris catiche vasili',17:'crostova crostov mitenka annamikh',18:'akhros berg shinshin pierre crostov natasha',19:'natasha petya akhros nikolai shinshin',20:'natasha sonya pierre crostov akhros',21:'vasili catiche bezukhov lorrain',22:'pierre annamikh vasili catiche'});
const addT=(k,o)=>Object.assign(THREAD[k].n,o);
addT('pierre',{16:'In his own room he’s Napoleon. Out of it, he can’t get past his cousins.',18:'He eats everything, answers in one word, and looks for someone.',20:'He’s a bad dancer who says yes.',22:'“All this had to be.” He decides that about a lot of things tonight.'});
addT('women',{12:'What can {sonya} say about her own future? What can she only show?',14:'Asking, {annamikh} says, is something you learn. Who taught her?',18:'{akhros} says whatever she likes to anyone. What makes that possible?',20:'{sonya} would sacrifice everything, “only I have nothing.”',21:'“I am a woman, and you think we are all stupid.” Is {catiche} wrong?'});
addT('acting',{11:'The children can’t keep a straight face. The adults can.',13:'{boris} checks himself in the mirror before he looks for her.',15:'{boris} sees sorrow arrive on his mother’s face, and smiles slightly.',17:'She guesses, and “stooped to be ready.” Can a tear be planned and real?',20:'{natasha} plays the society lady with a borrowed fan. Who is she copying?',22:'“Believe me I suffer no less than you do.” Does she?'});
addT('chance',{13:'Four years, settled on the fingers of one hand.',18:'{berg} has a plan for if his commander gets killed.',19:'{nikolai} says it before he has thought it.',21:'One letter in one portfolio decides everything.'});
addT('body',{12:'A smile that makes {vera} less beautiful. When does that happen?',16:'{pierre} blushes “far more than {boris}.” Whose shame is it?',18:'{akhros} tucks up her sleeves.',20:'The count dances with his feet, {akhros} with her nose.',21:'{P:vasili}’s cheek twitches, now on one side, now on the other.'});
addT('servants',{15:'The hall porter looks at the old cloak before he answers.',17:'When {crostova} is upset, she calls her maid “my dear.”',19:'Footmen and wine, footmen and ices. Count them.',20:'The doorways fill with house serfs, come to see their master dance.',22:'Someone knits a stocking in the corner while the count dies.'});
addT('napoleon',{12:'“This Bonaparte has turned all their heads.” An ensign who became emperor.',16:'{pierre} plays him, alone, with an invisible sword.',19:'Why are we fighting him at all? Only {shinshin} asks.'});
Object.assign(P,{
  bourienne:{ic:'book',ob:'The book she reads aloud in the evenings',d:25,met:25,ru:'Мадемуазель Бурьен',say:'boo-ree-EN',n:Array(8).fill('Mademoiselle Bourienne'),f:Array(8).fill('Mademoiselle Bourienne'),
    al:[],ro:'{P:marya}’s French companion',so:[[25,'Careless, lighthearted and self-satisfied, and she enjoys the sound of her own voice.'],[26,'She cries at the reunion because everyone else is.'],[28,'She happens to meet {P:andrey} in quiet corridors three times in one day. He’s furious.']],ti:[['marya','companion'],['oldprince','reads to him']],pg:1},
  tikhon:{ic:'wig',ob:'His wig',d:25,met:26,ru:'Тихон',say:'TEE-hon',n:['Tíkhon','Tikhon','Tikhon','Tikhon','Tikhon','Tikhon',null,'Tíkhon'],f:['Tíkhon','Tikhon','Tikhon','Tikhon','Tikhon','Tikhon',null,'Tíkhon'],
    al:[],ro:'{oldprince}’s valet',so:[[26,'He won’t wake his master twenty minutes early, even for a son going to war.'],[27,'He catches the plate the old man throws.']],ti:[['oldprince','master']]},
  mikhiv:{ic:'dividers',ob:'An architect’s dividers',d:26,met:27,ru:'Михаил Иванович',say:'mee-hah-EEL ee-VAH-no-vitch',n:['Mikháil Ivánovich','Mikhail Ivanovich','Mikhail Ivanovich','Mikhail Ivanovich','Mikhail Ivanovich','Mihail Ivanovitch',null,'Michael Ivánovich'],
    f:['Mikháil Ivánovich','Mikhail Ivanovich','Mikhail Ivanovich','Mikhail Ivanovich','Mikhail Ivanovich','Mihail Ivanovitch',null,'Michael Ivánovich'],al:[],ro:'The architect at Bald Hills',
    so:[[27,'The old prince has him to dinner to prove that all men are equal, and uses him as someone to talk at.']],ti:[['oldprince','employer']]},
  timokhin:{ic:'boot',ob:'One of the regiment’s boots',d:29,met:29,ru:'Тимохин',say:'tee-MOH-hin',n:['Timókhin',null,'Timokhin','Timokhin','Timokhin',null,null,'Timókhin'],f:['Captain Prokhór Ignátych Timókhin',null,'Captain Timokhin','Captain Timokhin','Captain Timokhin',null,null,'Captain Timókhin'],
    al:[],ro:'Captain of the third company, red in the nose',so:[[29,'Middle-aged and not used to running. The general shouts at him about a blue coat.'],[30,'{P:kutuzov} remembers him from an old war and calls him brave. He lost two front teeth there.']],ti:[['dolokhov','a soldier in his company']]},
  zherkov:{ic:'mask',ob:'The faces he pulls',d:30,met:30,ru:'Жерков',say:'zher-KOFF',n:['Zherkóv',null,'Zherkov','Zherkov','Zherkov',null,null,'Zherkóv'],f:['Zherkóv',null,'Zherkov','Zherkov','Zherkov',null,null,'Zherkóv'],
    al:[],ro:'A joker on {P:kutuzov}’s staff',so:[[30,'He copies the general’s walk behind his back. Then he remembers that {dolokhov} is an old friend.'],[31,'He congratulates two Austrian generals on their disaster. {P:andrey} loses his temper.']],ti:[['dolokhov','used to run with his crowd']]},
  nesvitsky:{ic:'laugh',ob:'A good laugh',d:30,met:30,ru:'Несвицкий',say:'nes-VEET-skee',n:['Nesvítski',null,'Nesvitsky','Nesvitsky','Nesvitsky',null,null,'Nesvítski'],f:['Prince Nesvítski',null,'Prince Nesvitsky','Prince Nesvitsky','Prince Nesvitsky',null,null,'Prince Nesvítski'],
    al:[],ro:'A stout, kindly staff officer who laughs easily',so:[[30,'He can hardly stand up for laughing at {zherkov}.'],[31,'He shares a room with {P:andrey}, and can’t see what he’s so upset about.']],ti:[['andrey','roommate']]},
  mack:{ic:'bandage',ob:'The bandage round his head',d:31,met:31,ru:'Мак',say:'',n:Array(8).fill('General Mack'),f:Array(8).fill('General Mack'),al:[],ro:'Commander of the Austrian army. A real person',
    so:[[31,'He walks in with a black bandage round his head and says, in French, “Vous voyez le malheureux Mack.” You see the unfortunate Mack.']],ti:[]}
});
P.marya.ic='icon';P.marya.ob='The icon she gives her brother';P.marya.met=25;P.marya.pg=1;
P.marya.so.push([25,'She goes to her father’s study every morning with a prayer that it will go well. She has beautiful eyes, and doesn’t know it.'],[28,'She makes her brother promise to wear their grandfather’s icon in the war.']);
P.oldprince.ic='clock';P.oldprince.ob='The clock that runs his house';P.oldprince.met=25;P.oldprince.pg=1;
P.oldprince.so.push([25,'He teaches his daughter geometry and frightens her too much to learn it. He believes in two virtues, activity and intelligence.'],[26,'Napping is on the schedule. So is his son, twenty minutes later.'],[27,'He thinks modern war is a puppet show and Bonaparte an insignificant little Frenchman.'],[28,'He says goodbye to his son in a few abrupt sentences, shouts at him to go, and then can be heard blowing his nose.']);
P.andrey.so.push([26,'With his father he’s neither bored nor rude. He looks the way he looks with {pierre}.'],[28,'He tells his sister that he isn’t happy, that {lise} isn’t either, and that he doesn’t know why.'],[31,'The war suits him. He walks faster, looks better, and can’t bear a joke about defeat.']);
P.lise.so.push([26,'She calls Bald Hills a palace, tells several stories in one breath, and cries.'],[28,'She’s frightened of the birth and of the country. When he says goodbye, she faints.']);
P.dolokhov.so.push([29,'Reduced to a private, and still in a blue officer’s coat. He tells a general that he isn’t bound to endure insults.'],[30,'He promises {P:kutuzov} he’ll make up for it. {P:kutuzov} has heard it all before.']);
P.kutuzov.met=30;P.kutuzov.pg=1;P.kutuzov.so.push([30,'Heavy, scarred and half blind, or so the men say. He notices their boots.'],[31,'He tells the Austrians, very politely, that they surely don’t need his help.']);
P.annamikh.so.push([24,'She fights {catiche} for the portfolio in the doorway of a dying man, and wins.']);
P.vasili.so.push([24,'He loses, drops onto the sofa by {pierre} and says that death is awful. For once he seems to mean it.']);
P.pierre.so.push([23,'His father looks at his own useless arm, sees {pierre}’s face, and smiles. {pierre} cries.'],[24,'He’s told that his father is dead, and falls asleep with his head on his arm.'],[25,'He’s now {bezukhov}, and one of the richest men in Russia. The mothers of Moscow have noticed.']);
P.bezukhov.so.push([23,'He receives the last rites with a candle held in his hand by a servant.'],[24,'He dies in the night.']);
P.catiche.so.push([24,'“Now you may be glad!” she tells {pierre}.']);
Object.assign(DAY,{
 23:{t:'The arm',b:'{pierre} sees his father.',
  a:'The whole house has been acting all evening. Then a dying man can’t move his arm, sees how frightened his son looks, and smiles, as if at himself. It’s the only thing in the chapter that nobody planned.',
  q:'What small thing about someone do you still remember, long after you’ve forgotten what they said?',
  r:'The priests give old {bezukhov} the last rites. {P:vasili} and {catiche} slip out by a back door and return. {pierre} sits with his father for two minutes.',l:['Chapter 20',''],g:['illegit']},
 24:{t:'The portfolio',b:'A tug-of-war outside a dying man’s bedroom door.',
  a:'Read the last page again. By the next morning {annamikh} has turned the night into an uplifting story, with last words the old count never said. You were there. Keep an eye on how stories change when people tell them. Tolstoy will come back to it.',
  q:'{P:vasili} weeps and says “All will end in death, all!” Do you feel sorry for him?',
  r:'{catiche} has the portfolio. {annamikh} won’t let go of it. The old count dies before it’s settled. {pierre} falls asleep on a sofa.',l:['Chapter 21',''],g:['illegit']},
 25:{t:'Bald Hills',b:'A long one today. A third family: an old prince, his daughter, and the clock they live by.',
  a:'The old prince calls {julie} “Héloïse.” It’s a dig at the letters. Rousseau’s <i>Julie, or the New Heloise</i> was the great romantic novel in letters, and here’s a real Julie writing gushing letters to his daughter. He has read it, or knows enough to be rude about it.',
  q:'{P:marya} doesn’t know that her eyes are beautiful. Who do you know who has no idea?',
  r:'At Bald Hills, {P:marya} gets through her geometry lesson. {julie} writes that {pierre} has inherited everything, and that {P:vasili} hopes to marry {P:marya} to {anatole}.',l:['Chapter 22',''],g:['baldhills']},
 26:{t:'Twenty minutes',b:'{P:andrey} brings his wife home. His father is asleep, and nobody’s allowed to wake him.',
  a:'The song the old man croaks is a joke with a sting. “Malbrook s’en va-t-en guerre” is a French nursery song about a lord who goes off to war. “Dieu sait quand reviendra” means “God knows when he’ll come back.” He’s singing it to his son the day before he leaves.',
  q:'What are you like when you go back to the house you grew up in?',
  r:'{P:andrey} and {lise} arrive at Bald Hills. The women cry and talk. The old prince, being dressed, hears the plan for the war and isn’t impressed.',l:['Chapter 23',''],g:['baldhills']},
 27:{t:'Two o’clock dinner',b:'Father and son argue about Napoleon over the roast. Everyone else stays out of it.',
  a:'{P:andrey} laughs at the family tree in its gold frame, because it’s so exactly like his father to hang it there. His sister doesn’t see anything funny. Then his father walks in, and {P:andrey} has the time of his life. You can laugh at a man and be thrilled to be back at his table.',
  q:'Who could you listen to arguing all night, even when they’re wrong?',
  r:'At dinner the old prince mocks modern generals. {P:andrey} says Bonaparte is a great commander. {lise} sits quietly and is afraid.',l:['Chapter 24',''],g:['baldhills','napoleon']},
 28:{t:'The study door',b:'The end of Part One. {P:andrey} says goodbye three times: to his sister, his father and his wife.',
  a:'“If they kill you it will hurt me, your old father.” For him that’s an outpouring. Then he shouts his son out of the room, and we hear him behind the door, blowing his nose “like pistol shots.” Everything he feels is in the noise.',
  q:'Who in your life says “I love you” in some other way? How do they say it?',
  r:'{P:marya} gives her brother an icon to wear. He admits he isn’t happy. His father says goodbye and shouts at him to go. {lise} faints. End of Part One.',l:['Chapter 25',''],g:['baldhills']},
 29:{t:'Seven hundred miles',b:'Part Two, and the war. We’re in Austria in October with two thousand men who have been up all night cleaning and mending.',
  a:'{P:kutuzov} wants the regiment to look terrible, to show his allies what shape it’s in. The regiment’s commander has kept everyone up all night so it will look perfect. Nobody has told him. Remember this when the shooting starts: one man wants one thing, his orders say another, and two thousand people don’t sleep.',
  q:'When have you worked hard on exactly the wrong thing?',
  r:'A Russian regiment, just arrived in Austria, polishes itself for inspection, then has to change back. {dolokhov} is there, a private in a blue coat, and won’t be shouted at.',l:['Chapter 1',''],g:['calendar']},
 30:{t:'The singers',b:'{P:kutuzov} walks down the line. Behind him, someone’s doing an impression of the general.',
  a:'{timokhin} mentions that in Poland {dolokhov} nearly killed a Jew. That’s the whole sentence. Nobody asks who or why, and the general says one must have pity on a young man in misfortune. He means {dolokhov}. Then the company marches off singing. Tolstoy doesn’t comment. You’re allowed to stop there.',
  q:'The soldiers’ song makes everybody braver than they were a minute ago. What music does that to you?',
  r:'{P:kutuzov} inspects the regiment, greets {timokhin} and warns {dolokhov} to behave. {zherkov} mimics the commander. The men march off singing.',l:['Chapter 2',''],g:['dolokhovs']},
 31:{t:'The unfortunate Mack',b:'{P:kutuzov} is being polite to an Austrian general when a man with a bandaged head walks in.',
  a:'Tolstoy got the date right. {P:kutuzov}’s army reached Braunau on October 23, 1805. In the Russian calendar that’s October 11, the day this part of the book opens. Mack had surrendered at Ulm three days earlier. When he gave himself up to Napoleon he is said to have called himself “the unfortunate General Mack,” which is just what he says here.',
  q:'{zherkov} makes a joke at the worst possible moment. Is {P:andrey} right to be so angry?',
  r:'Mack arrives in person with the news that his army has surrendered. The Russians will have to face Napoleon alone. {P:andrey} turns on {zherkov} for joking about it.',l:['Chapter 3',''],g:['calendar','ulm']}
});
Object.assign(WHODAY,{23:'pierre bezukhov annamikh vasili catiche',24:'annamikh catiche vasili pierre',25:'marya oldprince bourienne julie',26:'andrey lise marya oldprince tikhon bourienne',27:'oldprince andrey marya lise mikhiv',28:'andrey marya oldprince lise bourienne',29:'timokhin dolokhov',30:'kutuzov dolokhov timokhin zherkov nesvitsky andrey',31:'kutuzov andrey mack zherkov nesvitsky'});
addT('pierre',{23:'An hour that lasted two minutes. What passes between them?',24:'By morning other people have plans for him. Does he?',25:'{julie} thinks he’s “a poor sort of fellow.” {P:marya} remembers “an excellent heart.”'});
addT('andrey',{26:'With his father his face comes alive. Who else gets that face?',27:'He says his father is indulging in nonsense, then draws him out for more.',28:'“But if you want to know the truth.” He tells his sister what he hasn’t told {pierre}.',30:'He’s the one who remembers {dolokhov}’s name.',31:'“Either we are officers serving our Tsar and our country,” or we’re lackeys. Hold on to that sentence.'});
addT('women',{24:'Two women wrestle over a man’s will. What would either one get by waiting?',25:'{P:marya} says she’ll marry whomever God sends. Is that faith, or having no choice?',26:'“He is leaving me here, God knows why.” Her husband frowns.',28:'“Not let the wife have him?” The old man laughs. {lise} isn’t in the room.'});
addT('acting',{23:'{P:vasili} crosses himself with one eye on the bed.',24:'“Try to weep,” {annamikh} advises.',26:'Three women cry. Only one of them has no reason to.',28:'“Now go through your performance.” He doesn’t say it. She faints. Was he fair?',30:'{zherkov} does the general better than the general.',31:'{P:kutuzov} listens to his own voice, with pleasure.'});
addT('chance',{24:'A door bangs, a portfolio falls, and a fortune changes hands.',26:'Five hundred thousand men on paper. {P:andrey} says he’s only telling you the plan.',29:'Two thousand men lose a night’s sleep to one unclear order.',31:'Seventy thousand men and a confident letter. It was out of date before it was read.'});
addT('body',{23:'The smile and the arm. That’s the whole relationship.',24:'{P:vasili}’s jaw shakes “as if in an ague.”',25:'{P:marya}’s eyes, her heavy tread, and the red patches on her face. You’ll see all three again.',26:'{lise}’s upper lip comes down before she cries.',28:'The old man’s nose, “like pistol shots.”',31:'Wrinkles run across {P:kutuzov}’s face “like a wave.”'});
addT('servants',{23:'Only the old servant knows what the dying man wants. “Wants to turn on the other side.”',25:'Her companion warns her about the prince’s mood. She has asked her not to.',26:'{tikhon} hands him the wrong waistcoat.',27:'A footman behind every chair.',28:'The house serfs crowd in to say goodbye.'});
addT('napoleon',{25:'“The Corsican monster,” writes {julie}.',27:'“An insignificant little Frenchy,” says one. “A great general,” says the other. They mean the same man.',30:'The soldiers think he might be in the next town.',31:'{P:andrey} wants to beat him, and can’t stand the idea of him being beaten.'});
Object.assign(PIC,{
 benczur:{a:'Gyula Benczúr',t:'Little Girl with a Doll, 1863',s:'se',n:'Painted the year Tolstoy began the novel.'},
 manet:{a:'Édouard Manet',t:'In the Conservatory, 1879',s:'se',l:1,n:'Another conversation among the plants.'},
 munch:{a:'Edvard Munch',t:'Death in the Sickroom, 1893',s:'se',l:1,n:'Everyone is in the room, and everyone is alone.'},
 fragonard:{a:'Jean-Honoré Fragonard',t:'The Love Letter, about 1770',s:'se',n:'Letters are half of this chapter.'},
 pianowoman:{a:'Pierre-Auguste Renoir',t:'Woman at the Piano, 1875–76',s:'se',n:'{P:marya} is practicing when they arrive.'},
 falstaff:{a:'John Gilbert',t:'Sir John Falstaff Reviewing His Ragged Regiment, 1858',s:'se',l:1,n:'Shakespeare’s version of an inspection.'},
 neuville:{a:'Alphonse de Neuville',t:'A Cavalryman, 1884',s:'se'},
 cezanneclock:{a:'Paul Cézanne',t:'The Black Marble Clock, about 1870',s:'se',l:1,n:'Painted without hands.'},
 danceco:{a:'Pierre-Auguste Renoir',t:'Dance in the Country, 1883',s:'se'},
 ekels:{a:'Jan Ekels the Younger',t:'A Man Writing at His Desk, 1784',s:'se',n:'{nikolai} is copying out the first poem he ever wrote.'},
 safemoney:{a:'Victor Dubreuil',t:'Safe Money, 1898',s:'se',n:'Nice clean notes.'},
 schjerfbeck:{a:'Helene Schjerfbeck',t:'The Door, 1884',s:'se'},
 hammershoi:{a:'Vilhelm Hammershøi',t:'Interior, 1898',s:'se',n:'A room where something is being kept from you.'},
 francis:{a:'John F. Francis',t:'Wine, Cheese, and Fruit, 1857',s:'se',l:1,n:'The Rostovs had this for eighty, with turtle soup.'},
 vanitas:{a:'Pieter van der Willigen',t:'Vanitas Still Life, 1670',s:'se',n:'A reminder that you can’t take the paperwork with you.'},
 detaille:{a:'Édouard Detaille',t:'Vive l’Empereur!, 1891',s:'se',l:1,n:'French hussars, painted long after the war.'},
 architect:{a:'Vilhelm Hammershøi',t:'The Architect Thorvald Bindesbøll, 1904',s:'se',l:1,n:'Another architect who isn’t saying much.'},
 barefoot:{a:'Ilya Repin',t:'Leo Tolstoy Barefoot, 1901',s:'se'}
});
Object.assign(WALL,{11:['benczur','bers','tanya'],12:['ntolstoy','foucher'],13:['manet','mirror'],14:['ekels'],15:['catherine','vanitas'],16:['bruges','friedland'],17:['safemoney'],18:['francis','bertin'],19:['detaille'],20:['danceco'],21:['vanitas'],22:['hammershoi'],23:['munch'],24:['munch','schjerfbeck'],25:['volkonsky','silhouette','fragonard','estate'],26:['pianowoman','cezanneclock','frederick'],27:['architect','appiani'],28:['schjerfbeck','estate'],29:['falstaff'],30:['kutuzov','neuville'],31:['kutuzov','friedland']});
Object.assign(FACE,{natasha:[['tanya'],['bers']],nikolai:[['ntolstoy']],sonya:[['foucher','Dark curls and a soft look, a little older than {sonya}.']],vera:[['bers','Elizaveta, the eldest Bers sister, is in this picture. In Tolstoy’s drafts {vera} seems to have been called Liza, like her.']]});
Object.assign(SHOW,{tanya:['tanya','bers','sofya'],calendar:['bruges'],baldhills:['volkonsky','silhouette','estate'],ulm:['kutuzov','friedland'],'lecture-3':['youngwoman','barefoot'],'lecture-4':['volkonsky','silhouette','ntolstoy','bers','sofya'],'lecture-5':['kutuzov','ironcrown']});
Object.assign(PG,{
 tanya:{k:'book',d:11,t:'The girl who became {natasha}',s:'Tolstoy’s sister-in-law was called Tanya Bers. She knew she was in the book.',
  b:[['One part Tanya',`<p>Tanya Bers was the younger sister of Tolstoy’s wife, Sofya, and spent long stretches with them at Yasnaya Polyana while he was writing. He said he took Tanya, mixed her with Sofya, and out came {natasha}. Most of {natasha}’s looks and high spirits are Tanya’s.</p>`],
     ['The doll',`<p>As a child, Tanya had a huge doll that her grandfather gave her. In the book it became Mimi.</p><p data-d="13">The kiss in the conservatory comes from the same source. Tanya had once asked a boy to kiss the doll, and Tolstoy kept the scene almost as it happened.</p>`,11],
     ['A second Salomoni',`<p>{crostov} says {natasha} will be a singer. Tanya had a beautiful voice, and sang for the family and their guests.</p>`,12],
     ['Make it look like her',`<p>Mikhail Bashilov drew the first illustrations for the novel in 1866 and 1867, with Tolstoy closely involved. Tolstoy showed the illustrator photographs of Tanya as a girl, because he wanted {natasha} to look like her.</p><p>You can see a set of Bashilov’s drawings on the Tolstoy Museum’s site, including one of {natasha} and {boris} among the flowers. The titles there cover the whole book, so look at the early ones and stop.</p>`]],
  x:['names','salon'],src:[['Gateway to Russia: the real-life inspiration for Natasha','https://www.gw2ru.com/arts/252694-who-was-the-real-life-inspiration-for-natasha-rostova-in-leo-tolstoys-war-and-peace'],['Mental Floss: the Tolstoy family reunion','https://www.mentalfloss.com/literature/authors/inside-the-tolstoy-family-reunion'],['The Tolstoy Museum: illustrations (spoilers)','http://tolstoy.ru/creativity/fiction/1071/pictures/']]},
 calendar:{k:'history',d:16,t:'Twelve days behind',s:'In 1805 Russia and the rest of Europe didn’t agree what day it was.',
  b:[['Two calendars',`<p>Most of Europe had moved to the calendar we use now. Russia hadn’t. It kept the older Julian one, which in the 1800s ran twelve days behind. When it was August 26 in Moscow, it was September 7 in Paris.</p><p>Tolstoy mostly uses Russian dates.</p>`],
     ['What {pierre} didn’t know',`<p>For two years Napoleon had kept a huge army camped at Boulogne, waiting to cross the Channel. He needed his admiral, Villeneuve, to clear the way. Villeneuve lost his nerve and sailed south to Cádiz.</p><p>On August 27, by the European calendar, Napoleon gave up on England. The camp was broken up and around 150,000 men were sent to the Rhine. The Rostovs’ party is on September 7. So on the day {pierre} explains how the invasion could still work, it has been over for eleven days, and the army is coming the other way.</p>`],
     ['Ask what day it is',`<p>World History Encyclopedia tells a version of what happened next in which the calendars matter. The Tsar had promised that {kutuzov}’s army would reach Bavaria on October 20. The two sides, it says, took that date differently.</p>`,31]],
  x:['road','napoleon'],src:[['Napoleon & Empire: rise of the Empire','https://napoleon-empire.org/en/napoleon-empire-rise.php'],['Wikipedia: Napoleon’s planned invasion of the United Kingdom','https://en.wikipedia.org/wiki/Napoleon%27s_planned_invasion_of_the_United_Kingdom'],['World History Encyclopedia: Ulm campaign','https://www.worldhistory.org/article/2249/ulm-campaign']]},
 baldhills:{k:'place',d:25,t:'Bald Hills',s:'The old prince’s estate is Tolstoy’s own house, with the names changed.',
  b:[['Yasnaya Polyana',`<p>Tolstoy was born at Yasnaya Polyana, a hundred-odd miles south of Moscow, and lived there most of his life. He wrote this novel there. Bald Hills is modeled on it.</p>`],
     ['The first old prince',`<p>The man who built the estate up was Tolstoy’s grandfather, Prince Nikolai Volkonsky, a general in Catherine the Great’s time. In 1799 he retired to the estate and set about building, planting and educating his only child, a daughter named Maria. Change one letter of Volkonsky and you have Bolkonsky.</p><p>Tolstoy was born after he died. But the old man’s portrait hung in the salon, and biographers like to point out that the two had the same eyebrows.</p>`],
     ['His daughter',`<p>Maria Volkonskaya became Tolstoy’s mother. She died before he was two, and he couldn’t remember her face. The museum at Yasnaya Polyana has a silhouette of her, cut in about 1810. Much of what he imagined about her went into {marya}.</p>`]],
  x:['tanya','serfs'],src:[['Yasnaya Polyana museum','https://www.ypmuseum.ru/about?lang=en'],['Yasnaya Polyana: history of the Tolstoy family','https://artsandculture.google.com/story/history-of-the-tolstoy-family/MAVRm-9ITJOWKA'],['Russia Beyond: life at Yasnaya Polyana','https://www.gw2ru.com/mgr/3259-leo-tolstoy-yasnaya-polyana']]},
 ulm:{k:'history',d:31,t:'The trap at Ulm',s:'How Napoleon took an army without much of a battle.',
  b:[['The plan',`<p>The Austrians marched into Bavaria under General Mack and sat down at the fortress of Ulm to wait for the Russians. Mack expected Napoleon to come at him from the west, through the Black Forest.</p>`],
     ['What Napoleon did',`<p>He sent some cavalry through the Black Forest so that Mack would keep looking that way. The rest of his army, about 200,000 men, swung round to the north and came down behind him. Some of them marched twenty miles a day. By October 16 Mack was surrounded, and on October 20, 1805, he surrendered with around 25,000 men.</p>`],
     ['Three days late',`<p>{kutuzov} got to Braunau on October 23 with about 36,000 tired Russians. The army he’d come to help no longer existed. That’s where today’s chapter leaves him.</p>`],
     ['“The unfortunate General Mack”',`<p>That’s how Mack is said to have introduced himself to Napoleon at the surrender. Tolstoy has him say it to {kutuzov} instead, in French. A court-martial later sentenced him to two years in prison.</p>`]],
  x:['calendar','napoleon'],src:[['World History Encyclopedia: Ulm campaign','https://www.worldhistory.org/article/2249/ulm-campaign'],['World History Encyclopedia: Battle of Austerlitz (spoilers)','https://worldhistory.org/article/2253'],['Wikipedia: Battle of Ulm','https://en.wikipedia.org/wiki/Battle_of_Ulm']]}
});
LEC.push(
 {id:'lecture-3',at:17,date:'January 17',t:'Why does he keep mentioning her lip?',pic:'youngwoman',s:'Tolstoy won’t stop telling you about {lise}’s upper lip. He meant to do that.',
  b:[['',`<p>You know {lise} by now, which means you know about her upper lip. It’s too short for her teeth. It has a faint dark down on it. Tolstoy told you on Day 2, and he has kept on telling you. You may have wondered if he’d forgotten that he had already said so.</p><p>He hadn’t.</p>`],
     ['The pest',`<p>His own explanation is on record, more or less. A relative named Bers remembered him explaining how he differed from Pushkin. When Pushkin has a good detail, he drops it in lightly and doesn’t mind if you miss it. Tolstoy pesters you with it until you’ve got it.</p><p>Not everybody liked being pestered. The novelist Turgenev grumbled about this very habit.</p>`],
     ['Seeing through the body',`<p>In 1901 the critic Dmitry Merezhkovsky wrote a study of Tolstoy that people still quote. He called him the “seer of the flesh,” and {lise}’s lip was one of his examples. Other writers tell you what a person is like and then give them a face. Tolstoy gives you the lip, the smile or the way a man takes your hand, over and over, until it does the work of a description. By now you know something about {P:vasili} from how he pulls people’s arms downward. Nobody had to tell you what.</p>`],
     ['What changes',`<p>So the repetition is a kind of measuring stick. If you know the smile by heart, you’ll notice on the day it’s different. {pierre}’s smile made people forgive him on Day 5. {vera}’s, on Day 12, made her less beautiful. Same muscle, opposite effect.</p><p>Pick one person and watch one part of them this week. If you’re following the thread called Small physical things, you’ve been doing it already.</p>`]],
  ask:'What’s one small physical thing about someone here that you’ll never forget?',x:['salon','tanya'],src:[['Merezhkovsky, L. Tolstoy and Dostoevsky, 1901 (spoilers)','https://sourcelibrary.org/book/-merezhkovsky/read?part=4'],['Petre Petrov: How Does the Seer Make Us See? (spoilers)','https://www.aatseel.org/100111/pdf/program/2000/abstracts/abstract-15.html']]},
 {id:'lecture-4',at:24,date:'January 24',t:'Everyone in this book is related to him',pic:'volkonsky',s:'You’re about to meet a third family. One of them hung on Tolstoy’s wall.',
  b:[['',`<p>Tomorrow you go to the country and meet an old prince who lives by the clock. Before you do, it’s worth knowing that Tolstoy had his portrait at home.</p>`],
     ['His mother’s side',`<p>Prince Nikolai Volkonsky was Tolstoy’s grandfather: a general under Catherine the Great, retired to his estate, proud, and strict about his daughter’s education. Tolstoy changed the first letter of the name and hardly anything else about the house.</p><p>The daughter was Tolstoy’s mother, Maria. She died before he was two. He had nothing to remember, so he had to imagine, and he put a good deal of what he imagined into {P:marya}. It may be why he’s so tender with her.</p>`],
     ['His father’s side',`<p>The Rostovs come from the other half of the family. Tolstoy’s father, Nikolai, lent his name and some of his character to {nikolai}. The sister-in-law who sang and kept dolls became {natasha}. Tolstoy’s wife, Sofya, was copying out the pages. She must have recognized people.</p>`],
     ['Does it matter?',`<p>You can enjoy the book without knowing any of this, and it won’t tell you what happens. But it helps explain why the family chapters feel so different from {anna}’s party. At the party he’s looking at a kind of person. In the houses he’s remembering people, or trying hard to.</p><p>Bring your own grandparents along to Bald Hills. It helps.</p>`]],
  ask:'If you put your grandparents in a novel, what would you leave out?',x:['baldhills','tanya'],src:[['Yasnaya Polyana: history of the Tolstoy family','https://artsandculture.google.com/story/history-of-the-tolstoy-family/MAVRm-9ITJOWKA'],['Presidential Library: birth of Leo Tolstoy (spoilers)','https://www.prlib.ru/en/node/1909746'],['Gateway to Russia: Tolstoy and his mother','https://www.gw2ru.com/arts/250913-why-would-leo-tolstoy-often-pray-to-his-late-mother']]},
 {id:'lecture-5',at:31,date:'January 31',t:'So whose war is this?',pic:'kutuzov',s:'You’ve finished the drawing rooms. Here’s how everyone got to Austria.',
  b:[['',`<p>One month down. You’ve read all of Part One and the first three chapters of the war, and you’re allowed to be a little lost. Three days ago you were in a country house a hundred miles from Moscow. Now you’re in Austria, counting boots.</p>`],
     ['How they got here',`<p>All that talk at {anna}’s party was about whether there would be a war. There was. Britain and Russia had signed an alliance in April 1805. Austria joined in August. The plan was to come at Napoleon from several sides at once, and you heard {P:andrey} explain it to his father while the old man hunted for his waistcoat.</p><p>It had one weak point. It took for granted that Napoleon would wait.</p>`],
     ['Twelve days',`<p>He didn’t. He packed up his camp on the Channel and had his army on the Rhine within a month. The Austrians got into position first and the Russians were still walking. By October 20 the Austrian army at Ulm had surrendered. {kutuzov} reached Braunau on the 23rd.</p><p>There’s a detail you couldn’t make up. The Russians were using a calendar twelve days behind Austria’s. One modern account says the two allies had each understood the meeting date in their own way.</p>`],
     ['What to watch for',`<p>Tolstoy had been a soldier, and it shows. He doesn’t start the war with a map. He starts it with a man worrying about his regiment’s greatcoats, and then with a song. For the next few weeks, notice who knows what’s going on. It’s rarely the person in charge, and it’s almost never the person who sounds sure.</p><p>And look back at your month. Thirty-one chapters, and nobody has fired a shot.</p>`]],
  ask:'Which of these people would you most like to have dinner with, and who would you never invite?',x:['ulm','calendar'],src:[['World History Encyclopedia: Ulm campaign','https://www.worldhistory.org/article/2249/ulm-campaign'],['Britannica, 1911: Napoleonic Campaigns','https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Napoleonic_Campaigns']]}
);
LEC[0].src=PG.road.src.concat(PG.enghien.src).slice(0,5);LEC[1].src=PG.salon.src.concat(PG.dolokhovs.src).slice(0,4);

/* illustrations of the novel itself, from Wikimedia Commons */
Object.assign(PIC,{
 bem:{a:'Elisabeth Boehm',t:'Natasha, from a set of postcards of Tolstoy’s characters, 1914',s:'cm',n:'A Russian artist’s idea of {natasha}, singing.'},
 zadig:{a:'Bertrand Zadig',t:'Natasha Rostova, woodcut, 1926',s:'cm',p:1},
 plaque:{a:'Vladimir OKC, photographer',t:'A plaque on a Moscow mansion, 2010',s:'cm',l:1,n:'It says that this house was the model for the Rostovs’ in <i>War and Peace</i>.'},
 draft9:{a:'Leo Tolstoy',t:'The ninth draft of the opening, 1864',s:'cm',p:1,n:'Scholars have counted fifteen different beginnings.'},
 first1868:{a:'State Historical Museum, Moscow',t:'Title page of the fourth volume, Moscow, 1868',s:'cm',p:1,n:'The novel came out in six volumes.'}
});
FACE.natasha=[['bem'],['tanya'],['bers'],['zadig']];
WALL[10]=['kremlin','plaque','bertin'];WALL[11]=['benczur','bem','bers','tanya'];WALL[20]=['danceco','bem'];
SHOW.began=['study','draft9','year1805','first1868','vaults','sofya','officer'];SHOW['lecture-2']=['study','draft9','vaults'];SHOW.tanya=['tanya','bem','bers','sofya'];

/* February: days 32 to 59, people, threads, pictures, pages, lectures */
[['cannon','<path d="M4 20l27-9 5 11-26 9z"/><circle cx="21" cy="33" r="9" class="ln"/><path d="M21 24v18M12 33h18" class="ln thin"/><path d="M30 31l13 10" class="ln"/><circle cx="4.500" cy="25" r="2.600"/>'],
 ['coin','<circle cx="24" cy="24" r="18" class="ln"/><circle cx="24" cy="24" r="12.500"/><path d="M17 29l-1.500-9 4.500 3.500 4-7 4 7 4.500-3.500-1.500 9z" class="hole"/>'],
 ['quotes','<path d="M7 30c0-11 4-18 13-21l2 4.500c-5 2-7 5-7 9.500h6v14H7zM27 30c0-11 4-18 13-21l2 4.500c-5 2-7 5-7 9.500h6v14H27z"/>'],
 ['crown','<path d="M5 35V14l10 9 9-15 9 15 10-9v21zM5 39h38v4.500H5z"/>'],
 ['shovel','<path d="M31 5l4 3-16 21-4-3z"/><path d="M14 25l10 8-7 9c-4 4-11 3-14 0 0-5 3-11 11-17z"/><path d="M27 3l11 8.500" class="ln"/>'],
 ['horse','<path d="M13 44c0-10 4-14 4-20l-8 4-4-6 12-12 3-6 4 5c11 2 15 12 15 23v12z"/><circle cx="20" cy="15.500" r="1.700" class="hole"/>'],
 ['cup','<path d="M7 17h26v13c0 6-6 10-13 10S7 36 7 30z"/><path d="M33 20h4c4 0 6 2 6 5s-3 6-8 6h-2" class="ln"/><path d="M14 12c-2-3 2-5 0-8M21 12c-2-3 2-5 0-8M28 12c-2-3 2-5 0-8" class="ln thin"/><path d="M4 43h32" class="ln"/>'],
 ['plume','<path d="M23 45C21 31 12 27 12 16 12 8 18 3 25 3c9 0 13 8 9 15-3 7-7 11-7 27z"/><path d="M25 40c0-13 3-21 4-31" class="hole" style="fill:none;stroke:var(--ibg,var(--wall));stroke-width:1.800"/>'],
 ['hankie','<path d="M9 7c9 3 21 3 30 0-2 9 0 17 2 23-6 2-9 9-17 9S12 34 7 32c3-8 4-16 2-25z"/><path d="M16 14c2 6 2 12 0 19M32 13c-2 6-2 13 0 19" class="hole" style="fill:none;stroke:var(--ibg,var(--wall));stroke-width:1.800"/>']
].forEach(([k,v])=>ICON[k]=`<g transform="scale(2)" class="g2">${v}</g>`);
/* one spelling everywhere we could check; null where that edition's spelling isn't confirmed */
const nm=(a,b,sure)=>[a,sure?b:null,b,b,b,sure?b:null,sure?b:null,a];
Object.assign(P,{
  denisov:{ic:'horse',ob:'Bedouin, his black horse',d:32,met:32,ru:'Василий Дмитриевич Денисов',say:'deh-NEE-soff',n:nm('Denísov','Denisov',1),f:nm('Vasíli (Váska) Denísov','Vasily (Vaska) Denisov'),al:[['Vaska','what everyone calls him']],ro:'{nikolai}’s captain, who can’t say his r’s',
    so:[[32,'He loses at cards all night, shouts at everybody, and writes to a woman that we’re nothing until we fall in love.'],[33,'He listens to the argument and chews his mustache. Then he shouts that the old captain is right.'],[35,'He threatens a bridge full of infantry with his saber. He has shaved, brushed his teeth and put on scent, because he’s going into battle.'],[36,'He tells {nikolai} that a charge is pleasant work, and that this, standing there being shot at, is the nasty kind.'],[47,'He gives the order to charge.'],[59,'Promoted to major. He’s the only one who laughs at {nikolai} for being in love with the Tsar.']],
    ti:[['nikolai','shares his quarters with him']],pg:1},
  telyanin:{ic:'coin',ob:'A new gold coin',d:32,met:32,ru:'Телянин',say:'teh-LYAH-nin',n:nm('Telyánin','Telyanin'),f:nm('Lieutenant Telyánin','Lieutenant Telyanin'),al:[],ro:'A lieutenant nobody likes, and nobody can say why',
    so:[[32,'He never looks anyone in the eye. He takes {denisov}’s purse, denies it, and cries that he has an old father and mother.'],[33,'He reports himself sick and is to be struck off the list.']],ti:[['nikolai','sold him a lame horse']]},
  lavrushka:{ic:'cup',ob:'The coffee he brings',d:32,met:32,ru:'Лаврушка',say:'lah-VROOSH-kah',n:nm('Lavrúshka','Lavrushka'),f:nm('Lavrúshka','Lavrushka'),al:[],ro:'{denisov}’s orderly, known to the whole regiment for a rogue',
    so:[[32,'He can tell how the cards went by what time his master comes home. When the purse goes missing, he’s the one who gets slammed into the wall.']],ti:[['denisov','his master']]},
  kirsten:{ic:'moustache',ob:'His enormous mustache',d:33,met:33,ru:'Кирстен',say:'KEER-sten',n:nm('Kírsten','Kirsten'),f:nm('Staff Captain Kírsten','Staff Captain Kirsten'),al:[],ro:'An old staff captain, twice demoted for dueling',
    so:[[33,'He tells {nikolai} that the honor of the regiment matters more than being right.'],[59,'He takes his glass out to the soldiers’ fires and drinks to the Tsar in his shirtsleeves.']],ti:[['nikolai','same squadron'],['denisov','same squadron']]},
  bogdanich:{ic:'star',ob:'The ribbon he might get for the bridge',d:33,met:36,ru:'Карл Богданыч Шуберт',say:'bog-DAH-nitch',n:nm('Bogdánich','Bogdanich'),f:nm('Karl Bogdánich Schubert','Karl Bogdanich Schubert'),al:[],ro:'The hussars’ colonel, a German who does exactly what he’s told',
    so:[[33,'He told {nikolai} he was lying about the theft, to keep it quiet. {nikolai} told him he was lying too.'],[36,'He burns the bridge under fire and happily reports only three men hit. {nikolai} is sure he was testing him.'],[47,'He argues with a general about who’s in charge until the French are nearly on top of them.']],ti:[['nikolai','thinks of him as an enemy']]},
  bilibin:{ic:'quotes',ob:'A witticism, ready to go',d:38,met:38,ru:'Билибин',say:'bee-LEE-bin',n:nm('Bilíbin','Bilibin',1),f:nm('Bilíbin','Bilibin',1),al:[],ro:'A Russian diplomat at the Austrian court, thirty-five and very funny',
    so:[[38,'He tells {P:andrey} that his victory isn’t much of one, and that Vienna has fallen. He looks at his fingernails while he does it.'],[39,'He has a set of friends he calls “ours,” and a clown for them to laugh at.'],[40,'He tells the story of the bridge, enjoys his own punch line, and advises {P:andrey} to stay safe.'],[58,'He isn’t here, but his latest joke is. It’s about how to address Napoleon.']],ti:[['andrey','old acquaintance'],['ippolit','colleague and entertainment']],pg:1},
  francis:{ic:'crown',ob:'The crown of Austria',d:38,met:40,real:1,ru:'Император Франц',say:'',n:nm('Francis','Francis',1),f:nm('The Emperor Francis','The Emperor Francis',1),al:[],ro:'Emperor of Austria. A real person',
    so:[[40,'He asks what o’clock it was, twice, and doesn’t listen to the answer.'],[57,'He rides beside {tsar} at the review. {nikolai} only has eyes for the other one.']],ti:[['tsar','ally']]},
  bagration:{ic:'saber',ob:'An old-fashioned saber',d:36,met:41,real:1,ru:'Пётр Иванович Багратион',say:'bah-grah-tee-OHN',n:nm('Bagratión','Bagration',1),f:nm('Prince Pyotr Bagratión','Prince Pyotr Bagration'),al:[],ro:'Commander of the rearguard. A real person',
    so:[[41,'{P:kutuzov} blesses him, crying, and would be glad to see a tenth of his men again.'],[43,'He tells {P:andrey} he may stay with him or ride with the rearguard, whichever he likes.'],[45,'He says “Very good!” to everything he’s told. He gives almost no orders, and everyone feels better for having seen him.'],[46,'His sleepy look goes. He gets off his horse and walks at the front of the attack.'],[49,'He asks {tushin} about the lost guns, frowning at the people who are laughing.']],ti:[['kutuzov','his commander'],['andrey','lets him ride along']],pg:1},
  tushin:{ic:'cannon',ob:'One of his four guns',d:43,met:43,ru:'Тушин',say:'TOO-shin',n:nm('Túshin','Tushin',1),f:nm('Captain Túshin','Captain Tushin',1),al:[],ro:'A small, shy artillery captain',
    so:[[43,'He’s caught in a tent without his boots and tries to make a joke of it. He has large, kind, clever eyes.'],[44,'{P:andrey} overhears him wondering what comes after death.'],[45,'He sets fire to the village because it seems like a good idea. Then everyone forgets about him.'],[48,'He holds the center with four guns and no protection, smoking his pipe and talking to a cannon called Matvevna.'],[49,'He takes the hurt {nikolai} onto a gun. Asked why he lost two others, he can’t defend himself. {P:andrey} does it for him.']],ti:[['andrey','spoke up for him'],['nikolai','gave him a ride']],pg:1},
  murat:{ic:'hankie',ob:'The white handkerchief he waved on the bridge',d:38,met:40,real:1,ru:'Мюрат',say:'mew-RAH',n:nm('Murat','Murat',1),f:nm('Prince Joachim Murat','Prince Joachim Murat',1),al:[],ro:'Napoleon’s cavalry commander, and his brother-in-law. A real person',
    so:[[40,'He talks his way across a mined bridge, in a cloak and ostrich plumes.'],[42,'He tries the same trick again and is fooled by it himself. Napoleon writes to him.'],[45,'He attacks at once, humiliated, before Napoleon can get there.']],ti:[]},
  weyrother:{ic:'scroll',ob:'A very detailed plan',d:41,met:58,real:1,ru:'Вейротер',say:'VY-roe-ter',n:nm('Weyrother','Weyrother'),f:nm('General Weyrother','General Weyrother'),al:[],ro:'The Austrian general who plans the battles. A real person',
    so:[[41,'He takes over from General Schmidt, who was killed near Krems.'],[58,'He knows every inch of the ground, and everyone young admires his plan.']],ti:[]},
  alpatych:{ic:'shovel',ob:'The snow he has to put back',d:52,met:52,ru:'Алпатыч',say:'al-PAH-titch',n:nm('Alpátych','Alpatych'),f:nm('Alpátych','Alpatych'),al:[],ro:'The overseer at Bald Hills, who has grown to look like his master',
    so:[[52,'He has the road cleared for {P:vasili}, dodges the old prince’s stick, and then begs his pardon.']],ti:[['oldprince','his master']]},
  konstantin:{ic:'boot',ob:'Boots, all in step',d:56,met:57,real:1,ru:'Константин Павлович',say:'kon-stan-TEEN',n:nm('the Grand Duke','the Grand Duke'),f:nm('Grand Duke Constantine Pávlovich','Grand Duke Konstantin Pavlovich'),al:[['the Tsarevich','his title as heir']],ro:'The Tsar’s brother and heir. He commands the Guards. A real person',
    so:[[56,'He shouted at {berg} about a parade movement. {berg} is proud of it.']],ti:[['tsar','brother']]},
  tsar:{ic:'plume',ob:'White plumes, getting smaller',d:57,met:57,real:1,ru:'Император Александр I',say:'',n:nm('Alexander','Alexander',1),f:nm('Emperor Alexander I','Emperor Alexander I',1),al:[['the Tsar','most of the time'],['our Sovereign','in {nikolai}’s toast']],ro:'Emperor of Russia, twenty-seven years old. A real person',
    so:[[57,'He rides down the line and eighty thousand men roar. {nikolai} wants to die for him.'],[58,'He holds a council of war and sides with the young.'],[59,'He looks at a dying soldier through a gold eyeglass, and his eyes fill with tears.']],ti:[['konstantin','brother'],['francis','ally']]},
  dolgorukov:{ic:'laugh',ob:'A good story about a handkerchief',d:58,met:58,real:1,ru:'Князь Долгоруков',say:'dol-go-ROO-koff',pre:'Prince ',n:nm('Dolgorúkov','Dolgorukov'),f:nm('Prince Dolgorúkov','Prince Dolgorukov'),al:[],ro:'One of the Tsar’s young advisers, all for attacking. A real person',
    so:[[58,'He’s so pleased with the coming battle that he talks as if it’s been won. He forgets to help {boris}.']],ti:[['andrey','friend']]},
  czartoryski:{ic:'door',ob:'The door he comes out of',d:58,met:58,real:1,ru:'Адам Чарторыйский',say:'char-to-RIS-kee',pre:'Prince ',n:nm('Czartorýski','Czartoryski'),f:nm('Prince Adam Czartorýski','Prince Adam Czartoryski'),al:[],ro:'Minister of Foreign Affairs. A real person',
    so:[[58,'He walks straight at {P:andrey} in a corridor and waits for him to step aside. {P:andrey} doesn’t.'],[59,'The Tsar tells him, in French, what a terrible thing war is.']],ti:[['tsar','friend and minister']]}
});
const more=(id,a)=>P[id].so.push(...a);
more('nikolai',[[32,'He works out who stole the purse, follows him, and gets it back. Then he throws him the money.'],[33,'He was right, and it doesn’t help. He won’t apologize.'],[36,'He stands on a burning bridge with nothing to do. He thinks he’s a coward, and that everyone saw.'],[47,'In his first charge his horse is killed. He throws his pistol at a Frenchman and runs.'],[49,'He lies by a fire with a hurt arm and thinks about home. “And why did I come here?”'],[55,'His letter reaches Moscow. He’s an officer now, and slightly wounded.'],[56,'Telling {boris} about the battle, he makes it better than it was. He quarrels with {P:andrey}, and would like him for a friend.'],[57,'He sees the Tsar and falls in love.'],[59,'He misses the fight at Wischau. The Tsar looks at him for two seconds, and it’s the best day of his life.']]);
more('andrey',[[37,'He gallops through the night with news of a victory. The Minister of War goes on reading.'],[38,'He stays with {bilibin}, hears that Vienna has fallen, and dreams about the battle.'],[39,'He finds that {P:ippolit}, who once almost made him jealous, is everyone’s clown.'],[40,'He gets a medal, hears that the army is trapped, and is pleased. This could be his chance.'],[41,'He saves a doctor’s wife from a drunk officer and is ashamed of the whole scene.'],[43,'He gets permission to join {bagration}. He likes {tushin} at once.'],[45,'He watches {bagration} closely and finds that he isn’t really giving orders.'],[46,'He walks toward the French and is happy.'],[48,'He’s afraid, notices it, and stays to help move the guns.'],[49,'He tells {bagration} that they owe the day to {tushin}. Then he walks out, feeling sad.'],[56,'He catches {nikolai} telling war stories, and won’t be insulted.'],[58,'He takes {boris} to meet the people who count.']]);
more('nesvitsky',[[34,'He hands round pies on a hilltop and makes jokes about nuns.'],[35,'The crowd pins him to the railings of the bridge. All he can do is smile.'],[36,'“If I were Tsar I would never go to war,” he says, watching the hussars get hit.'],[41,'He isn’t laughing anymore. “I was wrong to laugh at Mack.”'],[58,'He’s back on a bed in headquarters, laughing.']]);
more('zherkov',[[33,'Sent back to his regiment. He congratulated the wrong Austrian.'],[36,'He carries orders and jokes about medals while men are being shot.'],[45,'He tells the accountant that a cannonball is a French pancake.'],[47,'He’s sent with an order that could save the left wing. He loses his nerve, and doesn’t deliver it.'],[49,'He describes an attack he didn’t see.']]);
more('kutuzov',[[37,'After two weeks of retreating he turns and beats a French division near Krems.'],[41,'He cries as he sends {bagration} off. Five minutes later he’s asking {P:andrey} about ladies they both know.'],[42,'He accepts a truce he doesn’t mean and uses it to get his army away.'],[58,'He’s against attacking. Nobody is asking him now.']]);
more('dolokhov',[[43,'He argues with a French grenadier, in French, across the lines.'],[48,'He captures an officer, gets a bayonet wound, and asks the commander three times to remember it.']]);
more('timokhin',[[48,'He charges with only a sword, drunk and yelling. The French drop their muskets and run.']]);
more('ippolit',[[39,'He talks politics in Brünn, and the others sit back to enjoy it. He laughs loudest.']]);
more('pierre',[[50,'Rich, flattered, and never alone. He leans over to look at a snuffbox, and feels that {P:elen} has to be his wife.'],[51,'He can’t propose and he can’t leave. {P:vasili} walks in and congratulates him. Six weeks later he’s married.']]);
more('elen',[[50,'She turns round and smiles, very close to him.'],[51,'She never says anything stupid, because she hardly says anything. She tells {pierre} to take his glasses off.']]);
more('vasili',[[50,'He takes charge of {pierre}, gets him a court title, and keeps a few thousand rubles.'],[51,'He gets tired of waiting for a proposal and blesses the couple anyway.'],[52,'One child settled. He takes {anatole} to Bald Hills to meet an heiress.'],[54,'Turned down, he asks {marya} to say “perhaps.”']]);
more('anna',[[50,'Her second party. This time everything {pierre} says is charming.'],[51,'She congratulates {P:elen}’s mother before anything has happened.']]);
more('aunt',[[50,'She hands {pierre} a snuffbox at just the wrong moment.']]);
more('catiche',[[50,'She apologizes to {pierre}, gets thirty thousand rubles, and starts knitting him a scarf.']]);
more('annamikh',[[55,'She prepares {crostova} for a letter all through dinner, and comes out of the bedroom like a surgeon after an operation.']]);
more('crostova',[[55,'She kisses the letter and the snuffbox with {nikolai}’s picture on it, and can’t believe that he’s a grown man.']]);
more('crostov',[[55,'He reads the letter behind a closed door, sobbing and laughing.']]);
more('natasha',[[55,'She guesses the secret at dinner, promises not to tell, and tells {sonya} at once. She can’t remember {boris}’s face.']]);
more('sonya',[[55,'She says that she’ll love {nikolai} as long as she lives, whatever happens.']]);
more('petya',[[55,'He says he would have killed more Frenchmen. He’s nine.']]);
more('vera',[[55,'“One should be glad and not cry,” she tells her mother. She’s right, and they all glare at her.']]);
more('boris',[[56,'He has marched from Russia in clean boots, making useful friends.'],[58,'He sees that there are two chains of command, and decides which one to follow.']]);
more('berg',[[56,'He’s a captain already. He tells how the Grand Duke shouted at him and he stood there and said nothing.']]);
more('marya',[[52,'They do her hair, and it’s worse. She prays not to want what she wants.'],[53,'{anatole} is so handsome that she can’t look at him.'],[54,'She finds him with {bourienne}, says no, and tells {bourienne} that she’ll arrange her marriage.']]);
more('oldprince',[[52,'He has the snow shoveled back onto the road.'],[53,'He makes his daughter cry in front of the guests. He can’t imagine living without her.'],[54,'He gives her complete freedom to choose, and tells her what the man is like.']]);
more('lise',[[52,'She has lost her looks, and lives in fear of the old prince. She means well about the hair.'],[53,'Visitors from Petersburg. For one evening she’s herself again.']]);
more('bourienne',[[52,'She adds a ribbon.'],[53,'She has a whole romance worked out, with a weeping mother in it. All she needed was a prince.'],[54,'{marya} walks in on her with {anatole}. She screams and runs.']]);
more('anatole',[[52,'He thinks of life as one long entertainment that somebody else has to arrange.'],[53,'He says almost nothing, very handsomely, and finds {bourienne}’s foot under the clavichord.'],[54,'Caught in the conservatory, he bows to {marya} and smiles, as if she’ll see the joke.']]);
more('tikhon',[[52,'He can tell the old prince’s mood from his footsteps.'],[54,'He answers what his master is thinking, as well as what he says.']]);
P.ippolit.met=Math.min(P.ippolit.met||39,39);

Object.assign(DAY,{
 32:{t:'The purse',b:'The hussars’ camp. {nikolai} has a new friend, a lame horse, and a lieutenant he can’t stand.',
  a:'Look at how politely {nikolai} goes about it. He rides two miles, sits down at the next table, and lets {telyanin} finish his lunch. Then he wins, and throws the money back at the thief. Nothing about it feels like winning.',
  q:'He catches him, and then lets him keep the money. Why?',
  r:'{nikolai} shares quarters with {denisov}, who loses at cards and can’t say his r’s. {denisov}’s purse disappears. {nikolai} follows {telyanin} to an inn, sees a new gold coin, and gets him to confess.',l:['Chapter 4',''],g:['hussar','missingr']},
 33:{t:'The honor of the regiment',b:'{nikolai} was right about the theft. So why is everyone upset with him?',
  a:'Two ideas of honor meet in this room. {nikolai} thinks it means telling the truth. {kirsten}, who has been demoted twice for dueling, thinks it means not shaming the regiment in front of people. {nikolai} half agrees with him, and still can’t say he’s sorry.',
  q:'A friend tells the truth at the worst moment and embarrasses everyone. Whose side are you on?',
  r:'{nikolai} named the thief in front of other officers, and the colonel called him a liar. His friends ask him to apologize for the regiment’s sake. He can’t. Then the news comes that Mack has surrendered, and they’re ordered to advance.',l:['Chapter 5',''],g:['hussar']},
 34:{t:'To pass the time',b:'A short one with a view. The army crosses a river on a rainy day.',
  a:'The first Russian shot we see is fired “to pass the time.” It falls short. Everyone cheers up, and the sun comes out. Tolstoy lets the day be beautiful and the men be happy, and he doesn’t argue with them.',
  q:'When have you enjoyed something that you suspected you shouldn’t?',
  r:'The Russians are retreating across the river Enns. {nesvitsky} hands round pies on a hilltop and jokes about a convent. The French open fire, and a Russian gun answers.',l:['Chapter 6',''],g:['retreat']},
 35:{t:'Crossing the bridge',b:'{nesvitsky} is stuck. So is everyone else.',
  a:'Soldiers go by in waves, and each one gets a line: somebody’s ham, somebody’s leg bands, a boy who’s proud of how scared he was. {nesvitsky} never does find out “who had been struck on the teeth, or what the ham had to do with it.” Neither will you. That’s what being in a crowd is like.',
  q:'Which passing stranger would you have followed off the bridge, to hear the rest?',
  r:'{nesvitsky} is pinned to the railings by the crowd. A German family goes past with a cow. A cannonball lands in the water. {denisov} arrives shouting, shaved and scented for battle, and gets his squadron across.',l:['Chapter 7',''],g:['retreat']},
 36:{t:'Under fire',b:'A long one. {nikolai} gets what he came for.',
  a:'{nikolai} is on the burning bridge with nothing to do. He didn’t bring any straw. The man next to him falls, and {nikolai} looks at the sky and wants to be anywhere else. Afterward he’s certain that everybody saw what a coward he is. Nobody noticed. They’d all felt it once themselves.',
  q:'The colonel reports one man killed “with ringing distinctness,” and a smile. What do you make of him?',
  r:'The hussars are sent back to burn the bridge while the French shoot at them. {nikolai} thinks the colonel is testing him. Three men are hit. He looks at the sky and prays, and decides that he’s a coward.',l:['Chapter 8',''],g:['retreat','hussar']},
 37:{t:'Good news',b:'The Russians win one. {P:andrey} is sent to tell the Austrian court.',
  a:'He has galloped all night, rehearsing what he’ll say to the emperor. The Minister of War goes on reading for two or three minutes without looking up. Nothing has happened to the victory. But by the time {P:andrey} leaves the palace it feels like “the memory of a remote event long past.”',
  q:'When did you last carry good news to someone who didn’t much care?',
  r:'Retreating along the Danube, {P:kutuzov} turns and beats a French division near Krems. {P:andrey}, grazed by a bullet, takes the news to the Austrian court at Brünn. The Minister of War is polite, and mostly upset about a dead general.',l:['Chapter 9',''],g:['krems','retreat']},
 38:{t:'Where’s the victory?',b:'{P:andrey} stays with a diplomat who gets his jokes ready in advance.',
  a:'{bilibin} is {anna}’s party all over again, except that he’s clever and he knows it. He’s also right. Vienna has fallen, and nobody at this court is going to ring bells for a small Russian success. {P:andrey} only gets his victory back once he’s asleep.',
  q:'{bilibin} is interested in “How?” and never in “What for?” Do you know anyone like that?',
  r:'{P:andrey} stays with his friend {bilibin} in Brünn and learns that the French are in Vienna. Next to that, his news doesn’t count for much. He dreams about the battle and wakes up happy.',l:['Chapter 10',''],g:['krems','retreat']},
 39:{t:'Ours',b:'Short today. Breakfast with the young diplomats, and a face from the first party.',
  a:'On Day 6, {P:ippolit} was slow to let go of {lise}’s shawl, and {P:andrey} was cold with him. Here he’s the entertainment. They wind him up, ask him about politics, and sit back. “He was evidently distressed, and breathed painfully.” Nobody stops.',
  q:'Is {P:ippolit} in on the joke?',
  r:'At {bilibin}’s, a set of young diplomats jokes about women and careers. {P:ippolit} is their clown. {P:andrey} leaves for his audience with the emperor.',l:['Chapter 11',''],g:['french']},
 40:{t:'Macked',b:'An emperor with nothing to say, and a bridge captured by three men with handkerchiefs.',
  a:'The bridge at Vienna really was taken like that, on November 13, 1805. {P:andrey} hears about it and thinks two things at once: the army is lost, and this could be his chance. Tolstoy doesn’t hide the second thought. “This news grieved him and yet he was pleased.”',
  q:'{bilibin} tells him that his duty is “to take care of yourself.” Is that such bad advice?',
  r:'The Emperor {francis} asks what time things happened and doesn’t listen to the answers. The court celebrates after all. Then everyone starts packing: the French have bluffed their way over the bridge at Vienna. {P:andrey} leaves that night to rejoin the army.',l:['Chapter 12',''],g:['vbridge','ulm']},
 41:{t:'The doctor’s wife',b:'{P:andrey} rides back to save the army, and can hardly get past its luggage.',
  a:'He does one useful thing today. He makes a drunk officer let a frightened woman’s cart go by. Then he gallops off, disgusted, because it was nearly ridiculous. He’d rather die well than look silly. Now compare {P:kutuzov}, a few pages later, who cries in front of everybody and doesn’t mind at all.',
  q:'Why does helping her embarrass him?',
  r:'{P:andrey} finds the army in a muddy panic, and faces down an officer to help a doctor’s wife. {P:kutuzov} sends {bagration} with a small force to hold off the French, and doesn’t expect to see many of them again.',l:['Chapter 13',''],g:['retreat']},
 42:{t:'A freak of fate',b:'Four thousand men have to stop an army. It can’t be done. Then the French get too clever.',
  a:'Napoleon’s letter is real, nearly word for word. So on one side there’s a genius, up at eight in the morning, seeing through everything. On the other there are four thousand hungry men who got to cook their porridge because somebody made a mistake.',
  q:'Murat gets caught by his own trick. Where have you seen that happen?',
  r:'{P:kutuzov} sends {bagration} across the hills to block the French. {murat} thinks he’s facing the whole Russian army, and offers a truce. {P:kutuzov} accepts it and uses the time to get away. Napoleon sees the trick and orders an attack.',l:['Chapter 14',''],g:['schon','vbridge']},
 43:{t:'A man without his boots',b:'{P:andrey} rides along the line on the last quiet afternoon.',
  a:'Did you notice? The closer he gets to the French, the calmer everyone is. At the very front the two armies are laughing at the same soldier’s nonsense French, and “the only thing left to do seemed to be to unload the muskets” and go home. “But the guns remained loaded.”',
  q:'What would it have taken for them all to go home?',
  r:'{P:andrey} joins {bagration} and rides round the position. He meets {tushin}, an artillery captain caught in his socks. He passes a soldier being flogged for stealing, and {dolokhov} arguing with a French grenadier.',l:['Chapter 15',''],g:['schon','artillery']},
 44:{t:'What’s beyond',b:'{P:andrey} draws a plan of the battle. Behind him, some officers are talking about death.',
  a:'{P:andrey} imagines the battle like a man who has read a lot of history. The voice in the shed is asking where the soul goes. It’s the captain without his boots. A cannonball arrives before {tushin} can finish his sentence, and we never hear the end of it.',
  q:'{tushin} says that if we knew what comes after death, nobody would be afraid of it. Is he right?',
  r:'From {tushin}’s battery {P:andrey} sketches the position and thinks up two suggestions. He overhears {tushin} talking about the soul. The first shot lands next to the shed.',l:['Chapter 16',''],g:['schon','artillery']},
 45:{t:'Very good!',b:'The battle begins. {P:andrey} watches a famous general at work.',
  a:'An accountant has come along to see what a battle is like, and he’s the only person who asks the obvious question: “So that’s what they hit with?” Meanwhile {P:andrey} makes a discovery. {bagration} isn’t really giving orders. He says “Very good!” to whatever has happened, and it helps.',
  q:'Who do you know who makes people calmer just by turning up?',
  r:'The French attack. {bagration} rides to {tushin}’s battery, sleepy-eyed, and approves of everything. {tushin} has decided on his own to set fire to the village. {bagration} rides on, and everyone forgets about {tushin}.',l:['Chapter 17',''],g:['schon','artillery']},
 46:{t:'Left, left, left',b:'Two battalions march past in step. Read this one out loud if you can.',
  a:'Tolstoy writes the whole march to one beat. A cannonball drops into the column in time with it. The men step around something, close up, and catch the rhythm again. The officer who was so happy to be marching well goes down at the first volley. {P:andrey}, walking toward the same guns, “experienced great happiness.”',
  q:'He’s happy, walking into gunfire. Does that make sense to you?',
  r:'Smoke, wounded men, and a colonel who can’t say what has happened to his own regiment. Two fresh battalions march in. {bagration} gets off his horse and leads them at the French on foot.',l:['Chapter 18',''],g:['schon','artillery']},
 47:{t:'Me whom everyone is so fond of?',b:'On the left, two commanders are having an argument. {nikolai} gets his cavalry charge.',
  a:'“Can they be coming at me? And why? To kill me? Me whom everyone is so fond of?” {nikolai} has dreamed of meeting the French. He throws his pistol at the first one and runs like a hare. Remember how this happened. You may hear it told differently.',
  q:'Why can’t he believe that they want to kill him?',
  r:'The general and the colonel argue while the French close in. The hussars charge. {nikolai}’s horse is shot under him. Alone in a field, with one arm useless, he runs for the bushes and makes it.',l:['Chapter 19',''],g:['schon','hussar']},
 48:{t:'Matvevna',b:'{tushin} and his four guns. Nobody has told them to stop.',
  a:'{tushin} isn’t brave the way {P:andrey} wants to be brave. He’s busy. He talks to a gun he has named Matvevna and imagines the French cannons are somebody smoking a pipe. He’s lost more than a third of his men, and it hasn’t crossed his mind that he could die.',
  q:'When were you last so busy that you forgot to be afraid?',
  r:'{timokhin}’s company stops a panic on the left, and {dolokhov} makes sure that people noticed him. In the center {tushin}’s battery fights on alone. {P:andrey} brings the order to retreat, and stays to help move the guns.',l:['Chapter 20',''],g:['schon','artillery']},
 49:{t:'“Nobody wants me!”',b:'The night after the battle. The end of Part Two.',
  a:'In the hut, the men who got it wrong are telling it right, and half believing it. The man who saved them trips over a captured flag and can’t say a word for himself. Outside in the snow {nikolai} lies by a fire, thinking about his sleigh and his mother. “And why did I come here?”',
  q:'{tushin} doesn’t say that he had no support, because it would get someone else into trouble. Good, or foolish?',
  r:'{tushin} gives the hurt {nikolai} a seat on a gun. In a hut, officers describe the battle the way they wish it had gone. {bagration} asks {tushin} about two lost guns. {P:andrey} says that they owe the day to him, and walks out.',l:['Chapter 21',''],g:['schon']},
 50:{t:'The snuffbox',b:'A long one. Part Three. In Petersburg, {pierre} is suddenly the most interesting man in the room.',
  a:'Nobody sets out to trick {pierre}. They all just happen to agree. {P:vasili} pockets a few thousand rubles along the way and calls it settling accounts. And {pierre}, who wandered through {anna}’s first party saying the wrong thing, has begun to believe that he really is exceptionally kind and clever.',
  q:'{pierre} knows there’s “something wrong” in what he feels for her. Why doesn’t knowing help?',
  r:'{pierre} is rich, and everyone adores him. {P:vasili} takes him to Petersburg and puts him up. At {anna}’s party he’s sat in a corner with {P:elen}. A snuffbox is passed, she leans over, and he feels that she has to be his wife.',l:['Chapter 1',''],g:['snuffbox','illegit']},
 51:{t:'Something is always said',b:'Another long one. {P:vasili} is tired of waiting for {pierre} to propose.',
  a:'Count the people who get {pierre} engaged. {anna} arranged the chairs. A dinner party pretends not to look. {P:vasili} congratulates him on something he hasn’t done. {pierre} never asks her. When it’s over he can’t remember what people say at such moments, so he says “I love you,” in French.',
  q:'Has a group of people ever decided something for you?',
  r:'For six weeks {pierre} can’t bring himself to propose, or to leave. On {P:elen}’s name day the guests go home and the two of them are left alone. {P:vasili} walks in and gives them his blessing. Six weeks later they’re married.',l:['Chapter 2',''],g:['dowry','snuffbox']},
 52:{t:'Snow on the road',b:'{P:vasili} has another child to marry off. Bald Hills gets ready.',
  a:'The old prince has the snow shoveled back onto the road to spoil his guests’ arrival. Upstairs {lise} and {bourienne} do {marya}’s hair, and it’s worse. They mean it kindly. What she wants is to be loved by a man, and she thinks that wanting it is a sin. “The more she tried to hide this feeling from others and even from herself, the stronger it grew.”',
  q:'Has anyone ever tried to improve you? How did it go?',
  r:'{P:vasili} is bringing his son {anatole} to Bald Hills. The old prince is furious. {lise} and {bourienne} dress {marya} up until she’s in tears. She sends them away, prays, and goes downstairs as she is.',l:['Chapter 3',''],g:['dowry','baldhills']},
 53:{t:'The suitor',b:'{anatole} enjoys himself. Everyone else loses their head a little.',
  a:'Everybody in the drawing room is making up a story. {marya} sees a kind, brave husband. {bourienne} is halfway through a romance in which her poor mother weeps. {lise} is back in Petersburg. {anatole} isn’t thinking about any of them. “In general he thought very little.”',
  q:'The old prince humiliates his daughter, and he can’t imagine life without her. Can that be love?',
  r:'{marya} comes down and finds {anatole} so handsome that she can’t look at him. Her father insults her hair in front of everyone. She plays the clavichord, happy, while {anatole} finds {bourienne}’s foot under it.',l:['Chapter 4',''],g:['dowry']},
 54:{t:'Yes or no',b:'{marya} has an hour to decide the rest of her life.',
  a:'Her father gives her complete freedom, and makes sure she knows what he thinks. Then she walks through the conservatory. What she does with the next hour may surprise you. She holds {bourienne} while she cries, and starts planning {bourienne}’s wedding.',
  q:'Did she choose, or was it chosen for her?',
  r:'{P:vasili} proposes for his son. {marya} is told to give a yes or a no in an hour. In the conservatory she finds {anatole} with his arm around {bourienne}. She says no, and tells herself that her calling is to make other people happy.',l:['Chapter 5',''],g:['dowry']},
 55:{t:'A letter from the war',b:'Midwinter in Moscow. The Rostovs hear from their son.',
  a:'{nikolai}’s letter mentions two battles, a wound and a promotion, and not much else. His mother reads it to everyone and finds a hero in it. “Not a word about himself,” she says proudly. “About some {denisov} or other.” You were there. You know what he left out.',
  q:'{annamikh} breaks the news in stages, all through dinner. Kind, or unbearable?',
  r:'{crostov} gets a letter from {nikolai} and sobs with relief. {annamikh} spends dinner preparing {crostova} for it. {natasha} guesses at once. The letter is read hundreds of times. They write back, and send six thousand rubles.',l:['Chapter 6',''],g:['snuffbox','truth']},
 56:{t:'How he was wounded',b:'A long one. {nikolai} goes to see {boris}, and tells him about the battle.',
  a:'He doesn’t mean to lie. His friends are expecting a story about a cavalry charge, so that’s the one that comes out. “It is very difficult to tell the truth, and young people are rarely capable of it.” Then {P:andrey} walks in, who was there.',
  q:'Which story about yourself has got better over the years?',
  r:'{nikolai} visits {boris} and {berg}, who have marched from Russia without getting dirty. He tells them a grand version of how he was hurt. {P:andrey} comes in and needles him. {nikolai} wants to fight him, and also wants him for a friend.',l:['Chapter 7',''],g:['truth','hussar']},
 57:{t:'A drop in that ocean',b:'Eighty thousand men and two emperors. {nikolai} falls in love.',
  a:'Yesterday he wanted a duel. Today he forgives everybody, because the Tsar has ridden past. Even the Tsar’s hesitating looks “majestic and enchanting” to him. Tolstoy gives you all of it, the trumpets and the roar, and lets you decide how far to go along.',
  q:'When were you last in a crowd that felt like one person?',
  r:'The two emperors review the combined army. {nikolai} sees {tsar} up close and would gladly die for him. He decides not to challenge {P:andrey}. Afterward everyone is sure that they can’t lose.',l:['Chapter 8',''],g:['tsarcult','alexander']},
 58:{t:'The unwritten rules',b:'{boris} finds out how the army really works.',
  a:'A general stands to attention while a captain chats with a lieutenant. {boris} sees it at once: there’s a second chain of command, made of who knows whom. Down the hall something larger has happened. “The voices of those who counseled delay” have been silenced, and a battle has been decided on.',
  q:'What rules do you live or work by that nobody would ever write down?',
  r:'{P:andrey} takes {boris} to {P:dolgorukov}, hoping to get him a place near the Tsar. The council has just decided to attack, against {P:kutuzov}’s advice. {boris} sees the powerful up close, and gets nothing yet.',l:['Chapter 9',''],g:['tsarcult']},
 59:{t:'In love with the Tsar',b:'A small fight that {nikolai} misses, and a look that lasts two seconds.',
  a:'{tsar} sees a man lying bleeding in the marketplace, and his eyes fill with tears. “What a terrible thing war is,” he says, and rides away. The tears are real. So is the man on the ground. {nikolai} only sees the tears.',
  q:'“As there’s no one to fall in love with on campaign, he’s fallen in love with the Tsar.” Is {denisov} right?',
  r:'{nikolai} spends the fight at Wischau in reserve, miserable, and buys a prisoner’s horse. The Tsar rides up and looks him in the eye. That night {nikolai} drinks his health and wanders among the campfires, hoping to die in front of him.',l:['Chapter 10',''],g:['tsarcult','retreat']}
});
Object.assign(WHODAY,{32:'nikolai denisov telyanin lavrushka',33:'nikolai kirsten denisov bogdanich zherkov',34:'nesvitsky',35:'nesvitsky denisov',36:'nikolai bogdanich denisov nesvitsky zherkov',37:'andrey kutuzov',38:'andrey bilibin',39:'andrey bilibin ippolit',40:'andrey francis bilibin murat',41:'andrey kutuzov bagration nesvitsky',42:'kutuzov bagration murat',43:'andrey tushin bagration dolokhov',44:'andrey tushin',45:'bagration andrey tushin zherkov',46:'bagration andrey',47:'nikolai bogdanich denisov zherkov',48:'tushin andrey timokhin dolokhov',49:'tushin nikolai bagration andrey zherkov',50:'pierre elen vasili anna catiche',51:'pierre elen vasili anna',52:'marya oldprince lise bourienne anatole vasili alpatych',53:'marya anatole oldprince bourienne lise',54:'marya oldprince bourienne anatole vasili',55:'crostova crostov annamikh natasha sonya petya vera',56:'nikolai boris berg andrey konstantin',57:'nikolai tsar francis',58:'boris andrey dolgorukov czartoryski',59:'nikolai tsar denisov kirsten'});

addT('pierre',{50:'He tells himself that it would be dishonorable, and catches himself smiling.',51:'“{pierre} was one of those who are only strong when they feel themselves quite innocent.” Keep that one.'});
addT('andrey',{37:'On the road he dreams that he’s been killed, and wakes up delighted.',38:'He’s let down all evening, and happy the moment he’s asleep.',40:'“I am going to save the army,” he thinks. He doesn’t say it out loud.',41:'“I shall do it no worse than others.” He means dying.',43:'He likes {tushin} on sight. What does he see?',44:'He plans the battle in broad outline. A cannonball interrupts.',45:'“But where and how will my Toulon present itself?” Toulon was the siege that made Napoleon’s name.',46:'Something carries him forward, and he’s happy. How often have you seen him happy?',48:'“I cannot be afraid,” he tells himself, and gets off his horse slowly.',49:'He stands up for the right man in front of everyone, and it makes him sad. Why?',56:'To {nikolai} he’s just one of “those fellows on the staff who get rewards without doing anything.”',58:'He’s never keener than when he’s helping someone younger get on. What’s in it for him?'});
addT('women',{35:'An officer gives the girl on the cart an apple. The whole bridge watches her take it.',39:'“We must let him see Amélie.” Women are one of the sights of Brünn.',41:'“I am the wife of the doctor of the Seventh Chasseurs.” We never learn her own name.',50:'She “may belong to anyone,” says {P:elen}’s glance. Is that her thought, or {pierre}’s?',51:'Nobody asks {P:elen} either. What does she want?',52:'Three women get ready to be looked at by a man who isn’t looking.',53:'{bourienne} has no position, no relations and no country. What are her choices?',54:'Yes or no, in an hour. How many choices has anyone given her before?',55:'{crostova} remembers feeling him move inside her, twenty years ago.'});
addT('acting',{32:'{telyanin} slides the purse into his pocket with his eyebrows up, as if it’s nobody’s business.',33:'{nikolai} would rather prove himself in battle than say sorry.',36:'“It seems that no one has noticed.” He’d thought everyone was watching.',39:'Four men perform for one another over breakfast. {P:ippolit} thinks he’s in the audience.',45:'{bagration} acts as if everything is going the way he expected.',49:'Everyone in the hut has his speech ready. {tushin} doesn’t.',50:'The same hostess, the same aunt, the same pink note. What’s different is how they look at {pierre}.',51:'“Something special is always said in such cases.” He can’t remember the line.',53:'{anatole} swings his foot and says nothing. It works better than conversation.',55:'{annamikh} comes out of the bedroom with “the proud expression of a surgeon.”',56:'{nikolai} gives them the scene they were waiting for.',58:'{P:andrey} speaks Russian with a French accent when he wants to be rude.'});
addT('chance',{33:'One army surrenders, so another one has to move.',37:'After two weeks of running, the army stops and wins. The court shrugs.',40:'A mined bridge and thousands of men. It comes down to who talks faster.',42:'“A freak of fate made the impossible possible.” Look at who gets the credit.',45:'{bagration} gives hardly any orders. Is he a bad general, or a good one?',46:'The colonel can’t say what has happened to his own regiment in the last half hour.',47:'Two commanders argue about who’s in charge. The battle starts without them.',48:'A battery that everyone forgot holds the center. Nobody planned it.',51:'“How did it begin, when did it all come about?” {pierre} looks for the moment he decided. Can you find it?',58:'The plan is so good that they’re already talking about the battle in the past tense.'});
addT('body',{32:'{telyanin}’s eyes won’t settle on anyone. His hand is small, white and damp.',36:'A rattle on the bridge, “as if nuts were being spilt.” That’s grapeshot.',38:'{bilibin}’s wrinkles do his talking. When they go smooth, he’s finished.',41:'The scar on {P:kutuzov}’s temple, a foot away, washed very clean.',43:'{tushin} shifts from one stockinged foot to the other.',45:'{bagration}’s “dull, sleepy eyes.” Look at them again tomorrow.',47:'{nikolai}’s arm hangs there as if it belongs to someone else.',50:'Her shoulders, close enough to touch. He can’t go back to seeing marble.',51:'{P:vasili} pulls {pierre}’s hand downward. You’ve seen him do that before.',52:'{lise}’s lip is drawn up and her eyes are drawn down. Tolstoy won’t let her be pretty now.',53:'{marya}’s eyes, {anatole}’s soft hand, {bourienne}’s foot.',59:'The Tsar’s round shoulders shudder, and his foot taps the horse.'});
addT('servants',{32:'{lavrushka} is thrown against a wall for something he didn’t do. Does anybody tell him sorry?',38:'Franz carries the bags, and doesn’t get his thaler.',40:'Franz is wrestling a trunk out of the door. That’s how {P:andrey} learns the news.',43:'A soldier is flogged for stealing. On Day 32 an officer stole a purse, and was quietly taken off the list.',52:'{alpatych} has the road cleared, dodges a stick, and says he’s sorry.',54:'{tikhon} answers what the old prince was thinking.',55:'The old nurse gets a greeting in the letter, after the tutors.'});
addT('napoleon',{38:'“What an extraordinary genius!” says {P:andrey}, who is fighting on the other side.',40:'{P:andrey} hears that his army is trapped, and thinks of Toulon.',41:'He has Napoleon’s speech to the French army by heart.',42:'Here he is at last, in his own words. What do you make of the letter?',43:'“Not Bonaparte. He is the Emperor!” A French soldier corrects {dolokhov}.',58:'How do you write to a man whose title you won’t use? “To the Head of the French Government.”'});

/* the war map: places appear on the day you reach them */
const MAP1805=(()=>{const X=l=>((l-12.75)*81.500).toFixed(1),Y=b=>((49.780-b)*124+10).toFixed(1),line=a=>a.map((p,i)=>(i?'L':'M')+X(p[1])+' '+Y(p[0])).join(''),
  town=(d,n,b,l,a='start',dx=8,dy=4.500)=>`<g data-d="${d}"><circle cx="${X(l)}" cy="${Y(b)}" r="4.200" fill="var(--wall)"/><text x="${+X(l)+(a==='end'?-dx:dx)}" y="${+Y(b)+dy}" text-anchor="${a}" fill="currentColor" style="font-size:12.500px;font-weight:600">${n}</text></g>`,
  leg=(d,a)=>`<g data-d="${d}"><path d="${line(a)}" fill="none" stroke="var(--a3,var(--accent))" stroke-width="2.600" stroke-dasharray="1 5.500" stroke-linecap="round"/></g>`;
  return `<figure class="map5"><svg viewBox="0 0 412 252" role="img" aria-label="Map of the retreat along the Danube, from Braunau in the west to the towns north of Vienna"><path d="${line([[48.574,13.460],[48.450,13.750],[48.310,14.290],[48.230,14.540],[48.210,14.850],[48.170,15.080],[48.230,15.340],[48.390,15.480],[48.400,15.640],[48.340,15.900],[48.330,16.200],[48.220,16.420],[48.110,16.800],[48.140,17.110],[47.950,17.400]])}" fill="none" stroke="var(--water,#7fb0c4)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="${line([[47.950,12.950],[48.260,13.030],[48.400,13.330],[48.574,13.460]])}M${line([[47.900,14.450],[48.230,14.520]]).slice(1)}" fill="none" stroke="var(--water,#7fb0c4)" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/><text x="${X(16.720)}" y="${+Y(48.110)+16}" fill="currentColor" style="font-size:11px;font-style:italic;opacity:.75">Danube</text>${leg(34,[[48.258,13.035],[48.160,13.870],[48.280,14.300],[48.213,14.475]])}${leg(37,[[48.213,14.475],[48.123,14.870],[48.200,15.330],[48.440,15.610]])}${leg(42,[[48.440,15.610],[48.650,15.780],[48.855,16.049]])}${leg(56,[[48.855,16.049],[49.050,16.300],[49.195,16.608],[49.277,16.999],[49.594,17.251]])}${town(29,'Braunau',48.258,13.035,'start',9,-6)}${town(34,'Enns',48.213,14.475,'middle',0,20)}${town(37,'Krems',48.430,15.610,'end',8,-2)}${town(38,'Vienna',48.208,16.373,'start',9,-5)}${town(37,'Brünn',49.195,16.608,'end',9,-3)}${town(41,'Znaim',48.855,16.049,'end',9,2)}${town(42,'Schöngrabern',48.600,16.070)}${town(56,'Olmütz',49.594,17.251,'end',9,0)}${town(59,'Wischau',49.277,16.999,'start',8,-5)}${town(60,'Austerlitz',49.120,16.800,'middle',0,20)}</svg><figcaption class="note">Dots: the Russian army’s road, as far as you’ve read.</figcaption></figure>`})();

Object.assign(PG,{
 hussar:{k:'life',d:32,t:'What a hussar is',s:'Light cavalry, and very sure of itself.',
  b:[['Light cavalry',`<p>Hussars did the army’s scouting and skirmishing. They wore a short braided jacket called a dolman, and over one shoulder a second one trimmed with fur, called a pelisse. The look came from Hungary. Each regiment had its own colors. {nikolai}’s has dark green jackets, blue breeches and yellow shakos.</p>`],
     ['A real regiment',`<p>The Pavlograd Hussars existed. They got to Braunau with {P:kutuzov} in the fall of 1805 and fought their way back along the Danube with him.</p><p data-d="57">In 1806 the regiment was given St. George standards for what it did at Schöngrabern. That’s what the Tsar is promising them at the review.</p>`],
     ['A cadet',`<p>{nikolai} is a cadet, a young gentleman serving in the ranks until he’s made an officer. He has a horse, an orderly to tip, and a room in his captain’s quarters.</p>`],
     ['What a horse cost',`<p>He paid {telyanin} seven hundred rubles for Rook, who wasn’t worth half of it. On Day 17 his mother gave {annamikh} the same amount to turn her son into a Guards officer.</p>`]],
  x:['missingr','serfs'],src:[['Wikipedia: 2nd Pavlograd Life Hussar Regiment (spoilers)','https://en.wikipedia.org/wiki/2nd_Pavlograd_Life_Hussar_Regiment'],['Wikipedia: pelisse','https://en.wikipedia.org/wiki/Pelisse'],['Baccus: Russian hussars, 1806–1815','https://www.baccus6mm.com/includes/howto/naps/russians/hussars_russian.php']]},
 missingr:{k:'book',d:32,t:'{denisov}’s missing r',s:'Why the captain talks like that, and why your copy may spell it differently.',
  b:[['Two ways to do it',`<p>{denisov} can’t say his r’s. In the scholarly Russian edition the narrator mentions it once, the first time he shouts for {lavrushka}, and then prints his words the normal way. You’re trusted to go on hearing it.</p><p>The Maudes, who made the free translation in this app, did the opposite and put in a w for every r. “Weally! And I’ve been losing, bwother.”</p><p>Every translator has to decide. If you’re reading a different one, post one of his lines and compare.</p>`],
     ['The real {denisov}',`<p>He’s modeled on Denis Davydov, a hussar and poet who was twenty-one in 1805. Davydov more or less invented a kind of Russian poem about drinking, bravado and love. He had already been transferred out of one regiment for writing satires about his superiors.</p><p>Tolstoy leaned on his memoirs. In his own notes he wrote that Davydov “was the first to give the tone of truth.” One scholar argues that you can hear Davydov’s voice in more of the book than {denisov}’s scenes.</p>`]],
  x:['hussar','englishes'],src:[['Oxford Academic: Denis Davydov’s Truth in War and Peace (spoilers)','https://academic.oup.com/book/57355/chapter/464651819'],['Wikipedia: Denis Davydov (spoilers)','https://en.wikipedia.org/wiki/Denis_Davydov'],['War History: Denis Davydov (spoilers)','https://warhistory.org/%40msw/article/denis-vasilievich-davydov-davidov'],['The writing of War and Peace, from the scholarly edition (in Russian, spoilers)','https://github.com/tolstoydigital/TEI/blob/master/texts/comments/v16_019_141_Istorija_pisanija_i_pechatanija_Vojny_i.xml']]},
 retreat:{k:'place',d:34,t:'Where are we now?',s:'The long walk back along the Danube. This map fills in as you read.',
  b:[['',MAP1805],['What’s going on',`<p>{P:kutuzov} got as far as Braunau and found that the army he’d come to help was gone. So he turned round. He’s trying to get back to the other Russian troops, who are still marching west, before the French catch him.</p><p>Every river on the way is a chance to burn a bridge behind him: the Inn, the Traun, the Enns.</p><p data-d="37">Tolstoy gives him thirty-five thousand men, and the French a hundred thousand.</p><p data-d="42">Once the French had the bridge at Vienna, they could cut across the top and get to Znaim first. That’s the race.</p><p data-d="56">He made it. At Olmütz the armies have joined up, and both emperors are there.</p><p data-d="60">Now they’ve turned round again and are marching back toward Brünn, to attack.</p>`],
     ['Old names and new',`<p>The maps have changed since. Brünn is now Brno, and Znaim is Znojmo, both in the Czech Republic.</p><p data-d="56">Olmütz is Olomouc.</p><p data-d="59">Wischau is Vyškov.</p>`,38]],
  x:['ulm','krems','calendar'],src:[['Wikipedia: Battle of Schöngrabern (spoilers)','https://en.wikipedia.org/wiki/Battle_of_Sch%C3%B6ngrabern'],['Wikipedia: Battle of Dürenstein','https://en.wikipedia.org/wiki/Battle_of_D%C3%BCrenstein']]},
 krems:{k:'history',d:37,t:'The battle both sides won',s:'A night fight above the Danube, on November 11, 1805.',
  b:[['The trap',`<p>Marshal Mortier had let one division get ahead of the others, on a strip of flat ground between the river and the hills. {P:kutuzov} drew it in, and sent columns round through the hills to come down behind it. The fighting went on well into the night.</p><p>The French division lost about four men in ten. A second one arrived in time to save the rest.</p>`],
     ['Schmidt',`<p>General Schmidt, whose death upsets the Minister of War so much, was the Austrian who helped plan the attack. He was killed that day, apparently by fire from his own side.</p>`],
     ['So who won?',`<p>Both sides said they had. Tolstoy says that the Russians held the field. The French carved the battle’s name on the Arc de Triomphe, where you can still find it: DIERNSTEIN.</p><p>The ruined castle above the town was famous already. Richard the Lionheart was locked up there on his way home from the Crusades.</p>`]],
  x:['retreat','vbridge'],src:[['Wikipedia: Battle of Dürenstein','https://en.wikipedia.org/wiki/Battle_of_D%C3%BCrenstein'],['The First French Empire: Dürenstein','https://www.frenchempire.net/battles/durenstein/'],['The Drinks Business: on this day, 1805','https://thedrinksbusiness.com/?p=351340']]},
 vbridge:{k:'history',d:40,t:'Three men and a bridge',s:'{bilibin}’s best story is true.',
  b:[['November 13, 1805',`<p>The bridge at Vienna was mined and guarded, and Napoleon needed it in one piece. Marshals Murat and Lannes strolled onto it with a few officers, chatting, and told the Austrians that an armistice had been signed. While they talked, French grenadiers came up behind them.</p><p>A sergeant saw what was going on and tried to stop it. Murat scolded his commander for letting a sergeant speak like that, and the sergeant was arrested.</p>`],
     ['How much of it is {bilibin}?',`<p>Less than you’d think. Several French histories and memoirs tell it in much the same way. He polishes it, and times the pauses.</p>`],
     ['What happened to Auersperg',`<p>A court-martial stripped him of his rank and his medals. He was pardoned in 1812.</p>`]],
  x:['krems','retreat','ulm'],src:[['The First French Empire: Murat (spoilers)','https://frenchempire.net/biographies/murat'],['History Collection: a daring ruse','https://historycollection.com/great-daring-moments-from-history/33/'],['Bourrienne’s memoirs, with notes on who else tells it','https://litres.com/book/louis-de-bourrienne/memoirs-of-napoleon-bonaparte-volume-09-34840390/read/page-2'],['Berthier: Auersperg','https://berthier.azurewebsites.net/generals/10883']]},
 schon:{k:'history',d:42,t:'The real Schöngrabern',s:'What’s known about the battle, and what Tolstoy had to imagine.',
  b:[['The letter',`<p>Napoleon’s furious letter to {murat} isn’t made up. It’s number 9,497 in his collected correspondence, and Tolstoy hardly touched it.</p>`],
     ['The truce',`<p>{murat} really did think that the whole Russian army was in front of him, and he really did agree to stop. On November 16, 1805, he sent word to {bagration} that the truce would end at five in the afternoon.</p>`,45],
     ['And {tushin}?',`<p>The records of this battle are thin, and it isn’t clear how closely Tolstoy followed them. But he knew what it was like to stand beside a gun. He’d been an artillery officer in the Crimea.</p>`,48],
     ['How it ended',`<p>Most of it was fought in the dark. {bagration} held on for about six hours, was driven out, and got away in good order. Two days later {P:kutuzov} met the reinforcements he’d been marching toward. In the books it’s listed as a French victory.</p>`,49]],
  x:['artillery','retreat','vbridge'],src:[['Wikipedia: Battle of Schöngrabern (spoilers)','https://en.wikipedia.org/wiki/Battle_of_Sch%C3%B6ngrabern'],['Harvard’s Davis Center: Tolstoy Takes (spoilers)','https://daviscenter.fas.harvard.edu/insights/tolstoy-takes']]},
 artillery:{k:'life',d:43,t:'What came out of a cannon',s:'Iron balls, smaller iron balls, and a gun called a unicorn.',
  b:[['From far away',`<p>At a distance a gun fired one solid iron ball. It didn’t explode. It just kept going, which made it worst for men packed into a marching column.</p>`],
     ['From close up',`<p>At a few hundred yards the gunners switched to a bag or a can of smaller balls that spread out as they flew. That’s grapeshot. On Day 36 it sounded to {nikolai} like nuts being spilled.</p>`],
     ['Smoke',`<p>The powder made so much smoke that soon nobody could see. In today’s chapter a whole regiment is firing, and Tolstoy says that you couldn’t tell what at.</p>`,46],
     ['The unicorn',`<p>One of the two guns {tushin} leaves behind is “one unicorn.” It’s a real thing: a Russian cross between a cannon and a howitzer, designed in the 1750s, and named for the unicorn on Count Shuvalov’s coat of arms.</p>`,48]],
  x:['schon','hussar'],src:[['Wikipedia: licorne','https://en.wikipedia.org/wiki/Licorne'],['Wikipedia: canister shot','https://en.wikipedia.org/wiki/Canister_shot'],['A study of artillery projectiles, on the unicorn’s name','https://www.rcin.org.pl/iae//Content/50094/PDF/WA308_68282_PIII368_Artillery-Projectile_I.pdf']]},
 snuffbox:{k:'life',d:50,t:'A face on a snuffbox',s:'Before photographs, this was one way to carry somebody around.',
  b:[['Boxes with faces',`<p>People took their tobacco as powder, up the nose, and the box it came in was something to be seen with. The best ones had a portrait on the lid. Emperors gave them away as presents, at home and abroad.</p><p>The one on this wall shows Alexander I, painted on ivory. The gold box is French and older than he was. Someone seems to have taken out the original picture and put in the Tsar.</p>`],
     ['In this book',`<p>You’ve seen a few by now. {crostova} has one with her husband on it, on Day 10. The old prince makes them, on a lathe, on Day 25. And {anna}’s aunt has one with her late husband on the lid. {pierre} leans over to look at that one, and you know the rest.</p><p data-d="54">{P:vasili} grabs a pinch when he needs to look moved.</p><p data-d="55">And while {annamikh} is working up to the news, {crostova} sits and looks at another. The face on it is {nikolai}’s.</p>`]],
  x:['dowry','salon'],src:[['The Met: snuffbox with miniature of Alexander I','https://www.metmuseum.org/art/collection/search/193862'],['Royal Collection Trust: imperial presentation box','https://www.rct.uk/collection/exhibitions/russia-royalty-the-romanovs/the-queens-gallery-palace-of-holyroodhouse/imperial-presentation-box']]},
 dowry:{k:'life',d:51,t:'A rich wife keeps her money',s:'Why everyone cares so much about who marries whom.',
  b:[['The law',`<p>In most of Western Europe a wife couldn’t control her own property until the second half of the 1800s. In Russia a married noblewoman could own, manage and sell hers from 1753.</p><p>She still couldn’t work or travel without her husband’s permission, and divorce was almost impossible to get.</p>`],
     ['What {P:vasili} is up to',`<p>So his two matches aren’t the same deal. {P:elen} is marrying {pierre}’s fortune, which stays {pierre}’s. {anatole} would be marrying {marya}’s, and it would go on being {marya}’s.</p>`,52],
     ['What it’s worth to her',`<p>It’s easy to miss, because her father decides so much. But {marya} is one of the few people in the book who can afford to say no.</p>`,54]],
  x:['snuffbox','illegit'],src:[['Marrese, A Woman’s Kingdom: review','https://muse.jhu.edu/journals/journal_of_social_history/v038/38.2lindenmeyr.html'],['Marrese, A Woman’s Kingdom: chapters','https://www.jstor.org/stable/10.7591/j.ctv5rf60c']]},
 truth:{k:'book',d:55,t:'The hero of the story is the truth',s:'Tolstoy was already worrying about war stories ten years before this book.',
  b:[['Sevastopol',`<p>In 1854 and 1855 Tolstoy was at the siege of Sevastopol, in the Crimea, and wrote three pieces about it. The second one ends by asking which of the officers was the hero. None of them, he decides. “The hero of my tale” is “the truth.”</p>`],
     ['How it goes wrong',`<p>{nikolai} doesn’t mean to lie. Look at the order it happens in. His friends have heard about a lot of cavalry charges, and they’re waiting for this one to go like the others. He starts with what happened and finishes with what they expected. If he’d told it straight, they’d have thought less of him.</p><p>You’ve watched {annamikh} do it about a deathbed, on Day 24, and a general do it over dinner, on Day 49.</p>`,56],
     ['So how does anyone know?',`<p>A history of a battle is made out of reports by men like these. Keep that in mind when you hear someone in this book explain what happened.</p>`,56]],
  x:['schon','began'],src:[['Tolstoy, Sevastopol, translated by Isabel Hapgood','https://www.marxists.org/archive/tolstoy/1888/sevastopol/chapter-16.html'],['Cambridge Companion to Tolstoy: History and Autobiography','https://www.cambridge.org/core/books/abs/cambridge-companion-to-tolstoy/history-and-autobiography-in-tolstoy/3FB0A7B001D652C3F7BB9B9DA2030485']]},
 tsarcult:{k:'people',d:57,t:'The man in the white plumes',s:'{tsar}, in the fall of 1805.',
  b:[['Why they loved him',`<p>He was twenty-seven, good-looking and soft-spoken, and he’d come to the throne after a father many people were afraid of. He had never seen a battle.</p><p data-d="59">{nikolai} isn’t unusual. Tolstoy says nine men out of ten in that army felt the same way.</p>`],
     ['Who was in charge?',`<p>{P:kutuzov} had the title. But the Tsar had arrived, and people had stopped asking {P:kutuzov}. {P:andrey} tells {boris} how it is: “Everything is now centered round the Emperor.”</p>`,58],
     ['The first time he saw it',`<p>The fight at Wischau was the first {tsar} had ever been near. By one modern account the sight of the dead made him ill, and he withdrew.</p>`,59]],
  x:['alexander','retreat'],src:[['World History Encyclopedia: Battle of Austerlitz (spoilers)','https://worldhistory.org/article/2253']]}
});

LEC.push(
 {id:'lecture-6',at:38,date:'February 7',t:'Is anyone winning?',pic:'amstetten',s:'One week of war so far, most of it walking backward.',
  b:[['',`<p>You’ve had a stolen purse, a burning bridge and a victory, and you may be wondering what any of it has to do with winning the war. That’s about how {nikolai} feels.</p>`],
     ['What {P:kutuzov} is doing',`<p>He’s running away, and he’s good at it. Every river on the road is a chance to burn a bridge and gain a day. The men don’t see a plan. They see mud and wagons. Then they’re told to go back to a bridge they’ve just crossed and set fire to it while people shoot at them.</p><p>Nobody explains any of this to {nikolai}, and Tolstoy doesn’t lean in to explain it to you. He leaves you standing there with him.</p>`],
     ['What a victory is worth',`<p>Then {P:kutuzov} turns round and wins one. It’s a real battle, fought at Dürrenstein on November 11, 1805. Each side lost thousands of men, and each side said that it had won.</p><p>{P:andrey} carries the news for a night and a day, and hands it to a man who goes on reading. The battle is the same size it was. It just matters less here.</p>`],
     ['Near it and in it',`<p>By now you’ve met people who are in the war and people who are near it. {bilibin} is near it. You’ll meet his friends tomorrow. The closer you get to the shooting, the less clever the conversation is. Notice who you’d rather have dinner with, and who you’d rather stand next to on a bridge. They may not be the same person.</p>`]],
  ask:'Who has impressed you most so far, and was it in a room or on a bridge?',x:['krems','retreat'],src:[['Wikipedia: Battle of Dürenstein','https://en.wikipedia.org/wiki/Battle_of_D%C3%BCrenstein'],['The First French Empire: Dürenstein','https://www.frenchempire.net/battles/durenstein/']]},
 {id:'lecture-7',at:45,date:'February 14',t:'The man who came to watch',pic:'suvorov',s:'Why does Tolstoy bring an accountant to a battle?',
  b:[['',`<p>Riding along behind {bagration} today there’s a civilian, in a cloth coat, on a borrowed saddle. He’s an accountant. He has asked permission to see a battle, because he’s curious.</p>`],
     ['As if for the first time',`<p>He’s useful. Soldiers have words for all of this, and the words get in the way. He looks at a cannonball and asks, “So that’s what they hit with?” For a second you see it too: grown men throwing lumps of iron at each other.</p><p>In 1917 a critic named Viktor Shklovsky gave this trick a name, making things strange, and used Tolstoy as his example. Tolstoy describes a thing as though he were seeing it for the first time, and leaves out the word everyone uses for it.</p>`],
     ['Where he learned it',`<p>Tolstoy said that he learned how to describe war from the French novelist Stendhal. In <i>The Charterhouse of Parma</i>, from 1839, a boy blunders through the battle of Waterloo and is never sure afterward whether that was it.</p><p>He’d also been to one himself, with a battery, in the Crimea.</p>`],
     ['What to watch for',`<p>This battle will take you until Thursday. You’ll see it from a general’s horse, in a cavalry charge, from beside a gun, and by a fire afterward. Nobody gets the whole of it. See whether the versions agree.</p>`]],
  ask:'What ordinary thing have you suddenly seen as if for the first time?',x:['schon','artillery'],src:[['Shklovsky, Art as Technique: a summary','https://liberalarts.oregonstate.edu/wlf/what-defamiliarization-definition-and-examples'],['John Bayley, Leo Tolstoy (spoilers)','https://www.cambridge.org/core/books/leo-tolstoy/war-and-peace/0327CC3390868B49DCB71B1410F5E3B1'],['New Statesman, 1915: Stendhal’s Waterloo','https://www.newstatesman.com/archive/2021/03/ns-archive-stendhal-s-waterloo']]},
 {id:'lecture-8',at:52,date:'February 21',t:'How to get engaged without deciding to',pic:'major',s:'{pierre} is married. If you’re not sure when he agreed to it, neither is he.',
  b:[['',`<p>Go back and look for the sentence where {pierre} decides. There’s a snuffbox. There are six weeks of dinners, and a long story about a man who can’t stop crying. There’s a father who walks in and says thank God. By the end {pierre} is thinking, “All this had to be and could not be otherwise.”</p><p>Did it?</p>`],
     ['The same question twice',`<p>Last week you watched a battle that nobody was really directing. This week it’s an engagement. Tolstoy is asking the same thing about both. How does something that no one person chose come to feel as if it had to happen?</p><p>Keep that question. He’s going to go on asking it for the rest of the book.</p>`],
     ['What it was for',`<p>Marriage in this world moved money and rank from one family to another, which is one reason it gets done in front of guests. But Russian noblewomen had something that most wives in Europe didn’t. Since 1753 a married woman had kept control of her own property.</p><p>So {marya}, in front of her mirror with the wrong hairstyle, is holding better cards than she knows.</p>`],
     ['Tomorrow',`<p>{P:vasili} has done this once already, and it worked. Now he’ll try it with his son. This house has a different kind of father in it, and a different kind of daughter.</p>`]],
  ask:'Did you choose the biggest things in your life, or did they happen to you?',x:['dowry','snuffbox'],src:[['Marrese, A Woman’s Kingdom: review','https://muse.jhu.edu/journals/journal_of_social_history/v038/38.2lindenmeyr.html']]},
 {id:'lecture-9',at:59,date:'February 28',t:'A drop in the ocean',pic:'cuirassiers',s:'Two months in. The army is in love, and it’s about to march.',
  b:[['',`<p>You’re about a sixth of the way through the book, and nine days from the end of Volume One. Something large is coming, and everyone in the story is sure how it will turn out.</p>`],
     ['The feeling',`<p>On Friday Tolstoy stood you in a field with eighty thousand men and made you feel it. {nikolai} is “but a drop in that ocean of men,” and he has never been happier. He forgives his enemies. He’d like to be ordered to jump into a fire.</p><p>Tolstoy isn’t mocking him. He knew that the feeling is real, and that armies run on it. He also tells you, quite calmly, that at one word the same men would “commit crime, die, or perform deeds of highest heroism.” It’s all one feeling.</p>`],
     ['The man it’s about',`<p>{tsar} is twenty-seven and has never been in a war. In today’s chapter he looks at a dying soldier through a gold eyeglass, and he’s truly moved, and he rides on. By one account the sight of the dead that day made him ill.</p>`],
     ['And the others',`<p>Put {tushin} next to all that, who couldn’t get a sentence out. Put {P:kutuzov} next to it, who was against attacking and isn’t being asked. The plan is excellent. Everyone says so.</p><p>This week, watch for who looks worried.</p>`]],
  ask:'What have you been in love with that wasn’t a person?',x:['tsarcult','truth'],src:[['World History Encyclopedia: Battle of Austerlitz (spoilers)','https://worldhistory.org/article/2253']]}
);

/* pictures. u is the file's page number on Wikimedia Commons */
Object.assign(SRC,{mt:['The Met','https://www.metmuseum.org/art/collection/search/193862'],cc:['Wikimedia Commons','https://commons.wikimedia.org/']});
[['bem',17820963],['zadig',124748484],['plaque',12003229],['draft9',1837400],['first1868',94704896]].forEach(([k,u])=>{if(PIC[k])PIC[k].u=u});
Object.assign(PIC,{
 trumpeter:{a:'Théodore Géricault',t:'Trumpeter of the Hussars, about 1815–20',s:'cc',u:86256213,n:'A French one. Hussars dressed like this in every army.'},
 hussarserv:{a:'Horace Vernet',t:'A Hussar Embracing a Servant, 1817',s:'cc',u:98022220,p:1,l:1,n:'Hussars had a reputation.'},
 davydov:{a:'George Dawe’s workshop',t:'Denis Davydov, 1820s',s:'cc',u:146602796,n:'The hussar and poet {denisov} is modeled on.'},
 crossing:{a:'Aleksander Orłowski',t:'Fighting for a River Crossing, 1801',s:'cc',u:56944257,l:1},
 barber:{a:'Johann Adam Klein',t:'Russian Soldiers with a Barber, 1816',s:'cc',u:81908478,p:1,l:1,n:'Drawn from life, a few years later.'},
 samokish:{a:'Nikolai Samokish',t:'Pavlograd Hussars Setting Fire to a Bridge, about 1912',s:'cc',u:70139972,l:1,n:'{nikolai}’s own regiment, at another bridge, in another year. Look at what they’re carrying.'},
 durenstein:{a:'After Auguste Sandoz',t:'Marshal Mortier at Dürenstein, engraving, 1843',s:'cc',u:7563229,p:1,l:1,n:'Much of the fighting was by moonlight.'},
 amstetten:{a:'Prosper Lafaye and Jean Alaux',t:'The Battle of Amstetten, 1830s',s:'cc',u:143661732,l:1,n:'One of the fights on the way to Krems, from the French side.'},
 kremsmap:{a:'Alexander Mikhailovsky-Danilevsky',t:'Plan of the battle of Krems, 1846',s:'cc',u:9562966,p:1,l:1,n:'From the official Russian history. Tolstoy worked from this historian’s books.'},
 durmap:{a:'Unknown mapmaker',t:'Plan of the battle of Dürnstein, 1805',s:'cc',u:120999073,l:1,n:'The river, the narrow strip beside it, and the hills.'},
 keys:{a:'Anne-Louis Girodet',t:'Napoleon Receiving the Keys of Vienna, 1808',s:'cc',u:7556004,l:1,n:'What {bilibin} has just heard about.'},
 pont:{a:'Guillaume Guillon-Lethière',t:'The Surprise of the Bridge on the Danube, early 1800s',s:'cc',u:15455573,l:1,n:'The two marshals in the middle of their act. The painting is dated November 14. Most histories say the 13th.'},
 murat:{a:'François Gérard',t:'Marshal Murat, 1805',s:'cc',u:192031315,n:'{bilibin} isn’t exaggerating about the plumes.'},
 lannes:{a:'Jean-Charles Nicaise Perrin',t:'Marshal Lannes, after 1805',s:'cc',u:37922040},
 francis2:{a:'Joseph Kreutzinger',t:'The Emperor Francis, about 1805',s:'cc',u:8304554,n:'“At what o’clock did the battle begin?”'},
 bagration:{a:'George Dawe',t:'Pyotr Bagration, 1820s',s:'cc',u:13493941},
 suvalps:{a:'Vasily Surikov',t:'Suvorov Crossing the Alps, 1899',s:'cc',u:21854387,n:'“We’ll make you dance as we did under Suvorov,” says {dolokhov}. This is the war he means, six years earlier.'},
 suvbag:{a:'Unknown printmaker',t:'Suvorov and Bagration, a popular print',s:'cc',u:3541743,l:1,n:'Suvorov gave {bagration} the saber he’s wearing today.'},
 orlbattle:{a:'Aleksander Orłowski',t:'Battle Scene, 1802',s:'cc',u:98840629,l:1},
 goya8:{a:'Francisco de Goya',t:'It Always Happens, from The Disasters of War, 1810s',s:'cc',u:77946879,p:1,l:1},
 buynitsky:{a:'K. Buynitsky',t:'Schöngrabern, 1805, watercolor, 1898',s:'cc',u:1754129,l:1,n:'The same battle, seen from where nobody in the book ever stands.'},
 karazin_tushin:{a:'Nikolay Karazin',t:'{tushin}’s battery, watercolor, 1893',s:'cm',u:58845365,l:1,n:'An illustration of today’s chapter, painted while Tolstoy was alive.'},
 wounded:{a:'Horace Vernet',t:'The Wounded Trumpeter, 1819',s:'cc',u:15466166,l:1},
 snuffbox:{a:'Miniature by Edward Miles',t:'Snuffbox with a portrait of Alexander I',s:'mt',p:1,l:1},
 unequal:{a:'Vasily Pukirev',t:'The Unequal Marriage, 1862',s:'cc',u:13499600,n:'Nobody in this church looks happy.'},
 vyazmitinov:{a:NOART,t:'Sergei Kuzmich Vyazmitinov',s:'td',n:'He’s real. This is the man who couldn’t get past his own name.'},
 svetlana:{a:'Karl Bryullov',t:'Svetlana Telling Her Fortune, 1836',s:'cc',u:7066306,n:'A girl at a mirror, hoping to see her future husband in it.'},
 troika:{a:'Nikolai Sverchkov',t:'Troika in Winter',s:'cc',u:80380835,l:1,n:'{P:vasili} is on his way.'},
 major:{a:'Pavel Fedotov',t:'The Major’s Courtship, 1848',s:'cc',u:13497977,l:1,n:'The suitor is at the door. The bride is trying to leave the room.'},
 zelentsov:{a:'Kapiton Zelentsov',t:'A Drawing Room with Columns, before 1845',s:'cc',u:13508016,l:1},
 ftolstoy:{a:'Fyodor Petrovich Tolstoy',t:'Family Portrait, 1830',s:'cc',u:18829967,l:1,n:'A different Tolstoy, a painter, with his family.'},
 konst:{a:'Aleksander Orłowski',t:'Grand Duke Constantine, 1802',s:'cc',u:14851147},
 cuirassiers:{a:'Ernest Meissonier',t:'The Cuirassiers of 1805, 1878',s:'cc',u:15835886,l:1,n:'French ones, waiting. The Russians across from them looked just as splendid.'},
 dolgorukovp:{a:NOART,t:'Prince Pyotr Dolgorukov',s:'td',n:'He was twenty-seven too.'},
 markov:{a:NOART,t:'Count Arkady Markov',s:'td',n:'He’s the ambassador in the story. He dropped his handkerchief too.'},
 mortier:{a:NOART,t:'Marshal Mortier',s:'td'},
 stendhal:{a:NOART,t:'Stendhal',s:'td',n:'Tolstoy said that he learned how to describe war from him.'}
});
Object.assign(WALL,{32:['trumpeter','hussarserv'],33:['davydov'],34:['crossing'],35:['barber'],36:['samokish'],37:['durenstein','amstetten','kremsmap'],38:['keys'],39:['talley'],40:['pont','murat','lannes','francis2'],41:['bagration'],42:['murat','appiani'],43:['suvalps','barber'],44:['buynitsky'],45:['bagration','suvbag'],46:['orlbattle'],47:['goya8'],48:['karazin_tushin'],49:['wounded'],50:['snuffbox'],51:['unequal','vyazmitinov'],52:['svetlana','troika'],53:['major'],54:['zelentsov'],55:['ftolstoy'],56:['konst'],57:['cuirassiers','alexander'],58:['dolgorukovp','markov'],59:['alexdawe']});
Object.assign(FACE,{denisov:[['davydov']],francis:[['francis2','The real one, in the year of the book.']],bagration:[['bagration'],['suvbag']],murat:[['murat']],konstantin:[['konst']],tsar:[['alexander'],['snuffbox'],['alexdawe']],dolgorukov:[['dolgorukovp']]});
Object.assign(SHOW,{hussar:['trumpeter','samokish'],missingr:['davydov'],retreat:['crossing'],krems:['durenstein','durmap','mortier','kremsmap'],vbridge:['pont','murat','lannes'],schon:['buynitsky','bagration','murat'],artillery:['orlbattle'],snuffbox:['snuffbox'],dowry:['major','unequal'],truth:['officer','stendhal'],tsarcult:['alexander','alexdawe'],'lecture-6':['amstetten','durenstein','keys'],'lecture-7':['suvalps','stendhal','officer'],'lecture-8':['major','unequal','svetlana'],'lecture-9':['cuirassiers','alexander']});
LEC.find(l=>l.id==='lecture-7').pic='suvalps';

/* March: days 60 to 90, people, threads, pages, lectures, pictures */
[['skull','<path d="M24 4C13 4 6 11 6 21c0 6 3 10 8 13v9h20v-9c5-3 8-7 8-13C42 11 35 4 24 4z"/><circle cx="17" cy="22" r="4.500" class="hole"/><circle cx="31" cy="22" r="4.500" class="hole"/><path d="M24 27l-3 6h6z" class="hole"/>'],
 ['shoe','<path d="M4 28c9 2 14-3 17-11l8 7c4 4 9 5 15 6v7H4z"/><path d="M18 12c4-4 9-4 12 0" class="ln"/><path d="M4 41h40" class="ln thin"/>'],
 ['candle','<path d="M19 18h10v23H19z"/><path d="M12 41h24v4H12z"/><path d="M24 2c5 6 5 10 0 13-5-3-5-7 0-13z"/>'],
 ['cradle','<path d="M8 21c0-9 7-14 16-14v14z"/><path d="M5 22h38c-1 9-8 14-19 14S6 31 5 22z"/><path d="M8 43c10-5 22-5 32 0" class="ln"/>'],
 ['trowel','<path d="M24 24L6 30c4 6 8 10 14 13z" transform="rotate(8 24 24)"/><path d="M22 27l8-8h6L44 11" class="ln"/><path d="M34 15l5-9 5 4-6 8z"/>']
].forEach(([k,v])=>ICON[k]=`<g transform="scale(2)" class="g2">${v}</g>`);
Object.assign(P,{
  langeron:{ic:'snuff',ob:'The gold snuffbox he twirls by its corners',d:61,met:61,real:1,ru:'Ланжерон',say:'',n:nm('Langeron','Langeron'),f:nm('Count Langeron','Count Langeron'),al:[],ro:'A French count who commands a Russian column. A real person',
    so:[[61,'He interrupts {weyrother} to say that the enemy may not be where the plan says he is. He’s right, and mostly he wants to be annoying.']],ti:[]},
  miloradovich:{ic:'plume',ob:'An enormous tuft of plumes',d:61,met:61,real:1,ru:'Милорадович',say:'mee-lo-RAH-do-vitch',n:nm('Milorádovich','Miloradovich'),f:nm('General Milorádovich','General Miloradovich'),al:[],ro:'A cheerful, red-faced general. A real person',
    so:[[61,'He listens to the whole plan at attention, and you can’t tell what he thinks.'],[64,'He leads his men past the Tsar, delighted, and answers him in terrible French.']],ti:[]},
  repnin:{ic:'star',ob:'The white uniform of the Horse Guards',d:68,met:68,real:1,ru:'Николай Григорьевич Репнин',say:'rep-NEEN',n:nm('Repnín','Repnin'),f:nm('Prince Repnín','Prince Repnin'),pre:'Prince ',al:[],ro:'A captured officer of the Horse Guards. A real person',
    so:[[68,'He and Napoleon pay each other compliments, very correctly.']],ti:[['andrey','knows him from Petersburg']]},
  larrey:{ic:'bandage',d:68,met:68,real:1,ru:'Ларрей',say:'lah-RAY',n:nm('Larrey','Larrey',1),f:nm('Doctor Larrey','Doctor Larrey',1),al:[],ro:'Napoleon’s surgeon. A real person',
    so:[[68,'He looks at {P:andrey} and says that he won’t recover.']],ti:[]},
  mivanovna:{ic:'bandage',d:73,met:78,ru:'Марья Ивановна Долохова',say:'',n:nm('Márya Ivánovna','Marya Ivanovna'),f:nm('Márya Ivánovna Dólokhova','Marya Ivanovna Dolokhova'),al:[],ro:'{dolokhov}’s mother',
    so:[[73,'{dolokhov} thinks that seeing him hurt will kill her.'],[78,'She tells {nikolai} that her son is too noble for this world.']],ti:[['dolokhov','son']]},
  nurse:{ic:'candle',ob:'The wedding candles she brings',d:76,met:76,ru:'Прасковья Савишна',say:'SAH-vish-nah',n:nm('Praskóvya Sávishna','Praskovya Savishna'),f:nm('Praskóvya Sávishna','Praskovya Savishna'),al:[['Nurse','what {P:marya} calls her']],ro:'{marya}’s old nurse',
    so:[[76,'She isn’t supposed to be in {marya}’s room. She comes in anyway, lights two candles, and sits by the door with her knitting.']],ti:[['marya','brought her up']]},
  littlen:{ic:'cradle',ob:'The wax with his hair in it, which floated',d:77,met:77,ru:'Николай Андреевич Болконский',say:'',n:nm('the baby','the baby',1),f:nm('Prince Nikoláy Andréevich, the baby','Prince Nikolai Andreevich, the baby'),al:[],ro:'{P:andrey}’s son, born in the middle of a snowstorm',
    so:[[77,'He’s christened with his grandfather holding him, terrified of dropping him.']],ti:[['andrey','father'],['lise','mother'],['oldprince','grandfather and godfather'],['marya','aunt and godmother']]},
  iogel:{ic:'shoe',ob:'His low dancing shoes',d:78,met:80,real:1,ru:'Иогель',say:'YO-ghel',n:nm('Iogel','Iogel'),f:nm('Iogel','Iogel'),al:[],ro:'Moscow’s dancing master. A real person',
    so:[[80,'He flies about like a feather, collecting tickets. He tells {denisov}, his worst old pupil, that he had talent.']],ti:[['natasha','his best pupil']]},
  bazdeev:{ic:'skull',ob:'A cast iron ring with a skull on it',d:85,met:85,ru:'Осип Алексеевич Баздеев',say:'baz-DYAY-eff',n:nm('Bazdéev','Bazdeev'),f:nm('Osip Alexéevich Bazdéev','Osip Alexeevich Bazdeev'),al:[['the Mason',''],['Osip Alexeevich','polite form']],ro:'An old traveler with bright eyes',
    so:[[85,'He drinks his tea, reads his book, and looks at {pierre} until {pierre} can’t stand it.'],[86,'He tells {pierre} that he doesn’t know God, that he’s wasted his life, and that he can change it. Then he asks for his horses.']],ti:[['pierre','met him at a post station']],pg:1},
  willarski:{ic:'hankie',ob:'The blindfold he ties too tight',d:86,met:87,ru:'Вилларский',say:'vee-LAR-skee',n:nm('Willarski','Willarski'),f:nm('Count Willarski','Count Willarski'),al:[],ro:'A young Polish count, and a Freemason',
    so:[[87,'He takes {pierre} to the lodge, blindfolds him, and catches his hair in the knot.'],[88,'He holds a sword to {pierre}’s bare chest and leads him in.']],ti:[['pierre','sponsor']]}
});
P.bazdeev.al=[['the Mason','what the narrator calls him'],['Osip Alexeevich','polite form']];
more('kutuzov',[[60,'He tells {P:andrey} that the battle will be lost. He told the court too. They were busy with their dinner.'],[61,'He sleeps through the reading of the plan. Then he says that nothing matters more, before a battle, than a good sleep.'],[64,'He tells the Tsar that they aren’t on parade. Then he obeys.'],[65,'Hit in the cheek, he points at his running soldiers. “The wound is not here, it is there!”'],[75,'He writes to the old prince that {P:andrey} fell like a hero, and may be alive.']]);
more('andrey',[[60,'He has a better plan, or thinks so. {P:dolgorukov} looks at his face and doesn’t listen.'],[61,'He walks up and down in the fog and admits that he’d give up everyone he loves for a moment of glory.'],[64,'He watches the flags go by and wonders which one he’ll carry.'],[65,'He picks up a fallen flag and runs at the French. He’s hit, falls on his back, and sees the sky.'],[68,'Napoleon speaks to him, and he has nothing to say. He’s left behind with the hopeless cases.'],[76,'He comes home in a snowstorm, on the night his child is being born.'],[77,'He calls his wife “My darling,” for the first time. She dies. He feels guilty of something that he can’t put right.']]);
more('dolgorukov',[[60,'He has met Napoleon, and is convinced that he’s afraid.'],[62,'He says that the lights and the shouting are a trick to cover a retreat.']]);
more('weyrother',[[61,'He reads his plan aloud for more than an hour, in German. He’s like a horse running downhill with a cart behind it.']]);
more('bilibin',[[60,'He listens to the two of them plan the battle, and points out that hardly any of the commanders are Russian.']]);
more('nikolai',[[62,'Nearly asleep on his horse, he rides out in the dark to see what the shouting is, gets shot at, and enjoys it.'],[66,'He carries a message across the whole battlefield. When he sees that it’s lost, he won’t believe it.'],[67,'He finds the Tsar alone, and is too shy to go up to him.'],[69,'Home on leave. Everybody kisses him at once.'],[70,'Handsome, twenty, with silver spurs. He hasn’t much time for {sonya}.'],[71,'He sits beside his new friend {dolokhov}, and shouts louder than anyone for the Tsar.'],[72,'He thinks that {pierre} is a fool, and agrees to be {dolokhov}’s second.'],[78,'He sits by {dolokhov}’s bed all summer and thinks that he’s the finest man he knows.'],[79,'He tells {sonya} that he loves her, that he won’t promise anything, and that she should think about {dolokhov}’s offer.'],[81,'He sits down to cards with {dolokhov}, because not to would look like fear.'],[82,'He loses forty-three thousand rubles.'],[83,'He comes home desperate. {natasha} sings, and for a few minutes nothing else is real.'],[84,'He tells his father, rudely, because he’s so ashamed. Then he breaks down.']]);
more('bagration',[[61,'He doesn’t come to the council of war.'],[66,'He doesn’t want to attack, so he sends {nikolai} to ask for orders, knowing that it’ll take all day.'],[70,'Moscow picks him for its hero, partly because he doesn’t know anyone there.'],[71,'At a dinner in his honor he doesn’t know what to do with his hands.']]);
more('tsar',[[60,'The sight of the wounded has made him ill.'],[64,'He gallops up, young and impatient, and tells {P:kutuzov} to begin.'],[67,'He sits under an apple tree, alone with one officer, and cries.']]);
more('francis',[[64,'He asks a question. {P:andrey} can guess which one.']]);
more('konstantin',[[66,'He’s shouting at an Austrian officer.']]);
more('nesvitsky',[[65,'Red and furious, he shouts at {P:kutuzov} to get away.'],[72,'He’s {pierre}’s second, and tries hard to stop the duel.']]);
more('boris',[[66,'Under fire for the first time, and talking a lot.'],[90,'He’s the special guest at {anna}’s party. He has stopped visiting the Rostovs.']]);
more('berg',[[66,'Wounded in his right hand, he holds his sword in his left, and makes sure that you know it.'],[70,'All Moscow has heard about his hand.']]);
more('dolokhov',[[67,'An officer again. He leads the way onto the ice.'],[70,'People say that he’s {P:elen}’s lover.'],[72,'He drinks to pretty women and their lovers, looking at {pierre}.'],[73,'Shot in the side, he eats snow, takes aim, and misses. Then he cries for his mother.'],[78,'He tells {nikolai} that he’s still hoping to meet a pure woman. He keeps coming to see {sonya}.'],[79,'He proposes to {sonya}. She says no.'],[81,'He tells {nikolai} that only fools trust to luck, and deals.'],[82,'He stops when the debt reaches forty-three thousand. It’s his age and {sonya}’s, added up.']]);
more('denisov',[[69,'He sleeps all the way to Moscow. {natasha} kisses him before she’s been introduced.'],[72,'He tries to patch things up before the duel.'],[80,'He dances the mazurka, and he’s wonderful.'],[83,'He has written {natasha} a song.'],[84,'He proposes to {natasha}, and cries when she says no.']]);
more('natasha',[[69,'She has burned her own arm with a ruler to prove she loves {sonya}. She’s going to be a dancer.'],[78,'She says that {dolokhov} is wicked. Nobody listens.'],[80,'In her first long dress, she’s in love with everyone she looks at.'],[83,'She sings, untrained, and even the experts forget to say so.'],[84,'She turns {denisov} down, and it breaks her heart.']]);
more('sonya',[[69,'She sets {nikolai} free of his promise, and says that she’ll always love him.'],[79,'She refuses {dolokhov}. She tells {nikolai} that she doesn’t want anything.'],[84,'She’s kinder to {nikolai} than ever after he loses the money.']]);
more('crostova',[[69,'She comes running in a dress he’s never seen, and can’t lift her face from his jacket.'],[79,'She presses {sonya} to say yes.'],[84,'She doesn’t believe that anyone could propose to {natasha}, who still has lessons.']]);
more('crostov',[[70,'He plans the menu in his dressing gown: cocks’ combs in the turtle soup, and strawberries in March.'],[71,'They drink his health too, and he hides his face in his handkerchief.'],[84,'{nikolai} asks him for forty-three thousand rubles. He looks at the floor. “Yes, who has not done it?”']]);
more('annamikh',[[70,'She’s very sorry for {pierre}, and can’t hide how much she’s enjoying it.']]);
more('vera',[[69,'She points out that {sonya} and {nikolai} are being very formal with each other. She’s right again.']]);
more('petya',[[69,'He holds on to his brother’s legs, and finds the sabers.']]);
more('pierre',[[71,'He has grown his hair and given up his glasses, because his wife told him to.'],[72,'He gets an anonymous letter. Over dinner he hears himself challenge {dolokhov} to a duel.'],[73,'He’s never fired a pistol. He hits {dolokhov}.'],[74,'He tells {P:elen} that they should separate, picks up a slab of marble, and nearly kills her.'],[85,'He sits at a post station asking what anything is for.'],[86,'An old man tells him that he’s wasted his life. He agrees.'],[87,'He’s blindfolded, frightened and happy. He can remember six of the seven virtues.'],[88,'He joins the Freemasons. For a second he wonders if they’re laughing at him.'],[89,'He tells {P:vasili} to get out.'],[90,'Everyone says that they always knew he was a bit mad.']]);
more('elen',[[70,'She has come to Moscow, and so has {dolokhov}.'],[74,'She calls {pierre} a fool, says that she hasn’t taken a lover, and will leave him if he gives her a fortune.'],[90,'Petersburg is sorry for her. She invites {boris} to call.']]);
more('catiche',[[72,'She has been dropping hints to {pierre} about his wife.']]);
more('oldprince',[[75,'The lathe goes on turning after he’s thrown down the chisel. He orders a monument for his son.'],[76,'He walks up and down all night and sends {tikhon} for news.'],[77,'He puts his arms round {P:andrey}’s neck and sobs like a child.']]);
more('marya',[[75,'She asks her father to cry with her. She goes on praying for {P:andrey} as if he’s alive.'],[76,'She goes down to meet the doctor, and hears a voice she knows.'],[77,'She’s the baby’s godmother.']]);
more('lise',[[75,'She puts {marya}’s hand where the baby is moving. Nobody tells her the news.'],[76,'“Say it’s only indigestion,” she begs.'],[77,'She dies having her son. Her face seems to ask what they’ve done to her.']]);
more('tikhon',[[76,'He sees the old prince’s face, kisses him on the shoulder, and forgets the candles.']]);
more('vasili',[[89,'He comes to mend the marriage, and for once somebody shows him the door.'],[90,'“A bit touched,” he says of {pierre}, pointing at his forehead.']]);
more('anna',[[90,'Her third evening. She says that she was against {pierre}’s marriage from the start.']]);
more('aunt',[[90,'Still there. People are still taken to say hello to her.']]);
more('ippolit',[[90,'Back from Vienna, and described as charming.']]);
more('morio',[[88,'He’s sitting beside the president of the lodge.']]);

Object.assign(DAY,{
 60:{t:'Clockwork',b:'The day before the battle. Everybody young is cheerful.',
  a:'Tolstoy tells you how it comes out before it starts: “the loss of the battle of Austerlitz.” He isn’t interested in keeping you guessing. He wants you to watch a hundred and sixty thousand people push the hand of a clock, each of them sure that he’s doing something else.',
  q:'{P:kutuzov} says that the battle will be lost, and goes along with it. What would you have had him do?',
  r:'Napoleon asks for a meeting, and the Russians take it as a sign that he’s scared. {P:dolgorukov} is certain they have him. {P:andrey} has a plan of his own that nobody wants to hear. On the way home {P:kutuzov} tells him that the battle will be lost.',l:['Chapter 11',''],g:['austerlitz','retreat']},
 61:{t:'A good sleep',b:'A council of war. The commander in chief nods off.',
  a:'{weyrother} reads his plan for more than an hour. {P:kutuzov} sleeps through it, and it may be the most sensible thing anyone does in that room. Then {P:andrey} walks up and down in the fog and admits something. He’d give them all up, “father, sister, wife,” for one moment of glory.',
  q:'“I shall never tell anyone,” he thinks. Now that you know, do you think less of him?',
  r:'{weyrother} explains his battle plan to a room of generals who don’t like it. {P:kutuzov} says that it can’t be changed now, and that they should all get some sleep. {P:andrey} stays up. He thinks that he may be killed, and dreams of winning the battle by himself.',l:['Chapter 12',''],g:['austerlitz','snuffbox']},
 62:{t:'{natasha}, sabretache',b:'{nikolai} is on guard duty, falling asleep on his horse.',
  a:'Say it out loud: “Na-tásha, sabretache.” He’s drifting, and the words have come loose from what they mean. Tolstoy writes down what it’s like to fall asleep, from the inside. Then the whole French camp lights up, and {nikolai} is awake.',
  q:'What does your mind say to itself when you’re nearly asleep?',
  r:'{nikolai} dozes in the saddle and thinks about the Tsar and his sister. Fires and shouting break out along the French lines. He rides out in the fog to see, is shot at, and comes back delighted. The French were cheering Napoleon.',l:['Chapter 13',''],g:['austerlitz']},
 63:{t:'Fog',b:'The morning of the battle. Nobody can see ten steps ahead, except one man.',
  a:'Thousands of men march downhill into the fog, and the feeling that something has gone wrong runs through them like water. Nearby, above the mist, Napoleon sits on his horse in the sunshine, waiting for exactly this. It’s a year to the day since he was crowned. He has the face of “a boy happily in love.”',
  q:'How does a crowd come to know that something’s wrong, before anyone says so?',
  r:'The columns set off in the dark, get in each other’s way, and come down into thick fog. They stumble on the French by a stream. Napoleon sees the Russians leaving the high ground in the middle, takes off his glove, and gives the signal.',l:['Chapter 14',''],g:['austerlitz']},
 64:{t:'Not on parade',b:'The Tsar wants to know why they haven’t started.',
  a:'“We are not on the Empress’ Field where a parade does not begin till all the troops are assembled,” says the Tsar. “That is just why I do not begin, sire,” says {P:kutuzov}. There’s a silence of about a minute. Then he puts his old soldier’s face back on, and gives the order.',
  q:'{P:kutuzov} says it once, and then he obeys. Is that wisdom, or giving up?',
  r:'{P:kutuzov} is in a bad mood, and stalling. The two emperors gallop up, young and cheerful. {tsar} asks why he’s waiting. {P:kutuzov} answers back, and then sends the men forward.',l:['Chapter 15',''],g:['austerlitz']},
 65:{t:'The sky',b:'The French are much closer than anybody thought.',
  a:'{P:andrey} gets everything he asked for: the flag, the battalion running behind him, his moment. It lasts about a page. Then he’s on his back. “How was it I did not see that lofty sky before?” Nothing has happened to the sky. This is one of the most famous pages Tolstoy ever wrote. Read the last paragraph again, slowly.',
  q:'When did you last look up, and really see it?',
  r:'The French come out of the fog five hundred paces away, and the Russians run. {P:kutuzov} is wounded in the cheek. {P:andrey} picks up a fallen flag and leads a charge. Something hits him on the head. He falls on his back and sees the sky.',l:['Chapter 16',''],g:['austerlitz']},
 66:{t:'It can’t be that',b:'{nikolai} gallops across the whole battlefield with a message.',
  a:'The Horse Guards go by him at a gallop, huge and handsome and rich, and for a second he’s jealous. “Only eighteen were left after the charge.” {nikolai} finds that out later. Tolstoy tells you now, while they’re still riding past.',
  q:'He sees French soldiers where the Russians should be, and won’t believe it. When have you refused to see something right in front of you?',
  r:'{bagration} sends {nikolai} with a message for {P:kutuzov} or the Tsar. He’s nearly run down by a cavalry charge. {boris} and {berg} are proud to have been under fire. Then he comes on Russians and Austrians shooting at each other, and refuses to understand that the battle is lost.',l:['Chapter 17',''],g:['austerlitz']},
 67:{t:'The ice',b:'A long, hard one. {nikolai} finds the Tsar.',
  a:'He’s rehearsed this meeting over and over, always in the middle of a victory. Here the Tsar is alone beside a ditch, and {nikolai} can’t make himself ride up. Somebody else does, and gets his hand squeezed. A few pages later “some forty men” go through the ice. Tolstoy puts the two side by side and leaves you with them.',
  q:'Why can’t {nikolai} go up to him?',
  r:'{nikolai} crosses the field among the dead and the wounded, and everyone tells him a different story. He finds {tsar} alone, and is too shy to speak to him. At dusk the beaten army crowds onto a narrow dam under fire. {dolokhov} runs out onto the ice. Others follow, and it breaks.',l:['Chapter 18',''],g:['ice','austerlitz']},
 68:{t:'A fine death',b:'The evening after the battle. The last chapter of Volume One.',
  a:'His hero is standing over him, saying something admiring, and {P:andrey} hears it “as he might have heard the buzzing of a fly.” Napoleon hasn’t changed. Last night {P:andrey} would have given his whole family for this. And notice the little gold icon. The soldiers stole it, and put it back when they saw the Emperor being nice to him.',
  q:'What cured him of Napoleon: the pain, the sky, or meeting him?',
  r:'{P:andrey} lies bleeding on the hill. Napoleon takes him for dead, sees him move, and has him picked up. Later he stops to talk to the captured officers. {P:andrey} doesn’t answer him. The French doctor says that he won’t live, and he’s left with the local people.',l:['Chapter 19',''],g:['painted','austerlitz']},
 69:{t:'Home',b:'A long, happy one. Volume Two. {nikolai} arrives in Moscow with a friend asleep in the sleigh.',
  a:'The first two pages go as fast as he wants the horses to: the streets, the gingerbread shop, the bit of broken plaster, the door handle that turns as loosely as ever. He’s been through three battles, and it’s a door handle that does it. After last week, you’ve earned this one.',
  q:'What’s the first thing you look for when you go home?',
  r:'{nikolai} brings {denisov} home on leave, and is nearly smothered by his family. {natasha} shows him a burn on her arm that she gave herself to prove that she loves {sonya}. She says that {sonya} won’t hold him to his promise. He’s touched, and relieved.',l:['Chapter 1',''],g:['tanya','hussar']},
 70:{t:'What to say about it',b:'Moscow hears that the battle was lost, and waits to be told what to think.',
  a:'For a while nobody at the club mentions Austerlitz. Then “the bigwigs who guided the club’s opinion” come back, and in every corner of Moscow people start saying the same things. It was the Austrians’ fault. The army was magnificent. You were there, so you can mark their answers.',
  q:'Where do you get your opinions about things you didn’t see?',
  r:'{nikolai} enjoys being a young officer on leave, and drifts away from {sonya}. {crostov} plans an enormous dinner for {bagration}. {annamikh} passes on the gossip about {P:elen} and {dolokhov}. People who knew {P:andrey} are sorry that he died so young.',l:['Chapter 2',''],g:['club','truth']},
 71:{t:'Dinner for three hundred',b:'The English Club gives a party for {bagration}.',
  a:'The bravest man in Russia doesn’t know what to do with his hands. He’s given a silver tray with a poem on it, and looks round for help. He’d find it easier to walk across a plowed field under fire, Tolstoy says, and you’ve seen him do that. The dinner really happened, on March 3, 1806. The man who arranged it was Tolstoy’s grandfather.',
  q:'Have you ever been praised in a way that made you want to leave?',
  r:'Three hundred people honor {bagration}, who’s shy and miserable. {pierre} wanders about, gloomy, without his glasses. {nikolai} has a new friend, {dolokhov}. There are verses, toasts and smashed glasses, and {crostov} cries with happiness.',l:['Chapter 3',''],g:['club']},
 72:{t:'An anonymous letter',b:'The same dinner. {pierre} is sitting across the table from {dolokhov}.',
  a:'{pierre} isn’t sure until he hears himself shout. “At the very instant he did this and uttered those words,” Tolstoy says, he knew the answer. He doesn’t act because he’s certain. He’s certain because he has acted. You saw the same thing on the night he got engaged.',
  q:'Have you ever found out what you thought by hearing yourself say it?',
  r:'An anonymous letter says that {P:elen} is {dolokhov}’s lover. At dinner {dolokhov} drinks to pretty women “and their lovers,” and snatches a paper from {pierre}, who challenges him. Next morning they meet in the woods. {pierre} has never held a pistol before.',l:['Chapter 4',''],g:['duel','dolokhovs']},
 73:{t:'In the snow',b:'A short one. The duel.',
  a:'Everyone knew what would happen. {pierre} can’t shoot, and {dolokhov} doesn’t miss. Then neither thing is true. In the sleigh afterward {dolokhov} the bully cries for his mother, and you find out something about him that you wouldn’t have guessed.',
  q:'Does the last page change how you see {dolokhov}?',
  r:'{pierre} stumbles into the deep snow, fires, and hits {dolokhov} in the side. {dolokhov} sinks down, eats some snow, takes aim at {pierre}’s chest, and misses. On the way home he weeps, because he’s sure that the news will kill his mother.',l:['Chapter 5',''],g:['duel','dolokhovs']},
 74:{t:'“It all comes from that!”',b:'{pierre} can’t sleep. In the morning his wife comes in.',
  a:'He goes back over all of it and keeps arriving at the same place. It isn’t the duel. It’s three words that he said in French, because he couldn’t think what else people say. “It all comes from that! Even then I felt it.”',
  q:'Is {P:elen} lying? Read her side of it again.',
  r:'{pierre} lies awake in the room where his father died, and decides that he was wrong to marry without love. {P:elen} comes in and calls him a fool. He says that they should separate. She’ll agree to it for a fortune. He picks up a marble tabletop and nearly kills her. A week later he leaves.',l:['Chapter 6',''],g:['duel','dowry']},
 75:{t:'The lathe',b:'The news reaches Bald Hills.',
  a:'Listen for the wheel. The old prince throws down his chisel, and the lathe goes on turning by itself, creaking, while he tells her. {P:marya} will remember “the dying creak of that wheel” for a long time. He’s the one who screams. She’s the one who asks if they can cry together.',
  q:'They decide not to tell {lise}. Is that kind?',
  r:'{P:kutuzov} writes that {P:andrey} fell with a flag in his hand, and that nobody knows if he’s alive. The old prince is sure that he’s dead, and orders a monument. {marya} goes on hoping. They agree to keep it from {lise} until her baby is born.',l:['Chapter 7',''],g:['baldhills','snuffbox']},
 76:{t:'A March night',b:'Snow, candles, and a house where nobody’s asleep.',
  a:'It’s very quiet. The maids don’t laugh. The old prince walks up and down on his heels. {tikhon} goes in to see to the candles, looks at his master’s face, kisses him on the shoulder, and goes out again without a word. Everyone is pretending not to know what everyone knows.',
  q:'What have you waited up all night for?',
  r:'{lise} goes into labor. The household sits up through a snowstorm, waiting for a doctor from Moscow. A carriage arrives, and {marya} runs to meet it. It’s the doctor. With him, pale and thin and covered in snow, is {P:andrey}.',l:['Chapter 8',''],g:['sofa','spared']},
 77:{t:'Her face',b:'A short one about the birth. It’s a hard chapter, so pick a quiet moment.',
  a:'He left her at Bald Hills because he couldn’t stand their life together. He has come back wanting to do better, and he gets about five minutes. She never reproaches him. That’s what he can’t forget. “I love you all, and have done no harm to anyone; and what have you done to me?”',
  q:'{P:andrey} feels “guilty of a sin he could neither remedy nor forget.” What was it?',
  r:'{P:andrey} kisses {lise}, who doesn’t seem to understand that he’s there. The baby is born, a boy. {lise} dies. The old prince puts his arms round his son and sobs. A few days after the funeral the child is christened, and his grandfather holds him.',l:['Chapter 9',''],g:['sofa']},
 78:{t:'A house full of girls',b:'{nikolai} spends the summer beside {dolokhov}’s bed. By winter the Rostovs’ house is full of music.',
  a:'{natasha} says that {dolokhov} is wicked, and that with him “everything is calculated.” She can’t explain it any better than that. {nikolai} tells her that she doesn’t understand. She’s about fourteen. Keep score.',
  q:'Whose judgment of people do you trust more than your own?',
  r:'{dolokhov} gets better, looked after by his mother and {nikolai}. He says that he’s never yet met a pure woman. That winter the Rostovs’ house is full of young men. {dolokhov} keeps coming, and {natasha} is sure that he’s in love with {sonya}.',l:['Chapter 10',''],g:['tanya','dolokhovs']},
 79:{t:'“I want nothing”',b:'Christmas at the Rostovs’. Something happened before dinner, and nobody will say what.',
  a:'{sonya} has no money and no parents, and she turns down what may be the best offer she’ll ever get. {crostova} presses her. {nikolai} tells her that he loves her, that he won’t promise anything, and that she should think it over. “I want nothing,” she says. Do you believe her?',
  q:'Is {nikolai} being honest with her, or only comfortable?',
  r:'{dolokhov} proposes to {sonya}, and she says no, because she loves someone else. {nikolai} is proud of her. He tells her that he can’t promise to marry her. She tells him that she doesn’t expect it.',l:['Chapter 11',''],g:['dowry']},
 80:{t:'The mazurka',b:'A ball with no host and no hostess, for people who just want to dance.',
  a:'“Only on horse back and in the mazurka was {denisov}’s short stature not noticeable.” For two months he’s been a small, red, shouting man. Then the beat comes round, and he’s somebody else. Nearly everyone has one thing like that. You have to be lucky enough to be there.',
  q:'What do you do that turns you into somebody else?',
  r:'{natasha} wears her first long dress to {iogel}’s ball, and falls in love with everyone she looks at. {sonya} is radiant. {natasha} coaxes {denisov} into dancing, and he’s astonishing. He doesn’t leave her side for the rest of the evening.',l:['Chapter 12',''],g:['iogelpage']},
 81:{t:'The seven of hearts',b:'{dolokhov} invites {nikolai} to a farewell party. There are cards.',
  a:'{dolokhov} tells him the truth: only a fool trusts to luck. He as good as says that he cheats. {nikolai} plays anyway, because not to would look like fear. Then he looks at those broad red hands, and suddenly sees his whole happy home, right down to the bed. It’s a bad time to notice it.',
  q:'“Or are you afraid to play with me?” Why does that work on him?',
  r:'{dolokhov} is keeping the bank at a hotel. {nikolai} has promised his father not to ask for any more money. He bets small, loses, and is teased into betting more. He puts eight hundred rubles on the seven of hearts, and loses.',l:['Chapter 13',''],g:['cards']},
 82:{t:'Forty-three thousand',b:'An hour and a half later.',
  a:'Why forty-three? It’s {dolokhov}’s age and {sonya}’s, added together. He fixed on the number, and then he kept dealing until he got there. To see the size of it: on Day 18 a young Guards officer told you that he makes 230 rubles every four months. This is about sixty years of that.',
  q:'When could {nikolai} have stopped?',
  r:'{nikolai} goes on losing, and can’t understand why this is happening to him. {dolokhov} stops when the debt reaches forty-three thousand rubles. “Your cousin is in love with you, I know,” he says. {nikolai} says that he’ll pay him tomorrow.',l:['Chapter 14',''],g:['cards']},
 83:{t:'One, two, three',b:'{nikolai} goes home. They’re singing.',
  a:'He owes more than he can say out loud. Then his sister takes a breath, and there’s nothing in the world but the next note. “All this misery, and money, and {dolokhov}, and anger, and honor—it’s all nonsense… but this is real.” It lasts exactly as long as the song.',
  q:'What piece of music has done that for you?',
  r:'At home everybody’s happy, and they want {natasha} to sing. {nikolai} can’t bear it. Then she starts, and for a few minutes nothing exists but the music. He finds that he’s singing along.',l:['Chapter 15',''],g:['tanya','cards']},
 84:{t:'It happens to everyone',b:'Two hard conversations, in two different rooms.',
  a:'He’s sick with shame, and what comes out of his mouth is breezy and rude: “It happens to everyone!” His father doesn’t shout. He looks at the floor and says yes, it does. That’s what breaks {nikolai}.',
  q:'Has anyone ever been kinder to you than you deserved? What did it do?',
  r:'{nikolai} tells his father that he’s lost forty-three thousand rubles. {crostov} says that he’ll try to raise it. Across the house {denisov} proposes to {natasha}, who’s so sorry for him that she can hardly say no. He leaves the next day. {nikolai} pays {dolokhov}, and goes back to the army.',l:['Chapter 16',''],g:['firstdraft','cards']},
 85:{t:'The screw',b:'Part Two. {pierre} is stuck at a post station, waiting for horses.',
  a:'“What is bad? What is good? What should one love and what hate? What does one live for?” {pierre} has got to the bottom of everything and found nothing there. Notice that he’s almost enjoying it. Notice, too, that there’s a woman in the room trying to sell him some slippers.',
  q:'When do the big questions come for you? Is it usually in a waiting room?',
  r:'On his way to Petersburg {pierre} waits at Torzhok, turning the same questions round and round. An old man with bright eyes and a skull on his ring comes in, has his tea, reads his book, and looks at him.',l:['Chapter 1',''],g:['masons']},
 86:{t:'The stranger',b:'The old man already knows who {pierre} is.',
  a:'Look at what does the convincing. {pierre} believes him because of his voice and his eyes and how sure he is, and dreads finding a weak spot in the argument. Then the old man says something that nobody has said to him before. “You are young, you are rich, you are clever, you are well educated. And what have you done with all these good gifts?”',
  q:'Who has ever told you the truth about yourself, and been right?',
  r:'The stranger is {bazdeev}, a Freemason. He tells {pierre} that he’s unhappy because he doesn’t know God, and that he’s wasted his life. {pierre} agrees with every word and asks for help. By the time the old man has gone, he believes.',l:['Chapter 2',''],g:['masons']},
 87:{t:'The seventh virtue',b:'A long one. {pierre} is taken to a house in Petersburg, and blindfolded.',
  a:'There are seven virtues, and {pierre} can remember six. The one he’s forgotten is the love of death. Tolstoy is funny about all this, the slipper, the trouser leg, the hair caught in the knot. He never quite laughs at {pierre}. Work out where you stand.',
  q:'Have you ever joined something that looked silly from the outside and felt true from the inside?',
  r:'{pierre} says that he believes in God, and is taken to a lodge. Left alone with a skull and a coffin, he’s frightened and happy. He’s told the order’s aims and its virtues, gives up his watch and his wedding ring, takes off a boot, and confesses that his weakness is women.',l:['Chapter 3',''],g:['masons']},
 88:{t:'The full light',b:'The rest of the ceremony.',
  a:'About to lie down on a carpet in one slipper, {pierre} thinks, “Aren’t they laughing at me?” It only lasts a moment. He looks at the serious faces, decides that he can’t stop halfway, and tries to feel what he felt before. Then he does feel it. It isn’t so different from how he got married.',
  q:'Does it matter if a feeling started out as pretending?',
  r:'Blindfolds, swords, an oath, an apron, a trowel, and three pairs of gloves, one of them for the woman he’ll honor most. {pierre} is let into the brotherhood. He goes home feeling as if he’s been away for years.',l:['Chapter 4',''],g:['masons']},
 89:{t:'“Go!”',b:'Three minutes. {P:vasili} drops in.',
  a:'{P:vasili} pulls {pierre}’s arm downward and starts talking, the way he always has. “Say ‘yes,’ and I’ll write to her myself.” On Day 51 that would have been enough. This time {pierre} opens the door for him.',
  q:'What’s the hardest thing you ever said no to?',
  r:'{P:vasili} comes to patch up the marriage, and {pierre} can hardly get a word in. Then he tells him to go. A week later he gives the Masons a large sum for charity and leaves for his estates, to do something for his serfs.',l:['Chapter 5',''],g:['masons','serfs']},
 90:{t:'A man of great merit',b:'{anna} gives another party. Compare the first two.',
  a:'It’s the third evening you’ve spent here, and nothing has moved. What changes is what’s being served. First it was a French vicomte, then a diplomat from Berlin, and now it’s {boris}. And listen to her about {pierre}: “I was against this marriage even then.” Go back to Day 50 and check.',
  q:'Who in your life has always known best, afterward?',
  r:'Everyone blames {pierre} for the duel and is sorry for {P:elen}. Napoleon has crushed Prussia, and the second war is starting. {boris} is the novelty at {anna}’s party, and plays it perfectly. {P:elen} tells him that he absolutely must come and see her.',l:['Chapter 6',''],g:['jena','salon']}
});
Object.assign(WHODAY,{60:'andrey dolgorukov bilibin kutuzov tsar',61:'kutuzov weyrother andrey langeron miloradovich',62:'nikolai bagration dolgorukov',63:'kutuzov',64:'kutuzov tsar andrey miloradovich francis',65:'andrey kutuzov nesvitsky',66:'nikolai bagration boris berg konstantin',67:'nikolai tsar dolokhov',68:'andrey repnin larrey',69:'nikolai natasha denisov sonya crostova petya vera',70:'crostov nikolai annamikh bagration shinshin',71:'bagration crostov nikolai pierre dolokhov denisov',72:'pierre dolokhov nikolai nesvitsky denisov',73:'pierre dolokhov denisov nesvitsky nikolai',74:'pierre elen',75:'oldprince marya lise kutuzov',76:'lise marya oldprince nurse tikhon andrey',77:'lise andrey oldprince littlen marya',78:'dolokhov mivanovna nikolai natasha sonya',79:'sonya nikolai dolokhov natasha crostova',80:'natasha denisov sonya iogel nikolai',81:'nikolai dolokhov',82:'nikolai dolokhov',83:'natasha nikolai denisov sonya',84:'nikolai crostov natasha denisov crostova',85:'pierre bazdeev',86:'bazdeev pierre',87:'pierre willarski',88:'pierre willarski morio',89:'pierre vasili',90:'anna boris elen ippolit aunt vasili'});

addT('pierre',{71:'He’s let his hair grow and stopped wearing his glasses, because she told him to.',72:'He’s afraid to look at {dolokhov}. Then he’s leaning across the table.',73:'He runs toward the man he has shot, nearly in tears.',74:'His father’s nature shows itself in him. You met his father once, for two minutes.',85:'A screw with a stripped thread, going round and round in the same hole.',86:'Nobody has ever asked him what he’s done with his gifts.',87:'He’s good at obeying. He says that it feels like a joy. Is that a virtue?',88:'He’d like to give them everything he has, and gives what the others give, in case it looks like pride.',89:'Compare how he behaved with {P:vasili} on Day 51.',90:'He isn’t in this chapter. Everybody in it is talking about him.'});
addT('andrey',{60:'He asks {P:dolgorukov} twice what Napoleon is like. He doesn’t get an answer.',61:'He’s finally told somebody the truth about what he wants. He told the fog.',64:'“That may be the very standard with which I shall lead the army.”',65:'He was annoyed that he couldn’t see how the fight over the mop came out.',68:'“To whom should I say that?” He’d like to pray, and doesn’t know who’s there.',70:'Moscow thinks that he’s dead. Hardly anybody mentions him.',75:'His father and his sister hear the same news and draw opposite conclusions.',76:'He’s been to the edge and come back, and walks in with the doctor.',77:'“My darling.” He’d never used the word to her before.'});
addT('women',{69:'{sonya} gives back a promise so that he won’t feel trapped by it. What did that cost her?',70:'{annamikh} feels sorry for {pierre}, and not at all for {P:elen}.',74:'{P:elen} says plainly what most of the women in this book only hint at.',75:'{marya} has bad news, and can’t say it to a woman who’s happy.',76:'The midwife tells {marya} that young ladies shouldn’t know anything about it.',77:'What did {lise} ever ask for, in the seventy-seven days you’ve known her?',79:'A dowerless orphan says no. “From the point of view of the old countess and of society it was out of the question.”',80:'“She can do anything with me!” says {denisov}. It’s one evening in the year when that’s true.',84:'{natasha} wants to refuse him herself. Her mother does it for her.',88:'There’s a pair of gloves for a woman, and no women in the room.',90:'A wronged wife is welcome anywhere, as long as she looks wronged.'});
addT('acting',{61:'“A geography lesson!” Everyone at the table is performing, except the man who’s asleep.',64:'{P:kutuzov} puts on the face of a subordinate who obeys without thinking.',67:'He’s composed so many speeches to the Tsar. All of them were for a different day.',68:'Napoleon stops to be gracious to the prisoners. {P:andrey} watches him do it.',70:'The whole club agrees on what to say.',71:'{bagration} can’t act, and it’s torture to watch.',72:'{dolokhov} proposes a toast with a serious face.',82:'“I had a splendid card all ready.” {nikolai} pretends that he’s been enjoying it.',84:'He’s ashamed, so he sounds bored.',87:'{pierre} tries to stir up the right emotions by looking around the room.',90:'{P:elen} has learned a new expression for when her husband is mentioned. She doesn’t know what it means.'});
addT('chance',{60:'A hundred and sixty thousand people, and a hand moves on a dial.',61:'“If he could attack us, he would have done so today,” says the man with the plan.',63:'Two columns cross, and thousands of men stand still for an hour.',65:'The enemy was supposed to be a mile and a half away.',66:'{bagration} sends a question that can’t be answered before evening. It’s the most useful order of the day.',73:'“Taking its course independently of men’s will.” Could anyone have stopped it?',76:'He meets the doctor at the last post station. A day later, and he’d have missed everything.',81:'The seven goes to the right instead of the left.',82:'“And when did it begin?” {nikolai} looks for the moment. {pierre} asked the same question on Day 51.',85:'If there had been fresh horses at Torzhok, {pierre} would never have met him.'});
addT('body',{61:'{P:kutuzov}’s nose answers the plan of attack.',65:'One soldier has one end of a mop and one has the other.',68:'He hears Napoleon the way you hear a fly.',69:'{natasha} touches her brother’s new mustache.',71:'What does {bagration} do with his hands?',74:'{pierre} was told to take his glasses off on Day 51. He’s wearing them again.',76:'{lise}’s lip goes up, out of habit, and it isn’t a smile.',77:'Her lip, one last time.',81:'Broad, reddish hands with hair on the wrists. {nikolai} can’t stop looking at them.',84:'His father’s neck goes red, all the way round.',89:'{P:vasili} pulls the arm downward. It doesn’t work.'});
addT('servants',{61:'“Tit, I say, Tit!” The coachman teases the cook while {P:andrey} dreams about glory.',67:'The army’s destroyed. “Go, Tit! Thresh a bit!” It’s the same joke.',69:'Prokofy sees him first, and forgets how to announce him.',74:'The valet waits with the coffee. {P:elen} won’t start until he’s gone.',76:'The men carry in the sofa. The nurse breaks a rule to come and sit.',84:'Forty-three thousand rubles. It’ll come from the estates, which means from the people who work on them.',85:'A woman in a torn cloak, holding up a pair of goatskin slippers.',86:'“Have you ever thought of your tens of thousands of slaves?”',89:'He’s going to help his serfs. He hasn’t asked them how.'});
addT('napoleon',{60:'“He is a man in a gray overcoat,” says {P:dolgorukov}. That’s all he noticed.',62:'He promises to stay out of danger if they fight well, and to come and be killed if they don’t.',63:'You finally see him. He’s in a good mood.',68:'Close up. What did you expect?',72:'Three months after losing to him, Moscow is drinking toasts.',85:'{pierre} isn’t thinking about Napoleon at all anymore.',90:'“Bonaparte” again, at {anna}’s. Nothing that happened has changed what she calls him.'});

Object.assign(PG,{
 austerlitz:{k:'history',d:60,t:'The battle of the three emperors',s:'December 2, 1805, and what each side thought it was doing.',
  b:[['The plan',`<p>There were about 75,000 French, and nearly 90,000 Russians and Austrians, outside a small town in Moravia. {weyrother}’s idea was to march most of the allied army downhill, smash the French right, and swing round behind the rest.</p>`],
     ['The trap',`<p>It was exactly what Napoleon wanted. He’d taken his own men off the best high ground, to look weak. He’d asked for a meeting. When {P:dolgorukov} came to his camp he acted nervous, and made sure that his visitor saw some soldiers getting ready to leave. Even the fight at Wischau, the one {nikolai} missed, was lost on purpose.</p><p>He had potatoes and fried onions for supper, slept a little, and got up on the anniversary of his coronation.</p>`,63],
     ['The sun',`<p>The fog hid the French at the foot of the hill. At about nine it burned off, and thousands of bayonets came up the slope catching the light. The French called it the sun of Austerlitz.</p>`,65],
     ['The cost',`<p>The French lost about 8,000 killed and wounded. The allies lost around 27,000, counting prisoners, which was close to a third of the army. Austria asked for peace, and the Russians withdrew.</p>`,68]],
  x:['tsarcult','ice','retreat'],src:[['World History Encyclopedia: Battle of Austerlitz','https://worldhistory.org/article/2253']]},
 ice:{k:'history',d:67,t:'How many went through the ice?',s:'Somewhere between three and twenty thousand.',
  b:[['The bulletin',`<p>After the battle Napoleon announced that thousands upon thousands of Russians had drowned in the frozen ponds. Most accounts give his figure as 20,000. Generals put it in their memoirs. Even {tsar} is supposed to have repeated it, years later.</p>`],
     ['Then they let the water out',`<p>The ponds were drained soon afterward. At the bottom there were about thirty cannons, a hundred and fifty horses, and the bodies of two or three men.</p>`],
     ['What Tolstoy wrote',`<p>“Some forty men.” He’d read the histories, and could have used the big number. He chose a small one, and a narrow dam where an old miller used to sit and fish.</p>`]],
  x:['austerlitz','truth'],src:[['Smithsonian Magazine: Napoleon and the ponds','https://www.smithsonianmag.com/smart-news/napoleon-ridley-scott-trailer-180982506/'],['English Historical Review, 1902: The Ice Incident at Austerlitz','https://zenodo.org/record/2107068/files/article.pdf']]},
 painted:{k:'history',d:68,t:'The same scene, painted',s:'A captured Russian prince is brought to Napoleon. You’ve just read it. You can also go and look at it.',
  b:[['The prince was real',`<p>Nikolai Repnin commanded a squadron of the Horse Guards and was captured in the charge that {nikolai} got out of the way of. He was brought to Napoleon on the battlefield, and wasn’t freed until 1807.</p>`],
     ['The painting',`<p>François Gérard finished it in 1810, and it hangs at Versailles. General Rapp gallops up, bareheaded, with one arm flung back to show what he’s brought. Behind him come the captured flags, and a prisoner in a white uniform. Napoleon sits perfectly still on a white horse.</p>`],
     ['The man on the ground',`<p>Look in front of the horse. A wounded soldier is lying there with his arm stretched out to the Emperor. Tolstoy has a wounded man on the ground, too. His is looking past all of them, at the sky.</p>`]],
  x:['austerlitz','truth'],src:[['World History Encyclopedia: Gérard’s painting','https://www.worldhistory.org/image/17579/battle-of-austerlitz/'],['Wikipedia: Nikolai Repnin-Volkonsky','https://en.wikipedia.org/wiki/Nikolai_Repnin-Volkonsky']]},
 club:{k:'place',d:70,t:'The English Club',s:'It had hardly any English members.',
  b:[['Who went there',`<p>English merchants started it in Moscow in about 1770. By 1806 a visitor could joke that there weren’t three Englishmen in it. It was where Moscow’s gentlemen went to eat, play cards, and find out what they thought.</p>`],
     ['The dinner was real',`<p>So was the date. Two people who were there wrote it down: Robert Ker Porter, a painter visiting from Britain, and Stepan Zhikharev, a student who kept a diary. Zhikharev’s came out in 1859, just in time. Tolstoy took the order of the dinner, the toasts and both sets of verses from it. The hero sitting between two Alexanders is Zhikharev’s, too.</p>`],
     ['The host',`<p>The diary also says who arranged the real dinner. It was Count Ilya Andreevich Tolstoy, the novelist’s grandfather, and the model for {crostov}. He was just as generous, and just as bad with money.</p>`]],
  x:['tanya','salon'],src:[['Podnotes: the dinner for Bagration','https://podbay.fm/p/war-and-peace-podnotes-a-study-guide/e/1778905057'],['Zhikharev’s diary, March 4, 1806 (in Russian)','https://fershal.narod.ru/Memories/Texts/Zhikharev/Zhikharev_6.htm'],['These chapters, with scholars’ notes (in Russian)','https://literatura5.narod.ru/tolstoy_w-i-mir-t2-ch1-gl1-3.html'],['Aylmer Maude, The Life of Tolstoy (spoilers)','https://gutenberg.org/files/52242/52242-h/52242-h.htm']]},
 duel:{k:'life',d:72,t:'How a duel worked',s:'It was against the law, and everyone knew the rules.',
  b:[['The rules',`<p>Each man brought a friend, called his second, whose first job was to talk him out of it. If that failed, the seconds paced out the ground and marked two barriers, usually ten paces apart. At the signal both men walked toward the barriers. You could fire whenever you liked. If you’d fired, you had to stay at your barrier and wait.</p>`],
     ['How dangerous it was',`<p>Very. In France the distance was usually twenty-five or thirty-five paces. Peter the Great had made dueling a hanging offense, and people went on doing it anyway.</p>`],
     ['The poet in the snow',`<p>In 1837 Russia’s greatest poet, Alexander Pushkin, was shot in a duel over his wife. The other man fired first. Pushkin fell in the snow, said that he could still shoot, and fired from the ground. He died two days later. Tolstoy’s first readers knew that story very well.</p>`,73],
     ['The real {dolokhov}',`<p>Fyodor Tolstoy, “the American,” is said to have killed eleven men this way.</p>`]],
  x:['dolokhovs','club'],src:[['Russia Beyond: how noblemen used to duel','https://www.rbth.com/history/327002-duels-in-the-russian-empire'],['Times Higher Education: Pushkin’s duels','https://www.timeshighereducation.com/node/90317'],['Gateway to Russia: Pushkin’s last duel','https://www.gw2ru.com/arts/226110-pushkin-last-duel']]},
 spared:{k:'book',d:76,t:'He was supposed to die',s:'Tolstoy invented {P:andrey} so that he could be killed at Austerlitz.',
  b:[['A brilliant young man',`<p>In the spring of 1865 a relative wrote to ask Tolstoy who {P:andrey} was based on. Nobody, he told her. For the battle of Austerlitz he’d needed “a brilliant young man to be killed.” It’s awkward to describe somebody who has nothing to do with the rest of the book, so he’d made him the old prince’s son.</p><p>“Then he began to interest me,” Tolstoy went on, and he saw a part for him later in the book, “and I pardoned him, and only wounded him badly instead of killing him.”</p>`],
     ['Go back and look',`<p>If Day 68 read to you like a death, it was meant to be one, at first. {P:andrey} walks up the stairs tonight because his author couldn’t do without him.</p>`],
     ['The woman who asked',`<p>Her name was Louise Volkonskaya, and she was married to a cousin of Tolstoy’s. The editors of his letters add one thing in a footnote. He’d already borrowed something from her for the book, and given it to {lise}.</p>`,77]],
  x:['sofa','began'],src:[['Tolstoy to Louise Volkonskaya, May 3, 1865 (in Russian)','https://github.com/tolstoydigital/TEI/blob/master/texts/letters/v61_111_L_I_Volkonskoj.xml'],['Presidential Library: the drafts of War and Peace (spoilers)','https://prlib.ru/en/node/668082']]},
 sofa:{k:'place',d:76,t:'The leather sofa',s:'The servants carry it out of {P:andrey}’s study. You can still go and see it.',
  b:[['Where it is now',`<p>In today’s chapter the men carry “the large leather sofa” from {P:andrey}’s study into the bedroom. The real one is in Tolstoy’s study at Yasnaya Polyana. He was born on it in 1828, and so were most of his children.</p>`],
     ['While he was writing this',`<p>Sofya had their first child in 1863, the year he began the book, and three more before he finished it. He knew what a house sounds like on a night like that. She made the clean copies.</p>`]],
  x:['baldhills','spared'],src:[['Google Arts & Culture: a tour of Tolstoy’s home','https://artsandculture.google.com/story/take-a-tour-through-tolstoy-39-s-home/sgUBH6aQhs50cA?hl=en'],['Strangers Guide: Dead and Kicking Writers','https://strangersguide.com/articles/dead-and-kicking-writers']]},
 iogelpage:{k:'life',d:80,t:'{iogel}’s balls',s:'He was a real dancing master, and something came of his parties.',
  b:[['Who met there',`<p>When Tolstoy says that girls met their husbands at {iogel}’s, he isn’t making it up. Alexander Pushkin had gone to his children’s balls as a boy. In December 1828 he went to another one, and met Natalia Goncharova, who was sixteen. She became his wife.</p>`],
     ['Who spoke for him',`<p>Pushkin asked Count Fyodor Tolstoy, an old friend of her family, to put in a word. That’s “the American” again, the man who went into {dolokhov}.</p>`],
     ['The new dance',`<p>The mazurka came from Poland, and it left a lot up to the man. That’s how {denisov} can surprise {natasha}, and why {iogel} won’t admit that it’s the real thing.</p>`]],
  x:['duel','tanya'],src:[['Moscow parks: Pushkin’s Oak','https://qr.gbumac.ru/?p=15459'],['Pushkin Today: dance in Eugene Onegin','https://publish.iupress.indiana.edu/read/puskin-today/section/53339a23-00bf-4b63-b5fc-33f91b432d03'],['The Goncharov house','https://mansions.updk.ru/en/mansions/154302/']]},
 cards:{k:'life',d:81,t:'How to lose at faro',s:'There’s nothing to be good at. That’s the point of it.',
  b:[['The game',`<p>One man keeps the bank and deals. Everybody else picks a card and puts money on it. The banker turns up cards, one to his right, one to his left. If yours falls on the right, you lose. On the left, you win. You can bend a corner of your card to raise the bet.</p><p>That’s all there is to it. It takes no skill, unless the banker is cheating.</p>`],
     ['Tolstoy’s own losses',`<p>In January 1855, as an officer in the Crimea, Tolstoy sat down to cards and lost thousands of rubles. The big house at Yasnaya Polyana, where he was born, was sold to cover it, taken apart and carted away. His descendants tell it differently, and say that he couldn’t afford the repairs. In 1862, just before his wedding, he lost another thousand at billiards.</p>`],
     ['The other famous game',`<p>Pushkin’s story “The Queen of Spades” is about faro too, and a man who thinks he knows how to win. It’s about thirty pages long, if you want something for the weekend.</p>`]],
  x:['dolokhovs','duel'],src:[['The Mystery of Germann’s Failure: the rules of faro','https://www.pushkiniana.org/index_php/vol11-articles/181-solodkaia-article11.html'],['Gateway to Russia: how Tolstoy lost his home at cards','https://www.gw2ru.com/arts/241495-how-leo-tolstoy-lost-his-entire-home-playing-cards'],['Footnotes and Tangents: Tolstoy the gambler (spoilers)','https://footnotesandtangents.substack.com/p/the-house-of-love-and-ruin']]},
 masons:{k:'history',d:86,t:'Who the Freemasons were',s:'Blindfolds, good works, and a great deal of reading.',
  b:[['In Russia',`<p>Freemasonry came to Russia in the 1700s, and educated noblemen took to it. It gave them somewhere to talk about virtue. Catherine the Great got frightened after the French Revolution. She locked up its best-known Russian member, the publisher Nikolai Novikov, in 1792, and within two years the lodges had closed. Under {tsar} they came back, and it was fashionable again.</p>`],
     ['{bazdeev}',`<p>He’s based on Osip Pozdeev, a real Moscow Mason. Tolstoy changed two letters. In the first draft the old man comes to {pierre}’s hotel on purpose, to convert him, and stays from noon until late at night. Making it an accident at a post station came later.</p>`],
     ['Tolstoy’s homework',`<p>On November 15, 1866, Tolstoy sat in a Moscow museum until three o’clock, reading the Masons’ own manuscripts. He wrote to his wife that they were very interesting, and that they’d depressed him all day. “What’s sad is that all these Masons were fools.” Then he went to the gym.</p><p>See whether you’d have guessed that from the chapter.</p>`,87]],
  x:['salon','began'],src:[['LitCharts: Volume 2, Part 2 (spoilers)','https://assets.litcharts.com/lit/war-and-peace/volume-2-part-2-chapters-1-4'],['Tolstoy to his wife, November 15, 1866 (in Russian)','https://github.com/tolstoydigital/TEI/blob/master/texts/letters/v83_059_a15.xml'],['Wikipedia: history of Freemasonry in Russia','https://en.wikipedia.org/wiki/History_of_Freemasonry_in_Russia'],['Presidential Library: 300 years of Masonry','https://prlib.ru/en/node/681697']]},
 firstdraft:{k:'book',d:84,t:'The chapters he added later',s:'In Tolstoy’s first draft nobody danced, and nobody sang.',
  b:[['What was always there',`<p>Tolstoy’s first version of this part has the dinner, the duel, the birth and the night of cards. {nikolai} loses, {dolokhov} gloats, his father is told, and he goes back to his regiment.</p>`],
     ['What wasn’t',`<p>The homecoming on Day 69 was only mentioned. {natasha} told her brother about {sonya} in a sleigh, on the way to hire the gypsies. There was no {iogel}, no mazurka, no song when {nikolai} comes home ruined, and no proposal from {denisov}.</p><p>Tolstoy came back to a run of chapters about defeat, death and debt, and put the happy ones in.</p>`],
     ['Try taking them out',`<p>Everything still happens. It just doesn’t hurt as much. You have to have been in that house, with everyone talking at once, before he can walk in with that news.</p>`]],
  x:['iogelpage','tanya','began'],src:[['The writing of War and Peace, from the scholarly edition (in Russian, spoilers)','https://github.com/tolstoydigital/TEI/blob/master/texts/comments/v16_019_141_Istorija_pisanija_i_pechatanija_Vojny_i.xml']]},
 jena:{k:'history',d:90,t:'Meanwhile, in Prussia',s:'How a country lost a war in one day.',
  b:[['October 14, 1806',`<p>In 1805 Prussia had stayed out of it, while {anna}’s guests waited for it to come in. A year later it went to war with Napoleon on its own account. Its army was still living on the reputation it had won under Frederick the Great. The French beat it twice on the same day, at Jena and at Auerstedt. Thirteen days later Napoleon rode into Berlin.</p>`],
     ['At the tomb',`<p>He went to see where Frederick was buried. He’s said to have told his marshals that if this man were alive, they wouldn’t be standing there.</p>`],
     ['Where that leaves the Russians',`<p>Marching west again, to help an ally who hasn’t got an army left. You’ve read that one before.</p>`]],
  x:['ulm','austerlitz'],src:[['World History Encyclopedia: Jena-Auerstedt','https://www.worldhistory.org/article/2256/battle-of-jena-auerstedt'],['Wikipedia: the fall of Berlin','https://en.wikipedia.org/wiki/Fall_of_Berlin_(1806)']]}
});
/* the snuffboxes go on turning up */
PG.snuffbox.b[1][1]=PG.snuffbox.b[1][1].replace('<p data-d="55">And','<p data-d="55">And').concat('<p data-d="61">At the council of war, {langeron} twirls one by its corners so that he won’t have to listen.</p>');

LEC.push(
 {id:'lecture-10',at:66,date:'March 7',t:'What the sky is for',pic:'cloud1',s:'You read it yesterday. It’s worth reading twice.',
  b:[['',`<p>Yesterday a man who wanted to be famous lay on his back and saw the sky. If you went through it quickly, go back and read the last paragraph again. It takes a minute.</p>`],
     ['The mop',`<p>Look at what he’s doing just before. {P:andrey} is watching two men pull at opposite ends of a mop, the kind you clean a cannon with. He wants to see who gets it. Then something hits him on the head, and he’s annoyed, because now he can’t see.</p><p>There’s no speech. The last thing he cares about, before everything changes for him, is a mop.</p>`],
     ['The clock and the sky',`<p>On Monday Tolstoy called the battle a clock. A hundred and sixty thousand people turn the wheels, and one hand moves a little. From the inside, each of them thinks that he’s moving it. {P:andrey} thought so more than anyone. The sky may be the first thing he’s looked at in months that has no use for him.</p><p>“All is vanity, all falsehood, except that infinite sky.” You don’t have to agree. He’s just been hit on the head. But you know what he was ready to trade for a moment of glory. He said it to himself on Tuesday, in the fog.</p>`],
     ['The same morning',`<p>In today’s chapter {nikolai} is galloping across the same field, and can’t believe what he’s looking at. One of them has suddenly seen something, and one of them won’t. Hold on to both.</p>`]],
  ask:'When did something make you feel small, in a good way?',x:['austerlitz','tsarcult'],src:[['World History Encyclopedia: Battle of Austerlitz','https://worldhistory.org/article/2253']]},
 {id:'lecture-11',at:73,date:'March 14',t:'The war comes home',pic:'gerome',s:'You finished Volume One on Tuesday. Then Tolstoy started another battle, at a dinner table.',
  b:[['',`<p>Congratulations, first of all. Volume One is sixty-eight chapters and about nine hours of reading. After that Tolstoy let you go home to Moscow, and for a day or so everyone was hugging.</p>`],
     ['Put them side by side',`<p>Now look at the rest of the week. There’s a banquet for a hero who doesn’t know where to put his hands. People who weren’t there explain what happened at Austerlitz. Then there’s a clearing in the snow, on a misty morning, and a signal. Nobody can see very well. The man who can’t shoot hits, and the man who can’t miss misses.</p><p>It’s Austerlitz again, with two soldiers.</p>`],
     ['It started by itself',`<p>There’s a sentence near the beginning of today’s chapter. The affair “could no longer be averted but was taking its course independently of men’s will.” He could have written that about the war. Everybody there wants to stop. The seconds try. {pierre} says himself that it’s stupid. And they load the pistols.</p>`],
     ['One more thing about {dolokhov}',`<p>On the last page you’re told something about him that doesn’t excuse anything, and makes it harder to be done with him. Tolstoy likes to do that with people you’ve made up your mind about. Be ready for it.</p>`]],
  ask:'What’s the stupidest thing you ever went through with because you’d already started?',x:['duel','club'],src:[['Russia Beyond: how noblemen used to duel','https://www.rbth.com/history/327002-duels-in-the-russian-empire']]},
 {id:'lecture-12',at:80,date:'March 21',t:'What we missed about {lise}',pic:'kramskoi',s:'She was in the book for seventy-seven days, and it was easy to smile at her.',
  b:[['',`<p>{lise} died on Thursday. Today’s chapter is a ball. Before the music starts, it’s worth a few minutes to think about her.</p>`],
     ['A lip',`<p>For two and a half months Tolstoy has kept telling you about her upper lip. It was short, it was downy, it lifted off her teeth. It was charming and a bit silly, and so was she. She talked about people and parties. She was afraid of the country, and afraid of her father-in-law. Her husband could hardly stand to be in a room with her, and it was easy to see it his way.</p>`],
     ['The same lip',`<p>Then he uses it one last time. She’s dead, and “the same expression was on her charming childlike face with its upper lip covered with tiny black hair.” Her face hasn’t changed at all. What’s changed is that now you can hear what it’s saying. “Ah, what have you done to me?” She’d been saying it since the first party. It sounded like chatter.</p>`],
     ['Who did it?',`<p>Nobody was cruel to her on purpose. {P:andrey} was bored. The old prince was the old prince. {P:marya} loved her, and lied to her to be kind. And the book itself had been telling us that she was a minor character. Then it turned round and showed us what that was like for her.</p>`],
     ['Tonight',`<p>In today’s chapter they dance. It’s nine months later, in another house, and everyone’s young. Nobody in the ballroom is thinking about her, and Tolstoy doesn’t apologize for that. You can think about her, though.</p>`]],
  ask:'Who have you underestimated?',x:['sofa','iogelpage'],src:[['Merezhkovsky, L. Tolstoy and Dostoevsky, 1901 (spoilers)','https://sourcelibrary.org/book/-merezhkovsky/read?part=4']]},
 {id:'lecture-13',at:87,date:'March 28',t:'Are we allowed to laugh?',pic:'lodge',s:'{pierre} takes off one boot and tries to become a better person.',
  b:[['',`<p>It’s funny. Let’s get that out of the way. A very large man is standing in a dark room with one trouser leg rolled up, trying to remember a list.</p>`],
     ['And it isn’t',`<p>A few weeks ago he shot a man, and then he nearly killed his wife. He’s been asking what anything is for, and not getting an answer. Then an old man at a post station told him that he’d wasted his life, and that he could change it. Of course he went. You might have gone too.</p>`],
     ['What Tolstoy thought of it',`<p>He read up on the Masons, and he didn’t think much of them. It leaks out in the details: the hair caught in the knot, and the solemn explanation of what a hieroglyph is, to somebody who knows perfectly well what a hieroglyph is.</p><p>But he doesn’t make fun of what {pierre} wants. He couldn’t. Tolstoy spent his own life drawing up rules for himself, breaking them, and starting again.</p>`],
     ['Two questions',`<p>So there are two things to watch from here. Is this thing that he’s joining any good? And is the thing that he’s looking for any good? They don’t have to have the same answer.</p>`]],
  ask:'What’s the most sincere thing you’ve ever done that would look ridiculous in a photograph?',x:['masons'],src:[['LitCharts: Volume 2, Part 2 (spoilers)','https://assets.litcharts.com/lit/war-and-peace/volume-2-part-2-chapters-1-4'],['Grunge: Tolstoy’s lists and rules','https://www.grunge.com/483282/leo-tolstoys-crazy-real-life-story']]}
);

/* pictures. AFTER holds the ones that wait until the chapter is read */
Object.assign(PIC,{
 savary:{a:'Unknown illustrator',t:'Napoleon’s envoy, General Savary, with {tsar}',s:'cc',u:66554920,p:1,n:'He’s come to propose a meeting.'},
 hud_plan:{a:'Stanislav Hudeček',t:'The plan is read aloud, from a Czech edition, 1923',s:'cc',u:155553222,p:1},
 bacler:{a:'Louis-Albert Bacler d’Albe',t:'The Eve of the Battle of Austerlitz, 1808',s:'cc',u:31053108,l:1,n:'The French camp that night, painted by Napoleon’s own mapmaker.'},
 hud_night:{a:'Stanislav Hudeček',t:'A flash in the fog, from a Czech edition, 1923',s:'cc',u:155553220,p:1},
 vorders:{a:'Carle Vernet and Jacques Swebach',t:'Napoleon at Austerlitz, print, early 1800s',s:'cc',u:8706562,p:1,l:1,n:'It looks this tidy only from above.'},
 hud_kutuzov:{a:'Stanislav Hudeček',t:'{P:kutuzov} greets the men, from a Czech edition, 1923',s:'cc',u:155553219,p:1},
 miloradovich:{a:'George Dawe',t:'Mikhail Miloradovich, 1820s',s:'cc',u:33797455},
 langeron:{a:NOART,t:'Count Langeron',s:'td'},
 cloud1:{a:'John Constable',t:'Cloud Study, 1821',s:'cc',u:22009346,l:1,n:'There’s nothing else in the picture.'},
 cloud2:{a:'John Constable',t:'Cloud Study, 1821',s:'cc',u:21994327,l:1,n:'The same painter, on another day.'},
 hud_charge:{a:'Stanislav Hudeček',t:'The charge, from a Czech edition, 1923',s:'cc',u:155553228,p:1},
 willewalde:{a:'Bogdan Willewalde',t:'The Horse Guards Capture a French Standard at Austerlitz, 1884',s:'cc',u:8831928,l:1},
 mazurovsky:{a:'Viktor Mazurovsky',t:'The Fight for the Banner, 1910–12',s:'cc',u:12211270,n:'The same moment, by another painter.'},
 samokishaust:{a:'Nikolai Samokish',t:'Russian Cavalry Returning from the Attack at Austerlitz, 1885',s:'cc',u:79714357,l:1,n:'The ones who came back.'},
 rugendas:{a:'Johann Lorenz Rugendas',t:'The Great Battle of Austerlitz, print',s:'cc',u:161432527,p:1,l:1},
 toll:{a:'George Dawe’s workshop',t:'Karl Toll, later a general',s:'cc',u:1273694,n:'The officer who did ride up to the Tsar. A four-volume life of him was in Tolstoy’s library.'},
 larrey:{a:'Anne-Louis Girodet',t:'Dominique Larrey, 1804',s:'cc',u:151806,n:'Napoleon’s surgeon, painted the year before.'},
 repnin:{a:NOART,t:'Prince Nikolai Repnin',s:'td'},
 hud_death:{a:'Stanislav Hudeček',t:'“That’s a fine death!” from a Czech edition, 1923',s:'cc',u:155553226,p:1},
 gerardaust:{a:'François Gérard',t:'The Battle of Austerlitz, 1810',s:'cc',u:254720,l:1},
 grosfrancis:{a:'Antoine-Jean Gros',t:'Napoleon and {francis} after the Battle of Austerlitz, 1812',s:'cc',u:6887459,l:1,n:'Two days later. {P:francis} has come to ask for peace.'},
 troika5:{a:'Nikolai Sverchkov',t:'Troika',s:'cc',u:80380808,l:1,n:'“Can’t you hurry up?”'},
 khrutsky:{a:'Ivan Khrutsky',t:'Still Life, 1839',s:'cc',u:2800527,l:1,n:'Fish, cucumbers, and a lot of arranging still to do.'},
 redsquare:{a:'Fyodor Alekseyev',t:'Red Square in Moscow, 1801',s:'cc',u:13495195,l:1,n:'The city {nikolai} has come home to.'},
 pgk:{a:'Unknown artist',t:'Pavel Golenishchev-Kutuzov, early 1800s',s:'cc',u:90029190,n:'A poet. The cantata they sing at the dinner is his.'},
 elkisland:{a:'Alexei Savrasov',t:'Elk Island in Sokolniki, 1869',s:'cc',u:6775007,l:1,n:'Painted the year Tolstoy finished the novel, at the edge of the woods where they go to meet.'},
 onegin:{a:'Ilya Repin',t:'The Duel of Onegin and Lensky, 1899',s:'cc',u:2851416,l:1,n:'Another duel in the snow, from Pushkin’s novel in verse.'},
 gerome:{a:'Jean-Léon Gérôme',t:'The Duel After the Masquerade, 1857',s:'cc',u:19207111,l:1,n:'A few hours ago they were all at a party.'},
 moliere:{a:'Pierre Mignard',t:'Molière, 1658',s:'cc',u:22855227,n:'{pierre} can’t get one of his lines out of his head.'},
 solomatkin:{a:'Leonid Solomatkin',t:'Blizzard, 1876',s:'cc',u:53745347,l:1},
 kramskoi:{a:'Ivan Kramskoi',t:'Inconsolable Grief, 1884',s:'cc',u:7766698},
 lopukhina:{a:'Vladimir Borovikovsky',t:'Maria Lopukhina, 1797',s:'cc',u:13496580},
 kardovsky:{a:'Dmitry Kardovsky',t:'A Ball in Moscow in the 1820s, 1913',s:'cc',u:182521432,l:1},
 boilly:{a:'Louis-Léopold Boilly',t:'The Card Sharp on the Boulevard, 1806',s:'cc',u:81328367,l:1,n:'Painted the same year as tonight’s game. Watch the hands.'},
 rowlandson:{a:'Thomas Rowlandson',t:'The Gaming Table, 1801',s:'cc',u:22204989,p:1,l:1},
 romany:{a:'Adèle Romany',t:'A Young Person Hesitating to Play the Piano in Front of Her Family, 1804',s:'cc',u:94437112,l:1},
 guitar:{a:'Vasily Tropinin',t:'The Guitarist, 1832',s:'cc',u:77038494,n:'How {denisov} would like to look when he sings.'},
 breakfast:{a:'Pavel Fedotov',t:'An Aristocrat’s Breakfast, about 1850',s:'cc',u:1820119,n:'His purse is empty, there’s somebody at the door, and he’s hiding his breakfast under a book. It’s a piece of bread.'},
 prodigal:{a:'Rembrandt',t:'The Return of the Prodigal Son, about 1668',s:'cc',u:22353933,n:'Catherine the Great bought it in 1766, so it was already in Petersburg when this book is set.'},
 perovt:{a:'Vasily Perov',t:'The Last Tavern at the Town Gate, 1868',s:'cc',u:13499510,l:1},
 lopukhin:{a:NOART,t:'Ivan Lopukhin',s:'td',n:'A real Freemason of the older generation, and a friend of Novikov’s.'},
 novikov:{a:'Dmitry Levitsky',t:'Nikolai Novikov, 1790s',s:'cc',u:15541714,n:'The publisher Catherine the Great sent to prison.'},
 lodge:{a:'Ignaz Unterberger',t:'A Masonic lodge in Vienna, 1789',s:'cc',u:19552168,l:1,n:'The man on the bench at the far right may be Mozart.'},
 masontemple:{a:'Antoni Smuglewicz',t:'Design for a Masonic temple, about 1804',s:'cc',u:205416719,p:1},
 kurakin:{a:'Vladimir Borovikovsky',t:'Prince Alexander Kurakin, 1801–02',s:'cc',u:13496701,n:'A real courtier of these years. Change one letter and you have {vasili}’s family name.'},
 jenav:{a:'Horace Vernet',t:'The Battle of Jena, 1836',s:'cc',u:4905141,l:1},
 berlin:{a:'Charles Meynier',t:'Napoleon Entering Berlin, 1810',s:'cc',u:52565903,l:1,n:'Thirteen days after the battle.'},
 louise:{a:'Josef Grassi',t:'Queen Louise of Prussia, 1802',s:'cc',u:64422861},
 pushkin:{a:'Orest Kiprensky',t:'Alexander Pushkin, 1827',s:'cc',u:13498592},
 zhikharev:{a:'Karl Hampeln',t:'Stepan Zhikharev, 1830s',s:'cc',u:11517316,n:'He was a student. Somebody he knew got him in, and he wrote it all down.'},
 apsit:{a:'Aleksandrs Apsītis',t:'{tsar} at Wischau, 1914',s:'cc',u:155780971,p:1,n:'He’s on the horse, looking down.'}
});
Object.assign(WALL,{60:['savary','dolgorukovp'],61:['hud_plan','langeron','miloradovich'],62:['bacler'],63:['vorders'],64:['hud_kutuzov'],65:['cloud1'],66:['willewalde','mazurovsky'],67:['rugendas'],68:['cloud2','larrey'],69:['troika5'],70:['khrutsky','redsquare'],71:['bagration','pgk'],72:['elkisland'],73:['onegin'],74:['moliere'],75:[['hammershoi','Nobody has told her.']],76:['solomatkin'],78:[['kiprensky','One of the young men who might have come to the house.']],79:['lopukhina'],80:['kardovsky'],81:['boilly'],82:['rowlandson'],83:['romany','guitar'],84:['breakfast'],85:['perovt'],86:['lopukhin','novikov'],87:['lodge'],88:['masontemple'],89:['kurakin'],90:['jenav','berlin','louise']});
Object.assign(AFTER,{59:['apsit'],62:['hud_night'],65:['hud_charge'],66:['samokishaust'],67:['toll'],68:['hud_death','grosfrancis'],73:['gerome'],77:['kramskoi'],84:['prodigal']});
Object.assign(FACE,{langeron:[['langeron']],miloradovich:[['miloradovich']],repnin:[['repnin']],larrey:[['larrey']]});
Object.assign(SHOW,{austerlitz:['bacler','vorders'],ice:['rugendas'],painted:['gerardaust','repnin'],club:['zhikharev','pgk'],duel:['onegin','pushkin'],spared:['tolstoy1862'],sofa:['sofya'],iogelpage:['kardovsky','pushkin'],cards:['boilly','rowlandson'],masons:['lodge','novikov','lopukhin'],firstdraft:['romany'],jena:['jenav','berlin'],'lecture-10':['cloud1'],'lecture-11':['gerome','onegin'],'lecture-12':['kramskoi'],'lecture-13':['lodge','masontemple']});
