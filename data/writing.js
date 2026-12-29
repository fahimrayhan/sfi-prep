window.SFI = window.SFI || {};

// Optional per task: phrases [swedish, note] and checks, shown before the shared phrase bank and rubric.
SFI.writing = {
  tasks: [
    {
      id: 'w-flytt', lv: 'C', type: 'Informell', title: 'Mejl: Min nya lägenhet', min: 60, max: 100,
      prompt: 'Du har flyttat till en ny lägenhet. Skriv ett mejl till en vän och berätta.',
      points: ['Berätta var du bor nu.', 'Beskriv lägenheten.', 'Berätta vad du tycker om området och varför.', 'Bjud in din vän.'],
      model: 'Hej Sara!\n\nHur mår du? Nu har jag äntligen flyttat! Jag bor i en lägenhet på Skolgatan i Västerås, på tredje våningen. Lägenheten har två rum och kök. Köket är litet, men vardagsrummet är stort och ljust. Dessutom har jag en balkong.\n\nJag tycker om området eftersom det är lugnt och ligger nära en park. Det finns en affär och en busshållplats precis utanför huset.\n\nVill du komma och hälsa på mig på lördag? Vi kan äta middag tillsammans. Säg till om du kan komma!\n\nKram,\nNadia'
    },
    {
      id: 'w-fest', lv: 'C', type: 'Informell', title: 'Mejl: Jag kan inte komma', min: 60, max: 100,
      prompt: 'Din vän Jonas fyller år och har bjudit dig på fest på lördag. Du kan inte komma. Skriv ett mejl till Jonas.',
      points: ['Tacka för inbjudan.', 'Förklara varför du inte kan komma.', 'Föreslå en annan dag och vad ni kan göra.', 'Gratulera Jonas.'],
      model: 'Hej Jonas!\n\nTack så mycket för inbjudan till din fest på lördag! Tyvärr kan jag inte komma, eftersom jag måste jobba hela helgen. En kollega är sjuk och jag har lovat att hjälpa till. Det är verkligen tråkigt, för jag tror att det blir en rolig fest.\n\nJag vill gärna fira dig en annan dag. Kan vi ses nästa fredag? Först kan vi äta på den nya restaurangen vid torget och sedan kan vi gå på bio. Jag bjuder!\n\nHör av dig och berätta om det passar. Grattis på födelsedagen!\n\nHälsningar,\nSamir'
    },
    {
      id: 'w-granne', lv: 'C', type: 'Informell', title: 'Meddelande till en granne', min: 60, max: 100,
      prompt: 'Du ska resa bort i två veckor och behöver hjälp. Skriv ett meddelande till din granne Lena.',
      points: ['Berätta vart du ska resa och hur länge.', 'Be om hjälp med två saker.', 'Förklara hur Lena får nyckeln.', 'Tacka för hjälpen.'],
      model: 'Hej Lena!\n\nJag ska resa till min familj i Polen på torsdag och är borta i två veckor. Kan du hjälpa mig med några saker under den tiden?\n\nMina blommor behöver vatten två gånger i veckan. De står i köket och i vardagsrummet. Kan du också ta in posten?\n\nJag kan lämna nyckeln hos dig på onsdag kväll, om du är hemma då. Ring mig om det är något problem.\n\nTack så jättemycket för hjälpen! Jag tar med något gott från Polen till dig.\n\nHälsningar,\nMarta på tredje våningen'
    },
    {
      id: 'w-besok', lv: 'C', type: 'Informell', title: 'Mejl: Välkommen till min stad', min: 60, max: 100,
      prompt: 'Din vän Leila bor i en annan stad och ska hälsa på dig nästa helg. Skriv ett mejl till henne.',
      points: ['Berätta att du är glad att hon kommer.', 'Förklara hur hon hittar hem till dig från stationen.', 'Föreslå två saker som ni kan göra.', 'Säg vad hon behöver ta med sig.'],
      phrases: [['Vad roligt att du kommer!', 'how nice that you are coming'], ['Du tar buss nummer …', 'you take bus number'], ['Gå av vid …', 'get off at'], ['Om det är fint väder kan vi …', 'if the weather is nice we can'], ['Glöm inte att ta med …', 'do not forget to bring']],
      checks: ['Leila could find my home with these directions.', 'I used words such as "först" and "sedan", with the verb right after them.'],
      model: 'Hej Leila!\n\nVad roligt att du kommer på fredag! Jag har längtat efter dig.\n\nDet är lätt att hitta hem till mig. Först tar du buss nummer 4 från stationen. Sedan går du av vid Storgatan. Jag bor i det gula huset bredvid apoteket, på andra våningen.\n\nPå lördag kan vi promenera i Gamla stan och fika på mitt favoritkafé. Om det är fint väder kan vi bada i sjön på söndag, så glöm inte att ta med badkläder! Du behöver också en varm tröja, för det är kallt på kvällarna.\n\nRing mig när du är framme!\n\nKram,\nSofia'
    },
    {
      id: 'w-rad', lv: 'D', type: 'Informell', title: 'Mejl: Råd till en vän', min: 100, max: 150,
      prompt: 'Din vän Karim har fått ett erbjudande om ett bra jobb i en annan stad, men han är osäker på om han ska flytta. Han ber dig om råd. Svara på hans mejl.',
      points: ['Visa att du förstår hans situation.', 'Ta upp både fördelar och nackdelar.', 'Berätta om en egen erfarenhet.', 'Ge ett tydligt råd.'],
      model: 'Hej Karim!\n\nTack för ditt mejl och grattis till jobberbjudandet! Jag förstår att det känns svårt att bestämma sig.\n\nÅ ena sidan är det ett jobb som du har drömt om länge, och lönen är bättre. Å andra sidan har du många vänner här och dina barn trivs i skolan. Det är klart att du är orolig.\n\nNär jag flyttade från Malmö till Umeå kände jag precis samma sak. Den första vintern var tuff, eftersom jag inte kände någon. Men efter några månader hade jag lärt känna mina kolleger, och nu ångrar jag mig inte alls.\n\nOm jag var du skulle jag åka dit en helg med familjen innan du svarar. Då kan ni se staden och prata om hur det känns. Jag tror att du bör ta chansen, även om det är lite läskigt.\n\nRing mig om du vill prata mer!\n\nKram,\nElif'
    },
    {
      id: 'w-forlat', lv: 'D', type: 'Informell', title: 'Mejl: Förlåt att jag inte kom', min: 100, max: 150,
      prompt: 'Du hade lovat att hjälpa din vän Mikael att flytta i lördags, men du glömde bort det. Han är besviken. Skriv ett mejl till honom.',
      points: ['Be om ursäkt.', 'Förklara vad som hände.', 'Visa att du förstår hur han känner sig.', 'Föreslå hur du kan gottgöra honom.'],
      phrases: [['Jag vill verkligen be om ursäkt för att …', 'I really want to apologise for'], ['Det var inte meningen att …', 'I did not mean to'], ['Jag förstår att du blev besviken.', 'I understand that you were disappointed'], ['Jag borde ha …', 'I should have, + supinum'], ['Jag skulle vilja gottgöra dig.', 'I would like to make it up to you']],
      checks: ['I took responsibility and did not only give excuses.', 'I used "borde ha" or "skulle ha" + supinum correctly.'],
      model: 'Hej Mikael!\n\nJag vill verkligen be om ursäkt för att jag inte kom i lördags. Jag hade lovat att hjälpa dig med flytten, och jag glömde bort det helt.\n\nMin dotter blev sjuk på fredagskvällen och vi satt på akuten halva natten. När vi äntligen kom hem somnade jag och vaknade inte förrän på eftermiddagen. Jag borde naturligtvis ha ringt dig så fort jag kom ihåg det, men jag skämdes.\n\nJag förstår att du blev besviken. Du har alltid ställt upp för mig, och det måste ha varit jobbigt att bära alla möbler själv.\n\nNu skulle jag vilja gottgöra dig. Jag är ledig hela nästa helg och kan hjälpa dig att måla eller sätta ihop möbler. Dessutom bjuder jag på middag, så att du slipper laga mat.\n\nHör av dig när du orkar!\n\nKram,\nReza'
    },
    {
      id: 'w-klagomal', lv: 'D', type: 'Formell', title: 'Formellt mejl: Klagomål till hyresvärden', min: 120, max: 180,
      prompt: 'Ventilationen i din lägenhet har varit trasig i flera veckor. Du har redan ringt hyresvärden två gånger, men inget har hänt. Skriv ett formellt mejl.',
      points: ['Presentera dig och ditt ärende.', 'Beskriv problemet och hur länge det har pågått.', 'Förklara vilka konsekvenser det har fått.', 'Säg vad du vill att hyresvärden ska göra och när.'],
      model: 'Ämne: Trasig ventilation i lägenhet 1203, Lindvägen 8\n\nHej!\n\nJag heter Amir Rahimi och hyr lägenhet 1203 på Lindvägen 8. Jag skriver till er eftersom ventilationen i min lägenhet inte har fungerat sedan början av oktober.\n\nJag har ringt er kundtjänst två gånger, den 7 och den 16 oktober. Båda gångerna fick jag svaret att en tekniker skulle kontakta mig inom några dagar. Trots detta har ingen hört av sig.\n\nProblemet påverkar vår vardag. Det är fuktigt i badrummet och jag har upptäckt mögel i taket. Dessutom har min dotter astma, och hennes besvär har blivit värre under den här perioden.\n\nJag vill därför att ni skickar en tekniker senast på fredag nästa vecka. Jag vill också få ett skriftligt svar om hur ni tänker ta hand om möglet. Om problemet inte åtgärdas kommer jag att kontakta Hyresgästföreningen för att få råd.\n\nNi når mig enklast på telefon efter klockan 15.\n\nMed vänlig hälsning,\nAmir Rahimi'
    },
    {
      id: 'w-mobil', lv: 'D', type: 'Argumenterande', title: 'Insändare: Mobiltelefoner i skolan', min: 120, max: 200,
      prompt: 'Lokaltidningen frågar: Ska mobiltelefoner vara förbjudna under hela skoldagen? Skriv en insändare där du berättar vad du tycker.',
      points: ['Säg tydligt vad du tycker.', 'Ge minst två argument med exempel.', 'Ta upp ett motargument och bemöt det.', 'Avsluta med en sammanfattning eller uppmaning.'],
      model: 'Låt barnen slippa mobilen i skolan\n\nI dag har nästan alla barn en egen mobiltelefon. Jag anser att telefonerna bör vara förbjudna under hela skoldagen, även på rasterna.\n\nFör det första stör mobilen koncentrationen. Min son går i sjätte klass och berättar att det ofta plingar i någons ficka under lektionerna. Då tappar hela klassen fokus. För det andra påverkar telefonerna livet på rasterna. Förut spelade barnen fotboll eller pratade med varandra. Nu sitter många ensamma med sina skärmar.\n\nEn del föräldrar menar att barnen måste kunna nås om något händer. Det är en förståelig oro. Skolan har emellertid en telefon, och personalen kan alltid kontakta familjen om det behövs.\n\nNaturligtvis ska barn lära sig att använda teknik, men det kan de göra på skolans datorer tillsammans med en lärare.\n\nSammanfattningsvis tycker jag att en mobilfri skola ger bättre studiero och starkare vänskap. Därför uppmanar jag alla skolor i kommunen att våga ta det här steget.\n\nMaria Lopez, förälder'
    },
    {
      id: 'w-praktik', lv: 'D', type: 'Formell', title: 'Formellt mejl: Ansökan om praktikplats', min: 120, max: 180,
      prompt: 'Du vill göra praktik på en arbetsplats som passar din utbildning eller erfarenhet. Skriv ett formellt mejl till chefen och fråga om en plats.',
      points: ['Presentera dig och förklara varför du skriver.', 'Beskriv din utbildning och erfarenhet.', 'Förklara varför du vill göra praktik just där.', 'Berätta när du kan börja och hur man når dig.'],
      phrases: [['Jag skriver till er för att fråga om …', 'I am writing to ask about'], ['Jag har erfarenhet av att …', 'I have experience of, + infinitive'], ['Jag är van vid att …', 'I am used to, + infinitive'], ['Som person är jag …', 'as a person I am'], ['Jag är särskilt intresserad av …', 'I am especially interested in'], ['Jag ser fram emot ert svar.', 'I look forward to your reply']],
      checks: ['The email has a subject line, a neutral greeting and a formal ending.', 'I gave an example that shows my skills instead of only listing them.'],
      model: 'Ämne: Förfrågan om praktikplats i höst\n\nHej!\n\nJag heter Yasmin Karimi och läser svenska på SFI, kurs D. Jag skriver till er för att fråga om det finns möjlighet att göra praktik på er förskola under hösten.\n\nI mitt hemland arbetade jag som lärare i sex år med barn mellan fem och åtta år. Jag är därför van vid att planera aktiviteter, samarbeta med kolleger och prata med föräldrar. Som person är jag lugn och ansvarsfull. När ett barn var nytt i gruppen var det ofta jag som fick hjälpa det att känna sig tryggt.\n\nJag är särskilt intresserad av er förskola eftersom ni arbetar mycket utomhus. Jag tror också att praktiken skulle ge mig möjlighet att utveckla min svenska och lära mig hur svenska förskolor fungerar.\n\nJag kan börja den 1 september och är tillgänglig fyra dagar i veckan. Jag kommer gärna på ett besök så att vi kan träffas. Ni når mig enklast via mejl.\n\nJag ser fram emot ert svar.\n\nMed vänlig hälsning,\nYasmin Karimi'
    },
    {
      id: 'w-bibliotek', lv: 'D', type: 'Argumenterande', title: 'Insändare: Ska biblioteket stängas?', min: 120, max: 200,
      prompt: 'Kommunen vill spara pengar och föreslår att det lilla biblioteket i ditt område stängs. Skriv en insändare till lokaltidningen där du berättar vad du tycker om förslaget.',
      points: ['Beskriv kort vad frågan handlar om.', 'Säg tydligt vad du tycker.', 'Ge minst två argument med exempel.', 'Bemöt kommunens argument och föreslå en annan lösning.'],
      phrases: [['Kommunen föreslår att …', 'the municipality proposes that'], ['Jag är starkt kritisk till …', 'I am strongly critical of'], ['Det är sant att …, men …', 'it is true that …, but'], ['Vad händer med dem som …?', 'what happens to those who'], ['I stället borde man …', 'instead one should'], ['Jag uppmanar politikerna att …', 'I urge the politicians to']],
      checks: ['A reader who has not heard about the proposal understands the issue.', 'I answered the other side’s argument and did not only repeat my own.'],
      model: 'Rädda vårt bibliotek!\n\nKommunen föreslår att biblioteket i Norrby ska stängas nästa år för att spara pengar. Jag är starkt kritisk till förslaget.\n\nFör det första är biblioteket mycket mer än böcker. Här får barn hjälp med läxorna och äldre får lära sig att använda internet. Själv gick jag till språkkaféet varje vecka när jag var ny i Sverige. Där fick jag mina första svenska vänner.\n\nFör det andra ligger det stora biblioteket åtta kilometer bort. Kommunen menar att vi kan ta bussen dit, men vad händer med dem som har svårt att gå eller inte har råd med en biljett? De kommer helt enkelt att stanna hemma.\n\nDet är sant att kommunen har ont om pengar. Att stänga biblioteket är emellertid fel sätt att spara. I stället borde man korta öppettiderna eller låta föreningar använda lokalen på kvällarna och betala hyra.\n\nEtt område utan mötesplatser blir ett tystare och otryggare område. Därför uppmanar jag politikerna att rösta nej.\n\nIvana Horvat, Norrby'
    }
  ],

  phrases: [
    { title: 'Börja', items: [['Hej Sara! Hur mår du?', 'informal'], ['Tack för ditt mejl!', 'informal'], ['Jag skriver till er eftersom …', 'formal'], ['Jag vill lämna ett klagomål på …', 'formal']] },
    { title: 'Tycka', items: [['Jag tycker att …', 'I think that'], ['Jag anser att …', 'I consider that, formal'], ['Enligt min åsikt …', 'in my opinion'], ['Jag håller med om att …', 'I agree that']] },
    { title: 'Orsak och följd', items: [['eftersom', 'because'], ['på grund av', 'because of'], ['därför', 'therefore'], ['Det leder till att …', 'it leads to']] },
    { title: 'Ordna texten', items: [['För det första …', 'firstly'], ['För det andra …', 'secondly'], ['Dessutom …', 'moreover'], ['Till sist …', 'finally'], ['Sammanfattningsvis …', 'in summary']] },
    { title: 'Jämföra', items: [['Å ena sidan … å andra sidan …', 'on the one hand … on the other'], ['Däremot …', 'on the other hand'], ['trots att', 'although'], ['Jämfört med …', 'compared with']] },
    { title: 'Avsluta', items: [['Hör av dig!', 'Get in touch, informal'], ['Kram,', 'informal'], ['Tack på förhand!', 'thanks in advance'], ['Med vänlig hälsning,', 'formal']] }
  ],

  rubric: [
    { title: 'Innehåll och tydlighet', items: ['I answered every point in the task.', 'A reader who does not know me would understand the text.'] },
    { title: 'Struktur och sammanhang', items: ['The text has a clear beginning, middle and end.', 'I linked sentences with at least three different connectors.'] },
    { title: 'Grammatik', items: ['The verb is in second position in my main clauses.', 'I checked verb tenses, en/ett and adjective endings.'] },
    { title: 'Ordförråd och stavning', items: ['I varied my words and did not repeat the same verb.', 'I checked spelling, capital letters and full stops.'] },
    { title: 'Mottagare', items: ['The greeting, tone and ending fit the person I am writing to.'] }
  ]
};
