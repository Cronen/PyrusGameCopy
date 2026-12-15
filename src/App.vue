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
} from './game/game.js'
import { takeComputerTurn } from './game/computer.js'
import SetupScreen from './components/SetupScreen.vue'
import PlayersOverview from './components/PlayersOverview.vue'
import MapView from './components/MapView.vue'
import PlayerStatus from './components/PlayerStatus.vue'
import ActionPanel from './components/ActionPanel.vue'
import QuizPanel from './components/QuizPanel.vue'
import HintList from './components/HintList.vue'

// How long the computer "thinks" before acting, in milliseconds.
const COMPUTER_DELAY = 1500

const game = ref(null) // null while on the setup screen
let computerTimer = null

const player = computed(() => game.value && currentPlayer(game.value))
const isComputerTurn = computed(() => game.value && !game.value.winner && player.value.isComputer)

function start(names) {
  game.value = newGame(names)
}

function backToSetup() {
  clearTimeout(computerTimer)
  game.value = null
}

// When it becomes the computer's turn, wait a moment and then let it act.
watch(isComputerTurn, (computerToMove) => {
  if (!computerToMove) return
  computerTimer = setTimeout(() => takeComputerTurn(game.value), COMPUTER_DELAY)
})
</script>

<template>
  <main>
    <h1>Skattejagten</h1>

    <SetupScreen v-if="!game" @start="start" />

    <template v-else>
      <p class="message">{{ game.message }}</p>

      <MapView :current-city-id="player.cityId" />

      <PlayersOverview :game="game" />

      <div v-if="game.winner" class="panel">
        <button @click="backToSetup">Spil igen</button>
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
            @travel="(cityId) => travel(game, cityId)"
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
