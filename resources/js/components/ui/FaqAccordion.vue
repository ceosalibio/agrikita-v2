<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const openIndex = ref(-1)

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? -1 : index
}

watch(
  () => props.items && props.items.length,
  () => {
    // Close accordion when list changes
    openIndex.value = -1
  }
)
</script>

<template>
  <div class="faq-list">
    <article v-for="(item, index) in props.items" :key="item.question" class="faq-item">
      <button
        type="button"
        class="faq-item__trigger"
        @click="toggle(index)"
        :aria-expanded="openIndex === index"
      >
        <span class="faq-item__question">{{ item.question }}</span>
        <span class="faq-item__icon" :class="{ open: openIndex === index }">▾</span>
      </button>

      <transition name="faq">
        <div v-if="openIndex === index" class="faq-item__content" role="region">
          <p>{{ item.answer }}</p>
        </div>
      </transition>
    </article>
  </div>
</template>
