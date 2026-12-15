<script setup>
import mapUrl from '../assets/dk_map.svg'
import { cities, routes } from '../data/cities.js'
import { getCity, getMapPosition, MAP_WIDTH, MAP_HEIGHT } from '../game/map.js'

// currentCityId: the city of the player whose turn it is, which is highlighted (none while travelling).
defineProps({ currentCityId: String })

const markers = cities.map((city) => ({ city, ...getMapPosition(city) }))

// When two cities have more than one route (e.g. train and bus), the lines are drawn side by side.
const ROUTE_GAP = 6
const routeLines = routes.map((route) => {
  const a = getMapPosition(getCity(route.from))
  const b = getMapPosition(getCity(route.to))
  const sameCities = routes.filter(
    (r) => (r.from === route.from && r.to === route.to) || (r.from === route.to && r.to === route.from),
  )
  const offset = (sameCities.indexOf(route) - (sameCities.length - 1) / 2) * ROUTE_GAP
  const length = Math.hypot(b.x - a.x, b.y - a.y)
  const dx = (-(b.y - a.y) / length) * offset
  const dy = ((b.x - a.x) / length) * offset
  return { type: route.type, x1: a.x + dx, y1: a.y + dy, x2: b.x + dx, y2: b.y + dy }
})
</script>

<template>
  <section class="panel map">
    <svg :viewBox="`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`">
      <image :href="mapUrl" :width="MAP_WIDTH" :height="MAP_HEIGHT" />

      <line
        v-for="(line, index) in routeLines"
        :key="index"
        :class="['route', line.type]"
        :x1="line.x1"
        :y1="line.y1"
        :x2="line.x2"
        :y2="line.y2"
      />

      <g
        v-for="{ city, x, y } in markers"
        :key="city.id"
        :class="{ current: city.id === currentCityId }"
      >
        <circle :cx="x" :cy="y" r="7" />
        <text
          :x="city.labelLeft ? x - 11 : x + 11"
          :y="y - 6"
          :text-anchor="city.labelLeft ? 'end' : 'start'"
        >
          {{ city.name }}
        </text>
      </g>
    </svg>

    <div class="legend">
      <span class="train">Tog</span>
      <span class="bus">Bus</span>
      <span class="ferry">Færge</span>
      <span class="plane">Fly</span>
    </div>
  </section>
</template>

<style scoped>
.map {
  background: #cfe3f0;
}

svg {
  display: block;
  width: 100%;
  height: auto;
}

.route {
  stroke-width: 4;
  opacity: 0.85;
}

.route.train { stroke: var(--train); }
.route.bus { stroke: var(--bus); }
.route.ferry { stroke: var(--ferry); stroke-dasharray: 10 7; }
.route.plane { stroke: var(--plane); stroke-width: 2.5; stroke-dasharray: 10 7; }

circle {
  fill: #222;
  stroke: white;
  stroke-width: 2.5;
}

text {
  font-size: 20px;
  font-family: system-ui, sans-serif;
  fill: #111;
  paint-order: stroke;
  stroke: white;
  stroke-width: 4px;
}

.current circle {
  fill: #f6c700;
  stroke: #222;
  r: 11;
}

.current text {
  font-weight: bold;
}

.legend {
  display: flex;
  gap: 1rem;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

.legend span::before {
  content: '';
  display: inline-block;
  width: 1.2rem;
  height: 4px;
  margin-right: 0.3rem;
  vertical-align: middle;
}

.legend .train::before { background: var(--train); }
.legend .bus::before { background: var(--bus); }
.legend .ferry::before { background: var(--ferry); }
.legend .plane::before { background: var(--plane); }
</style>
