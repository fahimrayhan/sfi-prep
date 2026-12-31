window.SFI = window.SFI || {};

(() => {
  const ball = (x, y) => `<circle class="ball" cx="${x}" cy="${y}" r="13"/>`;
  const box = (x, y = 0, w = 50) => `<path class="top" d="M${x} ${45 + y}l12-12h${w}l-12 12z"/><path class="side" d="M${x + w} ${45 + y}l12-12v38l-12 12z"/><path class="front" d="M${x} ${45 + y}h${w}v38h-${w}z"/>`;
  const table = '<path class="line" d="M26 48v38M94 48v38M38 48v28M106 34v40"/><path class="front" d="M20 48l14-14h78l-14 14z"/>';

  const arrow = (x1, y, x2) => { const d = x2 > x1 ? -7 : 7; return `<path class="line go" d="M${x1} ${y}H${x2}m${d} -6l${-d} 6l${d} 6"/>`; };
  const house = '<path class="front" d="M62 42h46v42h-46z"/><path class="top" d="M54 44l31-26 31 26z"/>';
  const person = (x, name, cls = 'side') => `<circle class="${cls}" cx="${x}" cy="34" r="9"/><path class="${cls}" d="M${x - 13} 74c0-34 26-34 26 0z"/><text x="${x}" y="92">${name}</text>`;
  const clock = (h, m) => {
    const hand = (deg, len) => { const a = deg * Math.PI / 180; return `<path class="line" d="M65 47L${(65 + len * Math.sin(a)).toFixed(1)} ${(47 - len * Math.cos(a)).toFixed(1)}"/>`; };
    const ticks = [...Array(12).keys()].map(i => `<path d="M65 9v5" transform="rotate(${i * 30} 65 47)"/>`).join('');
    return `<circle class="top" cx="65" cy="47" r="42"/>${ticks}${hand(h * 30 + m / 2, 20)}${hand(m * 6, 32)}`;
  };

  // Text between * is highlighted, text between ~ is struck out.
  // Word order: [role, text, label]. A block keeps its role, so it slides when the order changes.
  // Tenses: marks are [type, start %, width %, label]; "now" is at 60 %.
  SFI.visuals = {
    questions: {
      type: 'order', title: 'Frågeordet först', numbered: true,
      steps: [
        { name: 'Svar', words: [['s', 'Du'], ['v', 'bor'], ['t', 'i Lund', 'Plats']], note: 'A normal sentence: the subject is first.' },
        { name: 'Ja eller nej?', words: [['v', 'Bor'], ['s', 'du'], ['t', 'i Lund', 'Plats']], end: '?', note: 'Yes/no question: the verb moves to the front.' },
        { name: 'Var?', words: [['t', 'Var', 'Frågeord'], ['v', 'bor'], ['s', 'du']], end: '?', note: 'The question word replaces the answer and moves to the front. The verb is second.' }
      ]
    },
    connectors: {
      type: 'order', title: 'Tre lag av bindeord',
      steps: [
        { name: 'så', lead: 'Jag är sjuk,', words: [['c', 'så', 'Plats 0'], ['s', 'jag'], ['v', 'jobbar'], ['a', 'inte']], note: 'Och, men, eller, så, för: normal order.' },
        { name: 'därför', lead: 'Jag är sjuk.', words: [['c', 'Därför', 'Plats 1'], ['v', 'jobbar'], ['s', 'jag'], ['a', 'inte']], note: 'Därför, dessutom, sedan: the verb jumps in front of the subject.' },
        { name: 'eftersom', lead: 'Jag är hemma', words: [['c', 'eftersom', 'Bisats'], ['s', 'jag'], ['a', 'inte'], ['v', 'jobbar']], note: 'Eftersom, att, om, när: "inte" jumps in front of the verb.' }
      ]
    },
    relative: {
      type: 'order', title: 'Två meningar blir en',
      steps: [
        { name: 'Två meningar', lead: 'Jag har en vän.', words: [['s', 'Han'], ['v', 'äter'], ['a', 'inte'], ['o', 'kött']], note: 'Two separate sentences about the same person.' },
        { name: 'En mening', lead: 'Jag har en vän', words: [['s', 'som'], ['a', 'inte'], ['v', 'äter'], ['o', 'kött']], note: '"Som" replaces "han", and "inte" moves in front of the verb.' }
      ]
    },
    particles: {
      type: 'order', title: 'Verbet och den lilla partikeln',
      steps: [
        { name: 'Ja', words: [['s', 'Jag'], ['v', 'tycker'], ['p', 'om', 'Partikel'], ['o', 'kaffe']], note: 'Verb and particle belong together. Stress the particle.' },
        { name: 'Nej', words: [['s', 'Jag'], ['v', 'tycker'], ['a', 'inte'], ['p', 'om', 'Partikel'], ['o', 'kaffe']], note: '"Inte" squeezes in between them.' },
        { name: 'Fråga', words: [['v', 'Tycker'], ['s', 'du'], ['p', 'om', 'Partikel'], ['o', 'kaffe']], end: '?', note: 'In a question, the subject squeezes in between them.' }
      ]
    },
    passive: {
      type: 'order', title: 'Från aktiv till passiv',
      steps: [
        { name: 'Aktiv', words: [['s', 'Kocken', 'Gör det'], ['v', 'lagar'], ['o', 'maten']], note: 'The person who does it comes first.' },
        { name: 'Passiv', words: [['o', 'Maten', 'Subjekt'], ['v', 'lagas'], ['s', 'av kocken', 'Gör det']], note: 'The food moves to the front, and the verb changes -r to -s.' },
        { name: 'Utan person', words: [['o', 'Maten', 'Subjekt'], ['v', 'lagas'], ['t', 'här', 'Plats']], note: 'You can leave out the person. This is the most common use.' }
      ]
    },
    det: {
      type: 'order', title: 'Det håller platsen',
      steps: [
        { name: 'Vanlig', words: [['s', 'En katt'], ['v', 'sitter'], ['t', 'på bordet', 'Plats']], note: 'Correct, but it sounds a little stiff.' },
        { name: 'Med det', words: [['c', 'Det', 'Platshållare'], ['v', 'sitter'], ['s', 'en katt'], ['t', 'på bordet', 'Plats']], note: '"Det" takes the first seat, and the new thing comes after the verb.' }
      ]
    },
    modals: {
      type: 'scale', title: 'Från stopp till måste',
      rows: [
        ['Du *får inte* gå.', 'It is forbidden', 0], ['Du *behöver inte* gå.', 'It is your choice', 25], ['Du *får* gå.', 'You have permission', 45],
        ['Du *borde* gå.', 'It is good advice', 70], ['Du *måste* gå.', 'You have no choice', 100]
      ]
    },
    conditional: {
      type: 'scale', title: 'Hur troligt är det?',
      rows: [
        ['Om jag *har* tid *kommer* jag.', 'Possible: it may happen', 70], ['Om jag *hade* tid *skulle* jag *komma*.', 'Imagined: I do not have time now', 25],
        ['Om jag *hade haft* tid *skulle* jag *ha kommit*.', 'Too late: it did not happen', 0]
      ]
    },
    verbgroups: {
      type: 'build', title: 'Byt ut ändelsen',
      rows: [
        ['1', 'tal~ar~', 'tal*ade*', 'tal*at*'], ['2a', 'ring~er~', 'ring*de*', 'ring*t*'], ['2b', 'köp~er~', 'köp*te*', 'köp*t*'],
        ['3', 'bo~r~', 'bo*dde*', 'bo*tt*'], ['4', 'skriv~er~', 'skr*e*v', 'skriv*it*']
      ], note: 'Presens, then preteritum, then supinum (after har).'
    },
    imperative: {
      type: 'build', title: 'Ta bort och säg till',
      rows: [['-ar', 'vänta~r~', 'Vänta!'], ['-er', 'skriv~er~', 'Skriv!'], ['-r', 'gå~r~', 'Gå!']], note: 'Start from presens. After -ar and short verbs, only the r goes. After -er, both letters go.'
    },
    participles: {
      type: 'build', title: 'Samma verb, tre former',
      rows: [['en', 'dörr', 'en stäng*d* dörr'], ['ett', 'fönster', 'ett stäng*t* fönster'], ['fler', 'dörrar', 'stäng*da* dörrar']], note: 'The particip follows the noun, exactly like an adjective.'
    },
    nouns: {
      type: 'build', title: 'Artikeln flyttar till slutet',
      rows: [['en', '~en~ bil', 'bil*en*'], ['en', '~en~ lampa', 'lampa*n*'], ['ett', '~ett~ hus', 'hus*et*'], ['ett', '~ett~ äpple', 'äpple*t*']], note: '"A car" becomes "the car" when en jumps to the end of the word.'
    },
    plural: {
      type: 'build', title: 'Fem sätt att bli fler',
      rows: [['en', 'flick~a~', 'flick*or*', 'flick*orna*'], ['en', 'bil', 'bil*ar*', 'bil*arna*'], ['en', 'katt', 'katt*er*', 'katt*erna*'], ['ett', 'äpple', 'äpple*n*', 'äpple*na*'], ['ett', 'hus', 'hus', 'hus*en*']],
      note: 'One, then several, then "the" + several.'
    },
    adjectives: [
      { type: 'build', title: 'Adjektivet härmar ordet', rows: [['en', 'bil', 'en stor bil'], ['ett', 'hus', 'ett stor*t* hus'], ['fler', 'bilar', 'stor*a* bilar'], ['den', 'bilen', 'den stor*a* bilen']] },
      { type: 'scale', title: 'Jämför', rows: [['Mopeden är *snabb*.', 'fast', 30], ['Bilen är *snabbare*.', 'faster', 60], ['Tåget är *snabbast*.', 'fastest', 100]] }
    ],
    pronouns: {
      type: 'scenes', title: 'Vems fru?',
      scenes: [
        { text: 'Erik älskar *sin* fru.', en: 'his own wife', svg: person(24, 'Erik', 'ball') + arrow(44, 50, 84) + person(106, 'Eriks fru', 'ball') },
        { text: 'Erik älskar *hans* fru.', en: "another man's wife", svg: person(24, 'Erik', 'ball') + arrow(44, 50, 84) + person(106, 'Alis fru') }
      ]
    },
    place: {
      type: 'scenes', title: 'Punkt eller pil?',
      scenes: [
        { text: 'Hon är *hemma*.', en: 'Var? at home', svg: house + ball(85, 66) },
        { text: 'Hon går *hem*.', en: 'Vart? to home', svg: house + ball(16, 66) + arrow(32, 66, 56) },
        { text: 'Hon går *hemifrån*.', en: 'Varifrån? from home', svg: house + ball(16, 66) + arrow(56, 66, 33) },
        { text: 'Hon är *ute*.', en: 'Var? outside', svg: house + ball(24, 66) }
      ]
    },
    time: {
      type: 'scenes', title: 'Vad är klockan?',
      scenes: [[3, 0, '*tre*'], [3, 10, '*tio över* tre'], [3, 15, '*kvart över* tre'], [3, 25, '*fem i halv* fyra'], [3, 30, '*halv* fyra'], [3, 35, '*fem över halv* fyra'], [3, 45, '*kvart i* fyra'], [3, 50, '*tio i* fyra']]
        .map(([h, m, t]) => ({ text: `Klockan är ${t}.`, en: `${h}.${String(m).padStart(2, '0')}`, svg: clock(h, m) }))
    },
    v2: {
      type: 'order', title: 'Verbet på plats 2', numbered: true,
      steps: [
        { name: 'Rak', words: [['s', 'Jag'], ['v', 'äter'], ['o', 'fisk'], ['t', 'i dag']], note: 'Subject first, then the verb.' },
        { name: 'Omvänd', words: [['t', 'I dag'], ['v', 'äter'], ['s', 'jag'], ['o', 'fisk']], note: 'Time first. The verb stays in place 2, so the subject moves after it.' },
        { name: 'Bisats först', words: [['t', 'När jag är sjuk', 'Bisats'], ['v', 'äter'], ['s', 'jag'], ['o', 'fisk']], note: 'A whole clause can fill place 1. The verb still comes next.' },
        { name: 'Fråga', words: [['v', 'Äter'], ['s', 'du'], ['o', 'fisk'], ['t', 'i dag']], end: '?', note: 'Yes/no questions are the exception: the verb comes first.' }
      ]
    },
    biff: {
      type: 'order', title: 'Inte byter plats',
      steps: [
        { name: 'Huvudsats', words: [['s', 'Jag'], ['v', 'äter'], ['a', 'inte'], ['o', 'kött']], note: 'Main clause: "inte" comes after the verb.' },
        { name: 'Bisats', lead: 'Hon vet', words: [['c', 'att'], ['s', 'jag'], ['a', 'inte'], ['v', 'äter'], ['o', 'kött']], note: 'Subordinate clause: "inte" jumps in front of the verb.' }
      ]
    },
    tenses: {
      type: 'timeline', title: 'Tempus på en tidslinje',
      rows: [
        { name: 'Pluskvamperfekt', ex: 'Jag *hade ätit* när du kom.', note: 'Before another past event', marks: [['dot', 14], ['ring', 38, 0, 'du kom']] },
        { name: 'Preteritum', ex: 'Jag *åt* klockan tolv.', note: 'Finished, at a known time', marks: [['dot', 30, 0, 'kl. 12']] },
        { name: 'Perfekt', ex: 'Jag *har ätit*.', note: 'Done some time before now, exactly when is not said', marks: [['range', 10, 50]] },
        { name: 'Perfekt + i', ex: 'Jag *har bott* här i två år.', note: 'Started in the past and still true', marks: [['line', 20, 40, 'två år']] },
        { name: 'Presens', ex: 'Jag *äter* nu.', note: 'Happening now', marks: [['dot', 60]] },
        { name: 'Futurum', ex: 'Jag *ska äta* i kväll.', note: 'A plan for later', marks: [['dot', 82, 0, 'i kväll']] }
      ]
    },
    prepositions: [{
      type: 'scenes', title: 'Var är bollen?',
      scenes: [
        { word: 'i', rest: 'lådan', en: 'in', svg: `<path class="side" d="M32 45l12-12h50l-12 12z"/>${ball(63, 36)}<path class="side" d="M82 45l12-12v38l-12 12z"/><path class="front" d="M32 45h50v38h-50z"/>` },
        { word: 'på', rest: 'bordet', en: 'on', svg: table + ball(66, 28) },
        { word: 'under', rest: 'bordet', en: 'under', svg: ball(66, 73) + table },
        { word: 'över', rest: 'bordet', en: 'above', svg: table + '<ellipse class="shadow" cx="66" cy="41" rx="10" ry="3"/>' + ball(66, 11) },
        { word: 'framför', rest: 'lådan', en: 'in front of', svg: box(38) + ball(56, 80) },
        { word: 'bakom', rest: 'lådan', en: 'behind', svg: ball(88, 32) + box(32) },
        { word: 'bredvid', rest: 'lådan', en: 'next to', svg: box(18) + ball(102, 70) },
        { word: 'mellan', rest: 'lådorna', en: 'between', svg: box(4, 0, 28) + ball(66, 70) + box(86, 0, 28) }
      ].map(s => ({ ...s, text: `Bollen är *${s.word}* ${s.rest}.` }))
    }, {
      type: 'timeline', title: 'När händer det?',
      rows: [
        { name: 'för … sedan', ex: 'Jag kom *för* två dagar *sedan*.', note: 'Counting back from now', marks: [['dot', 25, 0, '2 dagar']] },
        { name: 'i måndags', ex: 'Vi sågs *i måndags*.', note: 'Last Monday', marks: [['dot', 38, 0, 'måndag']] },
        { name: 'i', ex: 'Jag har bott här *i* två år.', note: 'How long', marks: [['line', 20, 40, '2 år']] },
        { name: 'på måndag', ex: 'Vi ses *på* måndag.', note: 'The coming Monday', marks: [['dot', 78, 0, 'måndag']] },
        { name: 'om', ex: 'Jag kommer *om* två dagar.', note: 'Counting forward from now', marks: [['dot', 86, 0, '2 dagar']] }
      ]
    }]
  };
})();
