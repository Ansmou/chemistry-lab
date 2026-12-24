/* World 2 "Mix and Unmix", chapter 3 (2.3): The Sugar Race. Canvas toy: two cups on the roof wall and a big clock. */
(function(){
PL.word({id:'soluble',w:'soluble',say:'SOL-yoo-bul',room:'2.3',mean:'Able to dissolve in a liquid. Sugar is soluble in water.',ex:'Salt is soluble in water.',root:'From a Latin word for loosening.',formal:'A soluble substance dissolves in a given solvent.'});
PL.word({id:'insoluble',w:'insoluble',say:'in-SOL-yoo-bul',room:'2.3',mean:'Not able to dissolve in a liquid. Sand is insoluble in water.',ex:'The sand was insoluble, so it stayed at the bottom.',root:'Soluble with “in” in front. Here “in” means not.',formal:'An insoluble substance does not dissolve in a given solvent, or hardly at all.'});

NEXT.concept({id:'race-help',name:'Helping it dissolve faster',world:'w2',room:'2.3',sum:'Warmer water, stirring and smaller grains each make a soluble solid dissolve faster.',dinner:'What could make sugar dissolve sooner in a cold drink?',home:'With a grown-up, take two plastic tumblers of cool water. Add one spoon of sugar to each, and stir only one. Which clears first? Not for drinking.'});
NEXT.concept({id:'race-end',name:'Faster is not more',world:'w2',room:'2.3',sum:'Speeding up does not change how much dissolves in the end. An insoluble solid stays undissolved.',dinner:'If you stir faster, do you get more sugar into your drink?',home:'With a grown-up, put a spoonful of clean sand in a plastic tumbler of cool water. Stir it, wait, and look. Not for drinking.'});

NEXT.misc({id:'race-only',c:'race-help',kid:'It is easy to think stirring is the one trick. Warmer water and smaller grains help too.',parent:'Children often think nothing dissolves unless someone stirs it.',talk:'Ask: what would happen to a spoon of sugar left alone in water?'});
NEXT.misc({id:'race-big',c:'race-help',kid:'Race a lump against crushed sugar. In the pretend race, big grains took 60 s and crushed took 40 s.',parent:'Children may think a big lump dissolves faster because there is more of it.',talk:'Ask: which would be gone first, a sugar lump or a spoon of fine sugar?'});
NEXT.misc({id:'race-more',c:'race-end',kid:'Both sugar cups ended with 5 g dissolved. The quick one just finished first.',parent:'Children often think the faster way also gets more of the solid into the water.',talk:'Ask: did the stirred cup get any extra sugar put into it?'});
NEXT.misc({id:'race-sand',c:'race-end',kid:'Warmth and stirring speed up what can dissolve. Sand does not dissolve in water, so it stays.',parent:'Children may believe that enough effort will dissolve anything.',talk:'Ask: what is at the bottom of a sandy bucket after a week?'});

var NAMES=['same as A','warmer','stirred','crushed'],KEYS=['same','warmer','stirred','crushed'],TIMES=[60,30,20,40],
    DESC=['cool, still, big grains','warm, still, big grains','cool, stirred, big grains','cool, still, small grains'];
var ICON_STIR='<svg viewBox="0 0 100 100"><path d="M24 30 H76 L70 88 H30Z" fill="#cfeaf8" stroke="#5f93b4" stroke-width="4"/><path d="M62 8 L48 72" stroke="#8a5530" stroke-width="7" stroke-linecap="round"/><path d="M34 52 Q50 66 66 52" fill="none" stroke="#2a6fa8" stroke-width="4"/></svg>';
var ICON_NEVER='<svg viewBox="0 0 100 100"><path d="M24 24 H76 L70 88 H30Z" fill="#cfeaf8" stroke="#5f93b4" stroke-width="4"/><rect x="36" y="68" width="28" height="16" fill="#fff" stroke="#5f93b4" stroke-width="3"/><path d="M38 34 L62 58 M62 34 L38 58" stroke="#e2574c" stroke-width="7" stroke-linecap="round"/></svg>';
var ICON_TIE='<svg viewBox="0 0 100 100"><path d="M8 30 H44 L40 86 H12Z M56 30 H92 L88 86 H60Z" fill="#cfeaf8" stroke="#5f93b4" stroke-width="4"/><path d="M36 12 H64 M36 22 H64" stroke="#17395c" stroke-width="6" stroke-linecap="round"/></svg>';

NEXT.episode({
  id:'w2-faster',title:'The Sugar Race',world:'w2',room:'2.3',age:'8+',
  scene:'sunnyRoof',
  concepts:['race-help','race-end'],words:['soluble','insoluble'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Up on the sunny roof stand two pots of water. The dark one has warmed in the sun. The clay one has stayed cool.'},
    {who:'zayan',face:'smug',say:'My new suspect is a lazy spoon. It hardly stirred at all. Case closed!'},
    {who:'rubab',face:'think',say:'A lazy spoon. Two out of ten. But we can time it. Write that down.'},
    {who:'boondi',face:'happy',say:'I sniffed both pots. This one is warm, that one is cool. My nose knows. Meh-heh!'},
    {who:'narrator',say:'Kamal hangs the big clock on the roof wall. Chipku settles under it. His toes are still blue. Rubab writes something, very small.'},
    {who:'kamal',face:'happy',say:'I will pour the sun-warmed water myself. It is warm, not hot. Sugar first, then the grit, which means the hard brown bits from the jar.'},
    {who:'zayan',face:'wow',say:'Ladies, gentlemen and goat! Two cups wait on the wall! Cup A looks calm. Cup B also looks calm!'},
    {who:'kamal',face:'think',say:'One plain cup, one cup with a single change. Which clears first? And can any trick beat the brown bits?'}
  ],
  predict:{q:'Two cups get the same sugar. Cup B gets a stir. Which clears first?',c:'race-help',truth:'b',opts:[
    {k:'b',label:'Cup B, the stirred one',icon:ICON_STIR},
    {k:'never',label:'Cup B, and cup A never clears',icon:ICON_NEVER,m:'race-only'},
    {k:'tie',label:'Both at the same time',icon:ICON_TIE}]},
  toyTip:'Choose what cup B gets, then press Race. Try more than one change, and race the grit from the jar too.',
  toy:function(api){
    var S=api.state;
    S.b=2;S.stuff=1;S.run=null;S.t=0;S.running=false;S.clock=0;S.n=0;S.last=null;S.grit=false;S.wob=0;
    function changed(){if(S.running)api.say('Let this race finish first. Your change is ready for the next one.');else S.run=null;}
    api.stepper('Cup B',1,4,2,function(v){S.b=v;changed();});
    api.stepper('In both cups',1,2,1,function(v){S.stuff=v;changed();});
    api.button('Race ▶',function(){
      if(S.running){api.say('Let this race finish first.');return;}
      S.run={b:S.b,stuff:S.stuff};S.t=0;S.clock=0;S.running=true;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.onTick(function(dt){
      S.wob+=dt;
      if(!S.running)return;
      S.t+=dt;S.clock=Math.min(60,S.t*20);
      if(S.clock<60)return;
      S.running=false;S.n++;
      var b=S.run.b,next;
      if(S.run.stuff===2){
        S.grit=true;
        next=S.last?'':' Now race sugar, with a change to cup B.';
        api.say((b===1?'The grit is still there after 60 s. Waiting did not change it.':'Cup B had a helper, and the grit is still there after 60 s.')+next);
      }else{
        if(b>1)S.last={b:KEYS[b-1],timeB:TIMES[b-1]};
        next=!S.last?' Now give cup B a change.':(S.n<2?' Race again with another change, or with the grit.':'');
        api.say((b===1?'Two matching cups, and a matching time: 60 s.':'Cup A took 60 s. Cup B took '+TIMES[b-1]+' s. Both have 5 g dissolved.')+next);
      }
      if(window.SFX&&SFX.ding)SFX.ding();
      if(S.n>=2&&S.last)api.ran({b:S.last.b,timeA:60,timeB:S.last.timeB,grit:S.grit});
    });
    function bits(cx,n,size,fill,stroke,spin){
      for(var i=0;i<n;i++){
        var x=cx-36+(i%6)*14,y=232-Math.floor(i/6)*12;
        if(spin){x+=8*Math.sin(S.wob*9+i);y-=10+8*Math.cos(S.wob*7+i*2);}
        ctx.fillStyle=fill;ctx.fillRect(x-size/2,y-size/2,size,size);
        ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.strokeRect(x-size/2,y-size/2,size,size);
      }
    }
    function cup(cx,name,k,run){
      var grit=run.stuff===2,T=TIMES[k-1],shown=S.run?S.clock:0,left=grit?5:5*Math.max(0,1-shown/T);
      txt(name,cx,82,19,'#17395c','center');
      txt(DESC[k-1],cx,104,17,'#46647f','center','700');
      ctx.fillStyle=k===2?'#ffdca6':'#a9d9f2';ctx.fillRect(cx-52,138,104,102);
      line2(cx-56,118,cx-52,241,'#5f93b4',4);line2(cx+56,118,cx+52,241,'#5f93b4',4);line2(cx-53,241,cx+53,241,'#5f93b4',4);
      if(k===2)txt('warm',cx,160,17,'#8a5530','center');
      var small=k===4,count=grit?(small?24:12):Math.ceil(left/5*(small?24:12));
      if(k===3){line2(cx+30,110,cx+(S.running?14*Math.sin(S.wob*10):8),200,'#8a5530',7);}
      if(grit)bits(cx,count,small?5:9,'#8a6a45','#4d3820',S.running&&k===3);
      else bits(cx,count,small?5:9,'#ffffff','#5f7f99',S.running&&k===3&&left>0);
      var l1,l2='';
      if(!S.run){l1=grit?'grit: ready':'sugar: 5 g';}
      else if(grit){l1='still there';if(!S.running)l2='after 60 s';}
      else if(left>0)l1='left: '+Math.ceil(left)+' g';
      else{l1='all dissolved: '+T+' s';if(!S.running)l2='5 g dissolved';}
      txt(l1,cx,280,19,'#17395c','center');
      if(l2)txt(l2,cx,308,19,'#17395c','center');
    }
    api.onDraw(function(){
      ctx.fillStyle='#d6ecfa';ctx.fillRect(0,0,520,340);
      circ(262,25,14,'#ffd35a','#d99a20',2);
      ctx.fillStyle='#e8c9a3';ctx.fillRect(0,244,520,96);
      ctx.fillStyle='#b9855a';ctx.fillRect(0,244,520,8);
      var run=S.run||{b:S.b,stuff:S.stuff};
      panel(10,8,162,36,'#fffdf6','#17395c');
      txt('Clock: '+Math.floor(S.run?S.clock:0)+' s',22,33,20,'#17395c','left');
      txt('pretend times',510,30,17,'#8a5530','right','700');
      txt('In both cups: '+(run.stuff===2?'grit from the jar':'sugar'),262,61,17,'#17395c','center');
      cup(130,'Cup A: plain',1,run);
      cup(390,'Cup B: '+NAMES[run.b-1],run.b,run);
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='b'?'You picked the stirred cup, and a stir does speed it up. ':(E.pred==='never'?'Stirring did win. Yet a still cup clears too, after 60 s. ':'Not a tie: a stirred cup takes 20 s, a still one 60 s. ');
      var l=E.last,n={warmer:'the warmer cup',stirred:'the stirred cup',crushed:'the cup of crushed sugar'};
      return a+(l&&n[l.b]?'In your race, '+n[l.b]+' took '+l.timeB+' s and the plain one took 60 s.':'A helper makes the sugar dissolve sooner.');}},
    {who:'kamal',face:'happy',say:'Three helpers make sugar dissolve faster: warmer water, stirring, and smaller grains. Grains are the little bits.'},
    {who:'kamal',face:'think',say:'Sugar is {{soluble}}: it can dissolve in water. The grit is {{insoluble}}: it cannot. None of our tricks changes that.'},
    {who:'kamal',face:'happy',say:'And faster is not more. Both sugar cups ended with 5 g dissolved. The quick cup just finished first.'},
    {who:'rubab',face:'think',say:'Change one thing at a time, or you cannot tell what helped. Physics has a chapter about that, “The Fair Test”.'},
    {who:'zayan',face:'wow',say:'So the brown bits are not slow sugar. A trick would have hurried them. Spoon, you are free to go!'},
    {who:'boondi',face:'cheer',say:'I cheered for cup A. It never won once. I am very good at cheering for last place. Meh-heh!'}
  ],
  why:[
    {q:'But WHY does stirring help?',a:'It keeps moving fresh water up against the grains, so they dissolve sooner.'},
    {q:'And why do small grains win?',a:'More of the sugar touches the water at once, so the water can work on more of it.'},
    {q:'Would the grit dissolve after a whole week?',a:'No. It is insoluble in water, so more waiting does not change it.'}
  ],
  turn:[
    {type:'teach',c:'race-end',q:'Boondi says: “Stirred or not, the same amount dissolves in the end.” Zayan says the stirred cup must hold more. Who do you agree with?',
      opts:[{t:'Zayan: going faster means more gets dissolved',m:'race-more'},'Boondi: stirring changes speed, not the amount',{t:'Neither: without a stir, none of it dissolves',m:'race-only'}],a:1,
      why:'Stirring gets sugar into the water sooner. It does not put any more sugar in.',hint:'What did both sugar cups hold at the end of the race?'},
    {type:'fill',c:'race-end',q:'Sand does not dissolve in water, however you stir it. Sand is ___ in water.',
      bank:[{t:'soluble',m:'race-sand'},'insoluble','melted'],a:'insoluble',uses:['insoluble'],
      why:'A solid that cannot dissolve in a liquid is insoluble.',hint:'The word starts with the letters that mean not.'},
    {type:'num',c:'race-help',q:'In a pretend race, the plain cup took 60 s and the stirred cup took 20 s. How many seconds sooner was the stirred cup?',a:40,unit:'s',min:0,max:100,step:5,
      why:'60 take away 20 is 40.',hint:'Find the gap between the two times.'},
    {c:'race-help',q:'Castor sugar has tiny grains. A sugar lump is one block. They weigh the same, in matching cool water. Which dissolves first?',
      opts:[{t:'The lump, since it is bigger',m:'race-big'},{t:'Neither, until someone stirs',m:'race-only'},'The castor sugar, in tiny bits'],a:2,
      why:'Smaller grains dissolve faster than one big block.',hint:'Think of the crushed cup in the race.'},
    {c:'race-help',q:'Rubab puts a spoon of sugar in cool water, and nobody stirs it. What happens in the end?',
      opts:['It dissolves, just more slowly',{t:'It stays at the bottom for ever',m:'race-only'},{t:'It dissolves, but less than if stirred',m:'race-more'}],a:0,
      why:'Stirring is a helper. Without it the sugar still dissolves, only later.',hint:'The plain cup in the race was never stirred.'},
    {c:'race-end',q:'Sand sits in warm water, and someone stirs it for an hour. What happens to the sand?',
      opts:[{t:'It dissolves, since the water is warm',m:'race-sand'},'It is still sand, lying at the bottom',{t:'Small grains dissolve and big ones stay',m:'race-sand'}],a:1,
      why:'Sand is insoluble in water. Warmth and stirring cannot change that.',hint:'Which helpers can work on something insoluble?'},
    {c:'race-end',transfer:true,q:'A spoon of drink powder is slow to dissolve in cold milk. Rubab stirs, and it dissolves quickly. Did stirring get more powder into the milk?',
      opts:[{t:'Yes, stirring fits extra powder in',m:'race-more'},{t:'Yes, unstirred powder never dissolves',m:'race-only'},'No, it just dissolved in less time'],a:2,
      why:'It was the same spoon of powder. Stirring saved time.',hint:'How many spoons of powder went in?'}
  ],
  more:[
    {c:'race-help',q:'Kamal has a hard piece of rock sugar. Which change makes it dissolve sooner?',
      opts:[{t:'Leave it as one large piece',m:'race-big'},'Crush it into small bits',{t:'Put the cup somewhere colder'}],a:1,
      why:'Small bits dissolve faster than one large piece.'},
    {c:'race-help',q:'Two bowls hold the same sugar. One has warm water and one has cool, and neither is stirred. Which clears first?',
      opts:[{t:'They tie, as stirring is what counts',m:'race-only'},{t:'The cool one, as cold helps sugar'},'The warm one, as warmth helps sugar'],a:2,
      why:'Warmer water dissolves sugar faster.'},
    {type:'num',c:'race-end',q:'Two cups of water each get 10 g of sugar. One is stirred and one is not. How many grams dissolve in the unstirred cup, in the end?',a:10,unit:'g',min:0,max:50,step:5,wrong:{'5':'race-more'},
      why:'All 10 g dissolve. The unstirred cup just takes longer.'},
    {c:'race-end',q:'A fish tank has smooth stones in it. In summer the water gets warm. What happens to the stones?',
      opts:['They stay as stones',{t:'They dissolve away',m:'race-sand'},{t:'Half of them dissolve',m:'race-sand'}],a:0,
      why:'These stones are insoluble in water, warm or cool.'}
  ],
  recall:[
    {c:'mix-many',q:'A bowl of muesli has oats, raisins and nuts. What is it, to a chemist?',
      opts:[{t:'One new substance made from all three',m:'mix-new'},'A mixture, and each part is still itself',{t:'One substance, as it has a single name',m:'mix-word'}],a:1,
      why:'The oats, raisins and nuts are together but not joined.',hint:'Could you still pick the raisins out?'},
    {c:'diss-which',q:'You stir some glass marbles in water for a very long time. What happens?',
      opts:[{t:'They dissolve away in the end',m:'diss-all'},{t:'They melt into the water',m:'diss-melt'},'They stay there as marbles'],a:2,
      why:'Some solids do not dissolve in water, however long you stir.',hint:'Think of a marble left in a jar of water for a year.'},
    {c:'stuff-material',q:'A toy boat is made of wood and painted red. What is its material?',
      opts:['The wood',{t:'The boat',m:'stuff-same'},{t:'The red look',m:'stuff-look'}],a:0,
      why:'The boat is the object. Wood is what it is made of.',hint:'Finish this: the boat is made of...'}
  ],
  gadget:{id:'raceFlag',name:'Race Flag',line:'A small flag for the winning cup. Boondi keeps waving it for the loser.'},
  next:{beats:[
    {who:'zayan',face:'worry',say:'Then I put in too much! 12 spoons! The jug was full up.'},
    {who:'rubab',face:'think',say:'Three out of ten. But we can check.'}
  ],teaser:'Coming next: The Water That Said No More'}
});
})();
