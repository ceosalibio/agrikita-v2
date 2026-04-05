<template>
  <aside 
    class="bg-gradient-to-b from-[#123a2a] to-[#0f2e22] text-[#d7eadf] px-3 py-4 flex flex-col justify-between border-r border-[rgba(196,221,210,0.2)] transition-transform duration-300 fixed top-0 left-0 h-screen w-[280px] z-[1000] lg:relative lg:h-auto lg:w-auto"
    :class="isOpen ? 'translate-x-0 shadow-[2px_0_12px_rgba(0,0,0,0.1)]' : '-translate-x-full lg:translate-x-0'"
  >
    <div>
      <div class="flex items-center justify-between mb-5">
        <router-link class="inline-flex items-center gap-2 text-2xl text-white" to="/">
          <span class="w-8 h-8 rounded-xl bg-[#3aae73] text-white grid place-items-center font-extrabold">F</span>
          <strong>Farmer Portal</strong>
        </router-link>
        
        <button 
          type="button" 
          class="lg:hidden bg-transparent border-0 text-[#d7eadf] text-3xl cursor-pointer w-8 h-8 flex items-center justify-center rounded-md transition-all hover:bg-[rgba(176,220,195,0.13)] hover:text-white"
          @click="closeSidebar"
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      <p class="m-0 mb-2 pl-2 uppercase tracking-wider font-bold text-[0.78rem] text-[#95c9ad]">Farmer Panel</p>

      <nav class="grid gap-1.5" aria-label="Farmer navigation">
        <router-link
          v-for="item in items"
          :key="item.key"
          :to="item.to"
          class="w-full border-0 bg-transparent text-inherit flex items-center gap-2.5 text-left rounded-xl px-2 py-2.5 cursor-pointer transition-all hover:bg-[rgba(176,220,195,0.13)] hover:text-[#7ff0b5]"
          :class="route.path === item.to ? 'bg-[rgba(176,220,195,0.13)] text-[#7ff0b5]' : ''"
          @click="closeSidebar"
        >
          <span class="w-5 h-5 rounded-lg bg-[rgba(91,188,136,0.2)] inline-flex items-center justify-center text-[#7ff0b5] text-xs font-extrabold" :data-icon="item.icon">
            {{ item.icon.charAt(0).toUpperCase() }}
          </span>
          <span>{{ item.label }}</span>
          <span class="ml-auto opacity-60">›</span>
        </router-link>
      </nav>
    </div>

    <button 
      type="button" 
      class="w-full border-0 bg-transparent text-inherit flex items-center gap-2.5 text-left rounded-xl px-2 py-2.5 cursor-pointer transition-all hover:bg-[rgba(176,220,195,0.13)] hover:text-[#7ff0b5]"
      @click="logout()"
    >
      <span class="w-5 h-5 rounded-lg bg-[rgba(91,188,136,0.2)] inline-flex items-center justify-center text-[#7ff0b5] text-xs font-extrabold">L</span>
      <span>Logout</span>
    </button>
  </aside>

  <!-- Overlay for mobile -->
  <div 
    v-if="isOpen" 
    class="fixed inset-0 bg-black/50 z-[999] animate-fadeIn"
    @click="closeSidebar"
  />
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth.store'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  isOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const logout = () => {
  authStore.logout()
}

const closeSidebar = () => {
  emit('close')
}
</script>
