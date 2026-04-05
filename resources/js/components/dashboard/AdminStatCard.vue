<script setup>
defineProps({
  stat: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="admin-stat-card">
    <div class="admin-stat-card__icon" :data-icon="stat.icon" />
    <strong>{{ stat.value }}</strong>
    <p>{{ stat.label }}</p>
  </article>
</template>
