/* World 1 "What Things Are", chapter 5 (1.5): Somewhere Cold. Canvas toy: four little bowls in a warm or cool box. */
(function(){
PL.word({id:'melting',w:'melting',say:'MEL-ting',room:'1.5',mean:'When a solid gets warm enough and turns into a liquid. It is still the same stuff.',ex:'The ice cube on the plate was melting into water.',root:'From an old English word for turning soft and runny.',formal:'Melting is the change of state from solid to liquid.'});
PL.word({id:'freezing',w:'freezing',say:'FREE-zing',room:'1.5',mean:'When a liquid cools enough and turns into a solid. It is still the same stuff.',ex:'Freezing turns the water in the tray into ice cubes.',root:'From an old English word for turning to ice.',formal:'Freezing is the change of state from liquid to solid.'});
PL.word({id:'melting-point',w:'melting point',say:'MEL-ting point',room:'1.5',mean:'The temperature at which a solid melts. Temperature means how warm or cold something is.',ex:'The melting point of ice is 0 °C.',root:'Melting, plus point, meaning one exact mark on a scale.',formal:'The melting point is the temperature at which a solid turns into a liquid.'});

NEXT.concept({id:'melt-change',name:'Melting and freezing',world:'w1',room:'1.5',sum:'Melting turns a solid into a liquid and freezing turns it back. It is the same substance, meaning the same kind of stuff, all along.',dinner:'What have you seen go runny and then turn solid again?',home:'With a grown-up, put some water in a plastic tub in the freezer. Look later, then leave it out and look again.'});
NEXT.concept({id:'melt-own',name:'Each stuff has its own melting point',world:'w1',room:'1.5',sum:'Each substance, meaning each kind of stuff, melts at its own temperature. Ice melts at 0 °C, chocolate at about 34 °C and candle wax at about 60 °C.',dinner:'Why might chocolate go soft on a hot day, when a candle stays hard?',home:'With a grown-up, put an ice cube, some butter and a piece of chocolate on a plate in the sun. Which goes first? No stove.'});

NEXT.misc({id:'melt-new',c:'melt-change',kid:'It is easy to think a runny thing is new stuff. Cool it again and you get the same stuff back as a solid.',parent:'Children often think melting makes a different substance.',talk:'Ask: if we freeze this puddle again, what will we get?'});
NEXT.misc({id:'melt-dissolve',c:'melt-change',kid:'Melting needs no water at all. A chocolate square goes runny from warmth alone.',parent:'Children often mix up melting with dissolving.',talk:'Ask: did we add anything, or did we only warm it?'});
NEXT.misc({id:'melt-same',c:'melt-own',kid:'Watch the bowls as the box warms. Ice goes runny first, while chocolate and candle wax are still solid.',parent:'Children may think everything melts at one temperature.',talk:'Ask: which would go soft first on a sunny windowsill, ice or chocolate?'});
NEXT.misc({id:'melt-icy',c:'melt-own',kid:'Lots of people link freezing with ice. Candle wax turns solid again while it is still very warm.',parent:'Children often think freezing only happens in icy cold.',talk:'Ask: when a candle drip turns hard, was the room icy?'});

var TEMPS=[-10,10,25,40,70];
var BOWLS=[
  {id:'ice',name:'ice',mp:0,x:108,y:6},
  {id:'choc',name:'chocolate',mp:34,x:314,y:6},
  {id:'wax',name:'candle wax',mp:60,x:108,y:159},
  {id:'glass',name:'glass bead',mp:9999,x:314,y:159}
];
var ICON_OWN='<svg viewBox="0 0 100 100"><ellipse cx="22" cy="68" rx="17" ry="7" fill="#8fd0f5"/><rect x="42" y="52" width="18" height="18" rx="3" fill="#8a5530"/><rect x="72" y="44" width="16" height="28" rx="3" fill="#f2d28a"/></svg>';
var ICON_SAME='<svg viewBox="0 0 100 100"><ellipse cx="22" cy="68" rx="17" ry="7" fill="#8fd0f5"/><ellipse cx="50" cy="68" rx="17" ry="7" fill="#8a5530"/><ellipse cx="79" cy="68" rx="17" ry="7" fill="#f2d28a"/></svg>';

NEXT.episode({
  id:'w1-melt',title:'Somewhere Cold',world:'w1',room:'1.5',age:'8+',
  scene:'sherbetHouse',guest:'pervaiz',
  concepts:['melt-change','melt-own'],words:['melting','freezing','melting-point'],
  hook:[
    {who:'pervaiz',face:'happy',say:'You kept it somewhere cold, yes?'},
    {who:'kamal',face:'worry',say:'Somewhere OLD, friend. The old pantry. We locked the door, and now the tray is empty.'},
    {who:'pervaiz',face:'wow',say:'COLD! I said COLD!'},
    {who:'narrator',fx:'thud',scene:'pantry',say:'The pantry wall is shared with the big stove. The thermometer, which shows how warm a place is, reads 25 °C.'},
    {who:'pervaiz',face:'worry',say:'My bird was carved from ice. Clear, hard, smooth ice. I left it packed in sawdust, the tiny crumbs of cut wood.'},
    {who:'boondi',face:'smug',say:'My nose came away wet. It was cold too! Meh-heh!'},
    {who:'zayan',face:'wow',say:'The kettle did it! It puffed warm clouds and stole the bird. Kettle, you are under arrest!'},
    {who:'kamal',face:'think',say:'Let us ask the stuff itself. Put ice, chocolate, candle wax and a glass bead in a warm box. Will they all go runny together?'}
  ],
  predict:{q:'Ice, chocolate and candle wax go into a warm box. They will...',c:'melt-own',truth:'own',opts:[
    {k:'own',label:'melt one after another',icon:ICON_OWN},
    {k:'same',label:'melt all together',icon:ICON_SAME,m:'melt-same'}]},
  toyTip:'Choose a temperature, which means how warm or cold, then press Go to it. Warm the box, then cool it again.',
  toy:function(api){
    var S=api.state;
    S.i=2;S.T=-10;S.target=-10;S.liq={};S.ever={};S.p={ice:0,choc:0,wax:0,glass:0};S.told=0;
    function count(o){var n=0,k;for(k in o)if(o[k])n++;return n;}
    api.stepper('Temperature',1,5,3,function(v){S.i=v-1;});
    api.button('Go to it ▶',function(){
      if(S.target===TEMPS[S.i]){api.say('The box is already at '+S.target+' °C. Change the Temperature first.');return;}
      S.target=TEMPS[S.i];if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.onTick(function(dt){
      if(S.T<S.target)S.T=Math.min(S.target,S.T+50*dt);
      else if(S.T>S.target)S.T=Math.max(S.target,S.T-50*dt);
      BOWLS.forEach(function(b){
        var now=S.T>=b.mp,was=!!S.liq[b.id];
        if(now!==was){
          S.liq[b.id]=now;
          if(now){S.ever[b.id]=true;api.say('The '+b.name+' has melted. It is a liquid now.'+(count(S.ever)>=2&&!S.told?' Next, cool the box and watch.':''));}
          else{
            api.say('The '+b.name+' is solid again. Same stuff!');
            var n=count(S.ever);if(n>=2&&n>S.told){S.told=n;api.ran({liquids:n});}
          }
        }
        var goal=now?1:0;
        if(S.p[b.id]<goal)S.p[b.id]=Math.min(goal,S.p[b.id]+dt*1.4);
        else if(S.p[b.id]>goal)S.p[b.id]=Math.max(goal,S.p[b.id]-dt*1.4);
      });
    });
    function yOf(t){return 270-(t+10)*2.6;}
    function deg(t){return Math.round(t)+' °C';}
    function thing(b,cx,base){
      var p=S.p[b.id],h=1-p;
      if(b.id==='glass'){circ(cx,base-14,13,'#bfe6ff','#4f86a8',3);circ(cx-5,base-19,3,'#fff');return;}
      var col={ice:['#d6f0fc','#5b9fc9','#8fd0f5'],choc:['#8a5530','#5a3418','#7a4524'],wax:['#f6e3a8','#b8933a','#f0d27a']}[b.id];
      if(p>.02){ctx.fillStyle=col[2];ctx.beginPath();ctx.ellipse(cx,base-7,18+32*p,4+6*p,0,0,7);ctx.fill();ctx.strokeStyle=col[1];ctx.lineWidth=2;ctx.stroke();}
      if(h>.02){
        var w=b.id==='wax'?30:36,ht=(b.id==='wax'?40:32)*h;
        ctx.fillStyle=col[0];rr2(cx-w/2,base-8-ht,w,ht,Math.min(6,ht/2));ctx.fill();ctx.strokeStyle=col[1];ctx.lineWidth=2.5;ctx.stroke();
        if(b.id==='choc'&&h>.6){line2(cx,base-8-ht,cx,base-8,col[1],2);line2(cx-w/2,base-8-ht/2,cx+w/2,base-8-ht/2,col[1],2);}
        if(b.id==='ice'&&h>.6)line2(cx-10,base-14,cx-10,base-2-ht,'#fff',3);
      }
    }
    api.onDraw(function(){
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      /* thermometer */
      panel(6,6,94,304,'#fffdf6','#cfe0ee');
      rr2(28,48,16,236,8);ctx.fillStyle='#e6e1d6';ctx.fill();
      ctx.fillStyle='#e2574c';ctx.fillRect(31,yOf(S.T),10,280-yOf(S.T));
      circ(36,288,13,'#e2574c');
      txt('°C',36,32,17,'#17395c','center');
      [0,34,60].forEach(function(t){line2(44,yOf(t),56,yOf(t),'#17395c',3);txt(String(t),62,yOf(t)+6,17,'#17395c','left','700');});
      /* the four bowls */
      BOWLS.forEach(function(b){
        var cx=b.x+99,liq=!!S.liq[b.id];
        panel(b.x,b.y,198,150,'#fffdf6',liq?'#e07a1f':'#cfe0ee');
        txt(b.name,cx,b.y+22,17,'#17395c','center');
        var base=b.y+78;
        ctx.fillStyle='#c9d2da';ctx.beginPath();ctx.moveTo(cx-60,base-10);ctx.quadraticCurveTo(cx,base+24,cx+60,base-10);ctx.closePath();ctx.fill();
        thing(b,cx,base);
        txt(liq?'liquid':'solid',cx,b.y+104,18,liq?'#b8520a':'#17395c','center','800');
        if(liq&&b.id==='ice'){txt('water, still',cx,b.y+123,17,'#46647f','center','700');txt('the same stuff',cx,b.y+142,17,'#46647f','center','700');}
        if(liq&&b.id==='choc')txt('still chocolate',cx,b.y+126,17,'#46647f','center','700');
        if(liq&&b.id==='wax')txt('still wax',cx,b.y+126,17,'#46647f','center','700');
      });
      txt('Box now: '+deg(S.T),8,332,17,'#17395c','left','800');
      txt('Dial: '+deg(TEMPS[S.i]),210,332,17,'#46647f','left','700');
      txt('Liquids: '+count(S.liq),512,332,17,'#17395c','right','800');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){var n=(E.last&&E.last.liquids)||2;return (E.pred==='own'?'You said one after another, and so it went. ':'You said all together, but each one waited for its own turn. ')+'You saw '+n+' bowls melt. Ice went runny first.';}},
    {who:'kamal',face:'happy',say:'{{melting}} is when a solid turns into a liquid. Cool it enough and it turns solid again: that is {{freezing}}. It is the same stuff all along.'},
    {who:'rubab',face:'think',say:'Each stuff has its own {{melting-point|melting point}}. Ice: 0 °C. Chocolate: about 34 °C. Candle wax: about 60 °C. I am writing that down.'},
    {who:'kamal',face:'think',say:'Runny candle wax turns solid at about 60 °C, which is still very warm. We say it sets, but it is freezing.'},
    {who:'boondi',face:'wow',say:'Glass bead stayed solid! Glass goes soft only when it is far hotter than any kitchen oven. Meh-heh!'},
    {who:'rubab',face:'think',say:'Ice melts at 0 °C. The pantry was 25 °C. So in there, our bird melted.'},
    {who:'pervaiz',face:'think',say:'The sawdust kept my bird cold on the cart. It slows the warmth on its way in.'},
    {who:'zayan',face:'wow',say:'And my oven gloves kept the cold away from my fingers! So I never felt that it was ice!'},
    {who:'rubab',face:'smug',say:'Noticing: one out of ten. Gloves: ten out of ten.'}
  ],
  why:[
    {q:'But WHY did ice go first?',a:'Ice has the lowest melting point of the four. A box at 10 °C is already warm enough for ice, but not for chocolate or wax.'},
    {q:'Is the water from the bird still the bird?',a:'It is still the same stuff, water. But a liquid does not keep a shape, so the beak and wings are gone.'},
    {q:'Why does chocolate go runny in my mouth?',a:'Your mouth is about 37 °C. That is a little warmer than the melting point of chocolate, which is about 34 °C.'}
  ],
  turn:[
    {type:'teach',c:'melt-change',q:'Boondi says: “The chocolate melted, so now it is a different stuff. Meh-heh!” What do you tell her?',
      opts:[{t:'Yes, the warmth has made it into new stuff',m:'melt-new'},'No, it is still chocolate, only it is runny now',{t:'Yes, it mixed with water, so it went runny',m:'melt-dissolve'}],a:1,
      why:'Melting changes a solid into a liquid. The stuff stays chocolate.',hint:'Think what you would get if the runny chocolate cooled down again.'},
    {type:'fill',c:'melt-own',q:'The temperature at which a stuff melts is called its ___.',bank:['property','melting point','freezing'],a:'melting point',
      why:'Each stuff has its own melting point.',uses:['melting-point'],hint:'It is a mark on the thermometer where a solid turns runny.'},
    {type:'num',c:'melt-own',q:'Ice melts at 0 °C, chocolate at about 34 °C, candle wax at about 60 °C. A box warms to 50 °C. How many of the three have melted?',a:2,unit:'melted',min:0,max:5,step:1,wrong:{'3':'melt-same'},
      why:'50 °C is warmer than 0 and about 34, but not as warm as about 60. So the wax stays solid.',hint:'Compare 50 with each melting point, one at a time.'},
    {c:'melt-change',q:'An ice lolly melts in its mould. The mould goes back in the freezer. What will you find later?',
      opts:['The same lolly stuff, solid again',{t:'A new stuff, because melting changed it',m:'melt-new'},{t:'A liquid, as melting cannot be undone',m:'melt-new'}],a:0,
      why:'Freezing turns the liquid back into a solid. It is the same stuff.',hint:'Melting can run backwards. What is that called?'},
    {c:'melt-change',q:'You melt an ice cube. Then you stir sugar into tea. What is different?',
      opts:[{t:'Nothing: the ice and the sugar both melt',m:'melt-dissolve'},{t:'The ice and the sugar both turn into new stuff',m:'melt-new'},'Ice melts from warmth; sugar mixes into tea'],a:2,
      why:'Melting is one solid turning runny. Sugar in tea is spreading through a liquid, which is called dissolving.',hint:'How many kinds of stuff do you need for each one?'},
    {type:'num',c:'melt-own',hard:true,q:'The pantry is 25 °C. Chocolate melts at about 34 °C. How many degrees warmer must the pantry get to melt it?',a:9,unit:'degrees',min:0,max:30,step:1,
      why:'34 take away 25 is 9, so it needs about 9 degrees more.',hint:'Count up from 25 to 34.'},
    {c:'melt-change',transfer:true,q:'A chocolate bar goes runny in a parked car. In the cool evening, what has happened to it?',
      opts:[{t:'It is a different stuff because of the heat',m:'melt-new'},'It is solid again: same chocolate, new shape',{t:'It stays runny until ice is put on it',m:'melt-icy'},{t:'It has dissolved into the air in the car',m:'melt-dissolve'}],a:1,
      why:'Cooling turns the liquid chocolate back into a solid, in whatever shape it spread into.',hint:'A cool evening is below about 34 °C.'}
  ],
  more:[
    {c:'melt-change',q:'A lump of butter left in warm sunshine turns runny. What is the runny part?',
      opts:[{t:'A new stuff that is not butter at all',m:'melt-new'},{t:'Butter that has mixed with some water',m:'melt-dissolve'},'Butter, which is now a liquid'],a:2,
      why:'Melting turns solid butter into liquid butter.'},
    {type:'fill',c:'melt-change',q:'When a liquid cools and turns into a solid, we call it ___.',bank:['melting','freezing','dissolving'],a:'freezing',
      why:'Freezing is a liquid turning into a solid.'},
    {c:'melt-own',q:'A warm box is at 45 °C. Inside are some chocolate and some candle wax. Which has melted?',
      opts:['The chocolate, but not the candle wax',{t:'Both, since all stuff melts at one point',m:'melt-same'},'The candle wax, but not the chocolate'],a:0,
      why:'45 °C is above about 34 °C and below about 60 °C.'},
    {c:'melt-own',q:'A drip of runny candle wax lands in a room at 25 °C. What happens to it?',
      opts:[{t:'It stays runny until it touches some ice',m:'melt-icy'},'It turns solid, though the room is not icy',{t:'It waits for 0 °C to set, just like water',m:'melt-same'}],a:1,
      why:'Candle wax sets at about 60 °C, so a 25 °C room is cool enough.'}
  ],
  recall:[
    {c:'gas-room',q:'You push an empty plastic bottle, mouth down, into a bath. Hardly any water goes in. Why?',
      opts:[{t:'The sides of the bottle keep water out',m:'gas-wall'},'Air is inside, and air takes up its space',{t:'It is empty, so nothing can get into it',m:'gas-empty'}],a:1,
      why:'The bottle is full of air. Water can get in only when air gets out.',hint:'Is an empty bottle really empty?'},
    {c:'state-three',q:'Thick custard slowly takes the shape of its bowl. What is it?',
      opts:[{t:'A solid: liquids are thin and watery',m:'state-runny'},{t:'A gas, because it spreads into the bowl'},'A liquid, even though it is thick'],a:2,
      why:'It flows and takes the shape of the bowl, so it is a liquid.',hint:'Think about whether it flows.'},
    {c:'stuff-swap',q:'A shop sells buckets. Can two buckets be made of different materials?',
      opts:['Yes, one can be plastic and one metal',{t:'No, each object has just one material',m:'stuff-one'},{t:'No, bucket is the name of a material',m:'stuff-same'}],a:0,
      why:'One kind of object can be made from different materials.',hint:'Bucket is the object. What is it made of?'}
  ],
  gadget:{id:'meltThermo',name:'Melting Thermometer',line:'It shows how warm things are, so you can tell what will go runny. Zayan has tried it on his hat.'},
  next:{beats:[
    {who:'zayan',face:'happy',say:'So melted things are the same stuff in a new state. And each kind of stuff has its own melting point!'},
    {who:'pervaiz',face:'think',say:'Next time I shall knit muffs, those warm woolly covers, for my whole handcart. Or cold ones. I must think.'},
    {who:'zayan',face:'worry',say:'If it melted, there should be a puddle. The tray was dry!'},
    {who:'narrator',scene:'pantry',say:'Chipku the gecko has not moved from the window all week.'}
  ],teaser:'Coming next: The Crying Window'}
});
})();
