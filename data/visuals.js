window.SFI = window.SFI || {};

(() => {
  const ball = (x, y) => `<circle class="ball" cx="${x}" cy="${y}" r="13"/>`;
  const box = (x, y = 0, w = 50) => `<path class="top" d="M${x} ${45 + y}l12-12h${w}l-12 12z"/><path class="side" d="M${x + w} ${45 + y}l12-12v38l-12 12z"/><path class="front" d="M${x} ${45 + y}h${w}v38h-${w}z"/>`;
  const table = '<path class="line" d="M26 48v38M94 48v38M38 48v28M106 34v40"/><path class="front" d="M20 48l14-14h78l-14 14z"/>';

  // Word order: [role, text, label]. A block keeps its role, so it slides when the order changes.
  // Tenses: marks are [type, start %, width %, label]; "now" is at 60 %.
  SFI.visuals = {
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
    prepositions: {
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
      ]
    }
  };
})();
