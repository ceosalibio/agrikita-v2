<script setup>
import SiteLayout from '../components/layout/SiteLayout.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
</script>

<template>
  <SiteLayout>
    <section class="section section--muted">
      <div class="container terms-page">
        <SectionHeading
          eyebrow="Legal"
          title="Terms and Conditions"
          subtitle="Guidelines and legal agreements for all Agrikita platform users."
        />

        <article class="panel terms-copy">
          <h3>1. Eligibility</h3>
          <p>Farmers must provide accurate farm data and valid identity details during application.</p>

          <h3>2. Platform Usage</h3>
          <p>Users agree to use dashboard tools responsibly and keep account credentials secure.</p>

          <h3>3. Rewards and Performance</h3>
          <p>Rewards depend on verified records, growth outcomes, and package-specific criteria.</p>

          <h3>4. Compliance</h3>
          <p>Admin may suspend accounts that violate policies, provide false data, or misuse services.</p>
        </article>
      </div>
    </section>
  </SiteLayout>
</template>
