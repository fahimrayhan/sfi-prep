window.SFI = window.SFI || {};

SFI.speaking = {
  // secs = suggested speaking time.
  individual: [
    { id: 's-vardag', lv: 'C', title: 'Min vardag', secs: 90, prompt: 'Berätta om en vanlig dag i ditt liv.', points: ['Vad gör du på morgonen?', 'Vad gör du på dagen: arbete, skola, familj?', 'Vad gör du på kvällen?'], follow: ['Vilken del av dagen tycker du bäst om? Varför?', 'Är din vardag annorlunda nu än för några år sedan?'] },
    { id: 's-bostad', lv: 'C', title: 'Så bor jag', secs: 90, prompt: 'Berätta om hur du bor.', points: ['Beskriv din bostad.', 'Berätta om området.', 'Vad är bra och vad är mindre bra?'], follow: ['Hur vill du bo i framtiden?', 'Vad är viktigast för dig när du väljer bostad?'] },
    { id: 's-hogtid', lv: 'C', title: 'En högtid', secs: 90, prompt: 'Berätta om en högtid eller fest som är viktig för dig.', points: ['När firar man och varför?', 'Vad äter och gör man?', 'Vilka firar du med?'], follow: ['Vilken svensk högtid tycker du är intressant?', 'Hur firade du när du var barn?'] },
    { id: 's-lara', lv: 'C', title: 'Så lär jag mig svenska', secs: 90, prompt: 'Hur lär man sig svenska bäst? Berätta vad du tycker.', points: ['Berätta hur du själv brukar öva.', 'Säg vad som är lätt och vad som är svårt.', 'Ge ett råd till en person som är ny i Sverige.'], follow: ['Är det bättre att lära sig i skolan eller på jobbet? Varför?', 'Brukar du prata svenska på din fritid? Med vem?', 'Vad gör du när du inte förstår vad någon säger?'] },
    { id: 's-halsa', lv: 'D', title: 'Hälsa och stress', secs: 150, prompt: 'Många människor känner sig stressade i dag. Vad tror du att det beror på, och vad kan man göra åt det?', points: ['Ge exempel på vad som stressar människor.', 'Berätta om en egen erfarenhet.', 'Föreslå vad man själv och vad arbetsgivaren kan göra.'], follow: ['Vems ansvar är det att anställda mår bra?', 'Är livet mer stressigt i Sverige än i andra länder du känner till?'] },
    { id: 's-miljo', lv: 'D', title: 'Miljön och jag', secs: 150, prompt: 'Vad kan vanliga människor göra för miljön? Räcker det?', points: ['Ge exempel från din egen vardag.', 'Jämför vad individer och politiker kan göra.', 'Säg vad du själv tycker och motivera.'], follow: ['Skulle du kunna sluta flyga? Varför, varför inte?', 'Hur kan man få fler att ändra sina vanor?'] },
    { id: 's-sprak', lv: 'D', title: 'Språk och integration', secs: 150, prompt: 'Hur viktigt är språket för att komma in i ett nytt samhälle?', points: ['Förklara varför språket är viktigt eller inte.', 'Vad mer behövs, till exempel arbete och vänner?', 'Berätta vad som har hjälpt dig.'], follow: ['Vad kan svenskar göra för att hjälpa till?', 'Ska språkkurser vara obligatoriska? Motivera.'] },
    { id: 's-kontanter', lv: 'D', title: 'Ett samhälle utan kontanter', secs: 150, prompt: 'I Sverige betalar de flesta med kort eller mobil. Är det bra eller dåligt om kontanterna försvinner helt?', points: ['Beskriv hur du själv betalar och varför.', 'Ta upp minst en fördel och en nackdel.', 'Förklara vilka grupper som påverkas mest.', 'Säg vad du själv tycker och motivera.'], follow: ['Bör affärer vara skyldiga att ta emot kontanter?', 'Vad händer om internet eller strömmen slutar fungera?', 'Hur är det i andra länder som du känner till?'] }
  ],

  // turns: [what your partner says, what you should do]
  paired: [
    {
      id: 'p-helg', lv: 'C', title: 'Planera en helg', situation: 'Du och din partner ska göra något tillsammans på lördag. Kom överens om vad, när och var.',
      turns: [
        ['Hej! Ska vi hitta på något på lördag?', 'Svara och ge ett förslag.'],
        ['Ja, kanske. Men tänk om det regnar?', 'Föreslå något man kan göra inomhus.'],
        ['Det låter bra! Vilken tid passar dig?', 'Säg en tid och fråga om den passar.'],
        ['Jag kan inte så tidigt, för jag jobbar till klockan ett.', 'Föreslå en ny tid.'],
        ['Perfekt. Var ska vi träffas, och ska vi äta något?', 'Bestäm en plats och fråga vad partnern vill äta.'],
        ['Jag äter allt utom fisk. Då säger vi så!', 'Sammanfatta vad ni har bestämt och säg hej då.']
      ]
    },
    {
      id: 'p-mat', lv: 'C', title: 'Mat och matvanor', situation: 'Ni pratar om mat. Svara, men ställ också egna frågor.',
      turns: [
        ['Vad brukar du äta till frukost?', 'Svara och fråga tillbaka.'],
        ['Jag dricker bara kaffe. Tycker du att frukosten är viktig?', 'Säg vad du tycker och förklara varför.'],
        ['Vem lagar maten hemma hos dig?', 'Berätta och fråga hur det är hos din partner.'],
        ['Vi turas om. Vilken svensk mat tycker du om?', 'Ge ett exempel och beskriv hur det smakar.'],
        ['Jag skulle vilja lära mig en rätt från ett annat land. Har du något tips?', 'Berätta om en rätt och hur man lagar den.']
      ]
    },
    {
      id: 'p-present', lv: 'C', title: 'En present till läraren', situation: 'Er lärare ska sluta. Du och din partner ska köpa en present från hela klassen. Kom överens om vad ni ska köpa och vem som gör vad.',
      turns: [
        ['Vår lärare slutar på fredag. Vad ska vi köpa till henne?', 'Föreslå en present och säg varför den passar.'],
        ['Hm, jag är inte säker. Tror du att hon tycker om det?', 'Förklara hur du tänker, eller ge ett annat förslag.'],
        ['Okej, det blir bra. Hur mycket pengar ska alla betala?', 'Föreslå en summa och fråga vad partnern tycker.'],
        ['Det är lite dyrt för en del i klassen, tror jag.', 'Visa att du förstår och hitta en lösning.'],
        ['Bra. Jag kan samla in pengarna. Vad kan du göra?', 'Säg vad du kan göra och när.'],
        ['Ska vi skriva ett kort också?', 'Svara och föreslå vad ni kan skriva på kortet.']
      ]
    },
    {
      id: 'p-storstad', lv: 'D', title: 'Bo i storstad eller på landet?', situation: 'Diskutera för- och nackdelar. Lyssna på din partner, håll med eller säg emot, och ge argument.',
      turns: [
        ['Jag tycker att det är bättre att bo i en storstad. Vad tycker du?', 'Säg din åsikt och ge ett argument.'],
        ['Men på landet finns det ju nästan inga jobb.', 'Håll med delvis och ta upp ett motargument.'],
        ['Det har du kanske rätt i. Hur är det för barnfamiljer, tror du?', 'Jämför stad och landsbygd för barn.'],
        ['Jag är inte säker på att jag håller med. I stan finns det mer att göra.', 'Förklara vad du menar med ett exempel.'],
        ['Kan man göra något för att fler ska vilja bo på landet?', 'Ge ett förslag och fråga vad partnern tror.'],
        ['Bra idé. Kan vi komma fram till något tillsammans?', 'Sammanfatta vad ni är överens om och inte.']
      ]
    },
    {
      id: 'p-jobb', lv: 'D', title: 'Vad är viktigast på ett jobb?', situation: 'Välj tillsammans de två viktigaste sakerna: lön, kolleger, arbetstider, utveckling eller nära hemmet.',
      turns: [
        ['För mig är lönen viktigast. Håller du med?', 'Svara och motivera.'],
        ['Men om man inte trivs med kollegerna, då?', 'Reagera och ge ett exempel från ditt liv.'],
        ['Intressant. Hur tänker du om arbetstider?', 'Berätta och ställ en följdfråga.'],
        ['Jag har alltid jobbat skift, och det har varit tufft för familjen.', 'Visa förståelse och utveckla ämnet.'],
        ['Så vilka två saker ska vi välja?', 'Föreslå två och övertyga din partner.'],
        ['Okej, jag går med på det. Men kan du förklara varför vi inte väljer lönen?', 'Förklara och avsluta diskussionen.']
      ]
    },
    {
      id: 'p-laxor', lv: 'D', title: 'Ska barn ha läxor?', situation: 'Diskutera om skolbarn ska ha läxor. Er uppgift är inte att vinna, utan att utveckla argumenten och försöka hitta en lösning som ni båda kan acceptera.',
      turns: [
        ['Jag tycker att man borde ta bort läxorna helt. Barn behöver vila efter skolan. Vad säger du?', 'Säg vad du tycker och ge ett argument.'],
        ['Men alla barn får ju inte samma hjälp hemma. Är det rättvist?', 'Bemöt argumentet. Håll med helt eller delvis.'],
        ['Hur var det när du själv gick i skolan?', 'Berätta om din erfarenhet och jämför med i dag.'],
        ['Jag förstår, men man lär sig väl mest när läraren är där?', 'Säg emot artigt eller utveckla tanken med ett exempel.'],
        ['Skolan kanske kan erbjuda läxhjälp. Skulle det lösa problemet?', 'Ta upp både en fördel och en svårighet, och fråga vad partnern tror.'],
        ['Det låter vettigt. Kan vi enas om ett gemensamt förslag?', 'Formulera förslaget och kontrollera att partnern håller med.']
      ]
    }
  ],

  starters: [
    { title: 'Tycka', items: ['Jag tycker att …', 'Jag tror att det beror på …', 'Enligt min erfarenhet …'] },
    { title: 'Hålla med', items: ['Jag håller med dig.', 'Det har du rätt i.', 'Precis, och dessutom …'] },
    { title: 'Säga emot', items: ['Jag förstår hur du menar, men …', 'Jag är inte säker på det.', 'Å andra sidan …'] },
    { title: 'Hålla i gång samtalet', items: ['Vad tycker du själv?', 'Kan du berätta mer?', 'Hur menar du?'] },
    { title: 'Vinna tid', items: ['Vad heter det nu igen …', 'Låt mig tänka lite.', 'Kan du säga det en gång till?'] }
  ],

  // Avoid digits: speech recognition may write numbers in either form.
  drills: [
    { lv: 'C', sv: 'Jag skulle vilja boka en tid hos läkaren.', en: 'I would like to book an appointment with the doctor.' },
    { lv: 'C', sv: 'På söndag ska vi köpa en ny kyl.', en: 'On Sunday we are going to buy a new fridge.' },
    { lv: 'C', sv: 'Kan du hjälpa mig att flytta soffan?', en: 'Can you help me move the sofa?' },
    { lv: 'C', sv: 'Min syster arbetar på ett sjukhus.', en: 'My sister works at a hospital.' },
    { lv: 'C', sv: 'Det är skönt att vara ledig på sommaren.', en: 'It is nice to be off work in the summer.' },
    { lv: 'D', sv: 'Jag håller med dig, men det finns också nackdelar.', en: 'I agree with you, but there are also disadvantages.' },
    { lv: 'D', sv: 'Eftersom jag inte har körkort måste jag åka kollektivt.', en: 'Since I do not have a driving licence, I have to use public transport.' },
    { lv: 'D', sv: 'Sjuksköterskan förklarade hur man ska ta medicinen.', en: 'The nurse explained how to take the medicine.' },
    { lv: 'D', sv: 'Det beror på hur mycket erfarenhet man har.', en: 'It depends on how much experience you have.' },
    { lv: 'D', sv: 'Ju tidigare man börjar, desto lättare blir det.', en: 'The earlier you start, the easier it gets.' }
  ],

  checklist: [
    { title: 'Begriplighet', items: ['A listener would understand my message without asking me to repeat it.', 'I answered the question and gave examples.'] },
    { title: 'Flyt', items: ['I kept going without long pauses.', 'When I missed a word, I explained it another way.'] },
    { title: 'Uttal', items: ['I kept long and short vowels apart (glas / glass).', 'I stressed the right part of each word.'] },
    { title: 'Anpassning', items: ['I adapted my language to the listener and situation.', 'I reacted to what the other person said and asked questions back.'] }
  ]
};
