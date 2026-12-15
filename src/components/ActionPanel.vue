<script setup>
import { computed } from 'vue'
import { canBuyHint, hintsLeftToBuy, HINT_PRICE } from '../game/game.js'
import { getTravelOptions, turnsText } from '../game/travel.js'

const props = defineProps({ game: Object, player: Object })
defineEmits(['travel', 'search', 'quiz', 'hint'])

// Sorted by city name, and the fastest first when there are several ways to the same city.
const travelOptions = computed(() =>
  getTravelOptions(props.player.cityId).sort(
    (a, b) => a.to.name.localeCompare(b.to.name, 'da') || a.turns - b.turns,
  ),
)
</script>

<template>
  <section class="panel">
    <h2>Vælg en handling</h2>

    <h3>Rejs</h3>
    <div class="travel-options">
      <button
        v-for="option in travelOptions"
        :key="option.to.id + option.route.type"
        :class="['travel', option.route.type]"
        :disabled="player.money < option.price"
        @click="$emit('travel', option.route)"
      >
        <strong>{{ option.to.name }}</strong>
        <span>{{ option.transport.name }} · {{ turnsText(option.turns) }} · {{ option.price }} kr.</span>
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

<style scoped>
.travel-options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 0.5rem;
}

.travel {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  border-left: 6px solid transparent;
}

.travel span {
  font-size: 0.85rem;
}

/* The left edge shows the transport type, in the same colours as the map. */
.travel.train { border-left-color: var(--train); }
.travel.bus { border-left-color: var(--bus); }
.travel.ferry { border-left-color: var(--ferry); }
.travel.plane { border-left-color: var(--plane); }
</style>
