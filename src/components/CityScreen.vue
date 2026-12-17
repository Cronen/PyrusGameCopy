<script setup>
import { ref, computed } from 'vue'
import { canBuyHint, hintsLeftToBuy, HINT_PRICE } from '../game/game.js'
import { getCity } from '../game/map.js'
import HintList from './HintList.vue'
import PlayersOverview from './PlayersOverview.vue'
import TreasureFoundPopup from './TreasureFoundPopup.vue'

// The start of a human player's turn: a big banner with the city they are in, and their actions.
// showIntro: show the first-hint popup (on the player's first turn), closed with the 'close-intro' event.
const props = defineProps({ game: Object, player: Object, showIntro: Boolean })
defineEmits(['open-map', 'quiz', 'hint', 'finish-hint', 'finish-search', 'search', 'close-intro'])

// City pictures: put a file named after the city id in src/assets/cities/, e.g. odense.jpg.
// Cities without a picture get a coloured placeholder.
const pictures = import.meta.glob('../assets/cities/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
function pictureFor(cityId) {
  const file = Object.keys(pictures).find((path) => path.split('/').pop().split('.')[0] === cityId)
  return file ? pictures[file] : null
}

const city = computed(() => getCity(props.player.cityId))
const destination = computed(() => getCity(props.game.destinationId))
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
        <span v-else-if="hintsLeftToBuy(player) > 0 && player.cityId === game.startCityId">
          Kan ikke købes i startbyen
        </span>
        <span v-else-if="hintsLeftToBuy(player) > 0 && player.hintCityIds.includes(player.cityId)">
          Du har allerede købt en ledetråd her
        </span>
        <span v-else>{{ HINT_PRICE }} kr. · {{ hintsLeftToBuy(player) }} tilbage</span>
      </button>
      <button :disabled="player.hasTreasure" @click="$emit('search')">
        <strong>Led efter skatten</strong>
        <span>Her i {{ city.name }}</span>
      </button>
    </nav>

    <!-- Popup on the player's first turn with their first hint (the goal is shown in the intro cutscene) -->
    <div v-if="showIntro" class="backdrop">
      <div class="dialog intro festive-card">
        <h2>Velkommen, {{ player.name }}!</h2>
        <h3>Din første ledetråd</h3>
        <p class="hint">{{ player.hints[0] }}</p>
        <button @click="$emit('close-intro')">Start</button>
      </div>
    </div>

    <!-- Popup with a hint the player just bought; "Fortsæt" ends the turn -->
    <div v-if="game.newHint" class="backdrop">
      <div class="dialog intro festive-card">
        <h2>Ny ledetråd</h2>
        <p class="hint">{{ game.newHint }}</p>
        <button @click="$emit('finish-hint')">Fortsæt</button>
      </div>
    </div>

    <!-- The result of looking for the treasure; "Fortsæt" ends the turn -->
    <TreasureFoundPopup
      v-if="game.searchResult?.found"
      :city-name="city.name"
      :destination-name="destination.name"
      @continue="$emit('finish-search')"
    />
    <div v-else-if="game.searchResult" class="backdrop">
      <div class="dialog intro festive-card">
        <h2>Ingen skat her</h2>
        <p>Du ledte efter skatten i {{ city.name }}, men den var der ikke.</p>
        <button @click="$emit('finish-search')">Fortsæt</button>
      </div>
    </div>

    <!-- Hints and players open on top of the screen -->
    <div v-if="openPanel" class="backdrop" @click.self="openPanel = null">
      <div class="dialog festive-card">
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
  background:
    radial-gradient(circle, rgba(212, 165, 55, 0.18) 1.5px, transparent 2px) 0 0 / 36px 36px,
    linear-gradient(135deg, var(--green-dark), var(--green) 55%, var(--red-dark));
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
  background: rgba(18, 61, 38, 0.55);
  border-bottom: 2px solid var(--gold);
}
.top-bar strong {
  color: var(--gold-light);
}
.top-bar .turn {
  font-family: var(--festive-font);
  font-size: 1.8rem;
  font-weight: bold;
  color: var(--gold-light);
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
  font-size: 8rem;
  color: white;
  letter-spacing: 0.02em;
  text-shadow:
    0 0 24px rgba(243, 220, 154, 0.45),
    0 4px 20px rgba(0, 0, 0, 0.5);
}
/* Small gold stars on each side of the city name */
.banner h1::before,
.banner h1::after {
  content: '★';
  margin: 0 1.5rem;
  vertical-align: middle;
  font-size: 2.5rem;
  color: var(--gold);
}
.message {
  margin-top: 1.5rem;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(212, 165, 55, 0.6);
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
  box-shadow:
    inset 0 0 0 2px var(--gold),
    0 4px 14px rgba(0, 0, 0, 0.35);
}
.actions button:disabled {
  background: #8a8a8a;
  box-shadow: inset 0 0 0 2px #b5b5b5;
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
  /* Darkens and blurs the city screen behind, so the dialog is easy to read */
  background: rgba(10, 30, 20, 0.7);
  backdrop-filter: blur(4px);
  color: var(--ink);
}
.intro {
  padding: 2rem 2.5rem 1.5rem;
  font-size: 1.1rem;
}
.intro .hint {
  padding: 0.75rem 1rem;
  border-left: 4px solid var(--gold);
  background: white;
  font-style: italic;
}
.intro button {
  font-size: 1.1rem;
  padding: 0.6rem 2rem;
}

.dialog {
  min-width: 480px;
  max-width: 640px;
  padding: 1.75rem 1.75rem 1.25rem;
  background: var(--cream);
}
</style>
