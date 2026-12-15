<script setup>
import { computed } from 'vue'
import { getCity } from '../game/game.js'

const props = defineProps({ game: Object })

const currentCity = computed(() => getCity(props.game.player.cityId))
const destination = computed(() => getCity(props.game.destinationId))
</script>

<template>
  <section class="panel">
    <h2>Status</h2>
    <ul>
      <li>Tur: {{ game.turn }}</li>
      <li>Penge: {{ game.player.money }} kr.</li>
      <li>Du er i: <strong>{{ currentCity.name }}</strong></li>
      <li>Destination: <strong>{{ destination.name }}</strong></li>
      <li>Skat: {{ game.player.hasTreasure ? 'Fundet' : 'Ikke fundet' }}</li>
    </ul>
  </section>
</template>
