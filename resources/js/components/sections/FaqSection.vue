<script setup>
import { ref, computed } from 'vue'
import { faqs } from '../../data/siteContent'
import SectionHeading from '../ui/SectionHeading.vue'
import FaqAccordion from '../ui/FaqAccordion.vue'

const query = ref('')

const filtered = computed(() => {
  const q = query.value && query.value.toLowerCase().trim()
  if (!q) return faqs
  return faqs.filter((f) => {
    return (
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q)
    )
  })
})
</script>

<template>
  <section class="section">
    <div class="container faq-wrap">
      <SectionHeading
        eyebrow="Support"
        title="Frequently Asked Questions"
        subtitle="Helpful answers and guidance for new and returning farmers."
      />

      <div class="faq-tools">
        <input
          v-model="query"
          type="search"
          class="faq-search"
          placeholder="Search questions or keywords..."
          aria-label="Search FAQs"
        />
      </div>

      <FaqAccordion :items="filtered" />
    </div>
  </section>
</template>
