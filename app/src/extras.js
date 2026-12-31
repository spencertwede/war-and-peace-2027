/* Sunday lectures. at: day it belongs to */
const LEC=[
 {id:'lecture-1',at:3,date:'January 3',t:'What everyone at the party already knew',pic:'ironcrown',cap:['Giuseppe Longhi','Napoleon with the iron crown of Lombardy, 1812'],
  s:'The guests talk in shorthand about a duke, two cities, a crown and a man in Berlin. Here’s what they all knew and we don’t.',
  b:[['',`<p>Walk into any party and people are talking in shorthand. At this one the shorthand is the news, and the news is sixteen months of Napoleon. Tolstoy’s first readers were sixty years late to it. We’re more than two hundred.</p>`],
     ['A night in March',`<figure><img src="@bruges" alt="Napoleon in uniform being received by an official with a red sash"><figcaption>Odevaere’s Napoleon, in 1803. The next year he had a prince shot.</figcaption></figure><p>Start with the duke. In March 1804 French soldiers crossed into neutral Baden, took the thirty-one-year-old Duke of Enghien from his house, and drove him to a castle outside Paris. He was tried in the middle of the night and shot before the sun came up. He belonged to the old French royal family. The Russian court wore mourning for him. When the vicomte gathers his little circle, this is the story he’s about to make charming.</p>`],
     ['A crown he put on himself',`<p>That December Napoleon became an emperor. The following May he went to Milan and took a second crown, the old iron crown of the Lombard kings. He announced that God had given it to him and nobody had better touch it. All Europe heard the line. One of the guests you’ll meet this week can recite it in two languages.</p>`],
     ['Two cities and a sister',`<figure><img src="@elisa" alt="Engraved portrait of Elisa Bonaparte in a lace veil"><figcaption>Elisa Bonaparte, who got Lucca</figcaption></figure><p>Within weeks he had annexed the republic of Genoa and handed Lucca to his sister Elisa, the way you might give someone a vase. So when {anna} says that Genoa and Lucca are now just family estates, there’s a real sister in the joke. The first sentence of this enormous book is gossip.</p>`],
     ['The man in Berlin',`<p>The guests keep asking about a Russian named Novosiltsev. The emperor had sent him to try for peace. He got as far as Berlin, heard about Genoa, and on July 10 wrote that there was no point going on. That’s the news {anna} is after. {P:vasili} gives her the only answer there is: they’ve burned their boats, and we’re about to burn ours.</p>`],
     ['What nobody says',`<p>So the war is already coming, and everybody in the room knows it. Nobody seems frightened, except one person, and she makes it a joke. My husband is deserting me, says {lise}. He’s going to get himself killed.</p><p>Tolstoy could have opened with a map or a battle. He opened with a hostess, because he wanted us to hear what a war sounds like before it starts. It sounds like people being clever.</p>`]],
  ask:'As you read this week, notice who jokes about the war and who doesn’t.',x:['road','enghien','napoleon']},
 {id:'lecture-2',at:10,date:'January 10',t:'Did this party ever happen?',pic:'study',cap:['Ilya Repin','Leo Tolstoy in His Study, 1891'],
  s:'Ten days in, a question scholars like to fight about: could any of it be true?',
  b:[['',`<p>Ten days in, you’ve been to one party, one supper and one very bad idea on a window ledge. Today, a question scholars like to fight about. Could any of it have happened?</p>`],
     ['The case against',`<figure><img src="@talleyrand" alt="A woman in a pale Empire gown standing by a fireplace"><figcaption>Gérard’s Madame de Talleyrand, about 1804: a hostess with a husband</figcaption></figure><p>In 2004 the historian Ekaterina Tsimbaeva took {anna}’s party apart. An unmarried lady of the court couldn’t have hosted it, she argued. And there’d have been no ball at the ambassador’s to go on to, because by July the Petersburg season was over and the court had left for the country.</p>`],
     ['The case for',`<p>Other readers of the same sources pushed back hard. Plenty of maids of honor lived away from court and had ordinary social lives. The rule she described wasn’t a rule. So the party may be unlikely. It isn’t impossible.</p>`],
     ['And the French?',`<p>A team at the University of Bristol went through Russian archives asking who really spoke it. Their answer is that it depended: on the family, the room, and the person you were talking to. The picture of a whole class living in French is too simple. Part of the reason we believe it is novels like this one.</p>`],
     ['The night that changes months',`<figure><img src="@cabs" alt="Horse-drawn cabs on the Neva embankment"><figcaption>Cabs by the Neva, about 1900</figcaption></figure><p>Then there’s the slip. The party is in July. A few hours later {pierre} leaves his friend’s house and, in Tolstoy’s Russian, steps into a June night. The Maudes quietly changed it to “summer.” Perhaps he wanted Petersburg’s white nights, which are at their best in June, and simply took them.</p>`],
     ['The bottle and the bear',`<p>As for {dolokhov}, look at Tolstoy’s own family. Count Fyodor Tolstoy, a cousin of his father’s, cheated at cards, fought duels, and was thrown off a voyage around the world for bad behavior. Next to him, the window ledge looks almost sensible.</p>`],
     ['What he was after',`<p>Tolstoy collected a whole library on the Napoleonic wars. He also said that historians and artists want different things. A historian looks for heroes. An artist should look for people.</p><p>So he’ll get the month wrong and the smile right. You can hold him to the facts, and readers always have. Ask the other question too. Did it feel true?</p>`]],
  ask:'Which moment in these ten days felt most real to you? Would it matter if someone proved it couldn’t have happened?',x:['salon','french','dolokhovs']}
];
/* Made-up readers */
const ME='you';
const WHO={
  ruth:{n:'Ruth',c:'#8A3B2E',ed:'maude'},walt:{n:'Walt',c:'#2F5D8A',ed:'app'},june:{n:'June',c:'#6A4A8C',ed:'oxford'},theo:{n:'Theo',c:'#7A6212',ed:'app'},
  priya:{n:'Priya',c:'#A03A62',ed:'pv'},marcus:{n:'Marcus',c:'#3F6B3A',ed:'garnett'},ines:{n:'Inés',c:'#1F6F78',ed:'briggs'},dev:{n:'Dev',c:'#8B5320',ed:'app'}
};
const GROUP={family:{n:'Family',m:['ruth','walt','june','theo'],th:{ruth:'women',walt:'napoleon',june:'acting',theo:'pierre'}},friends:{n:'Friends',m:['priya','marcus','ines','dev'],th:{priya:'body',marcus:'chance',ines:'servants',dev:'pierre'}}};
/* [group, day, who, time, text, reactions] */
const TALK=[
 ['family',1,'ruth','7:12 am','“Like a wound-up clock,” says things “he did not even wish to be believed.” I worked for that man for eleven years.',{'❤️':2,'😂':1}],
 ['family',1,'walt','12:40 pm','Listened to it on my walk. No idea what’s going on with Genoa but I like her'],
 ['family',1,'june','8:55 pm','Anna Pavlovna performing. Me at every office holiday party, also performing.',{'😂':3}],
 ['friends',1,'priya','6:50 am','Prince Vassily complains about his kids and then tries to get one of them a job. Same breath.'],
 ['friends',1,'marcus','9:15 am','My copy is from a library sale and smells like 1978. Day 1 done.',{'❤️':2}],
 ['friends',1,'ines','9:40 pm','She has a cough and she’s made it fashionable. Respect.'],
 ['family',2,'june','7:30 am','The aunt! Everyone has to go say hello to the aunt.'],
 ['family',2,'theo','7:48 am','Pierre walking away from the aunt mid-sentence. I have never felt so seen'],
 ['family',2,'ruth','8:02 am','Be nice to the aunt, Theo.',{'😂':3}],
 ['friends',2,'dev','1:05 pm','He thinks somebody here is going to say something brilliant. Oh no'],
 ['friends',2,'ines','10:12 pm','Lise says her husband is off to get himself killed and everyone just… moves on?',{'😮':2}],
 ['family',3,'walt','11:20 am','Looked up the duke. The real story is a lot worse than the one the vicomte tells.'],
 ['family',3,'june','11:41 am','Right? And everyone says “charming.”'],
 ['friends',3,'marcus','8:30 am','Ellen doesn’t say one word this whole chapter and she’s the most powerful person in the room.',{'🤔':1}],
 ['friends',3,'dev','8:44 am','who is Ellen'],
 ['friends',3,'marcus','8:45 am','Hélène! Sorry. My translation calls her Ellen.',{'😂':2}],
 ['friends',3,'priya','9:10 am','Anna Pavlovna serving up the viscount like roast beef. Laughed out loud on the train.'],
 ['family',4,'ruth','7:15 am','Anna Mikhaylovna has one evening to get her boy a safer post and she uses every bit of it. I don’t care how it looks.',{'❤️':2}],
 ['family',4,'theo','12:10 pm','I winced. Then I thought about what you’d do, Mom, and winced again'],
 ['family',4,'ruth','12:14 pm','Correct.',{'😂':3}],
 ['friends',4,'ines','8:20 am','Influence as money in the bank. He’s protecting his credit score.'],
 ['friends',4,'priya','9:02 am','Andrei’s face when he sees Pierre vs. his face when he sees his wife. Ouch.',{'😮':1}],
 ['family',5,'walt','10:05 am','Pierre is every nephew at every Thanksgiving.',{'😂':3}],
 ['family',5,'june','10:20 am','He’s not wrong about all of it though'],
 ['family',5,'ruth','6:40 pm','Prince Andrew stepping in to help him is the first kind thing anyone does at that party.',{'❤️':1}],
 ['friends',5,'dev','12:30 pm','What was the point of the story at the end?? Her hat fell off???'],
 ['friends',5,'ines','12:48 pm','The point is it ended the argument. Hippolyte accidentally saved the evening.',{'😂':2}],
 ['friends',5,'marcus','8:15 pm','Pierre’s smile though. Everyone forgives him. I know a guy like this.'],
 ['family',6,'june','7:55 am','“If no one fought except on his own conviction, there would be no wars.” He says it like a joke. I don’t think it is.',{'🤔':2}],
 ['family',6,'walt','1:25 pm','So he’s going to war because he’s bored? That’s what I got'],
 ['friends',6,'priya','7:05 am','Pierre walking off with the general’s hat and picking at the feathers.'],
 ['friends',6,'dev','7:31 am','And then lying on his friend’s couch reading a book from the middle. This is me in college'],
 ['friends',6,'ines','9:50 pm','Andrey switching to Russian just to be rude to Hippolyte is SO good.',{'❤️':2}],
 ['family',7,'ruth','7:20 am','Nobody in that room will say the word pregnant.'],
 ['family',7,'june','7:58 am','“As he would have done to a stranger.” That last line.',{'😮':2}],
 ['family',7,'theo','5:35 pm','I was annoyed with her for about a page and then I wasn’t.'],
 ['friends',7,'ines','8:12 am','She asks him a real question and he tells her to go to bed.',{'😮':2}],
 ['friends',7,'priya','8:30 am','Pierre trying to help. “I myself have experienced…” Experienced WHAT, Pierre',{'😂':3}],
 ['friends',7,'marcus','9:05 pm','Four pages. More happened than at the whole party.'],
 ['family',8,'walt','9:45 am','Never, never marry. Reading that one out loud to your aunt was a mistake.',{'😂':3}],
 ['family',8,'theo','12:20 pm','He says women are trivial, and then you remember who’s crying in the next room.'],
 ['family',8,'ruth','6:15 pm','He’s unhappy and he’s decided it’s her fault. I’ve met him too.',{'❤️':2}],
 ['friends',8,'dev','7:10 am','Pierre says he’s illegitimate, blushes, asks for career advice. My heart.',{'❤️':3}],
 ['friends',8,'priya','7:22 am','On his honor!! We all know how this goes'],
 ['friends',8,'ines','7:40 am','We do not. Nobody say anything.'],
 ['friends',8,'marcus','7:41 am','it’s literally the next page, Inés',{'😂':3}],
 ['family',9,'theo','7:01 am','THE BEAR',{'😂':3}],
 ['family',9,'walt','8:35 am','Read the ledge part holding my breath. He won, so why is he frowning?',{'🤔':1}],
 ['family',9,'june','9:20 am','He gave his word about an hour before. An hour!'],
 ['family',9,'ruth','9:48 am','Somebody’s mother ironed those shirts.',{'😂':2}],
 ['friends',9,'priya','6:58 am','Best chapter so far and it’s not close. Also mine says it’s a June night. Wasn’t the party in July?',{'🤔':2}],
 ['friends',9,'dev','7:15 am','Mine says summer night. Somebody covered for him'],
 ['friends',9,'marcus','8:50 am','“By tomorrow one may be dead.” The excuses people come up with at 1 am.'],
 ['family',10,'june','7:05 am','A name day for two Natalyas and eighty for dinner. I already like this house better.',{'❤️':1}],
 ['friends',10,'dev','8:20 am','The bear went in the CANAL',{'😂':2}]
];
const REPLY={family:[['june','Yes. That’s the part I keep thinking about too.'],['walt','Now I want to go back and reread it'],['ruth','I knew you’d pick that.']],friends:[['dev','ha, I was hoping you’d go first on this one'],['priya','Ok that’s a better take than mine'],['ines','Writing this one down.']]};
/* 1812 beside the reading: [event, real date, first and last reading day] */
const WAR=[['Napoleon crosses into Russia','June 24','1812-06-24',168,169],['Battle of Borodino','September 7','1812-09-07',208,228],['Napoleon enters Moscow','September 14','1812-09-14',247,254],['Moscow burns','September 14 to 18','1812-09-16',254,262],['The French leave Moscow','October 19','1812-10-19',291,291],['Crossing the Berezina','November 26 to 29','1812-11-27',326,326]];
const CHECK=['January 31','February 28','March 31','April 30','May 31','June 30','July 31','August 31','September 30','October 31','November 30','December 31'];
const SAMPLE_LETTER='It’s New Year’s Day and I’ve just met forty people at a party, most of them named some kind of prince. I give myself until March.\n\nWhat I want from this year is to finish something slow. I’d like to be a person who reads for ten minutes before looking at the phone. And I’d like us all to still be talking to each other about it in December.\n\nIf you’re reading this, we did it. Go tell somebody.';
