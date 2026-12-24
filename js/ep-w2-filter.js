/* World 2 "Mix and Unmix", chapter 5 (2.5): Sand, Sieve and Filter. Canvas toy: a funnel stand with a sieve or a paper filter. */
(function(){
PL.word({id:'filter',w:'filter',say:'FIL-ter',room:'2.5',mean:'Something with small holes that lets a liquid through and keeps back bits too big for the holes.',ex:'The paper filter kept the sand back and let the water through.',root:'From an old Latin word for felt, a thick cloth made of pressed wool.',formal:'A filter is a material that separates an undissolved solid from a liquid.'});
PL.word({id:'residue',w:'residue',say:'REZ-i-dyoo',room:'2.5',mean:'The bits left on the filter after the liquid has gone through.',ex:'The residue on the paper was brown sand.',root:'From a Latin word for what is left behind.',formal:'The residue is the solid left on the filter paper after filtration.'});
PL.word({id:'filtrate',w:'filtrate',say:'FIL-trayt',room:'2.5',mean:'The liquid that has come through a filter.',ex:'The filtrate dripped into the cup, clear and pink.',root:'From the same old Latin word for felt as filter.',formal:'The filtrate is the liquid, with anything dissolved in it, that passes through the filter.'});

NEXT.concept({id:'filt-holes',name:'Holes that stop bits',world:'w2',room:'2.5',sum:'A sieve or a filter stops bits that are bigger than its holes. Smaller bits slip through.',dinner:'Why can one kitchen strainer catch rice but not flour?',home:'With a grown-up, stir a spoon of clean sand or rice into a plastic tumbler of water. Pour it through a sieve, then through kitchen paper in a plastic funnel. Not for drinking.'});
NEXT.concept({id:'filt-through',name:'Dissolved goes through',world:'w2',room:'2.5',sum:'A dissolved solid goes straight through a paper filter with the water. So a clear liquid may not be pure.',dinner:'If water looks clear, what could still be in it?',home:'With a grown-up, dissolve a little sugar in a plastic tumbler of water. Pour it through kitchen paper in a plastic funnel. Look for bits on the paper. Not for drinking.'});

NEXT.misc({id:'filt-any',c:'filt-holes',kid:'Look at the holes. A grain smaller than a hole slips straight through.',parent:'Children may think any sieve stops any bits.',talk:'Ask: would a fishing net catch sand?'});
NEXT.misc({id:'filt-soak',c:'filt-holes',kid:'It is easy to think a filter soaks things up. In fact the water runs through, and bits too big for the holes stay on top.',parent:'Children may think filter paper works by soaking up the dirt.',talk:'Ask: where is the sand after filtering? Can you see it?'});
NEXT.misc({id:'filt-salt',c:'filt-through',kid:'Dissolved stuff goes through with the water. The holes do not stop it.',parent:'Children often expect a filter to catch dissolved solids too.',talk:'Ask: after sugar water is filtered, is there any sugar on the paper?'});
NEXT.misc({id:'filt-safe',c:'filt-through',kid:'At first it can seem that clear means clean. Dissolved things and germs can hide in clear water.',parent:'Children often think clear water is pure and safe to drink.',talk:'Say: we never drink water we have cleaned ourselves. Ask why.'});

var ICON_THRU='<svg viewBox="0 0 100 100"><path d="M18 18 H82 L50 58Z" fill="#fff3d6" stroke="#8a5530" stroke-width="4"/><g fill="#fff" stroke="#4a3f94" stroke-width="3"><circle cx="50" cy="68" r="5"/><circle cx="40" cy="84" r="5"/><circle cx="60" cy="88" r="5"/></g></svg>';
var ICON_STOP='<svg viewBox="0 0 100 100"><path d="M18 26 H82 L50 80Z" fill="#fff3d6" stroke="#8a5530" stroke-width="4"/><g fill="#fff" stroke="#4a3f94" stroke-width="3"><circle cx="42" cy="38" r="5"/><circle cx="58" cy="38" r="5"/><circle cx="50" cy="52" r="5"/></g></svg>';

NEXT.episode({
  id:'w2-filter',title:'Sand, Sieve and Filter',world:'w2',room:'2.5',age:'8+',
  scene:'saltYard',guest:'rozina',
  concepts:['filt-holes','filt-through'],words:['filter','residue','filtrate'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'At the gate of the salt yard, white heaps shine in the sun. Zayan carries the cloudy jug. Chipku rides in on Bibi Rozina’s basket.'},
    {who:'rozina',face:'happy',say:'I have a sieve, which is a net full of holes. I also have filter paper, a paper cone that water can creep through.'},
    {who:'zayan',face:'smug',holds:{rozina:'filterFunnel'},say:'My new suspect is the wind! It blew a whole beach into the jug. Case closed!'},
    {who:'narrator',fx:'thud',say:'Zayan has put a spare sieve on his head as a helmet. “Very smart,” says Rozina. Then she weighs the compliment. One gram.'},
    {who:'rubab',face:'think',say:'The jug stood indoors with no window open. Wind: two out of ten. I am writing that down.'},
    {who:'boondi',face:'think',say:'I watched the jug. Rose petals float on top. Brown grit, hard little bits, sits at the bottom. Meh-heh!'},
    {who:'kamal',face:'happy',say:'Well watched! I saved you a clean petal, not one from the jug. Nobody drinks from that jug.'},
    {who:'kamal',face:'think',say:'Let us pour it through both nets and ask the stuff itself. What will each one stop?'}
  ],
  predict:{q:'The paper filter stops the grit. What about the stuff that has dissolved?',c:'filt-through',truth:'through',opts:[
    {k:'through',label:'It goes through too',icon:ICON_THRU},
    {k:'stop',label:'The paper stops it',icon:ICON_STOP,m:'filt-salt'}]},
  toyTip:'Choose a net, then press Pour. What goes through becomes the next cup. Press “Show what is dissolved” to see where that goes.',
  toy:function(api){
    var S=api.state;
    S.pick=1;S.net=1;S.anim=0;S.show=false;S.sieve=false;
    function fresh(){S.top={petals:true,grit:true};S.out=null;S.caught=null;S.anim=0;}
    fresh();
    function move(){if(S.out){S.top=S.out;S.out=null;S.caught=null;}}
    function names(o){var a=[];if(o.petals)a.push('petals');if(o.grit)a.push('grit');return a;}
    api.stepper('Pour it through',1,2,1,function(v){S.pick=v;if(S.anim<=0)move();});
    api.button('Pour ▶',function(){
      if(S.anim>0){api.say('Let this pour finish first.');return;}
      move();
      S.net=S.pick;
      S.caught={petals:S.top.petals,grit:S.net===2&&S.top.grit};
      S.out={petals:false,grit:S.net===1&&S.top.grit};
      S.anim=2.5;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Start again',function(){fresh();api.say('A fresh cup of cloudy sherbet. Nobody drinks it.');});
    api.toggle('Show what is dissolved',function(on){S.show=on;});
    api.onTick(function(dt){
      if(S.anim<=0)return;
      S.anim-=dt;
      if(S.anim>0)return;
      S.anim=0;
      if(window.SFX&&SFX.ding)SFX.ding();
      if(S.net===1){
        S.sieve=true;
        if(S.out.grit)api.say((S.caught.petals?'The sieve kept the petals. ':'Nothing new was caught. ')+'The grit slipped through its holes.');
        else api.say('Nothing new was caught. The dissolved stuff went through.');
      }else if(S.caught.grit){
        api.say('The paper kept the grit. The liquid below is clear and pink.');
        api.ran({sieve:S.sieve,clear:true});
      }else api.say('Nothing new was caught. The dissolved stuff went through again.');
    });
    function petal(x,y){ctx.fillStyle='#e8739c';ctx.beginPath();ctx.ellipse(x,y,9,5,.5,0,7);ctx.fill();ctx.strokeStyle='#8f2f55';ctx.lineWidth=2;ctx.stroke();}
    function grit(x,y){ctx.fillStyle='#7a5230';ctx.fillRect(x-3,y-3,7,7);}
    function ring(x,y){circ(x,y,3,'#ffffff','#4a3f94',2);}
    /* fixed scattered places: grit lying at the bottom, dissolved dots all through the liquid */
    var GRIT=[[6,2],[20,8],[33,1],[45,12],[58,4],[70,9],[84,2],[95,7],[13,15],[27,18],[52,20],[64,15],[78,18],[90,14]],DOTS=[[10,.15],[28,.6],[45,.25],[62,.85],[80,.4],[93,.72],[17,.95],[52,.55],[72,.05]];
    function cup(y,c,level){
      var i,h=62*level,base=y+70;
      if(level>0){
        ctx.fillStyle=(c.grit||c.petals)?'#e9c7c9':'#f7a9c4';ctx.fillRect(58,base-h,114,h);
        line2(58,base-h,172,base-h,'#8f2f55',2);
        if(c.grit)for(i=0;i<14;i++)grit(66+GRIT[i][0],base-5-Math.min(GRIT[i][1],Math.max(2,h-10)));
        if(c.petals)for(i=0;i<4;i++)petal(74+i*28,base-h+4);
        if(S.show)for(i=0;i<9;i++)ring(66+DOTS[i][0],base-6-DOTS[i][1]*Math.max(6,h-16));
      }
      line2(56,y,56,base,'#5f93b4',4);line2(174,y,174,base,'#5f93b4',4);line2(55,base,175,base,'#5f93b4',4);
    }
    api.onDraw(function(){
      var i,busy=S.anim>0,p=busy?1-S.anim/2.5:1,net=S.out?S.net:S.pick;
      ctx.fillStyle='#f6ead2';ctx.fillRect(0,0,520,340);
      txt((S.out&&S.pick!==S.net?'Next net: ':'Pour through: ')+(S.pick===1?'sieve':'paper filter'),12,28,20,'#17395c','left');
      txt(net===1?'pretend 3 mm holes':'holes too small to see',508,28,17,'#8a5530','right','700');
      cup(42,S.top,S.out?1-p:1);
      if(net===1){
        for(i=0;i<8;i++)line2(52+i*17,164,60+i*17,164,'#5c6b7a',7);
        txt('sieve',194,170,17,'#17395c','left');
      }else{
        ctx.fillStyle='#fff6df';ctx.beginPath();ctx.moveTo(52,134);ctx.lineTo(178,134);ctx.lineTo(115,196);ctx.closePath();ctx.fill();
        ctx.strokeStyle='#8a5530';ctx.lineWidth=3;ctx.stroke();
        for(i=0;i<9;i++)circ(85+(i%5)*15,146+Math.floor(i/5)*16,1.5,'#c9ad7c');
        txt('paper',188,160,17,'#17395c','left');txt('filter',188,182,17,'#17395c','left');
      }
      if(S.caught&&p>.35){
        var y=net===1?155:150;
        if(S.caught.grit)for(i=0;i<9;i++)grit(95+i*5,y+8+(i%3)*5);
        if(S.caught.petals)for(i=0;i<4;i++)petal(80+i*23,y);
      }
      if(busy&&p<.95){
        line2(115,net===1?170:196,115,232+38*(1-p),'#e8739c',5,[10,7]);
        if(S.show)for(i=0;i<3;i++)ring(126,180+((p*200+i*25)%70));
      }
      cup(220,S.out||{petals:false,grit:false},S.out?p:0);
      txt('cup below',115,316,17,'#17395c','center');
      panel(250,44,262,250,'#fffdf6','#cfe0ee');
      var x=264,a;
      if(busy){
        txt('Pouring...',x,100,20,'#17395c','left');
      }else if(!S.out){
        txt('The cup to pour',x,76,19,'#8a5530','left');
        txt('In it:',x,112,18,'#46647f','left','700');
        a=names(S.top);a.push('dissolved stuff');
        for(i=0;i<a.length;i++)txt(a[i],x+16,140+i*27,18,'#17395c','left');
        txt('Now: '+(S.top.grit||S.top.petals?'cloudy':'clear'),x,240,20,'#17395c','left');
      }else{
        a=names(S.caught);
        txt('Stopped:',x,72,18,'#46647f','left','700');
        txt(a.length?a.join(', '):'nothing new',x+16,98,19,'#17395c','left');
        txt('Went through:',x,134,18,'#46647f','left','700');
        a=names(S.out);a.push('dissolved stuff');
        for(i=0;i<a.length;i++)txt(a[i],x+16,160+i*25,19,'#17395c','left');
        txt('Now: '+(S.out.grit?'cloudy':'clear'),x,240,20,'#17395c','left');
      }
      if(S.show){ring(x+4,270);txt('dots so you can see it',x+14,276,17,'#4a3f94','left','700');}
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='through'?'You said dissolved stuff would go through too. So it did! ':'You said the paper would stop dissolved stuff. It went through with the water. ';
      return a+(E.last&&E.last.sieve?'The sieve let the grit slip past. The paper caught it.':'The paper caught the grit, and clear pink liquid came out.');}},
    {who:'kamal',face:'happy',say:'Paper full of tiny holes makes a {{filter}}. A sieve has bigger holes. Bits too big for the holes stay behind.'},
    {who:'rubab',face:'think',say:'What stays on the filter is the {{residue}}. The liquid that comes through is the {{filtrate}}. Write that down.'},
    {who:'rubab',face:'smug',say:'It is clear, so it is pure. Write that down.'},
    {who:'kamal',face:'think',say:'Clear is not the same as pure. Something dissolved is still in there, and it went straight through the paper.'},
    {who:'rubab',face:'worry',say:'I am crossing that out. Very neatly.'},
    {who:'kamal',face:'think',say:'Nobody drinks this. And never drink water you cleaned yourself. Germs, tiny things that can make you ill, are small enough to go through the paper.'},
    {who:'rozina',face:'think',holds:{rozina:'filterFunnel'},say:'Now show me that residue. I have my magnifying glass, and my scales, in case it has something to say.'}
  ],
  why:[
    {q:'But WHY can grit get through a sieve?',a:'Our grit looks like sand, and a sand grain is 2 mm wide or less. Our pretend sieve has 3 mm holes, so every grain fits through.'},
    {q:'Why is the filtrate still pink?',a:'The rose colour is dissolved in the water, so it travels through the paper with it.'},
    {q:'Is clear water always safe to drink?',a:'No, and you cannot tell by looking. It may hold germs or dissolved things that you cannot see. Never drink water you cleaned yourself.'}
  ],
  turn:[
    {type:'teach',c:'filt-through',q:'Boondi says: “The filter made it clear, so it is ready to drink. Meh-heh!” What do you tell her?',
      opts:[{t:'Yes, as anything clear is pure and safe',m:'filt-safe'},'No, it may still hold things you cannot see',{t:'Yes, the paper caught all the dissolved stuff',m:'filt-salt'}],a:1,
      why:'Dissolved things go through the paper, and germs may too. Clear is not the same as safe.',hint:'What went through the paper with the water?'},
    {type:'fill',c:'filt-holes',q:'The sand left lying on the filter paper is called the ___.',
      bank:['residue','filtrate','solvent'],a:'residue',uses:['residue'],
      why:'Residue means what is left behind. The filtrate is the liquid that went through.',hint:'It is the word for what is left behind.'},
    {c:'filt-holes',q:'Fine sand is mixed into a bowl of water. Which of these will take the sand out?',
      opts:[{t:'A sieve with holes wider than the sand',m:'filt-any'},{t:'A wire basket with gaps as wide as peas',m:'filt-any'},'Paper with holes too small to see'],a:2,
      why:'The holes must be smaller than the grains, or the sand slips through.',hint:'Compare the size of the holes with the size of a grain.'},
    {c:'filt-holes',q:'How does filter paper stop the sand in sandy water?',
      opts:['The grains are too big for its holes',{t:'It soaks the sand up into the paper',m:'filt-soak'},{t:'Any paper or net can stop any bits',m:'filt-any'}],a:0,
      why:'The water creeps through tiny holes, and the sand grains cannot.',hint:'Where is the sand afterwards: inside the paper or on it?'},
    {c:'filt-through',q:'Rubab pours clear sugar water through filter paper. What drips into the cup below?',
      opts:[{t:'Plain water, as the sugar stays on top',m:'filt-salt'},'Sugar water, with the sugar still in it',{t:'Nothing at all, as the paper soaks it up',m:'filt-soak'}],a:1,
      why:'Dissolved sugar goes through the holes with the water.',hint:'Could you see any sugar bits to stop?'},
    {type:'order',c:'filt-holes',q:'Put the steps for getting grit out of water in order.',items:['Fold the filter paper into a cone','Set the cone in a funnel, over a cup','Pour the gritty water in','Look at what stayed on the paper'],
      why:'The paper must be folded and in place before you pour. The grit is there to see afterwards.',hint:'What must be ready before any water moves?'},
    {c:'filt-through',transfer:true,q:'Kamal pours a pot of tea through a strainer. The leaves stay in it. Why is the tea below still brown?',
      opts:[{t:'Its holes are too big, or they would stop the colour',m:'filt-salt'},{t:'A strainer stops all, so this one must be broken',m:'filt-any'},'The colour is dissolved, so it goes right through'],a:2,
      why:'The leaves are too big for the holes. The dissolved colour passes with the water.',hint:'What is in the leaves, and what has spread into the water?'}
  ],
  more:[
    {c:'filt-holes',q:'Cooked rice is tipped into a bowl with small holes. The water runs out and the rice stays. Why?',
      opts:[{t:'The bowl soaks the rice up into its sides',m:'filt-soak'},'The rice grains are bigger than the holes',{t:'A bowl with holes stops all that is in it',m:'filt-any'}],a:1,
      why:'Bits bigger than the holes stay behind.'},
    {type:'fill',c:'filt-holes',q:'Filter paper catches bits that are ___ than its holes.',bank:['bigger','smaller','warmer'],a:'bigger',
      why:'Bits too big for the holes cannot pass.'},
    {c:'filt-through',q:'Salty water is poured through a paper filter. What is in the water that comes out?',
      opts:['The salt, still dissolved in it',{t:'No salt, as the paper keeps it',m:'filt-salt'},{t:'Just pure water, as it is clear',m:'filt-safe'}],a:0,
      why:'Dissolved salt goes through with the water.'},
    {c:'filt-through',q:'Pond water is poured through filter paper until it looks clear. Is it safe to drink?',
      opts:[{t:'Yes, as it looks clear and so is clean',m:'filt-safe'},{t:'Yes, as paper stops all dissolved things',m:'filt-salt'},'No, germs may still be hiding in it'],a:2,
      why:'Germs are small enough to go through a paper filter, and you cannot see them.'}
  ],
  recall:[
    {c:'full-limit',q:'Zayan stirs spoon after spoon of salt into a bowl of water. At last some stays at the bottom, however long he stirs. What has happened?',
      opts:[{t:'The bowl is now filled right to its top',m:'full-brim'},'The water holds all the salt it can',{t:'It still needs a lot more stirring',m:'full-never'}],a:1,
      why:'The water is saturated, so the extra salt stays solid.',hint:'Is there a limit to what a bowl of water can hold?'},
    {c:'mix-pure',q:'When does a chemist call something pure?',
      opts:[{t:'When it is natural and came fresh from a farm',m:'mix-good'},{t:'When it has just one name on its label',m:'mix-word'},'When it is one substance and nothing else'],a:2,
      why:'Pure means one substance. It does not mean natural or healthy.',hint:'Think about how many substances there are.'},
    {c:'prop-test',q:'Zayan wants to know which of two balls bounces higher. How can he find out?',
      opts:['Drop both from one height and watch',{t:'Pick the brighter one, as it looks bouncy',m:'prop-guess'},{t:'Pick the one that cost more',m:'prop-price'}],a:0,
      why:'A property is found by a fair test, not by looks or price.',hint:'What could he do with the balls?'}
  ],
  gadget:{id:'filterFunnel',name:'Filter Funnel',line:'It keeps the bits and lets the water through. Zayan has already tried it on as a hat.'},
  next:{beats:[
    {who:'rozina',face:'think',say:'I know this sand. It is from my yard. It comes with my rough salt.'},
    {who:'rubab',face:'think',say:'A good guess. Eight out of ten. We still need proof.'},
    {who:'kamal',face:'happy',say:'Then we ask the jar. If there is salt in it, we can get the salt back.'}
  ],teaser:'Coming next: Getting the Salt Back'}
});
})();
