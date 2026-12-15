<script setup>
import { ref, computed } from 'vue'
import mapUrl from '../assets/dk_map.svg'
import { cities, routes } from '../data/cities.js'
import { getCity, getMapPosition, MAP_WIDTH, MAP_HEIGHT } from '../game/map.js'
import { getTravelOptions, turnsText } from '../game/travel.js'
import { currentPlayer } from '../game/game.js'
import { getRoutePath } from './routeLines.js'
import { usePanZoom } from './usePanZoom.js'

// mode 'travel': the current player picks a route. Routes from their city are highlighted and can be clicked.
// mode 'watch': just shows the map and the players, e.g. during the computer's turn.
const props = defineProps({
  game: Object,
  mode: { type: String, default: 'watch' },
  title: String,
  message: String,
})
defineEmits(['travel', 'back'])

const PLAYER_COLOURS = ['#2b6cb0', '#2f855a', '#b83280', '#333']

// Body, arms and legs of a player's stick figure (the head is a circle above it), about 30 px tall.
const STICK_FIGURE = 'M0 11 V22 M-7 15 H7 M0 22 L-6 31 M0 22 L6 31'

// Zoom with the mouse wheel or buttons, and drag to move the map.
const svg = ref(null)
const { viewBox, zoom, isDragging, zoomBy, reset, onWheel, onPointerDown, onClickCapture } = usePanZoom(
  svg,
  MAP_WIDTH,
  MAP_HEIGHT,
)

// City dots, labels and player markers keep the same size on screen at every zoom level.
function placeAt(x, y) {
  return `translate(${x} ${y}) scale(${1 / zoom.value})`
}

const player = computed(() => currentPlayer(props.game))
const isTravelMode = computed(() => props.mode === 'travel')
const fromCityId = computed(() => (isTravelMode.value ? player.value.cityId : null))

const routeLines = routes.map((route) => ({ route, path: getRoutePath(route) }))
const markers = cities.map((city) => ({ city, ...getMapPosition(city) }))

function isFromHere(route) {
  return fromCityId.value && (route.from === fromCityId.value || route.to === fromCityId.value)
}
function otherEnd(route) {
  return route.from === fromCityId.value ? route.to : route.from
}

// The cities the player can travel to from here.
const reachable = computed(() => new Set(routes.filter(isFromHere).map(otherEnd)))

// The city the player has clicked on (or the line to it), and all the ways to get there.
const selectedCityId = ref(null)
const selectedOptions = computed(() =>
  selectedCityId.value
    ? getTravelOptions(fromCityId.value)
        .filter((o) => o.to.id === selectedCityId.value)
        .sort((a, b) => a.turns - b.turns)
    : [],
)

function select(cityId) {
  if (isTravelMode.value && reachable.value.has(cityId)) selectedCityId.value = cityId
}

// Player markers sit in a small row below their city, so several players in one city don't overlap.
// dx/dy are the marker's place relative to the city, in screen pixels.
const playerMarkers = computed(() =>
  props.game.players.map((p, index) => {
    const position = getMapPosition(getCity(p.cityId))
    const sameCity = props.game.players.filter((other) => other.cityId === p.cityId)
    const slot = sameCity.indexOf(p) - (sameCity.length - 1) / 2
    return {
      player: p,
      x: position.x,
      y: position.y,
      dx: slot * 32,
      dy: 12,
      colour: PLAYER_COLOURS[index],
      initial: p.name.charAt(0).toUpperCase(),
      isCurrent: p === player.value,
    }
  }),
)
</script>

