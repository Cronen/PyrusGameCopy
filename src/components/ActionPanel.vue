<script setup>
import { computed } from 'vue'
import { getConnections, canBuyHint, TRAVEL_PRICE, HINT_PRICE } from '../game/game.js'

const props = defineProps({ game: Object })
defineEmits(['travel', 'search', 'quiz', 'hint'])

const connections = computed(() => getConnections(props.game.player.cityId))
</script>

<template>
  <section class="panel">
    <h2>Vælg en handling</h2>

    <h3>Rejs ({{ TRAVEL_PRICE }} kr.)</h3>
    <div class="buttons">
      <button
        v-for="city in connections"
        :key="city.id"
        @click="$emit('travel', city.id)"
      >
        {{ city.name }}
      </button>
    </div>

    <h3>Tjen penge</h3>
    <button @click="$emit('quiz')">Start quiz</button>

    <h3>Køb en ledetråd ({{ HINT_PRICE }} kr.)</h3>
    <button :disabled="!canBuyHint(game)" @click="$emit('hint')">Køb ledetråd</button>
    <p v-if="!game.player.hasTreasure && game.player.unboughtFacts.length === 0" class="note">
      Der er ikke flere ledetråde at købe.
    </p>

    <h3>Led efter skatten</h3>
    <button :disabled="game.player.hasTreasure" @click="$emit('search')">
      Led her
    </button>
  </section>
</template>
