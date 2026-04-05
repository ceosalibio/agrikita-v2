<script setup>
import { ref } from 'vue'
import FarmerSidebar from '../../components/dashboard/FarmerSidebar.vue'
import { farmerSidebarItems } from '../../data/siteContent'
import { useTheme } from '../../composables/useTheme'

const { themeClass } = useTheme()
const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const closeSidebar = () => {
  isSidebarOpen.value = false
}
</script>

<template>
  <div class="min-h-screen grid grid-cols-1 lg:grid-cols-[250px_1fr] relative bg-[var(--bg)] text-[var(--text)] transition-all duration-300" :class="themeClass">
    <!-- Hamburger Menu Button -->
    <button 
      type="button" 
      class="lg:hidden fixed top-4 left-4 z-[1001] w-11 h-11 bg-gradient-to-br from-[#123a2a] to-[#0f2e22] border-0 rounded-xl cursor-pointer flex flex-col items-center justify-center gap-1.5 p-0 shadow-md"
      @click="toggleSidebar"
      aria-label="Toggle menu"
    >
      <span class="block w-5 h-[2.5px] bg-[#d7eadf] rounded-sm transition-all hover:bg-white"></span>
      <span class="block w-5 h-[2.5px] bg-[#d7eadf] rounded-sm transition-all hover:bg-white"></span>
      <span class="block w-5 h-[2.5px] bg-[#d7eadf] rounded-sm transition-all hover:bg-white"></span>
    </button>

    <FarmerSidebar 
      :items="farmerSidebarItems" 
      :is-open="isSidebarOpen"
      @close="closeSidebar"
    />

    <section class="p-5 lg:p-5 pt-20 lg:pt-5">
      <router-view />
    </section>
  </div>
</template>

<style>
.farmer-dashboard {
  background: var(--bg);
  color: var(--text);
  transition: background 0.3s, color 0.3s;
  min-height: 100vh;
}
</style>
