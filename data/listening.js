window.SFI = window.SFI || {};

// lines: [speaker, text]. Write numbers and times as words so the voice reads them naturally.
// Questions use the same format as reading.js.
SFI.listening = [
  {
    id: 'l-tag', lv: 'C', kind: 'Utrop', title: 'På stationen', intro: 'Du är på en tågstation och hör ett utrop.',
    lines: [
      ['Utrop', 'Information till resande mot Uppsala.'],
      ['Utrop', 'Tåget klockan fjorton och tio är cirka tjugo minuter försenat på grund av ett signalfel.'],
      ['Utrop', 'Tåget avgår från spår fem i stället för spår tre.'],
      ['Utrop', 'Vi ber om ursäkt för förseningen.']
    ],
    questions: [
      { type: 'mc', q: 'Varför är tåget försenat?', options: ['Det är ett signalfel.', 'Det är dåligt väder.', 'Det finns ingen förare.'], why: '"… på grund av ett signalfel."' },
      { type: 'short', q: 'Från vilket spår går tåget?', keys: [['fem', '5']], model: 'Spår fem.' }
    ]
  },
  {
    id: 'l-vard', lv: 'C', kind: 'Telefonmeddelande', title: 'Meddelande från vårdcentralen', intro: 'Elena har fått ett röstmeddelande.',
    lines: [
      ['Sköterska', 'Hej, det här är ett meddelande till Elena Petrova från vårdcentralen Linden.'],
      ['Sköterska', 'Din tid hos doktor Nilsson på torsdag klockan nio måste tyvärr flyttas, eftersom doktorn är sjuk.'],
      ['Sköterska', 'Du har fått en ny tid på måndag klockan halv elva. Kom gärna tio minuter tidigare.'],
      ['Sköterska', 'Om tiden inte passar kan du ringa oss före klockan fyra i dag. Hej då!']
    ],
    questions: [
      { type: 'mc', q: 'Varför får Elena en ny tid?', options: ['Läkaren är sjuk.', 'Elena är sjuk.', 'Vårdcentralen är stängd.'], why: '"… eftersom doktorn är sjuk."' },
      { type: 'short', q: 'Vilken dag och tid är den nya tiden?', keys: [['måndag'], ['halv elva', '10.30', '10:30']], model: 'Måndag klockan halv elva.' },
      { type: 'mc', q: 'Vad ska Elena göra om tiden inte passar?', options: ['Ringa i dag före klockan fyra.', 'Komma på torsdag ändå.', 'Skicka ett mejl till doktorn.'], why: '"… kan du ringa oss före klockan fyra i dag."' }
    ]
  },
  {
    id: 'l-jacka', lv: 'C', kind: 'Dialog', title: 'I klädaffären', intro: 'En kund pratar med en expedit.',
    lines: [
      ['Expedit', 'Hej! Kan jag hjälpa dig?'],
      ['Kund', 'Ja, hej. Jag köpte den här jackan i lördags, men den är för liten.'],
      ['Expedit', 'Jaha. Vill du byta den mot en större?'],
      ['Kund', 'Ja, gärna, om ni har den i storlek fyrtio.'],
      ['Expedit', 'Ett ögonblick. Tyvärr, den är slut i svart. Men vi har den i grönt.'],
      ['Kund', 'Nej, jag vill helst ha en svart. Kan jag få pengarna tillbaka?'],
      ['Expedit', 'Javisst. Har du kvar kvittot?'],
      ['Kund', 'Ja, här är det.'],
      ['Expedit', 'Tack. Pengarna finns på ditt konto inom tre dagar.']
    ],
    questions: [
      { type: 'mc', q: 'Vad är problemet med jackan?', options: ['Den är för liten.', 'Den är trasig.', 'Den var för dyr.'], why: '"… men den är för liten."' },
      { type: 'mc', q: 'Varför byter kunden inte jackan?', options: ['Den rätta storleken finns bara i en annan färg.', 'Kunden har inget kvitto.', 'Affären byter inte varor.'], why: 'Jackan är slut i svart, och kunden vill inte ha en grön.' },
      { type: 'short', q: 'När får kunden pengarna?', keys: [['tre', '3']], model: 'Inom tre dagar.' }
    ]
  },
  {
    id: 'l-butik', lv: 'C', kind: 'Utrop', title: 'I mataffären', intro: 'Du handlar mat och hör ett utrop i högtalaren.',
    lines: [
      ['Utrop', 'Hej och välkomna till Matboden! I dag har vi extra bra priser i fruktavdelningen.'],
      ['Utrop', 'Äpplen från Skåne kostar bara femton kronor kilot. Köper du två paket kaffe får du det tredje gratis.'],
      ['Utrop', 'Vi vill också påminna om att affären stänger redan klockan sex i kväll, eftersom det är helg i morgon.'],
      ['Utrop', 'I morgon har vi stängt hela dagen. Välkommen tillbaka på fredag klockan åtta!']
    ],
    questions: [
      { type: 'mc', q: 'Vad får man om man köper två paket kaffe?', options: ['Ett paket till utan att betala.', 'Ett kilo äpplen.', 'Femton kronor rabatt.'], why: '"Köper du två paket kaffe får du det tredje gratis."' },
      { type: 'short', q: 'Vilken tid stänger affären i kväll?', keys: [['sex', '6', '18']], model: 'Klockan sex (18.00).' },
      { type: 'mc', q: 'När kan man handla i affären igen?', options: ['På fredag.', 'I morgon.', 'I morgon efter klockan åtta.'], why: 'Affären är stängd hela dagen i morgon och öppnar på fredag klockan åtta.' }
    ]
  },
  {
    id: 'l-frisor', lv: 'C', kind: 'Telefonsamtal', title: 'Boka tid hos frisören', intro: 'Hassan ringer till en frisör.',
    lines: [
      ['Frisör', 'Salong Saxen, det är Lina.'],
      ['Hassan', 'Hej, jag heter Hassan. Jag skulle vilja boka en tid för klippning.'],
      ['Frisör', 'Javisst. När passar det dig?'],
      ['Hassan', 'Helst på lördag, om det går.'],
      ['Frisör', 'Tyvärr, på lördag är det fullt. Jag har en tid på fredag klockan kvart över fyra.'],
      ['Hassan', 'Jag slutar jobbet klockan fyra, så det hinner jag inte. Har du något senare?'],
      ['Frisör', 'Ja, klockan fem går också bra.'],
      ['Hassan', 'Perfekt, då tar jag den. Vad kostar det?'],
      ['Frisör', 'En vanlig klippning kostar trehundrafemtio kronor. Om du inte kan komma måste du ringa senast dagen innan, annars får du betala ändå.'],
      ['Hassan', 'Okej, jag förstår. Tack så mycket!']
    ],
    questions: [
      { type: 'short', q: 'Vilken dag och tid får Hassan?', keys: [['fredag'], ['fem', ' 5', '17']], model: 'Fredag klockan fem.' },
      { type: 'mc', q: 'Varför tar Hassan inte den första tiden på fredag?', options: ['Han hinner inte dit från jobbet.', 'Han vill hellre komma på morgonen.', 'Den är redan bokad.'], why: 'Han slutar klockan fyra och hinner inte till kvart över fyra.' },
      { type: 'mc', q: 'Vad händer om Hassan inte kommer och inte har ringt?', options: ['Han måste betala ändå.', 'Han får en ny tid på lördag.', 'Han får inte boka tid mer.'], why: '"… annars får du betala ändå."' }
    ]
  },
  {
    id: 'l-schema', lv: 'D', kind: 'Dialog', title: 'Ett samtal om schemat', intro: 'Ali pratar med sin chef.',
    lines: [
      ['Chef', 'Kom in, Ali! Du ville prata om ditt schema?'],
      ['Ali', 'Ja, tack för att du har tid. Jag har blivit antagen till en kvällskurs i höst, så jag undrar om jag kan sluta tidigare på tisdagar och torsdagar.'],
      ['Chef', 'Vad roligt, grattis! Hur mycket tidigare handlar det om?'],
      ['Ali', 'Kursen börjar klockan fem, så jag skulle behöva gå vid fyra.'],
      ['Chef', 'Torsdagar är inga problem. På tisdagar är vi däremot redan för få, särskilt på eftermiddagen.'],
      ['Ali', 'Jag förstår. Jag skulle kunna arbeta någon lördag i stället.'],
      ['Chef', 'Lördagar behöver vi faktiskt hjälp med. Om du tar varannan lördag löser vi tisdagarna.'],
      ['Ali', 'Det låter rimligt. Ska vi skriva ner det?'],
      ['Chef', 'Ja, jag mejlar ett förslag i morgon, så får du läsa igenom det innan vi bestämmer något.']
    ],
    questions: [
      { type: 'mc', q: 'Varför vill Ali sluta tidigare?', options: ['Han ska gå en kurs.', 'Han ska hämta barn.', 'Han har fått ett extrajobb.'], why: '"Jag har blivit antagen till en kvällskurs i höst."' },
      { type: 'mc', q: 'Vad är problemet med tisdagar?', options: ['Det är för lite personal på eftermiddagen.', 'Det är möte på kvällen.', 'Chefen är ledig då.'], why: '"På tisdagar är vi däremot redan för få."' },
      { type: 'short', q: 'Vad ska Ali göra i utbyte?', keys: [['lördag']], model: 'Han ska arbeta varannan lördag.' },
      { type: 'mc', q: 'Vad händer efter samtalet?', options: ['Chefen skickar ett förslag som Ali ska läsa.', 'Ali skriver ett nytt schema.', 'Det nya schemat börjar gälla direkt.'], why: 'Chefen mejlar ett förslag innan de bestämmer något.' }
    ]
  },
  {
    id: 'l-sprakkafe', lv: 'D', kind: 'Intervju', title: 'Språkkaféet på biblioteket', intro: 'En radioreporter intervjuar Birgitta Holm.',
    lines: [
      ['Reporter', 'I dag träffar jag Birgitta Holm, som startade ett språkkafé på biblioteket för sex år sedan. Varför gjorde du det?'],
      ['Birgitta', 'Jag hade precis gått i pension och saknade mina elever. Samtidigt hörde jag att många som läser svenska aldrig får tillfälle att prata med svenskar utanför skolan.'],
      ['Reporter', 'Hur går det till?'],
      ['Birgitta', 'Vi dricker kaffe och väljer ett ämne varje vecka. Det viktiga är att ingen rättar fel hela tiden. Då vågar folk prata.'],
      ['Reporter', 'Har det varit svårt på något sätt?'],
      ['Birgitta', 'Ja, i början kom det nästan inga svenskar. Vi hade tjugo deltagare och två volontärer. Men sedan skrev tidningen om oss, och då ändrades allt.'],
      ['Reporter', 'Vad har du själv lärt dig?'],
      ['Birgitta', 'Att jag pratade för fort! Och att man kan bli nära vänner trots att man inte har samma modersmål.']
    ],
    questions: [
      { type: 'mc', q: 'Vad arbetade Birgitta troligen med tidigare?', options: ['Hon var lärare.', 'Hon var journalist.', 'Hon var bibliotekarie.'], why: 'Hon hade gått i pension och "saknade sina elever".' },
      { type: 'mc', q: 'Varför vågar folk prata på kaféet, enligt Birgitta?', options: ['Ingen rättar dem hela tiden.', 'Alla har samma modersmål.', 'De har förberett ett tal.'], why: '"Det viktiga är att ingen rättar fel hela tiden."' },
      { type: 'mc', q: 'Vad var svårt i början?', options: ['Det kom för få svenskar.', 'Det kom för få deltagare.', 'De hade ingen lokal.'], why: 'Det var tjugo deltagare men bara två volontärer.' },
      { type: 'short', q: 'Vad har Birgitta lärt sig om sitt eget sätt att prata?', keys: [['fort', 'snabb']], model: 'Hon pratade för fort.' }
    ]
  },
  {
    id: 'l-nyheter', lv: 'D', kind: 'Lokalnyheter', title: 'Dyrare att parkera', intro: 'Du hör ett kort nyhetsinslag på lokalradion.',
    lines: [
      ['Nyheter', 'Från och med första januari blir det dyrare att parkera i centrala Ekstad. Avgiften höjs från tjugo till trettio kronor i timmen.'],
      ['Nyheter', 'Samtidigt sänks priset på månadskort för bussen. Kommunen hoppas att fler ska lämna bilen hemma.'],
      ['Nyheter', 'Oppositionen är kritisk och menar att beslutet drabbar familjer som bor utanför staden, där bussarna går sällan.'],
      ['Nyheter', 'Beslutet väntas ge kommunen fyra miljoner kronor om året, och pengarna ska användas till nya cykelvägar.']
    ],
    questions: [
      { type: 'mc', q: 'Vad vill kommunen uppnå?', options: ['Att färre ska köra bil till centrum.', 'Att fler ska parkera i centrum.', 'Att bussarna ska gå oftare.'], why: '"Kommunen hoppas att fler ska lämna bilen hemma."' },
      { type: 'mc', q: 'Varför är oppositionen kritisk?', options: ['Beslutet är dåligt för familjer utanför staden.', 'Månadskortet blir för dyrt.', 'Avgiften borde höjas ännu mer.'], why: 'Utanför staden går bussarna sällan, så familjerna behöver bilen.' },
      { type: 'short', q: 'Vad ska pengarna användas till?', keys: [['cykel']], model: 'Till nya cykelvägar.' }
    ]
  },
  {
    id: 'l-anstallning', lv: 'D', kind: 'Anställningsintervju', title: 'Intervju på ett hotell', intro: 'Samira söker jobb som receptionist och träffar hotellchefen.',
    lines: [
      ['Chefen', 'Välkommen, Samira! Du har sökt tjänsten som receptionist. Kan du börja med att berätta lite om dig själv?'],
      ['Samira', 'Ja, tack. Jag har arbetat med service i nästan tio år. De senaste tre åren har jag jobbat på ett kafé här i stan, och innan dess arbetade jag i receptionen på ett litet hotell i mitt hemland.'],
      ['Chefen', 'Varför vill du lämna kaféet?'],
      ['Samira', 'Jag trivs bra där, men jag har lärt mig det mesta och skulle vilja ha mer ansvar. Dessutom talar jag fyra språk, och det har jag sällan nytta av i dag.'],
      ['Chefen', 'Det skulle du ha nytta av här, för de flesta av våra gäster kommer från andra länder. Kan du ge ett exempel på en svår situation som du har löst?'],
      ['Samira', 'Ja. En gång hade vi bokat samma rum till två familjer, och hotellet var fullt. Jag bad om ursäkt, bjöd dem på middag och ringde runt till andra hotell tills jag hittade ett rum. Familjen kom faktiskt tillbaka året efter.'],
      ['Chefen', 'Imponerande. Tjänsten innebär en del arbete på kvällar och helger. Hur ser du på det?'],
      ['Samira', 'Kvällar går utmärkt. Helger fungerar också, men helst inte varje helg, eftersom jag har barn.'],
      ['Chefen', 'Det förstår jag. Man arbetar var tredje helg. Har du några frågor till mig?'],
      ['Samira', 'Ja, erbjuder ni någon utbildning i början?'],
      ['Chefen', 'Absolut. Du går bredvid en erfaren kollega i två veckor. Vi ska träffa två sökande till och hör av oss senast nästa onsdag, oavsett vad vi bestämmer.']
    ],
    questions: [
      { type: 'mc', q: 'Varför vill Samira byta jobb?', options: ['Hon vill ha mer ansvar.', 'Hon trivs inte på kaféet.', 'Hon vill slippa arbeta på kvällar.'], why: 'Hon trivs bra men "skulle vilja ha mer ansvar" och använda sina språk.' },
      { type: 'mc', q: 'Vilket problem berättar Samira om?', options: ['Två familjer hade fått samma rum.', 'En gäst vägrade att betala.', 'En familj hade kommit till fel hotell.'], why: '"En gång hade vi bokat samma rum till två familjer."' },
      { type: 'short', q: 'Hur ofta måste man arbeta på helgen?', keys: [['tredje', '3:e', 'var 3']], model: 'Var tredje helg.' },
      { type: 'mc', q: 'Hur lär man sig arbetet i början?', options: ['Man arbetar tillsammans med en van kollega.', 'Man går en kurs på kvällarna.', 'Man får en skriftlig instruktion.'], why: '"Du går bredvid en erfaren kollega i två veckor."' },
      { type: 'mc', q: 'Vad händer efter intervjun?', options: ['Samira får besked senast på onsdag i nästa vecka.', 'Samira ska ringa hotellet på onsdag.', 'Samira får bara besked om hon får jobbet.'], why: 'Chefen hör av sig "senast nästa onsdag, oavsett vad vi bestämmer".' }
    ]
  },
  {
    id: 'l-brandskydd', lv: 'D', kind: 'Informationsmöte', title: 'Brandskydd i huset', intro: 'En representant för en bostadsförening informerar de boende.',
    lines: [
      ['Informatör', 'Godkväll och tack för att så många har kommit. Som ni vet började det brinna i ett av våra källarförråd i förra månaden. Ingen skadades, men det kunde ha slutat mycket värre.'],
      ['Informatör', 'Enligt räddningstjänsten berodde branden på ett batteri till en elcykel som stod på laddning. Från och med i dag är det därför förbjudet att ladda batterier i källaren.'],
      ['Informatör', 'Vi har också sett att många ställer barnvagnar och möbler i trapphuset. Jag förstår att det är praktiskt, men trapphuset måste vara tomt så att alla kan ta sig ut och räddningstjänsten kan komma in.'],
      ['Informatör', 'För er som har barnvagn öppnar vi ett nytt rum på bottenvåningen den första mars. Er vanliga nyckel passar i dörren.'],
      ['Informatör', 'Under nästa vecka kommer vi att besöka alla lägenheter för att kontrollera brandvarnarna. Behövs det en ny så får ni den utan kostnad. Ni som inte är hemma kan lämna en nyckel till vaktmästaren.'],
      ['Informatör', 'Till sist en viktig sak. Om det brinner hos någon annan och trapphuset är fullt av rök ska ni stanna i lägenheten, stänga dörren och ringa ett ett två. Många tror att man alltid ska springa ut, men röken är ofta farligare än elden.'],
      ['Informatör', 'Då tar jag gärna emot frågor.']
    ],
    questions: [
      { type: 'mc', q: 'Vad orsakade branden?', options: ['Ett batteri som laddades.', 'En barnvagn i trapphuset.', 'En trasig brandvarnare.'], why: 'Branden "berodde på ett batteri till en elcykel som stod på laddning".' },
      { type: 'short', q: 'Var ska man ställa barnvagnen från och med den första mars?', keys: [['bottenvåning', 'nytt rum', 'nya rum', 'barnvagnsrum']], model: 'I ett nytt rum på bottenvåningen.' },
      { type: 'mc', q: 'Vad kostar en ny brandvarnare för de boende?', options: ['Ingenting.', 'Lika mycket som en nyckel.', 'Det får de veta nästa vecka.'], why: '"… så får ni den utan kostnad."' },
      { type: 'mc', q: 'Vad ska man göra om det brinner hos någon annan och trapphuset är fullt av rök?', options: ['Stanna i lägenheten och ringa 112.', 'Springa ut så fort som möjligt.', 'Gå ner till källaren.'], why: 'Röken är ofta farligare än elden, så man ska stanna, stänga dörren och ringa.' }
    ]
  }
];
