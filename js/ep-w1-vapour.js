/* World 1 "What Things Are", chapter 6 (1.6), the finale: The Crying Window. Canvas toy: a wide tray under a cold window over some days. */
(function(){
PL.word({id:'evaporation',w:'evaporation',say:'i-VAP-uh-RAY-shun',room:'1.6',mean:'When a liquid slowly turns into a gas at its surface, the top of it. It does not need to boil.',ex:'Evaporation dried the water in the saucer.',root:'From a Latin word for turning into vapour.',formal:'Evaporation is a liquid changing to a gas at its surface, below its boiling point.'});
PL.word({id:'water-vapour',w:'water vapour',say:'WAW-ter VAY-per',room:'1.6',mean:'Water as a gas. You cannot see it, and it mixes into the air.',ex:'The air in the kitchen holds water vapour.',root:'Vapour comes from a Latin word for a gas or mist rising.',formal:'Water vapour is water in the gas state.'});
PL.word({id:'condensation',w:'condensation',say:'kon-den-SAY-shun',room:'1.6',mean:'When water vapour touches something cold and turns back into drops of liquid water.',ex:'Condensation made drops on the cold window.',root:'From a Latin word for pressing closer together.',formal:'Condensation is a gas changing to a liquid, usually on a cooler surface.'});

NEXT.concept({id:'vap-up',name:'Water drying into the air',world:'w1',room:'1.6',sum:'Evaporation turns a liquid into a gas at its surface. It does not need boiling, and it is faster when warm.',dinner:'Where does the water go when a wet cloth dries?',home:'With a grown-up, put a spoonful of water on two plates, one in the sun and one in the shade. Which dries first?'});
NEXT.concept({id:'vap-back',name:'Drops on cold things',world:'w1',room:'1.6',sum:'When water vapour in the air touches something cold, it turns back into drops of water.',dinner:'Why does a cold drink get wet on the outside?',home:'With a grown-up, pour a cold drink into a dry plastic tumbler. Watch the outside for a few minutes.'});

NEXT.misc({id:'vap-gone',c:'vap-up',kid:'Look at the cold window. Water from the tray is sitting there, so it never stopped existing.',parent:'Children often think dried-up water has vanished for good.',talk:'Ask: if the water is not in the tray, where else could it be?'});
NEXT.misc({id:'vap-soak',c:'vap-up',kid:'A metal tray cannot soak up water. The water left from its top and went into the air.',parent:'Children may think the water soaked into whatever held it.',talk:'Ask: could water get into solid metal, the way it gets into a cloth?'});
NEXT.misc({id:'vap-boil',c:'vap-up',kid:'It is easy to think only of kettles. Yet a puddle dries on a cool day without boiling at all.',parent:'Children often think water must boil to become a gas.',talk:'Ask: did the washing on the line ever boil?'});
NEXT.misc({id:'vap-leak',c:'vap-back',kid:'At first it can seem that the jug leaks. The drops come from water vapour in the air around it.',parent:'Children often think drops outside a cold jug came through its side.',talk:'Ask: what would happen to an empty cold tin from the fridge?'});

var WARM=[10,25,40],RATE={10:10,25:25,40:50};
var ICON_AIR='<svg viewBox="0 0 100 100"><ellipse cx="50" cy="80" rx="38" ry="10" fill="#d98a4a"/><g fill="#7a6fc4"><circle cx="34" cy="56" r="5"/><circle cx="58" cy="42" r="5"/><circle cx="44" cy="24" r="5"/><circle cx="68" cy="20" r="5"/></g></svg>';
var ICON_TRAY='<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="42" ry="18" fill="#d98a4a"/><g fill="#5fa9dc"><circle cx="34" cy="60" r="5"/><circle cx="50" cy="66" r="5"/><circle cx="66" cy="58" r="5"/></g></svg>';
var ICON_GONE='<svg viewBox="0 0 100 100"><ellipse cx="50" cy="70" rx="42" ry="14" fill="#d98a4a"/><path d="M34 22 L66 50 M66 22 L34 50" stroke="#e2574c" stroke-width="8" stroke-linecap="round"/></svg>';

NEXT.episode({
  id:'w1-vapour',title:'The Crying Window',world:'w1',room:'1.6',age:'8+',
  scene:'pantry',guest:'pervaiz',
  concepts:['vap-up','vap-back'],words:['evaporation','water-vapour','condensation'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'A cold blue morning. Everyone stands in the pantry, looking at the window. Chipku sits on the glass among the drops.'},
    {who:'boondi',face:'think',say:'Window is crying. It was crying on Monday too. I watched. Meh-heh!'},
    {who:'pervaiz',face:'worry',say:'My bird was 50 grams, about as heavy as a hen’s egg. Melted, that is 50 ml, or millilitres, of water. Where is it?'},
    {who:'rubab',face:'think',say:'Saturday to Monday is 2 days. Door locked. Window shut. Tray dry. I am writing that down again.'},
    {who:'zayan',face:'wow',say:'The tray drank it! Tray, you are under arrest!'},
    {who:'kamal',face:'think',say:'Let us ask the water itself. We will watch a tray under a cold window, day by day. If it did not leave by the door, where did it go?'}
  ],
  predict:{q:'The water in the tray has gone. Where is it?',c:'vap-up',truth:'air',opts:[
    {k:'air',label:'In the air, as a gas',icon:ICON_AIR},
    {k:'tray',label:'Inside the metal tray',icon:ICON_TRAY,m:'vap-soak'},
    {k:'gone',label:'Nowhere. It is over.',icon:ICON_GONE,m:'vap-gone'}]},
  toyTip:'Press One day passes until the tray is dry. Try other warmths. In Show the invisible, dots stand for water vapour, which is water as a gas.',
  toy:function(api){
    var S=api.state;
    S.w=25;S.ml=50;S.shown=50;S.days=0;S.show=false;S.pending=false;S.t=0;S.used={};S.wd=25;
    api.stepper('Pantry warmth',1,3,2,function(v){S.w=WARM[v-1];});
    api.button('One day passes ▶',function(){
      if(S.ml<=0){api.say('The tray is dry already. Press Start again to fill it.');return;}
      S.used[S.w]=true;S.wd=S.w;S.ml=Math.max(0,S.ml-RATE[S.w]);S.days++;S.pending=S.ml<=0;
      if(window.SFX&&SFX.swish)SFX.swish();
      if(S.ml>0)api.say('One day gone. '+S.ml+' ml left in the tray.');
    },'go big');
    api.button('Start again',function(){S.ml=50;S.shown=50;S.days=0;S.pending=false;S.used={};api.say('The tray is full again: 50 ml.');});
    api.toggle('Show the invisible',function(on){S.show=on;});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.shown>S.ml)S.shown=Math.max(S.ml,S.shown-40*dt);
      if(S.pending&&S.shown<=0){
        S.pending=false;
        var mixed=Object.keys(S.used).length>1; /* the child changed the warmth part-way */
        api.say('Dry after '+S.days+(S.days===1?' day':' days')+(mixed?'':' at '+S.wd+' °C')+'. Look at the window!');
        api.ran({days:S.days,warmth:S.wd,mixed:mixed});
      }
    });
    var DROPS=[[196,70],[232,112],[300,62],[330,120],[214,132],[282,100],[350,82],[258,56],[316,90],[188,104]];
    api.onDraw(function(){
      ctx.fillStyle='#f1e7cc';ctx.fillRect(0,0,520,340);
      var gone=(50-S.shown)/50,i;
      /* the cold window */
      rr2(162,34,216,126,8);ctx.fillStyle='#7a4a28';ctx.fill();
      ctx.fillStyle='#a9d0f0';ctx.fillRect(172,44,196,106);
      line2(270,44,270,150,'#7a4a28',5);
      txt('cold window',270,26,17,'#17395c','center');
      if(gone>.01){
        for(i=0;i<DROPS.length;i++){var r=Math.min(1,Math.max(0,gone*14-i))*7;if(r>1){circ(DROPS[i][0],DROPS[i][1],r,'#eaf6ff','#3f7fb0',2);}}
        panel(384,88,128,30,'#fffdf6','#3f7fb0');txt('some of it',448,109,17,'#17395c','center');
        line2(384,103,362,92,'#3f7fb0',2);
      }
      /* the copper tray */
      ctx.fillStyle='#a8551f';ctx.beginPath();ctx.ellipse(230,268,170,30,0,0,7);ctx.fill();
      ctx.fillStyle='#d98a4a';ctx.beginPath();ctx.ellipse(230,262,170,30,0,0,7);ctx.fill();
      ctx.fillStyle='#e6a468';ctx.beginPath();ctx.ellipse(230,262,150,23,0,0,7);ctx.fill();
      if(S.shown>0){var k=Math.sqrt(S.shown/50);ctx.fillStyle='#7fc4ee';ctx.beginPath();ctx.ellipse(230,262,140*k,20*k,0,0,7);ctx.fill();ctx.strokeStyle='#2a6fa8';ctx.lineWidth=2;ctx.stroke();}
      txt(S.shown>0?'water':'dry',230,268,18,'#17395c','center');
      /* the invisible */
      if(S.show){
        var n=S.shown>0?14:0;
        for(i=0;i<n;i++){var f=(S.t*.3+i/n)%1;circ(120+(i*67)%225,252-f*85,4,'#7a6fc4');}
        var m=Math.round(gone*22);
        for(i=0;i<m;i++)circ(30+(i*97)%460,172+(i*37)%54+4*Math.sin(S.t*2+i),4,'#7a6fc4');
        if(n||m){panel(12,142,142,30,'#fffdf6','#7a6fc4');txt('water vapour',83,163,17,'#4a3f94','center');}
      }
      /* gauge */
      panel(440,150,72,156,'#fffdf6','#cfe0ee');
      txt('left',476,171,17,'#46647f','center','700');
      rr2(464,180,24,90,6);ctx.fillStyle='#e6e1d6';ctx.fill();
      ctx.fillStyle='#4aa3e0';ctx.fillRect(464,270-90*S.shown/50,24,90*S.shown/50);
      txt(Math.round(S.shown)+' ml',476,297,18,'#17395c','center');
      txt('Days: '+S.days,10,26,19,'#17395c','left');
      txt('Pantry: '+S.w+' °C',10,54,17,'#46647f','left','700');
      txt('pretend speeds',510,26,17,'#8a5530','right','700');
      txt('10 ml, 25 ml or 50 ml a day',230,324,17,'#46647f','center','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){var d=(E.last&&E.last.days)||2,w=(E.last&&E.last.warmth)||25;var a=E.pred==='air'?'You said it was in the air, as a gas. So it is! ':(E.pred==='tray'?'You said it was in the metal. But metal does not soak up water. ':'You said it was over. But water does not stop existing. ');return a+'Your tray was dry after '+d+(d===1?' day':' days')+(E.last&&E.last.mixed?'.':' at '+w+' °C.');}},
    {who:'kamal',face:'think',say:'{{evaporation}} is when a liquid turns into a gas at its surface, which means its top. No boiling needed. Warmth makes it quicker.'},
    {who:'kamal',face:'happy',say:'That gas is {{water-vapour|water vapour}}. You cannot see it. It mixes with the air and spreads out.'},
    {who:'kamal',face:'happy',say:'When vapour touches something cold, it turns back into drops. That is {{condensation}}. Look at our window.'},
    {who:'zayan',face:'wow',say:'So water can leave as a gas you cannot see, and come back as drops. Tray, you are free to go!'},
    {who:'rubab',face:'think',say:'Clue one, gloves: Zayan felt no cold. Clue two, wet nose: the ice had started to melt.'},
    {who:'rubab',face:'think',say:'Clue three, ring: water had flowed on the tray. Clue four, room: the air could take the water in.'},
    {who:'rubab',face:'smug',say:'Clue five, window: some of the water came back as drops. So I have written “Thief: the window”, and underlined it.'},
    {who:'kamal',face:'smug',say:'The window took nothing, friend. It was only cold.'},
    {who:'rubab',face:'worry',say:'Write that down. I am crossing that out.'},
    {who:'boondi',face:'cheer',say:'I said wet nose. Nobody listened. Meh-heh!'},
    {who:'pervaiz',face:'cheer',say:'Ha! I have carved another bird. This one stays in my cold store.'}
  ],
  why:[
    {q:'But WHY did the drops pick the window?',a:'It was colder than the rest of the pantry, because the cold morning was on its other side.'},
    {q:'Where is the rest of the bird?',a:'Still in the air, or drifted away through small gaps. It is spread out, but it is still water.'},
    {q:'Is the cloud over a kettle water vapour?',a:'No. That white cloud is tiny drops of liquid water. Water vapour itself cannot be seen.'},
    {q:'Does the sky do this too?',a:'Yes. If you have been to Geography, “The Never-Ending Water Trip” shows this with a whole sky.'}
  ],
  turn:[
    {type:'teach',c:'vap-back',q:'Boondi found a note on a jug of cold water: “Wet outside. This jug leaks.” Is the note right?',
      opts:[{t:'Yes, the cold water is creeping through',m:'vap-leak'},{t:'No, the jug water boiled and came out',m:'vap-boil'},'No, these drops have come out of the air'],a:2,
      why:'Water vapour in the air touched the cold jug and turned into drops.',hint:'Think about what made the pantry window wet.'},
    {type:'fill',c:'vap-back',q:'Water vapour touching a cold window turns into drops. This is called ___.',bank:['evaporation','condensation','freezing'],a:'condensation',
      why:'Condensation is gas turning back into liquid.',uses:['condensation'],hint:'It is the opposite direction to drying up.'},
    {type:'order',c:'vap-up',q:'Put the bird’s trip in order.',items:['The ice bird sits in a warm room','It melts into a puddle','The water dries into the air','Drops form on the cold window'],
      why:'Ice melts, the water evaporates, and some of it condenses on the cold window.',hint:'First it must stop being a solid.'},
    {c:'vap-up',q:'A puddle on a stone step dries on a cool day. How can that happen?',
      opts:['Its top slowly turns into a gas',{t:'It cannot: it has to boil first',m:'vap-boil'},{t:'The water just stops existing',m:'vap-gone'}],a:0,
      why:'Water evaporates from its surface even when it is cool. It is only slower.',hint:'Do wet clothes on a line have to boil before they dry?'},
    {c:'vap-back',q:'Drops appear on the outside of a cold tumbler. Where do they come from?',
      opts:[{t:'From the drink, through the side',m:'vap-leak'},'From water vapour in the air',{t:'From the drink, after it boils away',m:'vap-boil'}],a:1,
      why:'The air holds water vapour, and the cold outside of the tumbler turns it into drops.',hint:'What is all around the outside of the tumbler?'},
    {type:'num',c:'vap-up',hard:true,q:'Pretend: a tray holds 50 ml of water, and 10 ml dries each day. How many days until it is dry?',a:5,unit:'days',min:0,max:20,step:1,
      why:'10 ml goes into 50 ml five times, so it takes 5 days.',hint:'Count in tens up to 50.'},
    {c:'vap-back',transfer:true,q:'After a warm shower, the bathroom mirror turns misty. What is the mist?',
      opts:[{t:'Shower water that came through the wall',m:'vap-leak'},{t:'A gas from water that boiled in the pipes',m:'vap-boil'},'Tiny drops made on the cooler mirror'],a:2,
      why:'Water vapour from the shower touches the cooler mirror and turns into tiny drops.',hint:'The mirror is cooler than the warm wet air.'}
  ],
  more:[
    {c:'vap-up',q:'Wet socks hang on a line on a dry, mild day. Where does their water go?',
      opts:[{t:'Into the line, which soaks up all of it',m:'vap-soak'},'Into the air, as a gas you cannot see',{t:'Nowhere, as it stops being anything',m:'vap-gone'}],a:1,
      why:'The water evaporates into the air.'},
    {c:'vap-up',q:'Two saucers hold the same amount of water. One is in warm sun, one in cool shade. Which dries first?',
      opts:['The warm one, as warmth speeds it up',{t:'Neither: water has to boil to leave',m:'vap-boil'},{t:'Both at once, as warmth has no effect'}],a:0,
      why:'Evaporation is faster when it is warm.'},
    {c:'vap-back',q:'A tin from the fridge soon has drops on its outside. What happened?',
      opts:[{t:'The food leaked out through the metal',m:'vap-leak'},{t:'The metal of the tin made new water'},'Vapour from the air turned into drops'],a:2,
      why:'The cold tin turns water vapour in the air back into liquid drops.'},
    {type:'fill',c:'vap-back',q:'Cold spectacles go misty in a warm kitchen, because water ___ turns into drops on them.',bank:['sugar','vapour','ice'],a:'vapour',
      why:'Water vapour in the warm air turns into tiny drops on the cold lenses.'}
  ],
  recall:[
    {c:'melt-own',q:'A box is at 10 °C. It holds an ice cube and a lump of candle wax. Which melts?',
      opts:[{t:'Both, as all things melt together',m:'melt-same'},'The ice cube, but not the candle wax',{t:'Neither, since the box is not hot'}],a:1,
      why:'Ice melts at 0 °C, and 10 °C is warmer than that. Candle wax needs about 60 °C.',hint:'Each stuff has its own melting point.'},
    {c:'gas-spread',q:'Jasmine flowers stand in one corner of a hall. Soon you smell them at the far end. Why?',
      opts:[{t:'Smells stay put, and your nose reaches out',m:'gas-stay'},{t:'No gas is there, as you cannot see one',m:'gas-see'},'A gas spreads out by itself'],a:2,
      why:'The smell is a gas, and gases spread out on their own.',hint:'Nobody carried the smell. What did it do?'},
    {c:'melt-change',q:'A snowman melts into a puddle. What is in the puddle?',
      opts:['Water, the same stuff as the snow',{t:'A new stuff made by the sunshine',m:'melt-new'},{t:'Snow that dissolved in other water',m:'melt-dissolve'}],a:0,
      why:'Melting turns solid water into liquid water. It is the same stuff.',hint:'What would you get if the puddle froze again?'}
  ],
  gadget:{id:'cloudMirror',name:'Cloud Mirror',line:'A mirror that goes misty when water vapour meets it cold. Boondi mostly admires herself in it.'},
  next:{beats:[
    {who:'rubab',face:'happy',scene:'sherbetHouse',say:'Case closed. Object: a bird. Material: ice. Thief: nobody at all.'},
    {who:'kamal',face:'cheer',say:'Kamaal! That calls for rose sherbet, clear and pink. Zayan, bring the big jug.'},
    {who:'narrator',fx:'thud',say:'Zayan sets it down. The sherbet is not clear. It is cloudy, and something crunches at the bottom.'},
    {who:'zayan',face:'worry',say:'I only used the jar marked sugar. At least, I think it was marked sugar.'}
  ],teaser:'Coming next: Where Did the Sugar Go?'}
});
})();
