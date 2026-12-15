// Map helpers: looking up cities and finding routes between them.

import { cities, routes } from '../data/cities.js'

export function getCity(id) {
  return cities.find((city) => city.id === id)
}

// All cities connected to the given city by a route.
export function getConnections(cityId) {
  return routes
    .filter((route) => route.includes(cityId))
    .map((route) => getCity(route[0] === cityId ? route[1] : route[0]))
}

// Number of trips from one city to every other city (breadth-first search).
// Returns an object like { odense: 0, roskilde: 1, kobenhavn: 2, ... }.
export function getTripCounts(fromId) {
  const trips = { [fromId]: 0 }
  const queue = [fromId]
  while (queue.length > 0) {
    const cityId = queue.shift()
    for (const next of getConnections(cityId)) {
      if (trips[next.id] === undefined) {
        trips[next.id] = trips[cityId] + 1
        queue.push(next.id)
      }
    }
  }
  return trips
}

// The next city to travel to on the shortest route (fewest trips) from one city to another.
export function getNextStep(fromId, toId) {
  const tripsToTarget = getTripCounts(toId)
  return getConnections(fromId).reduce((best, city) =>
    tripsToTarget[city.id] < tripsToTarget[best.id] ? city : best,
  )
}
