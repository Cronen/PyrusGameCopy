<script setup>
import { ref, computed, onMounted } from 'vue'
import { getCity } from '../game/map.js'
import TravelMap from './TravelMap.vue'

// The intro at the start of a game: the map zooms in on the start city, and after "Næste"
// flies to the destination city. The last "Næste" emits 'done', and the first turn starts.
const props = defineProps({ game: Object })
const emit = defineEmits(['done'])

const map = ref(null)
const step = ref(0)

const steps = computed(() => [
  {
    cityId: props.game.startCityId,
    title: `Alle starter i ${getCity(props.game.startCityId).name}`,
    text: 'Hver spiller har sin egen skat gemt i en by et sted i Danmark.',
    button: 'Næste',
  },
  {
    cityId: props.game.destinationId,
    title: `Skattene skal bringes til ${getCity(props.game.destinationId).name}`,
    text: 'Find din skat og bring den hertil. Den første, der når frem med sin skat, vinder.',
    button: 'Start spillet',
  },
])
const current = computed(() => steps.value[step.value])

onMounted(() => map.value.flyToCity(current.value.cityId))

function next() {
  if (step.value === steps.value.length - 1) {
    emit('done')
    return
  }
  step.value++
  map.value.flyToCity(current.value.cityId)
}
</script>

<template>
  <div>
    <TravelMap ref="map" :game="game" mode="watch" />

    <div class="caption">
      <h2>{{ current.title }}</h2>
      <p>{{ current.text }}</p>
      <button @click="next">{{ current.button }}</button>
    </div>
  </div>
</template>

<style scoped>
.caption {
  position: fixed;
  left: 50%;
  bottom: 5rem;
  transform: translateX(-50%);
  min-width: 520px;
  padding: 1.5rem 2rem;
  border-radius: 12px;
  background: white;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
  text-align: center;
}

.caption h2 {
  margin: 0 0 0.5rem;
  font-size: 1.8rem;
}

.caption p {
  margin: 0 0 1.25rem;
  font-size: 1.1rem;
}

.caption button {
  padding: 0.7rem 2.5rem;
  font-size: 1.2rem;
}
</style>
