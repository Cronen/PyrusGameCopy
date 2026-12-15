// Game rules for Phase 1 (one player). The rules are described in DECISIONS.md.
// These functions change the game state object they are given; the UI only calls them.

import { cities, routes } from '../data/cities.js'

// Placeholder values. The real numbers are decided in Phase 6.
export const STARTING_MONEY = 1000
export const TRAVEL_PRICE = 100

export function getCity(id) {
  return cities.find((city) => city.id === id)
}

// All cities connected to the given city by a route.
export function getConnections(cityId) {
  return routes
    .filter((route) => route.includes(cityId))
    .map((route) => getCity(route[0] === cityId ? route[1] : route[0]))
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

export function newGame() {
  // How the start and destination are chosen isn't decided yet, so for now they are random.
  const start = pickRandom(cities)
  const destination = pickRandom(cities.filter((c) => c !== start))
  // The treasure is never in the start city or the destination city.
  const treasureCity = pickRandom(cities.filter((c) => c !== start && c !== destination))

  return {
    turn: 1,
    destinationId: destination.id,
    won: false,
    message: `Du starter i ${start.name}. Find din skat og bring den til ${destination.name}.`,
    player: {
      cityId: start.id,
      money: STARTING_MONEY,
      treasureCityId: treasureCity.id,
      hasTreasure: false,
      hints: [treasureCity.facts[0]],
    },
  }
}

// Every action uses up the turn (one action per turn).
function endTurn(game, message) {
  game.turn++
  game.message = message
}

export function travel(game, cityId) {
  const player = game.player
  const isConnected = getConnections(player.cityId).some((c) => c.id === cityId)
  if (game.won || !isConnected) return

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
    game.won = true
    game.message = `Du har bragt skatten til ${city.name}. Du har vundet!`
    return
  }

  endTurn(game, `Du rejste til ${city.name}.`)
}

export function searchForTreasure(game) {
  const player = game.player
  if (game.won || player.hasTreasure) return

  const city = getCity(player.cityId)
  if (player.cityId === player.treasureCityId) {
    player.hasTreasure = true
    const destination = getCity(game.destinationId)
    endTurn(game, `Du fandt skatten i ${city.name}! Bring den til ${destination.name}.`)
  } else {
    endTurn(game, `Skatten er ikke i ${city.name}.`)
  }
}
