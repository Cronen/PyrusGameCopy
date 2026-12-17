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
  finishHint,
  finishSearch,
  continueTrip,
} from './game/game.js'
import { getCity } from './game/map.js'
import { takeComputerTurn } from './game/computer.js'
import SetupScreen from './components/SetupScreen.vue'
import CityScreen from './components/CityScreen.vue'
import IntroCutscene from './components/IntroCutscene.vue'
import TravelMap from './components/TravelMap.vue'
import QuizPanel from './components/QuizPanel.vue'

// How long a travelling player's automatic turn is shown before it is played (the computer's is played at once),
// and how long the result of a turn stays on screen afterwards (unless skipped), in milliseconds.
// The result is shown long enough for the stick figure's walk to finish (it takes 2.5 s, MOVE_DURATION in TravelMap.vue) and to read the message.
const AUTOMATIC_TURN_DELAY = 1500
const RESULT_DURATION = 3000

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
// The map shows a turn being played or its result (not the player choosing where to go).
const isWatching = computed(() => isAutomaticTurn.value || isShowingResult.value)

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

// The player's own trip: the map stays open for a moment so they can see their figure walk.
function travelBy(route) {
  const traveller = player.value
  const turnBefore = turnKey.value
  travel(game.value, route)
  if (turnKey.value === turnBefore && !game.value.winner) return // the trip couldn't be taken

  isMapOpen.value = false
  automaticTurnPlayer.value = traveller
  showResult()
}

// At the start of every turn the map is closed. An automatic turn is shown on the map for a moment,
// then played (a travelling player continues their trip; the computer takes its turn),
// and its result stays on the map for a moment. Only then does the next turn start to be shown,
// so two automatic turns in a row are shown one after the other.
watch(turnKey, () => {
  isMapOpen.value = false
  if (isAutomaticTurn.value && !isShowingResult.value) showAutomaticTurn()
})

function showAutomaticTurn() {
  automaticTurnPlayer.value = player.value
  // A travelling player gets a title while waiting; the computer gets none, only the result of its turn.
  automaticTurnTitle.value = isTravelling.value
    ? `${player.value.name} er på vej til ${getCity(player.value.trip.toCityId).name}`
    : ''

  // The computer's turn is played at once (a delay of 0 still lets the map open first, so the figure can walk).
  const delay = isTravelling.value ? AUTOMATIC_TURN_DELAY : 0
  turnTimer = setTimeout(() => {
    if (isTravelling.value) continueTrip(game.value)
    else takeComputerTurn(game.value)

    showResult()
  }, delay)
}

// The result of a turn stays on the map for a moment (or until the player skips it);
// then the next automatic turn (if any) is shown. resultNumber restarts the card's progress bar.
const resultNumber = ref(0)
function showResult() {
  isShowingResult.value = true
  resultNumber.value++
  resultTimer = setTimeout(endResult, RESULT_DURATION)
}

function endResult() {
  clearTimeout(resultTimer)
  isShowingResult.value = false
  if (isAutomaticTurn.value) showAutomaticTurn()
}
</script>

<template>
  <div v-if="!game" class="full-screen centered festive-background">
    <div class="card festive-card">
      <h1>Skattejagten</h1>
      <SetupScreen @start="start" />
    </div>
  </div>

  <IntroCutscene v-else-if="isIntroPlaying" :game="game" @done="isIntroPlaying = false" />

  <!-- The winner is shown once the winning trip's walk and result have been shown -->
  <div v-else-if="game.winner && !isShowingResult" class="full-screen centered festive-background">
    <div class="card festive-card">
      <h1>{{ game.winner.name }} har vundet!</h1>
      <p>{{ game.message }}</p>
      <button @click="backToSetup">Spil igen</button>
    </div>
  </div>

  <div v-else-if="game.quiz" class="full-screen centered festive-background">
    <QuizPanel class="quiz festive-card" :quiz="game.quiz" :player="player" @finish="finishQuiz(game)" />
  </div>

  <!-- One map for watching turns and for travelling, so it stays open (and the figure can walk) after "Rejs" -->
  <TravelMap
    v-else-if="isWatching || isMapOpen"
    :game="game"
    :mode="isWatching ? 'watch' : 'travel'"
    :title="isWatching ? (isShowingResult ? '' : automaticTurnTitle) : `Rejs fra ${getCity(player.cityId).name}`"
    :message="
      isWatching
        ? isShowingResult ? game.message : ''
        : 'Klik på en af de fremhævede byer for at se pris og rejsetid.'
    "
    :focus-player="isWatching ? automaticTurnPlayer : null"
    :auto-continue="isShowingResult ? { duration: RESULT_DURATION, id: resultNumber } : null"
    @skip="endResult"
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
    @finish-hint="finishHint(game)"
    @finish-search="finishSearch(game)"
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
