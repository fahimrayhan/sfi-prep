window.SFI = window.SFI || {};

// tables: rows[0] is the header. Text between asterisks is shown in bold.
SFI.cheatsheet = [
  {
    title: 'Verbgrupper', en: 'Verb groups 1–4', visuals: ['tenses'],
    tables: [
      { rows: [
        ['Grupp', 'Presens', 'Preteritum', 'Supinum', 'Exempel'],
        ['1', '-ar', '-ade', '-at', 'tala, tal*ar*, tal*ade*, tal*at*'],
        ['2a', '-er', '-de', '-t', 'ringa, ring*er*, ring*de*, ring*t*'],
        ['2b (k, p, s, t, x)', '-er', '-te', '-t', 'köpa, köp*er*, köp*te*, köp*t*'],
        ['3', '-r', '-dde', '-tt', 'bo, bo*r*, bo*dde*, bo*tt*'],
        ['4', '-er', 'new vowel', '-it', 'skriva, skriv*er*, skr*e*v, skriv*it*']
      ] },
      { title: 'När använder man formerna?', rows: [
        ['Form', 'Användning', 'Exempel'],
        ['Infinitiv', 'after kan, vill, ska, måste', 'Jag måste *gå*.'],
        ['Preteritum', 'finished time', 'Igår *gick* jag.'],
        ['Perfekt', 'har + supinum', 'Jag *har gått*.'],
        ['Pluskvamperfekt', 'hade + supinum', 'Hon *hade gått* när jag kom.'],
        ['Futurum', 'ska / kommer att', 'Det *kommer att* regna.'],
        ['Passiv', '-s', 'Huset *byggdes* 1920.']
      ] }
    ]
  },
  {
    title: '25 oregelbundna verb', en: 'Top 25 irregular verbs',
    tables: [
      { rows: [
        ['Infinitiv', 'Presens', 'Preteritum', 'Supinum', 'English'],
        ['vara', 'är', 'var', 'varit', 'be'],
        ['ha', 'har', 'hade', 'haft', 'have'],
        ['bli', 'blir', 'blev', 'blivit', 'become'],
        ['göra', 'gör', 'gjorde', 'gjort', 'do, make'],
        ['gå', 'går', 'gick', 'gått', 'go, walk'],
        ['stå', 'står', 'stod', 'stått', 'stand'],
        ['få', 'får', 'fick', 'fått', 'get; may'],
        ['ge', 'ger', 'gav', 'gett', 'give'],
        ['ta', 'tar', 'tog', 'tagit', 'take'],
        ['komma', 'kommer', 'kom', 'kommit', 'come'],
        ['säga', 'säger', 'sa (sade)', 'sagt', 'say'],
        ['veta', 'vet', 'visste', 'vetat', 'know'],
        ['se', 'ser', 'såg', 'sett', 'see'],
        ['äta', 'äter', 'åt', 'ätit', 'eat'],
        ['dricka', 'dricker', 'drack', 'druckit', 'drink'],
        ['skriva', 'skriver', 'skrev', 'skrivit', 'write'],
        ['sova', 'sover', 'sov', 'sovit', 'sleep'],
        ['ligga', 'ligger', 'låg', 'legat', 'lie'],
        ['lägga', 'lägger', 'lade (la)', 'lagt', 'put, lay'],
        ['sitta', 'sitter', 'satt', 'suttit', 'sit'],
        ['sätta', 'sätter', 'satte', 'satt', 'put, set'],
        ['hålla', 'håller', 'höll', 'hållit', 'hold'],
        ['finnas', 'finns', 'fanns', 'funnits', 'exist'],
        ['kunna', 'kan', 'kunde', 'kunnat', 'can'],
        ['vilja', 'vill', 'ville', 'velat', 'want']
      ] }
    ]
  },
  {
    title: 'En, ett och plural', en: 'Noun and adjective patterns',
    tables: [
      { rows: [
        ['Grupp', 'Singular', 'Bestämd', 'Plural', 'Bestämd plural'],
        ['1 -or', 'en flicka', 'flick*an*', 'flick*or*', 'flick*orna*'],
        ['2 -ar', 'en bil', 'bil*en*', 'bil*ar*', 'bil*arna*'],
        ['3 -er', 'en katt', 'katt*en*', 'katt*er*', 'katt*erna*'],
        ['4 -n', 'ett äpple', 'äpple*t*', 'äpple*n*', 'äpple*na*'],
        ['5 –', 'ett hus', 'hus*et*', 'hus', 'hus*en*']
      ] },
      { title: 'Ledtrådar', rows: [
        ['Slutar på', 'Ofta', 'Exempel'],
        ['-a, -ing, -het, -tion, -are', '*en*', 'en tidning, en möjlighet, en lärare'],
        ['-um, -ande, -ende', '*ett*', 'ett museum, ett meddelande']
      ] },
      { title: 'Adjektiv', rows: [
        ['en', 'ett', 'Plural', 'Bestämd'],
        ['en stor bil', 'ett stor*t* hus', 'stor*a* bilar', 'den stor*a* bil*en*'],
        ['en ny bil', 'ett ny*tt* hus', 'ny*a* bilar', 'min ny*a* bil'],
        ['en liten bil', 'ett lit*et* hus', '*små* bilar', 'den *lilla* bil*en*']
      ] }
    ]
  },
  {
    title: 'Ordföljd', en: 'V2 and BIFF', visuals: ['v2', 'biff'],
    tables: [
      { title: 'Huvudsats: verbet på plats 2', rows: [
        ['Först', 'Verb 1', 'Subjekt', 'Adverb', 'Verb 2', 'Resten'],
        ['Jag', '*ska*', '', 'inte', 'arbeta', 'i dag.'],
        ['I dag', '*ska*', 'jag', 'inte', 'arbeta.', ''],
        ['Om det regnar', '*vill*', 'jag', 'inte', 'gå', 'ut.'],
        ['', '*Ska*', 'du', 'inte', 'arbeta', 'i dag?']
      ] },
      { title: 'Bisats: inte före verbet (BIFF)', rows: [
        ['Inledare', 'Subjekt', 'Adverb', 'Verb', 'Resten'],
        ['… att', 'han', '*inte*', 'kan', 'komma.'],
        ['… eftersom', 'jag', '*aldrig*', 'har', 'varit där.'],
        ['… som', '', '*inte*', 'äter', 'kött.']
      ] },
      { title: 'Vad kommer efter ordet?', rows: [
        ['Ord', 'Ordföljd', 'Exempel'],
        ['och, men, eller, så', 'subject + verb', '…, men *jag har* inte tid.'],
        ['därför, dessutom, sedan, då', 'verb + subject', 'Därför *går jag* hem.'],
        ['att, om, när, eftersom, trots att', 'subject + inte + verb', '… eftersom *jag inte har* tid.']
      ] }
    ]
  },
  {
    title: 'Fraser för Skriva och Tala', en: 'Opinions, connectors and conversation',
    tables: [
      { title: 'Säga vad du tycker', rows: [
        ['Svenska', 'English'],
        ['Jag tycker / anser att …', 'I think / consider that'],
        ['Enligt min mening *är* det …', 'in my opinion it is'],
        ['Som jag ser det *finns* det …', 'as I see it there is'],
        ['Jag håller med om att …', 'I agree that'],
        ['Jag förstår hur du menar, men …', 'I see what you mean, but']
      ] },
      { title: 'Bygga ett argument', rows: [
        ['Svenska', 'English'],
        ['För det första … För det andra …', 'firstly … secondly'],
        ['En fördel / nackdel är att …', 'one advantage / disadvantage is that'],
        ['Å ena sidan … å andra sidan …', 'on the one hand … on the other'],
        ['Det är visserligen …, men …', 'it is admittedly …, but'],
        ['Det beror på att …', 'it is because'],
        ['Det leder till att …', 'it leads to'],
        ['till exempel / bland annat', 'for example / among other things'],
        ['Sammanfattningsvis *anser* jag att …', 'in summary I consider that']
      ] },
      { title: 'Hålla i gång ett samtal', rows: [
        ['Svenska', 'English'],
        ['Vad tycker du själv?', 'what do you think yourself?'],
        ['Hur menar du?', 'what do you mean?'],
        ['Kan du ge ett exempel?', 'can you give an example?'],
        ['Kan du säga det en gång till?', 'can you say that again?'],
        ['Ska vi bestämma att …?', 'shall we decide that']
      ] },
      { title: 'Börja och avsluta en text', rows: [
        ['', 'Informell', 'Formell'],
        ['Börja', 'Hej Sara! Hur mår du?', 'Hej! Jag skriver till er eftersom …'],
        ['Avsluta', 'Hör av dig! Kram,', 'Jag ser fram emot ert svar. Med vänlig hälsning,']
      ] }
    ]
  }
];
