/* who somebody is changes over the year. ROLE[id]=[[day,'…'],…]: each line replaces the one before it, once that day's been read. */
const ROLE={
 andrey:[[31,'Aide to General {=kutuzov}'],[68,'Aide to General {=kutuzov}. He was left behind at Austerlitz'],[77,'He’s home from the war, and his wife has died'],[109,'He’s in Petersburg, helping to redesign Russia'],[128,'He’s engaged to {=natasha}, and it’s a secret'],[165,'He isn’t engaged any more'],[193,'He commands a regiment'],[226,'A colonel, badly wounded at Borodino'],[278,'{P:marya}’s brother. He died at Yaroslavl, in the fall of 1812']],
 pierre:[[50,'Suddenly he’s a count, and one of the richest men in Russia'],[51,'{=bezukhov}. He’s very rich, and he’s married to {=elen}'],[74,'{=bezukhov}. He’s very rich, and he’s left his wife'],[88,'{=bezukhov}. He’s very rich, and he’s a Freemason'],[145,'{=bezukhov}. He’s very rich, and everybody’s fond of him'],[246,'{=bezukhov}. He’s hiding in Moscow'],[262,'{=bezukhov}. The French have arrested him, and they don’t know who he is'],[272,'{=bezukhov}, a prisoner of the French'],[308,'{=bezukhov}. He’s been set free'],[328,'{=bezukhov}. He’s a widower, and everybody’s fond of him']],
 marya:[[25,'{P:andrey}’s sister. She lives in the country, with their father'],[146,'{P:andrey}’s sister. She looks after their father'],[197,'{P:andrey}’s sister. She’s lost her father, and her home'],[278,'{P:andrey}’s sister. She’s bringing up his son'],[319,'{P:andrey}’s sister, and {=natasha}’s closest friend']],
 oldprince:[[25,'{P:andrey}’s father. He lives in the country, by the clock'],[197,'{P:andrey}’s father. He died in August 1812']],
 bezukhov:[[24,'One of the great men of Catherine the Great’s time, and {=pierre}’s father']],
 elen:[[51,'{=vasili}’s daughter, and {=pierre}’s wife'],[113,'{=pierre}’s wife. She has the best parties in Petersburg'],[264,'{=pierre}’s wife. She had the best parties in Petersburg']],
 lise:[[77,'{P:andrey}’s wife. She died when their son was born']],
 natasha:[[69,'The Rostovs’ younger daughter. She sings'],[117,'The Rostovs’ younger daughter. She’s sixteen'],[128,'The Rostovs’ younger daughter. She’s engaged to {P:andrey}'],[159,'The Rostovs’ younger daughter. She’s broken off her engagement'],[182,'The Rostovs’ younger daughter. She’s been very ill'],[240,'The Rostovs’ younger daughter. She’s twenty now'],[260,'The Rostovs’ younger daughter. She’s nursing {P:andrey}'],[278,'The Rostovs’ younger daughter. She nursed {P:andrey} until he died'],[331,'The Rostovs’ younger daughter. She’s staying in Moscow with {P:marya}']],
 nikolai:[[32,'The Rostovs’ elder son, in the hussars'],[178,'The Rostovs’ elder son, a captain in the hussars']],
 sonya:[[55,'The Rostovs’ niece. She’s in love with {=nikolai}'],[143,'The Rostovs’ niece. {=nikolai}’s promised to marry her'],[269,'The Rostovs’ niece. She’s let {=nikolai} off his promise']],
 petya:[[55,'The youngest Rostov'],[186,'The youngest Rostov. He’s fifteen, and he wants to join the army'],[206,'The youngest Rostov. He’s fifteen, and he’s joined the army'],[301,'The youngest Rostov. He’s an officer now, and he can’t believe his luck'],[308,'The youngest Rostov. He was killed at sixteen, in a raid at dawn']],
 crostov:[[276,'He used to be the most generous host in Moscow']],
 toll:[[232,'One of {=kutuzov}’s staff. He draws up the plans. A real person']],
 morel:[[325,'{=ramballe}’s orderly, and he can sing']],
 vera:[[116,'The Rostovs’ elder daughter. She’s married to {=berg}']],
 crostova:[[55,'Mother of {=vera}, {=nikolai}, {=natasha} and {=petya}'],[319,'The mother of the Rostovs. She’s lost her youngest son']],
 karataev:[[311,'An old soldier. He was a prisoner with {=pierre}, and they shot him on the road']],
 ramballe:[[325,'A French officer. {=pierre} saved his life in Moscow, and some Russian soldiers saved it again']],
 julie:[[25,'{P:marya}’s friend, and rich'],[149,'{P:marya}’s old friend. She’s very rich, and she’s marrying {=boris}'],[169,'{=boris}’s wife, and very rich']],
 boris:[[56,'{=annamikh}’s only son. He’s getting on nicely'],[149,'{=annamikh}’s only son. He’s marrying {=julie}’s money'],[169,'{=annamikh}’s only son. He married {=julie}’s money']],
 berg:[[116,'{=vera}’s husband. His favorite subject is himself']],
 bazdeev:[[86,'An important Freemason'],[145,'An important Freemason. {=pierre} thought the world of him']],
 denisov:[[132,'{=nikolai}’s old captain, who can’t say his r’s'],[300,'He leads a band of partisans, and he can’t say his r’s']],
 kutuzov:[[75,'He was in command at Austerlitz. A real person'],[195,'Commander in chief. A real person'],[327,'He was commander in chief in 1812, and he died the next spring. A real person']],
 bagration:[[190,'He commands the Second Army. A real person'],[224,'He commanded the Second Army, until Borodino. A real person'],[281,'He commanded the Second Army, and died of his wounds after Borodino. A real person']],
 timokhin:[[194,'One of {P:andrey}’s officers, red in the nose']],
 speransky:[[165,'He was redesigning Russia, until they sent him away. A real person']],
 tsar:[[103,'Emperor of Russia. A real person']],
 caulaincourt:[[173,'He used to be Napoleon’s ambassador in Petersburg. A real person']],
 arakcheev:[[169,'He’s always somewhere near the Emperor. A real person']],
 bilibin:[[195,'A Russian diplomat, and very funny']],
 catiche:[[145,'{=pierre}’s cousin. She lives in his house']],
 lavrushka:[[196,'{=nikolai}’s orderly, known to the whole regiment for a rogue']]
};
/* the baby has a name once he's old enough to use it */
P.littlen.grow=[130,{n:nm('Nikolúshka','Nikolushka',1),f:nm('Prince Nikoláy Andréevich Bolkónski','Prince Nikolai Andreevich Bolkonsky')}];
Object.assign(WALL,{});
