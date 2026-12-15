<script setup>
defineProps({ hints: Array })
</script>

<template>
  <section class="panel">
    <h2>Dine ledetråde</h2>
    <ul>
      <li v-for="(hint, index) in hints" :key="index">{{ hint }}</li>
    </ul>
  </section>
</template>
