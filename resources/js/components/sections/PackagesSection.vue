<script setup>
import { animalTypes } from '../../data/siteContent'
import SectionHeading from '../ui/SectionHeading.vue'
</script>

<template>
  <section class="section">
    <div class="container">
      <SectionHeading
        eyebrow="Animals"
        title="Animals Available to Care"
        subtitle="Choose from a variety of livestock we support through our farming programs."
      />

      <div class="animal-grid">
        <article
          v-for="(animal, index) in animalTypes"
          :key="animal.name"
          class="animal-card"
          :class="{ 'animal-card--coming-soon': animal.comingSoon }"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="animal-card__img-wrap">
            <img
              :src="animal.image"
              :alt="animal.name"
              class="animal-card__img"
              loading="lazy"
            />
            <span class="animal-card__name">{{ animal.name }}</span>
            <div v-if="animal.comingSoon" class="animal-card__soon-badge">
              Coming Soon
            </div>
          </div>
          <div class="animal-card__body">
            <p class="animal-card__desc">{{ animal.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>