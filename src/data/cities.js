// Test map. It is replaced by the real ~30-city map in Phase 5.
// lat/lon are the city's real coordinates; the map position is calculated from them (see map.js).
// labelLeft: true puts the name on the left of the dot, where it would otherwise overlap a neighbour.
// facts are the city's hints: 4–7 per city. They must not name the city.

export const cities = [
  {
    id: 'kobenhavn',
    name: 'København',
    lat: 55.676,
    lon: 12.568,
    facts: [
      'Her kan du finde Den Lille Havfrue.',
      'Byen har en forlystelseshave, der åbnede i 1843.',
      'Kongefamilien bor på et slot med fire ens palæer i denne by.',
      'Det er Danmarks største by.',
      'Byen har over en million indbyggere, når forstæderne regnes med.',
      'Byen ligger ud til Øresund.',
      'Byen har Danmarks største lufthavn.',
    ],
  },
  {
    id: 'roskilde',
    name: 'Roskilde',
    lat: 55.642,
    lon: 12.08,
    labelLeft: true,
    facts: [
      'I byens domkirke er mange danske konger og dronninger begravet.',
      'Byen holder hvert år en af Nordeuropas største musikfestivaler.',
      'I byen kan du se fem vikingeskibe, der blev hævet op fra fjorden.',
      'Byen ligger for enden af en fjord.',
      'Byen har omkring 50.000 indbyggere.',
      'Byen ligger på Sjælland.',
    ],
  },
  {
    id: 'odense',
    name: 'Odense',
    lat: 55.396,
    lon: 10.388,
    facts: [
      'H.C. Andersen blev født i denne by.',
      'Det er Danmarks tredjestørste by.',
      'Byen ligger på øen mellem Sjælland og Jylland.',
      'Byen har sit navn efter en nordisk gud.',
      'Byen har mellem 150.000 og 200.000 indbyggere.',
      'Byen ligger ikke ud til havet, men en kanal forbinder den med en fjord.',
    ],
  },
  {
    id: 'aarhus',
    name: 'Aarhus',
    lat: 56.157,
    lon: 10.211,
    facts: [
      'Byen har et kunstmuseum med en regnbue på taget.',
      'Det er Danmarks næststørste by.',
      'I byen ligger frilandsmuseet Den Gamle By.',
      'Byen var europæisk kulturhovedstad i 2017.',
      'Byen har over 250.000 indbyggere.',
      'Byen ligger ud til en bugt i Kattegat.',
      'Byen ligger i Østjylland.',
    ],
  },
  {
    id: 'aalborg',
    name: 'Aalborg',
    lat: 57.048,
    lon: 9.919,
    facts: [
      'Byen ligger ved Limfjorden.',
      'Byen er kendt for sin akvavit.',
      'Byen har en kendt gade fyldt med barer, som er opkaldt efter en jomfru.',
      'Det er den største by i den nordlige del af Jylland.',
      'Byen har over 100.000 indbyggere.',
      'På den anden side af fjorden ligger Nørresundby.',
    ],
  },
  {
    id: 'esbjerg',
    name: 'Esbjerg',
    lat: 55.476,
    lon: 8.459,
    facts: [
      'Ved byens strand sidder fire store, hvide mænd og kigger ud over havet.',
      'Byen er centrum for Danmarks olie- og gasindustri i Nordsøen.',
      'Fra byen kan man tage færgen til Fanø.',
      'Byen blev grundlagt i 1868 som havneby.',
      'Byen har mellem 50.000 og 100.000 indbyggere.',
      'Byen ligger ud til Vadehavet.',
      'Byen ligger i Sydvestjylland.',
    ],
  },
]

// Routes go both ways. Transport type and distance are added in Phase 5.
export const routes = [
  ['kobenhavn', 'roskilde'],
  ['roskilde', 'odense'],
  ['odense', 'esbjerg'],
  ['odense', 'aarhus'],
  ['esbjerg', 'aarhus'],
  ['aarhus', 'aalborg'],
]
