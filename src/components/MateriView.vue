<script setup>
defineProps({
  chapters: {
    type: Array,
    required: true,
  },
  progress: {
    type: Object,
    required: true,
  },
  selectedChapterId: {
    type: Number,
    required: true,
  },
  currentChapter: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select-chapter', 'toggle-read', 'open-quiz'])
</script>

<template>
  <!-- ==================== TAB 2: MATERI BELAJAR ==================== -->
  <section class="space-y-6">
    <!-- Selector Bab Horizontal -->
    <div class="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2 overflow-x-auto">
      <button
        v-for="bab in chapters"
        :key="bab.id"
        @click="emit('select-chapter', bab.id)"
        :class="selectedChapterId === bab.id ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'"
        class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2"
      >
        <span>Bab {{ bab.id }}: {{ bab.shortTitle }}</span>
        <span v-if="progress[bab.id].read" class="text-emerald-400 font-bold">✓</span>
      </button>
    </div>

    <!-- Konten Materi Bab Terpilih -->
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <!-- Header Bab -->
      <div class="bg-navy-900 text-white p-6 sm:p-8 relative overflow-hidden">
        <div class="absolute right-6 top-4 text-7xl font-bold text-white/10 select-none">{{ currentChapter.symbol }}</div>
        <div class="relative z-10">
          <div class="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
            BAB {{ currentChapter.id }} • MATERI PEMBELAJARAN
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">{{ currentChapter.title }}</h2>
          <p class="text-navy-100 text-sm sm:text-base max-w-3xl">{{ currentChapter.shortDesc }}</p>
        </div>
      </div>

      <div class="p-6 sm:p-8 space-y-8">
        <!-- Sub-bagian Konsep -->
        <div v-for="(sec, idx) in currentChapter.sections" :key="idx" class="space-y-3">
          <h3 class="text-lg sm:text-xl font-bold text-navy-900 flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-lg bg-navy-100 text-navy-900 text-sm font-extrabold flex items-center justify-center shrink-0">
              {{ idx + 1 }}
            </span>
            {{ sec.heading }}
          </h3>
          <p class="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
            {{ sec.content }}
          </p>
          <ul v-if="sec.points && sec.points.length" class="space-y-2 pl-2">
            <li v-for="(pt, pIdx) in sec.points" :key="pIdx" class="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
              <span class="text-navy-900 font-bold mt-0.5">▪</span>
              <span>{{ pt }}</span>
            </li>
          </ul>
        </div>

        <!-- Kotak Highlight Rumus Penting (Navy Blue Box) -->
        <div class="rounded-2xl bg-navy-900 text-white p-6 sm:p-7 shadow-md border border-navy-800">
          <div class="flex items-center gap-2.5 mb-4 pb-3 border-b border-navy-700">
            <span class="text-xl">📐</span>
            <h3 class="text-lg font-bold tracking-wide">Kotak Rumus & Konsep Kunci</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="(formula, fIdx) in currentChapter.formulas"
              :key="fIdx"
              class="bg-navy-950/70 border border-navy-700/80 rounded-xl p-4"
            >
              <div class="text-xs font-semibold uppercase tracking-wider text-navy-200 mb-1.5">
                {{ formula.label }}
              </div>
              <div class="text-base sm:text-lg font-bold text-white font-mono tracking-tight">
                {{ formula.expr }}
              </div>
              <div v-if="formula.note" class="text-xs text-navy-300 mt-1.5">
                {{ formula.note }}
              </div>
            </div>
          </div>
        </div>

        <!-- Contoh Soal & Langkah Penyelesaian -->
        <div class="space-y-4">
          <h3 class="text-lg sm:text-xl font-bold text-navy-900 flex items-center gap-2">
            <span>💡</span> Contoh Soal & Pembahasan
          </h3>
          <div class="grid grid-cols-1 gap-4">
            <div
              v-for="(ex, eIdx) in currentChapter.examples"
              :key="eIdx"
              class="rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-3"
            >
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-navy-100 text-navy-900">
                  Contoh {{ eIdx + 1 }}
                </span>
              </div>
              <p class="font-semibold text-slate-900 text-sm sm:text-base leading-relaxed">
                {{ ex.question }}
              </p>
              <div class="bg-white rounded-xl p-4 border border-slate-200/80 space-y-1.5">
                <div class="text-xs font-bold text-navy-800 uppercase tracking-wider">Langkah Penyelesaian:</div>
                <p class="text-sm text-slate-700 whitespace-pre-line leading-relaxed font-medium">
                  {{ ex.solution }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer Aksi Materi -->
        <div class="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            @click="emit('toggle-read', currentChapter.id)"
            :class="progress[currentChapter.id].read
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-navy-900 hover:bg-navy-800 text-white'"
            class="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span v-if="progress[currentChapter.id].read">✓ Selesai Membaca (Klik untuk Batal)</span>
            <span v-else>📌 Tandai Selesai Membaca</span>
          </button>

          <button
            @click="emit('open-quiz', currentChapter.id)"
            class="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-900 border border-navy-200 font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            Lanjut ke 20 Soal Latihan Bab {{ currentChapter.id }} →
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

