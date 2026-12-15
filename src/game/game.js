// Game rules. The rules are described in DECISIONS.md.
// These functions change the game state object they are given; the UI only calls them.
// Every action is taken by the current player (whoever's turn it is).

import { cities } from '../data/cities.js'
import { getCity, getConnections } from './map.js'
import { createQuizRound } from './quiz.js'
import { pickRandom, shuffle } from './random.js'

// Placeholder values. The real numbers are decided in Phase 6.
export const STARTING_MONEY = 300
export const TRAVEL_PRICE = 100
export const HINT_PRICE = 100

// Each player starts with one hint and can buy at most this many more.
export const MAX_BOUGHT_HINTS = 3

export const COMPUTER_NAME = 'Computeren'

// humanNames: the names of the 1–3 human players, in turn order. The computer always plays last.
export function newGame(humanNames) {
  // How the start and destination are chosen isn't decided yet, so for now they are random.
  const start = pickRandom(cities)
  const destination = pickRandom(cities.filter((c) => c !== start))
  // Treasures are never in the start or destination city, and no two players share one.
  const treasureCities = shuffle(cities.filter((c) => c !== start && c !== destination))

  const names = [...humanNames, COMPUTER_NAME]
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
      hints: [startingHint],
      unboughtFacts,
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
    usedQuestions: [], // question texts already asked in this game (shared by all players)
    message: `Alle starter i ${start.name}. Find jeres skat og bring den til ${destination.name}.`,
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

export function travel(game, cityId) {
  const player = currentPlayer(game)
  const isConnected = getConnections(player.cityId).some((c) => c.id === cityId)
  if (game.winner || game.quiz || !isConnected) return

  // Not being able to afford a trip is not an action, so the turn doesn't end.
  if (player.money < TRAVEL_PRICE) {
    game.message = 'Du har ikke råd til at rejse.'
    return
  }

  player.money -= TRAVEL_PRICE
  player.cityId = cityId
  const city = getCity(cityId)

  // Arriving at the destination with the treasure wins right away.
  if (player.hasTreasure && cityId === game.destinationId) {
    game.winner = player
    game.message = `${player.name} har bragt sin skat til ${city.name} og har vundet!`
    return
  }

  endTurn(game, `${player.name} rejste til ${city.name}.`)
}

export function searchForTreasure(game) {
  const player = currentPlayer(game)
  if (game.winner || game.quiz || player.hasTreasure) return

  const city = getCity(player.cityId)
  if (player.cityId === player.treasureCityId) {
    player.hasTreasure = true
    const destination = getCity(game.destinationId)
    endTurn(game, `${player.name} fandt sin skat i ${city.name}! Nu skal den bringes til ${destination.name}.`)
  } else {
    endTurn(game, `${player.name} ledte efter skatten i ${city.name}, men den var der ikke.`)
  }
}

// How many more hints the player may still buy.
export function hintsLeftToBuy(player) {
  const bought = player.hints.length - 1 // the first hint was the starting hint
  return Math.min(MAX_BOUGHT_HINTS - bought, player.unboughtFacts.length)
}

// Whether the current player can buy a hint at all (not counting money).
export function canBuyHint(game) {
  const player = currentPlayer(game)
  return !game.winner && !game.quiz && !player.hasTreasure && hintsLeftToBuy(player) > 0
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
  player.hints.push(player.unboughtFacts.pop())
  endTurn(game, `${player.name} købte en ny ledetråd.`)
}

// "Earn money": starts a quiz round. The turn ends when the round is closed with finishQuiz.
export function startQuiz(game) {
  if (game.winner || game.quiz) return
  game.quiz = createQuizRound(game.usedQuestions)
}

export function finishQuiz(game) {
  const quiz = game.quiz
  if (!quiz || !quiz.over) return
  game.quiz = null
  endTurn(game, `${currentPlayer(game).name} tjente ${quiz.earned} kr. i quizzen.`)
}
