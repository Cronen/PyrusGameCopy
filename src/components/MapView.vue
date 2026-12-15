<script setup>
import mapUrl from '../assets/dk_map.svg'
import { cities } from '../data/cities.js'
import { getMapPosition, MAP_WIDTH, MAP_HEIGHT } from '../game/map.js'

// currentCityId: the city of the player whose turn it is, which is highlighted.
defineProps({ currentCityId: String })

const markers = cities.map((city) => ({ city, ...getMapPosition(city) }))
</script>

<template>
  <section class="panel map">
    <svg :viewBox="`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`">
      <image :href="mapUrl" :width="MAP_WIDTH" :height="MAP_HEIGHT" />
      <g
        v-for="{ city, x, y } in markers"
        :key="city.id"
        :class="{ current: city.id === currentCityId }"
      >
        <circle :cx="x" :cy="y" r="8" />
        <text
          :x="city.labelLeft ? x - 12 : x + 12"
          :y="y + 6"
          :text-anchor="city.labelLeft ? 'end' : 'start'"
        >
          {{ city.name }}
        </text>
      </g>
    </svg>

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

circle {
  fill: #c53030;
  stroke: white;
  stroke-width: 3;
}

text {
  font-size: 22px;
  font-family: system-ui, sans-serif;
  fill: #222;
  paint-order: stroke;
  stroke: white;
  stroke-width: 4px;
}

.current circle {
  fill: #2b6cb0;
  r: 12;
}

.current text {
  font-weight: bold;
}

.credit {
  margin: 0.25rem 0 0;
  font-size: 0.75rem;
  color: #666;
  text-align: right;
}
</style>
