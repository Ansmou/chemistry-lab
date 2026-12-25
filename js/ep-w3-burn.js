/* World 3 "Changes", chapter 5 (3.5): The Candle Under the Jar. Canvas toy (on the screen only): one candle, three jars, a clock. */
(function(){
PL.word({id:'burning',w:'burning',say:'BUR-ning',room:'3.5',mean:'A chemical reaction in which a fuel joins with oxygen and gives out heat and light.',ex:'Burning wax makes water vapour and carbon dioxide.',root:'An old word that came into English from the north of Europe.',formal:'Burning, or combustion, is a reaction of a fuel with oxygen that gives out heat and light.'});
PL.word({id:'fuel',w:'fuel',say:'FYOO-ul',room:'3.5',mean:'Stuff that burns to give heat.',ex:'Wax is the fuel in a candle, and wood is the fuel in a camp fire.',root:'From an Old French word for firewood.',formal:'A fuel is a substance that is burned to release heat.'});
PL.word({id:'oxygen',w:'oxygen',say:'OK-si-jun',room:'3.5',mean:'A gas in the air that things need to burn, and that you need to breathe.',ex:'About one fifth of the air is oxygen.',root:'From two Greek words meaning sharp and birth. It was named by the French scientist Lavoisier.',formal:'Oxygen is a colourless gas that makes up about 21% of dry air.'});

NEXT.concept({id:'burn-three',name:'What a fire needs',world:'w3',room:'3.5',sum:'A fire needs fuel, oxygen and heat. Take away any one of the three, and it goes out.',dinner:'What are the three things a fire needs? If food is cooked on a flame, what is the fuel?',home:'With a grown-up, and with the stove cold and off, look round your kitchen. What near the stove could burn, such as a cloth or paper? Point to it, and let the grown-up move it.'});
NEXT.concept({id:'burn-new',name:'Burning makes new stuff',world:'w3',room:'3.5',sum:'Burning is a chemical reaction. It makes new stuff, such as carbon dioxide and water vapour, and it has no easy way back.',dinner:'A candle gets shorter as it burns. Where has the wax gone?',home:'With a grown-up, draw a fire plan on paper. Look for two ways out of each room, and choose one place outside where everybody meets. No flames needed.'});

NEXT.misc({id:'burn-only',c:'burn-three',kid:'A candle under a jar has plenty of wax left, and still it goes out. A flame needs more than something to burn.',parent:'Children may think a flame needs nothing but something to burn.',talk:'Ask: why does a lantern have small holes in it?'});
NEXT.misc({id:'burn-empty',c:'burn-three',kid:'When a flame goes out under a jar, the jar is still full of gases. There is even some oxygen left, just too little for a flame.',parent:'Children often think the flame goes out because all the air, or all the oxygen, has been used up.',talk:'Ask: is the jar empty now, or is something still in it?'});
NEXT.misc({id:'burn-gone',c:'burn-new',kid:'It is easy to think burnt things are simply gone. Most of a burnt log floats off as gases, and those are real stuff.',parent:'Children may think that burnt stuff stops existing.',talk:'Ask: if the smoke and the gases from a fire are real stuff, where are they now?'});
NEXT.misc({id:'burn-melt',c:'burn-new',kid:'Melted wax sets again, and it is wax. Burnt wax has turned into gases and cannot be wax again.',parent:'Children may mix up melting and burning, because a candle does both at once.',talk:'Ask: which part of the candle wax could we still make a candle from?'});

var JAR=function(w,h,f){var x=50-w/2,y=88-h;return '<rect x="45" y="60" width="10" height="26" fill="#fff3d6" stroke="#c9a77a" stroke-width="2"/>'+(f?'<path d="M50 '+(58-f)+' Q'+(50+f*.42)+' '+(58-f*.36)+' 50 59 Q'+(50-f*.42)+' '+(58-f*.36)+' 50 '+(58-f)+'Z" fill="#ffb64d" stroke="#e07a30" stroke-width="2"/>':'')+'<path d="M'+x+' 88 V'+(y+12)+' Q'+x+' '+y+' 50 '+y+' Q'+(100-x)+' '+y+' '+(100-x)+' '+(y+12)+' V88" fill="#cfe9f6" fill-opacity=".35" stroke="#6ba9c8" stroke-width="4"/><path d="M8 89 H92" stroke="#7a4a28" stroke-width="6" stroke-linecap="round"/>';};
var ICON_BIG='<svg viewBox="0 0 100 100">'+JAR(66,82,22)+'</svg>';
var ICON_TIE='<svg viewBox="0 0 100 100"><g transform="translate(-12 34) scale(.62)">'+JAR(44,52,0)+'</g><g transform="translate(40 34) scale(.62)">'+JAR(70,86,0)+'</g><path d="M40 18 H60 M40 28 H60" stroke="#17395c" stroke-width="5" stroke-linecap="round"/></svg>';
var ICON_ON='<svg viewBox="0 0 100 100">'+JAR(44,62,18)+'<path d="M74 26 a11 11 0 1 1 -3 -7 M74 10 v10 h-10" fill="none" stroke="#17395c" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

NEXT.episode({
  id:'w3-burn',title:'The Candle Under the Jar',world:'w3',room:'3.5',age:'8+',
  scene:'potteryYard',guest:'sajawal',sky:'dusk',
  concepts:['burn-three','burn-new'],words:['burning','fuel','oxygen'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Dusk, and the pottery yard turns purple and gold. Everyone sits on mats, well back from the big brick kiln. Its iron door is shut.'},
    {who:'zayan',face:'smug',say:'The smoke creeps out at night, floats to the gate and paints it. Tonight I shall catch it. I have brought a net.'},
    {who:'rubab',face:'smug',say:'A net. For smoke. I am writing that down in very large letters.'},
    {who:'sajawal',face:'happy',holds:{sajawal:'lantern'},say:'This lantern has a small flame in it. A flame is a job for a grown-up. I carry it, and nobody else touches it.'},
    {who:'kamal',face:'think',say:'Never play with fire. If you see one, get away from it and tell a grown-up. That is the rule in every yard and every home.'},
    {who:'boondi',face:'think',say:'I watched the lantern. Dust blocked its little air holes, and the flame went small. It likes air. Meh-heh!'},
    {who:'narrator',say:'Over by the gate, Chipku has not moved all evening. He sits on the wet hinge, under the drip.'},
    {who:'kamal',face:'think',say:'Then let us ask a flame. Sajawal has a candle and three jars. What does a flame need, and what does it leave behind?'}
  ],
  predict:{q:'Two candles burn. A small jar goes over one, and a big jar goes over the other. What will happen?',c:'burn-three',truth:'big',opts:[
    {k:'big',label:'The big jar’s flame lasts longer',icon:ICON_BIG},
    {k:'tie',label:'Both go out at the same time',icon:ICON_TIE},
    {k:'on',label:'Both burn on, as they have wax',icon:ICON_ON,m:'burn-only'}]},
  toyTip:'Choose a jar and press Cover it. Then try another jar. This candle is on the screen only. Real flames are for grown-ups.',
  toy:function(api){
    var S=api.state,NAME=['small jar','middle jar','big jar'],TIME=[8,16,24],W=[84,112,142],H=[112,150,188],SPEED=8;
    S.pick=1;S.j=1;S.run=false;S.out=false;S.el=0;S.rec={};S.clock=0;
    function fresh(){S.j=S.pick;S.run=false;S.out=false;S.el=0;}
    api.stepper('Jar',1,3,1,function(v){S.pick=v;if(!S.run)fresh();});
    api.button('Cover it ▶',function(){
      if(S.run){api.say('Wait until this flame is out.');return;}
      fresh();S.run=true;
      if(window.SFX&&SFX.thud)SFX.thud();
    },'go big');
    api.button('Start again',function(){if(S.run){api.say('Wait until this flame is out.');return;}fresh();api.say('The candle on the screen burns again. The list keeps your times.');});
    api.onTick(function(dt){
      S.clock+=dt;
      if(!S.run)return;
      S.el+=dt*SPEED;
      if(S.el<TIME[S.j-1])return;
      S.el=TIME[S.j-1];S.run=false;S.out=true;S.rec[S.j]=TIME[S.j-1];
      if(window.SFX&&SFX.ding)SFX.ding();
      var n=0,lo=99,hi=0,k;for(k in S.rec){n++;lo=Math.min(lo,S.rec[k]);hi=Math.max(hi,S.rec[k]);}
      api.say('Out after '+TIME[S.j-1]+' seconds, with plenty of wax left.'+(n<2?' Now try another jar.':''));
      if(n>1)api.ran({jars:n,short:lo,long:hi});
    });
    api.onDraw(function(){
      var i,j=S.j,x=122,b=270,on=S.run||S.out,f=S.out?0:(S.run?1-.62*S.el/TIME[j-1]:1),w=W[j-1],h=H[j-1],fl=Math.sin(S.clock*9)*1.6,left;
      ctx.fillStyle='#4a3f66';ctx.fillRect(0,0,520,340);ctx.fillStyle='#6a4a52';ctx.fillRect(0,b+8,520,70);
      if(f>0){var g=ctx.createRadialGradient(x,176,8,x,176,130);g.addColorStop(0,'rgba(255,214,120,'+(.6*f).toFixed(2)+')');g.addColorStop(1,'rgba(255,214,120,0)');ctx.fillStyle=g;ctx.fillRect(0,40,250,230);}
      txt('Jar: '+NAME[j-1],12,28,20,'#ffffff','left');
      txt('holds '+j+(j===1?' cup':' cups')+' of air',12,54,17,'#ffe6b0','left','700');
      /* the table and the candle */
      rr2(20,b,206,14,5);ctx.fillStyle='#a8683a';ctx.fill();
      rr2(x-15,b-62,30,62,4);ctx.fillStyle='#fff3d6';ctx.fill();ctx.strokeStyle='#c9a77a';ctx.lineWidth=2.5;ctx.stroke();
      line2(x,b-62,x,b-72,'#3a2a22',3);
      if(f>0){
        ctx.beginPath();ctx.moveTo(x+fl,b-74-38*f);ctx.quadraticCurveTo(x+16*f,b-84,x,b-70);ctx.quadraticCurveTo(x-16*f,b-84,x+fl,b-74-38*f);ctx.closePath();ctx.fillStyle='#ffb64d';ctx.fill();ctx.strokeStyle='#e07a30';ctx.lineWidth=2;ctx.stroke();
        ctx.beginPath();ctx.ellipse(x,b-78,4*f+1,8*f+1,0,0,7);ctx.fillStyle='#fff6c0';ctx.fill();
      }else{ctx.strokeStyle='#cfc6d8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,b-74);ctx.quadraticCurveTo(x+9,b-84,x,b-92);ctx.quadraticCurveTo(x-8,b-99,x+2,b-106);ctx.stroke();}
      if(on){
        ctx.beginPath();ctx.moveTo(x-w/2,b);ctx.lineTo(x-w/2,b-h+26);ctx.quadraticCurveTo(x-w/2,b-h,x-w/2+26,b-h);ctx.lineTo(x+w/2-26,b-h);ctx.quadraticCurveTo(x+w/2,b-h,x+w/2,b-h+26);ctx.lineTo(x+w/2,b);
        ctx.fillStyle='rgba(207,233,246,'+(S.out?.34:.16)+')';ctx.fill();ctx.strokeStyle='#cfe9f6';ctx.lineWidth=4;ctx.stroke();
        if(S.out)for(i=0;i<9;i++)dot(x-w/2+10+((i*41)%(w-20)),b-h+18+((i*29)%(h-50)),2.6,'#eaf7ff');
      }
      txt(S.out?'mist on the jar':on?'':'no jar yet',122,316,17,'#ffe6b0','center','700');
      /* the notes */
      panel(250,44,262,250,'#fffdf6','#e3c99a');
      txt('Time: '+Math.floor(S.el)+' s',264,78,24,'#17395c','left');
      left=S.out?'too little':S.run&&S.el>TIME[j-1]*.55?'running low':'plenty';
      txt('Wax',264,112,18,'#46647f','left','700');txt('plenty',498,112,18,'#1d6f66','right');
      txt('Fresh air',264,140,18,'#46647f','left','700');txt(left,498,140,18,left==='plenty'?'#1d6f66':'#b8322a','right');
      txt('Flame',264,168,18,'#46647f','left','700');txt(S.out?'out':'burning',498,168,18,S.out?'#b8322a':'#1d6f66','right');
      line2(264,182,498,182,'#e3c99a',2);
      for(i=0;i<3;i++){txt(NAME[i],264,212+i*32,18,'#17395c','left');txt(S.rec[i+1]?S.rec[i+1]+' s':'?',498,212+i*32,20,S.rec[i+1]?'#8a5530':'#b9a98a','right');}
      txt('pretend times',508,322,17,'#ffe6b0','right','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='big'?'You said the flame in the big jar would last longer. Kamaal! ':E.pred==='tie'?'You said both would go out together. The bigger jar kept its flame going longer. ':'You said both would burn on. Both went out, with plenty of wax left. ';
      return a+'More air in the jar means more time for the flame.';}},
    {who:'kamal',face:'happy',say:'{{burning|Burning}} is a chemical reaction. The stuff that burns is the {{fuel}}. In a candle, the fuel is wax.'},
    {who:'kamal',face:'think',say:'A flame also needs {{oxygen}}, a gas that is about one fifth of the air. In the jar the oxygen ran low. When there was too little of it, the flame went out.'},
    {who:'rubab',face:'think',say:'Fuel, oxygen and heat. A fire needs all three. Take one away, and it goes out. Write that down.'},
    {who:'sajawal',face:'happy',say:'And see, my jar has gone misty. That mist is water. The burning wax made new stuff: water vapour, and carbon dioxide, the same gas as in your lemon fizz.'},
    {who:'zayan',face:'happy',say:'So the burnt wax did not vanish. It floated off, like the gas from the open cup!'},
    {who:'narrator',sky:'night',fx:'swish',say:'The night goes by. No smoke comes near the gate. No painter comes at all. Zayan snores inside his own net. Boondi stays awake, next to the snacks.'},
    {who:'rubab',face:'smug',sky:'night',say:'Smoke leaves soot, a black dust. Soot is not orange. And the kiln has been cold all night. Smoke gets one out of ten.'}
  ],
  why:[
    {q:'But WHY does a flame need heat?',a:'Heat melts the wax and turns it into a gas, and it is that gas which burns. The flame then makes the heat that keeps it going.'},
    {q:'Did the flame use up all the air?',a:'No. Most of the air is other gases, and even some oxygen was left in the jar. It was just too little for a flame.'},
    {q:'Where does a log go when it burns?',a:'A little is left as ash. Most of it joins with oxygen and floats off as carbon dioxide and water vapour, with some smoke. Nothing stops existing.'},
    {q:'What should I do if I see a fire?',a:'Get away from it and tell a grown-up at once. Stay away, and do not go back for anything, not even a toy.'}
  ],
  turn:[
    {type:'teach',c:'burn-three',q:'Boondi says: “Cover a flame and it goes out, because it needs air.” Zayan says it needs nothing but something to burn. Who is right, and why?',
      opts:[{t:'Zayan: with enough wax, a flame just burns on',m:'burn-only'},'Boondi: a flame needs oxygen, which is in the air',{t:'Zayan: air is not stuff, so it cannot matter',m:'burn-only'}],a:1,
      why:'Boondi is right. Under the jar there was plenty of wax, and still the flame went out.',hint:'What was left in the jar when the flame went out?'},
    {type:'fill',c:'burn-three',q:'Wax in a candle and wood in a camp fire are the stuff that burns. Each one is the ___.',
      bank:['oxygen','ash','fuel'],a:'fuel',uses:['fuel'],
      why:'Fuel is the stuff that burns. Oxygen comes from the air, and ash is what is left.',hint:'It is one of the three things a fire needs.'},
    {type:'num',c:'burn-three',q:'In the toy, the flame lasted 8 seconds in the small jar and 24 seconds in the big jar. How many seconds longer did the big jar’s flame last?',a:16,unit:'seconds',min:0,max:40,step:1,
      why:'24 take away 8 is 16. The big jar held more oxygen.',hint:'Take the short time away from the long time.'},
    {c:'burn-new',q:'A dry stick burns until there is just a pinch of ash. Where is the rest of the stick?',
      opts:[{t:'Nowhere: when stuff burns, it stops existing',m:'burn-gone'},{t:'In the ash, which is only wood that has melted',m:'burn-melt'},'In the air, as gases and a little smoke'],a:2,
      why:'Burning turned the wood into new stuff, and most of that is gas.',hint:'Remember the open cup on the balance.'},
    {c:'burn-new',q:'Some of a candle’s wax melts, and some of it burns. What is the difference?',
      opts:['The melted wax is still wax, but the burnt wax is not',{t:'There is none: both of them are just wax going runny',m:'burn-melt'},{t:'The melted wax is new stuff, but the burnt wax is not',m:'burn-melt'}],a:0,
      why:'Melting is a physical change. Burning is a chemical reaction that makes new stuff.',hint:'Which wax could you use to make another candle?'},
    {c:'burn-three',q:'A tall candle has just gone out inside a closed jar. What is true of the jar now?',
      opts:[{t:'It has no air or any other gas left in it',m:'burn-empty'},'It has too little oxygen left for a flame',{t:'Its tall candle has no fuel left in it',m:'burn-only'}],a:1,
      why:'The jar is still full of gases. There is just not enough oxygen among them for burning.',hint:'Look back at the wax and at the fresh air.'},
    {c:'burn-three',transfer:true,q:'The grown-ups stop putting wood on a camp fire, and sit and watch it. In the end it goes out by itself. Why?',
      opts:[{t:'It used up all the air above the camp',m:'burn-empty'},{t:'All of its wood melted into the ground',m:'burn-melt'},'Its fuel ran out, and a fire needs fuel'],a:2,
      why:'No more wood means no more fuel. One of the three things was missing.',hint:'Which of the three did the grown-ups stop giving it?'}
  ],
  more:[
    {type:'fill',c:'burn-three',q:'A fire needs three things: fuel, heat and ___.',bank:['oxygen','ash','smoke'],a:'oxygen',
      why:'Oxygen comes from the air. Ash and smoke are what a fire leaves behind.'},
    {c:'burn-three',q:'A grown-up turns a gas stove off, and the flame is gone at once. What has been taken away?',
      opts:[{t:'All of the air in the kitchen',m:'burn-empty'},'The fuel that fed the flame',{t:'Nothing: a flame needs no more',m:'burn-only'}],a:1,
      why:'Turning the knob stops the fuel. With no fuel there is no flame.'},
    {c:'burn-new',q:'A sheet of paper has burnt to ash. Can the ash be cooled and turned back into paper?',
      opts:[{t:'Yes, as ash is only paper that melted',m:'burn-melt'},{t:'No, as all of the paper stopped existing',m:'burn-gone'},'No, as burning made new stuff out of it'],a:2,
      why:'Burning is a chemical reaction with no easy way back. The rest of the paper went off as gases.'},
    {c:'burn-new',q:'A tall candle is short by the end of the evening, with no wax spilt. What has happened to the missing wax?',
      opts:['It burned, and turned into gases in the air',{t:'It stopped existing inside the hot flame',m:'burn-gone'},{t:'It melted, and it is hiding in the wick',m:'burn-melt'}],a:0,
      why:'Burning wax becomes carbon dioxide and water vapour, and they float away.'}
  ],
  recall:[
    {c:'cons-gas',q:'An open bowl of lemon juice and soda gets 4 g lighter while it fizzes. What were those 4 g?',
      opts:['The gas, which floated out of the bowl',{t:'Nothing real, as a gas weighs nothing',m:'cons-light'},{t:'Stuff that has stopped existing',m:'cons-lost'}],a:0,
      why:'A gas has mass too. When it leaves, the number goes down.',hint:'What leaves an open bowl when it fizzes?'},
    {type:'num',c:'cons-same',q:'A closed jar holds 60 g of one liquid and 25 g of another. They turn into something new. How many grams are in the jar now?',a:85,unit:'g',min:0,max:200,step:5,wrong:{'60':'cons-lost'},
      why:'60 and 25 make 85. Nothing got in and nothing got out.',hint:'Add up what went in.'},
    {c:'prop-job',q:'Kamal wants a handle for his hot soup ladle. Which material suits the job best?',
      opts:[{t:'Cloth: it stays cool, and that is all it needs',m:'prop-one'},'Wood: stiff, and it stays cool enough to hold',{t:'Steel: the strongest is best for any job',m:'prop-best'}],a:1,
      why:'A handle must be stiff, and it must not get too hot to hold. Wood does both. Steel carries the heat up to your hand.',hint:'What must a handle do when the soup is hot?'}
  ],
  gadget:{id:'candleJar',name:'Candle Jar',line:'On the screen only. The bigger the jar, the longer the flame lasts. It reminds you of three things: fuel, oxygen and heat.'},
  next:{beats:[
    {who:'narrator',scene:'ironGate',sky:'day',fx:'whoosh',say:'Morning. The gate is wet with dew, tiny drops of water from the night air. And there is a little more orange.'},
    {who:'rubab',face:'think',scene:'ironGate',sky:'day',say:'Clue five. All night long, two things touched the gate. Water and air.'},
    {who:'zayan',face:'worry',scene:'ironGate',sky:'day',say:'I have run out of suspects. This has never happened to me before breakfast.'},
    {who:'kamal',face:'think',scene:'ironGate',sky:'day',say:'Then there is one thing left to do. We ask the iron itself.'}
  ],teaser:'Coming next: Who Is the Orange Painter?'}
});
})();
