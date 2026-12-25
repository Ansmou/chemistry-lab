/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Chemistry.
   Planning notes (outside git): chemistry-notes/PACK.md, PLAN.md and BRIEFING-WORLD1.md. */
window.PACK={
  /* ---- identity ---- */
  subject:'Chemistry',                  /* shown on the grown-ups page */
  syllabus:'a story-led first look at the ideas behind Cambridge IGCSE Chemistry 0620 (O Level 5070 is close); foundation coverage only',
  title:'Chemistry',                    /* browser tab + og title */
  sign:['Colour Lane','Sherbet House'], /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'chemLab_',                 /* NEVER change after publishing */
  voiceLang:'en-GB',                    /* device voice for "Say it" */
  wordsLabel:'chemistry words',
  openWorlds:true,                      /* every world's first chapter is open from the start */

  /* ---- the cast (Colour Lane: a made-up craft lane inside an old walled city; the Sherbet House stands at its corner).
     kamal = teacher, zayan = asker, rubab = riddler, boondi the goat kid (she) = pupil, chipku the gecko (he) never speaks.
     pervaiz is the World 1 GUEST: not on PACK.stage, he joins a chapter via episode.guest or a beat's who.
     His ice tongs are his default hold, but the drawing leaves them out in the lane (js/art-pack.js), so World 1 chapter 1 shows him with empty hands.
     rozina (Bibi Rozina, the salt and spice seller) is the World 2 GUEST: she stands on stage in chapters 1, 5, 6 and 7.
     sajawal (the potter) is the World 3 GUEST: he stands on stage in chapters 1, 3, 5 and 6.
     voice = [pitch Hz, loudness]. Later guests (nargis, haider, shaheen) are added with their worlds. ---- */
  cast:{
    kamal:{name:'Chacha Kamal',art:'kamal',color:'#f8c6d6',voice:[150,.3],hold:'ladle'},
    zayan:{name:'Zayan',art:'zayan',color:'#9fe0d6',voice:[310,.4],hold:'magnifier'},
    rubab:{name:'Rubab',art:'rubab',color:'#ffe08a',voice:[275,.35],hold:'caseBook'},
    boondi:{name:'Boondi',art:'boondi',color:'#f6dcb4',voice:[560,.3],small:true,sfx:'pop'},
    chipku:{name:'Chipku',art:'chipku',color:'#cfe6b4',voice:[110,.2],small:true},
    pervaiz:{name:'Pervaiz',art:'pervaiz',color:'#b9d8fb',voice:[170,.35],hold:'iceTongs'},
    rozina:{name:'Bibi Rozina',art:'rozina',color:'#f6c3a0',voice:[225,.35],hold:'scoop'},
    sajawal:{name:'Sajawal',art:'sajawal',color:'#e6c3a0',voice:[135,.35],hold:'clayPot'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'kamal',asker:'zayan',pupil:'boondi',riddler:'rubab'},
  avatars:['zayan','rubab','boondi'],   /* buddies on the "Who is exploring?" screen */
  /* everything inside x 226..574: that is all a tall phone shows. Boondi stands on the floor by the half door (left);
     Chipku clings to the wall (right): under the clock in the Sherbet House, on the window in the pantry, on the handcart's roof in the lane.
     withGuest keeps both of them in their places when a guest joins (the engine would otherwise put them on the floor at the right). */
  stage:{
    people:{zayan:[306,.85],kamal:[410,.97],rubab:[514,.85]},
    small:{boondi:[247,334,.44],chipku:[558,186,.3]},
    withGuest:{people:{zayan:[292,.62],kamal:[364,.72],rubab:[436,.62]},small:{boondi:[246,334,.36],chipku:[558,186,.3]},guest:[508,.74]}
  },
  scene:'sherbetHouse',                 /* the home scene; chapters and beats move elsewhere with scene:'pantry', 'lane', 'sunnyRoof', 'saltYard', 'potteryYard', 'ironGate' or 'newGate' */

  /* ---- worlds: one crate each on the bench, in order. All six are listed so the home screen shows the whole plan;
     a world with no chapters yet shows "soon". Later worlds are added to, never renumbered. ---- */
  worlds:[
    {id:'w1',name:'What Things Are',prop:'iceBird',serial:'The Case of the Vanishing Bird'},
    {id:'w2',name:'Mix and Unmix',prop:'sherbetJug',serial:'The Case of the Cloudy Sherbet'},
    {id:'w3',name:'Changes',prop:'rustyGate',serial:'The Case of the Orange Painter'},
    {id:'w4',name:'Sour and Soapy',prop:'spottedScarf',serial:'The Case of the Spotted Scarf'},
    {id:'w5',name:'The Element Map',prop:'elementTile',serial:'The Case of the Missing Tile'},
    {id:'w6',name:'The Spring Fair',prop:'fairWheel',serial:'The Case of the Silent Fair'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Mind the goat. She is not allowed near the jars.','Ah, {name}! Chacha Kamal has a new sherbet and a new mystery.','Onion and mint sherbet? No? A mystery, then. Pick a crate!'],
    soon:['That crate is still nailed shut.','Not ready yet. Boondi chewed the label off that one.'],
    riddleCrate:'Rubab’s Riddles',
    riddleIntro:['Rubab opens the Case Book. Riddle first. Story after.','Rubab taps her pencil. “Answer me, and then you may pass.”'],
    riddleOpen:'Rubab clears her throat. Riddle time! Write that down.',
    riddleDone:'Rubab gives that ten out of ten. “I am writing that down.”',
    riddleStep:'Rubab closes the Case Book. The story can begin!',
    confHint:'Good detectives always say how sure they are.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are.',
    gadgetTitle:'A new gadget for the Sherbet House!',
    gadgetBtn:'Put it on the shelf ➤',
    askWho:'a grown-up'
  },

  /* ---- the home-language helper on word cards: OFF (owner's decision, 22 Dec 2026). Writers add no ur:'...' words. ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'Chemistry is a story-led first look at chemistry for children aged 8 to 12. It starts with everyday things: what they are made of, solids, liquids and gases, then mixing things and getting them apart again, and then changes that make new stuff, such as baking, burning and rusting. It follows the ideas behind Cambridge IGCSE Chemistry 0620 (O Level 5070 is close), but it covers the foundations only. It is not full syllabus coverage, not exam practice, and it makes no claim to make a child exam-ready. Every “try it at home” idea uses water, food or safe kitchen things and is meant to be done with a grown-up: no flames, no hot liquids, no cleaning products, and never mix household chemicals. The candle, the kiln and the sealed bag in the third world are on the screen only. Some numbers in the toys are pretend, and the screen says so. Colour Lane and the Sherbet House are made up.',links:[]},

  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/chemistry/'},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort','order']
};
