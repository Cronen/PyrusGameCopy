// Travel rules: how long a route takes and what it costs. The rules are described in DECISIONS.md.

import { routes } from '../data/cities.js'
import { getCity } from './map.js'

// Placeholder values. The real numbers are decided in Phase 6.
// kmPerTurn: how far the transport gets in one turn. pricePerKm: the ticket price per km.
// The plane always takes 1 turn and has a fixed, high price.
// name and definite are the Danish words, e.g. "Tog" and "toget" (the train).
export const TRANSPORT = {
  train: { name: 'Tog', definite: 'toget', kmPerTurn: 60, pricePerKm: 2 },
  bus: { name: 'Bus', definite: 'bussen', kmPerTurn: 40, pricePerKm: 1 },
  ferry: { name: 'Færge', definite: 'færgen', kmPerTurn: 40, pricePerKm: 1.5 },
  plane: { name: 'Fly', definite: 'flyet', turns: 1, price: 400 },
}
const MIN_PRICE = 20

// Straight-line distance in km between two cities.
export function getDistance(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

// The length in km of a route as it is drawn on the map: from city to city through its via points.
export function getRouteLength(route) {
  const via = (route.via ?? []).map(([lat, lon]) => ({ lat, lon }))
  const points = [getCity(route.from), ...via, getCity(route.to)]
  let km = 0
  for (let i = 1; i < points.length; i++) km += getDistance(points[i - 1], points[i])
  return km
}

// How many turns a route takes: set on the route itself, or worked out from the route's length.
export function getTurns(route) {
  const transport = TRANSPORT[route.type]
  if (route.turns) return route.turns
  if (transport.turns) return transport.turns
  const km = getRouteLength(route)
  return Math.max(1, Math.ceil(km / transport.kmPerTurn))
}

// The ticket price, rounded to the nearest 10 kr.
export function getPrice(route) {
  const transport = TRANSPORT[route.type]
  if (transport.price) return transport.price
  const km = getRouteLength(route)
  return Math.max(MIN_PRICE, Math.round((km * transport.pricePerKm) / 10) * 10)
}

// All the ways to travel on from a city: the route, where it goes, how long it takes and what it costs.
export function getTravelOptions(cityId) {
  return routes
    .filter((route) => route.from === cityId || route.to === cityId)
    .map((route) => ({
      route,
      to: getCity(route.from === cityId ? route.to : route.from),
      transport: TRANSPORT[route.type],
      turns: getTurns(route),
      price: getPrice(route),
    }))
}

export function turnsText(turns) {
  return turns === 1 ? '1 tur' : `${turns} ture`
}

// The first step on the fastest way (fewest turns) from one city to another, using only routes
// that cost at most maxPrice each. Returns a travel option, or null if there is no such way.
export function getFastestNextStep(fromId, toId, maxPrice) {
  const affordable = (option) => option.price <= maxPrice

  // Fewest turns from every city to the target (Dijkstra's algorithm, starting at the target).
  const turnsToTarget = { [toId]: 0 }
  const done = new Set()
  for (;;) {
    const open = Object.keys(turnsToTarget).filter((id) => !done.has(id))
    if (open.length === 0) break
    const current = open.reduce((a, b) => (turnsToTarget[b] < turnsToTarget[a] ? b : a))
    done.add(current)
    for (const option of getTravelOptions(current).filter(affordable)) {
      const turns = turnsToTarget[current] + option.turns
      if (turnsToTarget[option.to.id] === undefined || turns < turnsToTarget[option.to.id]) {
        turnsToTarget[option.to.id] = turns
      }
    }
  }

  // Pick the option that gets there soonest; if two are equally fast, the cheaper one.
  const total = (option) => option.turns + turnsToTarget[option.to.id]
  const options = getTravelOptions(fromId).filter((o) => affordable(o) && turnsToTarget[o.to.id] !== undefined)
  if (options.length === 0) return null
  return options.reduce((best, o) =>
    total(o) < total(best) || (total(o) === total(best) && o.price < best.price) ? o : best,
  )
}
