window.SFI = window.SFI || {};

// part 1 = short everyday texts, part 2 = longer articles.
// mc: options[0] is the correct answer (shuffled on screen).
// short: every group in keys needs at least one match in the learner's answer.
SFI.reading = [
  {
    id: 'r-tvattstuga', lv: 'C', part: 1, kind: 'Anslag', title: 'Tvättstugan stängd',
    text: [
      'Till alla boende på Björkgatan 12',
      'Tvättstugan är stängd tisdagen den 14 maj klockan 8–16 eftersom vi byter två maskiner. Bokade tider den dagen gäller inte. Du kan boka en ny tid på listan vid hissen.',
      'Har du frågor? Ring Karin Lund, 070-174 06 10, vardagar före klockan 15.'
    ],
    questions: [
      { type: 'mc', q: 'Varför är tvättstugan stängd?', options: ['Man ska byta maskiner.', 'Man ska städa.', 'Hissen är trasig.'], why: '"… eftersom vi byter två maskiner."' },
      { type: 'mc', q: 'Vad ska du göra om du har bokat tid den 14 maj?', options: ['Boka en ny tid på listan.', 'Komma efter klockan 8.', 'Ringa till hissfirman.'], why: 'Bokade tider gäller inte. Man bokar en ny tid på listan vid hissen.' },
      { type: 'short', q: 'När kan man ringa Karin Lund?', keys: [['vardag', 'måndag till fredag', 'måndag–fredag', 'mån'], ['15', 'tre']], model: 'På vardagar före klockan 15.' }
    ]
  },
  {
    id: 'r-forskola', lv: 'C', part: 1, kind: 'Meddelande', title: 'Kan du hämta Leo?',
    text: [
      'Hej Amina! Jag kan tyvärr inte hämta Leo på förskolan i dag, för jag måste jobba över. Kan du göra det? Han ska hämtas senast halv fem.',
      'Hans regnkläder hänger i hallen på förskolan och han behöver ta med dem hem. Jag är hemma vid sju. Tack snälla! /Johan'
    ],
    questions: [
      { type: 'mc', q: 'Varför kan Johan inte hämta Leo?', options: ['Han måste arbeta längre.', 'Han är sjuk.', 'Han har inga regnkläder.'], why: '"Jobba över" betyder att arbeta längre än vanligt.' },
      { type: 'short', q: 'Vilken tid måste Leo hämtas senast?', keys: [['halv fem', '16.30', '16:30', '4.30', '4:30']], model: 'Halv fem (16.30).' },
      { type: 'mc', q: 'Vad ska Leo ta med sig hem?', options: ['Sina regnkläder.', 'Sin mat.', 'Johans nycklar.'], why: '"Hans regnkläder … han behöver ta med dem hem."' }
    ]
  },
  {
    id: 'r-cykel', lv: 'C', part: 1, kind: 'Annons', title: 'Cykel säljes',
    text: [
      'Säljer min blå damcykel, tre år gammal. Cykeln har sju växlar och nya däck, men lampan fram är trasig. Pris: 900 kronor. Lås ingår.',
      'Cykeln finns i Solna och måste hämtas. Skicka ett sms om du vill komma och titta. Jag svarar inte i telefon på dagtid.'
    ],
    questions: [
      { type: 'mc', q: 'Vad är fel på cykeln?', options: ['Lampan fungerar inte.', 'Däcken är gamla.', 'Låset saknas.'], why: '"… men lampan fram är trasig."' },
      { type: 'short', q: 'Hur ska man kontakta säljaren?', keys: [['sms', 'meddelande']], model: 'Man ska skicka ett sms.' }
    ]
  },
  {
    id: 'r-lulea', lv: 'C', part: 2, kind: 'Artikel', title: 'Ett nytt liv i Luleå',
    text: [
      'När Maryam kom till Luleå för fyra år sedan var det januari och tjugo minusgrader. – Jag hade aldrig sett så mycket snö, säger hon och skrattar. Jag ville åka hem direkt.',
      'I dag arbetar Maryam som kock på en skola. Varje dag lagar hon mat till 300 elever. Hon börjar klockan sex på morgonen och slutar klockan tre. Hon tycker om jobbet eftersom hon har trevliga kolleger och får prata svenska hela dagen.',
      'I början var det svårt att lära känna människor. Men en dag frågade en kollega om hon ville följa med och åka skidor. Maryam ramlade många gånger, men hon hade roligt. Nu åker hon skidor nästan varje helg på vintern.',
      'I framtiden vill Maryam öppna en egen restaurang. Först ska hon gå en kurs i företagande på kvällarna. – Det kommer att ta tid, säger hon, men jag har lärt mig att ha tålamod.'
    ],
    questions: [
      { type: 'mc', q: 'Vad ville Maryam göra när hon först kom till Luleå?', options: ['Åka hem igen.', 'Åka skidor.', 'Öppna en restaurang.'], why: '"Jag ville åka hem direkt."' },
      { type: 'mc', q: 'Varför tycker Maryam om sitt jobb?', options: ['Kollegerna är trevliga och hon får prata svenska.', 'Hon får börja sent på morgonen.', 'Hon får gratis mat.'], why: 'Se andra stycket: "… eftersom hon har trevliga kolleger och får prata svenska hela dagen."' },
      { type: 'short', q: 'Vad gör Maryam ofta på helgerna på vintern?', keys: [['skid']], model: 'Hon åker skidor.' },
      { type: 'mc', q: 'Vad ska Maryam göra innan hon öppnar en restaurang?', options: ['Gå en kurs.', 'Flytta till en annan stad.', 'Sluta prata svenska på jobbet.'], why: '"Först ska hon gå en kurs i företagande på kvällarna."' }
    ]
  },
  {
    id: 'r-simhall', lv: 'C', part: 1, kind: 'Anslag', title: 'Nya tider i simhallen',
    text: [
      'Från och med den 1 juni har simhallen sommartider. Vi har öppet måndag till fredag klockan 7–19 och lördagar klockan 9–15. På söndagar är det stängt hela sommaren.',
      'Barn under 8 år måste bada tillsammans med en vuxen. Barn under 3 år badar gratis.',
      'Simskolan för vuxna börjar den 10 juni. Anmäl dig i receptionen eller på vår webbplats senast den 3 juni. Kursen kostar 600 kronor och du betalar vid första tillfället.'
    ],
    questions: [
      { type: 'mc', q: 'När är simhallen stängd under sommaren?', options: ['På söndagar.', 'På lördagar.', 'På måndagar.'], why: '"På söndagar är det stängt hela sommaren."' },
      { type: 'mc', q: 'Vad gäller för ett barn som är sex år?', options: ['Barnet måste bada med en vuxen.', 'Barnet badar gratis.', 'Barnet får bada ensamt.'], why: 'Barn under 8 år måste bada med en vuxen. Det är bara gratis för barn under 3 år.' },
      { type: 'short', q: 'Vilken dag måste man senast anmäla sig till simskolan?', keys: [['3 juni', 'tredje juni', '3:e juni', '3/6']], model: 'Senast den 3 juni.' },
      { type: 'mc', q: 'När betalar man för kursen?', options: ['När kursen börjar.', 'När man anmäler sig.', 'När kursen är slut.'], why: '"… du betalar vid första tillfället", alltså första gången.' }
    ]
  },
  {
    id: 'r-skolutflykt', lv: 'C', part: 1, kind: 'Mejl', title: 'Utflykt med klass 2B',
    text: [
      'Hej alla föräldrar! På torsdag ska klass 2B åka på utflykt till Naturmuseet. Vi samlas på skolgården klockan 8.15 och bussen går klockan 8.30. Vi är tillbaka i skolan ungefär klockan 14.',
      'Barnen behöver ha med sig matsäck och en vattenflaska. De behöver inga pengar, för skolan betalar både bussen och inträdet. Vi ska vara ute en stund efter lunch, så ta på barnen varma kläder.',
      'Vi behöver två föräldrar som kan följa med och hjälpa till. Svara på det här mejlet före onsdag om du har möjlighet. Hälsningar, Petra, klasslärare'
    ],
    questions: [
      { type: 'short', q: 'Vilken tid ska barnen vara på skolgården?', keys: [['8.15', '8:15', '08.15', 'kvart över åtta', 'kvart över 8']], model: 'Klockan 8.15 (kvart över åtta).' },
      { type: 'mc', q: 'Vad ska barnen ta med sig?', options: ['Mat och vatten.', 'Pengar till bussen.', 'Pengar till inträdet.'], why: '"Matsäck" är mat som man tar med sig. Skolan betalar bussen och inträdet.' },
      { type: 'mc', q: 'Varför ska barnen ha varma kläder?', options: ['De ska vara utomhus efter lunchen.', 'Det är kallt på museet.', 'De ska gå till museet.'], why: '"Vi ska vara ute en stund efter lunch."' },
      { type: 'mc', q: 'Vem ska svara på mejlet?', options: ['Föräldrar som kan följa med.', 'Alla föräldrar i klassen.', 'Föräldrar som inte vill betala.'], why: 'Petra behöver två föräldrar som kan hjälpa till.' }
    ]
  },
  {
    id: 'r-stambyte', lv: 'D', part: 1, kind: 'Information', title: 'Stambyte i er trappuppgång',
    text: [
      'I september påbörjar vi stambytet i er trappuppgång. Arbetet beräknas pågå i åtta veckor. Under den tiden går det inte att använda badrum och toalett i lägenheten, men det kommer att finnas tillfälliga duschar och toaletter på gården.',
      'Vattnet i köket stängs bara av under kortare perioder, och då meddelar vi detta minst två dagar i förväg.',
      'Hyresgäster som på grund av sjukdom inte kan bo kvar under arbetet kan ansöka om en ersättningslägenhet. Ansökan ska ha kommit in senast den 15 juni.'
    ],
    questions: [
      { type: 'mc', q: 'Vad gäller under stambytet?', options: ['Man får använda toalett och dusch utanför lägenheten.', 'Köket är utan vatten i åtta veckor.', 'Alla hyresgäster får en annan lägenhet.'], why: 'Det finns tillfälliga duschar och toaletter på gården.' },
      { type: 'short', q: 'Vem kan ansöka om en ersättningslägenhet?', keys: [['sjuk']], model: 'Hyresgäster som inte kan bo kvar på grund av sjukdom.' },
      { type: 'short', q: 'Hur lång tid i förväg får man veta att vattnet i köket stängs av?', keys: [['två', '2']], model: 'Minst två dagar i förväg.' }
    ]
  },
  {
    id: 'r-insandare', lv: 'D', part: 1, kind: 'Insändare', title: 'Bilfritt, men inte utan bussar',
    text: [
      'Kommunen vill göra Storgatan bilfri och många affärsägare protesterar. De är rädda att kunderna ska försvinna. Jag förstår oron, men när en gata blir trevligare stannar folk gärna längre och handlar mer.',
      'Däremot måste kommunen lösa en sak först. Äldre och personer med funktionsnedsättning måste kunna ta sig fram. Utan bättre busstrafik säger jag nej, trots att jag i grunden är för förslaget.',
      '/Cyklist och pensionär'
    ],
    questions: [
      { type: 'mc', q: 'Vad tycker skribenten om förslaget?', options: ['Det är bra, men bara under en förutsättning.', 'Det är dåligt eftersom affärerna förlorar kunder.', 'Det bör genomföras så snart som möjligt.'], why: 'Skribenten är "i grunden för förslaget" men säger nej utan bättre busstrafik.' },
      { type: 'mc', q: 'Varför protesterar affärsägarna?', options: ['De tror att de kommer att få färre kunder.', 'De vill ha fler bussar.', 'De tycker att gatan är ful.'], why: '"De är rädda att kunderna ska försvinna."' },
      { type: 'short', q: 'Vad måste kommunen förbättra först?', keys: [['buss', 'kollektivtrafik']], model: 'Busstrafiken.' }
    ]
  },
  {
    id: 'r-distans', lv: 'D', part: 2, kind: 'Artikel', title: 'Distansarbete: frihet eller ensamhet?',
    text: [
      'För några år sedan var det ovanligt att arbeta hemifrån. I dag är det en självklar del av arbetslivet för många kontorsanställda. Men alla är inte nöjda med utvecklingen.',
      'Sofia Berg, som är systemutvecklare, arbetar hemma fyra dagar i veckan. Hon sparar nästan två timmar om dagen eftersom hon slipper pendla. – Jag hinner laga riktig mat och hämta barnen i tid. Dessutom kan jag koncentrera mig bättre när ingen stör mig, säger hon.',
      'Hennes kollega Omar Haddad ser annorlunda på saken. Han bor ensam i en etta och saknar pratet vid kaffemaskinen. – Vissa dagar pratar jag inte med någon alls. Det är också svårt att veta när arbetsdagen är slut när datorn står på köksbordet.',
      'Enligt företagets personalchef, Lena Ström, finns det ingen lösning som passar alla. Företaget har därför bestämt att alla ska vara på kontoret på tisdagar, medan resten av veckan är valfri. Nyanställda rekommenderas dock att vara på plats oftare, eftersom det är lättare att lära sig jobbet när man kan fråga någon direkt.',
      '– Vi trodde att frågan skulle handla om teknik, säger Lena Ström, men den handlar egentligen om människor.'
    ],
    questions: [
      { type: 'mc', q: 'Vilken fördel nämner Sofia?', options: ['Hon får mer tid eftersom hon inte behöver resa till jobbet.', 'Hon får högre lön.', 'Hon får tätare kontakt med sina kolleger.'], why: 'Hon "slipper pendla" och sparar nästan två timmar om dagen.' },
      { type: 'short', q: 'Vad saknar Omar när han arbetar hemma?', keys: [['prat', 'kolleg', 'kaffemaskin', 'social', 'umgås']], model: 'Han saknar att prata med kollegerna vid kaffemaskinen.' },
      { type: 'mc', q: 'Vad har företaget bestämt?', options: ['Alla ska vara på kontoret en dag i veckan.', 'Alla ska arbeta hemma på tisdagar.', 'Nyanställda får inte arbeta hemma.'], why: 'Tisdagar är obligatoriska, resten av veckan är valfri.' },
      { type: 'mc', q: 'Varför bör nyanställda vara på kontoret oftare?', options: ['De lär sig arbetet lättare.', 'De har ingen dator hemma.', 'De är ofta ensamma.'], why: '"… det är lättare att lära sig jobbet när man kan fråga någon direkt."' },
      { type: 'mc', q: 'Vad menar Lena Ström i sista stycket?', options: ['Människors olika behov är viktigare än tekniken.', 'Tekniken fungerar fortfarande dåligt.', 'Företaget behöver anställa fler.'], why: 'Frågan "handlar egentligen om människor".' }
    ]
  },
  {
    id: 'r-begagnat', lv: 'D', part: 2, kind: 'Artikel', title: 'När begagnat blev populärt',
    text: [
      'Secondhandbutiken i centrala Örebro öppnar klockan tio, men redan en kvart tidigare står det folk utanför. – För tio år sedan var våra kunder främst studenter och människor med ont om pengar, berättar butikschefen Per Nyman. Nu kommer alla.',
      'Det finns flera skäl till förändringen. Många vill spara pengar, men allt fler tänker också på miljön. Att tillverka nya kläder kräver stora mängder vatten och energi. Om ett plagg används längre behöver färre nya produceras.',
      'Men utvecklingen har även en baksida. När begagnade kläder blir populära stiger priserna, vilket drabbar dem som verkligen behöver handla billigt. Dessutom menar kritiker att vissa köper mer än de behöver, just för att det känns klimatsmart.',
      'Per Nyman håller delvis med. – Det bästa plagget är det du redan har i garderoben, säger han. Därför ordnar butiken sedan i våras kurser där man får lära sig att laga sina kläder. Kurserna är gratis och har blivit så populära att det nu är kö till dem.'
    ],
    questions: [
      { type: 'mc', q: 'Hur har butikens kunder förändrats?', options: ['Nu handlar alla typer av människor där.', 'Nu är de flesta kunder studenter.', 'Kunderna är färre än tidigare.'], why: '"Nu kommer alla."' },
      { type: 'short', q: 'Vilka två skäl till förändringen nämns i texten?', keys: [['pengar', 'spara', 'billig', 'ekonomi'], ['miljö', 'klimat']], model: 'Man vill spara pengar och man tänker på miljön.' },
      { type: 'mc', q: 'Vilken nackdel beskrivs?', options: ['Priserna stiger, så det blir svårare för dem med lite pengar.', 'Kläderna håller sämre kvalitet.', 'Butiken måste stänga tidigare.'], why: '"… stiger priserna, vilket drabbar dem som verkligen behöver handla billigt."' },
      { type: 'mc', q: 'Vad menar Per Nyman med "Det bästa plagget är det du redan har i garderoben"?', options: ['Man bör använda sina kläder längre i stället för att köpa nya.', 'Man bör sälja kläderna i sin garderob.', 'Dyra kläder är alltid bäst.'], why: 'Det är också därför butiken ordnar kurser i att laga kläder.' },
      { type: 'short', q: 'Vad lär man sig på butikens kurser?', keys: [['laga', 'reparera', 'sy']], model: 'Man lär sig att laga sina kläder.' }
    ]
  },
  {
    id: 'r-karriarbyte', lv: 'D', part: 2, kind: 'Artikel', title: 'Hon bytte yrke mitt i livet',
    text: [
      'När Annika Dahl fyllde 46 hade hon arbetat på samma bank i över tjugo år. Lönen var bra och kollegerna trevliga. Ändå kände hon sig allt tröttare när väckarklockan ringde. – Jag satt framför en skärm hela dagarna och undrade vem jag egentligen hjälpte, berättar hon.',
      'I dag arbetar hon som undersköterska på ett äldreboende i Gävle. Vägen dit var inte helt enkel. Hon var tvungen att gå en utbildning på ett och ett halvt år, och under den tiden levde familjen på hennes mans lön och sparade pengar. De sålde bilen och ställde in två semesterresor.',
      'Det svåraste var dock inte ekonomin utan omgivningens reaktioner. Flera vänner tyckte att hon var oansvarig som lämnade en trygg anställning. Hennes tonårsdotter var däremot den som uppmuntrade henne mest. – Hon sa att jag alltid hade uppmanat henne att följa sina drömmar, och att det var min tur nu.',
      'Studievägledaren Karim Aziz möter många vuxna som funderar på att byta bana. Han råder dem att inte säga upp sig direkt. – Prova först, säger han. Följ med någon på jobbet en dag eller arbeta extra under en helg. Många har en romantisk bild av yrket, och den stämmer inte alltid med verkligheten.',
      'Annika tjänar mindre nu och har ofta ont i ryggen efter ett arbetspass. Trots det ångrar hon ingenting. – Förut räknade jag timmarna till helgen. Nu händer det att jag glömmer att titta på klockan.'
    ],
    questions: [
      { type: 'mc', q: 'Varför ville Annika lämna banken?', options: ['Hon tyckte inte att arbetet kändes meningsfullt.', 'Hon hade för låg lön.', 'Hon kom inte överens med sina kolleger.'], why: 'Hon "undrade vem jag egentligen hjälpte". Lönen var bra och kollegerna trevliga.' },
      { type: 'short', q: 'Ge ett exempel på vad familjen gjorde för att klara ekonomin.', keys: [['bil', 'semester', 'resa', 'resor', 'spara', 'mans lön', 'mannens lön']], model: 'De sålde bilen, ställde in två semesterresor och levde på mannens lön och sparade pengar.' },
      { type: 'mc', q: 'Vad var svårast för Annika under förändringen?', options: ['Att andra var kritiska till hennes beslut.', 'Att utbildningen var för svår.', 'Att dottern inte förstod henne.'], why: 'Det svåraste var "omgivningens reaktioner". Dottern var den som uppmuntrade henne mest.' },
      { type: 'mc', q: 'Vilket råd ger studievägledaren?', options: ['Man bör testa yrket innan man slutar på sitt jobb.', 'Man bör säga upp sig så snart som möjligt.', 'Man bör välja det yrke man alltid har drömt om.'], why: '"Prova först", säger han, och råder folk att inte säga upp sig direkt.' },
      { type: 'mc', q: 'Vad menar Annika när hon säger att hon glömmer att titta på klockan?', options: ['Hon trivs så bra att tiden går fort.', 'Hon kommer ofta för sent.', 'Hon har för mycket att göra.'], why: 'Hon jämför med banken, där hon "räknade timmarna till helgen".' }
    ]
  },
  {
    id: 'r-matsvinn', lv: 'D', part: 2, kind: 'Artikel', title: 'Skolan som slutade slänga mat',
    text: [
      'På Ekbackens skola slängde eleverna tidigare så mycket mat att köket behövde tömma soporna två gånger om dagen. I dag har matsvinnet minskat med nästan hälften. Förklaringen är varken dyr teknik eller strängare regler.',
      '– Vi började med att fråga eleverna, säger kökschefen Milan Petrović. Personalen hade länge trott att barnen inte tyckte om maten. Det visade sig att problemet snarare var stressen. Eleverna hade bara tjugo minuter på sig, och många hann inte äta upp.',
      'Skolan förlängde därför lunchen med tio minuter, vilket innebar att skoldagen blev något längre. Några föräldrar protesterade, eftersom barnen kom hem senare. Samtidigt satte köket upp en våg vid diskbänken. Varje dag kunde eleverna läsa på en tavla hur många kilo mat som hade slängts, och klasserna tävlade om att slänga minst.',
      'Alla var emellertid inte övertygade om att tävlingen var en bra idé. Skolsköterskan Eva Lindqvist var orolig för att vissa barn tog för lite mat bara för att klassen skulle vinna. – Ett barn som växer måste äta sig mätt, säger hon. Efter hennes kritik ändrade skolan reglerna. Nu tävlar klasserna inte längre mot varandra, utan hela skolan försöker nå ett gemensamt mål.',
      'De pengar som skolan sparar används till bättre råvaror. Flera andra skolor i kommunen har hört av sig för att lära sig mer. – De frågar alltid vilken utrustning de ska köpa, säger Milan Petrović och skrattar. Jag brukar svara att de kan börja med en stol och sätta sig ner bland eleverna.'
    ],
    questions: [
      { type: 'mc', q: 'Varför slängde eleverna så mycket mat tidigare?', options: ['De hade för lite tid att äta.', 'De tyckte inte om maten.', 'De fick för stora portioner.'], why: 'Personalen trodde att maten var problemet, men "problemet snarare var stressen".' },
      { type: 'short', q: 'Varför protesterade några föräldrar?', keys: [['sen', 'längre']], model: 'Skoldagen blev längre och barnen kom hem senare.' },
      { type: 'mc', q: 'Vad var skolsköterskan orolig för?', options: ['Att barn åt för lite för att klassen skulle vinna.', 'Att maten inte var nyttig.', 'Att lunchen hade blivit för lång.'], why: '"… vissa barn tog för lite mat bara för att klassen skulle vinna."' },
      { type: 'short', q: 'Vad använder skolan de sparade pengarna till?', keys: [['råvaror', 'råvara', 'bättre mat', 'ingredienser']], model: 'Till bättre råvaror.' },
      { type: 'mc', q: 'Vad menar Milan Petrović med sitt svar till de andra skolorna?', options: ['Det viktigaste är att lyssna på eleverna.', 'Skolorna behöver köpa nya möbler.', 'Skolorna bör skaffa dyrare utrustning.'], why: 'Skolan lyckades eftersom den började med att fråga eleverna, inte tack vare teknik.' }
    ]
  }
];
