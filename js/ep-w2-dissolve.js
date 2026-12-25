/* World 2 "Mix and Unmix", chapter 1 (2.1): Where Did the Sugar Go? Canvas toy: a tumbler of water on a brass balance. */
(function(){
PL.word({id:'dissolve',w:'dissolve',say:'di-ZOLV',room:'2.1',mean:'When a solid spreads through a liquid until you cannot see it.',ex:'Stir, and the sugar will dissolve in the water.',root:'From a Latin word for loosening apart.',formal:'To dissolve is to spread a substance through a liquid so that it forms a solution.'});
PL.word({id:'solution',w:'solution',say:'suh-LOO-shun',room:'2.1',mean:'A liquid with something dissolved in it.',ex:'Sweet water is a solution of sugar in water.',root:'From a Latin word for loosening.',formal:'A solution is a liquid with a substance dissolved evenly all through it.'});
PL.word({id:'solute',w:'solute',say:'SOL-yoot',room:'2.1',mean:'The stuff that dissolves, such as the sugar in sweet water.',ex:'In salty water, the salt is the solute.',root:'From a Latin word meaning loosened.',formal:'A solute is the substance that is dissolved in a solvent.'});
PL.word({id:'solvent',w:'solvent',say:'SOL-vent',room:'2.1',mean:'The liquid that something dissolves in, such as water.',ex:'In sweet water, water is the solvent.',root:'From a Latin word for loosening.',formal:'A solvent is the liquid in which a solute dissolves.'});

NEXT.concept({id:'diss-still',name:'Dissolved is not gone',world:'w2',room:'2.1',sum:'A dissolved solid spreads through the water until you cannot see it, but it is all still there and still counts on the balance.',dinner:'When sugar disappears into a drink, where has it gone?',home:'With a grown-up, stir a spoon of sugar into cool water in a clear plastic tumbler. If you have kitchen scales, weigh it before and after stirring. Not for drinking.'});
NEXT.concept({id:'diss-which',name:'Some solids dissolve, some do not',world:'w2',room:'2.1',sum:'Some solids, such as sugar, dissolve in water. Others, such as sand, do not, however long you stir.',dinner:'Which things in the kitchen would dissolve in water, and which would stay in bits?',home:'With a grown-up, stir a little sugar into one plastic tumbler of cool water and a little clean sand or a few clean pebbles into another. Watch from the side. Not for drinking.'});

NEXT.misc({id:'diss-gone',c:'diss-still',kid:'Look at the balance. The number went up with the spoon, and stirring did not bring it down.',parent:'Children often think that dissolved stuff has stopped existing.',talk:'Ask: if it has gone, why does the balance still count it?'});
NEXT.misc({id:'diss-light',c:'diss-still',kid:'It is easy to think that unseen means weightless. Yet every gram of it is still on the balance.',parent:'Children may think dissolved stuff is there but weighs nothing.',talk:'Ask: what does the balance read before stirring, and after?'});
NEXT.misc({id:'diss-melt',c:'diss-still',kid:'Dissolving is not melting. A solid melts when it gets warm enough. Sugar in cool water spreads out instead.',parent:'Children often say melted when they mean dissolved.',talk:'Ask: did we warm it, or did we stir it into a liquid?'});
NEXT.misc({id:'diss-all',c:'diss-which',kid:'Stir sand and watch. It whirls about, then settles again, because sand does not dissolve in water.',parent:'Children may think that anything dissolves if you stir for long enough.',talk:'Ask: would a very long stir make a pebble vanish?'});

var NAMES=['sugar','salt','sand'];
var ICON_UP='<svg viewBox="0 0 100 100"><path d="M26 18 H74 L68 74 H32Z" fill="#dff1fb" stroke="#3f7fb0" stroke-width="4"/><rect x="18" y="78" width="64" height="12" rx="4" fill="#d9a441"/><path d="M50 62 V30 M38 42 L50 28 L62 42" fill="none" stroke="#17395c" stroke-width="7" stroke-linecap="round"/></svg>';
var ICON_SAME='<svg viewBox="0 0 100 100"><path d="M26 18 H74 L68 74 H32Z" fill="#dff1fb" stroke="#3f7fb0" stroke-width="4"/><rect x="18" y="78" width="64" height="12" rx="4" fill="#d9a441"/><path d="M36 42 H64 M36 56 H64" stroke="#17395c" stroke-width="7" stroke-linecap="round"/></svg>';
var ICON_DOWN='<svg viewBox="0 0 100 100"><path d="M26 18 H74 L68 74 H32Z" fill="#dff1fb" stroke="#3f7fb0" stroke-width="4"/><rect x="18" y="78" width="64" height="12" rx="4" fill="#d9a441"/><path d="M50 28 V60 M38 48 L50 62 L62 48" fill="none" stroke="#17395c" stroke-width="7" stroke-linecap="round"/></svg>';

NEXT.episode({
  id:'w2-dissolve',title:'Where Did the Sugar Go?',world:'w2',room:'2.1',age:'8+',
  serial:'The Case of the Cloudy Sherbet',opener:'A jug of rose sherbet. It should be clear. Why is it cloudy, and what crunches?',
  scene:'sherbetHouse',guest:'rozina',
  concepts:['diss-still','diss-which'],words:['dissolve','solution','solute','solvent'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'The first warm day of spring. Shawls off, sleeves up. On the counter of the Sherbet House stands one big jug of rose sherbet. It is cloudy.'},
    {who:'kamal',face:'worry',say:'My rose sherbet is a sweet cool drink, and it should be clear. Did I make my turnip surprise sherbet again by mistake?'},
    {who:'zayan',face:'think',say:'I put in 12 spoons from that jar, and now it crunches. The water came from the tap. Tap, you are under arrest!'},
    {who:'narrator',say:'In comes Bibi Rozina, who sells salt and spices, to Chacha Kamal’s counter. Chacha means uncle, and Bibi is a polite word for a lady.'},
    {who:'rozina',face:'smug',say:'I brought my brass balance. I weigh everything. Someone once said my pepper was lovely. Four grams of praise. I expected more.'},
    {who:'boondi',face:'think',say:'I watched from my half door. When the spoon stops, some bits drop to the bottom. Meh-heh!'},
    {who:'narrator',say:'Chipku sits under the clock. His toes are blue today. Nobody asks why.'},
    {who:'kamal',face:'think',say:'We do not taste a thing to find out what it is. Not me, not you, not the goat.'},
    {who:'kamal',face:'happy',say:'Let us ask the stuff itself. Stir a spoonful into water on the balance. When you cannot see it, is it still there?'}
  ],
  predict:{q:'Water is 100 g. A 5 g spoon of sugar is stirred in until you cannot see it. The balance will read...',c:'diss-still',truth:'more',opts:[
    {k:'more',label:'105 g, sugar and all',icon:ICON_UP},
    {k:'same',label:'100 g, as before',icon:ICON_SAME,m:'diss-gone'},
    {k:'less',label:'102 g, the sugar got lighter',icon:ICON_DOWN,m:'diss-light'}]},
  toyTip:'Add a spoon, press Stir and read the balance. The stepper changes the stuff: sugar, salt from a new packet, or clean sand.',
  toy:function(api){
    var S=api.state;
    S.stuff=1;S.spoons=0;S.loose=0;S.stir=0;S.rec={};S.last=null;
    function fresh(){S.spoons=0;S.loose=0;S.stir=0;}
    api.stepper('Stuff',1,3,1,function(v){S.stuff=v;fresh();});
    api.button('Add a spoon',function(){
      if(S.stir>0){api.say('Let the stirring finish first.');return;}
      if(S.spoons>=3){api.say('Three spoons is enough for this test. Press Stir or Start again.');return;}
      S.spoons++;S.loose++;
      if(window.SFX&&SFX.pop)SFX.pop();
    });
    api.button('Stir ▶',function(){
      if(S.stir>0)return;
      if(!S.spoons){api.say('Add a spoon first.');return;}
      S.stir=1.5;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Start again',function(){fresh();api.say('Fresh water: 100 g on the balance.');});
    api.onTick(function(dt){
      if(S.stir<=0)return;
      S.stir-=dt;
      if(S.stir>0)return;
      S.stir=0;
      var name=NAMES[S.stuff-1],g=100+5*S.spoons;
      S.rec[name]=g;
      var next=S.rec.sand?(S.last||name!=='sand'?'':' Now test sugar or salt.'):' Now test the sand too.';
      if(name!=='sand'){
        S.loose=0;S.last={grams:g,stuff:name};
        api.say('You cannot see the '+name+' now. The balance reads '+g+' g.'+next);
      }else api.say('The sand settles at the bottom again. The balance reads '+g+' g.'+next);
      if(S.rec.sand&&S.last)api.ran({grams:S.last.grams,stuff:S.last.stuff,seen:Object.keys(S.rec).length});
    });
    function grain(x,y,kind,a,size){
      if(a<=0)return;
      ctx.globalAlpha=a;
      if(kind===3)circ(x,y,3.5*size,'#a9713a','#6b431f',1);
      else{ctx.fillStyle='#ffffff';ctx.fillRect(x-3*size,y-3*size,6*size,6*size);ctx.strokeStyle=kind===1?'#8a7a66':'#3f6f94';ctx.lineWidth=1.5;ctx.strokeRect(x-3*size,y-3*size,6*size,6*size);}
      ctx.globalAlpha=1;
    }
    api.onDraw(function(){
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      var name=NAMES[S.stuff-1],p=S.stir>0?1-S.stir/1.5:0,i,k;
      txt('Stuff: '+name,10,26,20,'#17395c','left');
      txt('pretend 5 g spoons',510,26,17,'#8a5530','right','700');
      txt('water alone: 100 g',135,52,17,'#46647f','center','700');
      /* tumbler and water */
      ctx.fillStyle='#eef8fd';ctx.beginPath();ctx.moveTo(70,70);ctx.lineTo(200,70);ctx.lineTo(184,200);ctx.lineTo(86,200);ctx.closePath();ctx.fill();
      ctx.fillStyle='#bfe3f7';ctx.beginPath();ctx.moveTo(74,100);ctx.lineTo(196,100);ctx.lineTo(184,200);ctx.lineTo(86,200);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#4f8fb5';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(70,70);ctx.lineTo(86,200);ctx.lineTo(184,200);ctx.lineTo(200,70);ctx.stroke();
      line2(74,100,196,100,'#4f8fb5',2);
      /* grains: loose spoons lie at the bottom; stirring whirls them */
      var shown=name==='sand'?S.spoons:S.loose;
      for(k=0;k<shown;k++)for(i=0;i<14;i++){
        var x=100+(i*29+k*11)%70,y=194-k*9-(i*7)%9;
        var w=Math.sin(Math.PI*p),a=i*2.4+k+p*14;
        var ox=135+Math.cos(a)*(14+(i%4)*9),oy=150+Math.sin(a)*24+(i%5)*5;
        var fade=S.stir>0&&name!=='sand'?1-p:1;
        grain(x+(ox-x)*w,y+(oy-y)*w,S.stuff,fade,name!=='sand'&&S.stir>0?1-.5*p:1);
      }
      if(S.stir>0){var sx=135+Math.cos(p*14)*24;line2(204,64,sx,166,'#8a8f99',7);circ(sx,170,9,'#aab0ba','#6c727d',2);}
      /* the brass balance */
      rr2(56,202,158,11,4);ctx.fillStyle='#c48f2c';ctx.fill();
      rr2(46,216,178,84,14);ctx.fillStyle='#d9a441';ctx.fill();ctx.strokeStyle='#8a641c';ctx.lineWidth=3;ctx.stroke();
      panel(68,232,134,52,'#fffdf6','#8a641c');
      txt((100+5*S.spoons)+' g',135,270,34,'#17395c','center');
      txt('Spoons in: '+S.spoons,135,326,18,'#17395c','center');
      /* the record card */
      panel(262,44,250,266,'#fffdf6','#cfe0ee');
      txt('Record',387,72,19,'#17395c','center');
      for(i=0;i<3;i++){
        var n=NAMES[i],y0=84+i*74,r=S.rec[n];
        panel(272,y0,230,66,r?(n==='sand'?'#f7ead6':'#e6f4ea'):'#f4f2ec','#cfe0ee');
        txt(n+': '+(r?(n==='sand'?'at the bottom':'cannot see it'):'not tried'),283,y0+27,17,'#17395c','left');
        txt(r?r+' g, still counted':'stir it and see',283,y0+52,17,'#46647f','left','700');
      }
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){var g=(E.last&&E.last.grams)||105,s=(E.last&&E.last.stuff)||'sugar';var a=E.pred==='more'?'You said 105 g. Kamaal! ':(E.pred==='less'?'You said it got lighter. Unseen things can seem light. ':'You said 100 g, as before. It is easy to think so. ');return a+'Stir '+(g-100)+' g of '+s+' into 100 g of water until you cannot see it. The balance reads '+g+' g.';}},
    {who:'kamal',face:'think',say:'When a solid spreads through a liquid until you cannot see it, it has {{dissolve|dissolved}}. Water with stuff dissolved in it is a {{solution}}.'},
    {who:'kamal',face:'happy',say:'The solid that dissolves is the {{solute}}. The liquid it dissolves in is the {{solvent}}. In sweet water, sugar is the solute and water is the solvent.'},
    {who:'kamal',face:'happy',say:'It is not melting. Nothing got warm. The sugar spread into the water, and all of it is still in there.'},
    {who:'rubab',face:'think',say:'Tap: two out of ten. And sand did not dissolve. It sat at the bottom, and it still counted. Write that down. I am writing that down.'},
    {who:'zayan',face:'cheer',say:'So my water ate nothing! Tap, you are free to go.'},
    {who:'kamal',face:'happy',say:'Physics has a story about pieces far too small to see.'}
  ],
  why:[
    {q:'But WHY can I not see the sugar?',a:'It has spread out so thinly all through the water that your eyes cannot pick it out. It is still there.'},
    {q:'Why did the number not change when we stirred?',a:'Stirring moves things about. It adds no stuff and takes none away, so the balance reads the same.'},
    {q:'Is the sweet water still just water?',a:'No. It is water with sugar in it, a solution. The sugar is in there, even though it cannot be seen.'}
  ],
  turn:[
    {type:'teach',c:'diss-still',q:'Boondi says: “The sugar is gone. The water ate it. Meh-heh!” What do you tell her?',
      opts:[{t:'It melted away, so now there is more water',m:'diss-melt'},'It is still there, spread through the water',{t:'It has left, so only the water is there now',m:'diss-gone'}],a:1,
      why:'The sugar has spread all through the water. A balance still counts every gram of it.',hint:'What did the balance read after the stir?'},
    {type:'fill',c:'diss-still',q:'Sugar stirred into water until you cannot see it has ___.',bank:['dissolved',{t:'melted',m:'diss-melt'},{t:'gone for ever',m:'diss-gone'}],a:'dissolved',
      why:'It has spread through the water. It has not melted, and it is still in there.',uses:['dissolve'],hint:'Nothing got warm, and nothing left the cup.'},
    {type:'num',c:'diss-still',q:'A jug holds 200 g of water. You stir in 30 g of sugar until it cannot be seen. What does the sweet water weigh?',a:230,unit:'g',min:100,max:500,step:10,wrong:{'200':'diss-gone'},
      why:'200 g and 30 g make 230 g. Dissolving loses nothing.',hint:'Is the sugar still in the jug?'},
    {c:'diss-which',q:'Zayan stirs a spoon of sand into water and keeps going for an hour. What happens to the sand in the end?',
      opts:[{t:'It dissolves after all that hard work',m:'diss-all'},{t:'It melts away after all that stirring',m:'diss-melt'},'It settles at the bottom again'],a:2,
      why:'Sand does not dissolve in water, however long you stir.',hint:'What did the sand do in the tumbler after the stir?'},
    {c:'diss-still',q:'Sugar stirred into cool tea can no longer be seen. An ice cube turns to water on a plate. What is different?',
      opts:['The sugar dissolved, but the ice melted',{t:'Both melted, as both lost their shape',m:'diss-melt'},{t:'The sugar is gone, but the ice is not',m:'diss-gone'}],a:0,
      why:'Dissolving needs a liquid to spread into. Melting is a solid turning to liquid as it warms.',uses:['dissolve'],hint:'Which one needed another liquid?'},
    {c:'diss-still',transfer:true,q:'At a food stall, salt is stirred into a pot of thin soup until no grains show. Where is the salt?',
      opts:['In the soup, spread all through it',{t:'Nowhere, as not one grain is left',m:'diss-gone'},{t:'In the soup, but weighing nothing',m:'diss-light'}],a:0,
      why:'The salt has dissolved. It is still in the soup and still weighs what it did.',hint:'Think of the balance and the tumbler.'}
  ],
  more:[
    {type:'num',c:'diss-still',q:'A bottle holds 150 g of water. 10 g of sugar is stirred in until it cannot be seen. What do the two weigh together now?',a:160,unit:'g',min:100,max:300,step:5,wrong:{'150':'diss-gone'},
      why:'150 g and 10 g make 160 g.'},
    {c:'diss-still',q:'Kamal stirs sugar into cool milk until no grains show. Does the milk weigh more than before?',
      opts:[{t:'No, sugar you cannot see weighs nothing',m:'diss-light'},'Yes, the sugar is still in there',{t:'No, the sugar has stopped being anything',m:'diss-gone'}],a:1,
      why:'Dissolved sugar is still there, so it still counts.'},
    {type:'fill',c:'diss-which',q:'Stir sugar into water and soon no grains show. Sand stays as grains. So sugar will ___ in water, but sand will not.',bank:[{t:'melt',m:'diss-melt'},'pour','dissolve'],a:'dissolve',
      why:'Sugar spreads through the water, so it dissolves. Sand does not.'},
    {c:'diss-which',q:'Tiny pebbles go into one tumbler of water and sugar into another. Both are stirred well. What do you expect?',
      opts:['The sugar dissolves and the pebbles stay',{t:'Both dissolve if you stir for long enough',m:'diss-all'},{t:'Both melt into the water after a while',m:'diss-melt'}],a:0,
      why:'Some solids dissolve in water and some, like pebbles, do not.'}
  ],
  recall:[
    {c:'melt-change',q:'A jar of coconut oil turns runny on a warm day, then sets again at night. What is the runny oil?',
      opts:[{t:'A new stuff that was made by the warmth',m:'melt-new'},'The same coconut oil, now a liquid',{t:'Coconut oil that has mixed into water',m:'melt-dissolve'}],a:1,
      why:'Melting and setting change its state. It is coconut oil all along.',hint:'What do you get back when it cools?'},
    {c:'state-grain',q:'Poppy seeds pour out of a packet in a stream. What is one poppy seed?',
      opts:['A solid that keeps its shape',{t:'A liquid, only a tiny drop',m:'state-pour'},{t:'A gas, as it moves so freely'}],a:0,
      why:'Each seed keeps its own shape, so it is a solid.',hint:'Hold just one seed in your mind.'},
    {c:'vap-up',q:'A painted gate is wet after a wash. On a cool day, the last drops on it dry up in an hour. Where did they go?',
      opts:[{t:'Into the paint, which soaked up every drop',m:'vap-soak'},{t:'Nowhere, as they stopped being anything',m:'vap-gone'},'Into the air, from the top of each drop'],a:2,
      why:'The water evaporated from its surface into the air.',hint:'What happens to a puddle on a cool day?'}
  ],
  gadget:{id:'stirSpoon',name:'Stirring Spoon',line:'It stirs and stirs, and never takes a gram off the balance. Boondi is not allowed to chew it.'},
  next:{beats:[
    {who:'narrator',fx:'swish',say:'Chacha stirs one spoon from the jar marked sugar into clean water on the balance. Soon some grains lie at the bottom.'},
    {who:'rozina',face:'think',say:'100 grams of water and 5 grams of stuff. My balance says 105. All of it is still here.'},
    {who:'rubab',face:'think',say:'Some of it dissolved. Some of it did not.'},
    {who:'zayan',face:'wow',say:'So the jar has two things in it? But the label says one thing!'}
  ],teaser:'Coming next: One Thing or Many?'}
});
})();
