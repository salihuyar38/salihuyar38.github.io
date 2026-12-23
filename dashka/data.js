// Everything people say, own and look like. Edit this file to change names, jokes and quests.
// Ids are stored in saved games: "olena" is Luiza, the Brazilian baker.
const WHO={
 dashka:{name:"Dashka",look:{skin:"#f0c8a4",hair:"#8a5a35",style:"long",hat:"wreath",top:"#f7f4ee",trim:"#c0392b",bottom:"#b5304a",skirt:1}},
 salih:{name:"Salih",look:{skin:"#e2ab84",hair:"#2a1e18",style:"short",hat:"chef",beard:"#5b4030",top:"#f7f4ee",trim:"#4f8a5a",bottom:"#3b4252",buff:1}},
 // what Salih wears on dates, away from the kitchen
 datesalih:{name:"Salih",look:{skin:"#e2ab84",hair:"#2a1e18",style:"short",beard:"#5b4030",top:"#2f5d50",trim:"#f0e6d2",bottom:"#2c3350",buff:1}},
 gymsalih:{name:"Salih",look:{skin:"#e2ab84",hair:"#2a1e18",style:"short",hat:"band",beard:"#5b4030",top:"skin",bottom:"#2f6db5",buff:1,weights:1}},
 olena:{name:"Luiza, baker",look:{skin:"#b97a50",hair:"#2a1a14",style:"long",top:"#f2c53d",apron:"#2f8f4e",bottom:"#2f4f8a",skirt:1}},
 taras:{name:"Taras, miller",look:{skin:"#e6b48e",hair:"#9a9a94",style:"short",hat:"cap",hatc:"#7d8a94",beard:"#b9b9b2",top:"#5f7f9a",apron:"#d8cdb4",bottom:"#4a4038"}},
 halyna:{name:"Granny Halyna",look:{skin:"#ecc2a2",hair:"#d8d8d4",style:"bun",hat:"scarf",hatc:"#c0392b",top:"#6a4c93",bottom:"#40305c",skirt:1}},
 petro:{name:"Petro, farmer",look:{skin:"#d99b70",hair:"#5a3a22",style:"short",hat:"straw",top:"#b5463c",apron:"#3f6296",bottom:"#3f6296"}},
 bohdan:{name:"Bohdan, carpenter",look:{skin:"#e2ab84",hair:"#a4502a",style:"short",beard:"#a4502a",hat:"cap",hatc:"#e0a526",top:"#477a55",bottom:"#6b5138"}},
 mia:{name:"Mia",look:{skin:"#a86f4c",hair:"#211a20",style:"long",hat:"cap",hatc:"#c21f5b",top:"#2b2d42",bottom:"#6d88a8"}},
 ivan:{name:"Ivan, fisherman",look:{skin:"#dba57f",hair:"#e6e2d8",style:"short",beard:"#e6e2d8",hat:"cap",hatc:"#e8c22e",top:"#e8c22e",bottom:"#33475b"}},
 linh:{name:"Linh, barista",look:{skin:"#eec6a0",hair:"#1f1b24",style:"bun",top:"#26282e",apron:"#2f5d3a",bottom:"#3a3d45"}},
 oksana:{name:"Oksana, Ruta",look:{skin:"#efc3a0",hair:"#6b3f22",style:"long",top:"#f7f4ee",apron:"#c8402f",bottom:"#2c3038"}},
 marko:{name:"Marko, florist",look:{skin:"#d9a47c",hair:"#3a2a20",style:"short",top:"#8a4f7d",apron:"#5d8f57",bottom:"#3d4a5c"}},
 solomiya:{name:"Solomiya, tailor",look:{skin:"#efc3a0",hair:"#3b2430",style:"long",top:"#e07a9a",bottom:"#5b2a4a",skirt:1}}
};
const ITEMS={flour:"Sack of flour",bread:"Pão de queijo",cat:"Murchyk",beet:"Beets",berry:"Strawberries",board:"Skateboard",plank:"Planks",fish:"River fish",matcha:"Matcha",sun:"Sunflowers"};
const OUTFITS=[
 {id:"vysh",name:"Vyshyvanka",cost:0,look:{}},
 {id:"sunny",name:"Sunflower dress",cost:40,look:{top:"#f2b632",trim:"#7a4a1e",bottom:"#f2b632"}},
 {id:"skate",name:"Skater hoodie",cost:60,look:{top:"#3d7ea6",trim:"#ffffff",bottom:"#2b2d42",skirt:0,hat:"cap",hatc:"#c21f5b"}},
 {id:"night",name:"Evening gown",cost:80,look:{top:"#3b2a6b",trim:"#ffd23f",bottom:"#3b2a6b"}}
];
const RANKS=["Matcha curious","Good company","Borscht champion","Town favourite","Heart of the town"];
// The story, in order. Ids are stored in saved games, so keep them ("picnic" is the Ruta date). "to" is where the gold arrow points: a person or a tile [x,y].
const STEPS=[
 {id:"meet",t:"A matcha date",g:"Salih is waiting outside his kitchen",to:"salih"},
 {id:"cafe",t:"A matcha date",g:"Go to Cà Phê Phin with Salih, east side of the square",to:"linh"},
 {id:"cafesit",t:"A matcha date",g:"Sit down at the table with the ube cake",to:[4,39]},
 {id:"olena1",t:"Bread for the borscht",g:"Say hello to Luiza at the bakery",to:"olena"},
 {id:"taras",t:"Bread for the borscht",g:"Fetch flour from Taras at the mill, west of the square",to:"taras"},
 {id:"olena2",t:"Bread for the borscht",g:"Take the flour back to Luiza",to:"olena"},
 {id:"halyna1",t:"Beets for the borscht",g:"Ask Granny Halyna on Garden Street for beets",to:"halyna"},
 {id:"cat",t:"Where is Murchyk?",g:"Find the grey cat somewhere on Garden Street",to:"cat"},
 {id:"halyna2",t:"Where is Murchyk?",g:"Bring Murchyk home to Granny Halyna",to:"halyna"},
 {id:"petro1",t:"Strawberries for dessert",g:"Ask Petro for strawberries at the farm",to:"petro"},
 {id:"berries",t:"Strawberries for dessert",g:"Pick 8 strawberries and dodge the geese",to:null},
 {id:"petro2",t:"Strawberries for dessert",g:"Show Petro your strawberries",to:"petro"},
 {id:"picnic",t:"The borscht date",g:"Meet Salih in front of Ruta on Garden Street",to:"salih"},
 {id:"bohdan1",t:"The broken bridge",g:"Talk to Bohdan at the river, east of the square",to:"bohdan"},
 {id:"planks",t:"The broken bridge",g:"Find 3 planks in the park, south of the square",to:"plank"},
 {id:"skate",t:"The skate date",g:"Salih is in the skate park. On a skateboard. Hurry",to:"salih"},
 {id:"bohdan2",t:"The broken bridge",g:"Bring the planks to Bohdan",to:"bohdan"},
 {id:"ivan1",t:"A boat for two",g:"Ask Ivan on the pier about his boat",to:"ivan"},
 {id:"boat",t:"The boat date",g:"Salih is waiting on the pier",to:"salih"},
 {id:"note",t:"Salih?",g:"Look for Salih at his kitchen",to:[29,17]},
 {id:"gym",t:"The gym date",g:"Find Salih at the gym, north of the market",to:"gymsalih"},
 {id:"dress",t:"Something to wear",g:"Pick an outfit at Solomiya's, in the market",to:"solomiya"},
 {id:"guests",t:"Everybody's invited",g:"Invite Marko, Granny Halyna and Taras to dinner",to:"guests"},
 {id:"dinner",t:"Dinner time",g:"Tell Salih that everybody is coming",to:"salih"},
 {id:"seat",t:"Dinner time",g:"Take your seat next to Salih",to:[28,23]},
 {id:"dance",t:"One dance",g:"Salih is waiting in the square",to:"salih"},
 {id:"stars",t:"Under the stars",g:"Walk with Salih to the bench by the fountain",to:[39,26]},
 {id:"free",t:"The town is yours",g:"Collect sunflowers, or repeat a date with Salih",to:null}
];
// What people say in the story, by step. Lines in one list are shown one after another.
const SAY={
 meet:["Hey Dashka! You look nice. I look like a man who has been standing here for only a normal amount of time.","So. You know Cà Phê Phin, the Vietnamese café with the plants in the window? They make really good matcha. I thought we could go. Like a date.","Not like a date. It is a date. I practised that sentence. Come on, I'll walk with you!"],
 // a conversation between several people: [who, line]
 cafe:[["linh","Welcome to Cà Phê Phin! A table for two? What can I get you?"],
  ["salih","The ube matcha is really good here. Get that one!"],
  ["dashka","Ube? What is that?"],
  ["salih","It's something like a potato. You have to try it."],
  ["dashka","You're taking me out for a potato?"],
  ["salih","A purple potato. In a matcha. Trust me."],
  ["linh","He's right, you know. Two ube matchas, coming up! Take the table by the shelf, I'll bring a slice of ube cake too. Two forks."]],
 // the phone buzzes at the table and Salih has to go
 leaving:[["salih","Wait, my phone. Reminder: \"Today, 11:00...\" Oh no. Oh no no no."],
  ["dashka","What happened?"],
  ["salih","The Ausländerbehörde! My appointment is today! I waited four months for it! It's in twelve minutes!"],
  ["dashka","Then run!"],
  ["salih","I'm so sorry! But the second date is later today: Ruta! It's a Ukrainian bistro in the Westend, modern and really creative."],
  ["dashka","Ruta? Why there?"],
  ["salih","You won a borscht in Code Park, remember? You landed the Mega Ramp and I still owe you the prize. Finish my potato! Bye!"]],
 afterLeaving:[["linh","Did he just run out with my napkin?"],
  ["dashka","Ausländerbehörde."],
  ["linh","Ah. Say no more. Nobody misses that appointment."],
  ["linh","Ruta is a good choice, though. Luiza from Brazil bakes the bread for their borscht. Go and say hello, you have time."],
  ["dashka","And I did win that borscht. Fair and square."]],
 awayNote:["\"At the Ausländerbehörde. My number is 214. They are at 37. S.\""],
 olena1:["Oi, Dashka! Ruta, with Salih? Finally! He has been buying one bread roll at a time just to talk about you.","They ordered my pão de queijo for tonight's borscht. Little cheese breads, like my grandma makes in Brazil. But my cassava flour is still at the mill. Could you fetch it from Taras?"],
 taras:["Cassava flour for Brazilian bread for a Ukrainian borscht for a date? That's a long way to say you like somebody.","Here, take the sack. Don't sneeze."],
 olena2:["Perfect. Give me one minute. Fine, twenty. Pão de queijo, still hot. Eat one now, that is how we do it in Brazil.","Take them to Ruta for me? It's up on Garden Street, here's the key. And they need beets. Granny Halyna grows the best ones."],
 halyna1:["Beets for Ruta's borscht? Of course, dear. The basket is packed.","But Murchyk was asleep in it, and now he has run off. Grey, round, very sure of himself. Could you find him?"],
 cat:["Mrrp.","Murchyk considers his options and climbs onto your shoulder."],
 halyna2:["Murchyk! You terrible, beautiful animal.","The beets are yours, dear. For dessert they'll want strawberries. Petro's farm is down the path to the west."],
 petro1:["Strawberries for a date? Take eight. That's four each, or eight if you don't tell him.","Watch the geese. If one bumps into you, it steals a berry. They have never been in love."],
 petro2:["Eight berries and all your fingers! Nobody beats my geese.","My nephew left this skateboard in the barn. You take it. Now go, you have a date."],
 picnic:["I'm back! Three hours, number 214, and then they sent me to a different room. But I made it.","So, this is Ruta. A Ukrainian bistro with a modern twist..","One borscht, as promised in Code Park. The champion goes first!"],
 ruta:[["oksana","Welcome to Ruta! Luiza's cheese bread, Halyna's beets, Petro's strawberries. Dashka, you basically stocked our kitchen."],
  ["salih","One borscht for the woman who landed the Mega Ramp, please."],
  ["dashka","And one for the man with number 214."],
  ["oksana","Two borscht with extra smetana. Here you go. Smachnoho!"]],
 picnicDone:["I cook borscht too, you know. Now I'm a little scared of mine.","I want to take you over the river next, but the bridge is broken. Maybe Bohdan knows something."],
 bohdan1:["The river took three planks. I have spares, but the kids borrowed them for the skate park.","One is on the concrete and two are in the hedge maze. Don't ask how. Here's the park key, go south from the square."],
 skate:["Dashka! Look, I'm skating! I'm standing on it, at least. It hasn't moved yet.","Mia says I have the balance of a wardrobe. Can you show me how you do it?"],
 skateDone:["Three tricks! I fell off while clapping.","Take the planks to Bohdan. I'll stay here a minute and find my dignity."],
 bohdan2:["Three planks! Stand back.","Bang. Bang. Ow. Bang.","Done. After you two. Ivan on the pier has a little boat, by the way. Very romantic, only leaks a bit."],
 ivan1:["My boat? For a date? Hmm. I've sat here since five and caught one boot.","Land me three fish and the boat is yours for the afternoon."],
 ivanDone:["Three! In one minute! I'm telling everybody they were mine.","Take the boat. Your chef has been on the pier for a while, pretending to look at the water."],
 boat:["Captain Dashka! I packed snacks and I can't swim very well. Both facts are important.","People leave paper lanterns on the river. Let's catch some!"],
 boatDone:["I'm going to cook tonight. For you, and for the whole town, so everybody sees how happy I am.","Come by the kitchen in a bit!"],
 note:["\"Dashka! I had an hour before tonight, so I went to the gym. S.\"","Under that, in smaller letters: \"Come and laugh at me. It's arm day.\""],
 gym:["You came! Good. I told myself: if she comes to the gym, everything will be fine.","Eight more. Lift with me? I'll count, you do the timing."],
 gymDone:["Eight! We're a very strong couple of people.","I'll run home and start the borscht. You go to Solomiya, she has something for you. I only said your name four times."],
 dress:["There she is! Salih was here. He said \"something as nice as her\" and then he walked into the door.","Pick one outfit for tonight. It's already paid for."],
 dressDone:["Oh, that's the one.","Now go and invite the people who never read their messages: Marko next door, Granny Halyna and Taras."],
 marko:["Dinner? With everyone? I'll bring flowers. I always bring flowers. I have a problem.","Salih buys sunflowers here every Friday, you know. Now I see why."],
 halyna:["Dinner! I'll wear the good scarf. Murchyk will wear nothing, as usual."],
 taras_inv:["For the whole town? Is there borscht? Then I was always coming."],
 dinner:["Everybody's coming? Everybody? Okay. I'm calm. I'm stirring.","The table is set in the square and I kept the chair next to mine. It has your name on it. In flour."],
 seat:["You made it! Bread, fish, strawberries, my borscht. And of course I made baklava too."],
 dance:["They're all still eating. Nobody's watching.","Okay, everybody's watching. Dance with me anyway?"],
 danceDone:["You only stepped on me twice. I counted them as hugs.","Walk with me to the fountain? It's quiet there and the sky is really clear."]
};
// Questions during dates. Each answer is [what Dashka says, how Salih reacts, how he remembers it at the end].
const ASK={
 cafesit:["So, be honest. How is the ube matcha?",[["Like a garden, in a good way","A garden! I'm writing that on the menu.","you said ube matcha tastes like a garden"],["Best potato I ever drank","I knew it! Nobody believes me about the potato.","you said it was the best potato you ever drank"],["Better because you're here","I need a second. I'm fine. I'm just going to look at this cup.","you said the matcha was better because I was there"]]],
 picnic:["So? Was it worth the Mega Ramp?",[["Best prize I ever won","Better than the badge? Okay, wow. Better than the badge.","you said the borscht was the best prize you ever won"],["It needs more smetana","Oksana! Emergency! She needs more smetana!","you asked for more smetana, twice"],["Next time you cook it","Me? Tonight? Deal. I'm making the big pot.","you wanted to try my borscht too"]]],
 skate:["What do we call that last trick?",[["The Flying Borscht","The Flying Borscht! I'm putting it on a T-shirt.","you invented the Flying Borscht"],["The Salih, because it falls over","Hey! Okay. Yes. That's accurate.","you named a falling trick after me"],["Our trick","Our trick. I like how that sounds.","we got a trick of our own"]]],
 boat:["If this river went anywhere, where would we go?",[["To the sea","Then I'm learning to swim. Starting Monday.","you wanted to go all the way to the sea"],["Around the world, slowly","Slowly is good. I packed a lot of snacks.","we planned to row around the world, slowly"],["Right back here","Right back here. Yeah. Me too.","you'd choose to come right back here"]]],
 gym:["Be honest, did the arms impress you?",[["A little bit","A little bit! I'll take a little bit!","my arms impressed you a little bit"],["The counting impressed me more","I practised up to eight. Nine is still hard.","you liked my counting"],["I came for the snacks","There's half a banana. It's yours.","you came to the gym for snacks"]]],
 dance:["What was the best part of today?",[["The matcha","Then we go back tomorrow. And the day after.","your favourite part was the matcha"],["The dancing","Even my feet? Even my feet!","your favourite part was the dancing"],["All of it","All of it. Even the geese. Okay, not the geese.","your favourite part was all of it"]]]
};
const DATES=[
 {id:"cafesit",t:"Cà Phê Phin",c:"The first one. Two ube matchas. She said yes to the potato.",at:[0,0]},
 {id:"picnic",t:"Borscht at Ruta",c:"The prize from Code Park. Two bowls, extra smetana.",at:[0,0]},
 {id:"skate",t:"Skate park",c:"One of them can skate.",at:[18,34]},
 {id:"boat",t:"Lanterns on the river",c:"Captain Dashka and her crew of one.",at:[42,25]},
 {id:"gym",t:"Arm day",c:"Eight reps. He says nine.",at:[50,4]},
 {id:"dance",t:"A dance in the square",c:"Everybody was watching.",at:[26,16]},
 {id:"stars",t:"By the fountain",c:"They found a heart in the sky.",at:[36,24]}
];
// Small talk when a person has nothing to do with the current step.
const CHAT={
 salih:["This spoon has to shine. I've been polishing it for ten minutes."],
 olena:["In Brazil we say: the first batch is for the baker. Okay, I say it."],
 taras:["Wind's good today. The mill does the work and I take the credit."],
 halyna:["Murchyk caught a leaf this morning. He was very proud. I pretended it was a mouse."],
 petro:["Geese are better than dogs. A dog can be bribed."],
 bohdan:["The bridge is out. The market is right there and I can't reach a single coffee."],
 mia:["Welcome to the park. If you fall, get up like you meant it."],
 ivan:["Shh. The fish can hear us. They mostly hear me."],
 linh:["Good coffee drips slowly. So does Salih when he has to say something nice."],
 oksana:["The borscht sleeps one night before we serve it. Then it knows what it wants."],
 marko:["Roses are fine. Sunflowers are honest."],
 solomiya:["Walk slowly past my window. It's good for business."],
 gymsalih:["Almost done. I've been almost done for an hour."]
};
const DINNER={
 salih:"Same time tomorrow? I'll pretend I just happened to be there.",olena:"I knew it since the second bread roll.",
 taras:"I don't dance. Ask me again after the second bowl.",halyna:"Murchyk is under the table. We are all pretending not to know.",
 petro:"I left the geese at home. They are furious.",bohdan:"I built this table this afternoon. Don't lean on that corner.",
 mia:"He practised that one trick for an hour, you know. He still can't do it.",ivan:"The fish was THIS big. You were there. Tell them.",
 linh:"Your table is free tomorrow. I'll save you the ube cake.",marko:"The flowers on the table? From Salih. He asked me not to tell you.",
 solomiya:"Everybody dressed up. I have never been so happy."
};
