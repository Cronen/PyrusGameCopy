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
import PlayersOverview from './components/PlayersOverview.vue'
import MapView from './components/MapView.vue'
import PlayerStatus from './components/PlayerStatus.vue'
import ActionPanel from './components/ActionPanel.vue'
import QuizPanel from './components/QuizPanel.vue'
import HintList from './components/HintList.vue'

// How long an automatic turn (the computer's, or a player's who is travelling) is shown, in milliseconds.
const AUTOMATIC_TURN_DELAY = 1500

const game = ref(null) // null while on the setup screen
let automaticTurnTimer = null

const player = computed(() => game.value && currentPlayer(game.value))
const isTravelling = computed(() => game.value && !game.value.winner && !!player.value.trip)
const isComputerTurn = computed(() => game.value && !game.value.winner && player.value.isComputer)
const isAutomaticTurn = computed(() => isTravelling.value || isComputerTurn.value)

// Changes every time a new turn starts.
const turnKey = computed(() => game.value && `${game.value.round}-${game.value.currentPlayerIndex}`)

function start(names) {
  game.value = newGame(names)
}

function backToSetup() {
  clearTimeout(automaticTurnTimer)
  game.value = null
}

// At the start of an automatic turn, wait a moment and then play it:
// a travelling player continues their trip, and the computer takes its turn.
watch(turnKey, () => {
  if (!isAutomaticTurn.value) return
  automaticTurnTimer = setTimeout(() => {
    if (isTravelling.value) continueTrip(game.value)
    else takeComputerTurn(game.value)
  }, AUTOMATIC_TURN_DELAY)
})
</script>

<template>
  <main>
    <h1>Skattejagten</h1>

    <SetupScreen v-if="!game" @start="start" />

    <template v-else>
      <p class="message">{{ game.message }}</p>

      <MapView :current-city-id="player.trip ? null : player.cityId" />

      <PlayersOverview :game="game" />

      <div v-if="game.winner" class="panel">
        <button @click="backToSetup">Spil igen</button>
      </div>

      <div v-else-if="isTravelling" class="panel">
        <p>{{ player.name }} er på vej til {{ getCity(player.trip.toCityId).name }}...</p>
      </div>

      <div v-else-if="isComputerTurn" class="panel">
        <p>{{ player.name }} tænker...</p>
      </div>

      <template v-else>
        <PlayerStatus :game="game" :player="player" />

        <QuizPanel v-if="game.quiz" :quiz="game.quiz" :player="player" @finish="finishQuiz(game)" />

        <template v-else>
          <ActionPanel
            :game="game"
            :player="player"
            @travel="(route) => travel(game, route)"
            @search="searchForTreasure(game)"
            @quiz="startQuiz(game)"
            @hint="buyHint(game)"
          />
          <HintList :hints="player.hints" />
        </template>
      </template>
    </template>
  </main>
</template>