<template>
  <div class="map-screen">
    <svg
      ref="svg"
      :viewBox="viewBox"
      preserveAspectRatio="xMidYMid meet"
      :class="{ dragging: isDragging }"
      @wheel.prevent="onWheel"
      @pointerdown="onPointerDown"
      @click.capture="onClickCapture"
    >
      <image :href="mapUrl" :width="MAP_WIDTH" :height="MAP_HEIGHT" />

      <!-- Routes: the ones from the player's city are highlighted, the rest faded -->
      <g v-for="({ route, path }, index) in routeLines" :key="index">
        <path
          :d="path"
          :class="[
            'route',
            route.type,
            {
              available: isFromHere(route),
              faded: isTravelMode && !isFromHere(route),
              selected: isFromHere(route) && otherEnd(route) === selectedCityId,
            },
          ]"
        />
        <!-- A wide, invisible copy of the line that is easier to click -->
        <path v-if="isFromHere(route)" :d="path" class="hit-area" @click="select(otherEnd(route))" />
      </g>

      <!-- Cities -->
      <g
        v-for="{ city, x, y } in markers"
        :key="city.id"
        :class="[
          'city',
          {
            current: city.id === fromCityId,
            destination: city.id === game.destinationId,
            reachable: reachable.has(city.id),
            selected: city.id === selectedCityId,
          },
        ]"
        @click="select(city.id)"
      >
        <g :transform="placeAt(x, y)">
          <!-- The destination gets a red ring and a flag -->
          <circle v-if="city.id === game.destinationId" r="16" class="destination-ring" />
          <text
            v-if="city.id === game.destinationId"
            class="destination-flag"
            :x="city.labelLeft ? 8 : -8"
            y="-12"
            :text-anchor="city.labelLeft ? 'start' : 'end'"
          >🏁</text>
          <circle r="7" />
          <text :x="city.labelLeft ? -11 : 11" y="-6" :text-anchor="city.labelLeft ? 'end' : 'start'">
            {{ city.name }}
          </text>
        </g>
      </g>

      <!-- Players -->
      <g
        v-for="marker in playerMarkers"
        :key="marker.player.name"
        :class="['player', { current: marker.isCurrent }]"
        :transform="placeAt(marker.x, marker.y)"
      >
        <!-- A stick figure in the player's colour, with their initial below it -->
        <g :transform="`translate(${marker.dx} ${marker.dy}) scale(1.25)`" pointer-events="none">
          <g class="outline">
            <circle cy="6" r="5" />
            <path :d="STICK_FIGURE" />
          </g>
          <g :style="{ stroke: marker.colour, fill: marker.colour }">
            <circle cy="6" r="5" />
            <path :d="STICK_FIGURE" />
          </g>
          <text y="43" text-anchor="middle" :style="{ fill: marker.colour }">{{ marker.initial }}</text>
        </g>
      </g>
    </svg>

    <!-- Top: what is happening -->
    <div class="overlay top">
      <h2 v-if="title">{{ title }}</h2>
      <p v-if="message">{{ message }}</p>
      <button v-if="isTravelMode" class="secondary" @click="$emit('back')">Tilbage</button>
    </div>

    <!-- The ways to the selected city -->
    <div v-if="selectedOptions.length" class="overlay choice">
      <h3>Til {{ getCity(selectedCityId).name }}</h3>
      <div v-for="option in selectedOptions" :key="option.route.type" :class="['option', option.route.type]">
        <span class="kind">{{ option.transport.name }}</span>
        <span>{{ turnsText(option.turns) }}</span>
        <span>{{ option.price }} kr.</span>
        <button :disabled="player.money < option.price" @click="$emit('travel', option.route)">Rejs</button>
      </div>
      <p v-if="selectedOptions.every((o) => player.money < o.price)" class="note">
        Du har ikke råd. Du har {{ player.money }} kr.
      </p>
      <button class="secondary" @click="selectedCityId = null">Annuller</button>
    </div>

    <div class="overlay zoom-buttons">
      <button class="secondary" title="Zoom ind" @click="zoomBy(1.5)">+</button>
      <button class="secondary" title="Zoom ud" @click="zoomBy(1 / 1.5)">−</button>
      <button class="secondary" title="Vis hele kortet" @click="reset">Hele kortet</button>
    </div>

    <div class="overlay legend">
      <span class="destination">🏁 Destination: {{ getCity(game.destinationId).name }}</span>
      <span class="train">Tog</span>
      <span class="bus">Bus</span>
      <span class="ferry">Færge</span>
      <span class="plane">Fly</span>
    </div>
  </div>
