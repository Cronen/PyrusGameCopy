// Drawing helpers for route lines on the map (SVG path data).

import { getRoutePoints } from '../game/map.js'

// Ferry lines are drawn as a wave.
const WAVE_HEIGHT = 4
const WAVE_LENGTH = 22

// Turns a line into a wave, by sampling along it and moving each sample sideways.
function makeWavy(points) {
  const result = [points[0]]
  let travelled = 0
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const b = points[i]
    const length = Math.hypot(b.x - a.x, b.y - a.y)
    const steps = Math.max(1, Math.round(length / 3))
    for (let s = 1; s <= steps; s++) {
      const t = s / steps
      const distance = travelled + length * t
      // The wave fades out at both ends, so it starts and ends exactly at the cities.
      const isEnd = i === points.length - 1 && s === steps
      const wave = isEnd ? 0 : Math.sin((distance / WAVE_LENGTH) * 2 * Math.PI) * WAVE_HEIGHT
      result.push({
        x: a.x + (b.x - a.x) * t - ((b.y - a.y) / length) * wave,
        y: a.y + (b.y - a.y) * t + ((b.x - a.x) / length) * wave,
      })
    }
    travelled += length
  }
  return result
}

function toPathData(points) {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
}

// The SVG path data for a route.
export function getRoutePath(route) {
  const points = getRoutePoints(route)
  return toPathData(route.type === 'ferry' ? makeWavy(points) : points)
}
