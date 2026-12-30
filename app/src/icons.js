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
