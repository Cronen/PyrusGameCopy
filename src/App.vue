<script setup>
import { reactive } from 'vue'
import { newGame, travel, searchForTreasure, startQuiz, finishQuiz, buyHint } from './game/game.js'
import QuizPanel from './components/QuizPanel.vue'
import PlayerStatus from './components/PlayerStatus.vue'
import ActionPanel from './components/ActionPanel.vue'
import HintList from './components/HintList.vue'

const game = reactive(newGame())

function restart() {
  Object.assign(game, newGame())
}
</script>

<template>
  <main>
    <h1>Skattejagten</h1>

    <p class="message">{{ game.message }}</p>

    <PlayerStatus :game="game" />

    <div v-if="game.won" class="panel">
      <button @click="restart">Spil igen</button>
    </div>

    <QuizPanel
      v-else-if="game.quiz"
      :quiz="game.quiz"
      :player="game.player"
      @finish="finishQuiz(game)"
    />

    <template v-else>
      <ActionPanel
        :game="game"
        @travel="(cityId) => travel(game, cityId)"
        @search="searchForTreasure(game)"
        @quiz="startQuiz(game)"
        @hint="buyHint(game)"
      />
      <HintList :hints="game.player.hints" />
    </template>
  </main>
</template>
