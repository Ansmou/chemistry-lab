/* World 1 "What Things Are", chapter 1 (1.1): The Bird Made of What? Canvas toy: the making bench (4 objects x 5 materials). */
(function(){
PL.word({id:'object',w:'object',say:'OB-jikt',room:'1.1',mean:'A thing you can name, such as a cup, a spoon or a boat.',ex:'The object on the tray was a bird.',root:'From a Latin word for something put in front of you.',formal:'An object is a single thing with its own shape.'});
PL.word({id:'material',w:'material',say:'muh-TEER-ee-ul',room:'1.1',mean:'The stuff a thing is made of, such as wood, steel, clay or water.',ex:'The material of this spoon is steel.',root:'From a Latin word for stuff, such as timber used for building.',formal:'A material is the substance, or mix of substances, that an object is made from.'});

NEXT.concept({id:'stuff-material',name:'Object and material',world:'w1',room:'1.1',sum:'An object is a thing. A material is the stuff it is made of.',dinner:'Pick something on the table. What is the object, and what is the material?',home:'With a grown-up, find three kitchen spoons made of different materials. Name the object and the material for each.'});
NEXT.concept({id:'stuff-swap',name:'Many materials, many objects',world:'w1',room:'1.1',sum:'One kind of object can be made from different materials, and one material can make many objects.',dinner:'How many things in this room are made of wood?',home:'With a grown-up, walk round one room and find two chairs, bowls or bags made of different materials.'});

NEXT.misc({id:'stuff-same',c:'stuff-material',kid:'A cup is an object. Clay is the material it can be made of.',parent:'Children often give the name of a thing when asked what it is made of.',talk:'Ask: what is it, and then, what is it made of?'});
NEXT.misc({id:'stuff-cloth',c:'stuff-material',kid:'It is easy to think material means cloth. In science it means any stuff, such as wood or water.',parent:'In everyday speech "material" often means fabric, so children may think it means only that.',talk:'Ask: is a steel spoon made of a material too?'});
NEXT.misc({id:'stuff-look',c:'stuff-material',kid:'Hold up two clear beads, one glass and one plastic. They can look alike, so one look is not proof.',parent:'Children often name a material from a single glance.',talk:'Ask: what else could look just like that?'});
NEXT.misc({id:'stuff-one',c:'stuff-swap',kid:'Many people first picture one material for each thing. Yet a cup can be clay, steel, paper or glass.',parent:'Children may think each kind of object has only one possible material.',talk:'Ask: could we make this from something else?'});

var OBJ=['cup','spoon','boat','bird'];
var MAT=['clay','steel','wood','paper','glass'];
var FILL={clay:'#c9704a',steel:'#b9c4cd',wood:'#b57b45',paper:'#fffaf0',glass:'rgba(190,230,248,.6)'};
var EDGE={clay:'#8a4528',steel:'#5a6773',wood:'#6b4426',paper:'#8d8672',glass:'#4f93b8'};

/* the outline of each object, centred at 0,0, about 100 wide */
function outline(o){
  ctx.beginPath();
  if(o==='cup'){ctx.moveTo(-30,-30);ctx.lineTo(30,-30);ctx.lineTo(22,34);ctx.lineTo(-22,34);ctx.closePath();}
  else if(o==='spoon'){ctx.ellipse(-24,0,24,18,0,0,Math.PI*2);ctx.moveTo(-2,-6);ctx.lineTo(48,-6);ctx.lineTo(48,6);ctx.lineTo(-2,6);ctx.closePath();}
  else if(o==='boat'){ctx.moveTo(-50,6);ctx.lineTo(50,6);ctx.lineTo(30,34);ctx.lineTo(-30,34);ctx.closePath();ctx.moveTo(-4,-36);ctx.lineTo(30,0);ctx.lineTo(-4,0);ctx.closePath();}
  else{ctx.moveTo(-48,-6);ctx.lineTo(-26,4);ctx.quadraticCurveTo(-20,-20,4,-18);ctx.quadraticCurveTo(10,-40,30,-30);ctx.quadraticCurveTo(40,-24,38,-14);ctx.lineTo(52,-8);ctx.lineTo(38,-2);ctx.quadraticCurveTo(36,32,0,34);ctx.quadraticCurveTo(-30,34,-30,14);ctx.closePath();}
}
function thing(o,m,cx,cy,s){
  ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
  if(o==='cup'){ctx.strokeStyle=EDGE[m];ctx.lineWidth=9;ctx.beginPath();ctx.arc(29,-4,16,-1.5,1.6);ctx.stroke();}
  outline(o);ctx.fillStyle=FILL[m];ctx.fill();
  ctx.save();outline(o);ctx.clip();
  var i;
  if(m==='clay'){for(i=0;i<46;i++)dot(-50+(i*37%101),-38+(i*23%73),2.4,'#8a4528');}
  else if(m==='steel'){for(i=-60;i<70;i+=34){line2(i,40,i+44,-42,'#f4f8fb',7);line2(i+12,40,i+56,-42,'#8a97a3',2);}}
  else if(m==='wood'){ctx.strokeStyle='#6b4426';ctx.lineWidth=2;for(i=-34;i<40;i+=11){ctx.beginPath();ctx.moveTo(-54,i);ctx.quadraticCurveTo(-20,i-8,6,i);ctx.quadraticCurveTo(30,i+8,54,i);ctx.stroke();}}
  else if(m==='paper'){line2(-50,-10,50,22,'#b8b09a',2);line2(-20,-40,6,40,'#b8b09a',2);line2(18,-40,44,30,'#d8d2c0',2);}
  else{line2(-18,-24,-24,20,'#fff',6);line2(-6,-20,-9,-4,'#fff',4);}
  ctx.restore();
  outline(o);ctx.strokeStyle=EDGE[m];ctx.lineWidth=m==='glass'?3.5:2.5;ctx.stroke();
  if(o==='bird')dot(24,-22,3,m==='glass'?'#2a5f7d':'#2b1d16');
  if(o==='spoon'){ctx.strokeStyle=EDGE[m];ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(-24,0,14,9,0,0,Math.PI*2);ctx.stroke();}
  ctx.restore();
}

NEXT.episode({
  id:'w1-stuff',title:'The Bird Made of What?',world:'w1',room:'1.1',age:'8+',
  serial:'The Case of the Vanishing Bird',opener:'A little clear bird. A locked room. An empty tray. Who took it?',
  scene:'lane',
  concepts:['stuff-material','stuff-swap'],words:['object','material'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Saturday morning in Colour Lane. A handcart squeaks to a stop at the Sherbet House. On it sits one small wooden box, packed with sawdust.'},
    {who:'pervaiz',face:'cheer',say:'My best carving! A little clear bird for the Spring Fair. My bus is leaving. Keep it somewhere ...old!'},
    {who:'narrator',say:'Pervaiz, who carves things, blows on his cold hands and runs. The kettle had whistled right over one of his words.'},
    {who:'kamal',face:'think',say:'Somewhere old? The old pantry, then. A pantry is a little room for storing food.'},
    {who:'narrator',say:'Zayan, in his best oven gloves, sets the bird on the wide copper tray. Chacha Kamal (Chacha means uncle) locks the door. Behind the wall, the big stove hums.'},
    {who:'narrator',scene:'pantry',fx:'thud',say:'Monday. The door is still locked, the window shut, the tray dry. The bird is gone. Chipku, the little gecko, sits on the window.'},
    {who:'zayan',face:'wow',say:'A burglar! A burglar with tiny hands, who squeezed under the door!'},
    {who:'rubab',face:'think',say:'Before we catch tiny hands, tell me exactly what is missing. I am writing that down.'},
    {who:'kamal',face:'happy',say:'A bird. But what was it made of? Come to the making bench, where one kind of thing can be made in many ways.'}
  ],
  predict:{q:'One cup is steel. One cup is clay. What is different?',c:'stuff-material',truth:'material',opts:[
    {k:'material',label:'The material',icon:'<svg viewBox="0 0 100 100"><path d="M10 34 H42 L38 74 H14Z" fill="#b9c4cd" stroke="#5a6773" stroke-width="3"/><path d="M58 34 H90 L86 74 H62Z" fill="#c9704a" stroke="#8a4528" stroke-width="3"/></svg>'},
    {k:'object',label:'The object',m:'stuff-same',icon:'<svg viewBox="0 0 100 100"><path d="M26 30 H66 L60 76 H32Z" fill="#fff" stroke="#46647f" stroke-width="4"/><path d="M65 40 q18 6 -3 20" fill="none" stroke="#46647f" stroke-width="4"/></svg>'}]},
  toyTip:'Choose an object and a material, then press Make it. Try one object in two materials.',
  toy:function(api){
    var S=api.state;
    S.o=1;S.m=2;S.shelf=[];S.seen={};S.n=0;S.t=9;S.done=false;S.same=false;
    api.stepper('Object',1,4,1,function(v){S.o=v;S.t=9;});
    api.stepper('Material',1,5,2,function(v){S.m=v;S.t=9;});
    api.button('Make it ▶',function(){
      var o=OBJ[S.o-1],m=MAT[S.m-1];
      S.shelf.push({o:o,m:m});if(S.shelf.length>6)S.shelf.shift();
      S.t=0;S.n++;S.seen[o+' '+m]=true;
      if(window.SFX&&SFX.pop)SFX.pop();
      var twoMat=MAT.filter(function(x){return S.seen[o+' '+x];}).length>1;
      var twoObj=OBJ.filter(function(x){return S.seen[x+' '+m];}).length>1;
      var msg=[];
      if(twoMat&&!S.done){msg.push('Same object, different material.');S.done=true;api.ran({made:S.n});}
      if(twoObj&&!S.same){msg.push('Same material, different object.');S.same=true;}
      if(msg.length)api.say(msg.join(' '));
    },'go big');
    api.button('Clear the shelf',function(){S.shelf=[];S.t=9;});
    api.onTick(function(dt){S.t+=dt;});
    api.onDraw(function(){
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      var o=OBJ[S.o-1],m=MAT[S.m-1];
      panel(8,8,504,142,'#fffdf6','#cfe0ee');
      txt('The making bench',22,34,17,'#46647f','left','700');
      txt('Object: '+o,22,78,21,'#17395c','left','800');
      txt('Material: '+m,22,112,21,'#17395c','left','800');
      var pop=S.t<.5?1+.22*Math.sin(S.t/.5*Math.PI):1;
      rr2(286,124,190,12,5);ctx.fillStyle='#8a5530';ctx.fill();
      thing(o,m,378,o==='spoon'?102:(o==='boat'?84:86),1.15*pop);
      for(var i=0;i<6;i++){
        var x=8+(i%2)*254,y=156+Math.floor(i/2)*61,it=S.shelf[i];
        panel(x,y,250,57,it?'#fffdf6':'rgba(255,253,246,.45)',it?'#c9a77a':'#e4d6b4');
        if(!it){txt(i===0&&!S.shelf.length?'The shelf is empty':'',x+14,y+35,17,'#8a7a5a','left','700');continue;}
        thing(it.o,it.m,x+40,y+29,.5);
        txt('Object: '+it.o,x+84,y+24,17,'#17395c','left','800');
        txt('Material: '+it.m,x+84,y+47,17,'#17395c','left','700');
      }
    });
  },
  reveal:[
    {who:'kamal',face:'happy',scene:'pantry',say:function(E){return (E.pred==='material'?'You said the material. Yes! ':'You said the object. Both are cups, so the object matches. ')+'The difference is the stuff: one cup is steel and one is clay.';}},
    {who:'kamal',face:'cheer',say:'Kamaal! That means wonderful. A thing you can name is an {{object}}. The stuff it is made of is its {{material}}.'},
    {who:'boondi',face:'smug',say:'I watched over the half door. Everyone said bird, bird, bird. Nobody asked what it was made of. Meh-heh!'},
    {who:'rubab',face:'think',say:'She is right. We described the object, and never the material. Nine out of ten for the goat.'},
    {who:'zayan',face:'wow',say:'I made a clear glass bird on the bench. It looks just like ours!'},
    {who:'kamal',face:'think',say:'It does look alike. But looks are not proof. Other materials can look clear too.'},
    {who:'zayan',face:'happy',say:'Then I shall make a paper boat for soup. A boat is the object, paper is the material, and lunch is ruined.'}
  ],
  why:[
    {q:'But WHY can one thing be made of so many materials?',a:'A cup has to hold a drink. Clay, steel and glass can all do that job, so all three can be cups.'},
    {q:'Is water a material too?',a:'Yes. Any stuff counts as a material, even a runny one like water.'},
    {q:'Can one material make different things?',a:'Yes. Wood can be a spoon, a boat or a door. The material is shared, and the objects differ.'}
  ],
  turn:[
    {type:'teach',c:'stuff-material',q:'Boondi asks: “If I say cup, have I told you what it is made of?” What do you tell her?',opts:[{t:'Yes. A cup is made of cup, like all cups',m:'stuff-same'},'No. Cup names the object, not what it is made of',{t:'Yes. One look at any cup tells you',m:'stuff-look'}],a:1,why:'Cup is the name of the object. Its material could be clay, steel, paper or glass.',hint:'Think of the steel cup and the clay cup.'},
    {type:'fill',c:'stuff-material',q:'A vase is an object. The clay it is shaped from is its ___.',bank:['material',{t:'object',m:'stuff-same'},{t:'cloth',m:'stuff-cloth'}],a:'material',why:'The material is the stuff a thing is made of.',uses:['material'],hint:'It is the word for the stuff.'},
    {c:'stuff-material',q:'Which list has only materials?',opts:[{t:'Cup, spoon, boat, bird',m:'stuff-same'},{t:'Shirt, scarf, sock, shawl',m:'stuff-cloth'},'Wood, steel, clay, glass'],a:2,why:'Wood, steel, clay and glass are stuff. The other lists name things.',hint:'Which words could finish “made of ...”?'},
    {c:'stuff-material',q:'Rubab finds a clear, shiny button in the lane. After one look, what can she be sure of?',opts:['It looks clear and shiny',{t:'It is made of glass',m:'stuff-look'},{t:'Its material is called button',m:'stuff-same'}],a:0,why:'A look tells you how it looks. It does not prove which material it is.',hint:'What did her eyes actually find out?'},
    {c:'stuff-swap',q:'Zayan says a chair has to be made of wood. Is he right?',opts:[{t:'Yes, every chair is a wooden thing',m:'stuff-one'},'No, steel or plastic will do',{t:'Yes, chair means a kind of wood',m:'stuff-same'}],a:1,why:'Chair is the object. Several materials can be used to make one.',hint:'Think of all the chairs you have sat on.'},
    {c:'stuff-swap',transfer:true,q:'A new playground has a steel slide and a plastic slide. Which sentence is right?',opts:[{t:'Only the steel one can truly be called a slide',m:'stuff-one'},{t:'They are two materials called slide',m:'stuff-same'},'Both are slides, made of two materials'],a:2,why:'Slide is the object. Steel and plastic are its two materials.',hint:'Which words name the thing, and which name the stuff?'}
  ],
  more:[
    {c:'stuff-material',q:'Rubab has a wooden ruler. What is its material?',opts:['Wood, the stuff in it',{t:'Ruler, its own name',m:'stuff-same'},{t:'None, as it is not cloth',m:'stuff-cloth'}],a:0,why:'The ruler is the object and wood is the material.'},
    {c:'stuff-material',q:'A shop sign looks like gold. Is looking enough to know its material?',opts:[{t:'Yes, anything with a gold shine must be gold',m:'stuff-look'},'No, paint or other stuff can look alike',{t:'Yes, its material is simply sign',m:'stuff-same'}],a:1,why:'Different materials can look alike, so a look is not proof.'},
    {c:'stuff-swap',type:'fill',q:'Some bags are cloth, some paper, some plastic. One kind of object can be made from different ___.',bank:['materials',{t:'names',m:'stuff-same'},'owners'],a:'materials',why:'A bag can be made from several materials and still be a bag.'},
    {c:'stuff-swap',q:'Uncle has some steel. Can a key and a bucket both be made from steel?',opts:['Yes, one material can make many objects',{t:'No, steel is used for just one object',m:'stuff-one'},{t:'No, only a key, as bucket is a material',m:'stuff-same'}],a:0,why:'The same material can be shaped into very different objects.'}
  ],
  recall:[
    {c:'stuff-material',type:'fill',q:'A kite is made of paper. The paper is the material and the kite is the ___.',bank:['object',{t:'stuff',m:'stuff-same'},{t:'cloth',m:'stuff-cloth'}],a:'object',why:'The kite is the thing you can name: the object.',hint:'It is the word for the thing itself.'},
    {c:'stuff-swap',q:'A shop sign says: “Every bucket is made of metal.” Is the sign right?',opts:[{t:'Yes, a bucket has one material',m:'stuff-one'},'No, a bucket can be plastic or wood',{t:'Yes, bucket is a word for metal',m:'stuff-same'}],a:1,why:'One kind of object can be made from different materials.',hint:'Have you seen a bucket that was not metal?'},
    {c:'stuff-material',q:'A new spoon shines like silver. How sure can you be of its material from one look?',opts:[{t:'Very sure, it must be real silver',m:'stuff-look'},{t:'Sure: its material is spoon',m:'stuff-same'},'Not sure, as looks can fool you'],a:2,why:'Steel can shine like silver too. A look is one clue, not proof.',hint:'Could another material shine like that?'}
  ],
  gadget:{id:'materialTag',name:'Material Tag',line:'A tag with two lines: object and material. Zayan has tied one to his own ear.'},
  next:{beats:[
    {who:'zayan',face:'happy',scene:'pantry',say:'A thing has a name, and it has a material. They are two different answers.'},
    {who:'narrator',say:'Kamal reaches for a jar. Its label is gone. In its place is one neat bite mark.'},
    {who:'kamal',face:'worry',say:'Sugar, or my onion and mint mix for sherbet, a sweet drink? I will not guess, and nobody will taste it.'},
    {who:'rubab',face:'think',say:'Object: one bird. Material: not known.'},
    {who:'zayan',face:'cheer',say:'It was clear, so it was glass. Case closed!'},
    {who:'kamal',face:'think',say:'Clear is one clue, Zayan. What else can we find out about a material?'}
  ],teaser:'Coming next: The Paper Umbrella'}
});
})();
