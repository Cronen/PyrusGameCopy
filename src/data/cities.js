// Test map for Phase 1. It is replaced by the real ~30-city map in Phase 5.

export const cities = [
  { id: 'kobenhavn', name: 'København', facts: ['Her kan du finde Den Lille Havfrue.'] },
  { id: 'roskilde', name: 'Roskilde', facts: ['I byens domkirke er mange danske konger og dronninger begravet.'] },
  { id: 'odense', name: 'Odense', facts: ['H.C. Andersen blev født i denne by.'] },
  { id: 'aarhus', name: 'Aarhus', facts: ['Byen har et kunstmuseum med en regnbue på taget.'] },
  { id: 'aalborg', name: 'Aalborg', facts: ['Byen ligger ved Limfjorden.'] },
  { id: 'esbjerg', name: 'Esbjerg', facts: ['Ved byens strand sidder fire store, hvide mænd og kigger ud over havet.'] },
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
