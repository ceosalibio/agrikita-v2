<template>
  <div class="dashboard" :class="themeClass">

    <!-- Header -->
    <header class="dashboard__header">
      <div class="dashboard__header-left">
        <span class="dashboard__label">Admin Panel</span>
        <h1 class="dashboard__title">Dashboard Overview</h1>
      </div>
      <div class="dashboard__header-right">
        <span class="dashboard__date">{{ currentDate }}</span>
        <!-- Theme Toggle -->
        <button class="theme-toggle" @click="toggleTheme()" :title="isDark ? 'Switch to Light' : 'Switch to Dark'">
          <span class="theme-toggle__track">
            <span class="theme-toggle__thumb">
              <span class="theme-toggle__icon">{{ isDark ? '🌙' : '☀️' }}</span>
            </span>
          </span>
          <span class="theme-toggle__label">{{ isDark ? 'Dark' : 'Light' }}</span>
        </button>
      </div>
    </header>

    <!-- Filters -->
    <div class="dashboard__filters">
      <div class="filter-group">
        <label class="filter-label">Farmer</label>
        <select v-model="selectedFarmer" class="filter-select">
          <option value="all">All Farmers</option>
          <option v-for="farmer in farmers" :key="farmer.id" :value="farmer.id">
            {{ farmer.name }}
          </option>
        </select>
      </div>
      <div class="filter-group">
        <label class="filter-label">Month</label>
        <select v-model="selectedMonth" class="filter-select">
          <option value="all">All Months</option>
          <option v-for="(month, idx) in months" :key="idx" :value="idx + 1">
            {{ month }}
          </option>
        </select>
      </div>
      <div class="filter-group">
        <label class="filter-label">Year</label>
        <select v-model="selectedYear" class="filter-select">
          <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
        </select>
      </div>
      <button class="filter-reset" @click="resetFilters">↺ Reset</button>
    </div>

    <!-- Stat Cards -->
    <div class="dashboard__stats">
      <div
        v-for="stat in computedStats"
        :key="stat.key"
        class="stat-card"
        :class="`stat-card--${stat.color}`"
      >
        <div class="stat-card__icon">{{ stat.icon }}</div>
        <div class="stat-card__body">
          <span class="stat-card__label">{{ stat.label }}</span>
          <span class="stat-card__value">{{ stat.raw ? stat.value : formatCurrency(stat.value) }}</span>
          <span class="stat-card__change" :class="stat.change >= 0 ? 'positive' : 'negative'">
            {{ stat.change >= 0 ? '▲' : '▼' }} {{ Math.abs(stat.change) }}%
          </span>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="dashboard__charts">

      <!-- Pie Chart -->
      <div class="chart-card">
        <h2 class="chart-card__title">Sales Breakdown</h2>
        <p class="chart-card__subtitle">Revenue · Profit · Expenses</p>
        <div class="pie-wrapper">
          <svg viewBox="0 0 200 200" class="pie-svg">
            <circle cx="100" cy="100" r="80" :fill="isDark ? '#0d1f14' : '#e8f5e9'" />
            <path
              v-for="(slice, i) in pieSlices"
              :key="i"
              :d="slice.d"
              :fill="slice.color"
              @mouseenter="hoveredSlice = i"
              @mouseleave="hoveredSlice = null"
              :opacity="hoveredSlice === null || hoveredSlice === i ? 1 : 0.45"
              :style="hoveredSlice === i
                ? 'transform: scale(1.05); transform-origin: 100px 100px; transition: all 0.2s;'
                : 'transform: scale(1); transform-origin: 100px 100px; transition: all 0.2s;'"
            />
            <circle cx="100" cy="100" r="46" :fill="isDark ? '#0d1f14' : '#e8f5e9'" />
            <text x="100" y="96" text-anchor="middle" :fill="isDark ? '#d1fae5' : '#14532d'" font-size="11" font-weight="700">
              {{ hoveredSlice !== null ? pieSlices[hoveredSlice].label : 'Total' }}
            </text>
            <text x="100" y="112" text-anchor="middle" :fill="isDark ? '#6ee7b7' : '#166534'" font-size="8.5">
              {{ hoveredSlice !== null ? formatCurrency(pieSlices[hoveredSlice].value) : formatCurrency(totalRevenue) }}
            </text>
          </svg>
          <div class="pie-legend">
            <div
              v-for="(slice, i) in pieSlices"
              :key="i"
              class="pie-legend__item"
              @mouseenter="hoveredSlice = i"
              @mouseleave="hoveredSlice = null"
            >
              <span class="pie-legend__dot" :style="{ background: slice.color }"></span>
              <span class="pie-legend__label">{{ slice.label }}</span>
              <span class="pie-legend__pct">{{ slice.pct }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bar Chart -->
      <div class="chart-card">
        <h2 class="chart-card__title">Expenses per Month</h2>
        <p class="chart-card__subtitle">{{ selectedYear }} · {{ selectedFarmerName }}</p>
        <div class="bar-chart">
          <div class="bar-chart__y-axis">
            <span v-for="tick in yAxisTicks" :key="tick" class="bar-chart__y-tick">
              {{ formatShort(tick) }}
            </span>
          </div>
          <div class="bar-chart__bars">
            <div
              v-for="(bar, i) in barData"
              :key="i"
              class="bar-chart__col"
              @mouseenter="hoveredBar = i"
              @mouseleave="hoveredBar = null"
            >
              <div class="bar-chart__tooltip" v-if="hoveredBar === i">
                {{ formatCurrency(bar.value) }}
              </div>
              <div
                class="bar-chart__bar"
                :style="{
                  height: barHeight(bar.value) + '%',
                  background: hoveredBar === i
                    ? 'linear-gradient(to top, #f59e0b, #fcd34d)'
                    : isDark
                      ? 'linear-gradient(to top, #166534, #4ade80)'
                      : 'linear-gradient(to top, #16a34a, #86efac)'
                }"
              ></div>
              <span class="bar-chart__label">{{ bar.label }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../../../composables/useTheme'

// ── Theme ──────────────────────────────────────────────────────────────────────
const { isDark, themeClass, toggleTheme } = useTheme()

// ── Mock Data ──────────────────────────────────────────────────────────────────
const farmers = [
  { id: 1, name: 'Juan dela Cruz' },
  { id: 2, name: 'Maria Santos' },
  { id: 3, name: 'Pedro Reyes' },
]

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const currentYear = new Date().getFullYear()
const years = [currentYear - 2, currentYear - 1, currentYear]

const rawData = {
  1: {
    2023: [12000,9800,11500,13200,10800,14500,12800,11200,13600,15000,12400,16800],
    2024: [13500,11200,12800,14500,12000,15800,14200,12500,15000,16500,13800,18000],
    2025: [14800,12500,14000,15800,13200,17000,15500,13800,16200,17800,15000,19500],
  },
  2: {
    2023: [9500,8200,10000,11200,9800,12000,10500,9200,11500,12800,10200,14000],
    2024: [10800,9500,11200,12500,11000,13500,11800,10500,12800,14000,11500,15500],
    2025: [12000,10800,12500,14000,12200,15000,13200,11800,14200,15500,12800,17000],
  },
  3: {
    2023: [8000,7200,8800,9500,8500,10500,9200,8000,10000,11200,9000,12500],
    2024: [9200,8500,9800,10800,9500,11800,10500,9200,11200,12500,10200,14000],
    2025: [10500,9800,11000,12200,10800,13200,11800,10500,12500,14000,11500,15500],
  },
}

// ── Filters ────────────────────────────────────────────────────────────────────
const selectedFarmer = ref('all')
const selectedMonth  = ref('all')
const selectedYear   = ref(currentYear)

function resetFilters() {
  selectedFarmer.value = 'all'
  selectedMonth.value  = 'all'
  selectedYear.value   = currentYear
}

const selectedFarmerName = computed(() =>
  selectedFarmer.value === 'all'
    ? 'All Farmers'
    : farmers.find(f => f.id === selectedFarmer.value)?.name ?? ''
)

const currentDate = computed(() =>
  new Date().toLocaleDateString('en-PH', { weekday:'long', year:'numeric', month:'long', day:'numeric' })
)

// ── Data Derivation ────────────────────────────────────────────────────────────
function getMonthlyExpenses(farmerId, year) {
  return rawData[farmerId]?.[year] ?? Array(12).fill(0)
}
function allFarmersMonthly(year) {
  return months.map((_, i) => farmers.reduce((s, f) => s + (rawData[f.id]?.[year]?.[i] ?? 0), 0))
}

const monthlyExpenses = computed(() =>
  selectedFarmer.value === 'all'
    ? allFarmersMonthly(selectedYear.value)
    : getMonthlyExpenses(selectedFarmer.value, selectedYear.value)
)

const filteredExpenses = computed(() => {
  if (selectedMonth.value === 'all') return monthlyExpenses.value
  const idx = selectedMonth.value - 1
  return monthlyExpenses.value.map((v, i) => (i === idx ? v : 0))
})

const totalExpenses = computed(() => filteredExpenses.value.reduce((s, v) => s + v, 0))
const totalRevenue  = computed(() => Math.round(totalExpenses.value * 1.6))
const totalProfit   = computed(() => totalRevenue.value - totalExpenses.value)

// ── Stat Cards ────────────────────────────────────────────────────────────────
const computedStats = computed(() => [
  { key:'sales',    label:'Total Sales',    value: totalRevenue.value,  change: 8.2,  color:'green',  icon:'💰' },
  { key:'profit',   label:'Net Profit',     value: totalProfit.value,   change: 5.1,  color:'teal',   icon:'📈' },
  { key:'expenses', label:'Total Expenses', value: totalExpenses.value, change: -2.4, color:'amber',  icon:'📊' },
  { key:'farmers',  label:'Active Farmers', value: farmers.length,      change: 0,    color:'sage',   icon:'🌾', raw: true },
])

// ── Pie Chart ─────────────────────────────────────────────────────────────────
const hoveredSlice = ref(null)

const pieSlices = computed(() => {
  const total = totalRevenue.value + totalProfit.value + totalExpenses.value
  const items = [
    { label:'Sales',    value: totalRevenue.value,  color: '#16a34a' },
    { label:'Profit',   value: totalProfit.value,   color: '#0d9488' },
    { label:'Expenses', value: totalExpenses.value, color: '#f59e0b' },
  ]
  let startAngle = -Math.PI / 2
  return items.map(item => {
    const pct      = total ? item.value / total : 0
    const angle    = pct * 2 * Math.PI
    const endAngle = startAngle + angle
    const x1 = 100 + 80 * Math.cos(startAngle)
    const y1 = 100 + 80 * Math.sin(startAngle)
    const x2 = 100 + 80 * Math.cos(endAngle)
    const y2 = 100 + 80 * Math.sin(endAngle)
    const large = angle > Math.PI ? 1 : 0
    const d = `M100,100 L${x1},${y1} A80,80 0 ${large},1 ${x2},${y2} Z`
    startAngle = endAngle
    return { ...item, d, pct: Math.round(pct * 100) }
  })
})

// ── Bar Chart ─────────────────────────────────────────────────────────────────
const hoveredBar = ref(null)

const barData = computed(() =>
  months.map((label, i) => ({ label, value: filteredExpenses.value[i] }))
)
const maxBar = computed(() => Math.max(...barData.value.map(b => b.value), 1))
const yAxisTicks = computed(() => {
  const max  = maxBar.value
  const step = Math.ceil(max / 4 / 1000) * 1000 || 1000
  return [step * 4, step * 3, step * 2, step, 0]
})
function barHeight(value) {
  return Math.max((value / maxBar.value) * 100, value > 0 ? 4 : 0)
}

// ── Formatters ────────────────────────────────────────────────────────────────
function formatCurrency(v) {
  if (typeof v !== 'number') return v
  return '₱' + v.toLocaleString('en-PH')
}
function formatShort(v) {
  return v >= 1000 ? '₱' + (v / 1000).toFixed(0) + 'k' : '₱' + v
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ══════════════════════════════════════
   THEME TOKENS
══════════════════════════════════════ */
.theme-dark {
  --bg:         #0a1a0e;
  --bg-card:    #112318;
  --bg-input:   #0a1a0e;
  --border:     #1e3d28;
  --text:       #d1fae5;
  --text-muted: #4d7a5a;
  --accent:     #4ade80;
  --accent-dim: #166534;
  --shadow:     rgba(0,0,0,0.5);
  --hover-bg:   #0d1f14;
  --tip-bg:     #0a1a0e;
}
.theme-light {
  --bg:         #f0fdf4;
  --bg-card:    #ffffff;
  --bg-input:   #f0fdf4;
  --border:     #bbf7d0;
  --text:       #14532d;
  --text-muted: #4d7a5a;
  --accent:     #16a34a;
  --accent-dim: #dcfce7;
  --shadow:     rgba(0,80,40,0.08);
  --hover-bg:   #dcfce7;
  --tip-bg:     #ffffff;
}

/* ══════════════════════════════════════
   BASE
══════════════════════════════════════ */
.dashboard {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  min-height: 100vh;
  padding: 2rem;
  color: var(--text);
  transition: background 0.3s, color 0.3s;
}

/* ══════════════════════════════════════
   HEADER
══════════════════════════════════════ */
.dashboard__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.75rem;
  flex-wrap: wrap;
  gap: 1rem;
}
.dashboard__header-right {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}
.dashboard__label {
  font-family: 'Space Mono', monospace;
  font-size: 0.62rem;
  letter-spacing: 0.18em;
  color: var(--accent);
  text-transform: uppercase;
  display: block;
  margin-bottom: 0.2rem;
}
.dashboard__title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.02em;
}
.dashboard__date {
  font-size: 0.78rem;
  color: var(--text-muted);
}

