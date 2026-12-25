/* World 3 "Changes", chapter 1 (3.1): Can You Undo It? Sort toy: easy to undo, or no easy way back? */
(function(){
PL.word({id:'reversible',w:'reversible',say:'ri-VUR-si-bul',room:'3.1',mean:'Can be undone, so you get back the stuff you began with.',ex:'Freezing water is reversible: let the ice melt, and you have water again.',root:'From a Latin word for turning back.',formal:'A reversible change is one that can be undone to give back the starting substances.'});
PL.word({id:'irreversible',w:'irreversible',say:'i-ri-VUR-si-bul',room:'3.1',mean:'Cannot be undone in any easy way.',ex:'Burning toast is irreversible: nobody can turn it back into soft bread.',root:'“Ir” at the front means not, so: not able to turn back.',formal:'An irreversible change is one that cannot easily be undone. New substances have usually been made.'});

NEXT.concept({id:'undo-back',name:'Changes you can undo',world:'w3',room:'3.1',sum:'Some changes can be undone, such as melting, freezing, dissolving and folding. You get back the stuff you began with.',dinner:'What have you changed today that you could change back?',home:'With a grown-up, put a little water in a plastic cup in the freezer overnight. Next day, let it melt on the table. What did you get back?'});
NEXT.concept({id:'undo-stay',name:'Changes with no way back',world:'w3',room:'3.1',sum:'Some changes, such as baking, burning and an apple going brown, make something new. They have no easy way back.',dinner:'Which foods on the table could never be turned back into what they were?',home:'With a grown-up, leave a slice of apple on a plate for an hour. Look at its colour. Can you get the fresh colour back? This is for looking at, not for tasting.'});

NEXT.misc({id:'undo-none',c:'undo-back',kid:'Freeze some water, then let it melt. It is water again, so some changes do go back.',parent:'Children may think that once a thing looks different it is changed for good.',talk:'Ask: if we fold this napkin, how could we undo it?'});
NEXT.misc({id:'undo-new',c:'undo-back',kid:'It is easy to think a new shape means new stuff. Unfold a paper fan, and it is the same sheet of paper.',parent:'Children may think that a change of shape or state makes a new material.',talk:'Ask: is ice a different stuff from water, or water in another form?'});
NEXT.misc({id:'undo-all',c:'undo-stay',kid:'Cooling a boiled egg gives you a cold boiled egg. Some changes have no easy way back.',parent:'Children often expect every change to be undone by cooling, washing or waiting.',talk:'Ask: how could we turn toast back into bread? What happens when we try?'});
NEXT.misc({id:'undo-heat',c:'undo-stay',kid:'A cut apple goes brown on a cool plate. So a lasting change can happen with nothing hot nearby.',parent:'Children may link every lasting change with heat, because cooking is the example they know best.',talk:'Ask: what changed the apple slice, if nobody warmed it?'});

var SLICE=function(c,d){return '<svg viewBox="0 0 100 100"><path d="M10 30 Q50 14 90 30 Q88 84 50 88 Q12 84 10 30Z" fill="#d8402f"/><path d="M17 32 Q50 20 83 32 Q80 76 50 80 Q20 76 17 32Z" fill="'+c+'" stroke="'+d+'" stroke-width="2"/><ellipse cx="42" cy="48" rx="3.4" ry="6" fill="#5a3422"/><ellipse cx="58" cy="48" rx="3.4" ry="6" fill="#5a3422"/></svg>';};

NEXT.episode({
  id:'w3-undo',title:'Can You Undo It?',world:'w3',room:'3.1',age:'8+',
  serial:'The Case of the Orange Painter',
  opener:'Every week there is more orange on the potter’s gate. Nobody has ever seen the painter. Who is it?',
  scene:'ironGate',guest:'sajawal',
  concepts:['undo-back','undo-stay'],words:['reversible','irreversible'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Noon in Colour Lane, and the bricks are too hot to sit on. Straw hats on, everyone follows Sajawal the potter, who makes clay pots, to his gate.'},
    {who:'sajawal',face:'worry',say:'My iron gate was smooth and black. Now it has orange patches. Every week there are more, and I never see who does it.'},
    {who:'zayan',face:'smug',say:'Orange! Then I accuse an orange. The fruit. Case closed!'},
    {who:'rubab',face:'smug',say:'Fruit does not climb gates. One out of ten. I am writing that down.'},
    {who:'boondi',face:'think',say:'It does not smell of fruit. It smells like an old bucket. Meh-heh!'},
    {who:'narrator',say:'Rubab rubs a patch with a wet cloth. A little orange powder comes off, but the patch stays, and it feels rough.'},
    {who:'narrator',say:'Sajawal pats the pot in his arms and tells it not to worry. Chipku the gecko sits on the top hinge, the joint that lets the gate swing. A clay water pipe drips there.'},
    {who:'kamal',face:'think',say:'Some changes are easy to undo. Some have no easy way back. If we know which kind this is, we know what to look for. How do we tell?'}
  ],
  predict:{q:'A slice of apple has turned brown on a plate. Can you get the fresh slice back?',c:'undo-stay',truth:'no',opts:[
    {k:'yes',label:'Yes, wash it or cool it',icon:SLICE('#fff6d8','#e3cf96'),m:'undo-all'},
    {k:'no',label:'No, there is no easy way',icon:SLICE('#b98a52','#8a5f30')}]},
  toyTip:'Tap a change, then tap a box. Ask yourself: could I get back what I started with?',
  toy:{type:'sort',prompt:'Can it be undone?',
    bins:[{id:'back',label:'Easy to undo'},{id:'stay',label:'No easy way back'}],
    items:[
      {t:'Butter that has melted',bin:'back',m:'undo-none',hint:'Cool it down, and it is solid butter again.'},
      {t:'A baked roti',bin:'stay',m:'undo-all',hint:'A roti is a round flat bread. Can you squash it back into soft dough?'},
      {t:'Burnt toast',bin:'stay',m:'undo-all',hint:'Let it go cold. The black part does not turn back into bread.'},
      {t:'A paper fan you folded',bin:'back',m:'undo-new',hint:'Open it out. It is the same sheet of paper.'},
      {t:'Apple slice gone brown',bin:'stay',m:'undo-heat',hint:'Nothing warmed it, yet the fresh pale slice will not come back.'},
      {t:'Water frozen into ice',bin:'back',m:'undo-new',hint:'Let it warm up, and it is water again.'},
      {t:'Salt dissolved in water',bin:'back',m:'undo-none',hint:'Let the water dry away, and the salt is left behind.'},
      {t:'A boiled egg',bin:'stay',m:'undo-all',hint:'Cool it for as long as you like. It stays set.'}
    ]},
  reveal:[
    {who:'kamal',face:'happy',say:function(E){return (E.pred==='no'?'You said the brown apple slice has no easy way back. Kamaal! That means wonderful. ':'You said the brown apple slice could be made fresh again. There is no easy way to do it. ')+'The brown is new stuff. It was made where the cut apple met the air.';}},
    {who:'kamal',face:'happy',say:'A change you can undo is {{reversible}}. Melt butter, then cool it, and the same butter is back.'},
    {who:'kamal',face:'think',say:'A change with no easy way back is {{irreversible}}. Bake a roti, a round flat bread, and nobody can turn it into dough again.'},
    {who:'zayan',face:'think',say:'If I spill my drink, is that reversible?'},
    {who:'rubab',face:'smug',say:'It is reversible with a mop. By you. Four out of ten for the question.'},
    {who:'narrator',fx:'swish',say:'Sajawal washes the whole gate with a bucket of water. The dust goes. The orange stays, and the smooth black iron does not come back.'},
    {who:'sajawal',face:'think',say:'Paint from a pot would sit on top. Here, the iron itself has gone rough.'},
    {who:'rubab',face:'think',say:'Clue one. This is the kind of change with no easy way back. So something new may have been made. Write that down.'}
  ],
  why:[
    {q:'But WHY can nobody un-bake a roti?',a:'The heat turned the dough into new stuff. Cool the roti, and all you get is a cold roti.'},
    {q:'Does every lasting change need heat?',a:'No. The apple slice went brown on a cool plate. Some changes make new stuff with no warming at all.'},
    {q:'I tore a page. Is that new stuff too?',a:'No. You cannot un-tear it, yet each bit is still paper. So “no way back” is a good clue that new stuff was made, but not a perfect one.'}
  ],
  turn:[
    {type:'teach',c:'undo-back',q:'Boondi cannot decide. Zayan squashed his paper hat into a ball. Is the hat changed for good, or can that be undone? Help her.',
      opts:[{t:'For good: a ball is not the same stuff as a paper hat',m:'undo-new'},'It can be undone: open it up, and it is still paper',{t:'For good: once a thing has changed, it stays so',m:'undo-none'}],a:1,
      why:'It is the same paper in a new shape. It will be a bit creased, but it is a hat again.',hint:'What is the ball made of?'},
    {type:'fill',c:'undo-stay',q:'Baking, burning and boiling an egg have no easy way back. We call changes like these ___.',
      bank:[{t:'reversible',m:'undo-all'},'irreversible','insoluble'],a:'irreversible',uses:['irreversible'],
      why:'The front part “ir” means not. So irreversible means not able to turn back.',hint:'Look for the word that means not able to turn back.'},
    {c:'undo-back',q:'Which of these changes is reversible?',
      opts:[{t:'Paper burns to ash',m:'undo-all'},{t:'Batter bakes into a cake',m:'undo-all'},'Juice freezes into a lolly'],a:2,
      why:'Let the lolly melt, and you have juice again. Ash and cake have no way back.',hint:'Which one could you undo just by waiting?'},
    {c:'undo-stay',q:'A bowl of ice cream melts. An egg is fried. What is the difference?',
      opts:['The ice cream can be frozen again, but the egg stays fried',{t:'There is none: cool them both, and both go back',m:'undo-all'},{t:'There is none: both of them are now changed for good',m:'undo-none'}],a:0,
      why:'Melting can be undone by cooling. Frying an egg cannot.',hint:'Imagine putting both in the freezer.'},
    {c:'undo-stay',q:'A peeled banana goes brown on a cool plate. Rubab says that change is irreversible. Is she right?',
      opts:[{t:'No, a lasting change needs something hot to start it',m:'undo-heat'},{t:'No, rinse it and it will be pale again',m:'undo-all'},'Yes, the fresh pale banana will not come back'],a:2,
      why:'New brown stuff has been made, with no heating at all.',hint:'Think of the apple slice.'},
    {type:'num',c:'undo-back',q:'Five changes: ice melts, bread is toasted, a sock is folded, an egg is boiled, sugar dissolves in water. How many are easy to undo?',a:3,unit:'changes',min:0,max:5,step:1,wrong:{'0':'undo-none','5':'undo-all'},
      why:'Ice, sock and sugar can all go back. The toast and the egg cannot.',hint:'Try to undo each one in your head.'},
    {c:'undo-back',transfer:true,q:'High in the mountains, a wet towel on a line freezes hard and stiff overnight. What will the warm sun do to it?',
      opts:[{t:'Nothing, as a stiff towel is new stuff',m:'undo-new'},'Melt the ice, so the towel goes soft again',{t:'Nothing, as it has been changed for good',m:'undo-none'}],a:1,
      why:'Only the water in the towel froze. Freezing is reversible.',hint:'What made the towel stiff?'}
  ],
  more:[
    {c:'undo-back',q:'Kamal stretches a rubber band round a jar and later takes it off. What kind of change was the stretching?',
      opts:['Reversible: the band springs back to its old shape',{t:'Irreversible: a stretched band is made of new stuff',m:'undo-new'},{t:'Irreversible: no change can ever be undone',m:'undo-none'}],a:0,
      why:'It is the same rubber, and it goes back when you let go.'},
    {type:'fill',c:'undo-back',q:'Ghee, a butter used for cooking, sets when it is cool and goes runny when it is warm, again and again. So this change is ___.',bank:['reversible',{t:'irreversible',m:'undo-none'},'burning'],a:'reversible',
      why:'You can go both ways, so the change is reversible.'},
    {c:'undo-stay',q:'Which of these has no easy way back?',
      opts:[{t:'Folding up a clean shirt',m:'undo-none'},'Frying an egg in a pan',{t:'Melting a tray of ice cubes',m:'undo-none'}],a:1,
      why:'You can unfold a shirt and freeze water again. Nobody can un-fry an egg.'},
    {c:'undo-stay',q:'A slice of bread is toasted golden brown and then left to go cold. What will you have?',
      opts:[{t:'Soft white bread, now that it has cooled',m:'undo-all'},{t:'Soft white bread, if you sprinkle water on it',m:'undo-all'},'Cold toast, as the brown part will stay'],a:2,
      why:'Toasting made new brown stuff on the outside, and cooling does not undo it.'}
  ],
  recall:[
    {c:'crys-back',q:'A dish of salty water dries up on a sunny roof. The next day, rain fills the dish again. What is in the dish now?',
      opts:[{t:'Plain water, as the salt flew off in the sun',m:'crys-air'},'Salty water, as the salt stayed in the dish',{t:'Plain water, as salt that dissolves is gone',m:'crys-lost'}],a:1,
      why:'Only the water dried away. The salt stayed in the dish, and the rain dissolved it again.',hint:'What was left in the dish when it was dry?'},
    {c:'mix-many',q:'Rice and lentils fall into one bowl. Rubab picks out every lentil by hand. Why can she do that?',
      opts:['They were only mixed, so each stayed itself',{t:'They had made new stuff, which later fell apart',m:'mix-new'},{t:'They were one substance, as both are food',m:'mix-word'}],a:0,
      why:'In a mixture, the parts are side by side. They are not joined.',hint:'Did a lentil ever stop being a lentil?'},
    {c:'ink-split',q:'Kamal stirs red dye and yellow dye together to make orange ink. Water climbs up paper through a dot of it. What do you expect to see?',
      opts:[{t:'Any colours, as the water makes new ones',m:'ink-new'},{t:'Just orange, as this ink is a single colour',m:'ink-one'},'A red part and a yellow part, moved apart'],a:2,
      why:'The ink holds two dyes. The water carries them apart, but it does not make them.',hint:'What did Kamal put into the ink?'}
  ],
  gadget:{id:'undoCard',name:'Undo Card',line:'Hold it up to any change. One arrow turns back. The other arrow runs into a wall.'},
  next:{beats:[
    {who:'narrator',fx:'thud',say:'Zayan drops to his knees by the gate, with his nose almost on the ground. He calls out to Kamal: “Chacha!” That means uncle.'},
    {who:'zayan',face:'wow',say:'Sticky drops, right by the gate! Chacha, you spilt your lemon fizz here. The fizz did it!'},
    {who:'kamal',face:'think',say:'Then we ask the fizz itself. Back to the Sherbet House!'}
  ],teaser:'Coming next: The Fizz That Made a Gas'}
});
})();
