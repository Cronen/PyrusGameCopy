<script setup>
import { ref, computed, watch } from 'vue'
import {
  newGame,
  currentPlayer,
  travel,
  searchForTreasure,
  startQuiz,
  finishQuiz,
  buyHint,
  continueTrip,
} from './game/game.js'
import { getCity } from './game/map.js'
import { takeComputerTurn } from './game/computer.js'
import SetupScreen from './components/SetupScreen.vue'
import CityScreen from './components/CityScreen.vue'
import IntroCutscene from './components/IntroCutscene.vue'
import TravelMap from './components/TravelMap.vue'
import QuizPanel from './components/QuizPanel.vue'

// How long an automatic turn (the computer's, or a player's who is travelling) is shown before it is played,
// and how long its result stays on screen afterwards, in milliseconds.
const AUTOMATIC_TURN_DELAY = 1500

const game = ref(null) // null while on the setup screen
const isMapOpen = ref(false) // the current player has opened the map to travel
const isShowingResult = ref(false) // the result of an automatic turn is still on screen
const isIntroPlaying = ref(false) // the intro cutscene at the start of a game
const playersWhoSawIntro = ref([]) // the first-hint popup is shown once per player, on their first turn
const automaticTurnTitle = ref('')
const automaticTurnPlayer = ref(null) // the player whose automatic turn is shown; the map zooms in on them
let turnTimer = null
let resultTimer = null

const player = computed(() => game.value && currentPlayer(game.value))
const isTravelling = computed(() => game.value && !game.value.winner && !!player.value.trip)
const isComputerTurn = computed(() => game.value && !game.value.winner && player.value.isComputer)
const isAutomaticTurn = computed(() => isTravelling.value || isComputerTurn.value)

// Changes every time a new turn starts.
const turnKey = computed(() => game.value && `${game.value.round}-${game.value.currentPlayerIndex}`)

function start(names) {
  game.value = newGame(names)
  isIntroPlaying.value = true
  playersWhoSawIntro.value = []
}

function backToSetup() {
  clearTimeout(turnTimer)
  clearTimeout(resultTimer)
  isShowingResult.value = false
  game.value = null
}

function travelBy(route) {
  isMapOpen.value = false
  travel(game.value, route)
}

// At the start of every turn the map is closed. An automatic turn is shown on the map for a moment,
// then played (a travelling player continues their trip; the computer takes its turn),
// and its result stays on the map for a moment before the next player's screen appears.
watch(turnKey, () => {
  isMapOpen.value = false
  if (!isAutomaticTurn.value) return

  automaticTurnPlayer.value = player.value
  automaticTurnTitle.value = isTravelling.value
    ? `${player.value.name} er på vej til ${getCity(player.value.trip.toCityId).name}`
    : `${player.value.name} tænker...`

  turnTimer = setTimeout(() => {
    if (isTravelling.value) continueTrip(game.value)
    else takeComputerTurn(game.value)

    isShowingResult.value = true
    clearTimeout(resultTimer)
    resultTimer = setTimeout(() => (isShowingResult.value = false), AUTOMATIC_TURN_DELAY)
  }, AUTOMATIC_TURN_DELAY)
})
</script>

<template>
  <div v-if="!game" class="full-screen centered festive-background">
    <div class="card festive-card">
      <h1>Skattejagten</h1>
      <SetupScreen @start="start" />
    </div>
  </div>

  <IntroCutscene v-else-if="isIntroPlaying" :game="game" @done="isIntroPlaying = false" />

  <div v-else-if="game.winner" class="full-screen centered festive-background">
    <div class="card festive-card">
      <h1>{{ game.winner.name }} har vundet!</h1>
      <p>{{ game.message }}</p>
      <button @click="backToSetup">Spil igen</button>
    </div>
  </div>

  <div v-else-if="game.quiz" class="full-screen centered festive-background">
    <QuizPanel class="quiz festive-card" :quiz="game.quiz" :player="player" @finish="finishQuiz(game)" />
  </div>

  <TravelMap
    v-else-if="isAutomaticTurn || isShowingResult"
    :game="game"
    mode="watch"
    :title="automaticTurnTitle"
    :message="game.message"
    :focus-city-id="automaticTurnPlayer?.cityId"
  />

  <TravelMap
    v-else-if="isMapOpen"
    :game="game"
    mode="travel"
    :title="`Rejs fra ${getCity(player.cityId).name}`"
    message="Klik på en af de fremhævede byer for at se pris og rejsetid."
    @travel="travelBy"
    @back="isMapOpen = false"
  />

  <CityScreen
    v-else
    :game="game"
    :player="player"
    :show-intro="!playersWhoSawIntro.includes(game.currentPlayerIndex)"
    @close-intro="playersWhoSawIntro.push(game.currentPlayerIndex)"
    @open-map="isMapOpen = true"
    @quiz="startQuiz(game)"
    @hint="buyHint(game)"
    @search="searchForTreasure(game)"
  />
</template>

<style scoped>
.full-screen {
  position: fixed;
  inset: 0;
}

.centered {
  display: flex;
  align-items: center;
  justify-content: center;
}

.card {
  min-width: 460px;
  padding: 2rem 2.5rem;
}

.card h1 {
  margin-top: 0.5rem;
  font-size: 3.5rem;
  text-align: center;
}

.quiz {
  width: min(800px, 90vw);
  padding: 2rem 2.5rem;
}
</style>
