<script setup>
import { computed } from 'vue'
import { getCity } from '../game/map.js'

// Shows the current player's own information, including their money.
const props = defineProps({ game: Object, player: Object })

const currentCity = computed(() => getCity(props.player.cityId))
const destination = computed(() => getCity(props.game.destinationId))

// Danish possessive: "Annas tur", but "Klaus' tur".
const possessive = computed(() => {
  const name = props.player.name
  return /[sxz]$/i.test(name) ? `${name}'` : `${name}s`
})
</script>

<template>
  <section class="panel">
    <h2>{{ possessive }} tur</h2>
    <ul>
      <li>Penge: {{ player.money }} kr.</li>
      <li>Du er i: <strong>{{ currentCity.name }}</strong></li>
      <li>Destination: <strong>{{ destination.name }}</strong></li>
      <li>Skat: {{ player.hasTreasure ? 'Fundet' : 'Ikke fundet' }}</li>
    </ul>
  </section>
</template>
