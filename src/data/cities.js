// Test map. It is replaced by the real ~30-city map in Phase 5.
// lat/lon are the city's coordinates, used for direction hints.
// facts are the hints a player can buy about the city. They must not name the city.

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
    ],
  },
  {
    id: 'roskilde',
    name: 'Roskilde',
    lat: 55.642,
    lon: 12.08,
    facts: [
      'I byens domkirke er mange danske konger og dronninger begravet.',
      'Byen holder hvert år en af Nordeuropas største musikfestivaler.',
      'I byen kan du se fem vikingeskibe, der blev hævet op fra fjorden.',
      'Byen ligger for enden af en fjord.',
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
