// Map helpers: looking up cities and finding routes between them.

import { cities, routes } from '../data/cities.js'

// The map image (src/assets/dk_map.svg) is 1000 x 810 and uses the Mercator projection.
// These two reference points come from the SVG file itself: a real position and where it is on the image.
export const MAP_WIDTH = 1000
export const MAP_HEIGHT = 810
const REF_A = { lat: 54.727718541943865, lon: 8.44687340696684, x: 90.9, y: 738.1 }
const REF_B = { lat: 56.000749030975314, lon: 11.975559929457779, x: 545.5, y: 449.5 }

function mercator(lat) {
  return Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
}

const xPerLon = (REF_B.x - REF_A.x) / (REF_B.lon - REF_A.lon)
const yPerMercator = (REF_B.y - REF_A.y) / (mercator(REF_B.lat) - mercator(REF_A.lat))

// Where a city is on the map image, worked out from its real coordinates.
export function getMapPosition(city) {
  return {
    x: REF_A.x + (city.lon - REF_A.lon) * xPerLon,
    y: REF_A.y + (mercator(city.lat) - mercator(REF_A.lat)) * yPerMercator,
  }
}

export function getCity(id) {
  return cities.find((city) => city.id === id)
}

// All cities connected to the given city by at least one route (each city listed once).
export function getConnections(cityId) {
  const ids = routes
    .filter((route) => route.from === cityId || route.to === cityId)
    .map((route) => (route.from === cityId ? route.to : route.from))
  return [...new Set(ids)].map(getCity)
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

// The points of a route's line on the map: from the first city, through its via points, to the second city.
export function getRoutePoints(route) {
  const via = (route.via ?? []).map(([lat, lon]) => ({ lat, lon }))
  return [getCity(route.from), ...via, getCity(route.to)].map(getMapPosition)
}

// The route between two cities (each pair of cities has at most one route).
export function getRouteBetween(aId, bId) {
  return routes.find((r) => (r.from === aId && r.to === bId) || (r.from === bId && r.to === aId))
}

// The points of the line between two cities on the map, in the direction of travel.
export function getPathPoints(fromId, toId) {
  const route = getRouteBetween(fromId, toId)
  const points = getRoutePoints(route)
  return route.from === fromId ? points : points.reverse()
}

// The point a fraction t (0 to 1) of the way along a line of points, measured by length.
export function getPointAlong(points, t) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  let left = lengths.reduce((a, b) => a + b, 0) * Math.min(1, Math.max(0, t))
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) {
      const k = lengths[i] === 0 ? 0 : left / lengths[i]
      return { x: points[i].x + (points[i + 1].x - points[i].x) * k, y: points[i].y + (points[i + 1].y - points[i].y) * k }
    }
    left -= lengths[i]
  }
  return points[points.length - 1]
}
