// Hint rules. The starting hint is the direction to the treasure; bought hints are city facts.

const DIRECTIONS = ['nord', 'nordøst', 'øst', 'sydøst', 'syd', 'sydvest', 'vest', 'nordvest']

// The compass direction (one of 8) from one city to another, worked out from their coordinates.
export function getDirection(from, to) {
  // Longitude degrees are shorter than latitude degrees this far north, so scale them down.
  const east = (to.lon - from.lon) * Math.cos((from.lat * Math.PI) / 180)
  const north = to.lat - from.lat
  const angle = (Math.atan2(east, north) * 180) / Math.PI // 0 = north, 90 = east
  const sector = Math.round(((angle + 360) % 360) / 45) % 8
  return DIRECTIONS[sector]
}

export function directionHint(from, treasureCity) {
  return `Skatten ligger ${getDirection(from, treasureCity)} for ${from.name}.`
}
