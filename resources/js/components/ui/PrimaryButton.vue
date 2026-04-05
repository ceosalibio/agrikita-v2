<script setup>
const props = defineProps({
  to: {
    type: [String, Object],
    default: '',
  },
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  variant: {
    type: String,
    default: 'solid',
  },
})

const classes = () => [
  'ak-btn',
  props.variant === 'ghost' ? 'ak-btn--ghost' : 'ak-btn--solid',
]
</script>

<template>
  <router-link v-if="to" :to="to" :class="classes()">
    <slot />
  </router-link>
  <button v-else :type="type" :disabled="disabled" :class="classes()">
    <slot />
  </button>
</template>
