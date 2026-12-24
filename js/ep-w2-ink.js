/* World 2 "Mix and Unmix", chapter 7 (2.7), the finale: The Secret in the Black Ink. Canvas toy: two paper strips with water climbing them. */
(function(){
PL.word({id:'chromatography',w:'chromatography',say:'kroh-muh-TOG-ruh-fee',room:'2.7',mean:'A way to separate the colours in an ink. Water climbs paper and carries some colours further than others.',ex:'Chromatography showed three colours in one black ink.',root:'From Greek words for colour and writing.',formal:'Chromatography separates dissolved substances that travel different distances, for example up paper.'});
PL.word({id:'dye',w:'dye',say:'DIE',room:'2.7',mean:'A stuff that gives colour, to ink or cloth for example.',ex:'One black ink can hold a blue dye and a yellow dye.',root:'From an Old English word for a colour.',formal:'A dye is a coloured substance used to give colour, often dissolved in a liquid.'});

NEXT.concept({id:'ink-split',name:'One ink, many colours',world:'w2',room:'2.7',sum:'Many inks are mixtures of dyes. Water climbing paper carries each dye a different distance and separates them.',dinner:'Could one black pen have more than one colour inside it?',home:'With a grown-up, draw a pencil line on a strip of kitchen paper. Put a dot of washable black felt pen on the line. Stand the end in a little water in a plastic tumbler, with the dot above the water.'});
NEXT.concept({id:'ink-match',name:'Matching inks',world:'w2',room:'2.7',sum:'Inks that make the same pattern on the same paper match. One spot means one dye was found.',dinner:'Two pens look the same. How could you find out if their inks match?',home:'With a grown-up, make one kitchen paper strip for each of two washable felt pens of the same colour. Use a plastic tumbler of water and compare the patterns.'});

NEXT.misc({id:'ink-one',c:'ink-split',kid:'Let water climb through a dot of washable ink. Several colours can come out of that one dot.',parent:'Children often think black ink is one single colour.',talk:'Ask: what might be hiding inside this black dot?'});
NEXT.misc({id:'ink-new',c:'ink-split',kid:'The water carries colours; it does not make them. Those dyes were in the ink from the start.',parent:'Children may think the water creates the colours they see.',talk:'Ask: would clean water on clean paper make any colour?'});
NEXT.misc({id:'ink-look',c:'ink-match',kid:'It is easy to think two blacks must be the same. Their paper strips can still come out quite differently.',parent:'Children often think inks that look alike must be the same.',talk:'Ask: what could we do to check, instead of looking?'});
NEXT.misc({id:'ink-fail',c:'ink-match',kid:'At first it can seem that nothing happened. One spot is a result: one dye was found.',parent:'Children may think a test with one spot has not worked.',talk:'Ask: did the colour climb the paper? Then what did we learn?'});

/* pretend band heights in cm above the pencil line: [name, colour, height, pattern] */
var BLUE=['blue','#3d7fd6',8,'stripes'],PINK=['pink','#ee7fb2',5,'dots'],YELLOW=['yellow','#f4cd3c',3,'zigzag'];
var LABEL=[BLUE,PINK,YELLOW];
var PENS=[
  {who:'Kamal',bands:[['dark','#2b2b36',6,'solid']],match:false,say:'One dark band at 6 cm. The test worked: it found one dye. It does not match the label.'},
  {who:'Rozina',bands:[BLUE,['orange','#f28c2e',4,'checks']],match:false,say:'One band is the same, blue at 8 cm, but the rest are not. No match.'},
  {who:'Zayan',bands:LABEL,match:true,say:'Blue 8 cm, pink 5 cm, yellow 3 cm. Every band matches the label ink.'}
];
var ICON_MANY='<svg viewBox="0 0 100 100"><rect x="34" y="8" width="32" height="84" fill="#fffdf6" stroke="#8a7a60" stroke-width="3"/><rect x="36" y="20" width="28" height="12" fill="#3d7fd6"/><rect x="36" y="42" width="28" height="12" fill="#ee7fb2"/><rect x="36" y="64" width="28" height="12" fill="#f4cd3c"/></svg>';
var ICON_BLACK='<svg viewBox="0 0 100 100"><rect x="34" y="8" width="32" height="84" fill="#fffdf6" stroke="#8a7a60" stroke-width="3"/><rect x="44" y="24" width="12" height="54" rx="6" fill="#2b2b36"/></svg>';
var ICON_MADE='<svg viewBox="0 0 100 100"><path d="M50 14 C66 40 78 52 78 66 C78 82 66 92 50 92 C34 92 22 82 22 66 C22 52 34 40 50 14Z" fill="#7fc4ee" stroke="#2a6fa8" stroke-width="4"/><circle cx="40" cy="66" r="9" fill="#ee7fb2"/><circle cx="62" cy="70" r="9" fill="#f4cd3c"/></svg>';

/* one coloured band with its pattern, centred on y */
function band(b,x,y,w){
  ctx.save();
  ctx.beginPath();ctx.rect(x,y-9,w,18);ctx.fillStyle=b[1];ctx.fill();ctx.clip();
  var i;
  if(b[3]==='stripes'){for(i=-2;i<w/10+2;i++)line2(x+i*10,y+10,x+i*10+14,y-10,'#ffffff',3);}
  if(b[3]==='dots'){for(i=0;i<w/11;i++)dot(x+6+i*11,y+(i%2?4:-4),2.6,'#ffffff');}
  if(b[3]==='zigzag'){ctx.strokeStyle='#7a5200';ctx.lineWidth=2.5;ctx.beginPath();for(i=0;i<=w/8;i++){ctx.lineTo(x+i*8,y+(i%2?-5:5));}ctx.stroke();}
  if(b[3]==='checks'){ctx.fillStyle='#8a3f06';for(i=0;i<w/9;i++)ctx.fillRect(x+i*9,i%2?y:y-9,9,9);}
  ctx.restore();
}

NEXT.episode({
  id:'w2-ink',title:'The Secret in the Black Ink',world:'w2',room:'2.7',age:'8+',
  scene:'sherbetHouse',guest:'rozina',
  concepts:['ink-split','ink-match'],words:['chromatography','dye'],
  hook:[
    {who:'narrator',fx:'swish',say:'Back at Chacha Kamal’s Sherbet House, the wet label lies on the counter. Chacha means uncle. The black ink is still creeping outwards, edged with blue.'},
    {who:'boondi',face:'think',say:'I watched the drop. The ink was black, and now blue is sneaking out of it. Meh-heh!'},
    {who:'narrator',say:'Zayan has not named a suspect. That has never happened before. Chipku sits very still on the wall.'},
    {who:'zayan',face:'worry',say:'I will just stand here. Quietly. In my oven gloves.'},
    {who:'rubab',face:'think',say:'I am inspecting everything. Left glove: fluffy. Right glove: also fluffy. Next, every black pen in the shop. Even yours, Chacha.'},
    {who:'rozina',face:'smug',say:'Test mine too. It weighs eleven grams, and I say not one gram of it is guilty.'},
    {who:'kamal',face:'happy',say:'Let us ask the ink itself. Two paper strips will stand in water: one with label ink, one with ink from a pen.'},
    {who:'kamal',face:'think',say:'The water will climb the paper and pass through each black dot. What will we see, and which pen made the label?'}
  ],
  predict:{q:'Water climbs up through a dot of the label’s black ink. What will you see?',c:'ink-split',truth:'many',opts:[
    {k:'many',label:'Several colours from the ink',icon:ICON_MANY},
    {k:'black',label:'A longer black mark',icon:ICON_BLACK,m:'ink-one'},
    {k:'made',label:'Colours the water made',icon:ICON_MADE,m:'ink-new'}]},
  toyTip:'Choose a pen, then press Dip the papers. Test more than one pen and compare each strip with the label ink.',
  toy:function(api){
    var S=api.state;
    S.pen=0;S.t=0;S.run=false;S.done=false;S.tried={};
    function fresh(){S.t=0;S.run=false;S.done=false;}
    api.stepper('Pen',1,3,1,function(v){S.pen=v-1;fresh();});
    api.button('Dip the papers ▶',function(){
      if(S.run){api.say('Let the water finish climbing.');return;}
      S.t=0;S.run=true;S.done=false;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Start again',function(){fresh();api.say('Fresh paper strips. Your finished tests stay along the bottom.');});
    api.onTick(function(dt){
      if(!S.run)return;
      S.t+=dt;
      if(S.t<3)return;
      S.t=3;S.run=false;S.done=true;
      var p=PENS[S.pen];S.tried[S.pen]=true;
      if(window.SFX){var f=p.match?SFX.sparkle:SFX.ding;if(f)f();}
      api.say(p.who+'’s pen. '+p.say);
      var n=Object.keys(S.tried).length;
      if(S.tried[2]&&n>1)api.ran({tried:n,match:true});
    });
    function strip(x,bands,side,p){
      rr2(x,52,56,238,4);ctx.fillStyle='#fffdf6';ctx.fill();
      /* the bands move only once the wet edge has reached the pencil line (y 250), and stay below that edge */
      var front=268-208*p,rise=Math.max(0,(250-front)/190);
      if(p>0){ctx.fillStyle='#dcedfa';ctx.fillRect(x,front,56,290-front);line2(x,front,x+56,front,'#2a6fa8',2);}
      rr2(x,52,56,238,4);ctx.strokeStyle='#8a7a60';ctx.lineWidth=2;ctx.stroke();
      line2(x,250,x+56,250,'#6d6d72',2);
      if(rise<=0){dot(x+28,250,9,'#1c1c24');return;}
      bands.forEach(function(b){band(b,x+4,250-b[2]*20*rise,48);});
      if(rise<.3){ctx.globalAlpha=1-rise/.3;dot(x+28,250,9,'#1c1c24');ctx.globalAlpha=1;}
      if(S.done)bands.forEach(function(b){
        var y=250-b[2]*20;
        if(side<0){line2(x-6,y,x,y,'#17395c',2);txt(b[0]+' '+b[2]+' cm',x-10,y+6,18,'#17395c','right');}
        else{line2(x+56,y,x+62,y,'#17395c',2);txt(b[0]+' '+b[2]+' cm',x+66,y+6,18,'#17395c','left');}
      });
    }
    api.onDraw(function(){
      ctx.fillStyle='#f1e7cc';ctx.fillRect(0,0,520,340);
      var p=S.t/3,pen=PENS[S.pen];
      txt('pretend cm',510,22,17,'#8a5530','right','700');
      txt('label ink',176,42,18,'#17395c','center');
      txt(pen.who+'’s pen',342,42,18,'#17395c','center');
      strip(148,LABEL,-1,p);
      strip(314,pen.bands,1,p);
      ctx.fillStyle='rgba(95,169,220,.55)';ctx.fillRect(132,268,88,24);ctx.fillRect(298,268,88,24);
      line2(132,268,220,268,'#2a6fa8',2);line2(298,268,386,268,'#2a6fa8',2);
      txt('pencil line',259,256,17,'#46647f','center','700');
      txt('water',259,286,17,'#2a6fa8','center','700');
      PENS.forEach(function(q,i){
        var x=4+i*171,got=S.tried[i];
        panel(x,300,170,34,got?(q.match?'#e2f4dc':'#fffdf6'):'#eee6d2','#8a7a60');
        rr2(x+5,304,9,26,2);ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#8a7a60';ctx.lineWidth=1;ctx.stroke();
        if(got)q.bands.forEach(function(b){ctx.fillStyle=b[1];ctx.fillRect(x+5,328-b[2]*2.8,9,4);});
        txt(q.who+': '+(got?(q.match?'match':'no match'):'not yet'),x+93,323,17,got?'#17395c':'#6b6250','center',got?'800':'700');
      });
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='many'?'You said several colours, and there they are. ':(E.pred==='black'?'You said a longer black mark. Instead, the black came apart into colours. ':'You said the water would make colours. It only carried them apart. ');
      var n=(E.last&&E.last.tried)||2;
      return a+'You tested '+n+' pens. The label ink showed blue, pink and yellow.';}},
    {who:'kamal',face:'happy',say:'Letting water climb paper to separate the colours in ink is {{chromatography}}. A stuff that gives colour is a {{dye}}.'},
    {who:'kamal',face:'think',say:'Why do they separate? The water carries some dyes further than others. It made no new colours. They were in the black all along.'},
    {who:'rubab',face:'think',say:'Label ink: blue 8, pink 5, yellow 3. Zayan’s pen: blue 8, pink 5, yellow 3. Same paper, same pattern. A match.'},
    {who:'narrator',say:'Zayan lifts the edge of one oven glove. His fingers are blue.'},
    {who:'zayan',face:'worry',say:'It was me. I wrote new labels as a surprise. Then I wiped the jars with a wet cloth, and the ink ran.'},
    {who:'zayan',face:'worry',say:'I could not read them, so I wrote them again and guessed. The jar I marked sugar had the rough salt in it.'},
    {who:'rozina',face:'think',say:'My rough salt, for freezing kulfi, a frozen milk sweet. Salt makes the ice around the pot much colder. That salt is not for eating.'},
    {who:'kamal',face:'happy',say:'You told us yourself. That is the bravest clue in the book.'},
    {who:'boondi',face:'worry',say:'I chewed the first labels. Also a corner of the second ones. Meh-heh!'},
    {who:'rubab',face:'think',say:'One: the sugar jar held something that would not all dissolve. Two: it had two kinds of grain. Three: the grit was insoluble.'},
    {who:'rubab',face:'think',say:'Four: 12 spoons were not too many for the jug. Five: paper caught the yard sand. Six: little cubes, so salt.'},
    {who:'rubab',face:'smug',say:'Seven: the gloves hid blue fingers. The bite mark was Boondi’s. And Chipku walked over a wet label, so: blue footprint, blue toes. Write that down.'},
    {who:'kamal',face:'think',say:'A new rule for the wall: if nobody knows what is in a jar, nobody eats from it. Labels in pencil, as pencil does not dissolve.'}
  ],
  why:[
    {q:'But WHY do the colours end up at different heights?',a:'Some dyes dissolve more easily, so the water carries them far. Others cling to the paper more and stay lower down.'},
    {q:'Why is the start line drawn in pencil?',a:'Pencil lead is graphite and clay. It does not dissolve in water, so the line stays where you drew it.'},
    {q:'Does every black ink split in water?',a:'No. Permanent marker ink does not dissolve in water, so water does not carry it up.'},
    {q:'Does a match prove which pen it was?',a:'Not by itself. Two pens of the same kind would match too. It shows the inks look alike in this test.'}
  ],
  turn:[
    {type:'teach',c:'ink-match',q:'Boondi cannot decide. One pen made just one spot. Did the test go wrong, or is there one dye in that ink? Help her.',
      opts:[{t:'It went wrong: a good test gives many spots',m:'ink-fail'},'It worked, and it found one dye in that ink',{t:'It worked: all black ink is just one colour',m:'ink-one'}],a:1,
      why:'One spot is a result. That ink showed one dye.',hint:'Did the water carry anything up the paper?'},
    {type:'fill',c:'ink-split',q:'Water climbs paper and separates the colours of an ink. This is called ___.',bank:['chromatography','distillation','filtering'],a:'chromatography',uses:['chromatography'],
      why:'Chromatography separates colours, because the water carries them different distances.',hint:'It is the long new word from the strips.'},
    {type:'num',c:'ink-split',q:'How many dyes did the label ink show on its paper strip?',a:3,unit:'dyes',min:0,max:10,step:1,wrong:{'1':'ink-one'},
      why:'It showed three: blue, pink and yellow.',hint:'Count the bands on the left strip.'},
    {c:'ink-match',q:'Two black pens look just the same on paper. How can you find out if their inks match?',
      opts:[{t:'Just look, as the same black means the same ink',m:'ink-look'},{t:'Dip one pen’s ink, and trust the other is alike',m:'ink-look'},'Test both on the same paper and compare'],a:2,
      why:'Looking cannot show what is inside. The patterns on paper can be compared.',hint:'What did we do with the pens in the shop?'},
    {c:'ink-split',q:'Water climbs through a black dot. A blue band and an orange band appear above it. Where did those colours come from?',
      opts:['They were in the black ink from the start',{t:'The water made them as it climbed up',m:'ink-new'},{t:'The black itself faded and turned into them',m:'ink-one'}],a:0,
      why:'The ink held those dyes all along. The water carried them apart.',hint:'Can clean water paint clean paper?'},
    {c:'ink-split',transfer:true,q:'Rain wets a shopping list written in black felt pen. The writing spreads, with purple and green edges. Why?',
      opts:[{t:'The rain painted fresh colours onto the paper',m:'ink-new'},'The ink held several dyes, and water parted them',{t:'Black is one colour, which rain turns into others',m:'ink-one'}],a:1,
      why:'Water carried the dyes in the ink different distances through the paper.',hint:'Think about what was inside the black ink on the strip.'}
  ],
  more:[
    {c:'ink-split',q:'Water climbs kitchen paper through a dot of green ink. It leaves a blue band and a yellow band. What does this show?',
      opts:['The green ink was a mixture of two dyes',{t:'The water made two brand new colours',m:'ink-new'},{t:'Green is one dye that has just faded',m:'ink-one'}],a:0,
      why:'The two dyes were in the green ink, and the water carried them apart.'},
    {type:'num',c:'ink-split',q:'Water climbs through a dot of brown ink. An orange, a red, a blue and a purple band appear on the paper. How many dyes were found?',a:4,unit:'dyes',min:0,max:10,step:1,wrong:{'1':'ink-one'},
      why:'Each band here is a different dye, so there are four.'},
    {c:'ink-match',q:'On a paper strip, the ink from a note leaves bands at 7 cm and 2 cm. Which pen matches it, on the same kind of paper?',
      opts:[{t:'The one that looks the most like it by eye',m:'ink-look'},{t:'Any pen that has at least a band at 7 cm'},'The one with two bands, at 7 cm and 2 cm'],a:2,
      why:'A match needs the same pattern, with every band in its place.'},
    {c:'ink-match',q:'On a paper strip, purple ink leaves a red spot and a blue spot. Red ink leaves one red spot. What does the red ink’s strip show?',
      opts:[{t:'Nothing, as a test needs two spots',m:'ink-fail'},'That one dye was found in the red ink',{t:'That the water made a red colour',m:'ink-new'}],a:1,
      why:'One spot is still a result. It means one dye was found.'}
  ],
  recall:[
    {c:'crys-back',q:'Sea water is trapped in a hollow on a rock. After a hot week the hollow is dry. What is left?',
      opts:[{t:'Nothing, as the salt rose into the air',m:'crys-air'},{t:'Nothing, as dissolved salt is lost',m:'crys-lost'},'A white crust of salt left on the rock'],a:2,
      why:'The water leaves and the salt stays behind.',hint:'What leaves the hollow, and what stays?'},
    {c:'crys-catch',q:'On an island, sea water is turned to vapour, cooled and caught. What is in the catching pot?',
      opts:[{t:'Water that is as salty as the sea was',m:'crys-salty'},'Water, and the salt stays in the first pot',{t:'Water that kept about half of its salt',m:'crys-air'}],a:1,
      why:'The water turns to vapour, but the salt does not rise with it.',hint:'Only one of the two turns into vapour.'},
    {c:'filt-holes',q:'A garden sieve has holes as wide as peas. It holds fine dry soil and walnuts. Someone shakes it. What happens?',
      opts:['The fine soil drops through, walnuts stay',{t:'All of it stays, since sieves stop any bits',m:'filt-any'},{t:'The sieve soaks up the soil and keeps it',m:'filt-soak'}],a:0,
      why:'A sieve stops the bits that are bigger than its holes.',hint:'Compare the size of each thing with the holes.'}
  ],
  gadget:{id:'inkStrip',name:'Ink Strip',line:'A paper strip that shows what an ink is hiding. Boondi asked to taste it. The answer was no.'},
  next:{beats:[
    {who:'rubab',face:'happy',say:'Case closed. In the jug: water, rose syrup, salt and sand. The cause: a wet cloth, and a kind idea in a hurry.'},
    {who:'kamal',face:'cheer',say:'New sugar, new labels, all in pencil. And here is rose sherbet, clear and pink. Kamaal!'},
    {who:'narrator',fx:'thud',say:'Sajawal the potter comes in with a tray of new clay jars. There is an orange smudge on his sleeve.'},
    {who:'zayan',face:'wow',say:'Orange? Who has been painting?'},
    {who:'narrator',say:'Sajawal shakes his head. Nobody has been painting. That is the strange part.'}
  ],teaser:'Coming next: Can You Undo It?'}
});
})();
