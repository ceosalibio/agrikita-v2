<script setup>
import SiteLayout from '../components/layout/SiteLayout.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import PrimaryButton from '../components/ui/PrimaryButton.vue'
import { contactInfo } from '../data/siteContent'
</script>

<template>
  <SiteLayout>
    <section class="section">
      <div class="container contact-page">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Reach our team for package guidance, pricing, or onboarding support."
        />

        <div class="contact-grid">
          <article class="panel">
            <h3>Email</h3>
            <p>{{ contactInfo.email }}</p>
          </article>
          <article class="panel">
            <h3>Phone</h3>
            <p>{{ contactInfo.phone }}</p>
          </article>
          <article class="panel">
            <h3>Location</h3>
            <p>{{ contactInfo.location }}</p>
          </article>
        </div>

        <div class="panel panel--form">
          <h3>Contact Form</h3>
          <p>This static concept can be wired to your backend API for inquiries.</p>
          <form class="contact-form" @submit.prevent>
            <input type="text" placeholder="Full name" />
            <input type="email" placeholder="Email address" />
            <textarea rows="5" placeholder="Message" />
            <PrimaryButton>Send Message</PrimaryButton>
          </form>
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
