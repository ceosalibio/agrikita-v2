<script setup>
import { contactInfo } from '../../data/siteContent'
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__grid">
      <section>
        <router-link class="site-logo" to="/">
          <span class="site-logo__badge">A</span>
          <strong>Agrikita</strong>
        </router-link>
        <p class="site-footer__blurb">
          Empowering farmers through technology. Simplifying farm management, one farmer at a time.
        </p>
      </section>

      <section>
        <h4>Quick Links</h4>
        <router-link to="/">Home</router-link>
        <router-link to="/how-it-works">How It Works</router-link>
        <router-link to="/packages">Packages</router-link>
        <router-link to="/faqs">FAQs</router-link>
      </section>

      <section>
        <h4>Legal</h4>
        <router-link to="/terms">Terms and Conditions</router-link>
        <router-link to="/contact">Contact Us</router-link>
      </section>

      <section>
        <h4>Contact</h4>
        <a :href="`mailto:${contactInfo.email}`">{{ contactInfo.email }}</a>
        <a :href="`tel:${contactInfo.phone.replace(/\s/g, '')}`">{{ contactInfo.phone }}</a>
        <p>{{ contactInfo.location }}</p>
      </section>
    </div>

    <div class="container site-footer__bottom">
      <p>© 2026 Agrikita. All rights reserved.</p>
    </div>
  </footer>
</template>
