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
  overallProgressPercent: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['change-tab', 'open-materi', 'open-quiz'])
</script>

<template>
  <!-- ==================== TAB 1: BERANDA / PILIH BAB ==================== -->
  <section class="space-y-8">
    <!-- Hero Banner -->
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-center">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-navy-100 text-navy-900 text-xs font-bold w-fit mb-4">
            <span>Σ • π • ∞ • √Δ</span>
            <span>KURIKULUM MATEMATIKA KELAS 9</span>
          </div>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight mb-3">
            Kuasai Matematika Kelas 9 dengan <span class="font-jp text-navy-800">Suugaku Saikou</span>
          </h1>
          <p class="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
            Platform pembelajaran interaktif terstruktur dengan ringkasan konsep mendalam, kotak rumus eksklusif, serta <strong>100 soal latihan pilihan ganda</strong> (20 soal per bab) yang dilengkapi tantangan <strong>HOTS</strong> dan pembahasan lengkap.
          </p>
          <div class="flex flex-wrap gap-3">
            <button
              @click="emit('open-materi', 1)"
              class="px-5 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm shadow-sm transition-all"
            >
              Mulai Belajar Bab 1 →
            </button>
            <button
              @click="emit('change-tab', 'progres')"
              class="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-navy-900 border border-slate-300 font-semibold text-sm transition-all"
            >
              Lihat Progres Belajar ({{ overallProgressPercent }}%)
            </button>
          </div>
        </div>

        <!-- Kartu Logo Identitas Visual -->
        <div class="lg:col-span-4 bg-slate-50/80 border-t lg:border-t-0 lg:border-l border-slate-200 p-8 flex flex-col items-center justify-center text-center">
          <div class="w-40 h-32 mb-3">
            <svg viewBox="0 0 240 190" class="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Monogram SS Ganda Tajam -->
              <path d="M115 20H72C46 20 30 35 30 57C30 79 47 90 72 99L91 106C106 112 112 118 112 131C112 144 100 153 80 153H34L22 173H84C115 173 135 156 135 130C135 106 119 94 91 84L72 77C57 71 51 65 51 55C51 43 61 36 78 36H106L115 20Z" fill="#0F2C59" />
              <path d="M107 26H74C52 26 39 38 39 56C39 73 53 82 74 90L93 97C111 104 119 112 119 130C119 148 104 159 81 159H31" stroke="white" stroke-width="3.5" stroke-linecap="round" />

              <path d="M214 20H171C145 20 129 35 129 57C129 79 146 90 171 99L190 106C205 112 211 118 211 131C211 144 199 153 179 153H133L121 173H183C214 173 234 156 234 130C234 106 218 94 190 84L171 77C156 71 150 65 150 55C150 43 160 36 177 36H205L214 20Z" fill="#0F2C59" />
              <path d="M206 26H173C151 26 138 38 138 56C138 73 152 82 173 90L192 97C210 104 218 112 218 130C218 148 203 159 180 159H130" stroke="white" stroke-width="3.5" stroke-linecap="round" />

              <!-- 4 Simbol Matematika pada Celah -->
              <text x="72" y="65" fill="#0F2C59" font-size="26" font-weight="800" font-family="serif">Σ</text>
              <text x="166" y="63" fill="#0F2C59" font-size="28" font-weight="800" font-family="serif">∞</text>
              <text x="45" y="138" fill="#0F2C59" font-size="27" font-weight="800" font-family="serif">π</text>
              <text x="142" y="138" fill="#0F2C59" font-size="23" font-weight="800" font-family="serif">√Δ</text>
            </svg>
          </div>
          <div class="font-jp font-black text-3xl text-navy-900 tracking-wide">数学最高</div>
          <div class="font-jp font-bold text-lg text-navy-800 mt-0.5">(九年生)</div>
          <div class="text-xs text-slate-500 mt-2 font-medium">Precision • Logic • Mastery</div>
        </div>
      </div>
    </div>

    <!-- Daftar 5 Bab Pembelajaran -->
    <div>
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <h2 class="text-xl font-bold text-navy-900">Pilih Bab Pembelajaran</h2>
          <p class="text-sm text-slate-500">Pelajari materi terlebih dahulu, lalu uji pemahamanmu dengan 20 soal latihan.</p>
        </div>
        <div class="text-xs font-semibold text-navy-800 bg-navy-50 px-3 py-1.5 rounded-xl border border-navy-100 w-fit">
          Total Bank Soal: 100 Soal Pilihan Ganda
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="bab in chapters"
          :key="bab.id"
          class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-navy-300 transition-all flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="px-3 py-1 rounded-lg bg-navy-900 text-white text-xs font-bold tracking-wide">
                BAB {{ bab.id }}
              </span>
              <div class="flex items-center gap-1.5">
                <span
                  v-if="progress[bab.id].read"
                  class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold"
                >
                  ✓ Materi Dibaca
                </span>
                <span
                  v-if="progress[bab.id].bestScore !== null"
                  class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold"
                >
                  Skor: {{ progress[bab.id].bestScore }}
                </span>
              </div>
            </div>

            <div class="flex items-start gap-3 mb-3">
              <div class="w-10 h-10 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center font-bold text-lg shrink-0 border border-navy-100">
                {{ bab.symbol }}
              </div>
              <h3 class="text-lg font-bold text-navy-900 leading-snug">{{ bab.title }}</h3>
            </div>

            <p class="text-sm text-slate-600 leading-relaxed mb-5">
              {{ bab.shortDesc }}
            </p>
          </div>

          <div class="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <button
              @click="emit('open-materi', bab.id)"
              class="px-3 py-2.5 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-900 font-semibold text-xs sm:text-sm transition-colors text-center"
            >
              📘 Simak Materi
            </button>
            <button
              @click="emit('open-quiz', bab.id)"
              class="px-3 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs sm:text-sm transition-colors text-center"
            >
              ✍️ Latihan (20)
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

