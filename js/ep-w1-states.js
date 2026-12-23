/* World 1 "What Things Are", chapter 3 (1.3): The Ring on the Tray. Sort toy: solid, liquid or gas, judged by how each thing behaves. */
(function(){
PL.word({id:'solid',w:'solid',say:'SOL-id',room:'1.3',mean:'Stuff that keeps its own shape, such as a spoon or a grain of sugar.',ex:'A wooden block is a solid: it stays block shaped in any box.',root:'From a Latin word for firm or whole.',formal:'A solid has a fixed shape and a fixed volume.'});
PL.word({id:'liquid',w:'liquid',say:'LIK-wid',room:'1.3',mean:'Stuff that flows and takes the shape of whatever holds it, such as milk.',ex:'The liquid in the jug became jug shaped.',root:'From a Latin word for flowing or runny.',formal:'A liquid has a fixed volume but no fixed shape.'});
PL.word({id:'gas',w:'gas',say:'GAS',room:'1.3',mean:'Stuff that spreads out to fill all the space it is shut in, such as the air in a balloon.',ex:'The gas in the tyre fills every part of it.',root:'A word made up about 400 years ago, probably from the Greek word chaos.',formal:'A gas has no fixed shape or volume and fills its container.'});

NEXT.concept({id:'state-three',name:'Solid, liquid or gas',world:'w1',room:'1.3',sum:'Solids keep their shape, liquids flow and take the shape of the container, and gases spread out to fill it.',dinner:'What on this table is a solid, what is a liquid, and where is a gas?',home:'With a grown-up, pour the same water into three differently shaped plastic tubs. What changes, and what stays the same?'});
NEXT.concept({id:'state-grain',name:'Powders are tiny solids',world:'w1',room:'1.3',sum:'A powder or a heap of grains can pour, but every single grain is a solid that keeps its own shape.',dinner:'Sugar pours like water. So why is it not a liquid?',home:'With a grown-up, tip a little dry rice onto a tray and look closely at one grain.'});

NEXT.misc({id:'state-hard',c:'state-three',kid:'Squeeze a cotton ball and let go. It does not flow or fill a jar, so it is a solid, soft as it is.',parent:'Children often think only hard things count as solids.',talk:'Ask: is a pillow a solid? Would it pour into a jug?'});
NEXT.misc({id:'state-runny',c:'state-three',kid:'It is easy to picture every liquid as thin, like water. Thick honey is a liquid too, because it flows.',parent:'Children often leave thick liquids out.',talk:'Ask: if we wait, what shape does honey take in its pot?'});
NEXT.misc({id:'state-taller',c:'state-three',kid:'A thin jar makes the drink stand higher. It is the same drink in a new shape, with no extra drops.',parent:'Children often judge the amount of a liquid by its height.',talk:'Ask: did anyone add any water? Then pour it back and see.'});
NEXT.misc({id:'state-pour',c:'state-grain',kid:'Many people first think pouring means liquid. Look at one grain: it keeps its own shape, so it is a solid.',parent:'Children often call sugar, salt or sand liquids because they pour.',talk:'Ask: what shape is one grain, in the jar and on your finger?'});

function ic(d){return '<svg viewBox="0 0 100 100">'+d+'</svg>';}

NEXT.episode({
  id:'w1-states',title:'The Ring on the Tray',world:'w1',room:'1.3',age:'8+',scene:'pantry',
  concepts:['state-three','state-grain'],words:['solid','liquid','gas'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Four heads bend over the wide copper tray. There, faint and pale, is a ring. It is big and round.'},
    {who:'kamal',face:'think',say:'A ring? I cannot see any ring. Somebody has taken my spectacles!'},
    {who:'zayan',face:'happy',say:'They are on your head, Chacha. And I know who did this. The milkman stood his round can here, then stole the bird!'},
    {who:'rubab',face:'smug',say:'The milkman does not come at weekends. Four out of ten, for the round can. I am writing that down.'},
    {who:'boondi',face:'happy',say:'I followed it with my nose. It goes right round the dip of the tray, edge to edge. Meh-heh!'},
    {who:'narrator',say:'Chipku the gecko sits on the pantry window, looking down at the tray.'},
    {who:'zayan',face:'think',say:'But WHY should the shape of a mark matter?'},
    {who:'kamal',face:'happy',say:'Because different stuff behaves differently. Let us ask the stuff itself. Which things keep their shape, and which do not?'}
  ],
  predict:{q:'Sugar pours out of a jar. So sugar is...',c:'state-grain',truth:'solid',opts:[
    {k:'solid',label:'A solid in tiny grains',icon:ic('<rect x="20" y="58" width="18" height="18" fill="#fff" stroke="#7a6a55" stroke-width="4"/><rect x="42" y="62" width="18" height="18" fill="#fff" stroke="#7a6a55" stroke-width="4"/><rect x="62" y="56" width="18" height="18" fill="#fff" stroke="#7a6a55" stroke-width="4"/><rect x="36" y="38" width="18" height="18" fill="#fff" stroke="#7a6a55" stroke-width="4"/>')},
    {k:'liquid',label:'A liquid, because it pours',icon:ic('<path d="M50 14 C68 42 78 52 78 66 A28 28 0 0 1 22 66 C22 52 32 42 50 14Z" fill="#8ecbee" stroke="#3f86b8" stroke-width="4"/>'),m:'state-pour'}]},
  toyTip:'Tap a thing, then tap the box that matches how it behaves.',
  toy:{type:'sort',prompt:'How does it behave?',
    bins:[{id:'solid',label:'Solid: keeps its shape'},{id:'liquid',label:'Liquid: flows, pours'},{id:'gas',label:'Gas: spreads to fill'}],
    items:[
      {t:'Steel spoon',bin:'solid',hint:'Put it in a cup or on a plate. It stays spoon shaped.'},
      {t:'Milk',bin:'liquid',hint:'It runs, and it takes the shape of whatever holds it.'},
      {t:'Air in a balloon',bin:'gas',hint:'It spreads into every corner of the balloon.'},
      {t:'Cotton wool',bin:'solid',hint:'Soft, but it does not flow. It keeps its own shape until you squash it.',m:'state-hard'},
      {t:'Honey',bin:'liquid',hint:'Slow and thick, but it still flows into the shape of its pot.',m:'state-runny'},
      {t:'One grain of sugar',bin:'solid',hint:'Look at just one grain. It keeps its own little shape.',m:'state-pour'},
      {t:'Air in a bicycle tyre',bin:'gas',hint:'It spreads all the way round the inside of the tyre.'},
      {t:'Cooking oil',bin:'liquid',hint:'It pours and spreads across the bottom of the bottle.',m:'state-runny'},
      {t:'Ice cube',bin:'solid',hint:'Straight from the freezer, it keeps its cube shape.'}
    ]},
  reveal:[
    {who:'kamal',face:'happy',say:function(E){return (E.pred==='solid'?'You said sugar is a solid in tiny grains. Kamaal! ':'You said sugar is a liquid. It does pour, so that was a good thought. ')+'Look at one grain: it keeps its own shape.';}},
    {who:'kamal',face:'happy',say:'A {{solid}} keeps its shape. A {{liquid}} flows and takes the shape of what holds it. A {{gas}} spreads out to fill its space.'},
    {who:'zayan',face:'cheer',say:'Then I am a liquid! Watch me pour off this stool.'},
    {who:'narrator',fx:'thud',say:'Zayan slides to the floor. He does not take the shape of the floor. He stays Zayan shaped.'},
    {who:'rubab',face:'think',say:'A solid bird keeps its bird shape. This ring goes round the dip, edge to edge. That is a clue: something here flowed.'},
    {who:'kamal',face:'happy',say:'Physics has a story about why, with a tiny dancing crowd.'}
  ],
  why:[
    {q:'But WHY is honey a liquid if it is so slow?',a:'Slow is still flowing. Give honey time and it settles into the shape of its pot.'},
    {q:'A heap of sugar slides about. Is the heap a liquid?',a:'No. The heap is lots of small solids tumbling over each other. Each grain keeps its own shape.'},
    {q:'Can a solid be squashy?',a:'Yes. A sponge squashes and springs back, but it does not flow or spread out to fill a jar.'}
  ],
  turn:[
    {type:'teach',c:'state-grain',q:'Boondi cannot decide. Sugar pours like water, but it feels like tiny stones. Is it a liquid or a solid? Help her.',
      opts:['A solid: each grain keeps its own shape',{t:'A liquid: if it pours, it must be one',m:'state-pour'},{t:'A liquid while it pours, then solid again',m:'state-pour'}],a:0,
      why:'The sugar pours because the grains are small. Each one is still a solid.',hint:'Think about one grain on its own.'},
    {type:'fill',c:'state-three',q:'Chacha lets the air out of a balloon. It spreads all round the room, so air is a ___.',bank:['gas','liquid','solid'],a:'gas',why:'A gas spreads out to fill the space it is in.',uses:['gas'],hint:'It does not sit in a puddle at the bottom of the room.'},
    {c:'state-three',q:'Rubab pours all her juice from a wide bowl into a thin jar. It stands much higher. What has happened?',
      opts:[{t:'There is now more juice than before',m:'state-taller'},'Same juice, now in a taller shape','Less juice, as the jar is so thin'],a:1,
      why:'A liquid takes the shape of its jar. No juice was added.',uses:['liquid'],hint:'Did anyone add any juice?'},
    {c:'state-three',q:'Kamal has a pot of thick honey and a soft bath sponge. Which one is a solid?',
      opts:[{t:'The honey, as it is so thick',m:'state-runny'},'The sponge, as it keeps its shape',{t:'Neither, as solids must be hard',m:'state-hard'}],a:1,
      why:'You can squash a sponge, but it does not flow. Honey flows slowly, so it is a liquid.',uses:['solid'],hint:'Which one stays the same shape on a table?'},
    {type:'fill',c:'state-grain',q:'Flour pours out of a bag. Each tiny speck of flour is a ___.',bank:['solid',{t:'liquid',m:'state-pour'},'gas'],a:'solid',why:'A powder is lots of very small solid pieces.',hint:'Does one speck keep its own shape?'},
    {c:'state-grain',transfer:true,q:'The sand in an egg timer runs from the top to the bottom. What is the sand?',
      opts:['Lots of tiny solid grains',{t:'A liquid, as it runs down',m:'state-pour'},'A gas that sinks slowly'],a:0,
      why:'Each grain of sand keeps its shape, so sand is a solid in small pieces.',hint:'Imagine holding one grain on your finger.'}
  ],
  more:[
    {c:'state-three',q:'Mango juice is poured into a star-shaped mould. What happens to the juice?',
      opts:['It keeps the shape of the jug',{t:'It grows to fill every point',m:'state-taller'},'It takes the star shape of the mould'],a:2,
      why:'A liquid takes the shape of whatever holds it, and the amount stays the same.'},
    {type:'fill',c:'state-three',q:'Shampoo is thick and slow, but it flows into the shape of its bottle. It is a ___.',bank:['liquid',{t:'solid',m:'state-runny'},'gas'],a:'liquid',why:'Thick things that flow are liquids too.'},
    {c:'state-grain',q:'Rice pours out of a sack like water. What is one grain of rice?',
      opts:[{t:'A small drop of liquid rice',m:'state-pour'},'A solid with its own shape','A very small puff of gas'],a:1,
      why:'One grain keeps its shape, so it is a solid, even though a sackful can pour.'},
    {c:'state-grain',q:'Why can a spoonful of salt be poured, although salt is a solid?',
      opts:['Its tiny solid grains tumble over each other',{t:'It turns into a liquid while it is moving',m:'state-pour'},{t:'Anything that can pour is really a liquid',m:'state-pour'}],a:0,
      why:'The grains are small, so they slide and tumble. None of them changes.'}
  ],
  recall:[
    {c:'prop-test',q:'Two rulers look alike. How can you find out which one bends more easily?',
      opts:['Press each one gently and compare',{t:'Pick the one that looks shinier',m:'prop-guess'},{t:'Check which one had a higher price',m:'prop-price'}],a:0,
      why:'A test finds out what a material is like. Looks and price do not.',hint:'What could you do to both rulers?'},
    {c:'stuff-material',q:'A statue is made of marble. Which word names the material?',
      opts:[{t:'Statue, because that is its name',m:'stuff-same'},'Marble, the stuff it is made of',{t:'Neither, as only cloth counts',m:'stuff-cloth'}],a:1,
      why:'The statue is the object. Marble, a kind of stone, is the material.',hint:'Ask what it is made of.'},
    {c:'prop-job',q:'Chacha needs a cloth to mop up spilt sherbet. Which is best?',
      opts:[{t:'The strongest cloth he can find',m:'prop-best'},{t:'A soft cloth that water slides off',m:'prop-one'},'A soft cloth that soaks up drips'],a:2,
      why:'The material must fit the job, and mopping needs soaking up.',hint:'What does a mop need to do?'}
  ],
  gadget:{id:'shapeJar',name:'Shape-Shifter Jar',line:'Pour in a liquid and it takes this shape. Drop in a grain and it keeps its own.'},
  next:{beats:[
    {who:'zayan',face:'cheer',say:'So solids keep their shape, liquids flow, and gases spread out!'},
    {who:'rubab',face:'think',say:'Something on this tray flowed. But the tray is dry now.'},
    {who:'zayan',face:'worry',say:'So the pantry is empty. There is nothing left to look at.'},
    {who:'kamal',face:'think',say:'Empty? Are you sure?'}
  ],teaser:'Coming next: The Room That Was Not Empty'}
});
})();
