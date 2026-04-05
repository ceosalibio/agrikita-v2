<template>
  <div>
    <header class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-7">
      <div>
        <h1 class="text-2xl font-bold text-[var(--text)] m-0">Dashboard Overview</h1>
      </div>
      <ThemeToggle />
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      <AdminStatCard
        v-for="stat in farmerOverviewStats"
        :key="stat.key"
        :stat="stat"
      />
    </div>
  </div>
</template>

<script setup>
import AdminStatCard from '../../../components/dashboard/AdminStatCard.vue'
import ThemeToggle from '../../../components/dashboard/ThemeToggle.vue'
import { farmerOverviewStats } from '../../../data/siteContent'
</script>
