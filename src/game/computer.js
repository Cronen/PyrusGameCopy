// The computer player. The rules for how it plays are described in DECISIONS.md.
//
// The computer secretly knows where its treasure is, but is slowed down so it plays like a person:
// 1. It always buys at least one hint.
// 2. After that, each turn it decides at random whether it is "sure". If not, it buys another hint.
// 3. When sure, it picks a target: usually the right city, but sometimes (once per game)
//    a wrong city 2 trips away from the right one. It travels there by the fastest way it can afford, and searches.
// 4. After a wrong search it buys one more hint and then goes to the right city.
// 5. With the treasure it travels to the destination.
// Whenever it can't afford what it wants to do, it takes a quiz instead.
// When it wants a hint but can't buy one where it is (see canBuyHintIn), it first travels to the cheapest city nearby.
// It uses the same actions as a human player, so it follows the same rules.

import {
  currentPlayer,
  travel,
  searchForTreasure,
  finishSearch,
  buyHint,
  finishHint,
  hintsLeftToBuy,
  canBuyHintIn,
  startQuiz,
  finishQuiz,
  HINT_PRICE,
} from './game.js'
import { getTripCounts } from './map.js'
import { getFastestNextStep, getTravelOptions } from './travel.js'
import { answerQuestion, nextQuestion } from './quiz.js'
import { pickRandom } from './random.js'

// Placeholder values. The real numbers are decided in Phase 6.
export const SURE_CHANCE = 0.5 // chance of being sure after each hint
export const WRONG_GUESS_CHANCE = 0.3 // chance that its first target is a wrong city
export const QUIZ_ACCURACY = { easy: 0.9, medium: 0.7, hard: 0.5, veryHard: 0.3 }

// The computer's own memory, kept on its player object.
function getMemory(player) {
  if (!player.memory) {
    player.memory = {
      hintsBought: 0,
      targetId: null, // the city it has decided to search
      hasGuessedWrong: false,
      needsHint: false, // true after a wrong search: buy a hint before going to the right city
    }
  }
  return player.memory
}

export function takeComputerTurn(game) {
  const player = currentPlayer(game)
  if (!player.isComputer || game.winner) return
  const memory = getMemory(player)
  const hintsLeft = hintsLeftToBuy(player) > 0

  // With the treasure: head for the destination.
  if (player.hasTreasure) {
    return moveTowards(game, player, game.destinationId)
  }

  // After a wrong search: buy one more hint (if there are any left) before going on.
  if (memory.needsHint) {
    if (hintsLeft) return buyHintOrQuiz(game, player, memory)
    memory.needsHint = false
  }

  // Not decided on a city yet: buy hints until it is "sure".
  if (!memory.targetId) {
    const mustBuyFirstHint = memory.hintsBought === 0
    const isSure = !mustBuyFirstHint && Math.random() < SURE_CHANCE
    if (hintsLeft && !isSure) return buyHintOrQuiz(game, player, memory)
    memory.targetId = chooseTarget(game, player, memory)
  }

  // Go to the chosen city and search there.
  if (player.cityId !== memory.targetId) {
    return moveTowards(game, player, memory.targetId)
  }

  searchForTreasure(game)
  finishSearch(game)
  if (!player.hasTreasure) {
    memory.targetId = player.treasureCityId
    memory.needsHint = true
  }
}

// Usually the right city. Once per game there is a chance of a wrong city 2 trips away from the right one
// (or 1 trip away if there is none). The start and destination cities are never chosen, as the treasure can't be there.
function chooseTarget(game, player, memory) {
  if (memory.hasGuessedWrong || Math.random() >= WRONG_GUESS_CHANCE) {
    return player.treasureCityId
  }

  const trips = getTripCounts(player.treasureCityId)
  const allowed = (id) => id !== game.startCityId && id !== game.destinationId
  const citiesAt = (count) => Object.keys(trips).filter((id) => trips[id] === count && allowed(id))
  const candidates = citiesAt(2).length > 0 ? citiesAt(2) : citiesAt(1)
  if (candidates.length === 0) return player.treasureCityId

  memory.hasGuessedWrong = true
  return pickRandom(candidates)
}

// Takes the next step on the fastest way it can afford. If it can't afford any way there, it takes a quiz.
function moveTowards(game, player, targetId) {
  const step = getFastestNextStep(player.cityId, targetId, player.money)
  if (!step) return playQuiz(game, player)
  travel(game, step.route)
}

function buyHintOrQuiz(game, player, memory) {
  if (!canBuyHintIn(game, player, player.cityId)) return moveToCheapestCity(game, player)
  if (player.money < HINT_PRICE) return playQuiz(game, player)
  buyHint(game)
  finishHint(game)
  memory.hintsBought++
  memory.needsHint = false
}

// A hint can't be bought here (the starting city, or it already bought one here): it travels to the cheapest
// city it can reach, preferring cities where it can still buy a hint. If it can't afford any trip, it takes a quiz.
function moveToCheapestCity(game, player) {
  const affordable = getTravelOptions(player.cityId).filter((o) => o.price <= player.money)
  if (affordable.length === 0) return playQuiz(game, player)

  const canBuyThere = affordable.filter((o) => canBuyHintIn(game, player, o.to.id))
  const choices = canBuyThere.length > 0 ? canBuyThere : affordable
  const cheapest = choices.reduce((best, o) => (o.price < best.price ? o : best))
  travel(game, cheapest.route)
}

// Plays a whole quiz round at once. Each answer is right with a chance that depends on the difficulty.
function playQuiz(game, player) {
  startQuiz(game)
  const quiz = game.quiz
  while (!quiz.over) {
    const question = quiz.questions[quiz.index]
    const isRight = Math.random() < QUIZ_ACCURACY[question.level]
    const option = isRight ? question.answer : pickRandom(question.options.filter((o) => o !== question.answer))
    answerQuestion(quiz, player, option)
    nextQuestion(quiz)
  }
  finishQuiz(game)
}
