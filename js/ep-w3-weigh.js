/* World 3 "Changes", chapter 4 (3.4): Nothing Goes Missing. Canvas toy: the same fizz on a balance, in an open cup and in a sealed bag. 10+: one add or one subtract. */
(function(){
PL.word({id:'mass',w:'mass',say:'mass',room:'3.4',mean:'How much stuff there is in a thing. A balance shows it in grams.',ex:'The mass of the lemon juice was 12 grams.',root:'From an old Greek word for a lump of dough or a barley cake.',formal:'Mass is a measure of the amount of matter in an object. It is measured in grams or kilograms.'});

NEXT.concept({id:'cons-same',name:'Nothing goes missing',world:'w3',room:'3.4',sum:'When stuff changes into new stuff, nothing is lost. All of it together has the same mass after the change as before.',dinner:'If we weighed this meal, and then cut it all up, what would the balance say?',home:'With a grown-up, weigh a whole orange on kitchen scales. Peel it, pull it into pieces, and weigh all the pieces and the peel together. What do you see?'});
NEXT.concept({id:'cons-gas',name:'A gas counts too',world:'w3',room:'3.4',sum:'A gas has mass. If the number on a balance goes down, something has got out. If it goes up, something has joined.',dinner:'Where does the water go when a wet towel dries, and how could a balance show it?',home:'With a grown-up, pour fresh fizzy water into an open plastic jug and weigh it on kitchen scales. Weigh it again when the bubbles have stopped. The drop is small, perhaps a gram or two. What has left?'});

NEXT.misc({id:'cons-lost',c:'cons-same',kid:'When a fizz is shut in a bag, the number does not drop at all. So no stuff has stopped existing.',parent:'Children may think that some stuff is used up and stops existing in a change.',talk:'Ask: when a puddle dries, has the water stopped existing?'});
NEXT.misc({id:'cons-grow',c:'cons-same',kid:'New stuff is built from the old stuff. Nothing extra comes from nowhere, so the total stays the same.',parent:'Children may think that making something new must add weight.',talk:'Ask: if we build a tower from ten bricks, how many bricks are in it?'});
NEXT.misc({id:'cons-light',c:'cons-gas',kid:'It is easy to think a gas weighs nothing. The open cup lost 2 g, and that was gas floating off.',parent:'Children often think that gases have no weight. (Our 2 g is pretend: in real life, this much lemon juice makes less gas. A real puffed-up bag also reads a little low on a balance, because the air around it pushes it up.)',talk:'Ask: is a ball pumped full of air a tiny bit heavier than a flat one?'});
NEXT.misc({id:'cons-join',c:'cons-gas',kid:'Air is real stuff. If some of it joins a solid, the solid gets heavier, even if nobody can see it happen.',parent:'Children may think that something as thin as air cannot make a thing heavier.',talk:'Ask: how could an iron bolt gain weight if nobody touched it?'});

var SCALE=function(top,num){return '<svg viewBox="0 0 100 100">'+top+'<rect x="16" y="58" width="68" height="7" rx="3" fill="#8e9aa6" stroke="#4d545e" stroke-width="2.4"/><path d="M24 66 H76 L84 92 H16Z" fill="#c98a22" stroke="#7f5a14" stroke-width="3.4" stroke-linejoin="round"/><rect x="30" y="72" width="40" height="15" rx="3" fill="#fff6dc"/>'+num+'</svg>';};
var BAG='<path d="M30 22 H70 Q80 40 70 57 H30 Q20 40 30 22Z" fill="#dff1fa" stroke="#6ba9c8" stroke-width="3.4"/><rect x="28" y="15" width="44" height="8" rx="3" fill="#5fa9dc"/>';
var ICON_SAME=SCALE(BAG,'<path d="M42 77 H58 M42 82.5 H58" stroke="#17395c" stroke-width="3.4" stroke-linecap="round"/>');
var ICON_LESS=SCALE(BAG,'<path d="M50 74 V84 M45 80 l5 5 l5 -5" fill="none" stroke="#c0392b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>');
var ICON_MORE=SCALE(BAG,'<path d="M50 85 V75 M45 79 l5 -5 l5 5" fill="none" stroke="#1d6f66" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>');

NEXT.episode({
  id:'w3-weigh',title:'Nothing Goes Missing',world:'w3',room:'3.4',age:'10+',
  scene:'sherbetHouse',
  concepts:['cons-same','cons-gas'],words:['mass'],
  hook:[
    {who:'narrator',fx:'thud',holds:{rubab:'ironBolt'},say:'Clunk. Rubab sets an iron bolt on the counter of the Sherbet House. It came off Sajawal’s gate, and it wears an orange crust.'},
    {who:'zayan',face:'smug',say:'The thief dropped this! He steals the gate crumb by crumb, and this bolt is half eaten. Case closed!'},
    {who:'rubab',face:'think',say:'Bibi Rozina, who sells salt and spices, weighs everything and writes it down. Her book says this bolt was 200 g when it was new.'},
    {who:'zayan',face:'happy',say:'Then today it will be less. You will see.'},
    {who:'kamal',face:'think',say:'Before we weigh it, a bigger question. When stuff turns into new stuff, does any of it go missing?'},
    {who:'boondi',face:'smug',say:'My breakfast went missing. That was me. Meh-heh!'},
    {who:'kamal',face:'happy',holds:{kamal:'lemon'},say:'Our lemon fizz makes new stuff. I shall make it twice on the balance: once in an open cup, and once in a roomy bag that is zipped shut.'},
    {who:'kamal',face:'think',say:'Each time I use 12 g of lemon juice and 8 g of baking soda. What will the balance say when the fizz is over?'}
  ],
  predict:{q:'12 g of lemon juice and 8 g of soda fizz in a bag that is zipped shut. Afterwards, the balance reads...',c:'cons-same',truth:'same',opts:[
    {k:'less',label:'Less than 20 g',icon:ICON_LESS,m:'cons-lost'},
    {k:'same',label:'20 g, as before',icon:ICON_SAME},
    {k:'more',label:'More than 20 g',icon:ICON_MORE,m:'cons-grow'}]},
  toyTip:'Choose the cup or the bag, then press Mix. The balance counts only the stuff inside, in pretend grams. The sealed bag is on the screen only: a fizz at home always stays in an open bowl.',
  toy:function(api){
    var S=api.state,LEN=2.6;
    S.pick=1;S.w=1;S.stage=0;S.t=0;S.go=0;S.clock=0;S.rec={};
    function fresh(){S.w=S.pick;S.stage=0;S.t=0;}
    function reading(){
      var p=S.t>0?1-S.t/(S.go===2?LEN*.7:LEN):0;
      if(S.t>0&&S.go===1&&S.w===1)return Math.round(20-2*clamp((p-.2)/.8,0,1));
      if(S.t>0&&S.go===2)return Math.round(20-2*p);
      if(S.stage===0)return 20;
      if(S.w===1)return 18;
      return S.stage===2?18:20;
    }
    api.stepper('Where',1,2,1,function(v){S.pick=v;if(S.t<=0)fresh();});
    api.button('Mix ▶',function(){
      if(S.t>0){api.say('Let this one finish first.');return;}
      if(S.stage>0||S.w!==S.pick)fresh();
      S.t=LEN;S.go=1;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Open the bag',function(){
      if(S.t>0){api.say('Let this one finish first.');return;}
      if(S.w!==S.pick)fresh();
      if(S.w===1){api.say('This is the open cup. There is no bag to open.');return;}
      if(S.stage===0){api.say('Mix first. Then open it.');return;}
      if(S.stage===2){api.say('The bag is open already.');return;}
      S.t=LEN*.7;S.go=2;
      if(window.SFX&&SFX.whoosh)SFX.whoosh();
    });
    api.button('Start again',function(){fresh();api.say('Fresh lemon juice and fresh soda. The list keeps what you have found.');});
    api.onTick(function(dt){
      S.clock+=dt;
      if(S.t<=0)return;
      S.t-=dt;
      if(S.t>0)return;
      S.t=0;S.stage=S.go;
      if(window.SFX&&SFX.ding)SFX.ding();
      if(S.go===2){S.rec.opened=true;api.say('The gas rushed out, and the balance dropped to 18 g.');return;}
      if(S.w===1){S.rec.cup=true;api.say('18 g. The gas floated off.'+(S.rec.bag?'':' Now try the sealed bag.'));}
      else{S.rec.bag=true;api.say('Still 20 g. The gas is shut in the bag.'+(S.rec.cup?' You could open it.':' Now try the open cup.'));}
      if(S.rec.cup&&S.rec.bag)api.ran({open:18,bag:20,opened:!!S.rec.opened});
    });
    api.onDraw(function(){
      var i,p=S.t>0?1-S.t/(S.go===2?LEN*.7:LEN):0,mixing=S.t>0&&S.go===1,opening=S.t>0&&S.go===2,done=S.stage>0||opening,x=118,b=222,q=mixing?p:(done?1:0),y,puff;
      ctx.fillStyle='#fbeed0';ctx.fillRect(0,0,520,340);
      txt('Where: '+(S.w===1?'open cup':'sealed bag'),12,28,20,'#17395c','left');
      if(S.w===1){
        /* cup: soda first, then juice; froth while it works */
        var lv=mixing?clamp(.35+p*2,0,1):done?1:.0,top=b-58*(done||mixing?lv:.62);
        ctx.fillStyle='#ffe680';ctx.fillRect(x-48,top,96,b-top);
        if(!done&&!mixing){line2(x+14,b-112,x+84,b-132,'#8e9aa6',5);ctx.beginPath();ctx.moveTo(x-24,b-110);ctx.quadraticCurveTo(x-2,b-140,x+20,b-110);ctx.closePath();ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#9fb6c6';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.ellipse(x-2,b-108,25,7,0,0,Math.PI);ctx.fillStyle='#8e9aa6';ctx.fill();txt('soda',x-2,b-142,17,'#46647f','center','700');}
        if(mixing)for(i=0;i<7;i++)circ(x-42+i*14,top-4-(i%2)*7,10,'#ffffff','#7fb0cc',2);
        else if(done)for(i=0;i<5;i++)circ(x-30+i*15,top-1,4,'#ffffff','#7fb0cc',2);
        if(mixing){for(i=0;i<6;i++){y=top-18-((S.clock*60+i*22)%74);circ(x-34+((i*29)%70),y,5+(i%3),null,'#2a9d8f',2.5);}arrow(x+76,110,x+76,70,'#2a9d8f',4);txt('gas',x+76,130,17,'#1d6f66','center');}
        line2(x-50,b-92,x-50,b,'#5f93b4',4);line2(x+50,b-92,x+50,b,'#5f93b4',4);line2(x-51,b,x+51,b,'#5f93b4',4);
      }else{
        puff=mixing?p:opening?1-p:(S.stage===1?1:0);
        ctx.beginPath();ctx.moveTo(x-54,b-104);ctx.quadraticCurveTo(x-60-26*puff,b-50,x-52,b);ctx.lineTo(x+52,b);ctx.quadraticCurveTo(x+60+26*puff,b-50,x+54,b-104);ctx.closePath();
        ctx.fillStyle='#e4f4fb';ctx.fill();ctx.strokeStyle='#6ba9c8';ctx.lineWidth=4;ctx.stroke();
        if(opening||S.stage===2){line2(x-54,b-104,x-44,b-120,'#2f7fb8',6);line2(x+54,b-104,x+44,b-120,'#2f7fb8',6);}
        else line2(x-56,b-104,x+56,b-104,'#2f7fb8',9);
        ctx.fillStyle='#ffe680';
        if(q<=0){ctx.beginPath();ctx.ellipse(x-24,b-12,24,11,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+6,b-4);ctx.quadraticCurveTo(x+28,b-40,x+48,b-4);ctx.closePath();ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#9fb6c6';ctx.lineWidth=2;ctx.stroke();}
        else{ctx.fillRect(x-50,b-26,100,24);if(mixing||S.stage===1)for(i=0;i<6;i++)circ(x-40+i*16,b-30,8,'#ffffff','#7fb0cc',2);}
        if(q>0&&!opening&&S.stage!==2)for(i=0;i<7;i++)circ(x-44+((i*31)%90),b-44-((i*17+S.clock*8)%(mixing?50:26)),4+(i%3),null,'#2a9d8f',2.4);
        if(q>0&&!opening&&S.stage!==2&&!mixing)txt('gas',x,b-82,17,'#1d6f66','center');
        if(opening){for(i=0;i<6;i++){y=b-112-((S.clock*70+i*18)%56);circ(x-30+((i*29)%62),y,5+(i%3),null,'#2a9d8f',2.5);}}
      }
      /* the balance */
      rr2(x-88,b+4,176,11,5);ctx.fillStyle='#8e9aa6';ctx.fill();ctx.strokeStyle='#4d545e';ctx.lineWidth=2.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(x-72,b+16);ctx.lineTo(x+72,b+16);ctx.lineTo(x+92,b+84);ctx.lineTo(x-92,b+84);ctx.closePath();ctx.fillStyle='#c98a22';ctx.fill();ctx.strokeStyle='#7f5a14';ctx.lineWidth=3;ctx.stroke();
      rr2(x-56,b+28,112,44,7);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#7f5a14';ctx.lineWidth=2;ctx.stroke();
      txt(reading()+' g',x,b+62,34,'#17395c','center');
      /* the notes */
      panel(238,44,274,246,'#fffdf6','#e3c99a');
      txt('Lemon juice 12 g',252,74,18,'#17395c','left');
      txt('Baking soda 8 g',252,100,18,'#17395c','left');
      txt('Together 20 g',252,126,18,'#8a5530','left');
      line2(252,140,498,140,'#e3c99a',2);
      txt('After the fizz:',252,166,18,'#46647f','left','700');
      txt('open cup',252,198,18,'#17395c','left');txt(S.rec.cup?'18 g':'?',498,198,20,S.rec.cup?'#b8322a':'#b9a98a','right');
      txt('sealed bag',252,232,18,'#17395c','left');txt(S.rec.bag?'20 g':'?',498,232,20,S.rec.bag?'#1d6f66':'#b9a98a','right');
      txt('bag, opened',252,266,18,'#17395c','left');txt(S.rec.opened?'18 g':'?',498,266,20,S.rec.opened?'#b8322a':'#b9a98a','right');
      txt('pretend grams',508,320,17,'#8a5530','right','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='same'?'You said 20 g, as before. Kamaal! ':E.pred==='less'?'You said less than 20 g. In the shut bag, it stayed at 20 g. ':'You said more than 20 g. In the shut bag, it stayed at 20 g. ';
      return a+'12 g and 8 g went in, and all 20 g were still there after the fizz.';}},
    {who:'kamal',face:'happy',say:'A balance shows the {{mass}} of a thing, which is how much stuff is in it. Stuff can change into new stuff, but the total mass stays the same.'},
    {who:'rubab',face:'think',say:'Then why did the open cup drop to 18 g?'},
    {who:'kamal',face:'think',say:'Because 2 g of gas floated out of it. You cannot see the gas, but it has mass too. It is somewhere in this room.'},
    {who:'zayan',face:'happy',say:'So it was not stolen. It just left without saying goodbye.'},
    {who:'narrator',fx:'thud',holds:{rubab:'ironBolt'},say:'Now Rubab puts the bolt on the balance, orange crust and all. Everybody leans in.'},
    {who:'rubab',face:'wow',say:'203 g! It was 200 g when it was new. It has got heavier.'},
    {who:'zayan',face:'wow',say:'A thief who leaves extra? That is the worst thief I have ever heard of.'}
  ],
  why:[
    {q:'But WHY does nothing go missing?',a:'New stuff is built out of the old stuff. Take a toy brick house apart and build a tower. It looks quite different, but every brick is still there.'},
    {q:'How can a bolt get heavier by itself?',a:'It cannot, all by itself. If the number goes up, some other stuff must have joined the bolt. We have to find out what.'},
    {q:'Why should we not try the bag at home?',a:'A gas needs room, and a shut bag or bottle can pop. At home, a fizz always stays in an open bowl, with a grown-up.'}
  ],
  turn:[
    {type:'teach',c:'cons-gas',q:'Boondi shows her working: “Before the fizz, 15 g in an open cup. After it, 13 g. So 2 g stopped existing.” Where is the slip?',
      opts:[{t:'No slip: a fizz uses stuff up until it is nowhere',m:'cons-lost'},{t:'A gas weighs nothing, so 13 g must be a mistake',m:'cons-light'},'Her sum is fine, but the 2 g floated off as a gas'],a:2,
      why:'15 take away 13 is 2. Those 2 g are still real stuff. They are in the air now.',hint:'Her sum is right. Think about where the 2 g went.'},
    {type:'num',c:'cons-same',q:'Pretend: 30 g of lemon juice and 5 g of soda fizz in a roomy, sealed bag. What does it all weigh afterwards?',a:35,unit:'g',min:0,max:100,step:5,wrong:{'30':'cons-lost','40':'cons-grow'},
      why:'30 and 5 make 35. The bag is shut, so everything is still inside.',hint:'Can anything get out of the bag?'},
    {type:'num',c:'cons-gas',q:'A wet sponge weighs 40 g. It dries in the sun, and now it weighs 25 g. The water left as a gas. How many grams of gas went into the air?',a:15,unit:'g',min:0,max:40,step:5,wrong:{'0':'cons-light'},
      why:'40 take away 25 is 15. You cannot see the gas, but all 15 g of it are still real stuff.',hint:'How far did the number drop?'},
    {type:'fill',c:'cons-same',q:'Melt it, mix it or squash it. If nothing gets in or out, a balance shows the same ___ as before.',
      bank:['colour','mass','shape'],a:'mass',uses:['mass'],
      why:'The colour and the shape may change. The amount of stuff does not.',hint:'It is counted in grams.'},
    {c:'cons-same',q:'Ice cubes in a sealed bag have a mass of 100 g. All the ice melts, not a drop gets out, and the bag is wiped dry. What does the balance say now?',
      opts:['100 g, just the same',{t:'Less, as the ice is gone',m:'cons-lost'},{t:'More, as water is heavy',m:'cons-grow'}],a:0,
      why:'Melting changes the ice into water. None of it left, and nothing joined.',hint:'Did any stuff get in or out?'},
    {c:'cons-gas',q:'A lump of metal lies in the open air for a year. Nobody touches it, yet it gets a little heavier. What could be the reason?',
      opts:[{t:'None: the air can never add weight to a thing',m:'cons-join'},{t:'The metal has made more of itself out of nothing',m:'cons-grow'},'Something from the air has joined onto the metal'],a:2,
      why:'More mass means more stuff. Here the only stuff touching it was the air.',hint:'More grams means more stuff. What was near it?'},
    {c:'cons-gas',transfer:true,q:'A baker’s dough weighs 600 g. The baked, cooled bread weighs 540 g, and no crumb was lost. Where did 60 g go?',
      opts:[{t:'Nowhere: the oven’s heat used it all up',m:'cons-lost'},'Into the air, mostly as water vapour',{t:'A gas left, but a gas weighs nothing',m:'cons-light'}],a:1,
      why:'The heat turned some of the water in the dough into a gas, and it left. It is still real stuff.',hint:'What can leave a wet dough in a hot oven?'}
  ],
  more:[
    {type:'num',c:'cons-same',q:'A biscuit has a mass of 50 g. Rubab breaks it up and weighs every single crumb together. How many grams?',a:50,unit:'g',min:0,max:120,step:5,wrong:{'45':'cons-lost','55':'cons-grow'},
      why:'Breaking it takes no stuff away and adds none, so it is still 50 g.'},
    {c:'cons-same',q:'In a closed jar, two clear liquids are mixed and turn blue. The jar weighed 300 g before. What does it weigh now?',
      opts:[{t:'More, as there is a new blue stuff in it',m:'cons-grow'},{t:'Less, as the clear stuff has been used up',m:'cons-lost'},'300 g, as nothing went in and nothing left'],a:2,
      why:'The new blue stuff was made out of the old clear stuff. The total stays the same.'},
    {c:'cons-gas',q:'An open tumbler of fizzy water stands on a balance. The number slowly drops. Why?',
      opts:['Gas is leaving the water, and gas has mass',{t:'Bubbles make a drink lighter, as they weigh nothing',m:'cons-light'},{t:'The fizz is used up, so it has stopped existing',m:'cons-lost'}],a:0,
      why:'Each bubble that pops lets a little gas go into the room.'},
    {type:'fill',c:'cons-gas',q:'If a thing has more mass after a change than before, something must have ___ it.',bank:['left','joined','melted'],a:'joined',
      why:'More mass means more stuff. Stuff does not come from nowhere.'}
  ],
  recall:[
    {c:'bake-new',q:'A thin slice of potato is fried into a crisp. An hour later it is cold. What is it now?',
      opts:[{t:'A slice of raw potato, as it has cooled',m:'bake-cool'},'A cold crisp, as frying made new stuff',{t:'Raw potato, if it gets a little wet',m:'bake-dry'}],a:1,
      why:'Heat started a reaction that made new stuff. Cooling does not undo it.',hint:'Does cooling bring dough back from a roti?'},
    {c:'bake-same',q:'A steel paper clip is bent straight. What kind of change is this?',
      opts:[{t:'Chemical: a straight clip is new stuff',m:'bake-torn'},{t:'Chemical: bending warms it into new stuff',m:'bake-heat'},'Physical: it is steel in a new shape'],a:2,
      why:'The shape changed, and the steel did not.',hint:'What is the clip made of, before and after?'},
    {c:'diss-still',q:'Orange drink powder vanishes into a bottle of water. Is the powder still in there?',
      opts:['Yes, it has spread out all through the water',{t:'No, it stopped existing when it dissolved',m:'diss-gone'},{t:'Yes, but the powder now weighs nothing',m:'diss-light'}],a:0,
      why:'It has dissolved. Dissolved is not gone, and a balance still counts it.',hint:'What colour is the water now?'}
  ],
  gadget:{id:'sealedBag',name:'Sealed Bag',line:'Zipped shut, so nothing sneaks out. Whatever happens inside, the number stays the same.'},
  next:{beats:[
    {who:'rubab',face:'think',say:'Clue four. Something joined the bolt. But nobody put it there.'},
    {who:'zayan',face:'wow',say:'Then it is something that floats. Smoke! From the kiln, at night!'},
    {who:'kamal',face:'think',say:'Then tonight we watch. We shall sit in the yard, and see who comes.'},
    {who:'boondi',face:'smug',say:'I will guard the snacks. Meh-heh!'}
  ],teaser:'Coming next: The Candle Under the Jar'}
});
})();
