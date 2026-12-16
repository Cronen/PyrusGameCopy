<script setup>
import { getCity } from '../game/map.js'

// Everyone can see each player's city and whether they have found their treasure. Money is not shown here.
defineProps({ game: Object })
</script>

<template>
  <section class="panel">
    <h2>Spillere · Runde {{ game.round }}</h2>
    <table>
      <tr
        v-for="(player, index) in game.players"
        :key="index"
        :class="{ current: index === game.currentPlayerIndex && !game.winner }"
      >
        <td>{{ player.name }}</td>
        <td v-if="player.trip">På vej til {{ getCity(player.trip.toCityId).name }}</td>
        <td v-else>{{ getCity(player.cityId).name }}</td>
        <td>{{ player.hasTreasure ? 'Har fundet sin skat' : 'Leder efter sin skat' }}</td>
      </tr>
    </table>
  </section>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

td {
  padding: 0.35rem 0.5rem;
}

tr.current {
  background: var(--gold-light);
  font-weight: bold;
}
</style>
