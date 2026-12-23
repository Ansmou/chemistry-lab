/* World 1 "What Things Are", chapter 4 (1.4): The Room That Was Not Empty. Canvas toy: push an upside-down tumbler with a paper ball under water, tilt it, lift it out. */
(function(){
PL.word({id:'air',w:'air',say:'AIR',room:'1.4',mean:'The gas all around us. We cannot see it, but it is real stuff that takes up space.',ex:'The balloon is big because it is full of air.',root:'From an old Greek word for the air around us.',formal:'Air is a mixture of gases, mostly nitrogen and oxygen.'});
PL.word({id:'diffusion',w:'diffusion',say:'dih-FYOO-zhun',room:'1.4',mean:'The way a gas or a liquid spreads out by itself into the space around it.',ex:'By diffusion, the smell of roti reached the stairs.',root:'From a Latin word meaning to pour out all around.',formal:'Diffusion is the spreading of particles from where there are many to where there are fewer.'});

NEXT.concept({id:'gas-room',name:'Air takes up space',world:'w1',room:'1.4',sum:'Air is real stuff. It takes up space, so water cannot fill a tumbler until the air can get out.',dinner:'Is an empty cup really empty?',home:'With a grown-up, push an upside-down plastic tumbler with a paper ball in it straight down into a washing-up bowl of water.'});
NEXT.concept({id:'gas-spread',name:'Gases spread and hide',world:'w1',room:'1.4',sum:'A gas spreads out by itself, and most gases cannot be seen.',dinner:'How did the smell of dinner get to you before the food did?',home:'With a grown-up, peel an orange at one end of a room. Ask someone far off to say when they smell it.'});

NEXT.misc({id:'gas-empty',c:'gas-room',kid:'It is easy to think a tumbler with no drink in it holds nothing. It holds air, and air takes up room.',parent:'Children often believe an empty container has nothing at all inside.',talk:'Ask: what comes out in bubbles when you dip an empty bottle?'});
NEXT.misc({id:'gas-wall',c:'gas-room',kid:'Tilt the tumbler and see: the same walls are still there, yet water gets in. It was the air that kept it out.',parent:'Children may think only the solid walls keep water out.',talk:'Ask: the mouth is open, so why does water not rush in?'});
NEXT.misc({id:'gas-see',c:'gas-spread',kid:'Many people first think unseen means not there. Most gases cannot be seen, yet they are real stuff.',parent:'Children often decide that something invisible does not exist.',talk:'Ask: how do you know wind is there if you cannot see it?'});
NEXT.misc({id:'gas-stay',c:'gas-spread',kid:'A smell does not wait where it started. The gas spreads out by itself until it reaches your nose.',parent:'Children may picture a gas staying where it was let out.',talk:'Ask: how did the smell of food get to your bedroom?'});

var WL=160,CX=245,HW=55,TH=125;

NEXT.episode({
  id:'w1-gas',title:'The Room That Was Not Empty',world:'w1',room:'1.4',age:'8+',scene:'pantry',
  concepts:['gas-room','gas-spread'],words:['air','diffusion'],
  hook:[
    {who:'narrator',fx:'whoosh',say:'Chacha Kamal (Chacha means uncle) carries in a deep bowl of water, a tumbler and a ball of paper.'},
    {who:'zayan',face:'wow',say:'A ghost took the bird! That is why the pantry is empty. Ghosts leave nothing behind.'},
    {who:'rubab',face:'smug',say:'Two out of ten.'},
    {who:'narrator',say:'Chipku is on the window again, as still as a painted gecko.'},
    {who:'zayan',face:'smug',say:'Look, this tumbler is empty too. Here, Rubab. A cup of nothing for you!'},
    {who:'rubab',face:'happy',say:'Thank you. I will save it for later.'},
    {who:'kamal',face:'happy',say:'Let us ask the stuff itself. I wedge this paper ball in the bottom of the tumbler. Then I turn the tumbler upside down.'},
    {who:'kamal',face:'think',say:'If I push it straight down under the water, what happens to the paper?'}
  ],
  predict:{q:'Push the tumbler straight down. The paper ball will be...',c:'gas-room',truth:'dry',opts:[
    {k:'dry',label:'Still dry',icon:ART.prop('tumbler')},
    {k:'wet',label:'Soaking wet',icon:'<svg viewBox="0 0 100 100"><path d="M50 14 C68 42 78 52 78 66 A28 28 0 0 1 22 66 C22 52 32 42 50 14Z" fill="#8ecbee" stroke="#3f86b8" stroke-width="4"/></svg>',m:'gas-empty'}]},
  toyTip:'Push the tumbler down, then tilt it. Turn on Show the air: the dots stand for air you cannot see.',
  toy:function(api){
    var S=api.state;
    S.depth=0;S.target=0;S.tilt=0;S.tilting=false;S.fill=0;S.wet=false;S.show=false;S.t=0;S.tt=0;S.saidDry=false;S.done=false;
    function say(s){api.say(s);}
    api.button('Push it down ▶',function(){
      if(S.wet||S.tilting){say('The ball is wet now. Lift it out for a fresh one.');return;}
      if(S.target===1){say('It is already under. Try tilting it.');return;}
      S.target=1;S.saidDry=false;if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.button('Tilt it',function(){
      if(S.target!==1){say('Push it down first.');return;}
      if(S.depth<1){say('Wait until it is right under the water.');return;}
      if(S.tilting||S.wet){say('The air has already escaped. Lift it out to try again.');return;}
      S.tilting=true;S.tt=0;if(window.SFX&&SFX.pop)SFX.pop();
    });
    api.button('Lift it out',function(){
      S.target=0;S.tilting=false;S.wet=false;S.fill=0;S.tilt=0;S.tt=0;
      say('Out it comes, with a fresh dry ball inside.');
    });
    api.toggle('Show the air',function(on){S.show=on;});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.depth<S.target){
        S.depth=Math.min(S.target,S.depth+dt*.9);
        if(S.depth>=1&&!S.saidDry){S.saidDry=true;say('The ball is still dry. The water got only a tiny way in.');}
      }else if(S.depth>S.target)S.depth=Math.max(S.target,S.depth-dt*1.2);
      if(S.tilting){
        S.tt+=dt;S.tilt=Math.min(1,S.tt/.6);S.fill=clamp((S.tt-.5)/2,0,1);
        if(S.fill>.9&&!S.wet){S.wet=true;if(window.SFX&&SFX.ding)SFX.ding();}
        if(S.tt>=2.8){S.tilting=false;say('Three big bubbles! The air got out, so the water got in.');if(!S.done){S.done=true;}api.ran({bubbles:3});}
      }
    });
    function glassPath(){
      ctx.beginPath();ctx.moveTo(-HW,0);ctx.lineTo(-HW+8,-TH+12);ctx.quadraticCurveTo(-HW+9,-TH,-HW+22,-TH);
      ctx.lineTo(HW-22,-TH);ctx.quadraticCurveTo(HW-9,-TH,HW-8,-TH+12);ctx.lineTo(HW,0);
    }
    function dots(x,y,w,h,n,seed){
      for(var i=0;i<n;i++){
        var px=x+((i*73+seed*31)%97)/97*w+Math.sin(S.t*2+i)*3,py=y+((i*41+seed*17)%89)/89*h+Math.cos(S.t*2+i*2)*3;
        circ(px,py,4,'#fffdf6','#5b6f86',1.5);
      }
    }
    function tag(x,y){rr2(x-22,y-18,44,25,8);ctx.fillStyle='#fffdf6';ctx.fill();txt('air',x,y,20,'#17395c','center');}
    api.onDraw(function(){
      ctx.fillStyle='#fbf3dc';ctx.fillRect(0,0,520,340);
      /* the bowl and its water */
      ctx.fillStyle='#8ecbee';ctx.beginPath();ctx.moveTo(98,WL);ctx.lineTo(392,WL);ctx.quadraticCurveTo(398,330,330,332);ctx.lineTo(160,332);ctx.quadraticCurveTo(92,330,98,WL);ctx.fill();
      ctx.strokeStyle='#8a6a48';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(98,135);ctx.quadraticCurveTo(88,332,160,334);ctx.lineTo(330,334);ctx.quadraticCurveTo(402,332,392,135);ctx.stroke();
      line2(100,WL,390,WL,'#2f79ab',3);
      txt('water',112,WL+24,18,'#12415f','left','800');
      if(S.show){dots(8,20,88,290,14,1);dots(400,100,104,220,16,2);tag(40,120);tag(455,200);}
      /* the tumbler, mouth down */
      var mouth=140+S.depth*165,ang=S.tilt*.35;
      var dry=mouth-Math.min(10,Math.max(0,mouth-WL)*.12),yW=dry+(mouth-122-dry)*S.fill;
      ctx.save();ctx.translate(CX,mouth);ctx.rotate(ang);glassPath();ctx.closePath();ctx.clip();
      ctx.rotate(-ang);ctx.translate(-CX,-mouth);
      ctx.fillStyle='#f4fbff';ctx.fillRect(0,0,520,340);
      if(mouth>WL){ctx.fillStyle='#8ecbee';ctx.fillRect(0,yW,520,340-yW);line2(120,yW,380,yW,'#2f79ab',3);}
      if(S.show){
        var airH=Math.min(yW,mouth)-(mouth-TH);
        if(S.fill<.6){dots(CX-42,mouth-TH+36,84,Math.max(10,airH-44),12,3);tag(CX,mouth-TH+70);}
      }
      ctx.restore();
      ctx.save();ctx.translate(CX,mouth);ctx.rotate(ang);
      /* the paper ball, wedged at the top */
      var by=-TH+22,wet=S.wet;
      circ(0,by,17,wet?'#b9c3d0':'#fffdf6','#6d6256',2.5);
      line2(-9,by-7,3,by+1,'#6d6256',1.5);line2(3,by+1,11,by-5,'#6d6256',1.5);line2(-7,by+9,8,by+7,'#6d6256',1.5);
      glassPath();ctx.strokeStyle='#4f86a8';ctx.lineWidth=4;ctx.stroke();
      ctx.restore();
      /* three big bubbles from the higher lip */
      if(S.tilting){
        for(var i=0;i<3;i++){
          var k=(S.tt-.5-i*.55)/1.1;if(k<=0||k>=1)continue;
          var bx=CX-HW-8+Math.sin(k*9+i)*6,bb=(mouth-30)+(WL-(mouth-30))*k;
          circ(bx,bb,15,'rgba(244,251,255,.95)','#2f79ab',3);
          if(S.show)txt('air',bx,bb+6,17,'#17395c','center');
        }
      }
      panel(384,8,128,44,'#fffdf6','#cfc6a8');
      txt(S.wet?'Paper: wet':'Paper: dry',448,37,19,S.wet?'#1d5f8f':'#7a5320','center');
      var where=S.wet?'Water got in':(S.depth>=1?'Under water':'Tumbler');
      txt(where,448,78,17,'#46647f','center','700');
    });
  },
  reveal:[
    {who:'kamal',face:'happy',say:function(E){return (E.pred==='dry'?'You said the ball would stay dry. Kamaal, it did! ':'You said it would get soaked. A fair guess, but straight down it stayed dry. ')+'The tumbler was already full of {{air}}.';}},
    {who:'kamal',face:'happy',say:'Air is a gas, and it takes up space. Only when I tilted the tumbler could the air bubble out and let the water in.'},
    {who:'narrator',scene:'sherbetHouse',fx:'swish',say:'Later, in the kitchen, Chacha opens a jar of cardamom, a sweet-smelling spice.'},
    {who:'boondi',face:'wow',scene:'pantry',say:'One minute later I can smell it, right here at the pantry door. Cardamom! Meh-heh!'},
    {who:'kamal',face:'cheer',say:'Nobody carried the smell to her. A gas spreads out by itself. That is called {{diffusion}}.'},
    {who:'rubab',face:'think',say:'So a room can hold stuff that nobody can see. Write that down. I am writing that down.'}
  ],
  why:[
    {q:'But WHY did a tiny bit of water get in?',a:'The water pushes on the trapped air and squashes it a little. The air still takes up nearly all the space.'},
    {q:'If air is stuff, why can I walk through it?',a:'Air flows, so it moves out of your way. Wave your hand fast and you can feel it push.'},
    {q:'Can any gas be seen?',a:'A few gases have a colour. Most gases, like air, cannot be seen.'},
    {q:'Does moving air help a smell along?',a:'Yes. A draught, which is moving air, carries it much faster. But even in still air, a gas slowly spreads by itself.'}
  ],
  turn:[
    {type:'teach',c:'gas-room',q:'Boondi says: "This tumbler is full of air." Zayan laughs and says it is empty. Who is right?',
      opts:[{t:'Zayan: no drink in it means nothing',m:'gas-empty'},'Boondi: air is in it, although unseen',{t:'Zayan: we see nothing, so nothing is there',m:'gas-see'}],a:1,
      why:'Boondi is right. Air fills the tumbler, even though we cannot see it.',hint:'Remember what kept the paper ball dry.'},
    {type:'fill',c:'gas-room',q:'Water could not fill the upside-down tumbler, because the space was already taken by ___.',bank:['air',{t:'nothing',m:'gas-empty'},'paper'],a:'air',why:'Two things cannot fill the same space, and the air was there first.',uses:['air'],hint:'What came out in the bubbles?'},
    {c:'gas-room',q:'Why did the paper stay dry when the tumbler went straight down?',
      opts:['The trapped air had no way to get out',{t:'The tumbler sides did it all alone',m:'gas-wall'},{t:'The tumbler was empty, so none got in',m:'gas-empty'}],a:0,
      why:'The air was trapped, and it took up the space, so the water could not reach the paper.',hint:'The mouth was open. What was in the way?'},
    {c:'gas-spread',q:'Roti, a flat bread, is cooking in the kitchen. You smell it on the stairs. Why?',
      opts:[{t:'A smell cannot move, so a roti is near',m:'gas-stay'},{t:'It is only a memory, as nothing is seen',m:'gas-see'},'The smelly gas spread out by itself'],a:2,
      why:'Gases spread out on their own, so the smell travels through the air.',uses:['diffusion'],hint:'Think of the cardamom jar.'},
    {c:'gas-spread',q:'An open jar on a shelf looks empty. What is in it?',
      opts:[{t:'Nothing, until you pour something in',m:'gas-empty'},'Air, which is a gas that you cannot see',{t:'No gas, because you cannot see one',m:'gas-see'}],a:1,
      why:'The jar is full of air. Most gases cannot be seen.',hint:'Think about the tumbler before it went under.'},
    {c:'gas-room',transfer:true,q:'You hold your thumb over the end of a bicycle pump and push the handle. It gets hard to push. Why?',
      opts:[{t:'The empty pump has nothing to move',m:'gas-empty'},{t:'The metal tube itself stops the handle',m:'gas-wall'},'Trapped air is in there and pushes back'],a:2,
      why:'The air cannot get out. It takes up space, and the more you squash it the harder it pushes.',hint:'Your thumb shuts something inside.'}
  ],
  more:[
    {c:'gas-room',q:'You squeeze a plastic bottle that has no drink in it, with its cap on. Why does it push back?',
      opts:['The air shut inside takes up space',{t:'Only the plastic can ever push back',m:'gas-wall'},{t:'It is empty, so the cap holds it stiff',m:'gas-empty'}],a:0,
      why:'With the cap on, the air cannot get out, so it is in the way.'},
    {type:'fill',c:'gas-room',q:'A balloon grows when you blow into it, because you are filling it with ___.',bank:['air',{t:'nothing',m:'gas-empty'},'water'],a:'air',why:'Your breath is air, and air takes up space.'},
    {c:'gas-spread',q:'Someone peels an orange by the door. Soon Rubab smells it by the window. Why?',
      opts:[{t:'The orange must have rolled over to her',m:'gas-stay'},'Its smell spread out through the air',{t:'She saw the peel and only imagined it',m:'gas-see'}],a:1,
      why:'The smell is a gas, and a gas spreads out by itself.'},
    {c:'gas-spread',q:'Chacha toasts cumin seeds in a pan. A while later, where is the smell?',
      opts:[{t:'Still sitting just above the pan',m:'gas-stay'},{t:'Gone, since nothing can be seen',m:'gas-see'},'Spread right round the whole kitchen'],a:2,
      why:'The smelly gas does not stay where it began. It spreads into the room.'}
  ],
  recall:[
    {c:'state-three',q:'Which of these would take the shape of a bottle?',
      opts:['Lassi, a yoghurt drink',{t:'A soft woolly sock',m:'state-hard'},'A short wooden peg'],a:0,
      why:'Lassi is a liquid, so it flows and takes the shape of the bottle.',hint:'Which one flows?'},
    {c:'state-grain',q:'Lentils pour into a pot with a rushing sound. What are they?',
      opts:[{t:'A liquid, because they pour in',m:'state-pour'},'Lots of small solid pieces','A gas that is rushing about'],a:1,
      why:'Each lentil keeps its own shape, so each one is a solid.',hint:'Pick up just one lentil.'},
    {c:'prop-job',q:'Zayan wants boots for splashing in puddles. Which material suits the job?',
      opts:[{t:'Steel, because it is the strongest one',m:'prop-best'},{t:'Paper, because it bends very easily',m:'prop-one'},'Rubber: it bends and keeps water out'],a:2,
      why:'Boots must bend and be waterproof. One good property is not enough.',hint:'List the two things a boot must do.'}
  ],
  gadget:{id:'airCatcher',name:'Air Catcher',line:'A tumbler held mouth down. It catches air, though you cannot see what you caught.'},
  next:{beats:[
    {who:'zayan',face:'happy',say:'Empty does not mean nothing. Air is there, and it takes up space. My cup of nothing was a cup of something!'},
    {who:'rubab',face:'think',say:'So an empty-looking pantry may still be holding something. Our ghost has just lost his job.'},
    {who:'narrator',fx:'swish',say:'Outside, a wheel squeaks. Squeak, squeak, stop. A cold draught comes in under the door.'},
    {who:'zayan',face:'worry',say:'That is Pervaiz! He wants his bird. What do we tell him?'}
  ],teaser:'Coming next: Somewhere Cold'}
});
})();
