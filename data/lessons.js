window.SFI = window.SFI || {};

// Keyed by grammar topic id, in teaching order. mistakes: [wrong, right].
SFI.lessons = {
  v2: {
    group: 'Ordföljd',
    idea: 'Think of a Swedish main clause as numbered seats. The verb owns seat 2. Anyone may sit in seat 1, but if the subject does not sit there, it moves to seat 3.',
    examples: [
      ['Jag jobbar i dag.', 'I am working today.'],
      ['I dag jobbar jag.', 'Today I am working.'],
      ['Sedan åt vi middag.', 'Then we ate dinner.'],
      ['Var bor du?', 'Where do you live?'],
      ['Om du vill kan vi gå nu.', 'If you want, we can go now.']
    ],
    mistakes: [
      ['I dag jag jobbar.', 'I dag jobbar jag.'],
      ['Sedan vi åt middag.', 'Sedan åt vi middag.']
    ],
    tip: 'Count the parts, not the words. "I dag" is one part, so the verb comes straight after it.'
  },
  questions: {
    group: 'Ordföljd',
    idea: 'There are two kinds of questions. Yes/no questions start with the verb. Other questions start with a question word, and the verb still sits in seat 2.',
    examples: [
      ['Vad heter du?', 'What is your name?'],
      ['Vart ska du åka?', 'Where are you going?'],
      ['Hur länge har du bott här?', 'How long have you lived here?'],
      ['Gillar du inte fisk? Jo, det gör jag.', 'Don\'t you like fish? Yes, I do.'],
      ['Vem ringde?', 'Who called?']
    ],
    mistakes: [
      ['Var du bor?', 'Var bor du?'],
      ['Var ska du åka?', 'Vart ska du åka?']
    ],
    tip: 'The t in var*t* points forward like an arrow: movement *t*ill a place.'
  },
  biff: {
    group: 'Ordföljd',
    idea: 'A subordinate clause (bisats) cannot stand alone. Inside it, the subject comes first and "inte" jumps in front of the verb.',
    examples: [
      ['Jag vet att hon inte kommer.', 'I know that she is not coming.'],
      ['Han är hemma eftersom han inte mår bra.', 'He is at home because he does not feel well.'],
      ['Vet du var han bor?', 'Do you know where he lives?'],
      ['Jag undrar om bussen har gått.', 'I wonder if the bus has left.'],
      ['När jag inte jobbar läser jag.', 'When I am not working, I read.']
    ],
    mistakes: [
      ['Jag vet att hon kommer inte.', 'Jag vet att hon inte kommer.'],
      ['Vet du var bor han?', 'Vet du var han bor?']
    ],
    tip: 'BIFF: i *B*isats kommer *I*nte *F*öre det *F*inita verbet.'
  },
  connectors: {
    group: 'Ordföljd',
    idea: 'Joining words come in three teams. Team 0 changes nothing, team "bisats" moves inte, and team "place 1" pulls the verb forward.',
    examples: [
      ['Jag är sjuk, så jag stannar hemma.', 'I am ill, so I am staying home.'],
      ['Jag är sjuk. Därför stannar jag hemma.', 'I am ill. Therefore I am staying home.'],
      ['Jag stannar hemma eftersom jag är sjuk.', 'I am staying home because I am ill.'],
      ['Han dricker varken kaffe eller te.', 'He drinks neither coffee nor tea.'],
      ['Hon läser för att lära sig.', 'She reads in order to learn.']
    ],
    mistakes: [
      ['Därför jag stannar hemma.', 'Därför stannar jag hemma.'],
      ['Trots det regnade gick vi ut.', 'Trots att det regnade gick vi ut.']
    ],
    tip: 'Learn each word with its team: *men jag är*, *därför är jag*, *eftersom jag inte är*.'
  },
  relative: {
    group: 'Ordföljd',
    idea: 'Use "som" to glue two sentences together when they talk about the same person or thing. The second sentence becomes a description.',
    examples: [
      ['Jag har en vän som bor i Lund.', 'I have a friend who lives in Lund.'],
      ['Boken jag läser är spännande.', 'The book I am reading is exciting.'],
      ['Det är en by där alla känner varandra.', 'It is a village where everyone knows each other.'],
      ['Huset som vi bor i är gammalt.', 'The house we live in is old.'],
      ['Han vann, vilket förvånade alla.', 'He won, which surprised everyone.']
    ],
    mistakes: [
      ['Jag har en vän som äter inte kött.', 'Jag har en vän som inte äter kött.'],
      ['Kvinnan bor här är läkare.', 'Kvinnan som bor här är läkare.']
    ],
    tip: 'Is there another subject after som? Then you may drop it. If not, keep it.'
  },
  conditional: {
    group: 'Ordföljd',
    idea: 'Swedish has three steps away from reality: possible, imagined and too late. Each step moves the verb one step further back in time.',
    examples: [
      ['Om det regnar stannar vi hemma.', 'If it rains, we will stay home.'],
      ['Om jag hade tid skulle jag resa mer.', 'If I had time, I would travel more.'],
      ['Om jag hade vetat skulle jag ha ringt.', 'If I had known, I would have called.'],
      ['Jag skulle vilja beställa.', 'I would like to order.'],
      ['Hon sa att hon var trött.', 'She said that she was tired.']
    ],
    mistakes: [
      ['Om jag har tid jag kommer.', 'Om jag har tid kommer jag.'],
      ['Om jag har pengar skulle jag köpa en båt.', 'Om jag hade pengar skulle jag köpa en båt.']
    ],
    tip: 'Remember the pair *hade … skulle*. They travel together.'
  },
  det: {
    group: 'Ordföljd',
    idea: 'Swedish sentences do not like an empty subject seat. When nobody is doing anything, "det" sits there as a placeholder.',
    examples: [
      ['Det regnar.', 'It is raining.'],
      ['Det finns en bank på torget.', 'There is a bank in the square.'],
      ['Det sitter en fågel i trädet.', 'There is a bird sitting in the tree.'],
      ['Det är viktigt att sova bra.', 'It is important to sleep well.'],
      ['Det var hon som hittade nyckeln.', 'It was she who found the key.']
    ],
    mistakes: [
      ['Är kallt i dag.', 'Det är kallt i dag.'],
      ['Det sitter katten på bordet.', 'Det sitter en katt på bordet.']
    ],
    tip: '*Det finns* tells you that something exists. *Det är* tells you what it is or what it is like.'
  },
  tenses: {
    group: 'Verb',
    idea: 'The tense shows where the action sits in relation to now. Ask yourself: is the time finished, does it still matter now, or has it not happened yet?',
    examples: [
      ['Jag jobbar just nu.', 'I am working right now.'],
      ['Jag jobbade igår.', 'I worked yesterday.'],
      ['Jag har jobbat här i två år.', 'I have worked here for two years.'],
      ['Jag hade redan ätit när du ringde.', 'I had already eaten when you called.'],
      ['Det kommer att bli kallt.', 'It is going to be cold.']
    ],
    mistakes: [
      ['Jag har sett filmen igår.', 'Jag såg filmen igår.'],
      ['Jag bor här sedan 2020.', 'Jag har bott här sedan 2020.']
    ],
    tip: 'If the sentence has *igår*, *förra* or *för … sedan*, use preteritum, never perfekt.'
  },
  verbgroups: {
    group: 'Verb',
    idea: 'Most verbs follow a pattern, so you only have to look at the presens ending. -ar is group 1, -er is group 2 or 4, and a short verb with only -r is group 3.',
    examples: [
      ['Vi pratade hela kvällen.', 'We talked all evening.'],
      ['Hon ringde mig igår.', 'She called me yesterday.'],
      ['Jag köpte en ny jacka.', 'I bought a new jacket.'],
      ['De har bott här länge.', 'They have lived here for a long time.'],
      ['Han skrev ett långt brev.', 'He wrote a long letter.']
    ],
    mistakes: [
      ['Jag köpde en bil.', 'Jag köpte en bil.'],
      ['Hon har skrev ett mejl.', 'Hon har skrivit ett mejl.']
    ],
    tip: 'k, p, s, t and x are whispered letters, so they take the whispered ending *-te*. All others take *-de*.'
  },
  modals: {
    group: 'Verb',
    idea: 'A helper verb changes the meaning of the main verb: can, want, must, may. The helper takes the tense, and the main verb stays in the infinitive.',
    examples: [
      ['Jag kan simma.', 'I can swim.'],
      ['Du får inte röka här.', 'You are not allowed to smoke here.'],
      ['Du behöver inte betala.', 'You do not have to pay.'],
      ['Du borde vila lite.', 'You ought to rest a little.'],
      ['Vi brukar äta klockan sex.', 'We usually eat at six.']
    ],
    mistakes: [
      ['Jag kan att simma.', 'Jag kan simma.'],
      ['Jag måste går nu.', 'Jag måste gå nu.']
    ],
    tip: '*Får inte* is a red light. *Behöver inte* is a free choice.'
  },
  imperative: {
    group: 'Verb',
    idea: 'The imperative is the shortest form of the verb. You use it to tell or ask someone directly, and you leave out "du".',
    examples: [
      ['Vänta här!', 'Wait here!'],
      ['Skriv ditt namn.', 'Write your name.'],
      ['Glöm inte paraplyet!', 'Do not forget the umbrella!'],
      ['Var så god och sitt!', 'Please have a seat!'],
      ['Kan du stänga dörren, tack?', 'Can you close the door, please?']
    ],
    mistakes: [
      ['Skriva ditt namn!', 'Skriv ditt namn!'],
      ['Inte glöm nyckeln!', 'Glöm inte nyckeln!']
    ],
    tip: '-ar verbs keep the a: *prata!* -er verbs lose everything: *läs!*'
  },
  particles: {
    group: 'Verb',
    idea: 'A little word can change a verb completely. Learn the verb and its little word together, as if they were one word.',
    examples: [
      ['Jag tycker om dig.', 'I like you.'],
      ['Kan du sätta på radion?', 'Can you turn on the radio?'],
      ['Hon ser ut som sin mamma.', 'She looks like her mother.'],
      ['Vi måste skynda oss.', 'We have to hurry.'],
      ['Ta av dig skorna!', 'Take off your shoes!']
    ],
    mistakes: [
      ['Jag tycker om inte kaffe.', 'Jag tycker inte om kaffe.'],
      ['Jag känner trött.', 'Jag känner mig trött.']
    ],
    tip: 'Say it out loud and stress the particle: gå *UPP*, tycka *OM*, stänga *AV*.'
  },
  passive: {
    group: 'Verb',
    idea: 'Use the passive when the action matters more than the person who does it. The thing that is affected moves to the front, and the verb gets an -s.',
    examples: [
      ['Maten serveras klockan tolv.', 'The food is served at twelve.'],
      ['Huset byggdes 1920.', 'The house was built in 1920.'],
      ['Dörren måste låsas.', 'The door must be locked.'],
      ['Jag hoppas att det går bra.', 'I hope it goes well.'],
      ['Vi ses på fredag!', 'See you on Friday!']
    ],
    mistakes: [
      ['Huset byggde 1920.', 'Huset byggdes 1920.'],
      ['Maten serverars här.', 'Maten serveras här.']
    ],
    tip: 'The -s replaces the -r. They never stand together in presens.'
  },
  participles: {
    group: 'Verb',
    idea: 'A particip is a verb that works as an adjective. It describes the result of an action, so it agrees with en, ett or plural.',
    examples: [
      ['Dörren är låst.', 'The door is locked.'],
      ['Fönstret är stängt.', 'The window is closed.'],
      ['Breven är skrivna för hand.', 'The letters are written by hand.'],
      ['Han blev opererad igår.', 'He had an operation yesterday.'],
      ['Det var en spännande bok.', 'It was an exciting book.']
    ],
    mistakes: [
      ['Brevet är skrivit.', 'Brevet är skrivet.'],
      ['Biljetterna är såld.', 'Biljetterna är sålda.']
    ],
    tip: '*Har* + skriv*it*, *är* + skriv*et*. After är, it behaves like an adjective.'
  },
  nouns: {
    group: 'Substantiv och adjektiv',
    idea: 'Every noun is either an en-word or an ett-word. "The" is not a separate word. You glue en or ett to the end of the noun instead.',
    examples: [
      ['Jag har en bil. Bilen är röd.', 'I have a car. The car is red.'],
      ['Vi köpte ett hus. Huset är stort.', 'We bought a house. The house is big.'],
      ['Den här boken är bra.', 'This book is good.'],
      ['Min syster är lärare.', 'My sister is a teacher.'],
      ['Vi ses nästa vecka.', 'See you next week.']
    ],
    mistakes: [
      ['Min bilen är röd.', 'Min bil är röd.'],
      ['Hon är en läkare.', 'Hon är läkare.']
    ],
    tip: 'Always learn a noun with its article: not "hus" but *ett hus*. Words for people are usually en-words, but remember *ett barn*.'
  },
  plural: {
    group: 'Substantiv och adjektiv',
    idea: 'There are five plural endings. The article and the last letters of the noun usually tell you which one to choose.',
    examples: [
      ['Jag har två systrar.', 'I have two sisters.'],
      ['Det ligger tre böcker på bordet.', 'There are three books on the table.'],
      ['Vi köpte sex äpplen.', 'We bought six apples.'],
      ['Husen är gamla.', 'The houses are old.'],
      ['Lärarna är trevliga.', 'The teachers are nice.']
    ],
    mistakes: [
      ['Jag har två barner.', 'Jag har två barn.'],
      ['Alla flickar kom.', 'Alla flickor kom.']
    ],
    tip: 'Ends in -a? Change it to -or. An ett-word ending in a consonant? Change nothing.'
  },
  adjectives: {
    group: 'Substantiv och adjektiv',
    idea: 'The adjective copies its noun. An ett-word adds -t, plural adds -a, and "the" also gives -a.',
    examples: [
      ['Det är ett stort rum.', 'It is a big room.'],
      ['Husen är gamla.', 'The houses are old.'],
      ['Den röda bilen är min.', 'The red car is mine.'],
      ['Tåget är snabbare än bussen.', 'The train is faster than the bus.'],
      ['Hon är bäst i klassen.', 'She is the best in the class.']
    ],
    mistakes: [
      ['Det är ett stor hus.', 'Det är ett stort hus.'],
      ['Han är mer gammal än jag.', 'Han är äldre än jag.']
    ],
    tip: 'e*tt* gives *t*: ett stor*t* hus. Many or "the" gives *a*: stor*a*.'
  },
  pronouns: {
    group: 'Småord',
    idea: 'Pronouns replace names. The tricky part is sin or hans/hennes. Ask who owns the thing. If it is the subject of the clause, use sin, sitt or sina.',
    examples: [
      ['Jag ringer henne i kväll.', 'I will call her tonight.'],
      ['Erik älskar sin fru.', 'Erik loves his (own) wife.'],
      ['Erik känner Ali och hans fru.', 'Erik knows Ali and Ali\'s wife.'],
      ['Vi har inga pengar.', 'We have no money.'],
      ['Man måste ta med sin legitimation.', 'You have to bring your ID.']
    ],
    mistakes: [
      ['Hon bor med hennes man.', 'Hon bor med sin man.'],
      ['Sin bror heter Omar.', 'Hans bror heter Omar.']
    ],
    tip: '*Sin* points back to the subject, so it can never be part of the subject itself.'
  },
  prepositions: {
    group: 'Småord',
    idea: 'Prepositions rarely translate word for word. Learn them in small groups: place, time and fixed phrases.',
    examples: [
      ['Nyckeln ligger på bordet.', 'The key is on the table.'],
      ['Jag bor i Malmö.', 'I live in Malmö.'],
      ['Vi flyttade hit för två år sedan.', 'We moved here two years ago.'],
      ['Bussen går om fem minuter.', 'The bus leaves in five minutes.'],
      ['Jag väntar på dig.', 'I am waiting for you.']
    ],
    mistakes: [
      ['Jag väntar för bussen.', 'Jag väntar på bussen.'],
      ['Vi ses i måndag.', 'Vi ses på måndag.']
    ],
    tip: '*På* måndag looks forward. *I* måndag*s* looks back, so think of the s as *s*ist (last).'
  },
  place: {
    group: 'Småord',
    idea: 'Swedish shows the difference between being in a place and moving to it. Ask "var?" for a dot on the map and "vart?" for an arrow.',
    examples: [
      ['Jag är hemma.', 'I am at home.'],
      ['Jag går hem nu.', 'I am going home now.'],
      ['Kom hit!', 'Come here!'],
      ['Barnen leker ute.', 'The children are playing outside.'],
      ['Hon åkte hemifrån klockan sju.', 'She left home at seven.']
    ],
    mistakes: [
      ['Jag går hemma nu.', 'Jag går hem nu.'],
      ['Kom här!', 'Kom hit!']
    ],
    tip: 'The long form stays: hemm*a*, inn*e*, ut*e*. The short form moves: hem, in, ut.'
  },
  time: {
    group: 'Småord',
    idea: 'The surprise is "halv". Swedish looks ahead to the next hour, so halv tre means half of the way to three.',
    examples: [
      ['Klockan är halv tre.', 'It is half past two.'],
      ['Vi ses kvart i åtta.', 'See you at quarter to eight.'],
      ['Lektionen börjar klockan nio.', 'The lesson starts at nine.'],
      ['Jag fyller år den femte maj.', 'My birthday is on the fifth of May.'],
      ['Jag sov dåligt i natt.', 'I slept badly last night.']
    ],
    mistakes: [
      ['Vi ses på klockan åtta.', 'Vi ses klockan åtta.'],
      ['Jag är född den fem maj.', 'Jag är född den femte maj.']
    ],
    tip: 'Hear *halv*? Take away thirty minutes: halv åtta is 7.30.'
  }
};
