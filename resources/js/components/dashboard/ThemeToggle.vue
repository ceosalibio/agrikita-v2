<template>
  <button 
    class="flex items-center gap-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-full px-3.5 py-1.5 pl-1.5 cursor-pointer transition-all hover:border-[var(--accent)] text-[var(--text)]" 
    @click="themeStore.toggleTheme()" 
    :title="isDark ? 'Switch to Light' : 'Switch to Dark'"
  >
    <span class="w-[34px] h-[18px] bg-[var(--accent-dim)] rounded-full relative flex items-center border border-[var(--border)] transition-all shrink-0">
      <span 
        class="absolute w-3.5 h-3.5 rounded-full bg-[var(--accent)] flex items-center justify-center transition-transform duration-300 cubic-bezier(0.4, 0, 0.2, 1)"
        :class="isDark ? 'translate-x-[17px]' : 'translate-x-[1px]'"
      >
        <span class="text-[0.6rem] leading-none">{{ isDark ? '🌙' : '☀️' }}</span>
      </span>
    </span>
    <span class="text-xs font-semibold text-[var(--text-muted)]">{{ isDark ? 'Dark' : 'Light' }}</span>
  </button>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useThemeStore } from '../../stores/theme.store'

const themeStore = useThemeStore()
const { isDark } = storeToRefs(themeStore)
</script>
