<script setup>
import { FileText, Search, LayoutGrid, BarChart2, Trophy } from 'lucide-vue-next'

const iconMap = {
  file: FileText,
  search: Search,
  dashboard: LayoutGrid,
  chart: BarChart2,
  trophy: Trophy,
}

const props = defineProps({
  number: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: 'file',
  },
  isLast: {
    type: Boolean,
    default: false,
  },
})

const resolvedIcon = computed(() => iconMap[props.icon] ?? FileText)
</script>

<script>
import { computed } from 'vue'
</script>

<template>
  <article class="process-card">
    <div class="process-card__icon-wrapper">
      <div class="process-card__line" v-if="number !== '1'" />
      <div class="process-card__icon">
        <component :is="resolvedIcon" :size="26" color="#3a7d44" :stroke-width="1.5" />
      </div>
      <div class="process-card__line" v-if="!isLast" />
    </div>
    <span class="process-card__step">Step {{ number }}</span>
    <h3 class="process-card__title">{{ title }}</h3>
    <p class="process-card__description">{{ description }}</p>
  </article>
</template>