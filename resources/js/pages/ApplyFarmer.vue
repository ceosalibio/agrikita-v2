<script setup>
import SiteLayout from '../components/layout/SiteLayout.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import PrimaryButton from '../components/ui/PrimaryButton.vue'
</script>

<template>
  <SiteLayout>
    <section class="section">
      <div class="container auth-page">
        <SectionHeading
          eyebrow="Application"
          title="Apply as Farmer"
          subtitle="Submit your details to join Agrikita and start your farming journey."
        />

        <form class="panel apply-form" @submit.prevent>
          <input type="text" placeholder="Full name" />
          <input type="text" placeholder="Farm location" />
          <select>
            <option selected disabled>Select preferred package</option>
            <option>Starter Package</option>
            <option>Growing Package</option>
            <option>Advanced Package</option>
          </select>
          <textarea rows="5" placeholder="Describe your current farming setup" />
          <PrimaryButton>Submit Application</PrimaryButton>
        </form>
      </div>
    </section>
  </SiteLayout>
</template>
