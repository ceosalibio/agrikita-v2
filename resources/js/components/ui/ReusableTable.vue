<template>
    <div class="reusable-table">
        <table class="reusable-table__table">
        <thead>
            <tr>
            <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="row in rows" :key="row.id">
            <td v-for="col in columns" :key="col.key">{{ row[col.key] }}</td>
            </tr>
        </tbody>
        </table>
    </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  columns: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.reusable-table {
  width: 100%;
  overflow-x: auto;
}

.reusable-table__table {
  width: 100%;
  border-collapse: collapse;
}

.reusable-table__table th,
.reusable-table__table td {
  padding: 8px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}
</style>