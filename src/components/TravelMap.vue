<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import mapUrl from '../assets/dk_map.svg'
import { cities, routes } from '../data/cities.js'
import { getCity, getMapPosition, getPathPoints, getPointAlong, MAP_WIDTH, MAP_HEIGHT } from '../game/map.js'
import { getTravelOptions, turnsText } from '../game/travel.js'
import { currentPlayer } from '../game/game.js'
import { getRoutePath } from './routeLines.js'
import { usePanZoom } from './usePanZoom.js'

// City names are hidden: hovering over a city shows its name in a small label.
// mode 'travel': the current player picks where to go. Routes from their city are highlighted, and only
// the cities they lead to can be clicked: that opens a popup with the price, time and a button to travel.
// mode 'watch': just shows the map and the players, e.g. during the computer's turn. The title and message
// are then shown in a card at the bottom of the screen.
// focusPlayer: if set, the map zooms in on this player (on a trip: on the whole route).
// autoContinue: { duration, id } while the result of a turn is shown: the card shows a progress bar
// that fills up in duration milliseconds (when the game continues by itself), and a "Spring over" button that emits 'skip'.
// A new id restarts the bar.
// When a player moves, their stick figure walks along the route line (see "Moving players" below).
const props = defineProps({
  game: Object,
  mode: { type: String, default: 'watch' },
  title: String,
  message: String,
  focusPlayer: Object,
  autoContinue: Object,
})
defineEmits(['travel', 'back', 'skip'])

const PLAYER_COLOURS = ['#2b6cb0', '#2f855a', '#b83280', '#333']

// Body, arms and legs of a player's stick figure (the head is a circle above it), about 30 px tall.
const STICK_FIGURE = 'M0 11 V22 M-7 15 H7 M0 22 L-6 31 M0 22 L6 31'

// Zoom with the mouse wheel or buttons, and drag to move the map.
const svg = ref(null)
const { jumpTo, toScreen, viewBox, zoom, isDragging, zoomBy, reset, onWheel, onPointerDown, onClickCapture } = usePanZoom(
  svg,
  MAP_WIDTH,
  MAP_HEIGHT,
)

// Lets other components zoom in on a city, e.g. the intro cutscene. The view changes at once.
function showCity(cityId, zoomLevel = 3) {
  const { x, y } = getMapPosition(getCity(cityId))
  jumpTo(x, y, zoomLevel)
}
defineExpose({ showCity })

