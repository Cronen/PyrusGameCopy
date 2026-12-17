// Game rules. The rules are described in DECISIONS.md.
// These functions change the game state object they are given; the UI only calls them.
// Every action is taken by the current player (whoever's turn it is).

import { cities } from '../data/cities.js'
import { getCity, getTripCounts } from './map.js'
import { getTravelOptions, turnsText } from './travel.js'
import { createQuizRound } from './quiz.js'
import { pickRandom, shuffle } from './random.js'

// Placeholder values. The real numbers are decided in Phase 6.
// Travel prices are set in travel.js.
export const STARTING_MONEY = 300
export const HINT_PRICE = 100

// Each player starts with one hint and can buy at most this many more.
export const MAX_BOUGHT_HINTS = 3

export const COMPUTER_NAME = 'Computeren'

// The players' treasure cities are about equally far from the start: counted in trips, any two of them
// differ by at most this much (unless there are too few cities at that distance).
const MAX_TREASURE_TRIP_DIFFERENCE = 5

// Ends a sentence with a name, without a double full stop when the name already ends with one
// (e.g. "Nykøbing F.").
export function endSentence(name) {
  return name.endsWith('.') ? name : `${name}.`
}

// humanNames: the names of the 1–3 human players, in turn order. The computer always plays last.
export function newGame(humanNames) {
  // How the start and destination are chosen isn't decided yet, so for now they are random.
  const start = pickRandom(cities)
  const destination = pickRandom(cities.filter((c) => c !== start))
  const names = [...humanNames, COMPUTER_NAME]
  const treasureCities = pickTreasureCities(start, destination, names.length)
  const players = names.map((name, index) => {
    const treasureCity = treasureCities[index]
    // The city's facts in random order: the first is the starting hint, the rest can be bought.
    const [startingHint, ...unboughtFacts] = shuffle(treasureCity.facts)
    return {
      name,
      isComputer: index === names.length - 1, // the computer is always last
      cityId: start.id,
      money: STARTING_MONEY,
      treasureCityId: treasureCity.id,
      hasTreasure: false,
      trip: null, // { toCityId, type, turns, turnsLeft } while on a trip that takes several turns
      hints: [startingHint],
      unboughtFacts,
      hintCityIds: [], // the cities this player has bought a hint in (only one hint per city)
    }
  })

  return {
    round: 1,
    currentPlayerIndex: 0,
    players,
    startCityId: start.id,
    destinationId: destination.id,
    winner: null, // the winning player, once someone has won
    quiz: null, // the quiz round in progress, if any
    newHint: null, // a hint just bought, shown in a popup until the player continues (that ends the turn)
    searchResult: null, // { found } after looking for the treasure, shown in a popup until the player continues
    usedQuestions: [], // question texts already asked in this game (shared by all players)
    message: `Alle starter i ${endSentence(start.name)} Find jeres skat og bring den til ${endSentence(destination.name)}`,
  }
}

export function currentPlayer(game) {
  return game.players[game.currentPlayerIndex]
}

// Every action uses up the turn (one action per turn). Then it's the next player's turn.
function endTurn(game, message) {
  game.message = message
  game.currentPlayerIndex++
  if (game.currentPlayerIndex === game.players.length) {
    game.currentPlayerIndex = 0
    game.round++
  }
}

// Whether the current player can take an action now. Not while a quiz is running or while on a trip.
function canAct(game) {
  return !game.winner && !game.quiz && !game.newHint && !game.searchResult && !currentPlayer(game).trip
}

// route: one of the routes from the player's city (see getTravelOptions in travel.js).
// A 1-turn trip arrives right away. A longer trip uses this turn and the player's next turns (see continueTrip).
export function travel(game, route) {
  const player = currentPlayer(game)
  const option = getTravelOptions(player.cityId).find((o) => o.route === route)
  if (!canAct(game) || !option) return

  // Not being able to afford a trip is not an action, so the turn doesn't end.
  if (player.money < option.price) {
    game.message = 'Du har ikke råd til den rejse.'
    return
  }

  player.money -= option.price
  const transport = option.transport.definite // e.g. "toget"

  if (option.turns === 1) {
    arrive(game, player, option.to, `${player.name} tog ${transport} til ${endSentence(option.to.name)}`)
    return
  }

  player.trip = { toCityId: option.to.id, type: option.route.type, turns: option.turns, turnsLeft: option.turns - 1 }
  endTurn(game, `${player.name} tog ${transport} mod ${endSentence(option.to.name)} Rejsen tager ${turnsText(option.turns)}.`)
}

