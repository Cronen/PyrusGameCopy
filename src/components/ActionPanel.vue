<script setup>
import { computed } from 'vue'
import { canBuyHint, hintsLeftToBuy, TRAVEL_PRICE, HINT_PRICE } from '../game/game.js'
import { getConnections } from '../game/map.js'

const props = defineProps({ game: Object, player: Object })
defineEmits(['travel', 'search', 'quiz', 'hint'])

const connections = computed(() => getConnections(props.player.cityId))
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

    <h3>Køb en ledetråd ({{ HINT_PRICE }} kr.) · {{ hintsLeftToBuy(player) }} tilbage</h3>
    <button :disabled="!canBuyHint(game)" @click="$emit('hint')">Køb ledetråd</button>
    <p v-if="!player.hasTreasure && hintsLeftToBuy(player) === 0" class="note">
      Du har købt alle de ledetråde, du må.
    </p>

    <h3>Led efter skatten</h3>
    <button :disabled="player.hasTreasure" @click="$emit('search')">
      Led her
    </button>
  </section>
</template>
