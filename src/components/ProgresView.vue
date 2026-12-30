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
  confirmResetAll: {
    type: Boolean,
    required: true,
  },
  overallProgressPercent: {
    type: Number,
    required: true,
  },
  readCount: {
    type: Number,
    required: true,
  },
  attemptedQuizCount: {
    type: Number,
    required: true,
  },
  averageQuizScore: {
    type: [Number, String],
    required: true,
  },
  masteredChaptersCount: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['set-confirm-reset-all', 'reset-all-progress', 'open-materi', 'open-quiz'])
</script>

<template>
  <!-- ==================== TAB 4: PROGRES BELAJAR ==================== -->
  <section class="space-y-6">
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h2 class="text-2xl font-extrabold text-navy-900">Progres Belajar Matematika Kelas 9</h2>
          <p class="text-sm text-slate-500 mt-1">Data tersimpan otomatis di perangkatmu menggunakan penyimpanan lokal browser.</p>
        </div>

        <!-- Tombol Reset Progres dengan Konfirmasi Inline -->
        <div>
          <div v-if="!confirmResetAll">
            <button
              @click="emit('set-confirm-reset-all', true)"
              class="px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs sm:text-sm transition-all"
            >
              🗑️ Reset Semua Progres
            </button>
          </div>
          <div v-else class="flex items-center gap-2 bg-rose-50 border border-rose-200 p-2 rounded-xl">
            <span class="text-xs font-semibold text-rose-800 px-2">Hapus semua progres?</span>
            <button @click="emit('reset-all-progress')" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700">
              Ya, Reset
            </button>
            <button @click="emit('set-confirm-reset-all', false)" class="px-3 py-1.5 rounded-lg bg-white text-slate-700 border border-slate-300 text-xs font-semibold">
              Batal
            </button>
          </div>
        </div>
      </div>

      <!-- 3 Kartu Statistik Utama -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <div class="p-5 rounded-2xl bg-navy-900 text-white">
          <div class="text-xs font-semibold uppercase tracking-wider text-navy-200">Progres Keseluruhan</div>
          <div class="text-3xl font-black mt-1">{{ overallProgressPercent }}%</div>
          <div class="w-full bg-navy-950 rounded-full h-2 mt-3 overflow-hidden">
            <div class="bg-white h-2 rounded-full transition-all duration-500" :style="{ width: overallProgressPercent + '%' }"></div>
          </div>
          <div class="text-xs text-navy-200 mt-2">{{ readCount }}/5 materi dibaca • {{ attemptedQuizCount }}/5 kuis dikerjakan</div>
        </div>

        <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500">Rata-Rata Skor Kuis</div>
          <div class="text-3xl font-black text-navy-900 mt-1">{{ averageQuizScore }}</div>
          <div class="text-xs text-slate-500 mt-2">Dihitung dari bab yang sudah dikerjakan</div>
        </div>

        <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500">Bab Tuntas (Baca + Skor ≥ 75)</div>
          <div class="text-3xl font-black text-emerald-700 mt-1">{{ masteredChaptersCount }} / 5</div>
          <div class="text-xs text-slate-500 mt-2">Target kelulusan kompetensi kelas 9</div>
        </div>
      </div>

      <!-- Rincian Per Bab -->
      <div class="space-y-3">
        <h3 class="text-base font-bold text-navy-900 mb-2">Rincian Capaian Per Bab</h3>
        <div
          v-for="bab in chapters"
          :key="bab.id"
          class="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white hover:border-navy-200 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div class="flex items-start sm:items-center gap-3.5">
            <div class="w-11 h-11 rounded-xl bg-navy-900 text-white font-bold flex items-center justify-center shrink-0">
              {{ bab.id }}
            </div>
            <div>
              <h4 class="font-bold text-navy-900 text-sm sm:text-base">{{ bab.title }}</h4>
              <div class="flex flex-wrap items-center gap-2 mt-1.5">
                <span
                  :class="progress[bab.id].read
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200'"
                  class="px-2.5 py-0.5 rounded-full border text-xs font-semibold"
                >
                  {{ progress[bab.id].read ? '✓ Materi Selesai Dibaca' : '• Materi Belum Selesai' }}
                </span>
                <span
                  :class="progress[bab.id].bestScore !== null
                    ? 'bg-navy-50 text-navy-900 border-navy-200'
                    : 'bg-slate-100 text-slate-500 border-slate-200'"
                  class="px-2.5 py-0.5 rounded-full border text-xs font-semibold"
                >
                  {{ progress[bab.id].bestScore !== null ? `Skor Tertinggi: ${progress[bab.id].bestScore} / 100` : 'Belum Latihan' }}
                </span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <button
              @click="emit('open-materi', bab.id)"
              class="px-3.5 py-2 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-900 text-xs font-bold transition-colors"
            >
              📘 Materi
            </button>
            <button
              @click="emit('open-quiz', bab.id)"
              class="px-3.5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition-colors"
            >
              ✍️ {{ progress[bab.id].bestScore !== null ? 'Ulangi Latihan' : 'Mulai Latihan' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

