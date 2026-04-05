<script setup>
import PrimaryButton from './PrimaryButton.vue'

const props = defineProps({
  plan: {
    type: Object,
    required: true,
  },
})

const accentClass = () => `package-card--${props.plan.accent}`
</script>

<template>
  <article :class="['package-card', accentClass(), { 'package-card--popular': plan.popular }]">
    <span v-if="plan.popular" class="package-card__badge">Most Popular</span>

    <p class="package-card__pig-count">Pig Capacity</p>
    <h3 class="package-card__title">{{ plan.name }}</h3>
    <p class="package-card__meta">{{ plan.animals }}</p>
    <p class="package-card__audience">{{ plan.audience }}</p>

    <ul class="package-card__list">
      <li v-for="point in plan.points" :key="point">{{ point }}</li>
    </ul>

    <div class="package-card__details">
      <p><strong>Animal Type:</strong> {{ plan.details.animalType }}</p>
      <p><strong>Cost and Setup:</strong> {{ plan.details.costAndSetup }}</p>
      <p><strong>Expected Rewards:</strong> {{ plan.details.rewards }}</p>
    </div>

    <PrimaryButton to="/contact" variant="ghost">Learn More</PrimaryButton>
  </article>
</template>
