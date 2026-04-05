<template>
  <div>
    <header class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-7">
      <div>
        <h1 class="text-2xl font-bold text-[var(--text)] m-0">Animal Management</h1>
        <p class="text-sm text-[var(--text-muted)] m-0 mt-1">Manage and monitor all registered animals in the system</p>
      </div>
      <ThemeToggle />
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
      <article class="border border-[var(--border)] rounded-xl bg-[var(--bg-card)] p-4 shadow-sm transition-all hover:shadow-md">
        <h3 class="text-lg font-semibold m-0 mb-1.5 text-[var(--text)]">Native Pig</h3>
        <p class="text-sm text-[var(--text-muted)] font-bold m-0">0 registered</p>
      </article>
      <article class="border border-[var(--border)] rounded-xl bg-[var(--bg-card)] p-4 shadow-sm transition-all hover:shadow-md">
        <h3 class="text-lg font-semibold m-0 mb-1.5 text-[var(--text)]">Fattener Pig</h3>
        <p class="text-sm text-[var(--text-muted)] font-bold m-0">0 registered</p>
      </article>
      <article class="border border-[var(--border)] rounded-xl bg-[var(--bg-card)] p-4 shadow-sm transition-all hover:shadow-md">
        <h3 class="text-lg font-semibold m-0 mb-1.5 text-[var(--text)]">Broiler Chicken</h3>
        <p class="text-sm text-[var(--text-muted)] font-bold m-0">0 registered</p>
      </article>
    </div>

    <div class="bg-[var(--accent-dim)] border border-[var(--border)] rounded-lg p-4 text-center">
      <p class="text-sm text-[var(--text-muted)] m-0">Connect this view to your API when backend modules are ready.</p>
    </div>
  </div>
</template>

<script setup>
import ThemeToggle from '../../../components/dashboard/ThemeToggle.vue'
// Animal management logic will go here when backend is ready
</script>
