/* World 1 "What Things Are", chapter 2 (1.2): The Paper Umbrella. Canvas toy: the test bench (5 materials, 3 tests and an umbrella). */
(function(){
PL.word({id:'property',w:'property',say:'PROP-er-tee',room:'1.2',mean:'What a material is like, such as hard, bendy or clear. It does not mean a house or land here.',ex:'Being clear is a property of window glass.',root:'From a Latin word that means “one’s own”.',formal:'A property is a feature of a material that can be observed or measured.'});
PL.word({id:'waterproof',w:'waterproof',say:'WAW-ter-proof',room:'1.2',mean:'Not letting water through.',ex:'My rain boots are waterproof, so my socks stay dry.',root:'From “water” and “proof”, which here means able to stand against.',formal:'A waterproof material does not let water pass through it.'});

NEXT.concept({id:'prop-test',name:'Properties and tests',world:'w1',room:'1.2',sum:'A property is what a material is like, and a test finds it out.',dinner:'How could we test whether a tea towel or a plastic tub soaks up more water?',home:'With a grown-up, drip water on a leaf, a tissue and a plastic bag, and see which are waterproof.'});
NEXT.concept({id:'prop-job',name:'The right material for the job',world:'w1',room:'1.2',sum:'Choose the material whose properties fit the job.',dinner:'Why are windows not made of wood?',home:'With a grown-up, pick three kitchen things and say which properties make their materials good for the job.'});

NEXT.misc({id:'prop-guess',c:'prop-test',kid:'At first it can seem that looks tell you enough. Try a test: drip water on it and watch.',parent:'Children often decide how a material will behave from its appearance.',talk:'Ask: how could we check that?'});
NEXT.misc({id:'prop-price',c:'prop-test',kid:'A price or an owner tells you about buying and belonging. A property tells what the material itself is like.',parent:'Children may list price or ownership as features of a material.',talk:'Ask: would that change if someone else owned it?'});
NEXT.misc({id:'prop-best',c:'prop-job',kid:'Picture a steel pillow. It is very strong, and no good for sleeping. The job decides what is best.',parent:'Children often believe the strongest material suits every job.',talk:'Ask: what does this object need to do?'});
NEXT.misc({id:'prop-one',c:'prop-job',kid:'It is easy to stop at one good property. A job may need two or three, so check them all.',parent:'Children often choose a material for a single good feature and overlook the rest.',talk:'Ask: what else does it need to do?'});

var MATS=[
  {n:'paper',drip:'soaks in',bend:'bends',lamp:'a little light',umb:'goes soggy',fill:'#fffaf0',edge:'#8d8672'},
  {n:'glass',drip:'runs off',bend:'does not bend',lamp:'clear',umb:'cannot fold',fill:'rgba(190,230,248,.55)',edge:'#4f93b8'},
  {n:'rubber sheet',drip:'runs off',bend:'bends',lamp:'no light',umb:'keeps you dry',fill:'#3f4752',edge:'#20262e'},
  {n:'steel sheet',drip:'runs off',bend:'does not bend',lamp:'no light',umb:'heavy, cannot fold',fill:'#b9c4cd',edge:'#5a6773'},
  {n:'clear plastic sheet',drip:'runs off',bend:'bends',lamp:'clear',umb:'keeps you dry, and you can see out',fill:'rgba(210,240,235,.45)',edge:'#2a9d8f'}
];
var TESTS=[['drip','Drip water'],['bend','Bend it'],['lamp','Shine a lamp'],['umb','Umbrella']];

NEXT.episode({
  id:'w1-props',title:'The Paper Umbrella',world:'w1',room:'1.2',age:'8+',
  scene:'sherbetHouse',
  concepts:['prop-test','prop-job'],words:['property','waterproof'],
  hook:[
    {who:'narrator',fx:'swish',say:'Drizzle, which is very light rain, patters on the striped cloth roof of the Sherbet House.'},
    {who:'zayan',face:'cheer',holds:{zayan:'paperUmbrella'},say:'Behold my paper umbrella! I made it myself. It is light, it is round, and no drop will get past it!'},
    {who:'narrator',fx:'thud',say:'The paper sags. Soon Zayan is wearing it like a soggy hat.'},
    {who:'boondi',face:'think',say:'I watched the drops. They did not slide off. They went in. Meh-heh!'},
    {who:'rubab',face:'smug',say:'As an umbrella, one out of ten. As a hat, three.'},
    {who:'rubab',face:'think',say:'Back to the bird. I asked everyone who saw it, and I have their list: clear, hard, smooth.'},
    {who:'zayan',face:'wow',say:'Clear means glass! So a magpie took it. In stories, those black and white birds steal shiny things.'},
    {who:'kamal',face:'happy',say:'Let us ask the stuff itself. First, poor Zayan needs a better umbrella. Which material will keep the rain off?'}
  ],
  predict:{q:'Of these three, which will make the best umbrella?',c:'prop-job',truth:'rubber',opts:[
    {k:'paper',label:'Paper: it is light',m:'prop-one',icon:'<svg viewBox="0 0 100 100"><path d="M24 18 H66 L78 30 V82 H24Z" fill="#fffaf0" stroke="#8d8672" stroke-width="4"/><path d="M34 42 H66 M34 56 H66 M34 70 H54" stroke="#b8b09a" stroke-width="3"/></svg>'},
    {k:'rubber',label:'Rubber sheet',icon:'<svg viewBox="0 0 100 100"><path d="M16 30 Q50 14 84 30 L80 74 Q50 60 20 74Z" fill="#3f4752" stroke="#20262e" stroke-width="4"/></svg>'},
    {k:'steel',label:'Steel: it is strongest',m:'prop-best',icon:'<svg viewBox="0 0 100 100"><rect x="18" y="24" width="64" height="52" rx="4" fill="#b9c4cd" stroke="#5a6773" stroke-width="4"/><path d="M28 66 L60 34 M48 68 L72 44" stroke="#f4f8fb" stroke-width="6"/></svg>'}]},
  toyTip:'Pick a material, then try all three tests. Test two materials, and make umbrellas too.',
  toy:function(api){
    var S=api.state;
    S.m=1;S.res={};S.act=null;S.t=9;S.done=false;S.full=0;
    api.stepper('Material',1,5,1,function(v){S.m=v;S.act=null;S.t=9;});
    function count(){return MATS.filter(function(M,i){var r=S.res[i];return r&&r.drip&&r.bend&&r.lamp;}).length;}
    function run(k){
      var i=S.m-1;if(!S.res[i])S.res[i]={};S.res[i][k]=true;S.act=k;S.t=0;
      if(window.SFX){if(k==='drip'&&SFX.pop)SFX.pop();else if(SFX.swish)SFX.swish();}
      S.full=count();
      if(S.full>=2&&!S.done){S.done=true;api.ran({tested:S.full});api.say('Two materials have had all three tests. Now you can compare them!');}
    }
    api.button('Drip water',function(){run('drip');},'go');
    api.button('Bend it gently',function(){run('bend');},'go');
    api.button('Shine a lamp',function(){run('lamp');},'go');
    api.button('Make an umbrella',function(){run('umb');});
    api.onTick(function(dt){S.t+=dt;});

    function sheet(M,i,bend){
      /* a flat sheet seen a little from the side; bend lifts its middle down */
      var d=bend*34;
      ctx.beginPath();ctx.moveTo(80,92);ctx.quadraticCurveTo(200,92+d*2,320,92);ctx.lineTo(320,114);ctx.quadraticCurveTo(200,114+d*2,80,114);ctx.closePath();
      ctx.fillStyle=M.fill;ctx.fill();ctx.strokeStyle=M.edge;ctx.lineWidth=3;ctx.stroke();
      if(i===3){line2(110,112,134,96,'#f4f8fb',5);line2(250,112,274,96,'#f4f8fb',5);}
      if(i===1||i===4){line2(100,98,150,98,'#fff',4);}
    }
    function umbrella(M,i,t){
      var k=clamp(t/1.2,0,1),sag=i===0?k*38:0,cx=270;
      /* the person */
      circ(cx,112,15,'#f2c9a0','#8a5530',2);
      rr2(cx-17,128,34,36,8);ctx.fillStyle='#2a9d8f';ctx.fill();
      line2(cx+22,62+sag,cx+22,142,'#6b4426',5);
      ctx.beginPath();ctx.moveTo(cx-78,80+sag);ctx.quadraticCurveTo(cx,-2+sag*1.9,cx+78,80+sag);ctx.quadraticCurveTo(cx,56+sag*1.6,cx-78,80+sag);ctx.closePath();
      ctx.fillStyle=M.fill;ctx.fill();ctx.strokeStyle=M.edge;ctx.lineWidth=3;ctx.stroke();
      for(var j=0;j<9;j++){
        var x=cx-92+j*23,y=42+((S.t*90+j*31)%60);
        if(Math.abs(x-cx)<70&&i!==0&&y>36)continue;
        line2(x,y,x-2,y+9,'#3a86c8',3);
      }
      if(i===0){for(j=0;j<3;j++)line2(cx-20+j*20,100+((S.t*50+j*9)%22),cx-20+j*20,108+((S.t*50+j*9)%22),'#3a86c8',3);}
      if(i===3){txt('heavy!',cx-86,150,20,'#b8322a','center','800');}
      if(i===4){circ(cx-5,108,2.4,'#17395c');circ(cx+6,108,2.4,'#17395c');}
    }
    api.onDraw(function(){
      ctx.fillStyle='#eaf4ff';ctx.fillRect(0,0,520,340);
      var i=S.m-1,M=MATS[i],r=S.res[i]||{},a=S.act,t=S.t,j;
      panel(8,8,504,176,'#fffdf6','#cfe0ee');
      txt(M.n.charAt(0).toUpperCase()+M.n.slice(1),22,34,19,'#17395c','left','800');
      txt('All 3 tests: '+S.full+' of 5',498,34,17,'#46647f','right','700');
      if(a==='umb'){umbrella(M,i,t);}
      else if(a==='lamp'){
        /* lamp on the left, the sheet standing up, a star card behind it */
        circ(92,110,18,'#ffd23f','#c98a22',3);line2(92,128,92,160,'#6b7480',6);
        ctx.fillStyle='rgba(255,214,70,.55)';ctx.beginPath();ctx.moveTo(108,104);ctx.lineTo(236,66);ctx.lineTo(236,164);ctx.lineTo(108,116);ctx.fill();
        if(M.lamp!=='no light'){ctx.fillStyle=M.lamp==='clear'?'rgba(255,214,70,.55)':'rgba(255,214,70,.2)';ctx.beginPath();ctx.moveTo(252,66);ctx.lineTo(340,48);ctx.lineTo(340,174);ctx.lineTo(252,164);ctx.fill();}
        panel(342,66,66,92,M.lamp==='clear'?'#fff3b0':(M.lamp==='no light'?'#8a8f99':'#f3ead0'),'#8a5530');
        if(M.lamp!=='no light'){txt('★',375,126,40,M.lamp==='clear'?'#e2574c':'#c9a77a','center','800');}
        rr2(234,56,20,114,4);ctx.fillStyle=M.fill;ctx.fill();ctx.strokeStyle=M.edge;ctx.lineWidth=3;ctx.stroke();
        txt(M.lamp==='no light'?'dark behind':(M.lamp==='clear'?'bright behind':'dim behind'),498,176,17,'#46647f','right','700');
      }
      else{
        var bk=a==='bend'&&M.bend==='bends'?Math.sin(clamp(t/1.6,0,1)*Math.PI/2):0;
        sheet(M,i,bk);
        if(a==='bend'){
          arrow(200,48,200,86+bk*30,'#e2574c',5);
          if(M.bend==='does not bend')txt('It stays flat',200,150,18,'#b8322a','center','800');
          else txt('It curves',200,172,18,'#b8322a','center','800');
        }
        if(a==='drip'){
          if(M.drip==='soaks in'){
            var w=clamp((t-.5)/1.4,0,1);
            if(t<.6){dot(200,44+t*78,8,'#3a86c8');}
            else{ctx.fillStyle='rgba(58,134,200,.55)';ctx.beginPath();ctx.ellipse(200,103,8+w*46,10,0,0,Math.PI*2);ctx.fill();
              for(j=0;j<3;j++)if(w>.6)dot(175+j*25,122+((t*30+j*7)%18),4,'#3a86c8');}
            txt('a wet patch grows',200,170,17,'#1d5c8c','center','800');
          }else{
            var u=clamp((t-.6)/1.2,0,1);
            if(t<.6){dot(200,44+t*78,8,'#3a86c8');}
            else if(u<1){dot(200+u*124,87,8,'#3a86c8');}
            else{dot(332,120,7,'#3a86c8');dot(338,146,5,'#3a86c8');}
            txt('the drop slides away',200,170,17,'#1d5c8c','center','800');
          }
        }
        if(!a){txt('Choose a test',200,156,17,'#46647f','center','700');}
      }
      panel(8,192,504,140,'#fffdf6','#c9a77a');
      for(j=0;j<4;j++){
        var y=220+j*33,k=TESTS[j][0];
        txt(TESTS[j][1]+':',22,y,17,'#46647f','left','700');
        txt(r[k]?M[k]:'...',150,y,17,'#17395c','left','800');
      }
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){return (E.pred==='rubber'?'You said rubber sheet. Yes, it is the best of those three: it bends and keeps you dry. ':(E.pred==='steel'?'You said steel. It keeps water off, but it is heavy and cannot fold. Of those three, rubber sheet is best. ':'You said paper. It is light, but water soaks in. Of those three, rubber sheet is best. '))+'The bench had one more good one: clear plastic. You can even see out.';}},
    {who:'kamal',face:'cheer',say:'Kamaal! What a material is like is called a {{property}}. A test is how you find it out.'},
    {who:'kamal',face:'happy',say:'A material that does not let water through is {{waterproof}}. An umbrella needs that, and it must be light and fold too.'},
    {who:'rubab',face:'think',say:'Two materials were clear and let water run off: glass and clear plastic. So “clear” does not prove glass.'},
    {who:'zayan',face:'worry',say:'Then my glass idea is as soggy as my umbrella.'},
    {who:'boondi',face:'smug',say:'I have something to say. I poked the bird with my nose on Saturday, and my nose came away wet. Meh-heh!'},
    {who:'zayan',face:'smug',say:'Goats’ noses are wet. That is what noses do.'},
    {who:'narrator',say:'Nobody writes it down. Rubab does, very small.'}
  ],
  why:[
    {q:'But WHY test, when I can just look?',a:'Two things can look alike and behave in different ways. A test shows what the material really does.'},
    {q:'Why not steel, if it is so strong?',a:'Strong is one property. An umbrella also has to be light enough to carry, and able to fold.'},
    {q:'Can steel ever bend?',a:'Yes. Thin steel can bend, and so can a paper clip. Our bench used a thick, stiff sheet and a gentle push.'},
    {q:'Is the price a property?',a:'No. A property is about how the material itself behaves. A price is chosen by the seller.'}
  ],
  turn:[
    {type:'teach',c:'prop-job',q:'Boondi says: “Steel is the strongest, so make the umbrella from steel. Meh-heh!” What do you tell her?',opts:[{t:'Yes, the strongest stuff suits every job',m:'prop-best'},{t:'Yes, strong is the one thing it needs to be',m:'prop-one'},'A steel umbrella is heavy and cannot fold'],a:2,why:'The job needs more than strength. An umbrella must be light, fold up and keep rain off.',hint:'Think about holding it, and closing it.'},
    {type:'fill',c:'prop-test',q:'Zayan jumps in a puddle and his socks stay dry. The word for boots that keep water out is ___.',bank:['waterproof',{t:'smooth',m:'prop-guess'},'clear'],a:'waterproof',why:'Water does not get through them, so they are waterproof.',uses:['waterproof'],hint:'Which word is about keeping water out?'},
    {c:'prop-job',q:'A window must let you see out on a rainy day. Which two properties does it need?',opts:[{t:'Waterproof and bendy',m:'prop-one'},'Clear and waterproof',{t:'Strong, and nothing else',m:'prop-best'}],a:1,why:'It must be clear so you can see, and waterproof so the rain stays out.',hint:'One is for your eyes and one is for the rain.'},
    {c:'prop-test',q:'Kamal buys a new cloth. How can you find out if it lets water in?',opts:['Drip water on it and watch',{t:'Look to see if it is shiny',m:'prop-guess'},{t:'Ask what it cost in the shop',m:'prop-price'}],a:0,why:'A test shows what the material does with water.',hint:'What did the test bench do?'},
    {c:'prop-test',q:'Which of these is a property of steel?',opts:[{t:'It costs a lot',m:'prop-price'},{t:'It belongs to Chacha Kamal',m:'prop-price'},'It does not bend easily'],a:2,why:'Not bending easily tells you what steel is like. A price or an owner does not.',uses:['property'],hint:'Which one stays true in any shop, with any owner?'},
    {c:'prop-job',hard:true,q:'A rain hood needs a little window. It must bend, be clear and keep rain out. Which material fits?',opts:[{t:'A flat pane of window glass',m:'prop-one'},'A sheet of clear plastic',{t:'Black rubber sheet',m:'prop-one'}],a:1,why:'Clear plastic passes all three. Glass does not bend, and the rubber sheet lets no light through.',hint:'Check each material against all three needs.'},
    {c:'prop-job',transfer:true,q:'You need a lunch box that will sit in your school bag. Which choice and reason are best?',opts:['Tough plastic: light and holds juice',{t:'Paper: it is light, and that is enough',m:'prop-one'},{t:'Card: it looks strong, so no test needed',m:'prop-guess'}],a:0,why:'The box must be light and tough, and must not let juice through.',hint:'What happens to the box in a bag, next to your books?'}
  ],
  more:[
    {c:'prop-test',q:'Rubab wants to know if a ribbon is stretchy. What should she do?',opts:['Pull it gently and watch what it does',{t:'Look at its colour and take a guess',m:'prop-guess'},{t:'Find out who owns it and ask the price',m:'prop-price'}],a:0,why:'A gentle pull is a test, and it shows what the ribbon does.'},
    {c:'prop-test',q:'Zayan has a cotton towel. Which sentence tells a property of the cotton?',opts:[{t:'It was a gift',m:'prop-price'},'It soaks up water',{t:'It was cheap at the market',m:'prop-price'}],a:1,why:'Soaking up water is something the material itself does.'},
    {c:'prop-job',q:'A pet’s water bowl must not leak and must stand up by itself. Which is best?',opts:[{t:'Paper: it is light, which is enough',m:'prop-one'},'Steel: water stays in, and it holds up',{t:'Cloth: the strongest kind will do it',m:'prop-best'}],a:1,why:'Steel is waterproof and keeps its shape, so it fits both needs.'},
    {c:'prop-job',q:'A curtain must block bright light and be easy to pull open. Which is best?',opts:[{t:'Steel sheet, as the strongest is best',m:'prop-best'},{t:'Clear plastic, as bending is all it needs',m:'prop-one'},'Thick cloth that no light gets through'],a:2,why:'A curtain has to stop light and also bend, and thick cloth does both.'}
  ],
  recall:[
    {c:'stuff-material',q:'A bench in the park is made of stone. Which word names its material?',opts:['Stone',{t:'Bench',m:'stuff-same'},{t:'Cloth',m:'stuff-cloth'}],a:0,why:'The bench is the object. Stone is the stuff it is made of.',hint:'Which word finishes “made of ...”?'},
    {c:'stuff-swap',q:'Zayan says every key must be made of steel. Is he right?',opts:[{t:'Yes, a key has one material',m:'stuff-one'},{t:'Yes, key is just another word for steel',m:'stuff-same'},'No, a key can be made of other stuff'],a:2,why:'One kind of object can be made from different materials.',hint:'Could a toy key be plastic?'},
    {c:'stuff-material',q:'A box looks like wood from across the room. Are you sure of its material?',opts:[{t:'Yes: wood colour means wood',m:'stuff-look'},'Not yet: a look can fool you',{t:'Yes: its material is called box',m:'stuff-same'}],a:1,why:'Paint or plastic can look like wood, so one look is not proof.',hint:'Could something else be made to look like that?'}
  ],
  gadget:{id:'propertyTester',name:'Property Tester',line:'Drip, bend and shine. Rubab has already tested her own pencil. It does not bend.'},
  next:{beats:[
    {who:'zayan',face:'happy',say:'Test what a material is like, then choose the one that fits the job. My next umbrella will not be a hat.'},
    {who:'narrator',say:'Through the pantry door, you can see Chipku on the window. Zayan slips in to look for magpie feathers.'},
    {who:'rubab',face:'think',say:'The list so far: clear, hard, smooth. And, very small, wet nose.'},
    {who:'zayan',face:'wow',say:'There is a mark on the tray!'}
  ],teaser:'Coming next: The Ring on the Tray'}
});
})();
