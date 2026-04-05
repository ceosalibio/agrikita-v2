<script setup>
defineProps({
  module: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="admin-module-card">
    <h3>{{ module.title }}</h3>
    <p>{{ module.description }}</p>
    <button type="button">Open Module</button>
  </article>
</template>
