<script setup>
import { ref, computed } from 'vue'
import { COMPUTER_NAME } from '../game/game.js'
import { pickRandom, shuffle } from '../game/random.js'

const emit = defineEmits(['start'])

const MAX_HUMANS = 3
const playerCount = ref(1)

// Default names, used when a player leaves the name field empty. Each starts with a different
// letter, so the players' initials never clash.
const CHRISTMAS_NAMES = [
  'Rudolf', 'Klaus', 'Carol', 'Noel', 'Holly', 'Ivy',
  'Gabriel', 'Maria', 'Josef', 'Stella', 'Lucia',
]
const defaultNames = ref(shuffle(CHRISTMAS_NAMES).slice(0, MAX_HUMANS))

// The dice button: gives the player a new random default name (one no other field is showing)
// and empties the field, so the new name is the one used.
function newRandomName(index) {
  const unused = CHRISTMAS_NAMES.filter((name) => !defaultNames.value.includes(name))
  defaultNames.value[index] = pickRandom(unused)
  names.value[index] = ''
}
const names = ref(['', '', ''])

const chosenNames = computed(() =>
  names.value.slice(0, playerCount.value).map((name, i) => name.trim() || defaultNames.value[i]),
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
      <div v-for="i in playerCount" :key="i" class="name-row">
        <input v-model="names[i - 1]" :placeholder="defaultNames[i - 1]" maxlength="20" />
        <button class="dice" title="Nyt tilfældigt navn" @click="newRandomName(i - 1)">🎲</button>
      </div>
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

/* Each name field with its dice button beside it. */
.name-row {
  display: flex;
  gap: 0.4rem;
}

.name-row input {
  flex: 1;
  min-width: 0;
}

.dice {
  padding: 0 0.5rem;
  font-size: 1.2rem;
  background: var(--cream);
  box-shadow: inset 0 0 0 1.5px var(--gold-light);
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
