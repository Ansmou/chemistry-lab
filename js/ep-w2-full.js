/* World 2 "Mix and Unmix", chapter 4 (2.4): The Water That Said No More. Canvas toy: one tumbler, spoons of salt, a second cup of water. */
(function(){
PL.word({id:'saturated',w:'saturated',say:'SAT-yoo-ray-tid',room:'2.4',mean:'Holding as much of a dissolved stuff as it can. Any extra stays at the bottom.',ex:'The salty water was saturated, so the last spoon stayed as grains.',root:'From a Latin word for filled up, or had enough.',formal:'A saturated solution holds the most solute it can dissolve at that temperature.'});

NEXT.concept({id:'full-limit',name:'Water has a limit',world:'w2',room:'2.4',sum:'A cup of water can dissolve so much of a stuff and no more. Then it is saturated, and the extra stays at the bottom.',dinner:'Why might salt stay at the bottom of a cup however long you stir?',home:'With a grown-up, add salt to a little cool water in a clear plastic tumbler, one small spoon at a time, until some stays at the bottom. Not for drinking.'});
NEXT.concept({id:'full-count',name:'Counting what dissolved',world:'w2',room:'2.4',sum:'What dissolved is what you put in, take away what is left at the bottom. More water can hold more.',dinner:'If 8 spoons go in and 1 stays at the bottom, how many dissolved?',home:'With a grown-up, when some salt is left at the bottom of a plastic tumbler, add more cool water and stir. Watch the grains. Not for drinking.'});

NEXT.misc({id:'full-never',c:'full-limit',kid:'At first it can seem that enough stirring will do it. The water can hold so much, and the rest waits.',parent:'Children often think stirring longer always dissolves the rest.',talk:'Ask: if salt stays after a long stir, what could change that?'});
NEXT.misc({id:'full-brim',c:'full-limit',kid:'Saturated is about how much is dissolved, not how high the water comes.',parent:'Children may read "saturated" as "full to the top".',talk:'Ask: can a half-filled tumbler hold all the salt it can?'});
NEXT.misc({id:'full-all',c:'full-count',kid:'Picture 10 spoons in and 3 still lying there. The other 7 are the ones that dissolved.',parent:'Children often count everything added as dissolved.',talk:'Ask: is the salt at the bottom dissolved?'});
NEXT.misc({id:'full-same',c:'full-count',kid:'Add a cup of water to left-over salt and stir. More of it dissolves, so the water does matter.',parent:'Children may think the limit is the same for any amount of water.',talk:'Ask: would a bucket hold the same amount as a cup?'});

var ICON_SOME='<svg viewBox="0 0 100 100"><path d="M22 14 H78 L70 90 H30Z" fill="#cfeaf8" stroke="#5f93b4" stroke-width="4"/><path d="M32 88 L50 66 L68 88Z" fill="#fff" stroke="#5f7f99" stroke-width="3"/></svg>';
var ICON_ALL='<svg viewBox="0 0 100 100"><path d="M22 14 H78 L70 90 H30Z" fill="#cfeaf8" stroke="#5f93b4" stroke-width="4"/><path d="M36 54 L46 66 L66 40" fill="none" stroke="#2f8a57" stroke-width="8" stroke-linecap="round"/></svg>';

NEXT.episode({
  id:'w2-full',title:'The Water That Said No More',world:'w2',room:'2.4',age:'10+',
  scene:'sherbetHouse',
  concepts:['full-limit','full-count'],words:['saturated'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Back at the counter. On it wait a new sealed packet of salt, a spoon and one cup of water.'},
    {who:'kamal',face:'happy',say:'We will use salt from a new packet. It reaches its limit after a few spoons. Sugar would take all afternoon.'},
    {who:'zayan',face:'smug',say:'My new suspect is a greedy jug! It got 12 spoons and could not swallow them all. Case closed!'},
    {who:'narrator',fx:'thud',say:'Zayan still has his oven gloves on. He tries to open the new packet. The packet wins.'},
    {who:'rubab',face:'think',say:'I will count the spoons. One, two, three.'},
    {who:'boondi',face:'cheer',say:'Five! Nine! Two! I watch the bottom of the cup. Nobody else looks at the bottom. Meh-heh!'},
    {who:'rubab',face:'worry',say:'I have lost count. Write that down.'},
    {who:'kamal',face:'think',say:'Let us ask the water itself. If we keep tipping spoons in, will it take every one?'}
  ],
  predict:{q:'10 spoons of salt go into one cup of water. After a long stir...',c:'full-limit',truth:'some',opts:[
    {k:'some',label:'Some stays at the bottom',icon:ICON_SOME},
    {k:'all',label:'It all dissolves',icon:ICON_ALL,m:'full-never'}]},
  toyTip:'Choose how many spoons, then press Tip in and stir. Try different numbers, and try adding a cup of water.',
  toy:function(api){
    var S=api.state;
    S.pick=6;S.put=0;S.cups=1;S.anim=0;S.log=[];S.wob=0;
    function left(){return Math.max(0,S.put-7*S.cups);}
    function note(){
      var e=S.put+' in, '+left()+' left';if(S.cups===2)e='2 cups: '+e;else e='1 cup: '+e;
      if(S.log.indexOf(e)<0){S.log.push(e);if(S.log.length>3)S.log.shift();}
    }
    api.stepper('Spoons of salt',5,10,6,function(v){S.pick=v;});
    api.button('Tip in and stir ▶',function(){
      if(S.anim>0){api.say('Let the stirring finish first.');return;}
      S.put=S.pick;S.cups=1;S.anim=1.5;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Add a cup of water',function(){
      if(S.anim>0){api.say('Let the stirring finish first.');return;}
      if(!S.put){api.say('Tip in and stir some salt first.');return;}
      if(S.cups===2){api.say('Two cups of water is the most this tumbler holds.');return;}
      var had=left();S.cups=2;S.anim=1.5;S.had=had;
      if(window.SFX&&SFX.pop)SFX.pop();
    });
    api.button('Start again',function(){S.put=0;S.cups=1;S.anim=0;S.had=null;api.say('A fresh cup of water. Your tries are still listed.');});
    api.onTick(function(dt){
      S.wob+=dt;
      if(S.anim<=0)return;
      S.anim-=dt;
      if(S.anim>0)return;
      S.anim=0;note();
      if(S.cups===2){
        api.say(S.had>0?'The salt left at the bottom dissolved. More water can hold more.':'Nothing was left at the bottom before. Now the water could hold even more.');
        S.had=null;
      }else if(left()>0){
        api.say(S.put+' spoons went in. '+left()+' stayed at the bottom.');
        if(window.SFX&&SFX.ding)SFX.ding();
        api.ran({put:S.put,left:left(),dissolved:7});
      }else{S.small=(S.small||0)+1;api.say('All '+S.put+' spoons dissolved. Nothing is left at the bottom. '+(S.small>2?'Be bold: try 9 or 10 spoons.':'Try more spoons.'));}
    });
    api.onDraw(function(){
      ctx.fillStyle='#f6ead2';ctx.fillRect(0,0,520,340);
      txt('Water: '+S.cups+(S.cups===1?' cup':' cups'),12,30,20,'#17395c','left');
      txt('pretend 5 g spoons',508,30,17,'#8a5530','right','700');
      var top=S.cups===2?84:184,i; /* two cups stand twice as high as one */
      ctx.fillStyle='#d9effb';ctx.fillRect(66,top,148,284-top);
      line2(58,70,66,286,'#5f93b4',4);line2(222,70,214,286,'#5f93b4',4);line2(65,286,215,286,'#5f93b4',4);
      line2(66,top,214,top,'#5f93b4',2);
      var busy=S.anim>0,n=busy?S.put:left(),was=S.cups===2?(S.had||0):S.put;
      if(busy&&S.cups===2)n=was;
      for(i=0;i<n;i++){
        var x=84+(i%5)*28,y=276-Math.floor(i/5)*16;
        if(busy){x=140+55*Math.cos(S.wob*7+i*1.7);y=top+(284-top)/2+30*Math.sin(S.wob*9+i);}
        ctx.fillStyle='#ffffff';ctx.fillRect(x-6,y-6,12,12);ctx.strokeStyle='#5f7f99';ctx.lineWidth=2;ctx.strokeRect(x-6,y-6,12,12);
      }
      if(busy){line2(190,56,140+40*Math.sin(S.wob*8),250,'#8a5530',8);txt('stirring',140,316,18,'#17395c','center');}
      else txt(!S.put?'plain water':(left()>0?'salt at the bottom':'nothing at the bottom'),140,316,18,'#17395c','center');
      panel(250,48,258,160,'#fffdf6','#cfe0ee');
      txt('Spoons chosen: '+S.pick,266,76,19,'#46647f','left','700');
      txt('Put in: '+S.put,266,116,22,'#17395c','left');
      txt('At the bottom: '+(busy?'?':left()),266,152,22,'#17395c','left');
      txt('Dissolved: '+(busy?'?':S.put-left()),266,188,22,'#17395c','left');
      txt('Your tries',266,236,18,'#8a5530','left');
      for(i=0;i<S.log.length;i++)txt(S.log[i],266,264+i*26,18,'#17395c','left','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='some'?'You said some would stay at the bottom, and so it does. ':'You said it would all dissolve. With 10 spoons, some stays behind. ';
      var l=E.last;
      return a+(l&&l.left?'You put in '+l.put+' and '+l.left+' stayed, so '+l.dissolved+' dissolved.':'One cup takes 7 spoons of salt, and 3 of the 10 wait at the bottom.');}},
    {who:'kamal',face:'think',say:'Water holding as much of a stuff as it can is {{saturated}}. For our cup, that was 7 spoons of salt.'},
    {who:'kamal',face:'happy',say:'Saturated does not mean the tumbler is full to the top. It is about how much is dissolved in that water.'},
    {who:'rubab',face:'think',say:'Dissolved is what you put in, take away what is left at the bottom. 10 in, 3 left, 7 dissolved. Write that down.'},
    {who:'kamal',face:'happy',say:'Two cups hold twice as much: 14 spoons. And warm water holds more sugar than cool water.'},
    {who:'kamal',face:'happy',say:'Now the jug. It holds 10 cups of water. That is room for 70 spoons of salt! And water can hold far more sugar than salt.'},
    {who:'zayan',face:'wow',say:'12 spoons is far less than 70. I did not put in too much! Jug, I am sorry I called you greedy.'}
  ],
  why:[
    {q:'But WHY does some stay at the bottom?',a:'The water already holds all the salt it can. It cannot take any more, so the extra stays solid.'},
    {q:'Does warm water hold more?',a:'Of sugar, a lot more. Of salt, just a little more.'},
    {q:'Is a full tumbler saturated?',a:'Not always. A full tumbler of fresh water can still dissolve plenty of salt.'}
  ],
  turn:[
    {type:'teach',c:'full-count',q:'Boondi shows her sum: “10 spoons in, 3 on the bottom. So 13 dissolved.” Where is the slip?',
      opts:[{t:'All 10 count as dissolved, as all 10 went in',m:'full-all'},{t:'The last 3 dissolve too if she keeps stirring',m:'full-never'},'The 3 left over must be taken away from 10'],a:2,
      why:'What is still at the bottom has not dissolved. 10 take away 3 is 7.',hint:'Is the salt on the bottom part of what dissolved?'},
    {type:'fill',c:'full-limit',q:'Salt stays at the bottom however long you stir. The salty water above it is ___.',
      bank:['saturated',{t:'overflowing',m:'full-brim'},'insoluble'],a:'saturated',uses:['saturated'],
      why:'It is holding all the salt it can.',hint:'It is the word for water that can take no more.'},
    {type:'num',c:'full-count',q:'9 spoons of salt go into a cup of water. After stirring, 2 stay at the bottom. How many spoons dissolved?',a:7,unit:'spoons',min:0,max:20,step:1,wrong:{'9':'full-all'},
      why:'9 take away 2 is 7.',hint:'Take the left-over away from what went in.'},
    {c:'full-limit',q:'Some salt stays at the bottom of a cup after a good stir. You stir for another whole hour. What happens?',
      opts:[{t:'It all dissolves in the end, with patience',m:'full-never'},'The extra salt is still lying at the bottom',{t:'It dissolves, as the cup is not full to the top',m:'full-brim'}],a:1,
      why:'The water is saturated. Stirring longer does not make room for more.',hint:'Stirring changes the speed. Did it change the amount?'},
    {c:'full-count',q:'Salt is left at the bottom of a saturated cup. You pour in more water and stir. What happens?',
      opts:['More of the salt dissolves this time',{t:'Nothing, as more water makes no difference',m:'full-same'},{t:'Nothing until it reaches the top',m:'full-brim'}],a:0,
      why:'More water can hold more salt.',hint:'Think of the second cup in the toy.'},
    {type:'num',c:'full-count',hard:true,q:'A bucket holds 20 cups of water. Each cup can dissolve 7 spoons of salt. How many spoons can the whole bucket dissolve?',a:140,unit:'spoons',min:0,max:400,step:10,
      why:'20 lots of 7 make 140.',hint:'Each cup takes its own 7. Work out 10 cups first, then double it.'},
    {c:'full-limit',transfer:true,q:'A jar of salty pickle water has had salt lying at its bottom for weeks. Someone stirs it every day. Why is salt still there?',
      opts:[{t:'They have not stirred it hard enough yet',m:'full-never'},{t:'Salt cannot dissolve until the jar is full',m:'full-brim'},'That water already holds all the salt it can'],a:2,
      why:'The pickle water is saturated with salt, so the extra stays solid.',hint:'What do you call water that can take no more?'}
  ],
  more:[
    {c:'full-limit',q:'A tumbler is half full of salty water. Salt lies at the bottom after a long stir. Is the water saturated?',
      opts:[{t:'No, since the tumbler is not full',m:'full-brim'},'Yes, it holds all the salt it can',{t:'No, more stirring will dissolve it',m:'full-never'}],a:1,
      why:'It cannot dissolve more salt, however full the tumbler looks.'},
    {type:'fill',c:'full-limit',q:'A cup of salty water can still dissolve another spoon. So it is not yet ___.',
      bank:['saturated','stirred','melted'],a:'saturated',
      why:'Saturated water can take no more.'},
    {type:'num',c:'full-count',q:'16 spoons of salt go into two cups of water. After stirring, 2 stay at the bottom. How many spoons dissolved?',a:14,unit:'spoons',min:0,max:40,step:1,wrong:{'16':'full-all'},
      why:'16 take away 2 is 14.'},
    {c:'full-count',q:'Two bowls get plenty of salt. One holds 2 cups of water and one holds 4 cups. Which can dissolve more?',
      opts:[{t:'Both dissolve the same amount',m:'full-same'},{t:'The bowl with 2 cups of water'},'The bowl with 4 cups of water'],a:2,
      why:'More water can hold more salt.'}
  ],
  recall:[
    {c:'race-help',q:'A big hard sweet is going into a bowl of cool water, and there is no spoon. How can you make it dissolve sooner?',
      opts:[{t:'Leave it whole, as big pieces go quickest',m:'race-big'},'Crush it into small bits before it goes in',{t:'You cannot, as stirring is all that helps',m:'race-only'}],a:1,
      why:'Small bits dissolve faster than one big piece. Stirring is not the one thing that helps.',hint:'Which lets the water touch more of it: one lump, or many small bits?'},
    {c:'race-end',q:'Two cups each get the same spoon of sugar. One is stirred. When both look clear, which has more sugar dissolved?',
      opts:[{t:'The stirred cup has more',m:'race-more'},{t:'The still cup has more'},'They have the same amount'],a:2,
      why:'Each got one spoon, and all of it dissolved. Stirring just saved time.',hint:'How much sugar went into each?'},
    {type:'num',c:'diss-still',q:'A bottle holds 300 g of water. You stir in 10 g of sugar until it cannot be seen. What do the water and sugar weigh together now?',a:310,unit:'g',min:200,max:400,step:5,wrong:{'300':'diss-gone'},
      why:'Dissolved sugar is still there, so its 10 g still counts.',hint:'Has the sugar left the bottle?'}
  ],
  gadget:{id:'spoonCounter',name:'Spoon Counter',line:'It clicks once for each spoon. Boondi has found the button, so nobody trusts it.'},
  next:{beats:[
    {who:'rubab',face:'think',say:'So the bits are not left-over sugar. They are something else.'},
    {who:'kamal',face:'happy',say:'Then let us get them out and look. Bring the jug to the salt yard. Bibi Rozina has every sieve in the city.'}
  ],teaser:'Coming next: Sand, Sieve and Filter'}
});
})();
