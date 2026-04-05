<template>
  <div>
    <header class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-7">
      <div>
        <h1 class="text-2xl font-bold text-[var(--text)] m-0">Sales Tracking</h1>
        <p class="text-sm text-[var(--text-muted)] m-0 mt-1">Track weekly sales values and current processing status</p>
      </div>
      <ThemeToggle />
    </header>

    <div class="overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Period</th>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Sales Value</th>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sale in farmerSalesData" :key="sale.week">
            <td class="px-3.5 py-3 border-b border-[var(--border)]">{{ sale.week }}</td>
            <td class="px-3.5 py-3 border-b border-[var(--border)]">{{ sale.value }}</td>
            <td class="px-3.5 py-3 border-b border-[var(--border)]"><span class="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--accent-dim)] text-[var(--text)]">{{ sale.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { farmerSalesData } from '../../../data/siteContent'
import ThemeToggle from '../../../components/dashboard/ThemeToggle.vue'
</script>
