// Starter set of quiz questions. More are added in Phase 6.
// Each question has the correct answer and three wrong options. The options are shuffled in the game.

export const questions = {
  easy: [
    { question: 'Hvad er Danmarks hovedstad?', answer: 'København', wrong: ['Aarhus', 'Odense', 'Aalborg'] },
    { question: 'Hvor mange dage er der i et skudår?', answer: '366', wrong: ['365', '364', '367'] },
    { question: 'Hvilken farve får man, når man blander blå og gul?', answer: 'Grøn', wrong: ['Lilla', 'Orange', 'Brun'] },
    { question: 'Hvilket dyr siger "muh"?', answer: 'Ko', wrong: ['Får', 'Gris', 'Hest'] },
    { question: 'Hvor mange ben har en edderkop?', answer: '8', wrong: ['6', '10', '4'] },
    { question: 'Hvad er den største ø i selve Danmark?', answer: 'Sjælland', wrong: ['Fyn', 'Lolland', 'Bornholm'] },
  ],
  medium: [
    { question: 'Hvem skrev eventyret "Den grimme ælling"?', answer: 'H.C. Andersen', wrong: ['Karen Blixen', 'Søren Kierkegaard', 'Brødrene Grimm'] },
    { question: 'Hvad er det kemiske tegn for guld?', answer: 'Au', wrong: ['Ag', 'Gd', 'Go'] },
    { question: 'Hvilken planet er nærmest Solen?', answer: 'Merkur', wrong: ['Venus', 'Mars', 'Jorden'] },
    { question: 'Hvor mange spillere har et fodboldhold på banen ad gangen?', answer: '11', wrong: ['10', '9', '12'] },
    { question: 'Hvilket hav ligger vest for Jylland?', answer: 'Nordsøen', wrong: ['Østersøen', 'Kattegat', 'Skagerrak'] },
    { question: 'Hvor mange regioner er Danmark inddelt i?', answer: '5', wrong: ['4', '6', '14'] },
  ],
  hard: [
    { question: 'I hvilket år blev Storebæltsbroen åbnet for biltrafik?', answer: '1998', wrong: ['1994', '2001', '1989'] },
    { question: 'I hvilket år blev Danmark medlem af EF (i dag EU)?', answer: '1973', wrong: ['1972', '1986', '1992'] },
    { question: 'Hvilken dansk fysiker fik Nobelprisen i fysik i 1922?', answer: 'Niels Bohr', wrong: ['H.C. Ørsted', 'Tycho Brahe', 'Ole Rømer'] },
    { question: 'Hvad er Danmarks længste vandløb?', answer: 'Gudenåen', wrong: ['Skjern Å', 'Suså', 'Karup Å'] },
    { question: 'Hvilket grundstof har atomnummer 1?', answer: 'Brint', wrong: ['Helium', 'Ilt', 'Kulstof'] },
    { question: 'I hvilket år blev Danmarks første grundlov underskrevet?', answer: '1849', wrong: ['1814', '1864', '1915'] },
  ],
  veryHard: [
    { question: 'Hvilken dansk astronom viste, at lyset bevæger sig med en endelig hastighed?', answer: 'Ole Rømer', wrong: ['Tycho Brahe', 'Niels Bohr', 'H.C. Ørsted'] },
    { question: 'Hvor mange kommuner har Danmark haft siden kommunalreformen i 2007?', answer: '98', wrong: ['96', '102', '271'] },
    { question: 'Hvilken konge indførte enevælden i Danmark i 1660?', answer: 'Frederik 3.', wrong: ['Christian 4.', 'Christian 5.', 'Frederik 4.'] },
  ],
}
