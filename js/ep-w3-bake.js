/* World 3 "Changes", chapter 3 (3.3): You Cannot Un-bake a Roti. Canvas toy: warm four things, then cool them again. */
(function(){
PL.word({id:'physical-change',w:'physical change',say:'FIZ-i-kul chaynj',room:'3.3',mean:'A change of shape, size or state, with the stuff still the same stuff.',ex:'Melting butter is a physical change: it is butter all along.',root:'“Physical” goes back to a Greek word for nature.',formal:'In a physical change, no new substance is made.'});

NEXT.concept({id:'bake-same',name:'Same stuff, new look',world:'w3',room:'3.3',sum:'In a physical change, such as melting, cutting or bending, the stuff is still the same stuff.',dinner:'What did we cut, melt or squash for this meal that is still the same stuff?',home:'With a grown-up, tear a sheet of old paper into small bits. Make two lists: what has changed, and what has not?'});
NEXT.concept({id:'bake-new',name:'Heat can make new stuff',world:'w3',room:'3.3',sum:'Heat can start a chemical reaction that makes new stuff, as in a roti, a boiled egg or a fired pot. Cooling does not bring the old stuff back.',dinner:'Which things here were changed for good by cooking?',home:'With a grown-up, put a slice of plain bread next to a slice of toast that has gone cold. Look, touch and smell. Find three differences. Not for tasting.'});

NEXT.misc({id:'bake-torn',c:'bake-same',kid:'Look at one crumb of a broken biscuit. It is still biscuit, only smaller.',parent:'Children may think that a thing cut or broken up has turned into new stuff.',talk:'Ask: if we grate a carrot, what are the little bits made of?'});
NEXT.misc({id:'bake-heat',c:'bake-same',kid:'It is easy to think heat always makes new stuff. Warm butter is runny, and it is still butter.',parent:'Children may think that all heating makes a new material. (Melted butter can set in layers, as its water and milk solids sink, but melting has made nothing new.)',talk:'Ask: when ice melts, what is it made of before and after?'});
NEXT.misc({id:'bake-cool',c:'bake-new',kid:'Cooling brings back melted butter. A cooked egg stays cooked, however cold it gets.',parent:'Children often think that cooling will undo anything heat has done.',talk:'Ask: what would a boiled egg be like after a night in the fridge?'});
NEXT.misc({id:'bake-dry',c:'bake-new',kid:'Drying is only part of it. Put a roti in water, and you get a soggy roti, not dough.',parent:'Children may think baking or firing only dries a thing out, so water would bring it back.',talk:'Ask: why does a flower pot not turn back to mud in the rain?'});

var BUT='<rect x="22" y="38" width="56" height="30" rx="4" fill="#ffe27a" stroke="#c9962a" stroke-width="4"/><path d="M22 48 H78" stroke="#c9962a" stroke-width="2.4"/>';
var ICON_BUT='<svg viewBox="0 0 100 100"><ellipse cx="50" cy="74" rx="40" ry="10" fill="#dbe6ee"/>'+BUT+'</svg>';
var ICON_ALL='<svg viewBox="0 0 100 100"><g transform="translate(-4 -14) scale(.62)">'+BUT+'</g><circle cx="74" cy="28" r="17" fill="#f3e6c8" stroke="#b5803c" stroke-width="4"/><ellipse cx="50" cy="74" rx="30" ry="17" fill="#fff" stroke="#b9c9d6" stroke-width="4"/><circle cx="50" cy="73" r="9" fill="#ffb52e"/></svg>';
var ICON_NONE='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#fff6dc" stroke="#c0392b" stroke-width="7"/><path d="M26 74 L74 26" stroke="#c0392b" stroke-width="7"/></svg>';

NEXT.episode({
  id:'w3-bake',title:'You Cannot Un-bake a Roti',world:'w3',room:'3.3',age:'8+',
  scene:'potteryYard',guest:'sajawal',
  concepts:['bake-same','bake-new'],words:['physical-change'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'The pottery yard is hot and dusty. Sajawal hums to a row of brown bowls. Behind him stands a big brick oven with its iron door shut.'},
    {who:'sajawal',face:'happy',say:'This is my kiln, an oven for pots. I am the only one who touches that door. Dry brown clay goes in, and hard orange pots come out.'},
    {who:'zayan',face:'smug',say:'There! It breathed on your gate and baked it orange. Case closed! And look, I came in the right gloves.'},
    {who:'rubab',face:'think',say:'The gate is thirty steps away. But let us find out what heat can do before I give you a mark.'},
    {who:'boondi',face:'think',say:'I smell dough, butter and an egg. They are in Kamal’s lunch bag. I only looked. Meh-heh!'},
    {who:'kamal',face:'happy',say:'Then we ask the lunch! Dough for a roti, a round flat bread. I do the warming, and you do the watching.'},
    {who:'narrator',say:'Chipku has found the best seat in the yard: the wet rim of the clay bucket.'},
    {who:'kamal',face:'think',say:'We warm each thing, and then we cool it again. Which will come back as it was, and which will not?'}
  ],
  predict:{q:'Butter, dough and an egg are warmed and then cooled. Which comes back as it was before?',c:'bake-new',truth:'butter',opts:[
    {k:'all',label:'All three of them',icon:ICON_ALL,m:'bake-cool'},
    {k:'none',label:'Not one of them',icon:ICON_NONE,m:'bake-heat'},
    {k:'butter',label:'The butter, no others',icon:ICON_BUT}]},
  toyTip:'Choose a thing, press Warm it, then Cool it. Try the butter and at least one other. On the screen, Kamal and Sajawal do the hot work.',
  toy:function(api){
    var S=api.state,LEN=2.2,T=[
      {n:'butter',now:['solid butter','runny butter','solid butter again'],w:'in a warm pan',res:'came back',say:'Solid butter again. It came back!'},
      {n:'dough',now:['soft dough','a hot roti','a cool roti'],w:'on a hot pan',res:'stays a roti',say:'Cool, and still a roti. It is not dough again.'},
      {n:'egg',now:['a runny egg','a set egg','a cold set egg'],w:'in a hot pan',res:'stays set',say:'Cold, and still set. It is not runny again.'},
      {n:'clay',now:['a soft clay bowl','a hard, hot pot','a hard, cool pot'],w:'dried, then in the kiln',res:'stays hard',say:'Cool, and still a hard pot. It is not soft clay again.'}];
    S.k=0;S.stage=0;S.t=0;S.rec={};S.clock=0;
    function fresh(){S.stage=0;S.t=0;}
    api.stepper('Thing',1,4,1,function(v){S.k=v-1;fresh();});
    api.button('Warm it ▶',function(){
      if(S.t>0){api.say('Let it finish first.');return;}
      if(S.stage===1){api.say('It has been warmed already. Now cool it.');return;}
      if(S.stage===2)fresh();
      S.t=LEN;S.go=1;
      if(window.SFX&&SFX.whoosh)SFX.whoosh();
    },'go big');
    api.button('Cool it',function(){
      if(S.t>0){api.say('Let it finish first.');return;}
      if(S.stage===0){api.say('Warm it first.');return;}
      if(S.stage===2){api.say('It is cool already. Choose another thing.');return;}
      S.t=LEN;S.go=2;
      if(window.SFX&&SFX.swish)SFX.swish();
    });
    api.button('Start again',function(){fresh();api.say('A fresh piece. The list keeps what you have found.');});
    api.onTick(function(dt){
      S.clock+=dt;
      if(S.t<=0)return;
      S.t-=dt;
      if(S.t>0)return;
      S.t=0;S.stage=S.go;
      if(window.SFX&&SFX.ding)SFX.ding();
      if(S.stage===1){api.say('Now it is '+T[S.k].now[1]+'. Cool it, and see.');return;}
      S.rec[S.k]=true;
      var n=0,i;for(i=1;i<4;i++)if(S.rec[i])n++;
      api.say(T[S.k].say+(!S.rec[0]?' Try the butter too.':n===0?' Now try another thing.':''));
      if(S.rec[0]&&n)api.ran({back:1,stay:n});
    });
    function mix(a,b,q){function h(s,i){return parseInt(s.substr(i,2),16);}var r=[1,3,5].map(function(i){return Math.round(h(a,i)+(h(b,i)-h(a,i))*q);});return 'rgb('+r.join(',')+')';}
    function oval(x,y,rx,ry,f,s,w){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=f;ctx.fill();if(s){ctx.strokeStyle=s;ctx.lineWidth=w||3;ctx.stroke();}}
    /* q = how far the change has gone (0 = as it began, 1 = fully warmed) */
    function pic(k,q){
      var x=122,b=238,i;
      if(k===0){
        var h=54-42*q,w=74+52*q;
        rr2(x-w/2,b-h,w,h,q>.6?6:5);ctx.fillStyle=mix('#ffe27a','#ffd24a',q);ctx.fill();ctx.strokeStyle='#c9962a';ctx.lineWidth=3;ctx.stroke();
        if(q<.4){line2(x-w/2+3,b-h+16,x+w/2-3,b-h+16,'#c9962a',2);}
        else line2(x-w/2+16,b-h/2,x+w/2-20,b-h/2,'#fff6cf',3);
      }else if(k===1){
        oval(x,b-28+20*q,32+34*q,28-19*q,mix('#f6ecd2','#f0d49a',q),'#b5803c',3);
        if(q>.4){ctx.globalAlpha=clamp((q-.4)*2,0,1);for(i=0;i<6;i++)oval(x-44+i*17,b-8+((i%2)?3:-3),6,2.4,'#8a5530');ctx.globalAlpha=1;}
      }else if(k===2){
        oval(x,b-8,64,15,mix('#dfe9dc','#ffffff',q),mix('#a9bda6','#9fb6c6',q),3);
        oval(x,b-12-3*q,19,11,'#ffb52e','#d98a1a',2.5);
        if(q<.5)line2(x-46,b-10,x-28,b-13,'#ffffff',2.5);
      }else{
        ctx.beginPath();ctx.moveTo(x-46-4*(1-q),b-56+5*(1-q));ctx.quadraticCurveTo(x-42,b,x-20,b);ctx.lineTo(x+20,b);ctx.quadraticCurveTo(x+42,b,x+46+4*(1-q),b-56+5*(1-q));ctx.closePath();
        ctx.fillStyle=mix('#a98a72','#dd7f4a',q);ctx.fill();ctx.strokeStyle=mix('#6f5642','#a8532a',q);ctx.lineWidth=3.5;ctx.stroke();
        oval(x,b-56+5*(1-q),46+4*(1-q),9,mix('#8a6d57','#b8622f',q),mix('#6f5642','#a8532a',q),3);
      }
    }
    api.onDraw(function(){
      var i,t=T[S.k],p=S.t>0?1-S.t/LEN:0,warming=S.t>0&&S.go===1,cooling=S.t>0&&S.go===2,q=0,b=238,y;
      if(S.stage===1||S.stage===2)q=1;
      if(warming)q=p;
      if(cooling)q=S.k===0?1-p:1;
      if(S.stage===2&&S.t<=0)q=S.k===0?0:1;
      ctx.fillStyle='#fbeed0';ctx.fillRect(0,0,520,340);
      txt('Thing: '+t.n,12,28,20,'#17395c','left');
      txt(warming?'Warming...':cooling?'Cooling...':'Now: '+t.now[S.stage],12,54,18,'#8a5530','left');
      var hot=warming||(S.stage===1&&!cooling);
      if(S.k===3&&warming){
        /* the kiln, door shut */
        rr2(38,92,168,160,18);ctx.fillStyle='#b8663f';ctx.fill();ctx.strokeStyle='#7f4228';ctx.lineWidth=4;ctx.stroke();
        for(i=0;i<5;i++)line2(42,118+i*28,202,118+i*28,'#8f4d2e',2);
        rr2(66,134,112,118,30);ctx.fillStyle='#ffb64d';ctx.fill();rr2(73,142,98,110,26);ctx.fillStyle='#4d545e';ctx.fill();
        txt('door shut',122,204,17,'#ffffff','center');
      }else pic(S.k,q);
      /* what it stands on */
      if(S.k===3&&hot){line2(30,b+16,214,b+16,'#7f4228',10);}
      else if(hot){line2(40,b+12,204,b+12,'#4d545e',12);line2(204,b+12,234,b+2,'#4d545e',9);}
      else {line2(30,b+12,214,b+12,cooling||S.stage===2?'#7fb0cc':'#a8683a',10);}
      if(hot&&S.k!==3)for(i=0;i<4;i++){y=b+28+3*Math.sin(S.clock*6+i);ctx.strokeStyle='#e2574c';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(66+i*36,y+12);ctx.quadraticCurveTo(60+i*36,y+4,66+i*36,y-3);ctx.stroke();}
      txt(warming?t.w:hot?(S.k===0?'warm':'hot'):cooling||S.stage===2?'on a cool shelf':'not warmed yet',122,308,17,'#17395c','center');
      /* the list */
      panel(250,44,262,238,'#fffdf6','#e3c99a');
      txt('Warmed, then cooled:',264,74,18,'#8a5530','left');
      for(i=0;i<4;i++){
        y=114+i*42;
        if(i===S.k){rr2(258,y-24,246,34,8);ctx.fillStyle='#fdf0cf';ctx.fill();ctx.strokeStyle='#e0a82a';ctx.lineWidth=2.5;ctx.stroke();}
        txt(T[i].n,266,y,19,'#17395c','left');
        txt(S.rec[i]?T[i].res:'?',496,y,18,S.rec[i]?(i===0?'#1d6f66':'#b8322a'):'#b9a98a','right');
      }
      txt('Grown-ups do the hot work.',508,316,17,'#46647f','right','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='butter'?'You said the butter would come back, and no others. Kamaal! ':E.pred==='all'?'You said all three would come back. Cooling brought back the butter, but not the others. ':'You said not one would come back. The butter did. ';
      return a+'Warm butter is runny butter. Cool it, and it is solid butter again.';}},
    {who:'kamal',face:'happy',say:'When a thing changes shape or state but stays the same stuff, that is a {{physical-change|physical change}}. Melting is one. So are cutting and bending.'},
    {who:'kamal',face:'think',say:'The dough, the egg and the clay did more. In each one, heat started a {{chemical-reaction|chemical reaction}}, and new stuff was made. Cooling cannot undo that.'},
    {who:'sajawal',face:'happy',say:'Dry clay falls back into mud if you drop it in water. A fired pot does not. I talk to both. The pot is a better listener.'},
    {who:'zayan',face:'smug',say:'So nobody can un-bake a roti. But I can un-stack these pots. Watch.'},
    {who:'rubab',face:'smug',say:'And nobody can un-break a pot. Three out of ten. Step back, please. Now, the kiln. Was it hot last week?'},
    {who:'sajawal',face:'think',say:'Cold, all week long. And still there was more orange on the gate.'},
    {who:'rubab',face:'think',say:'Clue three. The gate changes without any heat. Write that down. I am writing that down.'}
  ],
  why:[
    {q:'But WHY does the butter come back?',a:'The warmth only made it runny. It was butter all the time. Butter melts at a little over 30 °C, so a hot day can do it.'},
    {q:'How hot is a kiln?',a:'About 1,000 °C, and one firing takes many hours. The screen is much faster! Water boils at just 100 °C. So the door stays shut, and nobody but Sajawal goes near it.'},
    {q:'Why does a roti get brown spots?',a:'Where the dough was hottest, its outside turned into new brown stuff with a new smell. That is a chemical reaction as well.'},
    {q:'Does heat always make new stuff?',a:'No. Heat melts ice and butter, and they are still water and butter. To find out, cool the thing and look at what you have.'}
  ],
  turn:[
    {type:'teach',c:'bake-new',q:'Boondi says: “Zayan told me a boiled egg goes runny again if you cool it for long enough.” What do you tell her?',
      opts:[{t:'He is right, as cooling undoes any heating',m:'bake-cool'},'A cooked egg stays set, however cold it gets',{t:'He is right, but you need to add water too',m:'bake-dry'}],a:1,
      why:'Cooking turned the runny egg into new, set stuff. Cooling gives you a cold boiled egg.',hint:'Think of a boiled egg from the fridge. Is it runny?'},
    {type:'fill',c:'bake-same',q:'Butter melts, and it is still butter. That is a ___ change.',
      bank:['physical',{t:'chemical',m:'bake-heat'},'weekly'],a:'physical',uses:['physical-change'],
      why:'No new stuff was made, so the change is physical.',hint:'Was any new stuff made?'},
    {c:'bake-same',q:'Kamal chops a carrot into tiny cubes. Has he made new stuff?',
      opts:[{t:'Yes, as cutting turns it into new stuff',m:'bake-torn'},{t:'Yes, as it can never be whole again',m:'bake-torn'},'No, every little cube is still carrot'],a:2,
      why:'The pieces are smaller, but they are made of the same stuff.',hint:'What is one little cube made of?'},
    {c:'bake-new',q:'Rain falls on two clay bowls. One has only been dried in the sun. The other was fired in a kiln. What happens?',
      opts:['The dried one turns to mud, and the fired one stays hard',{t:'Both turn to mud, as firing is only a way of drying',m:'bake-dry'},{t:'Both turn to mud, as the fired one has cooled down again',m:'bake-cool'}],a:0,
      why:'Drying can be undone with water. Firing made new stuff that does not go back to mud.',hint:'Which bowl has been through a chemical reaction?'},
    {c:'bake-new',q:'Which of these makes new stuff?',
      opts:[{t:'Warming honey until it runs',m:'bake-heat'},'Baking batter into a cake',{t:'Tearing paper into strips',m:'bake-torn'}],a:1,
      why:'Runny honey is still honey, and torn paper is still paper. Cake is not batter any more.',hint:'Which one could never go back?'},
    {type:'num',c:'bake-new',q:'In a kitchen: chocolate melts, cheese is grated, nuts are crushed, an egg is fried, a cake is baked. In how many of the five is new stuff made?',a:2,unit:'changes',min:0,max:5,step:1,wrong:{'3':'bake-heat','4':'bake-torn'},
      why:'The fried egg and the cake are new stuff. Runny chocolate is still chocolate. Grated cheese and crushed nuts are only smaller.',hint:'For each one, ask: is it still the same stuff?'},
    {c:'bake-same',transfer:true,q:'A candle maker melts old wax ends together and lets the wax set in a mould, a hollow shape. What are the new candles made of?',
      opts:['The same wax as before, in a new shape',{t:'New stuff, as heat always makes new stuff',m:'bake-heat'},{t:'New stuff, as the old ends were broken up',m:'bake-torn'}],a:0,
      why:'Melting and setting are physical changes. The wax was wax all along.',hint:'Did the wax burn, or did it only melt?'}
  ],
  more:[
    {c:'bake-same',q:'A clay pot falls and breaks into ten bits. What are the bits made of?',
      opts:[{t:'New stuff, as the pot has stopped being a pot',m:'bake-torn'},'Hard fired clay, just as the whole pot was',{t:'Dried mud, as firing did no more than dry it',m:'bake-dry'}],a:1,
      why:'Breaking changes the shape and size. The stuff stays the same.'},
    {type:'fill',c:'bake-same',q:'Ice cream melts in the sun. It has a new look, but it is still the same ___.',bank:['shape','stuff','temperature'],a:'stuff',
      why:'Melting is a physical change, so nothing new is made.'},
    {c:'bake-new',q:'A roti has gone dry and hard. Kamal drops it into water. What will he get?',
      opts:[{t:'Fresh dough, as water puts back what dried up',m:'bake-dry'},{t:'Fresh dough, as long as the water is cold',m:'bake-cool'},'A soggy roti, as baking has no easy way back'],a:2,
      why:'Baking did more than dry the dough. It made new stuff.'},
    {c:'bake-new',q:'Bread in a toaster turns brown and smells different. What has happened to the outside of the bread?',
      opts:['A reaction has made new brown stuff there',{t:'It has dried out, and that is all',m:'bake-dry'},{t:'It is hot, so cooling will undo the brown',m:'bake-cool'}],a:0,
      why:'A new colour and a new smell are both clues to a chemical reaction.'}
  ],
  recall:[
    {c:'fizz-new',q:'Kamal stirs baking soda into plain cool water. There is no froth. What could he add to get one?',
      opts:[{t:'More soda, as it brings more air with it',m:'fizz-air'},{t:'Salt, as any two things you mix will react',m:'fizz-mix'},'Vinegar, as it reacts with soda to make a gas'],a:2,
      why:'Vinegar and baking soda have a chemical reaction. The new gas is carbon dioxide.',hint:'Which one would make something new?'},
    {c:'fizz-clue',q:'A little pump blows bubbles through a fish tank. Is new stuff being made in the water?',
      opts:['No, the pump just pushes air into the water',{t:'Yes, as bubbles are proof of new stuff',m:'fizz-proof'},{t:'Yes, as the water in the tank is boiling',m:'fizz-boil'}],a:0,
      why:'Bubbles are only a clue. These are air from the room.',hint:'Where did the gas come from?'},
    {c:'melt-own',q:'An ice cube melts in Kamal’s hand. A steel key in his other hand does not. Why?',
      opts:[{t:'The key is not icy, and just icy things melt',m:'melt-icy'},'Ice and steel melt at different temperatures',{t:'All things melt together, so he must wait',m:'melt-same'}],a:1,
      why:'Each stuff has its own melting point. The melting point of steel is far above the warmth of a hand.',hint:'Does every stuff melt at the same temperature?'}
  ],
  gadget:{id:'ovenWindow',name:'Oven Window',line:'Look in, hands off. It shows what heat is doing, and what will never be dough again.'},
  next:{beats:[
    {who:'narrator',scene:'ironGate',fx:'thud',say:'They walk back past the gate. Something crunches under Sajawal’s shoe.'},
    {who:'sajawal',face:'worry',say:'Orange flakes, under the gate. It is falling to bits.'},
    {who:'zayan',face:'wow',say:'A metal thief! Somebody is stealing the gate, one crumb at a time!'}
  ],teaser:'Coming next: Nothing Goes Missing'}
});
})();
