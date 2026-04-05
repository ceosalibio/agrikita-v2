

<script setup>
import { processSteps } from '../../data/siteContent'
import SectionHeading from '../ui/SectionHeading.vue'
import ProcessStepCard from '../ui/ProcessStepCard.vue'
</script>

<template>
  <section class="section section--muted">
    <div class="container">
      <SectionHeading
        eyebrow="Process"
        title="How It Works"
        subtitle="From application to rewards - here is your journey with Agrikita."
      />

      <div class="process-grid">
        <ProcessStepCard
          v-for="(step, index) in processSteps"
          :key="step.number"
          :number="step.number.replace('Step ', '')"
          :title="step.title"
          :description="step.description"
          :icon="step.icon"
          :isLast="index === processSteps.length - 1"
        />
      </div>
    </div>
  </section>
</template>
