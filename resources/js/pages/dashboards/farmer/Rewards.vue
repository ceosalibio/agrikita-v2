<template>
  <div>
    <header class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-7">
      <div>
        <h1 class="text-2xl font-bold text-[var(--text)] m-0">Rewards Page</h1>
        <p class="text-sm text-[var(--text-muted)] m-0 mt-1">View reward points and eligibility by period</p>
      </div>
      <ThemeToggle />
    </header>

    <div class="overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Period</th>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Points</th>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Eligibility</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="reward in farmerRewardsData" :key="reward.period">
            <td class="px-3.5 py-3 border-b border-[var(--border)]">{{ reward.period }}</td>
            <td class="px-3.5 py-3 border-b border-[var(--border)]">{{ reward.points }}</td>
            <td class="px-3.5 py-3 border-b border-[var(--border)]"><span class="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--accent-dim)] text-[var(--text)]">{{ reward.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { farmerRewardsData } from '../../../data/siteContent'
import ThemeToggle from '../../../components/dashboard/ThemeToggle.vue'
</script>
