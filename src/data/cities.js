// The cities on the map, and the routes between them.
// lat/lon are the city's real coordinates; the map position is calculated from them (see map.js).
// facts are the city's hints: 4–7 per city. They must not name the city.

export const cities = [
  // Nordjylland
  {
    id: 'skagen',
    name: 'Skagen',
    lat: 57.7209,
    lon: 10.5839,
    facts: [
      'Ved Grenen tæt på byen mødes Skagerrak og Kattegat.',
      'En kendt gruppe malere boede og malede her i 1800-tallet.',
      'Byen ligger tæt på Danmarks nordligste spids.',
      'Den Tilsandede Kirke ligger tæt på byen.',
      'Byen har under 10.000 indbyggere.',
    ],
  },
  {
    id: 'frederikshavn',
    name: 'Frederikshavn',
    lat: 57.4407,
    lon: 10.5366,
    facts: [
      'Herfra sejler færger til Göteborg og Læsø.',
      'Byen har en stor havn ud til Kattegat.',
      'Et gammelt krudttårn er et af byens kendte vartegn.',
      'Byen har mellem 20.000 og 30.000 indbyggere.',
    ],
  },
  {
    id: 'hjorring',
    name: 'Hjørring',
    lat: 57.4642,
    lon: 9.9823,
    facts: [
      'Byen er en af Danmarks ældste købstæder.',
      'Byen ligger i Vendsyssel.',
      'Byen ligger tæt på Vesterhavet og badebyen Lønstrup.',
      'Byen har mellem 20.000 og 30.000 indbyggere.',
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
    id: 'thisted',
    name: 'Thisted',
    lat: 56.9552,
    lon: 8.6945,
    facts: [
      'Byen ligger ved Limfjorden i Thy.',
      'Danmarks første nationalpark ligger tæt på byen.',
      'Byens bryggeri er kendt for sin øl.',
      'Byen har mellem 10.000 og 20.000 indbyggere.',
    ],
  },

  // Midtjylland
  {
    id: 'viborg',
    name: 'Viborg',
    lat: 56.4532,
    lon: 9.402,
    facts: [
      'Byen har en stor domkirke med to tårne.',
      'I middelalderen blev danske konger hyldet ved landstinget i byen.',
      'Byen ligger ved to søer.',
      'Vestre Landsret ligger i byen.',
      'Byen har omkring 40.000 indbyggere.',
    ],
  },
  {
    id: 'randers',
    name: 'Randers',
    lat: 56.4607,
    lon: 10.0364,
    facts: [
      'Byen har en regnskov under tre store glaskupler.',
      'Byen ligger ved Gudenåen, tæt på hvor den løber ud i en fjord.',
      'Byen var engang kendt for sine fine handsker.',
      'Byen har mellem 50.000 og 100.000 indbyggere.',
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
    id: 'silkeborg',
    name: 'Silkeborg',
    lat: 56.1697,
    lon: 9.5451,
    facts: [
      'Byen ligger midt i Søhøjlandet.',
      'På byens museum kan du se Tollundmanden, et moselig fra jernalderen.',
      'Himmelbjerget ligger tæt på byen.',
      'Gudenåen løber gennem byen.',
      'Byen har omkring 50.000 indbyggere.',
    ],
  },
  {
    id: 'herning',
    name: 'Herning',
    lat: 56.1393,
    lon: 8.9738,
    facts: [
      'Byen er kendt for sin tekstilindustri.',
      'Byen har et stort messe- og koncertcenter.',
      'Byen ligger midt i Jylland.',
      'Byen har omkring 50.000 indbyggere.',
    ],
  },

  // Syddanmark
  {
    id: 'vejle',
    name: 'Vejle',
    lat: 55.7093,
    lon: 9.5357,
    facts: [
      'Byen ligger for enden af en fjord, som en lang motorvejsbro går over.',
      'Ved havnen ligger et bølgeformet boligbyggeri.',
      'Byen ligger i en dal omgivet af skov og bakker.',
      'Byen har mellem 50.000 og 100.000 indbyggere.',
    ],
  },
  {
    id: 'billund',
    name: 'Billund',
    lat: 55.7308,
    lon: 9.1153,
    facts: [
      'Et verdenskendt legetøjsfirma blev grundlagt i denne by.',
      'Byen har Danmarks næststørste lufthavn.',
      'Byen har en forlystelsespark bygget af plastikklodser.',
      'Byen har under 10.000 indbyggere.',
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
  {
    id: 'ribe',
    name: 'Ribe',
    lat: 55.328,
    lon: 8.76,
    facts: [
      'Det er Danmarks ældste by.',
      'Byens domkirke blev bygget i 1100-tallet.',
      'Byen ligger tæt på Vadehavet.',
      'Om aftenen kan man gå med vægteren på hans runde gennem byen.',
      'Byen har under 10.000 indbyggere.',
    ],
  },
  {
    id: 'kolding',
    name: 'Kolding',
    lat: 55.4904,
    lon: 9.4722,
    facts: [
      'Midt i byen ligger et slot, der brændte i 1808.',
      'Byen ligger for enden af en fjord ud til Lillebælt.',
      'Byen har et kendt museum for kunst og design.',
      'Byen har mellem 50.000 og 100.000 indbyggere.',
    ],
  },
  {
    id: 'fredericia',
    name: 'Fredericia',
    lat: 55.5657,
    lon: 9.7526,
    facts: [
      'Byen blev bygget som fæstning og har stadig sine volde.',
      'Byen ligger ved Lillebælt.',
      'Byen er et vigtigt knudepunkt for jernbanen.',
      'En statue af en soldat minder om et slag ved byen i 1849.',
      'Byen har omkring 40.000 indbyggere.',
    ],
  },
  {
    id: 'sonderborg',
    name: 'Sønderborg',
    lat: 54.9138,
    lon: 9.7922,
    facts: [
      'Byen ligger på øen Als.',
      'Slaget ved Dybbøl i 1864 fandt sted lige ved byen.',
      'Byen har et slot ud til vandet.',
      'Byen har mellem 20.000 og 30.000 indbyggere.',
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
    id: 'svendborg',
    name: 'Svendborg',
    lat: 55.0598,
    lon: 10.6068,
    facts: [
      'Byen kaldes porten til Det Sydfynske Øhav.',
      'Byen ligger ud til et smalt sund.',
      'Herfra sejler færgen til Ærø.',
      'Byen har mellem 20.000 og 30.000 indbyggere.',
    ],
  },
  {
    id: 'nyborg',
    name: 'Nyborg',
    lat: 55.3127,
    lon: 10.7896,
    facts: [
      'Byen har et af Danmarks ældste kongeslotte.',
      'Storebæltsbroen begynder lige ved byen.',
      'Danehoffet, et tidligt rigsmøde, mødtes i byen i middelalderen.',
      'Byen har mellem 10.000 og 20.000 indbyggere.',
    ],
  },
  {
    id: 'aeroskobing',
    name: 'Ærøskøbing',
    lat: 54.888,
    lon: 10.411,
    facts: [
      'Byen ligger på en ø i Det Sydfynske Øhav.',
      'Byen er kendt for sine brostensgader og farverige gamle huse.',
      'Man kan kun komme hertil med færge.',
      'Byen har et museum med flaskeskibe.',
      'Byen har under 1.000 indbyggere.',
    ],
  },

  // Sjælland
  {
    id: 'slagelse',
    name: 'Slagelse',
    lat: 55.4028,
    lon: 11.3546,
    facts: [
      'Byen ligger på Vestsjælland.',
      'Trelleborg, en ringborg fra vikingetiden, ligger tæt på byen.',
      'H.C. Andersen gik i latinskole i byen.',
      'Byen har mellem 30.000 og 40.000 indbyggere.',
    ],
  },
  {
    id: 'kalundborg',
    name: 'Kalundborg',
    lat: 55.6797,
    lon: 11.0886,
    facts: [
      'Byens middelalderkirke har fem tårne.',
      'Byen ligger ved en fjord på Vestsjælland.',
      'En stor medicinalvirksomhed har en af verdens største fabrikker i byen.',
      'Byen har mellem 10.000 og 20.000 indbyggere.',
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
      'Byen har omkring 50.000 indbyggere.',
      'Byen ligger på Sjælland.',
    ],
  },
  {
    id: 'koge',
    name: 'Køge',
    lat: 55.458,
    lon: 12.1821,
    facts: [
      'Herfra sejler færgen til Bornholm.',
      'Byen ligger ud til en bugt syd for hovedstaden.',
      'Et søslag i 1677 er opkaldt efter bugten ved byen.',
      'Byen har mange velbevarede huse fra middelalderen og 1600-tallet.',
      'Byen har mellem 30.000 og 40.000 indbyggere.',
    ],
  },
  {
    id: 'naestved',
    name: 'Næstved',
    lat: 55.2299,
    lon: 11.7609,
    facts: [
      'Det er den største by på Sydsjælland.',
      'Byen har kaserne for et regiment af husarer.',
      'Gavnø Slot ligger tæt på byen.',
      'Byen har mellem 40.000 og 50.000 indbyggere.',
    ],
  },
  {
    id: 'nykobing',
    name: 'Nykøbing F.',
    lat: 54.7691,
    lon: 11.8743,
    facts: [
      'Byen ligger på Falster.',
      'Byen ligger ved Guldborgsund.',
      'Byen har et middelaldercenter, hvor man kan opleve livet i 1400-tallet.',
      'Byen har mellem 10.000 og 20.000 indbyggere.',
    ],
  },

  // Hovedstaden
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
    id: 'helsingor',
    name: 'Helsingør',
    lat: 56.0361,
    lon: 12.6136,
    facts: [
      'Slottet Kronborg, kendt fra Shakespeares Hamlet, ligger her.',
      'Herfra sejler færger til Helsingborg i Sverige.',
      'Byen ligger ved det smalleste sted i Øresund.',
      'Byen har et søfartsmuseum bygget i en gammel tørdok.',
      'Byen har mellem 40.000 og 50.000 indbyggere.',
    ],
  },
  {
    id: 'ronne',
    name: 'Rønne',
    lat: 55.1009,
    lon: 14.7066,
    facts: [
      'Det er den største by på Bornholm.',
      'Byen ligger ud til Østersøen.',
      'Herfra sejler færger til Køge og til Ystad i Sverige.',
      'Byen har en lufthavn med fly til hovedstaden.',
      'Byen har mellem 10.000 og 20.000 indbyggere.',
    ],
  },
]

// Routes go both ways. type is 'train', 'bus', 'ferry' or 'plane' (see travel.js).
// Two cities are connected by one route only: the fastest way between them (the cheaper one if equally fast).
// turns is optional: leave it out to calculate it from the distance, or set it to override that for balance.
// via is the list of [lat, lon] points the line passes on the map between the two cities, so it follows
// the real train line, road or sea route (hand-placed, approximate). Planes fly straight and have none.
export const routes = [
  // Train
  { from: 'skagen', to: 'frederikshavn', type: 'train', via: [[57.59, 10.42]] },
  { from: 'frederikshavn', to: 'hjorring', type: 'train', via: [[57.45, 10.25]] },
  { from: 'hjorring', to: 'aalborg', type: 'train', via: [[57.35, 9.94], [57.27, 9.95], [57.1, 9.93]] },
  { from: 'viborg', to: 'thisted', type: 'train', via: [[56.57, 9.03], [56.49, 8.59], [56.6, 8.55], [56.8, 8.65]] },
  { from: 'thisted', to: 'herning', type: 'train', via: [[56.8, 8.65], [56.6, 8.55], [56.49, 8.59], [56.36, 8.62], [56.25, 8.8]] },
  { from: 'aarhus', to: 'silkeborg', type: 'train', via: [[56.04, 9.93], [56.09, 9.76]] },
  { from: 'herning', to: 'vejle', type: 'train', via: [[55.94, 9.13], [55.84, 9.24], [55.76, 9.42]] },
  { from: 'vejle', to: 'fredericia', type: 'train', via: [[55.64, 9.65]] },
  { from: 'fredericia', to: 'kolding', type: 'train', via: [[55.53, 9.62]] },
  { from: 'esbjerg', to: 'ribe', type: 'train', via: [[55.47, 8.7]] },
  { from: 'kolding', to: 'sonderborg', type: 'train', via: [[55.43, 9.3], [55.25, 9.31], [55.07, 9.34], [54.94, 9.25], [54.92, 9.59]] },
  { from: 'fredericia', to: 'odense', type: 'train', via: [[55.53, 9.72], [55.5, 9.75], [55.46, 9.88], [55.42, 10.15]] },
  { from: 'odense', to: 'nyborg', type: 'train', via: [[55.34, 10.6]] },
  { from: 'nyborg', to: 'slagelse', type: 'train', via: [[55.33, 10.97], [55.33, 11.14]] },
  { from: 'slagelse', to: 'roskilde', type: 'train', via: [[55.43, 11.56], [55.44, 11.79], [55.55, 11.95]] },
  { from: 'roskilde', to: 'kalundborg', type: 'train', via: [[55.72, 11.71], [55.66, 11.42]] },
  { from: 'slagelse', to: 'naestved', type: 'train', via: [[55.31, 11.57]] },
  { from: 'naestved', to: 'nykobing', type: 'train', via: [[55.01, 11.91], [54.9, 11.9]] },
  { from: 'kobenhavn', to: 'helsingor', type: 'train', via: [[55.77, 12.59], [55.96, 12.53]] },

  // Bus
  { from: 'aalborg', to: 'thisted', type: 'bus', via: [[57.08, 9.55], [57.09, 9.27], [57.0, 8.95]] },
  { from: 'billund', to: 'vejle', type: 'bus', via: [[55.72, 9.3]] },
  { from: 'billund', to: 'esbjerg', type: 'bus', via: [[55.76, 8.92], [55.6, 8.7]] },
  { from: 'ribe', to: 'sonderborg', type: 'bus', via: [[55.15, 8.95], [55.04, 9.42], [54.95, 9.6]] },
  { from: 'aalborg', to: 'randers', type: 'bus', via: [[56.89, 9.84], [56.64, 9.82]] },
  { from: 'randers', to: 'aarhus', type: 'bus', via: [[56.3, 10.1]] },
  { from: 'randers', to: 'viborg', type: 'bus', via: [[56.44, 9.72]] },
  { from: 'silkeborg', to: 'herning', type: 'bus', via: [[56.16, 9.3]] },
  { from: 'aarhus', to: 'vejle', type: 'bus', via: [[55.97, 9.95], [55.85, 9.8]] },
  { from: 'kolding', to: 'esbjerg', type: 'bus', via: [[55.5, 9.2], [55.49, 8.8]] },
  { from: 'odense', to: 'svendborg', type: 'bus', via: [[55.25, 10.5]] },
  { from: 'roskilde', to: 'kobenhavn', type: 'bus', via: [[55.67, 12.35]] },
  { from: 'koge', to: 'kobenhavn', type: 'bus', via: [[55.56, 12.3]] },
  { from: 'naestved', to: 'koge', type: 'bus', via: [[55.35, 11.98]] },

  // Ferry: the via points keep the line at sea
  { from: 'svendborg', to: 'aeroskobing', type: 'ferry', via: [[55.03, 10.56], [54.95, 10.47]] },
  { from: 'koge', to: 'ronne', type: 'ferry', via: [[55.47, 12.3], [55.4, 12.56], [55.25, 12.68], [55.12, 13.4]] },
  // Simplified: the real ferry from Aarhus sails to Sjællands Odde, which is not on the map.
  { from: 'aarhus', to: 'kalundborg', type: 'ferry', via: [[56.1, 10.35], [56.02, 10.6], [55.85, 10.85], [55.69, 10.95]] },

  // Plane
  { from: 'kobenhavn', to: 'aalborg', type: 'plane' },
  { from: 'kobenhavn', to: 'aarhus', type: 'plane' },
  { from: 'kobenhavn', to: 'billund', type: 'plane' },
  { from: 'kobenhavn', to: 'sonderborg', type: 'plane' },
  { from: 'kobenhavn', to: 'ronne', type: 'plane' },
]
