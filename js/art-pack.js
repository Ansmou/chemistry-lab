/* Story Lab: subject art for Chemistry (cast, places and props). Loaded after art.js.
   Cast: kamal, zayan, rubab (ART.person; base outfit at home, winter outfit in World 1), boondi the goat kid and chipku the gecko
   (small, drawn by hand, six faces each), and the guests pervaiz (World 1), rozina (World 2) and sajawal (World 3).
   Scenes (800 x 340, each ends with o.inner): sherbetHouse (home), pantry, lane, sunnyRoof, saltYard, potteryYard, ironGate, newGate. o = {sky, world, scene, inner}.
   Props (100 x 100): the World 1 crate, holds, gadgets and extras. Later worlds' crates share one placeholder until they are drawn.
   Where the cast stands (js/pack.js): people at x 226..574, Boondi on the floor at the left, Chipku on the wall at x 558, y 157..186.
   Keep that patch of wall free in every new scene, and give it something worth sitting on. */
(function(){
'use strict';
if(!ART.ctx)ART.ctx={world:null,scene:null};
var FONT='Quicksand,Segoe UI,sans-serif';
function r1(n){return Math.round(n*10)/10;}

/* ==================== people ==================== */
/* a white cap needs an outline on pale walls */
var CAPLINE='<path d="M32 50 Q30 20 60 20 Q90 20 88 50" fill="none" stroke="#cfc6b6" stroke-width="1.8"/><path d="M88 44 H104 Q104 50 98 52 H60" fill="none" stroke="#cfc6b6" stroke-width="1.8"/>';
var APRON='<path d="M46 112 L50 100 M74 112 L70 100" stroke="#c75c85" stroke-width="3" stroke-linecap="round"/>'
  +'<path d="M44 112 Q60 108 76 112 L82 156 L38 156Z" fill="#c75c85"/><path d="M39 126 H81" stroke="#a94670" stroke-width="2.2"/>'
  +'<rect x="52" y="131" width="16" height="13" rx="3" fill="#a94670"/><path d="M52 135 H68" stroke="#c75c85" stroke-width="1.4"/>';
function beanie(crown,band,pom,line){
  return '<path d="M35 32 Q35 8 60 8 Q85 8 85 32Z" fill="'+crown+'" stroke="'+line+'" stroke-width="1.4"/><path d="M47 12 V26 M60 9 V26 M73 12 V26" stroke="'+line+'" stroke-width="1.2" opacity=".55"/>'
    +'<rect x="32" y="24" width="56" height="10" rx="5" fill="'+band+'" stroke="'+line+'" stroke-width="1.2"/><circle cx="60" cy="7" r="6" fill="'+pom+'" stroke="'+line+'" stroke-width="1.2"/>';
}
/* a short shawl round the shoulders: it stops above the hands, so whatever is held stays in view */
function shawl(col,line,mark){
  return '<path d="M27 99 Q60 92 93 99 Q101 107 99 119 Q80 125 60 117 Q40 125 21 123 Q19 108 27 99Z" fill="'+col+'" stroke="'+line+'" stroke-width="1.4" stroke-linejoin="round"/>'
    +'<path d="M21 121 Q30 123 37 118 L39 149 L27 152Z" fill="'+col+'" stroke="'+line+'" stroke-width="1.4" stroke-linejoin="round"/>'
    +'<path d="M29 152 v5 M33 151 v5 M37 150 v5" stroke="'+line+'" stroke-width="1.6" stroke-linecap="round"/>'
    +'<path d="M29 105 Q60 98 91 105 M26 141 L38 138" fill="none" stroke="'+mark+'" stroke-width="1.6" stroke-dasharray="4 3"/>'
    +'<path d="M60 97 Q57 108 60 117" fill="none" stroke="'+line+'" stroke-width="1.2" opacity=".6"/>';
}
/* Zayan's oven gloves: one padded mitt over each hand (hands are at 26,147 and 94,147) */
function mitt(cx){
  var t=cx<60?1:-1;
  return '<ellipse cx="'+(cx+t*10.4)+'" cy="147" rx="4.4" ry="6.4" fill="#e2574c" stroke="#b8322a" stroke-width="1.4"/>'
    +'<path d="M'+(cx-9)+' 138 V150 Q'+(cx-9)+' 161 '+cx+' 161 Q'+(cx+9)+' 161 '+(cx+9)+' 150 V138Z" fill="#e2574c" stroke="#b8322a" stroke-width="1.4" stroke-linejoin="round"/>'
    +'<g fill="#ffd9d2"><circle cx="'+(cx-3.6)+'" cy="146" r="1.5"/><circle cx="'+(cx+3.6)+'" cy="146" r="1.5"/><circle cx="'+cx+'" cy="152" r="1.5"/></g>'
    +'<rect x="'+(cx-10)+'" y="133" width="20" height="6.4" rx="3.2" fill="#fff3d6" stroke="#b8322a" stroke-width="1.2"/>';
}
var MITTS=mitt(26)+mitt(94);
function plait(x){
  var k=x<60?1:-1;
  return '<g fill="#241a16" stroke="#4a3830" stroke-width=".9"><ellipse cx="'+x+'" cy="96" rx="6.4" ry="7.6"/><ellipse cx="'+(x+k)+'" cy="109" rx="6" ry="7.4"/><ellipse cx="'+(x+2*k)+'" cy="121" rx="5.4" ry="7"/></g>'
    +'<path d="M'+(x+2*k-6)+' 128.5 h12" stroke="#e63946" stroke-width="3.4" stroke-linecap="round"/><path d="M'+(x+2*k)+' 131 l-2.5 8 M'+(x+2*k)+' 131 l3 8" stroke="#241a16" stroke-width="2.6" stroke-linecap="round"/>';
}
var KAMEEZ='<path d="M28 156 L92 156 L95 174 Q60 181 25 174Z" fill="#ffb703"/><path d="M26 171 Q60 178 94 171" fill="none" stroke="#d18f00" stroke-width="2"/><g fill="#d18f00"><circle cx="60" cy="118" r="1.8"/><circle cx="60" cy="128" r="1.8"/><circle cx="60" cy="138" r="1.8"/></g>';
var PLAITS=plait(31)+plait(89);

var KAMAL={skin:'#b57f55',hair:'cap',capCol:'#ffffff',hairCol:'#b9b4ad',beard:true,glasses:true,top:'#f28fb1',topDark:'#c75c85',bottom:'#fff6ea',shoes:'#6b3e26'};
var ZAYAN={skin:'#c98d5e',hair:'short',hairCol:'#1f1a17',top:'#2a9d8f',topDark:'#1d6f66',bottom:'#3d405b',shoes:'#e76f51'};
var RUBAB={skin:'#a9754c',hair:'long',hairCol:'#241a16',top:'#ffb703',topDark:'#d18f00',bottom:'#8ecae6',shoes:'#5a3b2a'};
/* World 2, bright spring: cuffs turned back and big aprons. bigApron covers chest to hem; cuffs are two bands at the wrists (arms stay covered) */
function bigApron(col,line,pocket){
  return '<path d="M45 114 L49 99 M75 114 L71 99" stroke="'+line+'" stroke-width="3" stroke-linecap="round"/>'
    +'<path d="M43 112 Q60 107 77 112 L79 126 L89 130 L92 162 Q60 170 28 162 L31 130 L41 126Z" fill="'+col+'" stroke="'+line+'" stroke-width="1.6" stroke-linejoin="round"/>'
    +'<path d="M31 131 Q60 137 89 131" fill="none" stroke="'+line+'" stroke-width="2.2"/><rect x="47" y="139" width="26" height="15" rx="3" fill="'+pocket+'" stroke="'+line+'" stroke-width="1.4"/><path d="M60 139 V154" stroke="'+line+'" stroke-width="1.2"/>';
}
function cuffs(col,line){
  return '<path d="M21.5 131 L31 128 L33.6 136.6 L23.6 139.6Z M98.5 131 L89 128 L86.4 136.6 L96.4 139.6Z" fill="'+col+'" stroke="'+line+'" stroke-width="1.2" stroke-linejoin="round"/>';
}
/* World 3, hot dusty noon: straw hats and clay-splashed aprons */
function strawHat(band){
  return '<path d="M38 31 Q38 5 60 5 Q82 5 82 31Z" fill="#f2d28a" stroke="#c9a14f" stroke-width="1.6" stroke-linejoin="round"/><path d="M44 13 Q60 18 76 13 M40 20 Q60 26 80 20" fill="none" stroke="#c9a14f" stroke-width="1.2" opacity=".7"/>'
    +'<path d="M38 23 Q60 30 82 23 L82.4 31 Q60 37 37.6 31Z" fill="'+band+'"/><path d="M12 33 Q34 25 60 29 Q86 25 108 33 Q86 41 60 38 Q34 41 12 33Z" fill="#f7dfa0" stroke="#c9a14f" stroke-width="1.6" stroke-linejoin="round"/><path d="M22 33 Q40 30 60 33 Q80 30 98 33" fill="none" stroke="#c9a14f" stroke-width="1.1" opacity=".7"/>';
}
var CLAY='<g fill="#b5734a"><ellipse cx="42" cy="136" rx="4" ry="2.8"/><circle cx="80" cy="129" r="2.4"/><circle cx="38" cy="150" r="2"/><ellipse cx="83" cy="151" rx="4.2" ry="3"/><circle cx="55" cy="122" r="1.9"/><circle cx="70" cy="159" r="2.2"/></g>';
function greyHair(b){var o={},k;for(k in b)o[k]=b[k];o.hair='short';return o;}   /* no white cap under the straw hat */
function wear(base,extra){var o={},k;for(k in base)o[k]=base[k];o.extra=extra;return o;}
/* outfits: base = home screen and any world without its own look. w1 = the last cold week of winter: shawls, woolly caps, oven gloves.
   Later worlds add w2..w6 here (rolled sleeves and aprons, straw hats, gumboots, waistcoats, fair clothes: see PACK.md "World looks"). */
var OUT={
  kamal:{
    base:wear(KAMAL,CAPLINE+APRON),
    w1:wear(KAMAL,CAPLINE+APRON+shawl('#8a5a34','#6b4426','#e8c98a')),
    w2:wear(KAMAL,CAPLINE+bigApron('#fff3dc','#c9a77a','#f28fb1')+cuffs('#ffd3e0','#c75c85')),
    w3:wear(greyHair(KAMAL),bigApron('#f6ead2','#b98a5a','#e2a06a')+CLAY+cuffs('#ffd3e0','#c75c85')+strawHat('#c75c85'))
  },
  zayan:{
    base:wear(ZAYAN,MITTS),
    w1:wear(ZAYAN,'<path d="M30 128 H90 M29 136 H91" stroke="#bfe9e2" stroke-width="2.6"/>'
      +'<path d="M44 98 Q60 112 76 98 L77 106 Q60 120 43 106Z" fill="#ffd166"/><path d="M67 109 L76 106 L79 129 L70 131Z" fill="#ffd166"/><path d="M69 119 l9 -2 M70 125 l9 -2" stroke="#e0a82a" stroke-width="1.6"/>'
      +beanie('#e76f51','#fff3d6','#fff3d6','#c2553a')+MITTS),
    w2:wear(ZAYAN,bigApron('#ffe08a','#d9a62e','#ffd166')+MITTS),
    w3:wear(ZAYAN,bigApron('#ffd9a8','#c9803f','#f2b47a')+CLAY+MITTS+strawHat('#2a9d8f'))
  },
  rubab:{
    base:wear(RUBAB,KAMEEZ+PLAITS),
    w1:wear(RUBAB,KAMEEZ+shawl('#b23a55','#8f2c43','#ffd9a0')+PLAITS+beanie('#f4efe6','#2a9d8f','#2a9d8f','#b9b0a0')),
    w2:wear(RUBAB,KAMEEZ+bigApron('#cdeccb','#5fa84f','#a9dba4')+PLAITS),
    w3:wear(RUBAB,KAMEEZ+bigApron('#f3dcc0','#b5734a','#e2b48a')+CLAY+PLAITS+strawHat('#e63946'))
  }
};
function outfitted(key){
  var cache={};
  return {fn:function(f,h){
    var w=(ART.ctx&&ART.ctx.world)||'',set=OUT[key],k=set[w]?w:'base';
    return (cache[k]||(cache[k]=ART.person(set[k])))(f,h);
  }};
}
ART.cast.kamal=outfitted('kamal');
ART.cast.zayan=outfitted('zayan');
ART.cast.rubab=outfitted('rubab');

/* the World 1 guest: Pervaiz the ice man. Padded blue jacket, striped muffler, ear muffs, a nose red from the cold.
   In the lane (World 1 chapter 1) he has just let go of his handcart: his hands are empty there, whatever the pack says he holds. */
var pervaizFn=ART.person({skin:'#a06a43',hair:'curly',hairCol:'#2b211c',top:'#4895ef',topDark:'#2b6cb0',bottom:'#495057',shoes:'#212529',
  extra:'<path d="M33 120 H87 M31 132 H89 M30 144 H90" stroke="#2b6cb0" stroke-width="1.8"/><path d="M60 110 V156" stroke="#dbe9fb" stroke-width="2"/>'
    +'<path d="M23 126 l9 -4 M22 136 l9 -3 M97 126 l-9 -4 M98 136 l-9 -3" stroke="#2b6cb0" stroke-width="1.6" stroke-linecap="round"/>'
    +'<path d="M40 95 Q60 108 80 95 L82 106 Q60 120 38 106Z" fill="#f4efe6" stroke="#cfc6b6" stroke-width="1"/><path d="M46 101 l-1 9 M54 104 l-.5 9 M62 105 v9 M70 103 l1 9 M77 99 l2 8" stroke="#e63946" stroke-width="2.6"/>'
    +'<path d="M65 110 L76 106 L80 136 L70 139Z" fill="#f4efe6" stroke="#cfc6b6" stroke-width="1"/><path d="M67 116 l10 -3 M68 123 l10 -3 M69 130 l10 -3" stroke="#e63946" stroke-width="2.6"/><path d="M71 139 v5 M75 138 v5 M79 137 v5" stroke="#cfc6b6" stroke-width="1.6" stroke-linecap="round"/>'
    +'<path d="M31 52 Q32 12 60 12 Q88 12 89 52" fill="none" stroke="#495057" stroke-width="3.2"/><ellipse cx="31" cy="59" rx="6.5" ry="8.5" fill="#e63946" stroke="#b8322a" stroke-width="1.4"/><ellipse cx="89" cy="59" rx="6.5" ry="8.5" fill="#e63946" stroke="#b8322a" stroke-width="1.4"/>'
    +'<ellipse cx="60" cy="68.5" rx="3.6" ry="2.8" fill="#e2574c" opacity=".7"/>'});
ART.cast.pervaiz={fn:function(f,h){return pervaizFn(f,(ART.ctx&&ART.ctx.scene)==='lane'?null:h);}};

/* the World 2 guest: Bibi Rozina, salt and spice seller. Red headscarf folded over the shoulders, long orange kameez, a cream apron with a spice-red hem */
ART.cast.rozina={fn:ART.person({skin:'#b98258',hair:'hijab',scarf:'#e63946',top:'#f4a261',topDark:'#d9824a',bottom:'#6d597a',shoes:'#3a2a1a',
  extra:'<path d="M28 154 L92 154 L96 176 Q60 184 24 176Z" fill="#f4a261"/><path d="M25 172 Q60 180 95 172" fill="none" stroke="#d9824a" stroke-width="2.4"/>'
    +'<path d="M43 118 H77 L83 164 Q60 170 37 164Z" fill="#fff3dc" stroke="#c9a77a" stroke-width="1.6" stroke-linejoin="round"/><path d="M37.6 158 Q60 164 82.4 158" fill="none" stroke="#e63946" stroke-width="3"/><rect x="50" y="134" width="20" height="14" rx="3" fill="#ffe3b8" stroke="#c9a77a" stroke-width="1.4"/><path d="M54 134 q6 -5 12 0" fill="#e2574c" stroke="#b8322a" stroke-width="1"/>'
    +'<path d="M27 84 Q30 104 60 107 Q90 104 93 84 Q99 100 100 112 Q82 124 60 123 Q38 124 20 112 Q21 100 27 84Z" fill="#e63946" stroke="#b8252f" stroke-width="1.4" stroke-linejoin="round"/><path d="M58 107 Q50 116 38 120 M64 107 Q74 115 86 118" fill="none" stroke="#b8252f" stroke-width="1.4" stroke-linecap="round"/>'
    +'<g fill="#ffd166"><circle cx="31" cy="107" r="1.7"/><circle cx="44" cy="113" r="1.7"/><circle cx="60" cy="116" r="1.7"/><circle cx="76" cy="113" r="1.7"/><circle cx="89" cy="107" r="1.7"/><circle cx="45" cy="31" r="1.6"/><circle cx="60" cy="28.4" r="1.6"/><circle cx="75" cy="31" r="1.6"/></g>'})};

/* the World 3 guest: Sajawal the potter. Long clay-brown kameez, a cream cloth wound round his head, a splashed apron */
ART.cast.sajawal={fn:ART.person({skin:'#8d5a3a',hair:'short',hairCol:'#2a1c14',beard:true,top:'#d4a373',topDark:'#b07f50',bottom:'#7f5539',shoes:'#5a3a1a',
  extra:'<path d="M28 154 L92 154 L95 175 Q60 183 25 175Z" fill="#d4a373"/><path d="M26 171 Q60 179 94 171" fill="none" stroke="#b07f50" stroke-width="2.2"/>'
    +bigApron('#8a5a3a','#5f3a22','#a36c47')+'<g fill="#e0a878"><ellipse cx="42" cy="136" rx="4" ry="2.8"/><circle cx="80" cy="129" r="2.4"/><circle cx="38" cy="150" r="2"/><ellipse cx="83" cy="151" rx="4.2" ry="3"/><circle cx="55" cy="122" r="1.9"/></g>'+cuffs('#efd2ae','#b07f50')
    +'<path d="M32 40 Q29 9 60 7 Q91 9 88 40 Q74 27 60 29 Q46 27 32 40Z" fill="#f4efe6" stroke="#b9ae9a" stroke-width="1.6" stroke-linejoin="round"/><path d="M34 32 Q48 14 80 12 M38 25 Q56 24 86 28 M46 12 Q66 16 86 34" fill="none" stroke="#cfc6b6" stroke-width="1.6"/><path d="M86 34 Q95 42 91 56 L84 52 Q87 43 82 36Z" fill="#f4efe6" stroke="#b9ae9a" stroke-width="1.4" stroke-linejoin="round"/>'})};

/* ==================== Boondi the goat kid (100 x 100, small, she): faces happy cheer wow think smug worry ==================== */
function boondi(f){
  f=f||'happy';
  var K='#3a2a22',C='#fbeed3',CL='#e3cfa6',S='#d08c4a',eyes,mouth,extra='',ear=0;
  var eye=function(x,y,r,dx,dy){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+K+'"/><circle cx="'+r1(x+1.1+(dx||0))+'" cy="'+r1(y-1.3+(dy||0))+'" r="'+r1(r*.36)+'" fill="#fff"/>';};
  var line=function(d,w){return '<path d="'+d+'" fill="none" stroke="'+K+'" stroke-width="'+(w||1.9)+'" stroke-linecap="round" stroke-linejoin="round"/>';};
  if(f==='cheer'){
    ear=-10;eyes=line('M37 34.5 Q41 29 45 34.5 M55 34.5 Q59 29 63 34.5',2.6);
    mouth='<path d="M44.5 49.5 Q50 58 55.5 49.5Z" fill="#8a2f2f" stroke="'+K+'" stroke-width="1.2" stroke-linejoin="round"/><path d="M47.5 53 Q50 55.6 52.5 53" fill="none" stroke="#ee7a7a" stroke-width="2" stroke-linecap="round"/>';
    extra='<circle cx="33.5" cy="41" r="3.6" fill="#f09a8a" opacity=".55"/><circle cx="66.5" cy="41" r="3.6" fill="#f09a8a" opacity=".55"/>';
  }else if(f==='wow'){
    ear=-14;eyes=eye(41,33,4.9)+eye(59,33,4.9);
    mouth='<ellipse cx="50" cy="52" rx="2.8" ry="3.6" fill="#8a2f2f"/>';
    extra=line('M21 20 L15 16 M19 29 L12 29 M79 20 L85 16 M81 29 L88 29',2.2);
  }else if(f==='think'){
    eyes=eye(40.4,32.4,3.7,-1.4,-1.2)+eye(58.4,32.4,3.7,-1.4,-1.2);
    mouth=line('M46.5 51 Q50 49.6 54 51.6');
    extra=line('M35 25.5 L45 27.5',2.4)+'<circle cx="82" cy="20" r="2.2" fill="#bcd"/><circle cx="88" cy="11" r="3.4" fill="#bcd"/>';
  }else if(f==='smug'){
    eyes='<path d="M36.8 33 A4.2 4.2 0 0 0 45.2 33Z" fill="'+K+'"/><path d="M54.8 33 A4.2 4.2 0 0 0 63.2 33Z" fill="'+K+'"/>'+line('M35.8 33 H46.2 M53.8 33 H64.2',2.2);
    mouth=line('M46 50.4 Q51 54.4 55.4 48.8');
  }else if(f==='worry'){
    ear=13;eyes=eye(41,34,3.6)+eye(59,34,3.6);
    mouth=line('M46 53 Q50 49.4 54 53');
    extra=line('M35 26.5 L45 29.5 M65 26.5 L55 29.5',2.4)+'<path d="M78 16 Q82 24 78 28 Q74 24 78 16Z" fill="#8fd0f5"/>';
  }else{
    eyes=eye(41,33,3.9)+eye(59,33,3.9);
    mouth=line('M45.6 50 Q50 54.6 54.4 50');
  }
  var earS='<path d="M32 28 Q12 26 9 44 Q21 49 34 39Z" fill="'+S+'" stroke="#b5733a" stroke-width="1.2" stroke-linejoin="round"/><path d="M28 32.5 Q17 32.5 14 42 Q22 44 30 38Z" fill="#f4b9a8"/>';
  return '<g class="ch boondi"><ellipse cx="50" cy="96.4" rx="27" ry="3.4" fill="rgba(60,40,20,.2)"/>'
    /* tail, back legs, body, front legs */
    +'<path d="M71 66 Q83 61 81 50 Q75 54 68 60Z" fill="'+C+'" stroke="'+CL+'" stroke-width="1.4" stroke-linejoin="round"/>'
    +'<g fill="#f1dfba"><rect x="31" y="74" width="7.5" height="19" rx="3"/><rect x="61.5" y="74" width="7.5" height="19" rx="3"/></g><g fill="#6b4a3a"><rect x="31" y="90" width="7.5" height="5.4" rx="2"/><rect x="61.5" y="90" width="7.5" height="5.4" rx="2"/></g>'
    +'<ellipse cx="50" cy="70" rx="23.5" ry="15.5" fill="'+C+'" stroke="'+CL+'" stroke-width="1.4"/>'
    +'<g fill="'+S+'"><ellipse cx="64" cy="66" rx="6.4" ry="4.8"/><circle cx="35.5" cy="72" r="4"/><circle cx="57" cy="79" r="2.8"/><circle cx="68" cy="76" r="2"/></g>'
    +'<g fill="'+C+'" stroke="'+CL+'" stroke-width="1.2"><rect x="40" y="77" width="7.5" height="18" rx="3"/><rect x="52.5" y="77" width="7.5" height="18" rx="3"/></g><g fill="#6b4a3a"><rect x="40" y="91" width="7.5" height="5.4" rx="2"/><rect x="52.5" y="91" width="7.5" height="5.4" rx="2"/></g>'
    /* collar with a round yellow bell, like the sweet she is named after */
    +'<path d="M36.5 54 Q50 63 63.5 54" fill="none" stroke="#e2574c" stroke-width="4.4" stroke-linecap="round"/><circle cx="50" cy="61.6" r="4.2" fill="#ffd166" stroke="#c98a22" stroke-width="1.4"/><path d="M48 62.4 h4" stroke="#c98a22" stroke-width="1.2"/>'
    /* floppy ears, tiny horns, head */
    +'<g transform="rotate('+ear+' 33 32)">'+earS+'</g><g transform="translate(100 0) scale(-1 1)"><g transform="rotate('+ear+' 33 32)">'+earS+'</g></g>'
    +'<g fill="#d9c7a3" stroke="#b39f78" stroke-width="1.1" stroke-linejoin="round"><path d="M40.5 20.5 Q38.6 10.5 44 7 Q47.2 12 47 19.5Z"/><path d="M59.5 20.5 Q61.4 10.5 56 7 Q52.8 12 53 19.5Z"/></g>'
    +'<ellipse cx="50" cy="34" rx="19.5" ry="17" fill="'+C+'" stroke="'+CL+'" stroke-width="1.4"/>'
    +'<path d="M52 19.5 Q66 18 68.6 31 Q68 41 59 42 Q51 40 51 31Z" fill="'+S+'"/>'
    +'<path d="M45 18.6 Q50 13 55 18.6 Q50 22 45 18.6Z" fill="'+C+'" stroke="'+CL+'" stroke-width="1"/>'
    +'<ellipse cx="50" cy="46.6" rx="11.6" ry="8.6" fill="#fffaf0" stroke="'+CL+'" stroke-width="1.1"/>'
    +'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eyes+'</g>'+extra
    +'<path d="M46.4 43 Q50 41 53.6 43 Q52.8 47 50 47.6 Q47.2 47 46.4 43Z" fill="#f29aa5" stroke="#d97888" stroke-width=".9"/>'+mouth+'</g>';
}
ART.cast.boondi={fn:boondi,small:true};

/* ==================== Chipku the house gecko (100 x 100, small, he, never speaks): seen from above, clinging to a wall. Faces are eyes only ==================== */
function chipku(f){
  f=f||'happy';
  var K='#2a3320',G='#b7d59a',GD='#86ad68',GL='#d3e8bd',eyes,extra='',R=8,i;
  var inky=!!(ART.ctx&&ART.ctx.world==='w2'),TOE=inky?'#5b7be0':GL,TOEL=inky?'#3a54ad':GD;   /* World 2: he has walked over a wet label, so his toes are blue (a clue) */
  var white=function(r){return '<circle cx="39" cy="22" r="'+r+'" fill="#fff" stroke="'+GD+'" stroke-width="1.5"/><circle cx="61" cy="22" r="'+r+'" fill="#fff" stroke="'+GD+'" stroke-width="1.5"/>';};
  var pup=function(r,dx,dy){dx=dx||0;dy=dy||0;return '<circle cx="'+r1(39+dx)+'" cy="'+r1(22+dy)+'" r="'+r+'" fill="'+K+'"/><circle cx="'+r1(40.4+dx)+'" cy="'+r1(20.4+dy)+'" r="'+r1(r*.34)+'" fill="#fff"/><circle cx="'+r1(61+dx)+'" cy="'+r1(22+dy)+'" r="'+r+'" fill="'+K+'"/><circle cx="'+r1(62.4+dx)+'" cy="'+r1(20.4+dy)+'" r="'+r1(r*.34)+'" fill="#fff"/>';};
  if(f==='cheer'){eyes=white(R)+'<path d="M33.4 24 Q39 16.6 44.6 24 M55.4 24 Q61 16.6 66.6 24" fill="none" stroke="'+K+'" stroke-width="2.8" stroke-linecap="round"/>';}
  else if(f==='wow'){eyes=white(9.4)+pup(3.2);extra='<path d="M22 8 L16 3 M78 8 L84 3" stroke="'+GD+'" stroke-width="2.4" stroke-linecap="round"/>';}
  else if(f==='think'){eyes=white(R)+pup(4,-2.6,-2.6);extra='<circle cx="80" cy="12" r="2.2" fill="#bcd"/><circle cx="87" cy="4.6" r="3.2" fill="#bcd"/>';}
  else if(f==='smug'){eyes=white(R)+pup(3.6,0,1.6)+'<path d="M31 22 A8 8 0 0 1 47 22Z M53 22 A8 8 0 0 1 69 22Z" fill="'+G+'" stroke="'+GD+'" stroke-width="1.5" stroke-linejoin="round"/>';}
  else if(f==='worry'){eyes=white(R)+pup(3,0,1.4);extra='<path d="M31 11 L45 15.5 M69 11 L55 15.5" stroke="'+GD+'" stroke-width="2.6" stroke-linecap="round"/><path d="M80 6 Q84 14 80 18 Q76 14 80 6Z" fill="#8fd0f5"/>';}
  else{eyes=white(R)+pup(4.3);}
  var feet=[[23,29,-1],[77,29,1],[23,78,-1],[77,78,1]],toes='';
  for(i=0;i<4;i++){var fx=feet[i][0],fy=feet[i][1],s=feet[i][2],up=i<2?-1:1;
    toes+='<circle cx="'+(fx+s*5)+'" cy="'+(fy+up*1)+'" r="3.1"/><circle cx="'+(fx+s*3)+'" cy="'+(fy+up*5.4)+'" r="3.1"/><circle cx="'+(fx-s*2)+'" cy="'+(fy+up*6.4)+'" r="3.1"/><circle cx="'+(fx-s*5)+'" cy="'+(fy+up*2.6)+'" r="3.1"/>';}
  return '<g class="ch chipku"><ellipse cx="53" cy="56" rx="19" ry="33" fill="rgba(60,50,30,.14)"/>'
    +'<path d="M50 66 Q49 86 61 90" fill="none" stroke="'+GD+'" stroke-width="10.4" stroke-linecap="round"/><path d="M61 90 Q77 94 79 83 Q80 76 73 76.4" fill="none" stroke="'+GD+'" stroke-width="7" stroke-linecap="round"/>'
    +'<path d="M50 66 Q49 86 61 90" fill="none" stroke="'+G+'" stroke-width="7.6" stroke-linecap="round"/><path d="M61 90 Q77 94 79 83 Q80 76 73 76.4" fill="none" stroke="'+G+'" stroke-width="4.4" stroke-linecap="round"/>'
    +'<g fill="none" stroke="'+GD+'" stroke-width="8.4" stroke-linecap="round"><path d="M42 43 Q31 39 23 30 M58 43 Q69 39 77 30 M43 63 Q31 66 23 77 M57 63 Q69 66 77 77"/></g>'
    +'<g fill="none" stroke="'+G+'" stroke-width="5.6" stroke-linecap="round"><path d="M42 43 Q31 39 23 30 M58 43 Q69 39 77 30 M43 63 Q31 66 23 77 M57 63 Q69 66 77 77"/></g>'
    +'<g fill="'+TOE+'" stroke="'+TOEL+'" stroke-width="1.3">'+toes+'</g>'
    +'<path d="M50 33 Q65 40 61 60 Q57 75 50 77 Q43 75 39 60 Q35 40 50 33Z" fill="'+G+'" stroke="'+GD+'" stroke-width="1.6"/>'
    +'<g fill="'+GD+'" opacity=".7"><circle cx="50" cy="48" r="2.8"/><circle cx="45.6" cy="57" r="2.2"/><circle cx="54.6" cy="59" r="2.2"/><circle cx="50" cy="67" r="2"/></g>'
    +'<path d="M50 7 Q71 9 71 26 Q69 39 50 41 Q31 39 29 26 Q29 9 50 7Z" fill="'+G+'" stroke="'+GD+'" stroke-width="1.6"/>'
    +'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eyes+'</g>'+extra
    +'<circle cx="47.4" cy="10.6" r="1" fill="'+GD+'"/><circle cx="52.6" cy="10.6" r="1" fill="'+GD+'"/><path d="M43.4 33 Q50 37.6 56.6 33" fill="none" stroke="#5f8a48" stroke-width="1.8" stroke-linecap="round"/></g>';
}
ART.cast.chipku={fn:chipku,small:true};

/* ==================== the light and weather of each world ==================== */
function env(o){
  var w=o.world||'',s=o.sky,e={w:w,sky1:'#8fd0f5',sky2:'#fdeccb',wall:'#ecd2a8',wall2:'#dbbd8e',brick:'#c98a62',brickL:'#a96a45',pave:'#d9c4a0',paveL:'#bfa87f',
    room:'#f3e2bd',room2:'#fff1cf',cold:0,tint:null,lit:0};
  /* w1: the last cold week of winter. Blue mornings outside, a warm glowing kitchen inside */
  if(w==='w1'){e.sky1='#5b9fe3';e.sky2='#dcebf7';e.wall='#dccdb9';e.wall2='#c9b8a2';e.brick='#b78a72';e.brickL='#96684f';e.pave='#cbc5ba';e.paveL='#aaa397';e.room='#f6d79a';e.room2='#fff0c4';e.cold=1;}
  /* w2: bright spring. Clear light, warm stone, a sunny kitchen */
  if(w==='w2'){e.sky1='#58b7ee';e.sky2='#fdf4cf';e.wall='#f3dcae';e.wall2='#e3c58f';e.brick='#d3926a';e.brickL='#b0704a';e.pave='#e6d2a8';e.paveL='#c9b184';e.room='#fbe9bf';e.room2='#fff8dc';e.spring=1;}
  /* w3: hot dusty noon. Brick and clay colours, pale hot sky */
  if(w==='w3'){e.sky1='#6fbfe8';e.sky2='#fbe2b4';e.wall='#ecc79a';e.wall2='#d9ab78';e.brick='#c9764a';e.brickL='#9c5232';e.pave='#e3b98a';e.paveL='#c2925f';e.room='#f9dfae';e.room2='#fff3d2';e.hot=1;}
  if(s==='dusk'){e.sky1='#3b3f7a';e.sky2='#ffc27a';e.tint=['#4a2a5a',.2];e.lit=1;}
  else if(s==='night'){e.sky1='#070b24';e.sky2='#3b3f7a';e.tint=['#0b1030',.42];e.lit=1;}
  return e;
}
function bricks(x,y,w,h,col,line){
  var s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+col+'"/><g stroke="'+line+'" stroke-width="1.4" opacity=".5">',yy,xx,k=0;
  for(yy=y+11;yy<y+h;yy+=11){s+='<path d="M'+x+' '+yy+' H'+(x+w)+'"/>';k++;for(xx=x+(k%2?16:5);xx<x+w;xx+=22)s+='<path d="M'+xx+' '+(yy-11)+' V'+yy+'"/>';}
  return s+'</g>';
}
function paving(y0,col,line){
  var s='<rect y="'+y0+'" width="800" height="'+(340-y0)+'" fill="'+col+'"/><g stroke="'+line+'" stroke-width="2" opacity=".75"><path d="M0 '+(y0+26)+' H800 M0 '+(y0+52)+' H800"/><path d="',x;
  for(x=40;x<800;x+=100)s+='M'+x+' '+y0+' v26 M'+(x+50)+' '+(y0+26)+' v26 M'+(x+18)+' '+(y0+52)+' v'+(340-y0-52)+' ';
  return s+'"/></g>';
}
function frost(y0){
  return '<g fill="#fff" opacity=".55"><ellipse cx="70" cy="'+(y0+14)+'" rx="60" ry="5"/><ellipse cx="190" cy="'+(y0+44)+'" rx="64" ry="5"/><ellipse cx="650" cy="'+(y0+22)+'" rx="76" ry="5"/><ellipse cx="744" cy="'+(y0+56)+'" rx="54" ry="5"/><ellipse cx="420" cy="'+(y0+66)+'" rx="90" ry="4"/></g>';
}
function tinted(e){return e.tint?'<rect width="800" height="340" fill="'+e.tint[0]+'" opacity="'+e.tint[1]+'"/>':'';}
/* a syrup bottle and an unlabelled jar, standing on a shelf at y = base */
function bottle(x,base,hh,col){
  var top=base-hh;
  return '<rect x="'+(x-6.5)+'" y="'+(top+9)+'" width="13" height="'+(hh-9)+'" rx="3.5" fill="#eef8fd" stroke="#8fb8d0" stroke-width="1.4"/><rect x="'+(x-5)+'" y="'+(top+15)+'" width="10" height="'+r1(hh-16.4)+'" rx="2.5" fill="'+col+'"/>'
    +'<rect x="'+(x-2.6)+'" y="'+(top+2.4)+'" width="5.2" height="7.6" fill="#eef8fd" stroke="#8fb8d0" stroke-width="1.2"/><rect x="'+(x-3.4)+'" y="'+top+'" width="6.8" height="3.6" rx="1.4" fill="#a8683a"/>';
}
function jar(x,base,w,hh,col,lid,torn){
  var top=base-hh;
  return '<rect x="'+(x-w/2)+'" y="'+(top+5)+'" width="'+w+'" height="'+(hh-5)+'" rx="5" fill="#eef8fd" stroke="#8fb8d0" stroke-width="1.4"/><rect x="'+r1(x-w/2+1.6)+'" y="'+(top+11)+'" width="'+r1(w-3.2)+'" height="'+r1(hh-12.6)+'" rx="3.5" fill="'+col+'"/>'
    +'<rect x="'+(x-w/2-1)+'" y="'+top+'" width="'+(w+2)+'" height="6" rx="2.4" fill="'+(lid||'#c98a22')+'"/>'
    /* what is left of a label after Boondi has chewed it */
    +(torn?'<path d="M'+(x-7)+' '+(top+14)+' h9 l-2.4 2.6 l3 2 l-3.2 2.4 l2 2.6 h-8.4Z" fill="#fff6dc" stroke="#d9c9a0" stroke-width=".8"/>':'');
}
function pot(x,base,s,flower){
  return '<path d="M'+(x-11*s)+' '+(base-18*s)+' H'+(x+11*s)+' L'+(x+8*s)+' '+base+' H'+(x-8*s)+'Z" fill="#c9704a" stroke="#9c4f30" stroke-width="1.6" stroke-linejoin="round"/><rect x="'+(x-13*s)+'" y="'+(base-22*s)+'" width="'+(26*s)+'" height="'+(5*s)+'" rx="2" fill="#d9825a" stroke="#9c4f30" stroke-width="1.4"/>'
    +'<g fill="#4f9a45"><ellipse cx="'+(x-7*s)+'" cy="'+(base-28*s)+'" rx="'+(7*s)+'" ry="'+(9*s)+'"/><ellipse cx="'+(x+7*s)+'" cy="'+(base-29*s)+'" rx="'+(7*s)+'" ry="'+(10*s)+'"/><ellipse cx="'+x+'" cy="'+(base-33*s)+'" rx="'+(7*s)+'" ry="'+(11*s)+'"/></g>'
    +'<g fill="'+(flower||'#e8799f')+'"><circle cx="'+(x-8*s)+'" cy="'+(base-35*s)+'" r="'+(3.4*s)+'"/><circle cx="'+(x+8*s)+'" cy="'+(base-37*s)+'" r="'+(3.4*s)+'"/><circle cx="'+x+'" cy="'+(base-43*s)+'" r="'+(3.6*s)+'"/></g>';
}
function clock(cx,cy,r){
  return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff6dc" stroke="#7a4a28" stroke-width="4"/><g stroke="#7a4a28" stroke-width="1.8" stroke-linecap="round"><path d="M'+cx+' '+(cy-r+4)+' v3 M'+cx+' '+(cy+r-7)+' v3 M'+(cx-r+4)+' '+cy+' h3 M'+(cx+r-7)+' '+cy+' h3"/></g>'
    +'<path d="M'+cx+' '+cy+' L'+(cx+r*.55)+' '+(cy+r*.3)+'" stroke="#3a2a22" stroke-width="2" stroke-linecap="round"/><path d="M'+cx+' '+cy+' L'+(cx-r*.1)+' '+(cy-r*.5)+'" stroke="#3a2a22" stroke-width="2.8" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="2" fill="#e2574c"/>';
}
function awning(x0,x1,xb0,xb1,y0,y1,n,a,b){
  var s='',i,t0,t1,c;
  for(i=0;i<n;i++){t0=i/n;t1=(i+1)/n;c=i%2?b:a;
    var ax=r1(x0+(x1-x0)*t0),bx=r1(x0+(x1-x0)*t1),cx=r1(xb0+(xb1-xb0)*t1),dx=r1(xb0+(xb1-xb0)*t0);
    s+='<path d="M'+ax+' '+y0+' H'+bx+' L'+cx+' '+y1+' Q'+r1((cx+dx)/2)+' '+(y1+14)+' '+dx+' '+y1+'Z" fill="'+c+'"/>';}
  return s+'<path d="M'+x0+' '+y0+' H'+x1+'" stroke="#8a5530" stroke-width="4" stroke-linecap="round"/><path d="M'+xb0+' '+y1+' H'+xb1+'" stroke="#000" stroke-width="1.4" opacity=".12"/>';
}

/* ==================== the Sherbet House (home): the open shop front, seen from the lane ==================== */
ART.scenes.sherbetHouse=function(o){
  var e=env(o),h='',i,x,cols;
  h+='<defs><radialGradient id="shGlow" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="'+e.room2+'"/><stop offset="1" stop-color="'+e.room+'"/></radialGradient></defs>'
    +'<rect width="800" height="340" fill="'+e.wall+'"/><rect width="800" height="30" fill="'+e.wall2+'"/><g fill="'+e.wall+'">';
  for(x=10;x<800;x+=40)h+='<rect x="'+x+'" y="14" width="20" height="16" rx="2"/>';
  h+='</g><rect y="30" width="800" height="5" fill="'+e.brickL+'" opacity=".5"/>';
  /* brick walls left and right of the shop */
  h+=bricks(0,112,212,158,e.brick,e.brickL)+bricks(708,112,92,158,e.brick,e.brickL);
  /* left wall: a shuttered window with a flower box, a bench with a clay water pot */
  h+='<rect x="64" y="126" width="72" height="74" rx="4" fill="#3a2f3a"/><rect x="56" y="122" width="22" height="82" rx="2" fill="#2a9d8f" stroke="#1d6f66" stroke-width="2"/><rect x="122" y="122" width="22" height="82" rx="2" fill="#2a9d8f" stroke="#1d6f66" stroke-width="2"/>'
    +'<g stroke="#1d6f66" stroke-width="1.6"><path d="M59 136 h16 M59 150 h16 M59 164 h16 M59 178 h16 M59 192 h16 M125 136 h16 M125 150 h16 M125 164 h16 M125 178 h16 M125 192 h16"/></g>'
    +'<rect x="78" y="126" width="44" height="74" fill="'+(e.lit||e.cold?'#ffd98a':'#f6e3b8')+'"/><path d="M100 126 V200 M78 163 H122" stroke="#7a4a28" stroke-width="3"/>'
    +'<rect x="52" y="202" width="96" height="12" rx="3" fill="#8a5530"/><g fill="#4f9a45"><circle cx="66" cy="198" r="8"/><circle cx="84" cy="196" r="9"/><circle cx="104" cy="197" r="9"/><circle cx="122" cy="196" r="9"/><circle cx="136" cy="199" r="7"/></g><g fill="#e8799f"><circle cx="70" cy="193" r="3"/><circle cx="96" cy="190" r="3"/><circle cx="128" cy="191" r="3"/></g><g fill="#ffd166"><circle cx="82" cy="198" r="2.6"/><circle cx="112" cy="196" r="2.6"/></g>'
    +'<rect x="30" y="244" width="130" height="8" rx="3" fill="#a8683a"/><path d="M40 252 V270 M150 252 V270" stroke="#7a4a28" stroke-width="6"/>'
    +'<path d="M84 244 Q70 226 84 210 H108 Q122 226 108 244Z" fill="#c9704a" stroke="#9c4f30" stroke-width="2"/><rect x="82" y="205" width="28" height="6" rx="3" fill="#d9825a" stroke="#9c4f30" stroke-width="1.6"/><path d="M82 222 Q96 228 110 222" fill="none" stroke="#9c4f30" stroke-width="1.6"/>'
    +'<rect x="184" y="112" width="8" height="158" fill="#8e9aa6" stroke="#6b7480" stroke-width="1.4"/>';
  /* right wall: a painted board of three sherbets, a flower pot */
  h+='<rect x="718" y="126" width="68" height="62" rx="5" fill="#fff6dc" stroke="#8a5530" stroke-width="3"/>';
  cols=['#f28fb1','#9ad06a','#ffd166'];
  for(i=0;i<3;i++){x=732+i*20;h+='<path d="M'+(x-7)+' 142 H'+(x+7)+' L'+(x+5)+' 176 H'+(x-5)+'Z" fill="#eef8fd" stroke="#8fb8d0" stroke-width="1.6"/><path d="M'+r1(x-6.2)+' 152 H'+r1(x+6.2)+' L'+(x+5)+' 175 H'+(x-5)+'Z" fill="'+cols[i]+'"/>';}
  h+=pot(752,270,1.15,'#ffd166');
  /* inside the shop: a warm back wall, shelves of syrup bottles and unlabelled jars */
  h+='<rect x="212" y="96" width="496" height="174" fill="url(#shGlow)"/><rect x="212" y="96" width="496" height="16" fill="#3a2418" opacity=".12"/>';
  cols=['#f28fb1','#9ad06a','#ffb84d','#b784e0','#ffd166','#e2574c','#7cc7e8','#f29a4a','#c9de6a','#f28fb1','#8fd4b0','#ffd166','#e88a8a'];
  for(i=0;i<13;i++)h+=bottle(246+i*22.4,150,i%3===0?38:i%3===1?31:35,cols[i]);
  cols=['#f7f3ea','#e9d7a6','#c9773a','#f2c94c','#f7f3ea','#9ab86a','#8a5a3c','#e2574c','#f3e6c8'];
  for(i=0;i<9;i++)h+=jar(249+i*32.6,200,22,i%2?26:30,cols[i],i%3===0?'#aab4bd':'#c98a22',i%2===0);
  h+='<rect x="228" y="150" width="304" height="6" rx="2" fill="#a8683a"/><rect x="228" y="200" width="304" height="6" rx="2" fill="#a8683a"/><g fill="#7a4a28"><path d="M236 156 h6 v10Z M518 156 h6 l-6 10Z M236 206 h6 v10Z M518 206 h6 l-6 10Z"/></g>';
  /* the wall clock (Chipku lives under it) */
  h+=clock(558,136,17);
  /* the stove, set well back in the corner, with the kettle. Its little door is shut */
  h+='<rect x="668" y="96" width="9" height="92" fill="#6b7480"/><rect x="606" y="186" width="80" height="50" rx="4" fill="#6f7782" stroke="#4d545e" stroke-width="2"/><rect x="602" y="182" width="88" height="7" rx="2" fill="#4d545e"/>'
    +'<rect x="630" y="204" width="30" height="17" rx="3" fill="#f29a4a" stroke="#4d545e" stroke-width="2"/><path d="M638 204 v17 M645 204 v17 M652 204 v17" stroke="#4d545e" stroke-width="2"/>'
    +'<path d="M618 182 Q616 162 634 160 Q652 162 650 182Z" fill="#e8b948" stroke="#b78a1a" stroke-width="1.6"/><rect x="629" y="155" width="10" height="6" rx="3" fill="#c9962a"/><path d="M650 172 Q661 168 659 159" fill="none" stroke="#c9962a" stroke-width="4.4" stroke-linecap="round"/><path d="M622 164 Q612 160 615 150" fill="none" stroke="#c9962a" stroke-width="3.6" stroke-linecap="round"/>'
    +'<g fill="#fff" opacity=".75" class="steam"><circle cx="613" cy="143" r="4"/><circle cx="619" cy="136" r="5"/><circle cx="611" cy="129" r="3.4"/></g>';
  /* the wide counter: wooden top, tiled front. Big sherbet jars and a stack of tumblers stand on it */
  cols=[['#f28fb1',357],['#9ad06a',462]];
  for(i=0;i<2;i++){x=cols[i][1];h+='<rect x="'+(x-16)+'" y="180" width="32" height="45" rx="7" fill="#eef8fd" stroke="#8fb8d0" stroke-width="2"/><rect x="'+(x-13.6)+'" y="192" width="27.2" height="31" rx="5" fill="'+cols[i][0]+'" opacity=".9"/><rect x="'+(x-13)+'" y="174" width="26" height="7" rx="3" fill="#aab4bd" stroke="#6b7480" stroke-width="1.4"/><circle cx="'+x+'" cy="172" r="3" fill="#6b7480"/><path d="M'+(x-10)+' 188 v26" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>';}
  if(e.w==='w2')h+='<g transform="translate(327 164) scale(.62)"><rect x="6" y="0" width="84" height="98" rx="10" fill="'+e.room2+'"/>'+ART.props.sherbetJug+'</g>';   /* World 2: the cloudy sherbet itself */
  if(e.w==='w3')h+='<g stroke="#c9962a" stroke-width="1.6"><path d="M306 212 h44 l-6 12 h-32Z" fill="#c9704a" stroke="#9c4f30"/><ellipse cx="318" cy="207" rx="9" ry="6.6" fill="#ffe066"/><ellipse cx="336" cy="207" rx="9" ry="6.6" fill="#ffe066"/><ellipse cx="327" cy="200" rx="9" ry="6.6" fill="#fff08a"/></g>';   /* World 3: lemons for the fizz */
  h+='<g fill="#eef8fd" stroke="#8fb8d0" stroke-width="1.5"><path d="M566 208 h18 l-2 17 h-14Z"/><path d="M567 200 h16 l-1 9 h-14Z"/><path d="M590 208 h18 l-2 17 h-14Z"/></g>'
    +'<rect x="302" y="224" width="408" height="10" rx="3" fill="#8a5530"/><rect x="302" y="224" width="408" height="3" rx="1.5" fill="#b97c43"/>'
    +'<rect x="308" y="234" width="400" height="36" fill="#f6ead2"/><rect x="308" y="262" width="400" height="8" fill="#c9a77a"/><path d="M308 238 H708" stroke="#e4d3b0" stroke-width="2"/>';
  for(i=0;i<14;i++){x=322+i*28.6;h+='<path d="M'+r1(x)+' 250 l8 -8 l8 8 l-8 8Z" fill="'+(i%2?'#2a9d8f':'#e8799f')+'"/>';}
  /* the low half door at the end of the counter (Boondi may not come past it) */
  h+='<rect x="212" y="96" width="8" height="174" fill="#7a4a28"/><rect x="300" y="96" width="8" height="174" fill="#7a4a28"/>'
    +'<rect x="221" y="212" width="78" height="58" rx="3" fill="#2a9d8f" stroke="#1d6f66" stroke-width="2.4"/><path d="M240 214 V268 M260 214 V268 M280 214 V268" stroke="#1d6f66" stroke-width="1.6" opacity=".7"/><path d="M224 264 L296 246" stroke="#1d6f66" stroke-width="4" opacity=".55"/>'
    +'<rect x="218" y="207" width="84" height="8" rx="3" fill="#1d6f66"/><circle cx="291" cy="238" r="3" fill="#e8c27a" stroke="#a87a14" stroke-width="1"/>'
    +'<rect x="228" y="219" width="58" height="17" rx="3" fill="#fff6dc" stroke="#8a5530" stroke-width="1.5"/><text x="257" y="231.6" font-size="9.6" font-weight="700" text-anchor="middle" fill="#b8322a" font-family="'+FONT+'" letter-spacing=".4">NO GOATS</text>';
  /* the striped awning */
  h+=awning(196,724,172,748,58,110,13,'#e8799f','#fff3e0');
  if(e.cold)h+='<path d="M196 58 H724" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
  /* the lane in front */
  h+=paving(270,e.pave,e.paveL)+'<rect y="268" width="800" height="5" fill="'+e.paveL+'"/>'
    +'<path d="M220 273 H708 L772 340 H150Z" fill="#ffd98a" opacity="'+(e.cold||e.lit?.2:.08)+'"/>'
    +(e.cold?frost(272):'')+tinted(e)+(o.inner||'');
  return h;
};

/* ==================== the old pantry: a small warm room, a wide copper tray on a table, a high window, a wall thermometer. No fridge ==================== */
ART.scenes.pantry=function(o){
  var e=env(o),h='',i,x,cols,wall=e.cold?'#e6dcc6':'#efe0bd',wall2=e.cold?'#d6c8ac':'#e0cc9f';
  h+='<defs><linearGradient id="paSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e.sky1+'"/><stop offset="1" stop-color="'+e.sky2+'"/></linearGradient><clipPath id="paWin"><rect x="500" y="94" width="84" height="100"/></clipPath></defs>'
    +'<rect width="800" height="262" fill="'+wall+'"/><rect y="206" width="800" height="56" fill="'+wall2+'"/><rect y="204" width="800" height="4" fill="#b99f72"/>'
    +'<g fill="'+wall2+'" opacity=".55"><ellipse cx="150" cy="70" rx="46" ry="12"/><ellipse cx="660" cy="150" rx="40" ry="10"/><ellipse cx="380" cy="186" rx="50" ry="8"/></g>'
    /* ceiling beam and an unlit lamp on a hook */
    +'<rect width="800" height="16" fill="#7a4a28"/><g fill="#5a3a22"><rect x="90" y="16" width="14" height="10"/><rect x="290" y="16" width="14" height="10"/><rect x="490" y="16" width="14" height="10"/><rect x="690" y="16" width="14" height="10"/></g>'
    +'<path d="M212 26 V50" stroke="#4a3a2a" stroke-width="2"/><path d="M204 52 H220 L223 74 H201Z" fill="#dfeef5" stroke="#6b7480" stroke-width="2"/><rect x="202" y="48" width="20" height="5" rx="2" fill="#6b7480"/><rect x="200" y="74" width="24" height="6" rx="2" fill="#6b7480"/>';
  /* stone floor */
  h+='<rect y="262" width="800" height="78" fill="#b7a78f"/><g stroke="#9d8d76" stroke-width="2"><path d="M0 290 H800 M0 316 H800"/><path d="M70 262 v28 M230 262 v28 M390 262 v28 M550 262 v28 M710 262 v28 M150 290 v26 M310 290 v26 M470 290 v26 M630 290 v26 M60 316 v24 M260 316 v24 M460 316 v24 M660 316 v24"/></g><rect y="259" width="800" height="5" fill="#8f7a5c"/>';
  /* the locked door (far left) */
  h+='<rect x="10" y="82" width="74" height="180" rx="3" fill="#6b4426"/><rect x="16" y="88" width="62" height="174" fill="#9a6b43"/><path d="M36 88 V262 M57 88 V262" stroke="#85592f" stroke-width="2"/><rect x="16" y="112" width="62" height="8" fill="#5f6770"/><rect x="16" y="222" width="62" height="8" fill="#5f6770"/>'
    +'<path d="M62 168 Q62 156 70 156 Q78 156 78 168" fill="none" stroke="#8e9aa6" stroke-width="3.4"/><rect x="59" y="167" width="22" height="18" rx="3" fill="#e0b82a" stroke="#a87a14" stroke-width="2"/><circle cx="70" cy="174" r="2.2" fill="#6b4a2a"/><path d="M70 175 v5" stroke="#6b4a2a" stroke-width="2"/>';
  /* shelves with jars, tins and a basket */
  h+='<rect x="232" y="100" width="208" height="6" rx="2" fill="#8a5530"/><rect x="232" y="152" width="208" height="6" rx="2" fill="#8a5530"/><g fill="#6b4426"><path d="M240 106 h6 v10Z M426 106 h6 l-6 10Z M240 158 h6 v10Z M426 158 h6 l-6 10Z"/></g>';
  cols=['#f7f3ea','#c9773a','#f2c94c','#9ab86a','#e9d7a6','#8a5a3c'];
  for(i=0;i<6;i++)h+=jar(252+i*33,152,22,i%2?25:30,cols[i],i%2?'#c98a22':'#aab4bd',i%2===1);
  h+='<path d="M246 100 Q244 80 262 78 Q280 80 278 100Z" fill="#d9b06a" stroke="#a8763a" stroke-width="1.6"/><path d="M248 88 H276 M247 94 H277" stroke="#a8763a" stroke-width="1.2"/>'
    +'<rect x="292" y="74" width="24" height="26" rx="3" fill="#c9d2da" stroke="#8a95a0" stroke-width="1.6"/><rect x="290" y="70" width="28" height="6" rx="2" fill="#8a95a0"/>'
    +'<rect x="326" y="78" width="20" height="22" rx="3" fill="#e2574c" stroke="#b8322a" stroke-width="1.6"/><rect x="324" y="74" width="24" height="6" rx="2" fill="#b8322a"/>'
    +'<path d="M360 100 Q356 76 374 74 Q392 76 388 100Z" fill="#c9704a" stroke="#9c4f30" stroke-width="1.6"/><rect x="364" y="69" width="20" height="6" rx="3" fill="#d9825a" stroke="#9c4f30" stroke-width="1.4"/>'
    +'<path d="M400 100 V84 Q400 78 408 78 H424 Q430 78 430 84 V100Z" fill="#efe6d2" stroke="#c9b98a" stroke-width="1.6"/><path d="M404 78 Q415 70 426 78" fill="none" stroke="#c9b98a" stroke-width="2"/>';
  /* the wall thermometer: the red line sits well up. This room is warm */
  h+='<rect x="448" y="90" width="20" height="74" rx="5" fill="#fff6dc" stroke="#8a5530" stroke-width="2"/><rect x="455.6" y="98" width="4.8" height="50" rx="2.4" fill="#e6e1d6"/><rect x="455.6" y="116" width="4.8" height="34" rx="2.4" fill="#e2574c"/><circle cx="458" cy="153" r="5.4" fill="#e2574c"/><path d="M462 102 h3 M462 110 h3 M462 118 h3 M462 126 h3 M462 134 h3 M462 142 h3" stroke="#8a6a4a" stroke-width="1.2"/>';
  /* the high window, shut: a blue morning outside, mist and drops on the cold panes (Chipku sits on the lower right pane) */
  h+='<rect x="493" y="87" width="98" height="114" rx="3" fill="#7a4a28"/><g clip-path="url(#paWin)"><rect x="500" y="94" width="84" height="100" fill="url(#paSky)"/>'
    +(o.sky==='night'?'<g fill="#fff8d6"><circle cx="514" cy="108" r="1.6"/><circle cx="538" cy="126" r="1.4"/><circle cx="566" cy="104" r="1.8"/><circle cx="576" cy="132" r="1.2"/></g>':'')
    +'<path d="M500 176 L516 166 L530 172 L530 160 L548 160 L548 170 L566 162 L584 172 V194 H500Z" fill="#8fa9c4" opacity=".8"/>'
    +'<path d="M584 128 Q560 122 548 104 M566 120 Q562 110 566 100 M556 114 Q548 114 540 108" fill="none" stroke="#5a5360" stroke-width="2.2" stroke-linecap="round"/>'
    +'<g fill="#fff" opacity=".5"><ellipse cx="520" cy="190" rx="24" ry="12"/><ellipse cx="566" cy="191" rx="22" ry="11"/><ellipse cx="504" cy="150" rx="8" ry="16"/></g>'
    +'<g fill="#eaf6ff" stroke="#9cc4e0" stroke-width="1"><path d="M511 154 q3.4 6.6 0 10 q-3.4 -3.4 0 -10z"/><path d="M524 166 q3 6 0 9 q-3 -3 0 -9z"/><path d="M533 150 q2.6 5.4 0 8 q-2.6 -2.6 0 -8z"/><path d="M578 150 q2.6 5.4 0 8 q-2.6 -2.6 0 -8z"/><path d="M579 172 q3 6 0 9 q-3 -3 0 -9z"/><path d="M516 112 q2.4 5 0 7.4 q-2.4 -2.4 0 -7.4z"/></g>'
    +'<path d="M511 164 V178 M524 175 V186 M579 181 V190" stroke="#eaf6ff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>'
    +'<path d="M542 94 V194 M500 144 H584" stroke="#7a4a28" stroke-width="4.4"/><rect x="538" y="140" width="8" height="8" rx="2" fill="#e0b82a" stroke="#a87a14" stroke-width="1"/><rect x="486" y="199" width="112" height="8" rx="3" fill="#8a5530"/>';
  /* the table with the wide copper tray (left). A faint pale ring marks the tray */
  h+='<rect x="106" y="242" width="10" height="76" fill="#7a4a28"/><rect x="262" y="242" width="10" height="76" fill="#7a4a28"/><rect x="100" y="240" width="178" height="10" fill="#8a5530"/><rect x="92" y="232" width="194" height="10" rx="3" fill="#a8683a" stroke="#7a4a28" stroke-width="1.6"/>'
    +'<ellipse cx="189" cy="231" rx="88" ry="8" fill="#a8551f"/><ellipse cx="189" cy="228" rx="88" ry="8" fill="#d98a4a" stroke="#a8551f" stroke-width="2.2"/><ellipse cx="189" cy="228.4" rx="76" ry="5.4" fill="#e6a468"/><ellipse cx="189" cy="228.6" rx="56" ry="3.6" fill="none" stroke="#fbe9d2" stroke-width="1.6" opacity=".75"/><path d="M118 225 Q150 221 186 221" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>';
  /* sacks and a big clay jar (right) */
  h+='<path d="M632 262 Q622 226 640 214 H676 Q694 226 684 262Z" fill="#e3d2a8" stroke="#b9a274" stroke-width="2"/><path d="M644 214 Q658 204 672 214" fill="none" stroke="#b9a274" stroke-width="3"/><path d="M640 236 H678" stroke="#c9b98a" stroke-width="2" stroke-dasharray="5 4"/>'
    +'<path d="M700 262 Q686 222 708 206 H744 Q766 222 752 262Z" fill="#c9704a" stroke="#9c4f30" stroke-width="2"/><rect x="704" y="200" width="44" height="8" rx="4" fill="#d9825a" stroke="#9c4f30" stroke-width="1.6"/><path d="M700 232 Q726 240 752 232" fill="none" stroke="#9c4f30" stroke-width="1.6"/>';
  /* light from the window across the room */
  h+='<path d="M500 194 L584 194 L500 340 L330 340Z" fill="'+(e.cold?'#dcecff':'#fff3c0')+'" opacity=".2"/>'+tinted(e)+(o.inner||'');
  return h;
};

/* ==================== Colour Lane, outside: doorways in different colours, dyed cloth on a line, flower pots, the ice handcart ==================== */
function door(x,w,top,col,dark){
  var r=w/2,b=262;
  return '<path d="M'+(x-5)+' '+b+' V'+(top+r)+' Q'+(x-5)+' '+(top-5)+' '+(x+r)+' '+(top-5)+' Q'+(x+w+5)+' '+(top-5)+' '+(x+w+5)+' '+(top+r)+' V'+b+'Z" fill="#f6ead2" opacity=".9"/>'
    +'<path d="M'+x+' '+b+' V'+(top+r)+' Q'+x+' '+top+' '+(x+r)+' '+top+' Q'+(x+w)+' '+top+' '+(x+w)+' '+(top+r)+' V'+b+'Z" fill="'+col+'" stroke="'+dark+'" stroke-width="2"/>'
    +'<path d="M'+(x+r)+' '+top+' V'+b+' M'+(x+r*.5)+' '+(top+r*.36)+' V'+b+' M'+(x+r*1.5)+' '+(top+r*.36)+' V'+b+'" stroke="'+dark+'" stroke-width="1.6" opacity=".7"/>'
    +'<circle cx="'+(x+r-5)+'" cy="'+(b-56)+'" r="2.6" fill="#e8c27a"/><circle cx="'+(x+r+5)+'" cy="'+(b-56)+'" r="2.6" fill="#e8c27a"/><rect x="'+(x-9)+'" y="'+(b-4)+'" width="'+(w+18)+'" height="6" rx="2" fill="#bfa887"/>';
}
function shutters(x,y,w,hh,col,dark,lit){
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="'+(w/2)+'" fill="'+(lit?'#ffd98a':'#4a4050')+'"/><rect x="'+(x-w*.42)+'" y="'+(y+6)+'" width="'+(w*.42)+'" height="'+(hh-6)+'" rx="2" fill="'+col+'" stroke="'+dark+'" stroke-width="1.4"/><rect x="'+(x+w)+'" y="'+(y+6)+'" width="'+(w*.42)+'" height="'+(hh-6)+'" rx="2" fill="'+col+'" stroke="'+dark+'" stroke-width="1.4"/>'
    +'<rect x="'+(x-w*.5)+'" y="'+(y+hh)+'" width="'+(w*2)+'" height="5" rx="2" fill="#bfa887"/>';
}
function wheel(cx,cy,r){
  var s='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#5a3a22" stroke-width="5"/><g stroke="#8a5530" stroke-width="2.6">',a;
  for(a=0;a<8;a++)s+='<path d="M'+cx+' '+cy+' L'+r1(cx+Math.cos(a*Math.PI/4)*(r-2))+' '+r1(cy+Math.sin(a*Math.PI/4)*(r-2))+'"/>';
  return s+'</g><circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#6b7480" stroke="#3a4350" stroke-width="1.6"/>';
}
ART.scenes.lane=function(o){
  var e=env(o),h='',i,x,t,px,py,cols,W=e.cold?[ '#d9a7a0','#e8dcc0','#b3c4d2','#cf9a78' ]:[ '#eaa9a0','#f3e2b8','#b9cfdf','#dc9a70' ],lit=e.lit;
  h+='<defs><linearGradient id="laSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e.sky1+'"/><stop offset="1" stop-color="'+e.sky2+'"/></linearGradient></defs><rect width="800" height="340" fill="url(#laSky)"/>';
  if(o.sky==='night'){h+='<g fill="#fff8d6"><circle cx="60" cy="16" r="1.6"/><circle cx="250" cy="12" r="1.8"/><circle cx="470" cy="20" r="1.4"/><circle cx="640" cy="10" r="1.8"/><circle cx="760" cy="26" r="1.4"/></g>';}
  else if(o.sky!=='dusk'){h+='<circle cx="470" cy="24" r="'+(e.cold?34:44)+'" fill="#fff6c8" opacity=".5"/><circle cx="470" cy="24" r="'+(e.cold?15:19)+'" fill="'+(e.cold?'#fffbe6':'#fff3b0')+'"/>';}
  /* the houses, left to right: the Sherbet House corner, then four house fronts */
  h+='<rect x="0" y="52" width="122" height="210" fill="'+e.wall+'"/><rect x="0" y="52" width="122" height="8" fill="'+e.wall2+'"/>'+bricks(0,150,122,112,e.brick,e.brickL)
    +'<rect x="118" y="30" width="184" height="232" fill="'+W[0]+'"/><rect x="298" y="58" width="192" height="204" fill="'+W[1]+'"/><rect x="486" y="22" width="182" height="240" fill="'+W[2]+'"/><rect x="664" y="64" width="136" height="198" fill="'+W[3]+'"/>'
    +'<g fill="#000" opacity=".1"><rect x="118" y="30" width="184" height="7"/><rect x="298" y="58" width="192" height="7"/><rect x="486" y="22" width="182" height="7"/><rect x="664" y="64" width="136" height="7"/><rect x="298" y="58" width="5" height="204"/><rect x="664" y="64" width="5" height="198"/></g>';
  for(x=124;x<298;x+=26)h+='<rect x="'+x+'" y="20" width="14" height="10" fill="'+W[0]+'"/>';
  for(x=492;x<664;x+=26)h+='<rect x="'+x+'" y="12" width="14" height="10" fill="'+W[2]+'"/>';
  /* the Sherbet House awning, round the corner */
  h+=awning(0,104,0,122,104,134,3,'#e8799f','#fff3e0');
  /* upper windows with shutters, a wooden balcony with pots */
  h+=shutters(196,56,30,48,'#2a9d8f','#1d6f66',lit)+shutters(566,48,30,50,'#e8799f','#b8527a',lit)+shutters(716,90,26,42,'#ffd166','#c98a22',lit)
    +'<rect x="336" y="74" width="34" height="40" rx="17" fill="'+(lit?'#ffd98a':'#4a4050')+'"/><rect x="420" y="74" width="34" height="40" rx="17" fill="'+(lit?'#ffd98a':'#4a4050')+'"/>'
    +'<rect x="322" y="112" width="146" height="7" rx="2" fill="#8a5530"/><g stroke="#8a5530" stroke-width="3"><path d="M328 96 V112 M346 96 V112 M364 96 V112 M382 96 V112 M400 96 V112 M418 96 V112 M436 96 V112 M454 96 V112 M462 96 V112"/></g><rect x="322" y="93" width="146" height="5" rx="2" fill="#a8683a"/>'
    +pot(388,94,.62,'#e8799f')+pot(408,94,.62,'#ffd166');
  /* doorways, each a different colour */
  h+=door(178,66,124,'#2a9d8f','#1d6f66')+door(362,66,132,'#f2b134','#b8841f')+door(500,60,128,'#4895ef','#2b6cb0')+door(716,60,140,'#5fa84f','#3f7a35');
  /* a line of dyed cloth across the lane */
  h+='<path d="M122 92 Q400 150 664 84" fill="none" stroke="#6b5a4a" stroke-width="1.6"/>';
  cols=['#e8799f','#ffd166','#2a9d8f','#9d4edd','#f29a4a','#4895ef','#e2574c'];
  for(i=0;i<7;i++){t=.14+i*.12;px=r1((1-t)*(1-t)*122+2*t*(1-t)*400+t*t*664);py=r1((1-t)*(1-t)*92+2*t*(1-t)*150+t*t*84);
    h+='<path d="M'+(px-13)+' '+(py-1)+' h26 l-1.6 '+(26+i%3*5)+' q-5.6 3.4 -11.4 0 q-5.8 -3.4 -11.4 0Z" fill="'+cols[i]+'" stroke="#000" stroke-opacity=".12" stroke-width="1"/><path d="M'+(px-9)+' '+(py+7)+' h18" stroke="#fff" stroke-width="2" opacity=".45"/>';}
  /* the lane itself */
  h+=paving(262,e.pave,e.paveL)+'<rect y="260" width="800" height="5" fill="'+e.paveL+'"/>'
    +pot(146,262,1,'#e8799f')+pot(274,262,.9,'#ffd166')+pot(338,262,.9,'#e2574c')+pot(456,262,.9,'#e8799f')+pot(788,262,1,'#ffd166')+pot(36,262,.9,'#ffd166');
  /* the ice handcart: a striped roof to keep the sun off, woolly muffs on its handles, and (in World 1) one small wooden box packed with sawdust.
     The box end is at x 542..592 so that a phone still shows it beside the cast; Chipku sits on the roof */
  h+='<path d="M532 238 V172 M684 238 V172" stroke="#7a4a28" stroke-width="5"/>'
    +'<path d="M516 150 H700 L708 170 H508Z" fill="#fff"/><g fill="#4895ef"><path d="M516 150 h23 l-1 20 h-24Z M562 150 h23 v20 h-24Z M608 150 h23 l1 20 h-24Z M654 150 h23 l2 20 h-24Z"/></g><path d="M508 170 H708" stroke="#2b6cb0" stroke-width="3" stroke-linecap="round"/><path d="M508 170 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0 q8.3 9 16.6 0" fill="none" stroke="#2b6cb0" stroke-width="2"/>'
    +'<path d="M626 172 v12" stroke="#8a6a4a" stroke-width="1.6"/><path d="M620 192 Q620 183 626 183 Q632 183 632 192Z" fill="#e0b82a" stroke="#a87a14" stroke-width="1.4"/><circle cx="626" cy="194" r="2" fill="#a87a14"/>'
    +(e.w==='w1'||!e.w?'<rect x="542" y="212" width="50" height="26" rx="2" fill="#c98a4f" stroke="#8a5530" stroke-width="2"/><path d="M542 224 H592" stroke="#8a5530" stroke-width="1.6"/><path d="M544 213 Q552 202 562 208 Q570 200 578 207 Q586 203 590 213Z" fill="#f2d28a" stroke="#c9a14f" stroke-width="1.6" stroke-linejoin="round"/>':'')
    +'<path d="M636 238 Q638 222 654 222 Q668 222 670 238Z" fill="#b7a184" stroke="#8f7a5c" stroke-width="1.6"/>'
    +'<rect x="522" y="238" width="172" height="12" rx="3" fill="#a8683a" stroke="#7a4a28" stroke-width="2"/><path d="M522 244 H694" stroke="#7a4a28" stroke-width="1.2" opacity=".6"/>'
    +'<path d="M694 243 L720 226" stroke="#7a4a28" stroke-width="5" stroke-linecap="round"/><path d="M705 236 L718 227.5" stroke="#e63946" stroke-width="9" stroke-linecap="round"/><path d="M709 234.4 l3 4 M713 231.6 l3 4" stroke="#fff" stroke-width="1.8"/>'
    +wheel(566,278,27)+wheel(654,278,27)+'<path d="M610 250 V300" stroke="#7a4a28" stroke-width="5" stroke-linecap="round"/>';
  h+=(e.cold?frost(264):'')+tinted(e)+(o.inner||'');
  return h;
};

/* ==================== World 2: the flat, sunny roof of the Sherbet House. A cool clay pot and a sun-warmed dark pot stand on the wall ==================== */
ART.scenes.sunnyRoof=function(o){
  var e=env(o),h='',i,x,cols,lit=e.lit;
  h+='<defs><linearGradient id="srSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e.sky1+'"/><stop offset="1" stop-color="'+e.sky2+'"/></linearGradient></defs><rect width="800" height="340" fill="url(#srSky)"/>';
  if(o.sky==='night')h+='<g fill="#fff8d6"><circle cx="90" cy="22" r="1.8"/><circle cx="260" cy="34" r="1.5"/><circle cx="420" cy="18" r="1.8"/><circle cx="700" cy="30" r="1.6"/></g>';
  else if(o.sky!=='dusk')h+='<circle cx="286" cy="38" r="40" fill="#fff6c8" opacity=".55"/><circle cx="286" cy="38" r="20" fill="#ffe27a"/><g fill="#fff" opacity=".85"><circle cx="96" cy="52" r="13"/><circle cx="114" cy="45" r="17"/><circle cx="133" cy="53" r="13"/><circle cx="430" cy="40" r="10"/><circle cx="445" cy="34" r="13"/><circle cx="460" cy="41" r="10"/></g>';
  /* the old city beyond: flat roofs in soft colours, trees between them */
  cols=['#e9c79a','#dca98a','#f1dbb0','#c9d3c0','#e6b99b','#f3e2b8','#d8b48c','#ecd0a4'];
  var W=[96,74,110,84,102,78,120,90],T=[118,98,126,106,92,120,110,100];x=-10;
  for(i=0;i<8;i++){h+='<rect x="'+x+'" y="'+T[i]+'" width="'+W[i]+'" height="'+(200-T[i])+'" fill="'+cols[i]+'"/><rect x="'+(x-3)+'" y="'+(T[i]-5)+'" width="'+(W[i]+6)+'" height="7" rx="2" fill="#000" opacity=".1"/>'
      +'<g fill="'+(lit?'#ffd98a':'#6f6370')+'" opacity=".6"><rect x="'+(x+14)+'" y="'+(T[i]+16)+'" width="12" height="18" rx="6"/><rect x="'+(x+W[i]-30)+'" y="'+(T[i]+16)+'" width="12" height="18" rx="6"/></g>';
    if(i%3===1)h+='<g fill="#6fae5c"><circle cx="'+(x+W[i]-4)+'" cy="'+(T[i]+34)+'" r="15"/><circle cx="'+(x+W[i]+12)+'" cy="'+(T[i]+42)+'" r="13"/></g>';
    x+=W[i];}
  /* a washing line with clean cloths */
  h+='<path d="M60 74 V182 M536 92 V120" stroke="#7a4a28" stroke-width="5" stroke-linecap="round"/><path d="M60 80 Q300 118 540 96" fill="none" stroke="#6b5a4a" stroke-width="1.8"/>';
  cols=['#fffdf6','#ffd3e0','#fffdf6','#cfe9f6','#fffdf6','#ffe9a8'];
  for(i=0;i<6;i++){var t=.12+i*.145,px=r1((1-t)*(1-t)*60+2*t*(1-t)*300+t*t*540),py=r1((1-t)*(1-t)*80+2*t*(1-t)*118+t*t*96);
    h+='<path d="M'+(px-15)+' '+(py-1)+' h30 l-1.4 '+(30+i%2*6)+' q-6.6 3.6 -13.6 0 q-7 -3.6 -13.6 0Z" fill="'+cols[i]+'" stroke="#000" stroke-opacity=".12"/><path d="M'+(px-11)+' '+(py-4)+' v7 M'+(px+11)+' '+(py-4)+' v7" stroke="#a8683a" stroke-width="2.6" stroke-linecap="round"/>';}
  /* the low wall round the roof, with a pattern of small openings */
  h+='<rect y="180" width="800" height="84" fill="'+e.wall+'"/><rect y="174" width="800" height="11" rx="2" fill="'+e.wall2+'"/><g fill="'+e.brickL+'" opacity=".42">';
  for(x=18;x<536;x+=46)h+='<path d="M'+x+' 214 l11 -14 l11 14 l-11 14Z"/>';
  h+='</g><path d="M0 246 H800" stroke="'+e.wall2+'" stroke-width="4"/>';
  /* on the wall: the cool clay pot (in the shade of a leaf roof) and the dark pot that stands in the sun */
  h+='<path d="M336 174 Q322 150 342 134 H378 Q398 150 384 174Z" fill="#c9704a" stroke="#9c4f30" stroke-width="2.4"/><rect x="338" y="126" width="44" height="9" rx="4" fill="#d9825a" stroke="#9c4f30" stroke-width="1.8"/><path d="M333 156 Q360 165 387 156" fill="none" stroke="#9c4f30" stroke-width="1.8"/><path d="M346 142 Q340 152 344 164" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4"/>'
    +'<path d="M438 174 Q428 154 444 142 H484 Q500 154 490 174Z" fill="#4a4a52" stroke="#2f2f36" stroke-width="2.4"/><rect x="438" y="134" width="52" height="9" rx="4" fill="#5d5d66" stroke="#2f2f36" stroke-width="1.8"/><path d="M450 149 Q444 157 448 167" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>'
    +(lit?'':'<g stroke="#ffb64d" stroke-width="3" stroke-linecap="round"><path d="M464 126 v-10 M448 129 l-6 -8 M480 129 l6 -8"/></g>');
  /* the stair room at the right: a plain warm wall (Chipku sits here), a door, a string of dried chillies */
  h+='<rect x="532" y="84" width="268" height="180" fill="'+e.wall2+'"/><rect x="524" y="76" width="284" height="12" rx="3" fill="'+e.brickL+'"/><rect x="532" y="88" width="268" height="7" fill="#000" opacity=".1"/>'
    +door(640,66,132,'#2a9d8f','#1d6f66')+'<path d="M744 104 V170" stroke="#8a6a4a" stroke-width="2"/><g fill="#e2432f" stroke="#a82a1c" stroke-width="1"><path d="M744 112 q12 4 14 18 q-11 -3 -14 -11z"/><path d="M744 112 q-12 4 -14 18 q11 -3 14 -11z"/><path d="M744 130 q12 4 14 18 q-11 -3 -14 -11z"/><path d="M744 130 q-12 4 -14 18 q11 -3 14 -11z"/><path d="M744 148 q12 4 14 18 q-11 -3 -14 -11z"/><path d="M744 148 q-12 4 -14 18 q11 -3 14 -11z"/></g>';
  /* the big clock, brought up for the sugar race (Chipku sits under it) */
  h+=clock(560,132,18);
  /* the roof floor: warm tiles, flower pots, a rope bed at the left */
  h+=paving(262,e.pave,e.paveL)+'<rect y="260" width="800" height="5" fill="'+e.paveL+'"/>'+pot(176,264,1.1,'#ffb84d')+pot(206,266,.9,'#e8799f')+pot(610,264,1,'#e8799f')+pot(770,266,1.1,'#ffd166')
    +'<rect x="20" y="246" width="128" height="12" rx="4" fill="#a8683a"/><path d="M28 258 V292 M140 258 V292" stroke="#7a4a28" stroke-width="7" stroke-linecap="round"/><g stroke="#f0dcae" stroke-width="2"><path d="M26 249 H142 M26 253 H142"/></g>';
  return h+tinted(e)+(o.inner||'');
};
ART.scenes.sunnyRoof.label='The sunny roof of the Sherbet House';

/* ==================== World 2: Bibi Rozina's salt yard. White and pink salt heaps, brass scales, sieves, wide shallow pans in the sun ==================== */
function saltHeap(cx,base,w,hh,col,dark,lite){
  return '<path d="M'+(cx-w)+' '+base+' Q'+(cx-w*.5)+' '+(base-hh*.5)+' '+(cx-w*.14)+' '+(base-hh*.96)+' Q'+cx+' '+(base-hh*1.04)+' '+(cx+w*.16)+' '+(base-hh*.93)+' Q'+(cx+w*.55)+' '+(base-hh*.46)+' '+(cx+w)+' '+base+'Z" fill="'+col+'" stroke="'+dark+'" stroke-width="2" stroke-linejoin="round"/>'
    +'<path d="M'+(cx+w*.16)+' '+r1(base-hh*.93)+' Q'+(cx+w*.55)+' '+(base-hh*.46)+' '+(cx+w)+' '+base+' H'+(cx+w*.3)+' Q'+(cx+w*.34)+' '+(base-hh*.4)+' '+(cx+w*.16)+' '+r1(base-hh*.93)+'Z" fill="'+dark+'" opacity=".45"/>'
    +'<g fill="'+lite+'"><path d="M'+(cx-w*.2)+' '+(base-hh*.62)+' l4 -4 l4 4 l-4 4z"/><path d="M'+(cx-w*.45)+' '+(base-hh*.26)+' l4 -4 l4 4 l-4 4z"/><path d="M'+(cx+w*.02)+' '+(base-hh*.4)+' l3.4 -3.4 l3.4 3.4 l-3.4 3.4z"/><path d="M'+(cx-w*.08)+' '+(base-hh*.84)+' l3 -3 l3 3 l-3 3z"/></g>';
}
function sack(x,base,col,top){
  return '<path d="M'+(x-22)+' '+base+' Q'+(x-28)+' '+(base-26)+' '+(x-18)+' '+(base-40)+' H'+(x+18)+' Q'+(x+28)+' '+(base-26)+' '+(x+22)+' '+base+'Z" fill="#e3d2a8" stroke="#b9a274" stroke-width="2"/><path d="M'+(x-19)+' '+(base-39)+' Q'+x+' '+(base-60)+' '+(x+19)+' '+(base-39)+'Z" fill="'+col+'" stroke="'+top+'" stroke-width="1.8"/><ellipse cx="'+x+'" cy="'+(base-39)+'" rx="20" ry="4.6" fill="none" stroke="#c9b98a" stroke-width="3"/>';
}
ART.scenes.saltYard=function(o){
  var e=env(o),h='',i,x,lit=e.lit;
  h+='<defs><linearGradient id="syS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e.sky1+'"/><stop offset="1" stop-color="'+e.sky2+'"/></linearGradient></defs><rect width="800" height="340" fill="url(#syS)"/>';
  if(o.sky==='night')h+='<g fill="#fff8d6"><circle cx="120" cy="26" r="1.8"/><circle cx="300" cy="20" r="1.6"/><circle cx="520" cy="30" r="1.8"/></g>';
  else if(o.sky!=='dusk')h+='<circle cx="410" cy="34" r="40" fill="#fff6c8" opacity=".55"/><circle cx="410" cy="34" r="20" fill="#ffe27a"/><g fill="#fff" opacity=".85"><circle cx="196" cy="40" r="12"/><circle cx="213" cy="34" r="15"/><circle cx="230" cy="41" r="12"/></g>';
  /* low hills far away, then the yard wall of mud brick */
  h+='<path d="M0 128 Q90 84 190 116 Q290 80 400 112 Q500 82 610 114 Q710 88 800 118 V170 H0Z" fill="#cdb893" opacity=".8"/>'+bricks(0,142,800,120,e.brick,e.brickL)+'<rect y="134" width="800" height="11" rx="2" fill="'+e.wall2+'"/>';
  /* two round sieves hang on the wall */
  for(i=0;i<2;i++){x=268+i*44;h+='<circle cx="'+x+'" cy="'+(160+i*4)+'" r="'+(17-i*3)+'" fill="#f6ead2" stroke="#8a5530" stroke-width="4"/><path d="M'+(x-11)+' '+(160+i*4)+' h22 M'+(x-9)+' '+(154+i*4)+' h18 M'+(x-9)+' '+(166+i*4)+' h18 M'+x+' '+(149+i*4)+' v22 M'+(x-6)+' '+(150+i*4)+' v20 M'+(x+6)+' '+(150+i*4)+' v20" stroke="#a8845a" stroke-width="1.2"/>';}
  /* the ground, then the heaps: white, pink, white */
  h+='<rect y="256" width="800" height="84" fill="'+e.pave+'"/><g fill="#fff" opacity=".6"><ellipse cx="350" cy="264" rx="120" ry="7"/><ellipse cx="480" cy="268" rx="110" ry="7"/><ellipse cx="150" cy="270" rx="100" ry="6"/><ellipse cx="420" cy="322" rx="130" ry="6"/></g><g fill="'+e.paveL+'" opacity=".6"><ellipse cx="250" cy="300" rx="60" ry="3"/><ellipse cx="560" cy="306" rx="70" ry="3"/></g>';
  h+=saltHeap(362,264,78,122,'#fbfdff','#c3d3e0','#ffffff')+saltHeap(470,266,74,104,'#f9d3cf','#dba49d','#fff1ee')+saltHeap(168,266,66,84,'#fbfdff','#c3d3e0','#ffffff');
  /* the store shed at the right: a plain plank wall (Chipku sits here), brass scales on a table, sacks of red and yellow spice */
  h+='<rect x="534" y="96" width="266" height="168" fill="#c08a55"/><g stroke="#9a6838" stroke-width="2" opacity=".7"><path d="M586 96 V264 M632 96 V264 M678 96 V264 M724 96 V264 M770 96 V264"/></g><rect x="522" y="84" width="290" height="16" rx="4" fill="#8a5530"/><path d="M522 100 H800" stroke="#000" stroke-width="5" opacity=".12"/>'
    +'<rect x="616" y="112" width="150" height="30" rx="4" fill="#fff6dc" stroke="#8a5530" stroke-width="2.4"/><text x="691" y="133" font-size="16" font-weight="700" text-anchor="middle" fill="#b8322a" font-family="'+FONT+'">SALT YARD</text>'
    +'<rect x="608" y="220" width="96" height="8" rx="2" fill="#7a4a28"/><path d="M616 228 V268 M696 228 V268" stroke="#7a4a28" stroke-width="6"/>'
    +'<path d="M656 220 V166 M630 174 H682" stroke="#c98a22" stroke-width="5" stroke-linecap="round"/><circle cx="656" cy="164" r="5" fill="#ffd166" stroke="#c98a22" stroke-width="2"/><path d="M630 174 l-11 26 h22Z M682 174 l-11 26 h22Z" fill="none" stroke="#c98a22" stroke-width="1.8"/><path d="M616 200 h28 q-3 11 -14 11 q-11 0 -14 -11Z M668 200 h28 q-3 11 -14 11 q-11 0 -14 -11Z" fill="#ffd166" stroke="#c98a22" stroke-width="2"/><path d="M642 220 h28" stroke="#c98a22" stroke-width="6" stroke-linecap="round"/>'
    +sack(732,270,'#e2432f','#a82a1c')+sack(776,274,'#f2b134','#b8841f');
  /* wide shallow pans in the sun: water that is drying to salt */
  h+='<g stroke="#8a5530" stroke-width="3"><path d="M18 286 H140 L128 310 H2Z" fill="#a8683a"/><path d="M150 292 H232 L222 314 H136Z" fill="#a8683a"/></g><path d="M24 290 H130 L121 305 H12Z" fill="#9fdcf0"/><path d="M155 296 H222 L215 309 H144Z" fill="#eef6fb"/><path d="M34 294 h30 M80 300 h26" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><g fill="#fff" stroke="#c3d3e0" stroke-width="1"><rect x="162" y="299" width="5" height="5"/><rect x="176" y="302" width="4" height="4"/><rect x="190" y="298" width="5" height="5"/><rect x="204" y="302" width="4" height="4"/></g>'
    +'<path d="M604 300 H764 L752 326 H588Z" fill="#a8683a" stroke="#8a5530" stroke-width="3"/><path d="M611 304 H752 L743 320 H599Z" fill="#9fdcf0"/><path d="M630 309 h36 M690 315 h30" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>';
  return h+tinted(e)+(o.inner||'');
};
ART.scenes.saltYard.label='Bibi Rozina\u2019s salt yard';

/* ==================== World 3: the pottery yard. A kiln with its door shut, racks of pots, a wheel ==================== */
function clayJar(x,base,s,col,dark){
  return '<path d="M'+r1(x-6*s)+' '+r1(base-26*s)+' Q'+r1(x-17*s)+' '+r1(base-14*s)+' '+r1(x-8*s)+' '+base+' H'+r1(x+8*s)+' Q'+r1(x+17*s)+' '+r1(base-14*s)+' '+r1(x+6*s)+' '+r1(base-26*s)+'Z" fill="'+col+'" stroke="'+dark+'" stroke-width="1.6" stroke-linejoin="round"/>'
    +'<rect x="'+r1(x-8*s)+'" y="'+r1(base-30*s)+'" width="'+r1(16*s)+'" height="'+r1(5*s)+'" rx="2" fill="'+col+'" stroke="'+dark+'" stroke-width="1.4"/><path d="M'+r1(x-11*s)+' '+r1(base-14*s)+' Q'+x+' '+r1(base-10*s)+' '+r1(x+11*s)+' '+r1(base-14*s)+'" fill="none" stroke="'+dark+'" stroke-width="1.2"/>';
}
function noonSky(id,o,e,sx){
  var h='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+e.sky1+'"/><stop offset="1" stop-color="'+e.sky2+'"/></linearGradient></defs><rect width="800" height="340" fill="url(#'+id+')"/>';
  if(o.sky==='night')h+='<g fill="#fff8d6"><circle cx="90" cy="24" r="1.8"/><circle cx="230" cy="40" r="1.5"/><circle cx="330" cy="18" r="1.8"/><circle cx="470" cy="34" r="1.6"/><circle cx="620" cy="20" r="1.8"/><circle cx="720" cy="42" r="1.5"/></g><path d="M'+(sx-8)+' 18 A18 18 0 1 0 '+(sx+14)+' 44 A15 15 0 1 1 '+(sx-8)+' 18Z" fill="#fff3c4"/>';
  else if(o.sky!=='dusk')h+='<circle cx="'+sx+'" cy="34" r="44" fill="#fff6c8" opacity=".6"/><circle cx="'+sx+'" cy="34" r="22" fill="#ffe27a"/>';
  return h;
}
ART.scenes.potteryYard=function(o){
  var e=env(o),h=noonSky('pySky',o,e,470),i,x;
  h+='<path d="M0 116 Q110 92 220 112 Q340 88 460 110 Q600 90 800 112 V170 H0Z" fill="#d9a877" opacity=".75"/>'+bricks(0,128,800,134,e.brick,e.brickL)+'<rect y="120" width="800" height="11" rx="2" fill="'+e.wall2+'"/>';
  /* the kiln, in the middle so that a phone shows it: a brick dome, a chimney, an iron door that stays shut, a warm glow behind the bricks */
  h+='<g transform="translate(214 0)"><rect x="92" y="30" width="34" height="66" fill="'+e.brickL+'"/><rect x="86" y="24" width="46" height="10" rx="2" fill="#8a4a2e"/>'
    +'<path d="M16 268 V150 Q16 74 110 74 Q204 74 204 150 V268Z" fill="#b8663f" stroke="#7f4228" stroke-width="3"/><g fill="none" stroke="#7f4228" stroke-width="1.6" opacity=".6"><path d="M20 132 H200 M16 156 H204 M16 180 H204 M16 204 H204 M16 228 H204 M16 252 H204 M36 108 H184 M58 90 H162"/><path d="M60 108 v24 M110 90 v18 M160 108 v24 M40 132 v24 M180 132 v24 M34 180 v24 M186 180 v24 M40 228 v24 M180 228 v24"/></g>'
    +'<path d="M66 262 V186 Q66 150 110 150 Q154 150 154 186 V262Z" fill="#ffb64d" opacity=".55"/><path d="M74 262 V190 Q74 160 110 160 Q146 160 146 190 V262Z" fill="#4d545e" stroke="#2f343b" stroke-width="3"/><path d="M80 196 H140 M80 232 H140" stroke="#6b7480" stroke-width="5"/><circle cx="136" cy="214" r="5" fill="#c98a22" stroke="#7f5a14" stroke-width="1.6"/></g>';
  /* two racks of pots: brown ones waiting to be fired, orange ones that have been */
  h+='<g fill="#7a4a28"><rect x="8" y="92" width="7" height="172"/><rect x="206" y="92" width="7" height="172"/><rect x="428" y="92" width="6" height="172"/><rect x="522" y="92" width="6" height="172"/></g>';
  for(i=0;i<3;i++)h+='<rect x="2" y="'+(136+i*44)+'" width="216" height="7" rx="2" fill="#a8683a" stroke="#7a4a28" stroke-width="1"/><rect x="424" y="'+(136+i*44)+'" width="108" height="7" rx="2" fill="#a8683a" stroke="#7a4a28" stroke-width="1"/>';
  for(i=0;i<8;i++){x=[32,72,112,152,190,446,478,508][i];h+=clayJar(x,136,i%2?.9:1.05,i%3?'#a98a72':'#dd7f4a',i%3?'#7d6350':'#a8532a')+clayJar(x,180,i%2?1.05:.9,i%4?'#dd7f4a':'#a98a72',i%4?'#a8532a':'#7d6350')+clayJar(x,224,i%3?.95:1.05,i%2?'#dd7f4a':'#e08f5c','#a8532a');}
  /* the shed at the right: a plain plaster wall (Chipku sits here), a painted sign, the wheel */
  h+='<rect x="534" y="84" width="266" height="180" fill="'+e.wall+'"/><rect x="522" y="72" width="290" height="15" rx="4" fill="#8a5530"/><path d="M522 88 H800" stroke="#000" stroke-width="5" opacity=".12"/>'
    +'<rect x="610" y="100" width="168" height="32" rx="4" fill="#fff6dc" stroke="#8a5530" stroke-width="2.4"/><text x="694" y="122" font-size="16" font-weight="700" text-anchor="middle" fill="#a8532a" font-family="'+FONT+'">POTTERY YARD</text>'
    +'<path d="M618 150 H770" stroke="#7a4a28" stroke-width="5" stroke-linecap="round"/><path d="M634 150 v20 M664 150 v16 M694 150 v22 M724 150 v16 M752 150 v20" stroke="#7a4a28" stroke-width="2.4"/><g fill="none" stroke="#6b7480" stroke-width="2.6"><path d="M628 170 h12 l-3 14 h-6z M658 166 q6 10 12 0 M690 172 h8 v14 h-8z M718 166 q6 12 12 0 M746 170 h12 l-6 14z"/></g>';
  h+='<rect y="260" width="800" height="80" fill="'+e.pave+'"/><g fill="'+e.paveL+'" opacity=".6"><ellipse cx="120" cy="286" rx="110" ry="5"/><ellipse cx="410" cy="300" rx="130" ry="5"/><ellipse cx="680" cy="316" rx="110" ry="5"/></g>'
    +'<path d="M648 262 H732 M690 262 V304" stroke="#7a4a28" stroke-width="7" stroke-linecap="round"/><ellipse cx="690" cy="308" rx="48" ry="10" fill="#a8683a" stroke="#7a4a28" stroke-width="2.6"/><ellipse cx="690" cy="258" rx="40" ry="8" fill="#c98a4f" stroke="#7a4a28" stroke-width="2.6"/><path d="M668 254 Q656 232 674 222 H706 Q724 232 712 254Z" fill="#a98a72" stroke="#7d6350" stroke-width="2.4"/><ellipse cx="690" cy="222" rx="16" ry="4" fill="#7d6350"/>'
    +'<path d="M20 286 H84 L78 322 H26Z" fill="#8e9aa6" stroke="#5f6a75" stroke-width="2.6"/><ellipse cx="52" cy="286" rx="32" ry="7" fill="#8a6a54" stroke="#5f6a75" stroke-width="2.6"/>';
  return h+tinted(e)+(o.inner||'');
};
ART.scenes.potteryYard.label='Sajawal\u2019s pottery yard';

/* ==================== World 3: the big iron gate of the yard, seen from the lane. ironGate = orange patches and a dripping spout; newGate = painted blue, spout mended.
   The people stand in front of it, so the patches that matter are above their heads and by the right-hand hinge ==================== */
function gateScene(o,painted){
  var e=env(o),h=noonSky(painted?'ngSky':'igSky',o,e,300),i,x,bar=painted?'#2f7fb8':'#454b55',barD=painted?'#1f5a86':'#2b2f36';
  function patch(px,py,s){return '<g transform="translate('+px+' '+py+') scale('+s+')"><path d="M-15 -6 L-9 -13 L1 -10 L8 -14 L15 -7 L13 1 L17 8 L10 12 L9 22 L6 13 L-1 11 L-3 19 L-6 10 L-14 9 L-11 1Z" fill="#d2691e" stroke="#9a4312" stroke-width="1.5" stroke-linejoin="round"/><path d="M-9 -6 L-3 -9 L2 -5 L-4 -1Z M4 -8 L11 -6 L8 0 L3 -2Z M-7 3 L0 2 L3 7 L-5 7Z" fill="#ee9a4e"/><g fill="#7f3410"><circle cx="-10" cy="5" r="1.3"/><circle cx="9" cy="5" r="1.5"/><circle cx="0" cy="-7" r="1.1"/><circle cx="5" cy="10" r="1.1"/><circle cx="-1" cy="0" r="1"/></g></g>';}
  /* through the bars: the yard with its racks and the kiln */
  h+='<rect x="232" y="118" width="316" height="146" fill="#d79a68"/><path d="M250 262 V170 Q250 128 292 128 Q334 128 334 170 V262Z" fill="#b8663f" stroke="#7f4228" stroke-width="2"/><rect x="352" y="196" width="170" height="6" fill="#8a5530"/>';
  for(i=0;i<4;i++)h+=clayJar(374+i*42,196,1.1,i%2?'#dd7f4a':'#e08f5c','#a8532a');
  /* walls, pillars */
  h+=bricks(0,112,216,152,e.brick,e.brickL)+bricks(584,112,216,152,e.brick,e.brickL)+'<rect y="104" width="216" height="11" rx="2" fill="'+e.wall2+'"/><rect x="584" y="104" width="216" height="11" rx="2" fill="'+e.wall2+'"/>'
    +'<rect x="200" y="60" width="38" height="206" fill="'+e.wall+'" stroke="'+e.brickL+'" stroke-width="2"/><rect x="194" y="50" width="50" height="13" rx="3" fill="'+e.wall2+'" stroke="'+e.brickL+'" stroke-width="2"/><rect x="540" y="60" width="44" height="206" fill="'+e.wall+'" stroke="'+e.brickL+'" stroke-width="2"/><rect x="534" y="50" width="56" height="13" rx="3" fill="'+e.wall2+'" stroke="'+e.brickL+'" stroke-width="2"/>';
  /* the gate: a frame, bars with round tops, two cross rails, a lock */
  h+='<g stroke="'+barD+'" stroke-width="9" fill="none"><path d="M243 264 V104 Q390 36 535 104 V264"/></g><g stroke="'+bar+'" stroke-width="5.4" fill="none"><path d="M243 264 V104 Q390 36 535 104 V264"/></g><g stroke="'+bar+'" stroke-width="5" stroke-linecap="round">';
  for(i=0;i<9;i++){x=272+i*29;h+='<path d="M'+x+' 262 V'+r1(88-Math.sin((x-243)/292*Math.PI)*24)+'"/>';}
  h+='</g><path d="M243 120 H535 M243 232 H535" stroke="'+barD+'" stroke-width="7"/><path d="M243 120 H535 M243 232 H535" stroke="'+bar+'" stroke-width="3.6"/>';
  for(i=0;i<8;i++){x=286+i*29;h+='<circle cx="'+x+'" cy="104" r="8" fill="none" stroke="'+bar+'" stroke-width="3"/>';}
  h+='<rect x="532" y="112" width="16" height="12" rx="3" fill="'+barD+'"/><rect x="532" y="226" width="16" height="12" rx="3" fill="'+barD+'"/><rect x="378" y="160" width="22" height="28" rx="4" fill="#c98a22" stroke="#7f5a14" stroke-width="2"/>';
  if(!painted){
    h+=patch(526,116,1.25)+patch(500,98,.9)+patch(505,124,.8)+patch(472,120,.7)+patch(446,84,.6)+patch(532,152,.9)+patch(272,122,.62)+patch(533,196,.7)+patch(330,120,.5);
    /* a clay rain spout that drips on the hinge */
    h+='<path d="M548 66 H526 V76" fill="none" stroke="#a8532a" stroke-width="9" stroke-linejoin="round"/><path d="M548 66 H526 V76" fill="none" stroke="#dd7f4a" stroke-width="5.4" stroke-linejoin="round"/><g fill="#5fa9dc" stroke="#2f7fb8" stroke-width="1"><path d="M526 82 q4 7 0 10 q-4 -3 0 -10z"/><path d="M526 97 q3.4 6 0 9 q-3.4 -3 0 -9z"/></g>';
  }else h+='<path d="M548 66 H596 V246" fill="none" stroke="#a8532a" stroke-width="9" stroke-linejoin="round"/><path d="M548 66 H596 V246" fill="none" stroke="#dd7f4a" stroke-width="5.4" stroke-linejoin="round"/>';
  /* right: a sign and the barrow that bumps the gate; left: a leafy tree in a big pot */
  h+='<rect x="630" y="126" width="146" height="46" rx="5" fill="#fff6dc" stroke="#8a5530" stroke-width="2.6"/><text x="703" y="146" font-size="15" font-weight="700" text-anchor="middle" fill="#a8532a" font-family="'+FONT+'">SAJAWAL</text><text x="703" y="164" font-size="14" font-weight="700" text-anchor="middle" fill="#7a4a28" font-family="'+FONT+'">clay pots</text>'
    +'<rect y="262" width="800" height="78" fill="'+e.pave+'"/><g fill="'+e.paveL+'" opacity=".6"><ellipse cx="160" cy="292" rx="120" ry="5"/><ellipse cx="420" cy="318" rx="140" ry="5"/></g>'
    +'<path d="M118 222 V150" stroke="#7a4a28" stroke-width="9" stroke-linecap="round"/><g fill="#5fa84f"><circle cx="92" cy="132" r="26"/><circle cx="142" cy="130" r="27"/><circle cx="118" cy="104" r="30"/><circle cx="118" cy="144" r="24"/></g><g fill="#8cc97a"><circle cx="106" cy="98" r="9"/><circle cx="142" cy="120" r="8"/><circle cx="86" cy="126" r="7"/></g><path d="M88 222 H148 L140 272 H96Z" fill="#dd7f4a" stroke="#a8532a" stroke-width="2.6"/><rect x="82" y="214" width="72" height="12" rx="3" fill="#e08f5c" stroke="#a8532a" stroke-width="2.4"/>'
    +'<path d="M622 238 H724 L706 278 H646Z" fill="#8a5530" stroke="#5f3a22" stroke-width="3" stroke-linejoin="round"/><path d="M716 244 L788 232 M640 278 L632 300 M700 276 L712 300" stroke="#5f3a22" stroke-width="6" stroke-linecap="round"/>'+wheel(626,294,19)
    +clayJar(652,240,.9,'#dd7f4a','#a8532a')+clayJar(682,240,1.05,'#e08f5c','#a8532a')
    +(painted?'':'<ellipse cx="548" cy="282" rx="40" ry="7" fill="#9fd0e8" stroke="#6ba9c8" stroke-width="1.6"/><path d="M526 281 h20" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>');
  return h+tinted(e)+(o.inner||'');
}
ART.scenes.ironGate=function(o){return gateScene(o,false);};
ART.scenes.ironGate.label='The iron gate of the pottery yard, with orange patches';
ART.scenes.newGate=function(o){return gateScene(o,true);};
ART.scenes.newGate.label='The gate of the pottery yard, freshly painted blue';

/* ==================== props (100 x 100) ==================== */
/* --- the World 1 crate: a little clear bird on the copper tray. (It must not look like ice: nobody knows that until chapter 5.) --- */
ART.props.iceBird='<ellipse cx="50" cy="87" rx="42" ry="9" fill="#a8551f"/><ellipse cx="50" cy="84" rx="42" ry="9" fill="#d98a4a" stroke="#a8551f" stroke-width="2.5"/><ellipse cx="50" cy="84.4" rx="33" ry="6" fill="#e6a468"/>'
  +'<path d="M46 72 v9 M57 72 v9" stroke="#8fc3de" stroke-width="3.4" stroke-linecap="round"/>'
  +'<path d="M24 54 L7 42 L11 62Z" fill="#cfeaf7" stroke="#8fc3de" stroke-width="2.6" stroke-linejoin="round"/>'
  +'<path d="M22 56 Q20 36 42 32 Q50 14 68 20 Q80 24 79 37 L92 42 L79 46 Q78 70 52 74 Q30 76 22 56Z" fill="#e6f6fd" stroke="#8fc3de" stroke-width="3" stroke-linejoin="round"/>'
  +'<path d="M34 52 Q46 40 61 50 Q53 64 38 62Z" fill="#cfeaf7" stroke="#8fc3de" stroke-width="2.2" stroke-linejoin="round"/>'
  +'<circle cx="67" cy="31" r="2.8" fill="#4f86a8"/><path d="M28 46 Q30 38 39 36" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M55 24 Q60 21 65 22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
  +'<path d="M46 67 L53 60 M58 68 L64 61" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'
  +'<path d="M86 8 l2.2 6 l6 2.2 l-6 2.2 l-2.2 6 l-2.2 -6 l-6 -2.2 l6 -2.2z" fill="#fff" stroke="#bfe3f5" stroke-width="1.2" stroke-linejoin="round"/>';

/* --- later worlds: one shared picture of a crate still nailed shut. Replace each line with a real drawing when that world is built. --- */
var SHUT='<rect x="14" y="28" width="72" height="62" rx="5" fill="#c98a4f" stroke="#8a5530" stroke-width="3.5"/><path d="M14 48 H86 M14 70 H86" stroke="#8a5530" stroke-width="2.4"/>'
  +'<rect x="9" y="20" width="82" height="11" rx="3.5" fill="#b97c43" stroke="#8a5530" stroke-width="3"/><g fill="#6b7480"><circle cx="17" cy="25.5" r="2"/><circle cx="83" cy="25.5" r="2"/><circle cx="20" cy="38" r="1.8"/><circle cx="80" cy="38" r="1.8"/><circle cx="20" cy="80" r="1.8"/><circle cx="80" cy="80" r="1.8"/></g>'
  +'<rect x="34" y="42" width="32" height="34" rx="5" fill="#fff6dc" stroke="#8a5530" stroke-width="2.5"/><text x="50" y="68" font-size="27" font-weight="700" text-anchor="middle" fill="#b8322a" font-family="'+FONT+'">?</text>'
  +'<path d="M26 20 Q30 8 40 12 M74 20 Q70 8 60 12" fill="none" stroke="#a8763a" stroke-width="3" stroke-linecap="round"/>';
/* --- the World 2 crate: the jug of rose sherbet, pink but cloudy, with grit at the bottom --- */
ART.props.sherbetJug='<path d="M72 34 Q96 34 94 54 Q92 72 72 72" fill="none" stroke="#8fb8d0" stroke-width="8" stroke-linecap="round"/><path d="M72 34 Q96 34 94 54 Q92 72 72 72" fill="none" stroke="#eef8fd" stroke-width="3.6" stroke-linecap="round"/>'
  +'<path d="M20 14 L30 20 L25 86 Q25 94 34 94 H66 Q75 94 75 86 L72 16 Q50 10 20 14Z" fill="#eef8fd" stroke="#8fb8d0" stroke-width="3.5" stroke-linejoin="round"/>'
  +'<path d="M29 34 Q50 29 71 34 L73 86 Q73 92 66 92 H34 Q27 92 27 86Z" fill="#f4a9c2"/><ellipse cx="50" cy="34" rx="21" ry="4.4" fill="#f9c6d6"/>'
  +'<g fill="#fff" opacity=".5"><ellipse cx="42" cy="50" rx="11" ry="5"/><ellipse cx="59" cy="60" rx="11" ry="5"/><ellipse cx="42" cy="70" rx="12" ry="5"/><ellipse cx="60" cy="45" rx="7" ry="3.4"/></g>'
  +'<path d="M28 84 Q38 79 50 83 Q62 79 72.6 84 V86 Q73 92 66 92 H34 Q27 92 27 86Z" fill="#b98a5a"/><g fill="#7a5230"><circle cx="35" cy="87" r="1.8"/><circle cx="43" cy="85.6" r="1.6"/><circle cx="50" cy="88.4" r="1.8"/><circle cx="58" cy="85.6" r="1.6"/><circle cx="66" cy="87.6" r="1.8"/><circle cx="46" cy="76" r="1.3"/><circle cx="61" cy="73" r="1.3"/></g>'
  +'<path d="M34 40 L32.4 74" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".8"/>';
/* --- the World 3 crate: Sajawal's iron gate with its orange patches --- */
ART.props.rustyGate='<rect x="6" y="22" width="14" height="72" fill="#d99a6a" stroke="#9c5232" stroke-width="3"/><rect x="80" y="22" width="14" height="72" fill="#d99a6a" stroke="#9c5232" stroke-width="3"/><rect x="3" y="15" width="20" height="9" rx="3" fill="#c9764a" stroke="#9c5232" stroke-width="3"/><rect x="77" y="15" width="20" height="9" rx="3" fill="#c9764a" stroke="#9c5232" stroke-width="3"/>'
  +'<g fill="none" stroke="#454b55" stroke-width="5" stroke-linecap="round"><path d="M22 92 V36 Q50 12 78 36 V92"/><path d="M34 92 V32 M45 92 V26 M56 92 V26 M67 92 V32"/><path d="M22 46 H78 M22 80 H78"/></g>'
  +'<g stroke="#9a4312" stroke-width="2" stroke-linejoin="round" fill="#d2691e"><path d="M62 38 L69 31 L77 34 L83 42 L79 49 L82 56 L76 55 L74 64 L71 55 L63 52Z"/><path d="M27 76 L34 71 L43 74 L46 82 L41 88 L31 87Z"/><path d="M50 57 L56 53 L62 58 L60 65 L58 71 L55 65 L50 63Z"/></g><path d="M67 39 L73 37 L75 43 L69 45Z M32 77 L38 76 L38 82 L33 82Z M54 58 L58 58 L57 62Z" fill="#ee9a4e"/><g fill="#7f3410"><circle cx="77" cy="48" r="1.6"/><circle cx="67" cy="49" r="1.4"/><circle cx="41" cy="83" r="1.4"/></g>';
ART.props.spottedScarf=SHUT;    /* w4 Sour and Soapy */
ART.props.elementTile=SHUT;     /* w5 The Element Map */
ART.props.fairWheel=SHUT;       /* w6 The Spring Fair */

/* --- holds (held at the bottom middle of the box) --- */
ART.props.ladle='<path d="M45 94 L57 44" stroke="#8a95a0" stroke-width="7.4" stroke-linecap="round"/><path d="M45 94 L57 44" stroke="#c9d2da" stroke-width="4.4" stroke-linecap="round"/>'
  +'<path d="M43 96 L47.4 78" stroke="#7a4a28" stroke-width="11" stroke-linecap="round"/><path d="M43 96 L47.4 78" stroke="#a8683a" stroke-width="7.6" stroke-linecap="round"/>'
  +'<path d="M38 22 Q40 48 62 48 Q84 48 86 22Z" fill="#c9d2da" stroke="#8a95a0" stroke-width="3" stroke-linejoin="round"/><ellipse cx="62" cy="22" rx="24" ry="6" fill="#f28fb1" stroke="#8a95a0" stroke-width="2.6"/>'
  +'<path d="M46 29 Q48 38 55 42" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" opacity=".85"/><path d="M52 21 Q60 18 70 20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>'
  +'<path d="M80 52 q3.6 7 0 10.6 q-3.6 -3.6 0 -10.6z" fill="#f28fb1" stroke="#c75c85" stroke-width="1"/>';
ART.props.caseBook='<g transform="rotate(-7 46 52)"><rect x="16" y="12" width="60" height="80" rx="6" fill="#8f2c43" stroke="#5e1a2b" stroke-width="3"/><rect x="16" y="12" width="11" height="80" rx="4" fill="#5e1a2b"/>'
  +'<rect x="33" y="22" width="37" height="25" rx="3" fill="#fff6dc" stroke="#d9c9a0" stroke-width="2"/><text x="51.5" y="33" font-size="8.6" font-weight="700" text-anchor="middle" fill="#5e1a2b" font-family="'+FONT+'">CASE</text><text x="51.5" y="43" font-size="8.6" font-weight="700" text-anchor="middle" fill="#5e1a2b" font-family="'+FONT+'">BOOK</text>'
  +'<circle cx="49" cy="65" r="9" fill="none" stroke="#ffd166" stroke-width="3.2"/><path d="M55.6 72 l7 8" stroke="#ffd166" stroke-width="3.8" stroke-linecap="round"/><path d="M70 12 V92" stroke="#2b1d16" stroke-width="2.4" opacity=".55"/></g>'
  +'<g transform="rotate(24 86 50)"><rect x="82" y="22" width="8" height="50" rx="2" fill="#ffd166" stroke="#c98a22" stroke-width="1.6"/><path d="M82 72 L86 83 L90 72Z" fill="#f2c59a" stroke="#c98a22" stroke-width="1.4" stroke-linejoin="round"/><path d="M84.6 79 L86 83 L87.4 79Z" fill="#2b1d16"/><rect x="82" y="17" width="8" height="6" rx="2" fill="#e88a8a" stroke="#c98a22" stroke-width="1.2"/></g>';
ART.props.iceTongs='<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M34 90 L50 60 Q84 50 82 26 Q80 10 63 15" stroke="#5a626d" stroke-width="7.4"/><path d="M66 90 L50 60 Q16 50 18 26 Q20 10 37 15" stroke="#5a626d" stroke-width="7.4"/>'
  +'<path d="M34 90 L50 60 Q84 50 82 26 Q80 10 63 15" stroke="#aab4bd" stroke-width="4"/><path d="M66 90 L50 60 Q16 50 18 26 Q20 10 37 15" stroke="#aab4bd" stroke-width="4"/></g>'
  +'<path d="M63 15 L53 21 M37 15 L47 21" stroke="#3a4350" stroke-width="5.4" stroke-linecap="round"/><circle cx="50" cy="60" r="5.4" fill="#c9d2da" stroke="#5a626d" stroke-width="2.6"/>'
  +'<circle cx="32" cy="92" r="5.6" fill="none" stroke="#5a626d" stroke-width="4.4"/><circle cx="68" cy="92" r="5.6" fill="none" stroke="#5a626d" stroke-width="4.4"/>';

ART.props.scoop='<path d="M46 96 L52 60" stroke="#8a5a14" stroke-width="11" stroke-linecap="round"/><path d="M46 96 L52 60" stroke="#d9a62e" stroke-width="7" stroke-linecap="round"/>'
  +'<path d="M26 22 Q24 58 50 62 Q80 62 82 30 L72 20Z" fill="#e8b948" stroke="#8a5a14" stroke-width="3.4" stroke-linejoin="round"/><path d="M30 28 Q34 8 52 12 Q68 4 78 26 Q56 36 30 28Z" fill="#fbfdff" stroke="#b9c9d6" stroke-width="2.6" stroke-linejoin="round"/>'
  +'<g fill="#fff" stroke="#b9c9d6" stroke-width="1.6"><rect x="44" y="15" width="7" height="7" transform="rotate(14 47 18)"/><rect x="58" y="16" width="6" height="6" transform="rotate(-12 61 19)"/><rect x="50" y="22" width="6" height="6"/></g><path d="M34 38 Q36 52 46 56" fill="none" stroke="#fff3c0" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>';

/* --- World 1 gadgets --- */
ART.props.materialTag='<path d="M36 26 Q16 12 8 22 Q2 30 12 36" fill="none" stroke="#e2574c" stroke-width="3.2" stroke-linecap="round"/>'
  +'<path d="M22 30 L40 12 H82 Q88 12 88 18 V84 Q88 90 82 90 H28 Q22 90 22 84Z" fill="#f2d9a8" stroke="#a8763a" stroke-width="3.5" stroke-linejoin="round"/><circle cx="38" cy="27" r="5" fill="#fff6dc" stroke="#a8763a" stroke-width="2.6"/>'
  +'<path d="M31 42 H50 L48 58 Q40.5 62 33 58Z" fill="#fff" stroke="#6b4a2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M50 45 q8.4 2.4 -.6 9.4" fill="none" stroke="#6b4a2a" stroke-width="2.6" stroke-linecap="round"/>'
  +'<path d="M59 51 H69 M65.4 46.6 l4.4 4.4 l-4.4 4.4" fill="none" stroke="#6b4a2a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<path d="M73 43 H82 V59 H73Z" fill="#c9704a" stroke="#6b4a2a" stroke-width="2" stroke-linejoin="round"/>'
  +'<g stroke="#6b4a2a" stroke-width="2" stroke-linejoin="round"><rect x="30" y="68" width="15" height="14" rx="2" fill="#a8683a"/><rect x="48" y="68" width="15" height="14" rx="2" fill="#c9d2da"/><rect x="66" y="68" width="15" height="14" rx="2" fill="#cfe9f6"/></g>'
  +'<path d="M32 72 q5 -2 11 0 M32 77 q5 -2 11 0" fill="none" stroke="#7a4a28" stroke-width="1.4"/><path d="M51 80 l9 -10" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M69 80 l9 -10 M74 80 l5 -5.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
ART.props.propertyTester='<rect x="42" y="86" width="16" height="12" rx="4" fill="#1d6f66"/><rect x="12" y="10" width="76" height="78" rx="10" fill="#2a9d8f" stroke="#1d6f66" stroke-width="3.5"/><rect x="18" y="16" width="64" height="66" rx="6" fill="#fff6dc"/>'
  +'<path d="M18 38 H82 M18 60 H82" stroke="#e8dcb8" stroke-width="2"/>'
  +'<path d="M30 19.6 Q37.4 28.6 30 34 Q22.6 28.6 30 19.6Z" fill="#3f87c9"/><path d="M44 27 H60" stroke="#c9b98a" stroke-width="3.2" stroke-linecap="round"/><path d="M66 27 l3.6 3.6 l7 -8" fill="none" stroke="#5fa84f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<path d="M22 54 Q30 40 38 54" fill="none" stroke="#e07a1f" stroke-width="4" stroke-linecap="round"/><path d="M44 49 H60" stroke="#c9b98a" stroke-width="3.2" stroke-linecap="round"/><path d="M66 49 l3.6 3.6 l7 -8" fill="none" stroke="#5fa84f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<circle cx="30" cy="71" r="5" fill="#ffd166" stroke="#e0a82a" stroke-width="1.6"/><path d="M30 63.4 v-1.8 M37.6 71 h1.8 M22.4 71 h-1.8 M35.4 65.6 l1.3 -1.3 M24.6 65.6 l-1.3 -1.3 M35.4 76.4 l1.3 1.3 M24.6 76.4 l-1.3 1.3" stroke="#e0a82a" stroke-width="2" stroke-linecap="round"/><path d="M44 71 H60" stroke="#c9b98a" stroke-width="3.2" stroke-linecap="round"/><path d="M66.6 66.6 l8.4 8.4 M75 66.6 l-8.4 8.4" stroke="#e2574c" stroke-width="3.2" stroke-linecap="round"/>';
ART.props.shapeJar='<path d="M28 34 Q22 42 24 54 L24 84 Q24 94 35 94 L65 94 Q76 94 76 84 L76 54 Q78 42 72 34Z" fill="#e9f6fc" stroke="#8fb8d0" stroke-width="3"/>'
  +'<path d="M26 68 Q38 64 50 68 T74 68 L74 84 Q74 92 65 92 L35 92 Q26 92 26 84Z" fill="#6fb6e8" opacity=".85"/>'
  +'<rect x="40" y="55" width="20" height="20" rx="2.5" fill="#e2b46a" stroke="#8a5530" stroke-width="2.6" transform="rotate(-9 50 65)"/>'
  +'<rect x="27" y="26" width="46" height="9" rx="3" fill="#cfe9f6" stroke="#8fb8d0" stroke-width="2.6"/><path d="M31 44 Q29 56 31 70" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>'
  +'<g fill="#9b7ed8"><circle cx="46" cy="19" r="3"/><circle cx="57" cy="14" r="3"/><circle cx="38" cy="10" r="2.6"/><circle cx="66" cy="20" r="2.6"/><circle cx="50" cy="5" r="2.4"/><circle cx="72" cy="8" r="2.2"/><circle cx="27" cy="17" r="2.2"/></g>';
ART.props.airCatcher='<path d="M50 1 V11 M44.4 6.6 l5.6 5.6 l5.6 -5.6" fill="none" stroke="#e2574c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<path d="M6 54 H94 Q92 90 50 92 Q8 90 6 54Z" fill="#dff1fb" stroke="#8fb8d0" stroke-width="3.5" stroke-linejoin="round"/><path d="M10.4 62 H89.6 Q85 86 50 88 Q15 86 10.4 62Z" fill="#6fb6e8" opacity=".85"/>'
  +'<path d="M37 18 H63 L68 80 H32Z" fill="#f8fdff" stroke="#4f86a8" stroke-width="3.4" stroke-linejoin="round"/><path d="M32.7 73 H67.3 L68 80 H32Z" fill="#6fb6e8"/>'
  +'<circle cx="50" cy="31" r="8.4" fill="#fff6dc" stroke="#b89868" stroke-width="2.4"/><path d="M45 29 l4 3 l3.4 -4.4 M46.6 35 l5.4 -1" fill="none" stroke="#b89868" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<g fill="#9b7ed8"><circle cx="43" cy="47" r="2.2"/><circle cx="56" cy="50" r="2.2"/><circle cx="47" cy="58" r="2.2"/><circle cx="58" cy="63" r="2.2"/><circle cx="41" cy="66" r="2.2"/></g>';
ART.props.meltThermo='<rect x="16" y="6" width="20" height="64" rx="10" fill="#fff6dc" stroke="#b89868" stroke-width="3"/><circle cx="26" cy="79" r="13" fill="#e2574c" stroke="#b89868" stroke-width="3"/><rect x="22" y="32" width="8" height="46" rx="4" fill="#e2574c"/><circle cx="22.6" cy="76" r="3.6" fill="#ff9a8a"/>'
  +'<g stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round"><path d="M41 16 h9 M41 28 h5 M41 40 h9 M41 52 h5"/></g>'
  +'<path d="M50 86 Q58 78 74 80 Q94 79 97 87 Q95 94 74 94 Q52 94 50 86Z" fill="#8fd0f5" stroke="#5b9fc9" stroke-width="2.4"/>'
  +'<path d="M60 50 H84 Q89 50 89 55 V79 Q89 86 81 84 Q73 88 67 84 Q58 86 58 78 V54 Q58 50 60 50Z" fill="#e6f6fd" stroke="#8fc3de" stroke-width="3" stroke-linejoin="round"/><path d="M64.6 56 Q63.4 65 65.6 73" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>'
  +'<path d="M94 58 q3.4 6.6 0 10 q-3.4 -3.4 0 -10z" fill="#8fd0f5" stroke="#5b9fc9" stroke-width="1"/>';
ART.props.cloudMirror='<rect x="44" y="68" width="12" height="29" rx="6" fill="#c98a22" stroke="#a87a14" stroke-width="1.6"/><circle cx="50" cy="40" r="31" fill="#cfe9f6" stroke="#c98a22" stroke-width="6"/>'
  +'<path d="M28 44 Q26 30 40 28 Q48 19 59 26 Q72 26 73 41 Q73 55 58 55 H40 Q28 55 28 44Z" fill="#fff" opacity=".9"/><path d="M33 26 Q38 18 48 16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>'
  +'<g fill="#5fa9dc"><path d="M40 37 q3.6 7 0 10.6 q-3.6 -3.6 0 -10.6z"/><path d="M52 32 q4 8 0 12 q-4 -4 0 -12z"/><path d="M63 39 q3.2 6.4 0 9.6 q-3.2 -3.2 0 -9.6z"/></g><path d="M52 44 V60 M40 47.6 V56" stroke="#5fa9dc" stroke-width="2.2" stroke-linecap="round"/>';

/* --- World 2 gadgets --- */
ART.props.stirSpoon='<path d="M26 30 H78 L72 90 Q71 95 66 95 H38 Q33 95 32 90Z" fill="#eef8fd" stroke="#7fb0cc" stroke-width="3.4" stroke-linejoin="round"/><path d="M28.6 46 H75.4 L71 90 Q70.6 93 66 93 H38 Q34 93 33.4 90Z" fill="#a9dcf4"/><ellipse cx="52" cy="46" rx="23.4" ry="4.6" fill="#cfeefb"/>'
  +'<path d="M36 62 Q52 70 68 60 M38 76 Q52 83 66 74" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>'
  +'<path d="M52 74 L74 8" stroke="#5a626d" stroke-width="7.4" stroke-linecap="round"/><path d="M52 74 L74 8" stroke="#d5dde4" stroke-width="4.2" stroke-linecap="round"/><ellipse cx="49" cy="79" rx="8.6" ry="6" fill="#d5dde4" stroke="#5a626d" stroke-width="2.4" transform="rotate(-30 49 79)"/>'
  +'<g fill="#fff" stroke="#9fb6c6" stroke-width="1.4"><rect x="12" y="14" width="8" height="8" rx="1"/><rect x="24" y="6" width="7" height="7" rx="1"/><rect x="32" y="18" width="6" height="6" rx="1"/></g><path d="M84 40 Q95 50 84 62 M88 60 l-5 3 l-1 -6" fill="none" stroke="#e2574c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>';
ART.props.mixTray='<path d="M8 36 H92 L84 82 Q83 88 77 88 H23 Q17 88 16 82Z" fill="#c98a4f" stroke="#8a5530" stroke-width="3.5" stroke-linejoin="round"/><path d="M15 42 H85 L78.6 80 H21.4Z" fill="#fff6dc"/><path d="M50 42 V80" stroke="#8a5530" stroke-width="4"/>'
  +'<g fill="#fff" stroke="#8fb8d0" stroke-width="2"><rect x="24" y="50" width="9" height="9" rx="1.4"/><rect x="36" y="56" width="8" height="8" rx="1.4"/><rect x="27" y="65" width="8" height="8" rx="1.4"/></g>'
  +'<g stroke-width="1.8"><rect x="55" y="50" width="8" height="8" rx="1.4" fill="#fff" stroke="#8fb8d0"/><circle cx="71" cy="53" r="4.4" fill="#e2574c" stroke="#b8322a"/><path d="M57 72 l5 -8 l5 8z" fill="#5fa84f" stroke="#3f7a35"/><circle cx="74" cy="67" r="3.6" fill="#b98a5a" stroke="#7a5230"/><rect x="66" y="60" width="5" height="5" fill="#fff" stroke="#8fb8d0"/></g>'
  +'<g stroke="#8a5530" stroke-width="3" stroke-linecap="round" fill="none"><path d="M33 12 v14 M28 21 l5 6 l5 -6 M67 12 v14 M62 21 l5 6 l5 -6"/></g>';
ART.props.raceFlag='<path d="M22 96 V8" stroke="#7a4a28" stroke-width="7" stroke-linecap="round"/><path d="M22 96 V8" stroke="#c98a4f" stroke-width="3.6" stroke-linecap="round"/><circle cx="22" cy="7" r="5" fill="#ffd166" stroke="#c98a22" stroke-width="2"/>'
  +'<path d="M26 14 Q46 6 62 15 T92 14 V56 Q76 64 62 56 T26 56Z" fill="#fff" stroke="#3a4350" stroke-width="3" stroke-linejoin="round"/><g fill="#2b2f38"><path d="M27 15 Q35 11.4 43 11 V25 Q35 25 27 28Z"/><path d="M60 14.4 Q68 18 76 18 V31 Q68 31 60 28Z"/><path d="M43 25 Q52 24.4 60 28 V42 Q52 38.6 43 39Z"/><path d="M76 31 Q84 31 91 28 V42 Q84 45 76 45Z"/><path d="M27 42 Q35 39 43 39 V53 Q35 53 27 55Z"/><path d="M60 42 Q68 45 76 45 V59 Q68 59 60 55.4Z"/></g>'
  +'<path d="M48 70 H76 L73 92 Q72.6 95 69 95 H55 Q51.6 95 51 92Z" fill="#eef8fd" stroke="#7fb0cc" stroke-width="3" stroke-linejoin="round"/><path d="M49.6 79 H74.4 L72.6 92 H51.6Z" fill="#a9dcf4"/><rect x="58" y="83" width="8" height="8" rx="1.4" fill="#fff" stroke="#8fb8d0" stroke-width="1.8"/>';
ART.props.spoonCounter='<rect x="14" y="8" width="72" height="60" rx="9" fill="#2a9d8f" stroke="#1d6f66" stroke-width="3.5"/><rect x="21" y="15" width="58" height="46" rx="5" fill="#fff6dc"/><path d="M50 15 V61" stroke="#d9c9a0" stroke-width="2.4"/>'
  +'<g font-family="'+FONT+'" font-size="34" font-weight="700" text-anchor="middle" fill="#b8322a"><text x="35.4" y="50">0</text><text x="64.6" y="50">7</text></g><path d="M22 38 H78" stroke="#d9c9a0" stroke-width="1.4"/>'
  +'<path d="M30 84 H74" stroke="#5a626d" stroke-width="8" stroke-linecap="round"/><path d="M30 84 H74" stroke="#d5dde4" stroke-width="4.6" stroke-linecap="round"/><ellipse cx="22" cy="84" rx="15" ry="10" fill="#d5dde4" stroke="#5a626d" stroke-width="2.8"/><path d="M10 82 Q22 66 34 82Z" fill="#fff" stroke="#b9c9d6" stroke-width="2.2" stroke-linejoin="round"/><circle cx="86" cy="84" r="6" fill="#ffd166" stroke="#c98a22" stroke-width="2.4"/>';
ART.props.filterFunnel='<path d="M30 58 H70 L66 92 Q65.6 96 61 96 H39 Q34.4 96 34 92Z" fill="#eef8fd" stroke="#7fb0cc" stroke-width="3.2" stroke-linejoin="round"/><path d="M32.4 78 H67.6 L66 92 Q65.6 94 61 94 H39 Q34.4 94 34 92Z" fill="#f8b9cd"/>'
  +'<path d="M8 12 H92 L58 50 V66 H42 V50Z" fill="#cfd8df" stroke="#6b7480" stroke-width="3.4" stroke-linejoin="round"/><path d="M17 8 H83 L50 46Z" fill="#fffdf6" stroke="#c9b98a" stroke-width="2.8" stroke-linejoin="round"/><path d="M26 18.4 H74 L50 45Z" fill="#f4a9c2"/>'
  +'<path d="M37 31 H63 L50 45Z" fill="#b98a5a"/><g fill="#7a5230"><circle cx="45" cy="34" r="1.8"/><circle cx="53" cy="33.4" r="1.8"/><circle cx="50" cy="39" r="1.8"/><circle cx="57.6" cy="33.8" r="1.4"/></g><path d="M50 68 q3.6 6.6 0 10 q-3.6 -3.4 0 -10z" fill="#f28fb1" stroke="#c75c85" stroke-width="1.2"/><path d="M18 14 L30 14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
ART.props.crystalDish='<circle cx="80" cy="18" r="10" fill="#ffd166" stroke="#e0a82a" stroke-width="2.4"/><g stroke="#e0a82a" stroke-width="3" stroke-linecap="round"><path d="M80 2 v-1 M64.6 18 h-2 M69 7 l-2 -2 M69 29 l-2.4 2.4 M80 34 v2.6 M91 29 l2 2"/></g>'
  +'<path d="M4 62 H96 Q92 90 50 91 Q8 90 4 62Z" fill="#5f7fb0" stroke="#3c5684" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="50" cy="62" rx="46" ry="11" fill="#7f9fce" stroke="#3c5684" stroke-width="3"/><ellipse cx="50" cy="63" rx="37" ry="7.4" fill="#4f6d9c"/>'
  +'<g stroke="#a9c3d6" stroke-width="2" stroke-linejoin="round"><path d="M24 46 l12 -5 l11 5 v13 l-11 5 l-12 -5z" fill="#fff"/><path d="M24 46 l12 5 l11 -5 M36 51 v13" fill="none"/><path d="M50 36 l13 -6 l13 6 v15 l-13 6 l-13 -6z" fill="#fff"/><path d="M50 36 l13 6 l13 -6 M63 42 v15" fill="none"/><path d="M42 60 l7 -3 l7 3 v7 l-7 3 l-7 -3z" fill="#fff"/><path d="M42 60 l7 3 l7 -3 M49 63 v7" fill="none"/></g>'
  +'<path d="M34 24 l2 5.6 l5.6 2 l-5.6 2 l-2 5.6 l-2 -5.6 l-5.6 -2 l5.6 -2z" fill="#fff" stroke="#a9c3d6" stroke-width="1.4" stroke-linejoin="round"/>';
ART.props.inkStrip='<path d="M20 60 H80 L75 91 Q74.4 95 70 95 H30 Q25.6 95 25 91Z" fill="#eef8fd" stroke="#7fb0cc" stroke-width="3.4" stroke-linejoin="round"/><path d="M22 74 H78 L75 91 Q74.4 93 70 93 H30 Q25.6 93 25 91Z" fill="#a9dcf4"/>'
  +'<rect x="36" y="8" width="28" height="74" rx="2" fill="#fffdf6" stroke="#b89868" stroke-width="2.6"/><path d="M12 8 H88" stroke="#7a4a28" stroke-width="6.4" stroke-linecap="round"/><path d="M12 8 H88" stroke="#d9b06a" stroke-width="2.8" stroke-linecap="round"/>'
  +'<ellipse cx="50" cy="24" rx="10" ry="6.4" fill="#3f74d9"/><path d="M42.4 24 h15.2 M44 20.6 h12 M44 27.4 h12" stroke="#fff" stroke-width="1.4"/><ellipse cx="50" cy="40" rx="10" ry="6" fill="#e8618c"/><g fill="#fff"><circle cx="45" cy="40" r="1.4"/><circle cx="50" cy="38" r="1.4"/><circle cx="55" cy="40" r="1.4"/><circle cx="50" cy="42.6" r="1.4"/></g>'
  +'<ellipse cx="50" cy="54" rx="10" ry="5.6" fill="#f2c230"/><path d="M42.4 54 l3 -2.4 l3 4 l3 -4 l3 4 l3 -2" fill="none" stroke="#8a6410" stroke-width="1.5" stroke-linejoin="round"/><path d="M38 66 H62" stroke="#6b7480" stroke-width="1.8" stroke-dasharray="3 1.6"/><circle cx="50" cy="66" r="3.4" fill="#23262e"/>';

/* --- World 3: what Sajawal holds, then one keepsake per chapter, then story things --- */
ART.props.clayPot='<path d="M38 30 Q10 48 28 88 Q30 94 38 94 H62 Q70 94 72 88 Q90 48 62 30Z" fill="#dd7f4a" stroke="#a8532a" stroke-width="3.5" stroke-linejoin="round"/><rect x="32" y="18" width="36" height="13" rx="5" fill="#e89a68" stroke="#a8532a" stroke-width="3.2"/><path d="M23 56 Q50 66 77 56 M24 66 Q50 76 76 66" fill="none" stroke="#a8532a" stroke-width="2.6"/><path d="M34 42 Q26 52 28 64" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>';
ART.props.undoCard='<rect x="12" y="10" width="76" height="82" rx="9" fill="#fff6dc" stroke="#8a5530" stroke-width="3.5"/><path d="M12 51 H88" stroke="#c9b98a" stroke-width="2.6" stroke-dasharray="5 4"/>'
  +'<path d="M66 38 Q68 20 48 20 Q34 20 32 32" fill="none" stroke="#2a9d8f" stroke-width="6" stroke-linecap="round"/><path d="M23 27 L32 40 L42 28Z" fill="#2a9d8f"/><path d="M28 72 H64" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/><path d="M60 62 L74 72 L60 82Z" fill="#c0392b"/><path d="M81 61 V83" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>';
ART.props.fizzCup='<path d="M22 40 H78 L71 88 Q70 94 64 94 H36 Q30 94 29 88Z" fill="#eef8fd" stroke="#7fb0cc" stroke-width="3.5" stroke-linejoin="round"/><path d="M25 56 H75 L70 88 Q69 91 64 91 H36 Q31 91 30 88Z" fill="#ffe680"/>'
  +'<path d="M18 42 Q14 28 28 28 Q34 16 46 24 Q56 14 66 25 Q82 22 82 40 Q74 50 64 44 Q50 52 38 45 Q26 52 18 42Z" fill="#fff" stroke="#8fb8d0" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#7fb0cc" stroke-width="2.6"><circle cx="40" cy="66" r="4"/><circle cx="58" cy="74" r="5"/><circle cx="48" cy="82" r="3"/><circle cx="62" cy="60" r="3"/><circle cx="34" cy="10" r="4"/><circle cx="54" cy="6" r="3"/><circle cx="70" cy="12" r="3.4"/></g>';
ART.props.ovenWindow='<rect x="8" y="10" width="84" height="82" rx="8" fill="#c9764a" stroke="#7f4228" stroke-width="3.5"/><path d="M8 24 H92" stroke="#7f4228" stroke-width="3"/><circle cx="24" cy="17" r="3.4" fill="#ffd166"/><circle cx="38" cy="17" r="3.4" fill="#ffd166"/><path d="M58 17 H84" stroke="#7f4228" stroke-width="4" stroke-linecap="round"/>'
  +'<rect x="18" y="34" width="64" height="44" rx="6" fill="#ffcf7a" stroke="#5f3a22" stroke-width="3.5"/><ellipse cx="50" cy="60" rx="24" ry="10" fill="#f3dba6" stroke="#b5803c" stroke-width="2.6"/><g fill="#a8683a"><ellipse cx="40" cy="58" rx="4" ry="2"/><ellipse cx="55" cy="63" rx="4.4" ry="2.2"/><ellipse cx="60" cy="56" rx="3" ry="1.6"/><ellipse cx="47" cy="65" rx="2.6" ry="1.4"/></g><path d="M26 40 L38 40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M34 85 H66" stroke="#5f3a22" stroke-width="5" stroke-linecap="round"/>';
ART.props.sealedBag='<path d="M22 18 H78 Q92 48 78 74 H22 Q8 48 22 18Z" fill="#e2f3fb" stroke="#6ba9c8" stroke-width="3.5" stroke-linejoin="round"/><rect x="20" y="10" width="60" height="10" rx="4" fill="#5fa9dc" stroke="#2f7fb8" stroke-width="2.6"/><path d="M18 56 Q50 46 82 56 L78 72 H22Z" fill="#ffe680"/><g fill="#fff" stroke="#8fb8d0" stroke-width="2"><circle cx="32" cy="50" r="6"/><circle cx="46" cy="46" r="7"/><circle cx="61" cy="47" r="6.4"/><circle cx="71" cy="52" r="4.6"/></g><g fill="none" stroke="#7fb0cc" stroke-width="2.4"><circle cx="40" cy="32" r="3"/><circle cx="58" cy="28" r="3.6"/></g>'
  +'<path d="M14 78 H86 L80 94 H20Z" fill="#c98a22" stroke="#7f5a14" stroke-width="3" stroke-linejoin="round"/><text x="50" y="91" font-size="13" font-weight="700" text-anchor="middle" fill="#fff" font-family="'+FONT+'">20 g</text>';
ART.props.candleJar='<rect x="39" y="46" width="22" height="40" rx="3" fill="#fff3d6" stroke="#c9a77a" stroke-width="2.8"/><path d="M50 46 V38" stroke="#5a4030" stroke-width="2.8"/><path d="M50 16 Q61 30 50 40 Q39 30 50 16Z" fill="#ffb64d" stroke="#e07a30" stroke-width="2.4"/><path d="M50 26 Q55 33 50 38 Q45 33 50 26Z" fill="#fff3a0"/>'
  +'<path d="M20 86 V28 Q20 6 50 6 Q80 6 80 28 V86" fill="#cfe9f6" fill-opacity=".38" stroke="#6ba9c8" stroke-width="3.8" stroke-linejoin="round"/><path d="M29 30 V66" stroke="#fff" stroke-width="4.6" stroke-linecap="round" opacity=".9"/><rect x="8" y="85" width="84" height="9" rx="4" fill="#a8683a" stroke="#7a4a28" stroke-width="2.6"/>';
ART.props.paintBrush='<path d="M14 90 Q30 98 44 86 Q58 98 72 88 Q84 96 90 86" fill="none" stroke="#2f7fb8" stroke-width="7" stroke-linecap="round"/><g transform="rotate(38 50 46)"><rect x="43" y="-2" width="14" height="44" rx="6" fill="#d9964a" stroke="#8a5530" stroke-width="3"/><circle cx="50" cy="6" r="2.6" fill="#8a5530"/><rect x="36" y="40" width="28" height="14" rx="2.5" fill="#cfd8df" stroke="#6b7480" stroke-width="3"/><path d="M37 54 H63 L61 72 Q50 84 39 72Z" fill="#f2d28a" stroke="#a8763a" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 64 H62 L61 72 Q50 84 39 72Z" fill="#2f7fb8" stroke="#1f5a86" stroke-width="2.4" stroke-linejoin="round"/></g>';
ART.props.ironBolt='<g transform="rotate(-24 50 50)"><rect x="12" y="34" width="20" height="32" rx="4" fill="#6b7480" stroke="#2f343b" stroke-width="3.4"/><rect x="31" y="41" width="58" height="18" rx="4" fill="#8e9aa6" stroke="#2f343b" stroke-width="3.4"/><path d="M52 42 v16 M61 42 v16 M70 42 v16 M79 42 v16" stroke="#2f343b" stroke-width="2.4"/><g fill="#e07a30" stroke="#a34a14" stroke-width="1.8"><path d="M14 36 q8 -4 13 2 q2 8 -5 9 q-9 0 -8 -11z"/><path d="M42 48 q8 -6 14 0 q4 8 -4 10 q-10 1 -10 -10z"/><path d="M72 42 q8 -2 13 3 q0 8 -7 7 q-7 -1 -6 -10z"/></g></g>';
ART.props.lantern='<path d="M34 18 Q50 -4 66 18" fill="none" stroke="#5a626d" stroke-width="4"/><path d="M30 28 L38 16 H62 L70 28Z" fill="#c98a22" stroke="#7f5a14" stroke-width="3" stroke-linejoin="round"/><rect x="28" y="28" width="44" height="50" rx="4" fill="#fff3c4" stroke="#7f5a14" stroke-width="3.4"/><path d="M42 28 V78 M58 28 V78" stroke="#7f5a14" stroke-width="2"/><rect x="45" y="58" width="10" height="18" fill="#fffdf6" stroke="#c9a77a" stroke-width="1.6"/><path d="M50 38 Q57 48 50 57 Q43 48 50 38Z" fill="#ffb64d" stroke="#e07a30" stroke-width="2"/><rect x="24" y="78" width="52" height="12" rx="4" fill="#c98a22" stroke="#7f5a14" stroke-width="3"/>';
ART.props.roti='<ellipse cx="50" cy="56" rx="44" ry="30" fill="#d9ab66"/><ellipse cx="50" cy="52" rx="44" ry="30" fill="#f3dba6" stroke="#b5803c" stroke-width="3.4"/><g fill="#a8683a"><ellipse cx="32" cy="44" rx="7" ry="4"/><ellipse cx="58" cy="38" rx="6" ry="3.4"/><ellipse cx="68" cy="56" rx="7.6" ry="4.2"/><ellipse cx="44" cy="64" rx="6.4" ry="3.6"/><ellipse cx="22" cy="58" rx="4" ry="2.6"/></g>';
ART.props.lemon='<path d="M10 52 Q14 48 18 46 Q30 22 54 24 Q76 26 82 46 Q88 48 92 52 Q88 58 82 58 Q74 78 50 78 Q26 78 18 58 Q12 56 10 52Z" fill="#ffe066" stroke="#c9962a" stroke-width="3.4" stroke-linejoin="round"/><path d="M30 42 Q38 32 50 32" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" opacity=".8"/><path d="M66 24 Q72 10 88 12 Q86 26 70 28Z" fill="#6fae5c" stroke="#3f7a35" stroke-width="2.6" stroke-linejoin="round"/>';

/* --- World 1 extras (story things; handy as predict icons) --- */
ART.props.sawdustBox='<path d="M12 46 H88 V84 Q88 91 81 91 H19 Q12 91 12 84Z" fill="#c98a4f" stroke="#8a5530" stroke-width="3.5" stroke-linejoin="round"/><path d="M12 61 H88 M12 76 H88" stroke="#8a5530" stroke-width="2.2"/>'
  +'<g fill="#6b7480"><circle cx="19" cy="53.6" r="1.9"/><circle cx="81" cy="53.6" r="1.9"/><circle cx="19" cy="68.6" r="1.9"/><circle cx="81" cy="68.6" r="1.9"/><circle cx="19" cy="83.6" r="1.9"/><circle cx="81" cy="83.6" r="1.9"/></g>'
  +'<path d="M14 48 Q20 28 34 36 Q42 20 55 31 Q66 20 73 34 Q84 28 86 48Z" fill="#f2d28a" stroke="#c9a14f" stroke-width="2.6" stroke-linejoin="round"/>'
  +'<g fill="none" stroke="#c9a14f" stroke-width="2.2" stroke-linecap="round"><path d="M26 42 q4 -6 9 -1"/><path d="M46 36 q4 -6 9 -1"/><path d="M63 41 q4 -5 9 -1"/><path d="M38 44 q3 -3 6 0"/></g><g fill="#e0b860"><circle cx="58" cy="43" r="1.7"/><circle cx="22" cy="45" r="1.4"/><circle cx="78" cy="44" r="1.5"/><circle cx="44" cy="29" r="1.4"/><circle cx="90" cy="38" r="1.6"/><circle cx="8" cy="40" r="1.4"/></g>';
ART.props.copperTray='<ellipse cx="50" cy="60" rx="47" ry="21" fill="#a8551f"/><ellipse cx="50" cy="55" rx="47" ry="21" fill="#d98a4a" stroke="#a8551f" stroke-width="3"/><ellipse cx="50" cy="56" rx="36" ry="14.4" fill="#e6a468" stroke="#c9773a" stroke-width="2"/>'
  +'<g fill="#b5652f"><circle cx="91.6" cy="55.6" r="1.8"/><circle cx="79" cy="68.4" r="1.8"/><circle cx="50" cy="73.4" r="1.8"/><circle cx="21" cy="68.4" r="1.8"/><circle cx="8.4" cy="55.6" r="1.8"/><circle cx="21" cy="42.4" r="1.8"/><circle cx="50" cy="37.6" r="1.8"/><circle cx="79" cy="42.4" r="1.8"/></g>'
  +'<path d="M22 53 Q32 45 50 45" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".7"/>';
ART.props.tumbler='<path d="M25 15 H75 L68 88 Q68 93 62 93 H38 Q32 93 32 88Z" fill="#eef8fd" stroke="#7fb0cc" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="50" cy="15" rx="25" ry="5" fill="#f8fdff" stroke="#7fb0cc" stroke-width="3"/>'
  +'<path d="M34 26 L38.4 80" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/><path d="M65 30 L61.6 72" stroke="#cfe9f6" stroke-width="3.2" stroke-linecap="round"/><path d="M34 85 Q50 89 66 85" fill="none" stroke="#cfe9f6" stroke-width="3"/>';
function bigMitt(tr,col,dark){
  return '<g transform="'+tr+'"><path d="M52 34 Q66 28 67 42 Q67 54 52 56Z" fill="'+col+'" stroke="'+dark+'" stroke-width="3" stroke-linejoin="round"/><path d="M22 28 Q22 8 38 8 Q54 8 54 28 V62 H22Z" fill="'+col+'" stroke="'+dark+'" stroke-width="3" stroke-linejoin="round"/>'
    +'<g fill="#ffd9d2"><circle cx="30" cy="24" r="2.2"/><circle cx="46" cy="24" r="2.2"/><circle cx="38" cy="34" r="2.2"/><circle cx="30" cy="44" r="2.2"/><circle cx="46" cy="44" r="2.2"/><circle cx="38" cy="53" r="2.2"/></g><rect x="20" y="60" width="36" height="14" rx="5" fill="#fff3d6" stroke="'+dark+'" stroke-width="3"/><path d="M38 74 q-1 9 7 9" fill="none" stroke="'+dark+'" stroke-width="2.6" stroke-linecap="round"/></g>';
}
ART.props.ovenGloves=bigMitt('translate(36 14) rotate(14 38 40) scale(.92)','#e2574c','#b8322a')+bigMitt('translate(1 9) rotate(-10 38 40) scale(.92)','#e2574c','#b8322a');
ART.props.paperUmbrella='<path d="M50 13 V6" stroke="#a8683a" stroke-width="4.4" stroke-linecap="round"/><path d="M50 48 V84 Q50 95 41 95 Q33 95 33 86" fill="none" stroke="#a8683a" stroke-width="4.6" stroke-linecap="round"/>'
  +'<path d="M8 52 Q10 15 50 13 Q90 15 92 52 Q82 43 71 52 Q60 43 50 52 Q40 43 29 52 Q18 43 8 52Z" fill="#fff6dc" stroke="#b89868" stroke-width="3" stroke-linejoin="round"/>'
  +'<path d="M50 13 V52 M50 13 Q34 28 29 52 M50 13 Q66 28 71 52" fill="none" stroke="#c9b98a" stroke-width="2"/>'
  +'<g stroke="#b3a688" stroke-width="1.8" stroke-linecap="round"><path d="M17 37 h9 M15 43 h8 M35 27 h8 M34 33 h10 M33 39 h8 M57 27 h8 M56 33 h10 M59 39 h8 M74 37 h9 M77 43 h8"/></g>'
  +'<g fill="#5fa9dc"><path d="M14 2 q3.4 6.6 0 10 q-3.4 -3.4 0 -10z"/><path d="M84 0 q3.4 6.6 0 10 q-3.4 -3.4 0 -10z"/><path d="M96 22 q2.6 5 0 7.6 q-2.6 -2.6 0 -7.6z"/><path d="M29 54 q3 6 0 9 q-3 -3 0 -9z"/><path d="M71 55 q2.6 5 0 7.6 q-2.6 -2.6 0 -7.6z"/></g>';

})();