// A turn while on a trip: the player can't do anything else, and arrives when the trip is over.
export function continueTrip(game) {
  const player = currentPlayer(game)
  const trip = player.trip
  if (game.winner || !trip) return

  const city = getCity(trip.toCityId)
  trip.turnsLeft--
  if (trip.turnsLeft === 0) {
    arrive(game, player, city, `${player.name} er ankommet til ${endSentence(city.name)}`)
  } else {
    endTurn(game, `${player.name} er på vej til ${city.name} (${turnsText(trip.turnsLeft)} tilbage).`)
  }
}

function arrive(game, player, city, message) {
  player.cityId = city.id
  player.trip = null

  // Arriving at the destination with the treasure wins right away.
  if (player.hasTreasure && city.id === game.destinationId) {
    game.winner = player
    game.message = `${player.name} har bragt sin skat til ${city.name} og har vundet!`
    return
  }

  endTurn(game, message)
}

export function searchForTreasure(game) {
  const player = currentPlayer(game)
  if (!canAct(game) || player.hasTreasure) return

  // The result is shown in a popup; the turn ends when the player continues (finishSearch).
  const found = player.cityId === player.treasureCityId
  if (found) player.hasTreasure = true
  game.searchResult = { found }
}

export function finishSearch(game) {
  if (!game.searchResult) return
  const player = currentPlayer(game)
  const city = getCity(player.cityId)
  const found = game.searchResult.found
  game.searchResult = null
  if (found) {
    const destination = getCity(game.destinationId)
    endTurn(game, `${player.name} fandt sin skat i ${city.name}! Nu skal den bringes til ${endSentence(destination.name)}`)
  } else {
    endTurn(game, `${player.name} ledte efter skatten i ${city.name}, men den var der ikke.`)
  }
}

// One treasure city for each player. Treasures are never in the start or destination city, and no two
// players share one. The first is picked at random; the others are about as many trips from the start
// (see MAX_TREASURE_TRIP_DIFFERENCE), so no player has a much longer way to their treasure than the others.
function pickTreasureCities(start, destination, count) {
  const trips = getTripCounts(start.id)
  const choices = shuffle(cities.filter((c) => c !== start && c !== destination))
  const [first, ...rest] = choices
  const target = trips[first.id]

  // A range of trip counts, MAX_TREASURE_TRIP_DIFFERENCE wide, that includes the first treasure's
  // distance at a random place. The other treasures are picked from inside it.
  let low = target - Math.floor(Math.random() * (MAX_TREASURE_TRIP_DIFFERENCE + 1))
  let high = low + MAX_TREASURE_TRIP_DIFFERENCE
  // If too few cities fit, the range grows one trip on each side until enough do.
  for (;;) {
    const similar = rest.filter((c) => trips[c.id] >= low && trips[c.id] <= high)
    if (similar.length >= count - 1) return [first, ...similar.slice(0, count - 1)]
    low--
    high++
  }
}

// How many more hints the player may still buy.
export function hintsLeftToBuy(player) {
  const bought = player.hints.length - 1 // the first hint was the starting hint
  return Math.min(MAX_BOUGHT_HINTS - bought, player.unboughtFacts.length)
}

// Whether a hint can be bought in this city: never in the starting city, and only once per city for each player.
// This makes players travel instead of buying all their hints in one place.
export function canBuyHintIn(game, player, cityId) {
  return cityId !== game.startCityId && !player.hintCityIds.includes(cityId)
}

// Whether the current player can buy a hint at all (not counting money).
export function canBuyHint(game) {
  const player = currentPlayer(game)
  return (
    canAct(game) && !player.hasTreasure && hintsLeftToBuy(player) > 0 && canBuyHintIn(game, player, player.cityId)
  )
}

export function buyHint(game) {
  const player = currentPlayer(game)
  if (!canBuyHint(game)) return

  // Like travel: not being able to afford it doesn't use up the turn.
  if (player.money < HINT_PRICE) {
    game.message = 'Du har ikke råd til en ledetråd.'
    return
  }

  player.money -= HINT_PRICE
  const hint = player.unboughtFacts.pop()
  player.hints.push(hint)
  player.hintCityIds.push(player.cityId)
  game.newHint = hint // shown in a popup; the turn ends when the player continues (finishHint)
}

export function finishHint(game) {
  if (!game.newHint) return
  game.newHint = null
  endTurn(game, `${currentPlayer(game).name} købte en ny ledetråd.`)
}

// "Earn money": starts a quiz round. The turn ends when the round is closed with finishQuiz.
export function startQuiz(game) {
  if (!canAct(game)) return
  game.quiz = createQuizRound(game.usedQuestions)
}

export function finishQuiz(game) {
  const quiz = game.quiz
  if (!quiz || !quiz.over) return
  game.quiz = null
  endTurn(game, `${currentPlayer(game).name} tjente ${quiz.earned} kr. i quizzen.`)
}
