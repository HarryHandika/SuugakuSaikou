<script setup>
defineProps({
  activeTab: {
    type: String,
    required: true,
  },
  overallProgressPercent: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['change-tab'])
</script>

<template>
  <!-- Header / Navbar Utama -->
  <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
        <!-- Brand Logo SS + 数学最高 (九年生) -->
        <div @click="emit('change-tab', 'home')" class="flex items-center gap-3 cursor-pointer group">
          <div class="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center shadow-md group-hover:bg-navy-800 transition-colors shrink-0 p-1.5">
            <!-- Monogram SS dengan simbol Σ, ∞, π, √Δ sesuai referensi -->
            <svg viewBox="0 0 120 100" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Huruf S Kiri -->
              <path d="M56 14H34C21.85 14 14 21.5 14 32C14 42.5 22 47.5 34 52L43 55.5C50 58.2 53 61.5 53 67.5C53 74 47.5 78 38 78H16L10 88H40C54.5 88 64 80 64 67.5C64 56 56.5 50.5 43.5 45.5L34.5 42C27.5 39.2 24.5 36.2 24.5 31.2C24.5 25.8 29 22.5 37 22.5H51L56 14Z" fill="white" />
              <!-- Huruf S Kanan -->
              <path d="M106 14H84C71.85 14 64 21.5 64 32C64 42.5 72 47.5 84 52L93 55.5C100 58.2 103 61.5 103 67.5C103 74 97.5 78 88 78H66L60 88H90C104.5 88 114 80 114 67.5C114 56 106.5 50.5 93.5 45.5L84.5 42C77.5 39.2 74.5 36.2 74.5 31.2C74.5 25.8 79 22.5 87 22.5H101L106 14Z" fill="white" />
              <!-- Simbol Matematika Mikro -->
              <text x="34" y="34" fill="#9FB3C8" font-size="13" font-weight="bold" font-family="serif">Σ</text>
              <text x="82" y="33" fill="#9FB3C8" font-size="14" font-weight="bold" font-family="serif">∞</text>
              <text x="20" y="72" fill="#9FB3C8" font-size="13" font-weight="bold" font-family="serif">π</text>
              <text x="68" y="72" fill="#9FB3C8" font-size="11" font-weight="bold" font-family="serif">√Δ</text>
            </svg>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-jp font-black text-lg sm:text-xl tracking-tight text-navy-900">数学最高</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-navy-100 text-navy-900 font-jp">九年生</span>
            </div>
            <p class="text-xs font-medium text-slate-500">Suugaku Saikou • Matematika Kelas 9</p>
          </div>
        </div>

        <!-- Menu Navigasi Utama -->
        <nav class="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 md:pb-0">
          <button
            @click="emit('change-tab', 'home')"
            :class="activeTab === 'home' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'"
            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5"
          >
            <span>🏛️</span> Beranda
          </button>
          <button
            @click="emit('change-tab', 'materi')"
            :class="activeTab === 'materi' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'"
            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5"
          >
            <span>📘</span> Materi Belajar
          </button>
          <button
            @click="emit('change-tab', 'latihan')"
            :class="activeTab === 'latihan' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'"
            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5"
          >
            <span>✍️</span> Latihan Soal
          </button>
          <button
            @click="emit('change-tab', 'progres')"
            :class="activeTab === 'progres' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'"
            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5"
          >
            <span>📊</span> Progres
            <span class="ml-1 px-1.5 py-0.5 text-[10px] rounded-full" :class="activeTab === 'progres' ? 'bg-white text-navy-900' : 'bg-navy-100 text-navy-900'">
              {{ overallProgressPercent }}%
            </span>
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>

