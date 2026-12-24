/* World 2 "Mix and Unmix", chapter 6 (2.6): Getting the Salt Back. Order toy: the plan for getting the salt out of the lumps. */
(function(){
PL.word({id:'crystal',w:'crystal',say:'KRIS-tul',room:'2.6',mean:'A solid with flat sides and a regular shape, such as a tiny cube of salt.',ex:'Each salt crystal in the dish was a little cube.',root:'From a Greek word for ice.',formal:'A crystal is a solid whose flat faces come from a regular arrangement inside it.'});
PL.word({id:'distillation',w:'distillation',say:'dis-ti-LAY-shun',room:'2.6',mean:'Turning a liquid into vapour, cooling it and catching the drops. A dissolved solid stays behind.',ex:'Distillation gave water without the salt in it.',root:'From a Latin word for to drip down.',formal:'Distillation separates a solvent from a solution by evaporating it and then condensing it.'});

NEXT.concept({id:'crys-back',name:'Getting a solid back',world:'w2',room:'2.6',sum:'Let the water dry away, and the dissolved solid is left behind, often as crystals.',dinner:'If salt disappears into water, how could you get it back?',home:'With a grown-up, dissolve salt in a little warm tap water. Leave it on a dark plastic plate in a sunny place for a few days. Then bring it out of the sun and look with a magnifying glass. Not for tasting.'});
NEXT.concept({id:'crys-catch',name:'Catching the water',world:'w2',room:'2.6',sum:'Distillation turns water to vapour, cools it and catches it as pure water. The salt stays behind.',dinner:'How could you keep the water as well as the salt?',home:'With a grown-up, put a plastic bottle lid of water in a sunny place. Cover it with a clear, dry plastic tumbler, upside down. Later, look for drops inside. Not for drinking.'});

NEXT.misc({id:'crys-lost',c:'crys-back',kid:'Dry the water away and look in the dish. There is the salt.',parent:'Children often think a dissolved solid can never be got back.',talk:'Ask: what is left on a plate where salty water has dried?'});
NEXT.misc({id:'crys-air',c:'crys-back',kid:'It is easy to think the salt goes up with the water. The water leaves, and the salt stays behind.',parent:'Children may think the salt evaporates along with the water.',talk:'Ask: why do salt ponds end up with salt in them?'});
NEXT.misc({id:'crys-sieve',c:'crys-back',kid:'Filter paper cannot catch dissolved salt. Drying the water away gets it back.',parent:'Children may think filter paper with finer holes would catch dissolved solids.',talk:'Ask: did the paper filter keep any dissolved stuff?'});
NEXT.misc({id:'crys-salty',c:'crys-catch',kid:'Picture the salt sitting in the first pot. The vapour left without it, so the drops are not salty.',parent:'Children may expect distilled salty water to stay salty.',talk:'Ask: if the salt is left in the pot, can it be in the drops too?'});
NEXT.misc({id:'crys-fast',c:'crys-back',kid:'Quick drying gives small crystals. Slow drying gives them time to grow larger.',parent:'Children may think that hotter and faster drying makes bigger crystals.',talk:'Ask: would salty water dry more slowly in the sun or in the shade? Which would grow bigger crystals?'});

var ICON_SALT='<svg viewBox="0 0 100 100"><path d="M10 62 H90 L76 82 H24Z" fill="#cfe0ee" stroke="#5f93b4" stroke-width="4"/><g fill="#fff" stroke="#5f7f99" stroke-width="3"><rect x="26" y="50" width="14" height="14"/><rect x="44" y="44" width="16" height="16"/><rect x="64" y="51" width="12" height="12"/></g></svg>';
var ICON_NONE='<svg viewBox="0 0 100 100"><path d="M10 62 H90 L76 82 H24Z" fill="#cfe0ee" stroke="#5f93b4" stroke-width="4"/><path d="M38 24 L62 48 M62 24 L38 48" stroke="#e2574c" stroke-width="7" stroke-linecap="round"/></svg>';

NEXT.episode({
  id:'w2-crystal',title:'Getting the Salt Back',world:'w2',room:'2.6',age:'8+',
  scene:'saltYard',guest:'rozina',
  concepts:['crys-back','crys-catch'],words:['crystal','distillation'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'A sunny morning in the salt yard. A cup of lumps from the jar waits on the bench. Chipku is on the wall above it.'},
    {who:'kamal',face:'happy',say:'We use lumps from the jar, not the sherbet. The sherbet has rose syrup in it, and that would get in the way.'},
    {who:'rozina',face:'think',say:'Before we start, I weigh Zayan’s promise to be careful. The needle does not move.'},
    {who:'narrator',fx:'thud',say:'Zayan still will not take off his oven gloves. He picks up a spoon with both fists.'},
    {who:'zayan',face:'smug',say:'My new suspect is the Sun! It is going to steal our water. Sun, you are under arrest!'},
    {who:'rubab',face:'think',say:'The Sun does take water. Nine out of ten. Write that down.'},
    {who:'boondi',face:'cheer',holds:{rozina:'crystalDish'},say:'I watched the cup. Some bits wink and some do not. I will guard the dish from inside the scale pan. Meh-heh!'},
    {who:'kamal',face:'think',say:'The winking bits dissolve and the brown specks do not. Let us ask the jar. How do we get the winking stuff back on its own?'}
  ],
  predict:{q:'Clear salty water sits in a wide dish in the sun until it is dry. What is in the dish?',c:'crys-back',truth:'salt',opts:[
    {k:'salt',label:'Salt',icon:ICON_SALT},
    {k:'none',label:'Nothing at all',icon:ICON_NONE,m:'crys-air'}]},
  toyTip:'Build the plan for the lumps. Tap a step, then tap its box, from first to last.',
  toy:{type:'order',prompt:'If there is salt in the lumps, how do we get it back? Put the steps in order.',
    items:['Crush the gritty lumps','Add clean water','Stir until the shiny bits dissolve','Pour it through a paper filter','Leave the clear liquid in the sun','Collect the crystals'],
    hints:[
      'Big lumps hide stuff inside. Break them up before anything else, so water can reach every bit.',
      'Water comes once the lumps are crushed, and it must be there before you can stir.',
      'Stirring needs water in the cup. The shiny bits must dissolve before you filter.',
      'Filter once the shiny bits have dissolved, and before the sun dries the water away.',
      'Filter first, or the grit dries in the dish too. Let the sun dry the water away before you collect.',
      'There is nothing to collect until the water has dried away.']},
  reveal:[
    {who:'kamal',face:'happy',say:function(E){
      var a=E.pred==='salt'?'You said salt would be in the dish. ':'You said the dish would hold nothing. ';
      return a+'Your plan: crush, add water, stir, filter, dry, collect. '+(E.last&&E.last.misses?'You moved steps until they fitted, as detectives do. ':'')+'So we did just that.';}},
    {who:'narrator',fx:'sparkle',say:'Two sunny days later, the water has gone. In the dish sit tiny, hard, glassy shapes. Each one looks like a little cube.'},
    {who:'kamal',face:'happy',say:'Each one is a {{crystal}}. The water dried away, and the stuff that had dissolved was left behind.'},
    {who:'rozina',face:'think',holds:{rozina:'crystalDish'},say:'Look through my magnifying glass. Salt makes cubes. Sugar crystals have slanted sides. So the jar held salt. Dry the water slowly, and the cubes grow bigger.'},
    {who:'rubab',face:'happy',say:'Not a guess now. Proof. Ten out of ten. Write that down.'},
    {who:'zayan',face:'wow',say:'The water went into the air! Remember our crying window? There, water from the air came back as drops.'},
    {who:'kamal',face:'happy',say:'So to keep the water too, turn it to {{water-vapour|water vapour}}, a gas you cannot see. Then cool it and catch the drops. That is {{distillation}}. The salt stays behind.'},
    {who:'boondi',face:'happy',say:'I guarded the dish all the time. With my eyes shut. Meh-heh!'},
    {who:'rozina',face:'happy',say:'One goat, asleep in my scale pan. I do not sell those.'}
  ],
  why:[
    {q:'But WHY did the salt stay behind?',a:'In the sun, water turns into a gas and leaves. Salt does not, so it is left in the dish.'},
    {q:'Where else is salt made like this?',a:'In wide, shallow, sunny ponds of salty water. The sun and air take the water, and the salt stays.'},
    {q:'Is all salt white?',a:'No. Pakistan’s Khewra mine is the second largest salt mine in the world. Its salt is often pink, from tiny amounts of other minerals.'},
    {q:'Is shop salt pure?',a:'Not quite. It usually has a pinch of something added to stop it clumping. To a chemist, pure salt is salt and nothing else.'}
  ],
  turn:[
    {type:'teach',c:'crys-back',q:'Boondi asks: “When the salty water dries up in the sun, where does the salt go?” What do you tell her?',
      opts:[{t:'It floats up into the air with the water',m:'crys-air'},'It stays in the dish, often as crystals',{t:'It is lost for ever, as it had dissolved',m:'crys-lost'}],a:1,
      why:'The water leaves as vapour. The salt is left behind.',hint:'What did you see in the dish after two sunny days?'},
    {type:'fill',c:'crys-back',q:'When salty water dries up, the salt is left as little cubes called ___.',
      bank:['crystals','filtrate','vapour'],a:'crystals',
      why:'They are solids with flat sides, so they are crystals.',hint:'It is the word for a solid with flat sides.'},
    {type:'order',c:'crys-catch',q:'Put the journey of the water in distillation in order.',items:['Salty water is warmed','Water turns into vapour','The vapour meets something cool','Drops of water are caught'],
      why:'The water leaves as vapour, cools into drops and is caught. The salt stays behind.',hint:'It has to become a gas before it can become drops again.'},
    {c:'crys-back',q:'Two matching dishes hold the same salty water. One dries in a cool room, one in hot sun. Which gets bigger crystals?',
      opts:[{t:'The dish in hot sun, drying very fast',m:'crys-fast'},{t:'Neither, as the salt cannot come back',m:'crys-lost'},'The dish in the cool room, drying slowly'],a:2,
      why:'The slower the water dries, the larger the crystals.',hint:'What did Rozina say about slow drying?'},
    {c:'crys-back',q:'Zayan finds filter paper with even smaller holes. Can it catch the salt that is dissolved in water?',
      opts:['No, the salt passes through with the water',{t:'Yes, as smaller holes catch smaller things',m:'crys-sieve'},{t:'No, as that salt is now gone for ever',m:'crys-lost'}],a:0,
      why:'Dissolved salt goes through filter paper. Drying the water away gets it back.',hint:'What did the paper filter let through?'},
    {c:'crys-catch',q:'Salty water is turned to vapour, cooled and caught. What are the caught drops like?',
      opts:[{t:'As salty as the water they came from',m:'crys-salty'},'Plain water, as the salt stayed behind',{t:'A bit salty, as some salt flew up too',m:'crys-air'}],a:1,
      why:'The salt does not turn into vapour, so the drops are pure water.',hint:'Did the salt leave the first pot?'},
    {c:'crys-back',transfer:true,q:'Sea water splashes Zayan’s black cap. When the cap has dried, it has white marks. What are they?',
      opts:[{t:'Chalk, as sea salt flew off with the water',m:'crys-air'},{t:'Soap, as dissolved salt cannot come back',m:'crys-lost'},'Salt, left behind as the water dried away'],a:2,
      why:'The water left the cap and the salt stayed on it.',hint:'What was in the sea water before it dried?'}
  ],
  more:[
    {c:'crys-back',q:'Rubab spills salty water on a black tray. A week later the water has gone. What is on the tray?',
      opts:[{t:'Nothing, as the salt flew off as well',m:'crys-air'},'White salt, left where the water was',{t:'Nothing, as dissolved salt is lost',m:'crys-lost'}],a:1,
      why:'The salt stays behind when the water dries.'},
    {type:'fill',c:'crys-back',q:'To get dissolved salt back, let the water ___.',bank:['dry away',{t:'go through paper',m:'crys-sieve'},'be stirred'],a:'dry away',
      why:'The water leaves and the salt stays.'},
    {c:'crys-catch',q:'A sailor has salty sea water and wants water with no salt in it. What would work?',
      opts:['Turn it to vapour, cool it and catch it',{t:'Pour it through filter paper many times',m:'crys-sieve'},{t:'Nothing, as the vapour carries salt too',m:'crys-air'}],a:0,
      why:'Distillation leaves the salt behind.'},
    {c:'crys-catch',q:'After distillation of salty water, where is the salt?',
      opts:[{t:'In the drops that were caught',m:'crys-salty'},{t:'Up in the air with the vapour',m:'crys-air'},'Still in the pot where it started'],a:2,
      why:'Only the water turned into vapour.'}
  ],
  recall:[
    {c:'filt-through',q:'Drink powder is dissolved in water and poured through filter paper. What comes through?',
      opts:[{t:'Plain water, as the powder is stopped',m:'filt-salt'},'The water and the powder together',{t:'Nothing, as the paper soaks it all up',m:'filt-soak'}],a:1,
      why:'A dissolved solid goes straight through with the water.',hint:'Are there any bits big enough to be stopped?'},
    {c:'vap-up',q:'A thin layer of rain water lies in a pan on a roof. The day is mild. By evening the pan is dry, with no leak. Why?',
      opts:[{t:'Someone must have boiled it all away',m:'vap-boil'},{t:'The water just stopped being anything',m:'vap-gone'},'Its top slowly turned into a gas'],a:2,
      why:'Water evaporates from its surface without boiling.',hint:'Think of a puddle on a cool day.'},
    {type:'num',c:'full-count',q:'7 spoons of salt go into a small bowl of water. After stirring, 4 stay at the bottom. How many spoons dissolved?',a:3,unit:'spoons',min:0,max:15,step:1,wrong:{'7':'full-all'},
      why:'7 take away 4 is 3.',hint:'Take the left-over away from what went in.'}
  ],
  gadget:{id:'crystalDish',name:'Crystal Dish',line:'A wide dish that lets water leave and keeps what stays. Boondi thinks it is a bed.'},
  next:{beats:[
    {who:'rubab',face:'think',say:'The jar held salt. The label said sugar. So who wrote the label?'},
    {who:'narrator',fx:'swish',say:'Nobody answers. Zayan looks at his oven gloves. A drop of water has landed on the label, and the black ink is turning blue at the edges.'}
  ],teaser:'Coming next: The Secret in the Black Ink'}
});
})();
