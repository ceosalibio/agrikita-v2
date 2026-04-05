<script setup>
import SiteLayout from '../components/layout/SiteLayout.vue'
import PrimaryButton from '../components/ui/PrimaryButton.vue'
</script>

<template>
  <SiteLayout>
    <section class="section section--muted">
      <div class="container not-found">
        <h1>Page Not Found</h1>
        <p>The page you requested is not available.</p>
        <PrimaryButton to="/">Back to Home</PrimaryButton>
      </div>
    </section>
  </SiteLayout>
</template>
