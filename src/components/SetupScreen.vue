<script setup>
import { ref, computed } from 'vue'
import { COMPUTER_NAME } from '../game/game.js'

const emit = defineEmits(['start'])

const MAX_HUMANS = 3
const playerCount = ref(1)
const names = ref(['Spiller 1', 'Spiller 2', 'Spiller 3'])

const chosenNames = computed(() =>
  names.value.slice(0, playerCount.value).map((name, i) => name.trim() || `Spiller ${i + 1}`),
)

function start() {
  emit('start', chosenNames.value)
}
</script>

<template>
  <section class="panel">
    <h2>Nyt spil</h2>

    <h3>Antal spillere</h3>
    <div class="buttons">
      <button
        v-for="count in MAX_HUMANS"
        :key="count"
        :class="{ selected: count === playerCount }"
        @click="playerCount = count"
      >
        {{ count }}
      </button>
    </div>

    <h3>Navne</h3>
    <div class="names">
      <input v-for="i in playerCount" :key="i" v-model="names[i - 1]" maxlength="20" />
    </div>
    <p class="note">{{ COMPUTER_NAME }} spiller altid med og har sin tur til sidst.</p>

    <button @click="start">Start spillet</button>
  </section>
</template>

<style scoped>
.buttons button {
  min-width: 3rem;
  background: white;
  color: var(--green);
  box-shadow: inset 0 0 0 1.5px var(--gold);
}

.buttons button.selected {
  background: var(--green);
  color: white;
}

.names {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 250px;
}

input {
  padding: 0.5rem;
  font-size: 1rem;
  border: 1.5px solid var(--gold-light);
  border-radius: 6px;
}
input:focus {
  outline: none;
  border-color: var(--gold);
}
</style>
