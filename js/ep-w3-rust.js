/* World 3 "Changes", chapter 6 (3.6): The Rusty Gate. Canvas toy: one iron nail; water, air and paint can each be there or not. */
(function(){
PL.word({id:'rust',w:'rust',say:'rust',room:'3.6',mean:'The orange, crumbly stuff that iron turns into when water and oxygen both reach it.',ex:'The gate had rust on it where the old paint was chipped.',root:'From a very old word for red.',formal:'Rust is hydrated iron(III) oxide. It forms when iron or steel reacts with oxygen and water.'});

NEXT.concept({id:'rust-both',name:'Iron, water and oxygen',world:'w3',room:'3.6',sum:'Iron and steel turn to rust when water and oxygen both reach them. Take one away, and there is no rust. Other metals do not rust.',dinner:'Where at home do iron and water meet, and is there any rust there?',home:'With a grown-up, look round your home for rust on a gate, a bicycle or an old tin. Look, but do not touch: rusty edges can be sharp. How does water get to each one?'});
NEXT.concept({id:'rust-stop',name:'Keeping rust away',world:'w3',room:'3.6',sum:'Paint or oil keeps water and air off the iron, so it cannot rust. A chip in the paint lets them back in.',dinner:'Why is a bicycle painted, and why is its chain oiled?',home:'With a grown-up, find three things made of steel or iron, such as a gate, a bicycle or a pan. What keeps the water off each one: paint, oil, a shiny coat, or a dry shelf?'});

NEXT.misc({id:'rust-water',c:'rust-both',kid:'The nail in boiled water under oil stayed clean. Water needs help from the oxygen in the air.',parent:'Children often say that water alone makes rust.',talk:'Ask: what does a wet nail have that a nail under oil does not?'});
NEXT.misc({id:'rust-all',c:'rust-both',kid:'It is easy to think every metal rusts. Rust is made from iron, so gold and copper cannot rust.',parent:'Children may think all metals rust.',talk:'Ask: have you ever seen an orange, crumbly gold ring?'});
NEXT.misc({id:'rust-stain',c:'rust-both',kid:'Wipe off a stain and the metal is as it was. Rust is the iron itself, turned into new stuff.',parent:'Children may see rust as dirt or a stain on top of the metal.',talk:'Ask: if rust were only a stain, why would a rusty gate get thinner?'});
NEXT.misc({id:'rust-cure',c:'rust-stop',kid:'Paint is a raincoat for iron. It cannot turn rust back, and a hole in it lets the water in.',parent:'Children may think that paint mends rust, or protects even where it is chipped.',talk:'Ask: what happens to your sleeve if your raincoat has a hole?'});

var NAIL=function(c,o){return '<path d="M42 16 H58 V24 H54 V74 L50 86 L46 74 V24 H42Z" fill="'+c+'" stroke="#2f343b" stroke-width="2.6" stroke-linejoin="round"/>'+(o?'<path d="M45 34 l7 -3 l3 7 l-6 4z M46 54 l8 1 l-1 8 l-6 -2z" fill="#d2691e" stroke="#9a4312" stroke-width="1.4"/>':'');};
var CUPS='<path d="M22 8 V88 Q22 94 30 94 H70 Q78 94 78 88 V8" fill="none" stroke="#7fb0cc" stroke-width="4.4" stroke-linecap="round"/>';
var ICON_WATER='<svg viewBox="0 0 100 100"><rect x="24" y="30" width="52" height="62" rx="5" fill="#a9dcf4"/><rect x="24" y="20" width="52" height="11" fill="#ffd166"/>'+NAIL('#aeb8c2',0)+CUPS+'</svg>';
var ICON_AIR='<svg viewBox="0 0 100 100">'+NAIL('#aeb8c2',0)+CUPS+'<g fill="none" stroke="#2a9d8f" stroke-width="4" stroke-linecap="round"><path d="M28 6 q6 -5 11 0 t11 0 t11 0 t11 0"/></g></svg>';
var ICON_BOTH='<svg viewBox="0 0 100 100"><rect x="24" y="50" width="52" height="42" rx="5" fill="#a9dcf4"/>'+NAIL('#aeb8c2',0)+CUPS+'<g fill="none" stroke="#2a9d8f" stroke-width="4" stroke-linecap="round"><path d="M28 6 q6 -5 11 0 t11 0 t11 0 t11 0"/></g></svg>';

NEXT.episode({
  id:'w3-rust',title:'The Rusty Gate',world:'w3',room:'3.6',age:'8+',
  scene:'ironGate',guest:'sajawal',
  concepts:['rust-both','rust-stop'],words:['rust'],
  hook:[
    {who:'narrator',fx:'swish',say:'The sun is just up, and nobody has gone home for breakfast. Above the iron gate, the clay pipe goes drip, drip, drip.'},
    {who:'boondi',face:'smug',say:'Chipku always picks a damp spot. The hinge. The bucket. The hinge again. I noticed that days ago. Nobody asked me. Meh-heh!'},
    {who:'rubab',face:'smug',say:'Then I have it. The painter is the water! I have written it down and underlined it.'},
    {who:'zayan',face:'think',say:'But water touches my cup, my face and the goat. None of us is orange.'},
    {who:'sajawal',face:'think',say:'I have iron nails, as clean as the day they were made. Let them tell us.'},
    {who:'kamal',face:'happy',say:'One nail in water with no air. I boiled that water to drive the air out. Then I let it go cold, and put oil on top to keep new air away.'},
    {who:'kamal',face:'happy',say:'One nail in dry air. One nail that gets both water and air. And one with a coat of paint. That is a fair test: we change one thing at a time.'},
    {who:'kamal',face:'think',say:'Then we wait for a week. Which nail will turn orange?'}
  ],
  predict:{q:'Three bare iron nails wait for a week. Which one will turn orange?',c:'rust-both',truth:'both',opts:[
    {k:'water',label:'In water, with no air',icon:ICON_WATER,m:'rust-water'},
    {k:'air',label:'In dry air, with no water',icon:ICON_AIR},
    {k:'both',label:'With water and with air',icon:ICON_BOTH}]},
  toyTip:'Set the water, the air and the nail. Then press Wait a week. Can you make a nail turn orange? Can you keep one clean?',
  toy:function(api){
    var S=api.state,LEN=3,ROW=[['212','water, no air'],['122','air, no water'],['222','water and air'],['221','both, painted']];
    S.w=1;S.a=2;S.n=2;S.t=0;S.done=false;S.key='122';S.rec={};S.clock=0;
    function now(){return ''+S.w+S.a+S.n;}
    function fresh(){S.t=0;S.done=false;S.key=now();}
    function goes(k){return k==='222';}
    api.stepper('Water',1,2,1,function(v){S.w=v;if(S.t<=0)fresh();});
    api.stepper('Air',1,2,2,function(v){S.a=v;if(S.t<=0)fresh();});
    api.stepper('Nail',1,2,2,function(v){S.n=v;if(S.t<=0)fresh();});
    api.button('Wait a week ▶',function(){
      if(S.t>0){api.say('Let this week finish first.');return;}
      fresh();S.t=LEN;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Start again',function(){fresh();api.say('A fresh nail. The list keeps what you have found.');});
    api.onTick(function(dt){
      S.clock+=dt;
      if(S.t<=0)return;
      S.t-=dt;
      if(S.t>0)return;
      S.t=0;S.done=true;
      var k=S.key,o=goes(k),i,clean=0,s;
      S.rec[k]=o?'orange':'clean';
      for(i in S.rec)if(S.rec[i]==='clean')clean++;
      if(window.SFX&&SFX[o?'sparkle':'ding'])SFX[o?'sparkle':'ding']();
      if(o)s='Orange patches! Water and air both reached the bare iron.'+(clean?'':' Now see if you can keep a nail clean.');
      else if(k==='221')s='Clean. The paint kept the water and the air off the iron.';
      else if(k==='212')s='Clean. There was water, but no air.';
      else if(k==='122')s='Clean. There was air, but no water.';
      else if(k==='211')s='Clean. There was no air, and there was paint as well.';
      else if(k==='121')s='Clean. There was no water, and there was paint as well.';
      else s='Clean. There was no water and no air.';
      if(!o&&!S.rec['222'])s+=' Can you turn one orange?';
      api.say(s);
      if(S.rec['222']&&clean)api.ran({orange:true,clean:clean});
    });
    api.onDraw(function(){
      var k=S.key,w=k.charAt(0)==='2',a=k.charAt(1)==='2',paint=k.charAt(2)==='1',o=goes(k),p=S.t>0?1-S.t/LEN:(S.done?1:0),day=S.t>0?Math.min(7,1+Math.floor(p*7)):(S.done?7:0),i,y,x=112,top=96,b=290,sp,q;
      ctx.fillStyle='#fbeed0';ctx.fillRect(0,0,520,340);
      txt('Day '+day,12,30,22,'#17395c','left');
      txt('pretend week',12,54,17,'#8a5530','left','700');
      /* water, and the oil that keeps the air out */
      if(w){var wt=a?178:134;ctx.fillStyle='#b5e2f6';ctx.fillRect(x-56,wt,112,b-wt);line2(x-56,wt,x+56,wt,'#5fa9dc',2);if(!a){ctx.fillStyle='#ffd166';ctx.fillRect(x-56,wt-18,112,18);txt('oil',x+34,wt-4,17,'#7f5a14','center','700');}}
      /* the nail */
      ctx.fillStyle=paint?'#2f7fb8':'#aeb8c2';ctx.strokeStyle='#2f343b';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-17,140);ctx.lineTo(x+17,140);ctx.lineTo(x+17,151);ctx.lineTo(x+7,151);ctx.lineTo(x+7,258);ctx.lineTo(x,282);ctx.lineTo(x-7,258);ctx.lineTo(x-7,151);ctx.lineTo(x-17,151);ctx.closePath();ctx.fill();ctx.stroke();
      if(o&&p>.2){
        q=clamp((p-.2)/.8,0,1);sp=[[-2,168],[3,186],[-3,204],[2,222],[-1,240],[3,256],[-9,146],[9,146]];
        for(i=0;i<sp.length;i++){ctx.fillStyle=i%2?'#ee9a4e':'#d2691e';ctx.beginPath();ctx.ellipse(x+sp[i][0],sp[i][1],9*q+1,7*q+1,i,0,7);ctx.fill();ctx.strokeStyle='#9a4312';ctx.lineWidth=1.6;ctx.stroke();}
        for(i=0;i<5;i++)dot(x-30+i*14,b-5-(i%2)*3,2.6*q+.4,'#d2691e');
      }
      /* the tumbler, open or with a lid */
      line2(x-58,top,x-58,b,'#5f93b4',4);line2(x+58,top,x+58,b,'#5f93b4',4);line2(x-59,b,x+59,b,'#5f93b4',4);
      if(a){for(i=0;i<3;i++)arrow(x-34+i*34,66+3*Math.sin(S.clock*4+i),x-34+i*34,92,'#2a9d8f',3.4);txt('air',x+76,86,18,'#1d6f66','left');}
      else if(!w){rr2(x-64,top-10,128,12,4);ctx.fillStyle='#8a5530';ctx.fill();txt('no air',x,82,17,'#8a5530','center');}
      else txt('no air',x,86,17,'#8a5530','center');
      txt(o&&S.done?'orange!':S.done?'clean':'',x,320,20,o?'#b8420e':'#1d6f66','center');
      /* the notes */
      panel(238,24,274,272,'#fffdf6','#e3c99a');
      txt('Water: '+(w?(a?'yes':'yes, boiled'):'none'),252,54,18,'#17395c','left');
      txt('Air: '+(a?(w?'let in':'dry air'):(w?'kept out':'pumped out')),252,80,18,'#17395c','left');
      txt('Nail: '+(paint?'painted':'bare iron'),252,106,18,'#17395c','left');
      line2(252,120,498,120,'#e3c99a',2);
      txt('After a week:',252,146,18,'#8a5530','left');
      for(i=0;i<4;i++){
        y=180+i*32;
        if(ROW[i][0]===k){rr2(246,y-22,258,30,7);ctx.strokeStyle='#e0a82a';ctx.lineWidth=2.5;ctx.stroke();}
        txt(ROW[i][1],252,y,18,'#17395c','left');
        txt(S.rec[ROW[i][0]]||'?',498,y,18,S.rec[ROW[i][0]]==='orange'?'#b8420e':S.rec[ROW[i][0]]?'#1d6f66':'#b9a98a','right');
      }
      txt('plastic tumbler, iron nail',508,324,17,'#46647f','right','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='both'?'You said the nail with water and with air. Kamaal! ':E.pred==='water'?'You said the nail in water with no air. That one stayed clean. ':'You said the nail in dry air. That one stayed clean. ';
      return a+'A bare nail turned orange when water and air both reached it.';}},
    {who:'rubab',face:'worry',say:'I wrote “Painter: the water”. But the nail with nothing but water stayed clean. I am crossing that out. Both lines of it.'},
    {who:'kamal',face:'happy',say:'The orange stuff is {{rust}}. Iron, water and oxygen from the air turn into it. It is a chemical reaction, with no flame and no hurry.'},
    {who:'rubab',face:'think',say:'Clue one: no easy way back. Two: a new colour, a sign of new stuff. Three: no heat needed. Four: a heavier bolt, as oxygen and water had joined the iron.'},
    {who:'rubab',face:'think',say:'Clue five: all night, just water and air. And Chipku showed us the wettest spot. That is where the rust is worst.'},
    {who:'sajawal',face:'think',say:'My gate had black paint on it. My barrow bumps it every day and chips the paint. Water and air got in at the chips.'},
    {who:'kamal',face:'think',say:'Rust crumbles off, so there is always fresh iron for the water to reach. To stop it, keep water and air away. Paint does that. So does oil.'},
    {who:'sajawal',face:'happy',say:'Zayan was close about the kiln, you know. There is iron in my clay too. In the hot kiln it joins with more oxygen, and that is what turns my pots orange.'},
    {who:'zayan',face:'cheer',say:'Close! He said close! Write that down!'}
  ],
  why:[
    {q:'But WHY do only iron and steel rust?',a:'Rust is made from iron, and steel is mostly iron. A thing with no iron in it cannot rust. Copper slowly turns green instead, and gold stays bright.'},
    {q:'Our steel spoons never go orange. Why?',a:'They are stainless steel. It has another metal mixed in, called chromium. That gives the steel a thin, hard skin, which keeps water and air away from the iron.'},
    {q:'Does rust ever stop by itself?',a:'Not while water and air can reach it. Rust is crumbly and falls away, so more iron is always waiting underneath.'},
    {q:'Why do ships need so much paint?',a:'Sea water has salt in it, and salt makes iron rust faster. So sailors paint their ships again and again.'}
  ],
  turn:[
    {type:'teach',c:'rust-stop',q:'Boondi asks: “My bell is made of iron. How can I keep it from going orange?” What do you tell her?',
      opts:['Keep it dry, or give it a coat of paint',{t:'Rinse it each day, to wash the rust away',m:'rust-stain'},{t:'Wait for rust, then paint it back to iron',m:'rust-cure'}],a:0,
      why:'Rust needs water and oxygen to reach the iron. Keep them off, and the bell stays clean.',hint:'What must not reach the iron?'},
    {type:'fill',c:'rust-both',q:'Iron turns to rust when water and ___ both reach it.',
      bank:['sunlight','smoke','oxygen'],a:'oxygen',uses:['oxygen','rust'],
      why:'Oxygen is the part of the air that joins with the iron.',hint:'A flame needs this gas too.'},
    {c:'rust-both',q:'All of these are left out in the rain for a month. Which one could rust?',
      opts:[{t:'A ring that is made of gold',m:'rust-all'},'A spade that is made of steel',{t:'A pot that is made of copper',m:'rust-all'}],a:1,
      why:'Steel is mostly iron, so it can rust. Gold and copper have no iron in them.',hint:'Which one has iron in it?'},
    {c:'rust-both',q:'An old iron chain lies in a very dry desert hut. After many years it has hardly any rust. Why?',
      opts:[{t:'It was dry, and rust is made by water alone',m:'rust-water'},{t:'The wind has wiped its orange stain away',m:'rust-stain'},'It had plenty of air, but hardly any water'],a:2,
      why:'Rust needs both. In a very dry place, the water is missing.',hint:'What is hard to find in a desert?'},
    {type:'order',c:'rust-stop',q:'Put the story of the gate in order.',items:['Black paint covers the iron','A barrow chips the paint','Water and air touch bare iron','Rust grows and crumbles off'],
      why:'The paint kept water and air out until it was chipped. Then the iron could rust.',hint:'What had to happen before water could reach the iron?'},
    {c:'rust-stop',q:'A painted steel bicycle gets a deep scratch, right down to the metal. It stands out in the rain. What may happen?',
      opts:['Rust may start in the scratch',{t:'Nothing, as it was painted once',m:'rust-cure'},{t:'Nothing, as paint mends the steel',m:'rust-cure'}],a:0,
      why:'Where the paint is gone, water and air can reach the steel.',hint:'What is touching the bare steel now?'},
    {c:'rust-stop',transfer:true,q:'A tailor wipes a thin film of oil over her steel scissors before she puts them away. What does the oil do?',
      opts:[{t:'It turns any old rust back into bright steel',m:'rust-cure'},{t:'It washes away the orange stain that metals get',m:'rust-stain'},'It keeps water and air from reaching the steel'],a:2,
      why:'Oil does the same job as paint. It is a thin coat between the steel and the damp air.',hint:'Think of what the paint did for the nail.'}
  ],
  more:[
    {c:'rust-both',q:'A wet iron key is left in a dish by the sink. A week later it has orange spots. What has joined the iron?',
      opts:['Oxygen and water, which made new stuff',{t:'Water, which makes rust all by itself',m:'rust-water'},{t:'Orange dirt that was lying in the dish',m:'rust-stain'}],a:0,
      why:'Rust is iron, oxygen and water turned into something new.'},
    {c:'rust-both',q:'Zayan thinks a plastic ruler and a copper wire will rust if he leaves them in the bath. What do you tell him?',
      opts:[{t:'Both of them will, as water rusts all things',m:'rust-water'},{t:'The copper will, as every metal can rust',m:'rust-all'},'Neither of them will, as they hold no iron'],a:2,
      why:'Rust is made from iron. With no iron there is no rust.'},
    {type:'fill',c:'rust-stop',q:'Paint on an iron fence keeps water and ___ away from the iron.',bank:['dust','air','light'],a:'air',
      why:'The oxygen that iron needs to rust is in the air.'},
    {c:'rust-stop',q:'Why do workers paint a big steel bridge again and again?',
      opts:[{t:'Each new coat turns some rust into steel',m:'rust-cure'},'Old paint chips, and bare steel can rust',{t:'Rust is just a stain, so they cover it up',m:'rust-stain'}],a:1,
      why:'The paint must have no gaps, or water and air will find the steel.'}
  ],
  recall:[
    {c:'burn-three',q:'A wood stove has a small air hole. Ash blocks the hole, and the fire inside grows weak. Why?',
      opts:[{t:'Every bit of the air inside it has gone',m:'burn-empty'},'Too little oxygen can get in to the fire',{t:'Its wood must have run out at that moment',m:'burn-only'}],a:1,
      why:'A fire needs fuel, oxygen and heat. The hole is there to let oxygen in.',hint:'What comes in through the hole?'},
    {c:'burn-new',q:'A heap of dry leaves has burnt. The ash weighs far less than the leaves did. Why?',
      opts:['Most of it floated off as gases',{t:'Most of it has stopped existing',m:'burn-gone'},{t:'Most of it melted and shrank',m:'burn-melt'}],a:0,
      why:'Burning turned the leaves into new stuff, and most of it is gas.',hint:'Where did the burnt candle wax go?'},
    {c:'fizz-clue',q:'Kamal mixes two cool things in a bowl. The bowl grows warm by itself, and there is a new smell. What do you think?',
      opts:[{t:'It is boiling, as it has become warm',m:'fizz-boil'},{t:'Nothing new, as there are no bubbles',m:'fizz-proof'},'New stuff is probably being made'],a:2,
      why:'Two clues together, warmth and a new smell, point to a chemical reaction.',hint:'How many clues can you count?'}
  ],
  gadget:{id:'paintBrush',name:'Paint Brush',line:'It puts a raincoat on iron. It keeps the water off, the air off, and Zayan busy.'},
  next:{beats:[
    {who:'narrator',scene:'newGate',fx:'whoosh',say:'Sajawal scrapes off the loose rust and mends the pipe. Then everybody paints, with paint that washes off hands. By evening the gate is blue, and so is one ear of the goat.'},
    {who:'zayan',face:'cheer',scene:'newGate',holds:{zayan:'paintBrush'},say:'So there IS a painter now! It is me!'},
    {who:'rubab',face:'happy',scene:'newGate',say:'Case closed. Ten out of ten. I never thought I would write that down.'},
    {who:'narrator',scene:'newGate',fx:'swish',say:'A gust of wind. A long purple scarf blows over the new gate and lands on Boondi.'},
    {who:'zayan',face:'think',scene:'newGate',say:'It has pink spots at one end, and blue-green smears at the other.'},
    {who:'rubab',face:'think',scene:'newGate',say:'Nobody would dye a scarf like that on purpose.'}
  ],teaser:'Coming next: Sour Things, Soapy Things'}
});
})();
