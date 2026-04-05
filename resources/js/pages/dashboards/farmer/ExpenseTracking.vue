<template>
  <div>
    <header class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-7">
      <div>
        <h1 class="text-2xl font-bold text-[var(--text)] m-0">Expense Tracking</h1>
        <p class="text-sm text-[var(--text-muted)] m-0 mt-1">Monitor spending records for feed, medicine, and operations</p>
      </div>
      <ThemeToggle />
    </header>

    <div class="overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Expense Item</th>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Amount</th>
            <th class="px-3.5 py-3 border-b border-[var(--border)] text-left bg-[var(--accent-dim)] text-[var(--text)] font-bold">Note</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="expense in farmerExpenseData" :key="expense.item">
            <td class="px-3.5 py-3 border-b border-[var(--border)]">{{ expense.item }}</td>
            <td class="px-3.5 py-3 border-b border-[var(--border)]">{{ expense.amount }}</td>
            <td class="px-3.5 py-3 border-b border-[var(--border)]">{{ expense.note }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { farmerExpenseData } from '../../../data/siteContent'
import ThemeToggle from '../../../components/dashboard/ThemeToggle.vue'
</script>
