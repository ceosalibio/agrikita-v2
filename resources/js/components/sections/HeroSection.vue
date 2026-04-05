<script setup>
import { heroStats } from '../../data/siteContent'
import PrimaryButton from '../ui/PrimaryButton.vue'
</script>

<template>
  <section class="hero">
    <div class="hero__bg" />
    <div class="container hero__content">
      <p class="hero__pill">
        <span class="hero__pill-dot"></span>
        Now Accepting Applications
      </p>
      <h1>
        Empowering Farmers.
        <span>Growing Together.</span>
      </h1>
      <p class="hero__description">
        Agrikita connects farmers to a centralized management platform, providing structured farming packages,
        performance tracking, and rewards for growth.
      </p>
      <div class="hero__actions">
        <PrimaryButton to="/apply">Apply Now</PrimaryButton>
        <PrimaryButton to="/how-it-works" variant="ghost">Learn More</PrimaryButton>
      </div>
    </div>
  </section>
</template>
