<script setup>
// The popup when a player finds their treasure: turning light rays, blinking Christmas lights,
// falling confetti and a gift that pops in. "Fortsæt" emits 'continue' (that ends the turn).
import { endSentence } from '../game/game.js'

defineProps({ cityName: String, destinationName: String })
defineEmits(['continue'])

const CONFETTI_COLOURS = ['#b3202a', '#1f5f3b', '#d4a537', '#f3dc9a', '#ffffff', '#3b82c4']
const BULB_COLOURS = ['#e53935', '#43a047', '#fbc02d', '#1e88e5']

// Each confetti piece gets a random place, size, colour and speed once, when the popup opens.
const confetti = Array.from({ length: 90 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  width: `${6 + Math.random() * 6}px`,
  height: `${8 + Math.random() * 8}px`,
  background: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
  animationDuration: `${3 + Math.random() * 3}s`,
  animationDelay: `${-Math.random() * 1.5}s`, // some pieces are already on their way when the popup opens
  borderRadius: i % 3 === 0 ? '50%' : '2px',
}))
const bulbs = Array.from({ length: 13 }, (_, i) => BULB_COLOURS[i % BULB_COLOURS.length])
</script>

<template>
  <div class="backdrop">
    <div class="rays" />
    <div class="confetti">
      <span v-for="(style, i) in confetti" :key="i" :style="style" />
    </div>

    <div class="card festive-card">
      <div class="lights">
        <span v-for="(colour, i) in bulbs" :key="i" :style="{ '--bulb': colour }" />
      </div>
      <div class="gift">🎁</div>
      <h2>Du fandt din skat!</h2>
      <p>Skatten var gemt i <strong>{{ endSentence(cityName) }}</strong></p>
      <p>Bring den nu til <strong>{{ destinationName }}</strong> for at vinde!</p>
      <button @click="$emit('continue')">Fortsæt</button>
    </div>
  </div>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle, rgba(36, 112, 74, 0.75), rgba(10, 30, 20, 0.85));
  backdrop-filter: blur(4px);
  color: var(--ink);
}

/* Gold light rays that turn slowly behind the card and fade out towards the edges */
.rays {
  position: absolute;
  width: 160vmax;
  height: 160vmax;
  background: repeating-conic-gradient(rgba(243, 220, 154, 0.28) 0deg 8deg, transparent 8deg 20deg);
  mask-image: radial-gradient(circle, black 0%, transparent 45%);
  animation: spin 30s linear infinite;
}

.confetti span {
  position: absolute;
  top: -20px;
  animation: fall linear infinite;
}

.card {
  position: relative;
  min-width: 460px;
  padding: 2.5rem 3rem 2rem;
  text-align: center;
  font-size: 1.15rem;
  animation: pop-in 0.5s cubic-bezier(0.2, 1.6, 0.4, 1);
}

/* A string of Christmas lights hanging along the top of the card; the bulbs blink in turn */
.lights {
  position: absolute;
  top: 0.9rem;
  left: 1.5rem;
  right: 1.5rem;
  display: flex;
  justify-content: space-between;
  border-top: 1.5px solid #3a2c22;
  border-radius: 50%;
}
.lights span {
  width: 9px;
  height: 14px;
  margin-top: -1px;
  border-radius: 40% 40% 50% 50%;
  background: var(--bulb);
  box-shadow: 0 0 10px 3px var(--bulb);
  animation: blink 1.2s ease-in-out infinite;
}
.lights span:nth-child(even) {
  animation-delay: 0.6s;
}

.gift {
  margin-top: 0.8rem;
  font-size: 5rem;
  line-height: 1;
  filter: drop-shadow(0 0 16px rgba(212, 165, 55, 0.9));
  animation: bounce 1.6s ease-in-out 0.5s infinite;
}

h2 {
  margin: 0.5rem 0;
  font-size: 2.8rem;
  color: var(--red);
}

p {
  margin: 0.4rem 0;
}

button {
  margin-top: 1.2rem;
  padding: 0.6rem 2.5rem;
  font-size: 1.2rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes fall {
  to {
    transform: translateY(110vh) rotate(720deg);
  }
}
@keyframes pop-in {
  from {
    transform: scale(0.3);
    opacity: 0;
  }
}
@keyframes blink {
  50% {
    opacity: 0.35;
    box-shadow: none;
  }
}
@keyframes bounce {
  50% {
    transform: translateY(-10px) scale(1.06);
  }
}

/* Players who have asked their computer for less motion get the popup without the animations */
@media (prefers-reduced-motion: reduce) {
  .rays,
  .confetti,
  .card,
  .lights span,
  .gift {
    animation: none;
  }
  .confetti {
    display: none;
  }
}
</style>