/* ── Theme Toggle ── */
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.28rem 0.9rem 0.28rem 0.35rem;
  cursor: pointer;
  transition: border-color 0.2s, background 0.3s;
  color: var(--text);
}
.theme-toggle:hover { border-color: var(--accent); }

.theme-toggle__track {
  width: 34px;
  height: 18px;
  background: var(--accent-dim);
  border-radius: 999px;
  position: relative;
  display: flex;
  align-items: center;
  border: 1px solid var(--border);
  transition: background 0.3s;
  flex-shrink: 0;
}
.theme-toggle__thumb {
  position: absolute;
  width: 14px; height: 14px;
  border-radius: 50%;
  background: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s cubic-bezier(.4,0,.2,1);
}
.theme-dark  .theme-toggle__thumb { transform: translateX(17px); }
.theme-light .theme-toggle__thumb { transform: translateX(1px); }
.theme-toggle__icon  { font-size: 0.6rem; line-height: 1; }
.theme-toggle__label { font-size: 0.72rem; font-weight: 600; color: var(--text-muted); }

/* ══════════════════════════════════════
   FILTERS
══════════════════════════════════════ */
.dashboard__filters {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: flex-end;
  margin-bottom: 1.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1.2rem 1.5rem;
  box-shadow: 0 2px 12px var(--shadow);
  transition: background 0.3s, border-color 0.3s;
}
.filter-group { display: flex; flex-direction: column; gap: 0.35rem; }
.filter-label {
  font-size: 0.68rem; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: var(--text-muted);
}
.filter-select {
  background: var(--bg-input);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 0.48rem 1rem;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  cursor: pointer;
  outline: none;
  min-width: 155px;
  transition: border-color 0.2s, background 0.3s;
}
.filter-select:focus { border-color: var(--accent); }
.filter-reset {
  margin-top: auto;
  padding: 0.48rem 1.1rem;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-muted);
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem; font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.filter-reset:hover { border-color: var(--accent); color: var(--accent); }