</template>

<style scoped>
.map-screen {
  position: fixed;
  inset: 0;
  background: #cfe3f0;
}

svg {
  width: 100%;
  height: 100%;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
svg.dragging {
  cursor: grabbing;
}

/* Routes */
.route {
  pointer-events: none; /* clicks go to the hit areas and cities */
  vector-effect: non-scaling-stroke; /* lines keep their width on screen at every zoom level */
  fill: none;
  stroke-width: 3.5;
  stroke-linejoin: round;
  stroke-linecap: round;
  opacity: 0.8;
}
.route.train { stroke: var(--train); }
.route.bus { stroke: var(--bus); }
.route.ferry { stroke: var(--ferry); }
.route.plane { stroke: var(--plane); stroke-width: 2; stroke-dasharray: 9 7; }

.route.faded { opacity: 0.25; }
.route.available { stroke-width: 6; opacity: 1; }
.route.selected { stroke-width: 9; }

.hit-area {
  vector-effect: non-scaling-stroke;
  fill: none;
  stroke: transparent;
  stroke-width: 22;
  cursor: pointer;
}

/* Cities */
.city circle {
  fill: #222;
  stroke: white;
  stroke-width: 2.5;
}
.city text {
  font-size: 18px;
  fill: #111;
  paint-order: stroke;
  stroke: white;
  stroke-width: 4px;
}
.city.reachable { cursor: pointer; }
.city.reachable circle { r: 9; }
.city.reachable text,
.city.current text { font-weight: bold; }
.city.current circle { fill: #f6c700; stroke: #222; r: 11; }
.city.selected circle { fill: white; stroke: #222; stroke-width: 4; r: 11; }

.city .destination-ring {
  fill: rgba(197, 48, 48, 0.2);
  stroke: #c53030;
  stroke-width: 4;
}
.city .destination-flag {
  font-size: 22px;
  stroke: none;
}
.city.destination > g > text:not(.destination-flag) {
  font-weight: bold;
  fill: #9b2c2c;
}

/* Players: stick figures, drawn twice: a thick outline behind, and the coloured figure on top */
.player path,
.player circle {
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.player path { fill: none !important; }
.player .outline {
  stroke: white;
  fill: white;
}
.player .outline path,
.player .outline circle {
  stroke-width: 7;
}
.player.current .outline {
  stroke: #f6c700;
  fill: #f6c700;
}
.player text {
  font-size: 13px;
  font-weight: bold;
  paint-order: stroke;
  stroke: white;
  stroke-width: 3px;
}

/* Overlays on top of the map */
.overlay {
  position: absolute;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  padding: 1rem 1.25rem;
}

.top {
  top: 1.25rem;
  left: 1.25rem;
  max-width: 420px;
}
.top h2 { margin: 0 0 0.25rem; }
.top p { margin: 0 0 0.75rem; }

.choice {
  top: 1.25rem;
  right: 1.25rem;
  min-width: 320px;
}
.choice h3 { margin-top: 0; }

.option {
  display: grid;
  grid-template-columns: 4rem 4rem 5rem auto;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0 0.4rem 0.6rem;
  margin-bottom: 0.4rem;
  border-left: 6px solid;
}
.option.train { border-color: var(--train); }
.option.bus { border-color: var(--bus); }
.option.ferry { border-color: var(--ferry); }
.option.plane { border-color: var(--plane); }
.option .kind { font-weight: bold; }

.zoom-buttons {
  bottom: 1.25rem;
  right: 1.25rem;
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem;
}
.zoom-buttons button {
  min-width: 2.5rem;
  font-size: 1.1rem;
}

.legend {
  bottom: 1.25rem;
  left: 1.25rem;
  display: flex;
  gap: 1rem;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
}
.legend .destination {
  font-weight: bold;
  color: #9b2c2c;
}
.legend span:not(.destination)::before {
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
