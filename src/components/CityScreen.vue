<script setup>
import { ref, computed } from 'vue'
import { canBuyHint, hintsLeftToBuy, HINT_PRICE } from '../game/game.js'
import { getCity } from '../game/map.js'
import HintList from './HintList.vue'
import PlayersOverview from './PlayersOverview.vue'

// The start of a human player's turn: a big banner with the city they are in, and their actions.
// showIntro: show the welcome popup (on the player's first turn), closed with the 'close-intro' event.
const props = defineProps({ game: Object, player: Object, showIntro: Boolean })
defineEmits(['open-map', 'quiz', 'hint', 'search', 'close-intro'])

// City pictures: put a file named after the city id in src/assets/cities/, e.g. odense.jpg.
// Cities without a picture get a coloured placeholder.
const pictures = import.meta.glob('../assets/cities/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
function pictureFor(cityId) {
  const file = Object.keys(pictures).find((path) => path.split('/').pop().split('.')[0] === cityId)
  return file ? pictures[file] : null
}

const city = computed(() => getCity(props.player.cityId))
const destination = computed(() => getCity(props.game.destinationId))
const startCity = computed(() => getCity(props.game.startCityId))
const picture = computed(() => pictureFor(city.value.id))

// Danish possessive: "Annas tur", but "Klaus' tur".
const possessive = computed(() => {
  const name = props.player.name
  return /[sxz]$/i.test(name) ? `${name}'` : `${name}s`
})

const openPanel = ref(null) // 'hints', 'players' or null
</script>

<template>
  <div class="city-screen">
    <div class="picture" :style="picture ? { backgroundImage: `url(${picture})` } : null" />

    <header class="top-bar">
      <span class="turn">{{ possessive }} tur</span>
      <span>Penge: <strong>{{ player.money }} kr.</strong></span>
      <span>Destination: <strong>{{ destination.name }}</strong></span>
      <span>Skat: <strong>{{ player.hasTreasure ? 'Fundet' : 'Ikke fundet' }}</strong></span>
      <span class="spacer" />
      <button class="secondary" @click="openPanel = 'hints'">Ledetråde ({{ player.hints.length }})</button>
      <button class="secondary" @click="openPanel = 'players'">Spillere</button>
    </header>

    <div class="banner">
      <p class="you-are-in">Du er i</p>
      <h1>{{ city.name }}</h1>
      <p v-if="game.message" class="message">{{ game.message }}</p>
    </div>

    <nav class="actions">
      <button @click="$emit('open-map')">
        <strong>Rejs</strong>
        <span>Vælg en rute på kortet</span>
      </button>
      <button @click="$emit('quiz')">
        <strong>Tjen penge</strong>
        <span>Svar på quizspørgsmål</span>
      </button>
      <button :disabled="!canBuyHint(game) || player.money < HINT_PRICE" @click="$emit('hint')">
        <strong>Køb ledetråd</strong>
        <span v-if="player.hasTreasure">Du har fundet din skat</span>
        <span v-else>{{ HINT_PRICE }} kr. · {{ hintsLeftToBuy(player) }} tilbage</span>
      </button>
      <button :disabled="player.hasTreasure" @click="$emit('search')">
        <strong>Led efter skatten</strong>
        <span>Her i {{ city.name }}</span>
      </button>
    </nav>

    <!-- Welcome popup on the player's first turn: the goal and their first hint -->
    <div v-if="showIntro" class="backdrop">
      <div class="dialog intro">
        <h2>Velkommen, {{ player.name }}!</h2>
        <p>
          Alle starter i <strong>{{ startCity.name }}</strong>. Find din skat og bring den til
          <strong>{{ destination.name }}</strong>.
        </p>
        <h3>Din første ledetråd</h3>
        <p class="hint">{{ player.hints[0] }}</p>
        <button @click="$emit('close-intro')">Start</button>
      </div>
    </div>

    <!-- Hints and players open on top of the screen -->
    <div v-if="openPanel" class="backdrop" @click.self="openPanel = null">
      <div class="dialog">
        <HintList v-if="openPanel === 'hints'" :hints="player.hints" />
        <PlayersOverview v-else :game="game" />
        <button class="secondary" @click="openPanel = null">Luk</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.city-screen {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  color: white;
}

/* The picture fills the screen; without one, a placeholder gradient is shown. */
.picture {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(135deg, #2c5282, #2c7a7b 60%, #6f9c76);
  background-size: cover;
  background-position: center;
}
.picture::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.1) 40%, rgba(0, 0, 0, 0.55));
}

.top-bar {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 2rem;
  font-size: 1.05rem;
}
.top-bar .turn {
  font-size: 1.3rem;
  font-weight: bold;
}
.top-bar .spacer {
  flex: 1;
}

.banner {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}
.you-are-in {
  margin: 0;
  font-size: 1.5rem;
  opacity: 0.9;
}
.banner h1 {
  margin: 0;
  font-size: 7rem;
  letter-spacing: 0.02em;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}
.message {
  margin-top: 1.5rem;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.35);
  font-size: 1.1rem;
}

.actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  padding: 2rem;
}
.actions button {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 1.1rem;
  font-size: 1.3rem;
  border-radius: 10px;
}
.actions button span {
  font-size: 0.9rem;
  opacity: 0.9;
}

.backdrop {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  color: #222;
}
.intro {
  padding: 1.5rem 2rem;
  font-size: 1.1rem;
}
.intro .hint {
  padding: 0.75rem 1rem;
  border-left: 4px solid #e0b400;
  background: #fff8d6;
  font-style: italic;
}
.intro button {
  font-size: 1.1rem;
  padding: 0.6rem 2rem;
}

.dialog {
  min-width: 480px;
  max-width: 640px;
  padding: 1rem;
  border-radius: 10px;
  background: #f4f1ea;
}
</style>