/* ══════════════════════════════════════
   STAT CARDS
══════════════════════════════════════ */
.dashboard__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.75rem;
}
.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1.2rem 1.4rem;
  display: flex; gap: 1rem; align-items: center;
  box-shadow: 0 2px 8px var(--shadow);
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s;
}
.stat-card:hover { transform: translateY(-3px); box-shadow: 0 6px 20px var(--shadow); }
.stat-card__icon { font-size: 1.75rem; }
.stat-card__body { display: flex; flex-direction: column; gap: 0.18rem; }
.stat-card__label { font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.07em; font-weight: 700; }
.stat-card__value { font-family: 'Space Mono', monospace; font-size: 1.05rem; font-weight: 700; color: var(--text); }
.stat-card__change { font-size: 0.7rem; font-weight: 600; }
.stat-card__change.positive { color: #22c55e; }
.stat-card__change.negative { color: #f87171; }
.stat-card--green { border-left: 3px solid #16a34a; }
.stat-card--teal  { border-left: 3px solid #0d9488; }
.stat-card--amber { border-left: 3px solid #f59e0b; }
.stat-card--sage  { border-left: 3px solid #84cc16; }

/* ══════════════════════════════════════
   CHARTS
══════════════════════════════════════ */
.dashboard__charts {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 1.5rem;
}
@media (max-width: 860px) { .dashboard__charts { grid-template-columns: 1fr; } }

.chart-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 2px 12px var(--shadow);
  transition: background 0.3s, border-color 0.3s;
}
.chart-card__title { font-size: 0.95rem; font-weight: 700; color: var(--text); margin-bottom: 0.18rem; }
.chart-card__subtitle { font-size: 0.73rem; color: var(--text-muted); margin-bottom: 1.25rem; }

/* ── Pie ── */
.pie-wrapper { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
.pie-svg { width: 180px; height: 180px; filter: drop-shadow(0 4px 20px var(--shadow)); }
.pie-legend { display: flex; flex-direction: column; gap: 0.5rem; width: 100%; }
.pie-legend__item {
  display: flex; align-items: center; gap: 0.6rem;
  cursor: pointer; padding: 0.4rem 0.65rem; border-radius: 8px;
  transition: background 0.15s;
}
.pie-legend__item:hover { background: var(--hover-bg); }
.pie-legend__dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
.pie-legend__label { flex: 1; font-size: 0.8rem; color: var(--text); }
.pie-legend__pct { font-family: 'Space Mono', monospace; font-size: 0.75rem; color: var(--text-muted); }

/* ── Bar ── */
.bar-chart { display: flex; gap: 0.5rem; height: 215px; }
.bar-chart__y-axis { display: flex; flex-direction: column; justify-content: space-between; padding-bottom: 1.5rem; }
.bar-chart__y-tick { font-size: 0.62rem; color: var(--text-muted); font-family: 'Space Mono', monospace; white-space: nowrap; }
.bar-chart__bars { flex: 1; display: flex; align-items: flex-end; gap: 5px; }
.bar-chart__col {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: flex-end;
  gap: 5px; position: relative; cursor: pointer;
}
.bar-chart__tooltip {
  position: absolute; top: -30px;
  background: var(--tip-bg); border: 1px solid var(--border);
  color: var(--text); font-size: 0.62rem; padding: 3px 6px;
  border-radius: 5px; white-space: nowrap;
  font-family: 'Space Mono', monospace;
  z-index: 10; box-shadow: 0 2px 8px var(--shadow);
}
.bar-chart__bar {
  width: 100%; border-radius: 5px 5px 0 0;
  transition: height 0.4s cubic-bezier(.4,0,.2,1), background 0.25s;
  min-height: 0;
}
.bar-chart__label { font-size: 0.6rem; color: var(--text-muted); text-align: center; }

/* ══════════════════════════════════════
   MOBILE RESPONSIVE
══════════════════════════════════════ */
@media (max-width: 768px) {
  .dashboard {
    padding: 1rem;
  }

  .dashboard__header {
    flex-direction: column;
    align-items: flex-start;
  }

  .dashboard__header-right {
    width: 100%;
    justify-content: space-between;
  }

  .dashboard__title {
    font-size: 1.4rem;
  }

  .dashboard__filters {
    padding: 1rem;
    gap: 0.75rem;
  }

  .filter-group {
    width: 100%;
  }

  .filter-select {
    width: 100%;
    min-width: unset;
  }

  .filter-reset {
    width: 100%;
    margin-top: 0;
  }

  .dashboard__stats {
    grid-template-columns: 1fr;
  }

  .dashboard__charts {
    grid-template-columns: 1fr;
  }

  .pie-svg {
    width: 150px;
    height: 150px;
  }

  .bar-chart {
    height: 180px;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .dashboard__stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>