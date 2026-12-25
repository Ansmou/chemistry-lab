/* World 3 "Changes", chapter 2 (3.2): The Fizz That Made a Gas. Canvas toy: an open cup, three powders, three liquids. */
(function(){
PL.word({id:'chemical-reaction',w:'chemical reaction',say:'KEM-i-kul ree-AK-shun',room:'3.2',mean:'A change that turns stuff into new stuff.',ex:'Lemon juice and baking soda have a chemical reaction and make a new gas.',root:'“Chemical” goes back, through Latin, to the Arabic word al-kimiya.',formal:'In a chemical reaction, one or more substances are changed into new substances.'});
PL.word({id:'carbon-dioxide',w:'carbon dioxide',say:'KAR-bun dy-OK-side',room:'3.2',mean:'A gas you cannot see. It is in fizzy drinks and in the air you breathe out.',ex:'The bubbles in the lemon fizz were carbon dioxide.',root:'“Carbon” comes from a Latin word for coal or charcoal.',formal:'Carbon dioxide is a colourless gas made of carbon and oxygen. Its formula is CO₂.'});

NEXT.concept({id:'fizz-new',name:'New stuff from old',world:'w3',room:'3.2',sum:'In a chemical reaction, stuff turns into new stuff. Lemon juice and baking soda make a gas called carbon dioxide.',dinner:'What is the difference between stirring salt into water and pouring lemon juice on baking soda?',home:'With a grown-up, put a small spoon of baking soda in a wide open bowl in the sink. Add a little lemon juice and watch. Then try plain cool water on fresh soda. Always an open bowl, never a closed one. Not for tasting.'});
NEXT.concept({id:'fizz-clue',name:'Clues, not proof',world:'w3',room:'3.2',sum:'A new gas, colour, smell or warmth is a clue that new stuff was made. It is not proof: a boiling kettle bubbles, and it is all still water.',dinner:'Where have you seen bubbles today? Was any new stuff being made?',home:'With a grown-up, slowly open a cold bottle of fizzy water and pour a little into a plastic tumbler. Where do the bubbles start? That gas was dissolved in the water already.'});

NEXT.misc({id:'fizz-air',c:'fizz-new',kid:'Stir the same powder into plain water. Hardly a bubble. So the gas was not just air hiding in the powder.',parent:'Children may think the bubbles are air that was trapped in the powder.',talk:'Ask: if air was hiding in the soda, what should happen in plain water?'});
NEXT.misc({id:'fizz-mix',c:'fizz-new',kid:'Many things just mix and stay what they are. Salt in lemon juice is still salt and lemon juice.',parent:'Children may think that any two things you mix will react.',talk:'Ask: which foods can we mix without making anything new?'});
NEXT.misc({id:'fizz-boil',c:'fizz-clue',kid:'It is easy to think of a kettle when you see bubbles. A cup of lemon fizz stays cool, so it is not boiling.',parent:'Children often link bubbles with boiling.',talk:'Ask: is a tumbler of fizzy water hot?'});
NEXT.misc({id:'fizz-proof',c:'fizz-clue',kid:'Bubbles are one clue. Before you decide, ask where the gas came from.',parent:'Children may take any bubbles as proof that something new was made.',talk:'Ask: when a tap splashes into a bowl and makes bubbles, is that new stuff?'});

var CUP='<path d="M20 26 H80 L73 88 Q72 94 66 94 H34 Q28 94 27 88Z" fill="#eef8fd" stroke="#7fb0cc" stroke-width="4"/>';
var ICON_NEW='<svg viewBox="0 0 100 100">'+CUP+'<path d="M24 60 H76 L73 88 Q72 91 66 91 H34 Q28 91 27 88Z" fill="#ffe680"/><g fill="#fff" stroke="#2a9d8f" stroke-width="3"><circle cx="38" cy="54" r="7"/><circle cx="54" cy="46" r="8"/><circle cx="64" cy="58" r="6"/><circle cx="46" cy="22" r="7"/><circle cx="62" cy="10" r="6"/></g></svg>';
var ICON_AIR='<svg viewBox="0 0 100 100"><path d="M14 80 Q50 20 86 80Z" fill="#fff" stroke="#9fb6c6" stroke-width="4"/><g fill="#cfe9f6" stroke="#5f93b4" stroke-width="3"><circle cx="40" cy="66" r="6"/><circle cx="56" cy="56" r="6"/><circle cx="64" cy="70" r="5"/></g></svg>';
var ICON_BOIL='<svg viewBox="0 0 100 100"><rect x="14" y="40" width="60" height="42" rx="6" fill="#8e9aa6" stroke="#4d545e" stroke-width="4"/><path d="M74 52 H96" stroke="#4d545e" stroke-width="8" stroke-linecap="round"/><g fill="none" stroke="#e2574c" stroke-width="5" stroke-linecap="round"><path d="M28 30 q-6 -8 0 -16 M44 30 q-6 -8 0 -16 M60 30 q-6 -8 0 -16"/></g></svg>';

NEXT.episode({
  id:'w3-fizz',title:'The Fizz That Made a Gas',world:'w3',room:'3.2',age:'8+',
  scene:'sherbetHouse',
  concepts:['fizz-new','fizz-clue'],words:['chemical-reaction','carbon-dioxide'],
  hook:[
    {who:'narrator',fx:'swish',say:'Back at the Sherbet House, a bowl of lemons waits on the counter. The whole lane calls Kamal “Chacha”, which means uncle.'},
    {who:'kamal',face:'happy',holds:{kamal:'lemon'},say:'My new sherbet has a fizz in it. A pinch of baking soda, a white powder for cooking, meets lemon juice. Next I shall try fizzy turnip.'},
    {who:'boondi',face:'worry',say:'I vote against the turnip. Meh-heh!'},
    {who:'zayan',face:'smug',say:'It hisses! It froths! It leapt out of the jug and painted that gate. Case closed!'},
    {who:'rubab',face:'think',say:'I need two dates, Chacha. When did you make your first fizz, and when did the orange begin? I will ask Sajawal too.'},
    {who:'kamal',face:'happy',say:'While you find out, let us test the fizz. We mix only kitchen food, and only with a grown-up. And nobody tastes a test.'},
    {who:'kamal',face:'think',say:'Two quiet things meet, and bubbles come rushing out. What is in those bubbles, and where did it come from?'}
  ],
  predict:{q:'Lemon juice is poured on baking soda, and it froths up. What is in the bubbles?',c:'fizz-new',truth:'new',opts:[
    {k:'air',label:'Air hiding in the powder',icon:ICON_AIR,m:'fizz-air'},
    {k:'new',label:'A gas that was just made',icon:ICON_NEW},
    {k:'boil',label:'Hot gas, as it is boiling',icon:ICON_BOIL,m:'fizz-boil'}]},
  toyTip:'Pick a powder and something to add, then press Mix. The cup is open, so a gas can float away. Find a pair that fizzes and a pair that does not.',
  toy:function(api){
    var S=api.state,POW=['baking soda','salt','sugar'],SH=['soda','salt','sugar'],LIQ=['water','lemon juice','vinegar'],HD=['water','lemon','vinegar'],COL=['#a9dcf4','#ffe680','#ead7ae'],LEN=2.6;
    S.p=1;S.l=2;S.cp=1;S.cl=2;S.t=0;S.mixed=false;S.rec={};S.clock=0;
    function fizzes(p,l){return p===1&&l>1;}
    function fresh(){S.t=0;S.mixed=false;S.cp=S.p;S.cl=S.l;}
    function count(){var k,o={tried:0,fizz:0,flat:0};for(k in S.rec){o.tried++;if(S.rec[k]==='fizz')o.fizz++;else o.flat++;}return o;}
    api.stepper('Powder',1,3,1,function(v){S.p=v;if(S.t<=0)fresh();});
    api.stepper('Add',1,3,2,function(v){S.l=v;if(S.t<=0)fresh();});
    api.button('Mix ▶',function(){
      if(S.t>0){api.say('Let this cup finish first.');return;}
      fresh();S.t=LEN;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Start again',function(){fresh();api.say('A clean cup. The table keeps what you have found.');});
    api.onTick(function(dt){
      S.clock+=dt;
      if(S.t<=0)return;
      S.t-=dt;
      if(S.t>0)return;
      S.t=0;S.mixed=true;
      var f=fizzes(S.cp,S.cl),c,s;
      S.rec[S.cp+'-'+S.cl]=f?'fizz':'no';
      c=count();
      if(window.SFX&&SFX[f?'sparkle':'ding'])SFX[f?'sparkle':'ding']();
      s=f?'Froth! A new gas came out, and the cup stayed cool.':'No new gas. The '+SH[S.cp-1]+' just mixed in.';
      if(!c.flat)s+=' Now find a pair that does not fizz.';
      else if(!c.fizz)s+=' Now find a pair that fizzes.';
      api.say(s);
      if(c.fizz&&c.flat)api.ran(c);
    });
    api.onDraw(function(){
      var i,j,p=S.t>0?1-S.t/LEN:(S.mixed?1:0),f=fizzes(S.cp,S.cl),lv=clamp(p*3,0,1),base=292,top=base-92*lv,bub,y,x,k,on;
      ctx.fillStyle='#fbeed0';ctx.fillRect(0,0,520,340);
      txt('Powder: '+POW[S.cp-1],12,28,20,'#17395c','left');
      txt('Add: '+LIQ[S.cl-1],12,54,20,'#17395c','left');
      /* the jug that pours */
      if(S.t>0&&p<.34){line2(150,96,128,top,COL[S.cl-1],8);}
      /* what is in the cup */
      if(lv>0){ctx.fillStyle=COL[S.cl-1];ctx.fillRect(58,top,134,base-top);line2(58,top,192,top,'#5f93b4',2);}
      var heap=S.mixed?0:clamp(1-(p-.3)*2.2,0,1);
      if(heap>0){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(125-52*heap,base);ctx.quadraticCurveTo(125,base-54*heap,125+52*heap,base);ctx.closePath();ctx.fill();ctx.strokeStyle='#9fb6c6';ctx.lineWidth=2;ctx.stroke();
        if(S.cp>1&&heap>.4)for(i=0;i<7;i++){ctx.strokeStyle='#8fa6b6';ctx.lineWidth=1.6;ctx.strokeRect(96+i*8,base-10-(i%3)*6,5,5);}}
      /* froth and rising gas */
      if(f&&p>.25){
        bub=S.t>0?1:.45;
        for(i=0;i<9;i++){circ(66+i*15,top-4-(i%2)*6*bub,9*bub+3,'#ffffff','#7fb0cc',2);}
        for(i=0;i<7;i++)circ(72+((i*37)%106),base-12-((S.clock*50+i*23)%74),4,'#ffffff','#7fb0cc',2);
        if(S.t>0)for(i=0;i<6;i++){y=top-20-((S.clock*60+i*24)%88);circ(84+((i*31)%86),y,5+(i%3),null,'#2a9d8f',2.5);}
        txt('new gas',125,90,19,'#1d6f66','center');
        arrow(196,120,196,86,'#2a9d8f',4);
      }else if(p>=1&&S.mixed){
        txt('no new gas',125,150,19,'#8a5530','center');
        for(i=0;i<8;i++)dot(70+((i*43)%112),base-12-((i*29)%70),2.4,'#ffffff');
      }
      line2(56,176,56,base,'#5f93b4',4);line2(194,176,194,base,'#5f93b4',4);line2(55,base,195,base,'#5f93b4',4);
      txt('open cup',125,320,17,'#17395c','center');
      /* the table of results */
      panel(236,72,276,196,'#fffdf6','#e3c99a');
      txt('Did it make a new gas?',250,100,18,'#8a5530','left');
      for(j=0;j<3;j++)txt(HD[j],[332,402,474][j],132,17,'#46647f','center','700');
      for(i=0;i<3;i++){
        y=168+i*36;
        txt(SH[i],250,y,18,'#17395c','left');
        for(j=0;j<3;j++){
          x=[332,402,474][j];k=S.rec[(i+1)+'-'+(j+1)];on=(S.p===i+1&&S.l===j+1);  /* the pair chosen now, even while an earlier cup is still fizzing */
          if(on){rr2(x-31,y-22,62,31,7);ctx.strokeStyle='#e0a82a';ctx.lineWidth=3;ctx.stroke();}
          txt(k==='fizz'?'fizz!':k==='no'?'no':'?',x,y,18,k==='fizz'?'#1d6f66':k==='no'?'#8a5530':'#b9a98a','center');
        }
      }
      txt('Kitchen food only.',508,300,17,'#46647f','right','700');
      txt('Nobody tastes a test.',508,324,17,'#46647f','right','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='new'?'You said the gas had just been made. Kamaal! ':E.pred==='air'?'You said air was hiding in the powder. But the same powder in plain water gives no froth. ':'You said it was boiling. But the cup stayed cool. ';
      return a+'The froth came when the soda met lemon juice or vinegar.';}},
    {who:'kamal',face:'happy',say:'The soda and the juice turned into new stuff. That is a {{chemical-reaction|chemical reaction}}. One of the new things is a gas called {{carbon-dioxide|carbon dioxide}}.'},
    {who:'rubab',face:'think',say:'Salt in lemon juice only mixed. Nothing new was made. So mixing is not always a reaction. Write that down.'},
    {who:'kamal',face:'think',say:'How do you spot a reaction? Look for clues: a new gas, a new colour, a new smell, or a cup that gets warmer or cooler by itself.'},
    {who:'zayan',face:'wow',say:'Bubbles are a clue? Then the kettle has a reaction every single morning!'},
    {who:'kamal',face:'happy',say:'Not so fast. A boiling kettle is full of bubbles, and it is all still water. A clue is not proof. Find one, then look for another.'},
    {who:'rubab',face:'smug',say:'My dates. First fizz: this Monday. First orange patch: weeks ago. And the sticky drops dried pale, down by the ground. The fizz gets two out of ten.'},
    {who:'zayan',face:'worry',say:'Lemons, I am sorry. You are free to go.'}
  ],
  why:[
    {q:'But WHY does the fizz stop?',a:'When one of the two is used up, the reaction stops. The liquid left in the cup has new stuff in it too. It is not just soda and juice any more.'},
    {q:'Is a fizzy drink made the same way?',a:'Not usually. The gas is pushed into the drink before the bottle is closed, and it dissolves. Open the bottle, and out it comes. Nothing new is made then.'},
    {q:'Can I see carbon dioxide?',a:'No. It has no colour. You see bubbles because the liquid wraps round the gas. There is a little in every breath you let out.'},
    {q:'May I mix things to see if they react?',a:'Only kitchen food, only with a grown-up, and always in an open bowl. We never taste a test.'}
  ],
  turn:[
    {type:'teach',c:'fizz-clue',q:'Boondi says: “The lemon cup bubbled, so it must be boiling. Meh-heh!” What do you tell her?',
      opts:[{t:'Yes, as there are bubbles only when a thing boils',m:'fizz-boil'},{t:'No, those bubbles are just air from the soda',m:'fizz-air'},'No, the cup is cool, and a new gas is being made'],a:2,
      why:'Boiling needs a hot pan. The lemon fizz makes its gas while it stays cool.',hint:'Would the cup feel hot?'},
    {type:'fill',c:'fizz-new',q:'Lemon juice and baking soda make a new gas called ___.',
      bank:['carbon dioxide','water vapour',{t:'plain air',m:'fizz-air'}],a:'carbon dioxide',uses:['carbon-dioxide'],
      why:'It is a new gas, made when the two react. There is a little of it in every breath you let out.',hint:'Fizzy drinks have the same gas in them.'},
    {c:'fizz-new',q:'Rubab stirs sugar into lemon juice. The sugar can no longer be seen. There is no gas and no new colour. What has happened?',
      opts:['They have mixed, and nothing new was made',{t:'They have reacted, as any two things do',m:'fizz-mix'},{t:'They have reacted, and the new gas is hiding',m:'fizz-mix'}],a:0,
      why:'The sugar dissolved. The juice is a mixture, with the sugar still in it.',hint:'Remember what dissolving does.'},
    {c:'fizz-clue',q:'Which of these is the best clue that new stuff has been made?',
      opts:[{t:'Water bubbles hard in a hot pan',m:'fizz-proof'},'Two colourless liquids meet and go yellow',{t:'Tea and sugar are stirred into one cup',m:'fizz-mix'}],a:1,
      why:'A new colour that neither liquid had is a good clue. Boiling and stirring make nothing new.',hint:'Which one has something that was not there before?'},
    {c:'fizz-clue',q:'Zayan opens a bottle of fizzy water, and bubbles race to the top. Is new stuff being made?',
      opts:['No, that gas was dissolved in the water',{t:'Yes, as bubbles always prove there is new stuff',m:'fizz-proof'},{t:'Yes, the water has begun to boil',m:'fizz-boil'}],a:0,
      why:'The gas was put in before the bottle was closed. Opening it only lets the gas out.',hint:'Was the gas there before he opened it?'},
    {type:'order',c:'fizz-new',q:'Put the story of the fizz in order.',items:['Dry soda sits in an open cup','Lemon juice is poured on it','New gas froths up in bubbles','The gas floats off into the air'],
      why:'The gas is made only when the two meet. Then it leaves, because the cup is open.',hint:'What must meet before any bubble can appear?'},
    {c:'fizz-new',transfer:true,q:'A cook stirs a little baking soda into sour yoghurt. The mix puffs up with tiny bubbles. Why?',
      opts:[{t:'All the stirring has beaten air into it',m:'fizz-air'},{t:'Any powder makes any food puff up',m:'fizz-mix'},'The soda and yoghurt react and make a gas'],a:2,
      why:'Sour yoghurt acts like lemon juice here: with baking soda it makes carbon dioxide. Cooks use this to make soft breads.',hint:'What else is sour, and fizzes with soda?'}
  ],
  more:[
    {c:'fizz-new',q:'Kamal stirs baking soda into cool, plain water. What will he see?',
      opts:[{t:'A great froth, as soda reacts with everything',m:'fizz-mix'},'No froth, as the soda just mixes in',{t:'A great froth, as air rushes out of the soda',m:'fizz-air'}],a:1,
      why:'Soda needs something like lemon juice or vinegar to make its gas.'},
    {type:'fill',c:'fizz-new',q:'When stuff turns into new stuff, that change is called a chemical ___.',bank:[{t:'mixture',m:'fizz-mix'},'reaction','solution'],a:'reaction',
      why:'Things in a mixture or a solution stay what they are. A reaction makes something new.'},
    {c:'fizz-clue',q:'A pan of plain water is boiling. What is inside the big bubbles?',
      opts:['Water, which has turned into a gas',{t:'New stuff, which bubbles always hold',m:'fizz-proof'},{t:'Air, which was hiding in the pan',m:'fizz-air'}],a:0,
      why:'It is water vapour. Cool it, and it is liquid water again.'},
    {c:'fizz-clue',q:'Kamal mixes two things in a bowl on the counter. Which sign makes you think of a reaction?',
      opts:[{t:'Both of them are in one bowl now',m:'fizz-mix'},{t:'The bowl is fuller than it was before',m:'fizz-mix'},'The bowl grows warm all by itself'],a:2,
      why:'Nobody heated it, so the warmth is a clue that something new is being made.'}
  ],
  recall:[
    {c:'undo-back',q:'Rain water in a bucket froze in the night. By noon it is runny again. What does that show?',
      opts:[{t:'Ice is new stuff, and so is this runny stuff',m:'undo-new'},'Freezing is reversible, so the water came back',{t:'It has changed for good, and is water no more',m:'undo-none'}],a:1,
      why:'It was water, then ice, then water again. The stuff was water all along.',hint:'What was in the bucket before the night?'},
    {c:'undo-stay',q:'Kamal has one lump of dough. After which change can he not get his dough back?',
      opts:['After he bakes it into a biscuit',{t:'After he rolls it out thin and flat',m:'undo-none'},{t:'After he freezes it for one night',m:'undo-none'}],a:0,
      why:'Flat dough can be rolled up, and frozen dough goes soft again. Baking makes new stuff.',hint:'Try to undo each one in your head.'},
    {c:'gas-spread',q:'A bowl of cut mint stands in one corner of a room. Zayan sits next to it, and Rubab sits far away. Who can smell it after a while?',
      opts:[{t:'Just Zayan, as a smell stays where it began',m:'gas-stay'},{t:'Neither, as there is no gas for them to see',m:'gas-see'},'Both of them, as the gas spreads all about'],a:2,
      why:'A smell is a gas. A gas spreads out by itself, even when you cannot see it.',hint:'What does a gas do in a room?'}
  ],
  gadget:{id:'fizzCup',name:'Fizz Cup',line:'It is always open at the top. It froths when a new gas is made, and sits quietly when things only mix.'},
  next:{beats:[
    {who:'rubab',face:'think',say:'Clue two. A new colour can mean new stuff. And that gate has a new colour.'},
    {who:'zayan',face:'wow',say:'I know what turns things orange. Sajawal’s kiln, his oven for pots! Brown clay goes in, orange pots come out!'},
    {who:'narrator',fx:'whoosh',say:'He is out of the door before Rubab can give it a mark.'}
  ],teaser:'Coming next: You Cannot Un-bake a Roti'}
});
})();
