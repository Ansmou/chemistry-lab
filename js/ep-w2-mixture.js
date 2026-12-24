/* World 2 "Mix and Unmix", chapter 2 (2.2): One Thing or Many? Sort toy: one substance, or a mixture? */
(function(){
PL.word({id:'mixture',w:'mixture',say:'MIKS-cher',room:'2.2',mean:'Two or more substances together, not joined, with each one still itself.',ex:'Fruit salad is a mixture of fruits.',root:'From a Latin word for mixing.',formal:'A mixture is two or more substances together that are not chemically joined.'});
PL.word({id:'pure',w:'pure',say:'PYOOR',room:'2.2',mean:'To a chemist, made of one substance and nothing else.',ex:'Distilled water is pure water.',root:'From a Latin word for clean or unmixed.',formal:'A pure substance contains only one substance.'});

NEXT.concept({id:'mix-many',name:'Mixtures',world:'w2',room:'2.2',sum:'A mixture is two or more substances together, not joined, and each is still itself.',dinner:'Which things on this table are mixtures, and what is in each one?',home:'With a grown-up, read the ingredients on three food packets. How many are mixtures?'});
NEXT.concept({id:'mix-pure',name:'What pure means',world:'w2',room:'2.2',sum:'To a chemist, pure means one substance and nothing else. It does not mean natural or healthy.',dinner:'A packet says pure. What might the maker mean, and what would a chemist mean?',home:'With a grown-up, find the word pure on a packet, then read its ingredients. Is it one substance?'});

NEXT.misc({id:'mix-clear',c:'mix-many',kid:'At first it can seem that one look means one thing. Clear sea water still holds salt.',parent:'Children often think that something which looks the same all through is one substance.',talk:'Ask: could something be in water without you seeing it?'});
NEXT.misc({id:'mix-new',c:'mix-many',kid:'Mixing does not join the parts. Pick a raisin out of trail mix and it is still a raisin.',parent:'Children may think that mixing turns the parts into one new stuff.',talk:'Ask: can you still find each part, and is it the same as before?'});
NEXT.misc({id:'mix-good',c:'mix-pure',kid:'It is easy to think that pure means good. A chemist means one substance and nothing else.',parent:'Children often hear pure as natural or healthy.',talk:'Ask: is a copper wire pure? Would you eat it?'});
NEXT.misc({id:'mix-word',c:'mix-pure',kid:'Look inside, not at the name. One word such as air can cover several substances.',parent:'Children may think that a thing with one name is one substance.',talk:'Ask: what goes into the drink we call sherbet?'});

var ICON_ONE='<svg viewBox="0 0 100 100"><path d="M24 14 H76 L68 90 H32Z" fill="#cfeafa" stroke="#3f7fb0" stroke-width="4"/><path d="M50 40 C62 58 66 64 66 72 A16 16 0 0 1 34 72 C34 64 38 58 50 40Z" fill="#5fa9dc"/></svg>';
var ICON_MANY='<svg viewBox="0 0 100 100"><path d="M24 14 H76 L68 90 H32Z" fill="#cfeafa" stroke="#3f7fb0" stroke-width="4"/><circle cx="40" cy="46" r="6" fill="#5fa9dc"/><rect x="54" y="52" width="11" height="11" fill="#d98a4a"/><path d="M42 68 L49 80 H35Z" fill="#7a6fc4"/><circle cx="60" cy="78" r="5" fill="#5a9a55"/></svg>';

NEXT.episode({
  id:'w2-mixture',title:'One Thing or Many?',world:'w2',room:'2.2',age:'8+',
  scene:'sherbetHouse',
  concepts:['mix-many','mix-pure'],words:['mixture','pure'],
  hook:[
    {who:'narrator',fx:'whoosh',holds:{rubab:'magnifier'},say:'The jar marked sugar has been tipped out on a white plate. Rubab holds the magnifying glass over it.'},
    {who:'narrator',say:'Chacha means uncle. Chacha Kamal is hunting for his spectacles, which are on his head. A tiny blue footprint sits on the jar lid.'},
    {who:'zayan',face:'wow',say:'A beach! Someone poured a very small beach into our jar. Case closed!'},
    {who:'rubab',face:'smug',say:'There is no sea in this kitchen. The beach idea gets one out of ten. I am writing that down.'},
    {who:'boondi',face:'think',say:'Some bits wink in the sun and some stay dull. I watched them. Meh-heh!'},
    {who:'kamal',face:'think',say:'This other jar has lost its label. There is only a bite mark on it. A very tidy bite, I must say.'},
    {who:'kamal',face:'happy',say:'A chemist, a person who studies stuff, talks of substances. One substance means one kind of stuff, and nothing else.'},
    {who:'kamal',face:'think',say:'Some things are one substance. Some are several together. So which is which, and how can a name fool you?'}
  ],
  predict:{q:'A tumbler holds clear water straight from the tap. What is it?',c:'mix-many',truth:'mix',opts:[
    {k:'one',label:'One substance: water',icon:ICON_ONE,m:'mix-clear'},
    {k:'mix',label:'A mixture of things',icon:ICON_MANY}]},
  toyTip:'Tap a thing, then tap the box. Ask yourself what is inside, not just what it is called.',
  toy:{type:'sort',prompt:'One substance, or a mixture?',
    bins:[{id:'one',label:'One substance'},{id:'mix',label:'A mixture'}],
    items:[
      {t:'Sugar',bin:'one',hint:'White sugar from a new packet is sugar and nothing else.'},
      {t:'Rose sherbet',bin:'mix',m:'mix-word',hint:'One name, but water, sugar and rose flavour are all in it.'},
      {t:'Distilled water',bin:'one',hint:'It is water with everything else taken out of it.'},
      {t:'Clear sea water',bin:'mix',m:'mix-clear',hint:'It looks the same all through, yet salt is dissolved in it.'},
      {t:'Copper wire',bin:'one',hint:'It is copper all the way through.'},
      {t:'Air',bin:'mix',m:'mix-word',hint:'Air is several different gases, all together.'},
      {t:'Salt with nothing added',bin:'one',hint:'No other stuff was put in with it, so it is just salt.'},
      {t:'Fruit salad',bin:'mix',hint:'You can see the pieces. Each fruit is still itself.'}
    ]},
  reveal:[
    {who:'kamal',face:'happy',say:function(E){return (E.pred==='mix'?'You said tap water is a mixture. Kamaal! ':'You said tap water is one substance. It does look like it. ')+'Tap water holds tiny amounts of dissolved minerals, which are stuff from rocks.';}},
    {who:'kamal',face:'think',say:'Minerals like those left the pale ring on our copper tray, when the water dried away.'},
    {who:'kamal',face:'happy',say:'A {{mixture}} is two or more substances together, not joined. Each one is still itself, so it can be sorted out again.'},
    {who:'kamal',face:'happy',say:'To a chemist, {{pure}} means one substance and nothing else. It does not mean fresh, healthy or nice.'},
    {who:'narrator',fx:'swish',holds:{rubab:'magnifier'},say:'Rubab slides the plate into the sunlight. There are shiny clear bits, and there are dull brown specks.'},
    {who:'rubab',face:'think',say:'Two kinds of grain, so it is a mixture. One thing on the label can be many things in the jar. Plate: nine out of ten.'},
    {who:'boondi',face:'cheer',say:'I said some bits wink and some do not. Meh-heh!'}
  ],
  why:[
    {q:'But WHY can we sort a mixture out again?',a:'Nothing in it is joined. Each part is still itself, so we can use what makes it different to get it back.'},
    {q:'Can a mixture look the same all through?',a:'Yes. Clear sea water does. Looking cannot always tell you how many things are in something.'},
    {q:'Is a pure thing always good for you?',a:'No. Pure just means one substance. A copper wire can be pure and still not be food.'}
  ],
  turn:[
    {type:'teach',c:'mix-pure',q:'Boondi read a sign on a juice stall: “Pure mango juice!” Is that what a chemist means by pure?',
      opts:[{t:'Yes, because it is natural and good for you',m:'mix-good'},'No, juice holds water, sugar and other stuff',{t:'Yes, because it has just one name: juice',m:'mix-word'}],a:1,
      why:'Juice is several substances together. A chemist calls something pure when it is one substance.',hint:'How many kinds of stuff are in mango juice?'},
    {type:'fill',c:'mix-many',q:'Sand and sugar shaken together in a dry bowl make a ___.',bank:['mixture',{t:'new stuff',m:'mix-new'},'pure stuff'],a:'mixture',
      why:'The grains are side by side. Neither has changed.',uses:['mixture'],hint:'Could you still find each kind of grain?'},
    {c:'mix-many',q:'Kamal stirs sugar into water to make syrup. It is clear and looks the same all through. What is the syrup?',
      opts:[{t:'One substance, since it looks so clear',m:'mix-clear'},{t:'One substance, since it has one name',m:'mix-word'},'A mixture, made from sugar and water'],a:2,
      why:'Sugar and water are both still in it, even though you see one clear liquid.',uses:['mixture'],hint:'What did someone put into it?'},
    {c:'mix-many',q:'Rubab shakes nuts, raisins and seeds together in a bag. Has she made a new stuff?',
      opts:['No, each part is still itself',{t:'Yes, shaking joins them into one',m:'mix-new'},{t:'Yes, it is all called trail mix',m:'mix-word'}],a:0,
      why:'You can pick out each nut and raisin. They are side by side, not joined.',hint:'Can you pick a raisin back out?'},
    {c:'mix-pure',q:'A honey jar says “Pure” on it. What would a chemist say about the honey?',
      opts:[{t:'It is one single substance, as named',m:'mix-word'},'It is still a mixture of substances',{t:'It must be healthy, so it is pure',m:'mix-good'}],a:1,
      why:'Honey holds water and several sugars. The word on the jar does not make it one substance.',uses:['pure'],hint:'A chemist counts what is inside.'},
    {c:'mix-many',transfer:true,q:'A tin at the market holds buttons, beads and safety pins all jumbled up. Is this a mixture?',
      opts:[{t:'No, one tin holds just one thing',m:'mix-word'},{t:'No, together they are a new thing',m:'mix-new'},'Yes, each thing in it is still itself'],a:2,
      why:'The buttons, beads and pins are not joined. You could sort them out again.',hint:'Could you sort them into three piles?'}
  ],
  more:[
    {c:'mix-many',q:'Cumin, pepper and cloves are ground together into one brown spice mix. What is it?',
      opts:['A mixture: each spice is still in there',{t:'A new spice that was made by grinding',m:'mix-new'},{t:'One substance, as it looks brown all through',m:'mix-clear'}],a:0,
      why:'Grinding makes the bits small. It does not join them.'},
    {type:'fill',c:'mix-many',q:'Salty water can look clear, like plain water. Yet it is a ___.',bank:[{t:'pure stuff',m:'mix-clear'},'mixture',{t:'new stuff',m:'mix-new'}],a:'mixture',
      why:'The salt and the water are both still there.'},
    {c:'mix-pure',q:'Which of these would a chemist call pure?',
      opts:[{t:'Fresh milk from a very healthy cow',m:'mix-good'},{t:'Apple juice, as it has one name',m:'mix-word'},'Water with all else taken out'],a:2,
      why:'Water with everything else taken out is one substance.'},
    {c:'mix-pure',q:'Zayan says a copper wire cannot be pure, as nobody can eat it. What would you tell him?',
      opts:[{t:'He is right: pure means good to eat',m:'mix-good'},'Pure means one substance, food or not',{t:'He is right: pure things are natural',m:'mix-good'}],a:1,
      why:'Pure is about how many substances there are, not about eating.'}
  ],
  recall:[
    {type:'num',c:'diss-still',q:'Kamal stirs 20 g of salt into 300 g of water until no grains show. What do they weigh together?',a:320,unit:'g',min:200,max:500,step:10,wrong:{'300':'diss-gone'},
      why:'300 g and 20 g make 320 g. The salt is still there.',hint:'Did any salt leave the water?'},
    {c:'diss-which',q:'Rubab drops clean gravel into water and stirs for a long time. What happens to the gravel?',
      opts:[{t:'It all dissolves in the very end',m:'diss-all'},'It stays in bits at the bottom',{t:'It melts away into the water',m:'diss-melt'}],a:1,
      why:'Gravel does not dissolve in water.',hint:'Does gravel act like sugar or like sand?'},
    {c:'gas-room',q:'A paper bag is blown up and held shut. When you squeeze it, it pushes back. Why?',
      opts:['Air is inside, and it takes up room',{t:'It is empty, but the paper is stiff',m:'gas-empty'},{t:'The paper walls make the push alone',m:'gas-wall'}],a:0,
      why:'Air is real stuff, and it takes up the space in the bag.',hint:'What did you blow into the bag?'}
  ],
  gadget:{id:'mixTray',name:'Mixture Tray',line:'Tip a mixture onto it and look closely. Each part is still itself, waiting to be picked out.'},
  next:{beats:[
    {who:'zayan',face:'think',say:'Maybe the brown bits are only slow sugar. Lazy sugar!'},
    {who:'kamal',face:'happy',say:'Then let us race them. Up to the roof, where there is sun.'}
  ],teaser:'Coming next: The Sugar Race'}
});
})();