// Zooms in so that the whole line between two cities is in view (but no closer than a city zoom).
function showPath(points) {
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const w = Math.max(...xs) - Math.min(...xs)
  const h = Math.max(...ys) - Math.min(...ys)
  const zoomLevel = Math.min(3, (0.6 * MAP_WIDTH) / w, (0.6 * MAP_HEIGHT) / h)
  jumpTo((Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2, zoomLevel)
}

function showPlayer(p) {
  if (p.trip) showPath(getPathPoints(p.cityId, p.trip.toCityId))
  else showCity(p.cityId)
}
onMounted(() => props.focusPlayer && showPlayer(props.focusPlayer))
watch(
  () => props.focusPlayer,
  (p) => {
    // Not while this player's figure is walking: the walk already shows its route.
    if (p && !moves[props.game.players.indexOf(p)]) showPlayer(p)
  },
)

// When the map switches from choosing a trip to watching it, close the city popup.
watch(
  () => props.mode,
  () => (selectedCityId.value = null),
)

// City dots and player markers keep the same size on screen at every zoom level.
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

// The city the player has clicked on (only cities they can travel to), and the route there
// (each pair of cities has one route).
const selectedCityId = ref(null)
const selectedOption = computed(
  () =>
    isTravelMode.value &&
    getTravelOptions(fromCityId.value).find((o) => o.to.id === selectedCityId.value),
)

// Where the popup for the selected city goes on screen. It opens above the city,
// or below it when the city is near the top of the screen.
const popup = computed(() => {
  if (!selectedCityId.value) return null
  const city = getCity(selectedCityId.value)
  const position = getMapPosition(city)
  const { left, top } = toScreen(position.x, position.y)
  return { city, left, top, below: top < 220 }
})

// The city under the mouse. Its name is shown in a label above it (unless its popup is already open).
const hoveredCityId = ref(null)
const hoverLabel = computed(() => {
  if (!hoveredCityId.value || hoveredCityId.value === selectedCityId.value || isDragging.value) return null
  const city = getCity(hoveredCityId.value)
  const position = getMapPosition(city)
  return { city, ...toScreen(position.x, position.y) }
})

// The size of a city's dot: larger for the player's city and the cities they can travel to.
// (Set as an attribute, not in CSS: not every browser supports circle sizes in CSS.)
function dotSize(cityId) {
  if (cityId === fromCityId.value || cityId === selectedCityId.value) return 11
  return reachable.value.has(cityId) ? 9 : 7
}

function select(cityId) {
  if (reachable.value.has(cityId)) selectedCityId.value = cityId
}

// Moving players.
// Where a player is: in a city ({ at }), or part of the way along a trip ({ from, to, progress }).
// A trip that takes 3 turns is 1/3 done after the turn it starts, 2/3 after the next, and so on.
function placeOf(p) {
  if (!p.trip) return { at: p.cityId }
  return { from: p.cityId, to: p.trip.toCityId, progress: (p.trip.turns - p.trip.turnsLeft) / p.trip.turns }
}

// When a player's place changes, their figure walks along the route from the old place to the new one.
// moves[index] = { points, start, end, startTime }: the route line and the part of it (0 to 1) to walk.
const MOVE_DURATION = 2500 // milliseconds
const moves = reactive({})
const now = ref(performance.now())
let frame = null

function tick(time) {
  now.value = time
  for (const index of Object.keys(moves)) {
    if (time - moves[index].startTime >= MOVE_DURATION) delete moves[index]
  }
  frame = Object.keys(moves).length > 0 ? requestAnimationFrame(tick) : null
}
onBeforeUnmount(() => cancelAnimationFrame(frame))

// The walk between two places, or null if the player didn't move along a route.
function walkBetween(before, after) {
  if (before.at && after.at && before.at !== after.at) return { from: before.at, to: after.at, start: 0, end: 1 }
  if (before.at && after.from) return { from: after.from, to: after.to, start: 0, end: after.progress }
  if (before.from && after.from && before.progress !== after.progress) {
    return { from: after.from, to: after.to, start: before.progress, end: after.progress }
  }
  if (before.from && after.at === before.to) return { from: before.from, to: before.to, start: before.progress, end: 1 }
  return null
}

watch(
  () => props.game.players.map(placeOf),
  (after, before) => {
    after.forEach((place, index) => {
      const walk = before[index] && walkBetween(before[index], place)
      if (!walk) return
      const points = getPathPoints(walk.from, walk.to)
      moves[index] = { points, start: walk.start, end: walk.end, startTime: performance.now() }
      showPath(points)
      if (!frame) frame = requestAnimationFrame(tick)
    })
  },
)

// Where a player's figure is on the map right now.
function positionOf(p, index) {
  const move = moves[index]
  if (move) {
    const t = Math.min(1, (now.value - move.startTime) / MOVE_DURATION)
    const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2 // ease in and out
    return getPointAlong(move.points, move.start + (move.end - move.start) * eased)
  }
  const place = placeOf(p)
  if (place.at) return getMapPosition(getCity(place.at))
  return getPointAlong(getPathPoints(place.from, place.to), place.progress)
}

// Player markers are centred on their place (the city or the point on the route line), in a small row
// so several players in one place don't overlap. dx/dy are the figure's offset from that point, in screen pixels.
const playerMarkers = computed(() =>
  props.game.players.map((p, index) => {
    const position = positionOf(p, index)
    const placeKey = (other) => JSON.stringify(placeOf(other))
    const samePlace = props.game.players.filter((other) => placeKey(other) === placeKey(p))
    const slot = samePlace.indexOf(p) - (samePlace.length - 1) / 2
    return {
      player: p,
      x: position.x,
      y: position.y,
      dx: slot * 32,
      dy: -20, // the figure is about 40 px tall, so this puts its middle on the point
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
      @click="selectedCityId = null"
    >
      <!-- The map's texture is made with SVG filters, so no extra image files are needed.
           The sea is the screen's background (see .map-screen). -->
      <defs>
        <!-- Shallow water: a light band that fades out from the coast -->
        <filter id="shallows" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
          <feComponentTransfer result="band">
            <feFuncA type="linear" slope="1.8" />
          </feComponentTransfer>
          <feFlood flood-color="#8fcdf2" />
          <feComposite in2="band" operator="in" />
        </filter>

        <!-- The land: one even colour with a fine grain, and a soft shadow on the sea -->
        <filter id="land" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="2" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.5 0 0 0 -0.17" />
          <feComposite in2="SourceGraphic" operator="over" />
          <feComposite in2="SourceAlpha" operator="in" result="texturedLand" />

          <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
          <feOffset dx="1.5" dy="2.5" />
          <feComponentTransfer result="shadowShape">
            <feFuncA type="linear" slope="0.35" />
          </feComponentTransfer>
          <feFlood flood-color="#1d4a5c" />
          <feComposite in2="shadowShape" operator="in" result="shadow" />

          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="texturedLand" />
          </feMerge>
        </filter>
      </defs>

      <image :href="mapUrl" :width="MAP_WIDTH" :height="MAP_HEIGHT" filter="url(#shallows)" />
      <image :href="mapUrl" :width="MAP_WIDTH" :height="MAP_HEIGHT" filter="url(#land)" />

      <!-- Routes: the ones from the player's city are highlighted, the rest faded -->
      <g v-for="({ route, path }, index) in routeLines" :key="index">
        <path
          :d="path"
          fill="none"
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
        @click.stop="select(city.id)"
        @pointerenter="hoveredCityId = city.id"
        @pointerleave="hoveredCityId = null"
      >
        <g :transform="placeAt(x, y)">
          <!-- The destination gets a red ring and a flag -->
          <circle v-if="city.id === game.destinationId" r="16" class="destination-ring" />
          <text v-if="city.id === game.destinationId" class="destination-flag" x="-8" y="-12" text-anchor="end">🏁</text>
          <!-- Cities the player can travel to get a pulsing ring -->
          <circle v-if="reachable.has(city.id)" r="15" class="reachable-ring" />
          <!-- A larger invisible area around every city that is easy to hover and click -->
          <circle :r="reachable.has(city.id) ? 22 : 14" class="click-area" />
          <circle :r="dotSize(city.id)" class="dot" />
        </g>
      </g>

      <!-- Players -->
      <g
        v-for="marker in playerMarkers"
        :key="marker.player.name"
        :class="['player', { current: marker.isCurrent }]"
        :transform="placeAt(marker.x, marker.y)"
      >
        <!-- A stick figure in the player's colour, with their initial above its head -->
        <g :transform="`translate(${marker.dx} ${marker.dy}) scale(1.25)`" pointer-events="none">
          <g class="outline">
            <circle cy="6" r="5" />
            <path :d="STICK_FIGURE" />
          </g>
          <g :style="{ stroke: marker.colour, fill: marker.colour }">
            <circle cy="6" r="5" />
            <path :d="STICK_FIGURE" />
          </g>
          <text y="-3" text-anchor="middle" :style="{ fill: marker.colour }">{{ marker.initial }}</text>
        </g>
      </g>
    </svg>

    <!-- What is happening: at the top left while travelling, in a card at the bottom middle when watching -->
    <div
      v-if="title || message || isTravelMode || autoContinue"
      :class="isTravelMode ? 'overlay top' : 'recap festive-card'"
    >
      <h2 v-if="title">{{ title }}</h2>
      <p v-if="message">{{ message }}</p>
      <button v-if="isTravelMode" class="secondary" @click="$emit('back')">Tilbage</button>
      <template v-else-if="autoContinue">
        <div class="progress">
          <div
            :key="autoContinue.id"
            class="progress-fill"
            :style="{ animationDuration: `${autoContinue.duration}ms` }"
          />
        </div>
        <button class="secondary skip" @click="$emit('skip')">Spring over</button>
      </template>
    </div>

    <!-- Label with the name of the city under the mouse -->
    <div v-if="hoverLabel" class="hover-label" :style="{ left: `${hoverLabel.left}px`, top: `${hoverLabel.top}px` }">
      {{ hoverLabel.city.name }}
      <span v-if="hoverLabel.city.id === fromCityId" class="tag">· Du er her</span>
      <span v-if="hoverLabel.city.id === game.destinationId" class="tag destination">· 🏁 Destination</span>
    </div>

    <!-- Popup next to the clicked city: its name and the route there -->
    <div
      v-if="popup"
      :class="['city-popup', { below: popup.below }]"
      :style="{ left: `${popup.left}px`, top: `${popup.top}px` }"
    >
      <button class="close" title="Luk" @click="selectedCityId = null">×</button>
      <h3>{{ popup.city.name }}</h3>
      <p v-if="popup.city.id === game.destinationId" class="tag destination">🏁 Destination</p>
      <template v-if="selectedOption">
        <div :class="['option', selectedOption.route.type]">
          <span class="kind">{{ selectedOption.transport.name }}</span>
          <span>{{ turnsText(selectedOption.turns) }}</span>
          <span>{{ selectedOption.price }} kr.</span>
          <button :disabled="player.money < selectedOption.price" @click="$emit('travel', selectedOption.route)">
            Rejs
          </button>
        </div>
        <p v-if="player.money < selectedOption.price" class="note">Du har ikke råd. Du har {{ player.money }} kr.</p>
      </template>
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
  /* The sea: lighter in the middle, a little deeper towards the edges of the screen */
  background: radial-gradient(ellipse at center, #4a9dd8 0%, #1f62a3 100%);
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
}
.route.train { stroke: var(--train); }
.route.bus { stroke: var(--bus); }
.route.ferry { stroke: var(--ferry); }
.route.plane { stroke: var(--plane); stroke-width: 2; stroke-dasharray: 9 7; }

/* On the travel map, routes that don't start in the player's city are faded, but stay easy to see */
.route.faded { opacity: 0.6; }
.route.available { stroke-width: 6; opacity: 1; }
.route.selected { stroke-width: 9; }

/* Cities */
.city .dot {
  fill: #222;
  stroke: white;
  stroke-width: 2.5;
}
.city.reachable { cursor: pointer; }
.city:hover .dot { stroke: #2b6cb0; }
.city.current .dot { fill: #f6c700; stroke: #222; }

/* Cities the player can travel to: white dot and a pulsing blue ring */
.city.reachable .dot { fill: white; stroke: #2b6cb0; stroke-width: 4; }
.city .reachable-ring {
  fill: rgba(43, 108, 176, 0.25);
  stroke: #2b6cb0;
  stroke-width: 2.5;
  transform-box: fill-box;
  transform-origin: center;
  animation: pulse 1.4s ease-in-out infinite;
}
.city .click-area { fill: transparent; }
.city.reachable:hover .dot,
.city.selected .dot { fill: #2b6cb0; stroke: white; }

@keyframes pulse {
  0%, 100% { transform: scale(0.8); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.4; }
}

.city .destination-ring {
  fill: rgba(197, 48, 48, 0.2);
  stroke: #c53030;
  stroke-width: 4;
}
.city .destination-flag {
  font-size: 22px;
  stroke: none;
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
  background: var(--cream);
  border: 2px solid var(--gold);
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  padding: 1rem 1.25rem;
}

.top {
  top: 1.25rem;
  left: 1.25rem;
  max-width: 420px;
}
.top h2 { margin: 0 0 0.25rem; }
.top p { margin: 0 0 0.75rem; }

/* The recap of an automatic turn (the computer's, or a travelling player's), like the intro's captions */
.recap {
  position: absolute;
  left: 50%;
  bottom: 5rem;
  transform: translateX(-50%);
  min-width: 520px;
  max-width: 720px;
  padding: 1.75rem 2rem 1.25rem;
  text-align: center;
}
.recap h2 {
  margin: 0 0 0.5rem;
  font-size: 2.4rem;
}
.recap p {
  margin: 0 0 0.5rem;
  font-size: 1.15rem;
}
.recap .skip {
  margin-top: 0.75rem;
}
/* A bar that fills up while the result is shown; when it is full the game continues by itself */
.recap .progress {
  height: 8px;
  margin: 0.75rem auto 0;
  max-width: 320px;
  border: 1.5px solid var(--gold);
  border-radius: 6px;
  background: var(--cream);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}
.recap .progress-fill {
  width: 0;
  height: 100%;
  /* Red with faint darker stripes. A 24px square tile holds exactly two stripe pairs, so the tiles join up */
  background: repeating-linear-gradient(45deg, var(--red) 0 8.485px, var(--red-dark) 8.485px 16.97px) 0 0 / 24px 24px;
  opacity: 0.9;
  /* The duration is set in the template: the bar is full when the result's time is up */
  animation: fill-up linear forwards;
}
@keyframes fill-up {
  from { width: 0; }
  to { width: 100%; }
}
/* A recap with only a message (no title): the message is the headline */
.recap p:first-child {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--green);
}

/* The name label shown above the city under the mouse */
.hover-label {
  position: absolute;
  transform: translate(-50%, calc(-100% - 20px));
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  background: rgba(18, 61, 38, 0.92);
  border: 1px solid var(--gold);
  color: white;
  font-weight: bold;
  white-space: nowrap;
  pointer-events: none;
}
.hover-label .tag {
  font-weight: normal;
}

/* The popup opens from the clicked city: above it, with a small arrow pointing at the city */
.city-popup {
  position: absolute;
  transform: translate(-50%, calc(-100% - 22px));
  min-width: 200px;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: var(--cream);
  border: 2px solid var(--gold);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}
.city-popup::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -8px;
  margin-left: -8px;
  border: 8px solid transparent;
  border-bottom: 0;
  border-top-color: var(--gold);
}
.city-popup.below {
  transform: translate(-50%, 22px);
}
.city-popup.below::after {
  top: -8px;
  bottom: auto;
  border: 8px solid transparent;
  border-top: 0;
  border-bottom-color: var(--gold);
}
.city-popup h3 {
  margin: 0 1.5rem 0.4rem 0;
  font-family: var(--festive-font);
  font-size: 1.7rem;
  color: var(--red);
}
.city-popup .close {
  position: absolute;
  top: 0.3rem;
  right: 0.3rem;
  padding: 0.1rem 0.5rem;
  background: none;
  color: var(--green);
  font-size: 1.3rem;
}
.city-popup .tag {
  margin: 0 0 0.4rem;
  font-size: 0.9rem;
  color: #555;
}
.city-popup .tag.destination {
  font-weight: bold;
  color: #9b2c2c;
}
.city-popup .note {
  margin: 0.3rem 0 0;
}

.option {
  display: grid;
  grid-template-columns: 4rem 4rem 5rem auto;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0 0.4rem 0.6rem;
  margin-top: 0.4rem;
  border-left: 6px solid;
}
.option.train { border-color: var(--train); }
.option.bus { border-color: var(--bus); }
/* The ferry colour is white, which wouldn't show on the cream popup, so it gets a sea-blue border here */
.option.ferry { border-color: #2b6cb0; }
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
.legend .ferry::before { background: var(--ferry); box-shadow: 0 0 0 1px #2b6cb0; }
.legend .plane::before { background: var(--plane); }
</style>
