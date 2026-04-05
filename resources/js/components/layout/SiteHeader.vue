<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navLinks } from '../../data/siteContent'

const route = useRoute()
const menuOpen = ref(false)

const isActive = computed(() => (path) => route.path === path)

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
  console.log('Menu toggled:', menuOpen.value)
}

watch(() => route.path, () => {
  // close mobile menu on navigation
  menuOpen.value = false
})
</script>

<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <router-link class="site-logo" to="/">
        <span class="site-logo__badge">A</span>
        <strong>Agrikita</strong>
      </router-link>

      <nav class="site-nav" aria-label="Main navigation">
        <router-link
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          :class="['site-nav__link', { 'is-active': isActive(link.to) }]"
        >
          {{ link.label }}
        </router-link>
      </nav>

      <div class="site-header__actions">
        <router-link to="/login" class="site-header__login">Login</router-link>
        <router-link to="/apply" class="site-header__apply">Apply as Farmer</router-link>
      </div>

      <button
        class="site-header__burger"
        :class="{ active: menuOpen }"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
        aria-label="Toggle mobile menu"
        type="button"
      >
        <svg width="28" height="20" viewBox="0 0 28 20" role="img" aria-hidden="true">
          <rect x="0" y="2" width="28" height="2" rx="1" fill="currentColor" />
          <rect x="0" y="9" width="20" height="2" rx="1" fill="currentColor" />
          <rect x="0" y="16" width="28" height="2" rx="1" fill="currentColor" />
        </svg>
      </button>
    </div>

    <!-- Mobile menu - slides down below header -->
    <transition name="slide-down">
      <div v-if="menuOpen" class="mobile-nav">
        <div class="mobile-nav__inner container">
          <nav class="mobile-nav__list">
            <router-link
              v-for="link in navLinks"
              :key="link.label"
              :to="link.to"
              class="mobile-nav__link"
              @click="menuOpen = false"
            >
              {{ link.label }}
            </router-link>
          </nav>

          <div class="mobile-nav__actions">
            <router-link to="/login" class="mobile-nav__login" @click="menuOpen = false">Login</router-link>
            <router-link to="/apply" class="mobile-nav__apply" @click="menuOpen = false">Apply as Farmer</router-link>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>
