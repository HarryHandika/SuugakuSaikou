<script setup>
import { OPTION_LETTERS } from '@/data/chapters'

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
  currentQuestion: {
    type: Object,
    required: true,
  },
  quizState: {
    type: Object,
    required: true,
  },
  answeredCount: {
    type: Number,
    required: true,
  },
  quizResult: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'switch-chapter',
  'select-answer',
  'set-question-index',
  'prev-question',
  'next-question',
  'request-submit',
  'cancel-submit',
  'submit-quiz',
  'reset-quiz',
  'open-materi',
  'change-tab',
])
</script>

<template>
  <!-- ==================== TAB 3: LATIHAN SOAL (20 SOAL PER BAB) ==================== -->
  <section class="space-y-6">
    <!-- Selector Bab Latihan -->
    <div class="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2 overflow-x-auto">
      <button
        v-for="bab in chapters"
        :key="bab.id"
        @click="emit('switch-chapter', bab.id)"
        :class="selectedChapterId === bab.id ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'"
        class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2"
      >
        <span>Bab {{ bab.id }}: {{ bab.shortTitle }}</span>
        <span
          v-if="progress[bab.id].bestScore !== null"
          class="px-1.5 py-0.5 text-[10px] rounded bg-amber-400 text-navy-950 font-bold"
        >
          {{ progress[bab.id].bestScore }}
        </span>
      </button>
    </div>

    <!-- Mode Pengerjaan Kuis Aktif -->
    <div v-if="!quizState.submitted" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Area Soal Utama -->
      <div class="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <!-- Header Soal -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-100">
            <div class="flex items-center gap-2.5">
              <span class="px-3 py-1 rounded-xl bg-navy-900 text-white text-xs sm:text-sm font-bold">
                Soal {{ quizState.currentIndex + 1 }} / 20
              </span>
              <span class="text-xs font-semibold text-slate-500">
                Bab {{ currentChapter.id }} • {{ currentChapter.shortTitle }}
              </span>
            </div>
            <span
              v-if="currentQuestion.hots"
              class="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-extrabold tracking-wide flex items-center gap-1 shadow-xs"
            >
              ★ HOTS
            </span>
          </div>

          <!-- Pertanyaan -->
          <div class="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed mb-6 whitespace-pre-line">
            {{ currentQuestion.q }}
          </div>

          <!-- Pilihan Jawaban A, B, C, D -->
          <div class="space-y-3">
            <button
              v-for="(optText, optIdx) in currentQuestion.options"
              :key="optIdx"
              @click="emit('select-answer', quizState.currentIndex, optIdx)"
              :class="quizState.answers[quizState.currentIndex] === optIdx
                ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                : 'bg-white hover:bg-navy-50/70 text-slate-800 border-slate-200 hover:border-navy-300'"
              class="w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center gap-3.5 group"
            >
              <span
                :class="quizState.answers[quizState.currentIndex] === optIdx
                  ? 'bg-white text-navy-900'
                  : 'bg-slate-100 text-navy-900 group-hover:bg-navy-100'"
                class="w-8 h-8 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0 transition-colors"
              >
                {{ OPTION_LETTERS[optIdx] }}
              </span>
              <span class="text-sm sm:text-base font-medium leading-snug">{{ optText }}</span>
            </button>
          </div>
        </div>

        <!-- Navigasi Sebelumnya / Berikutnya -->
        <div class="pt-6 mt-8 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            @click="emit('prev-question')"
            :disabled="quizState.currentIndex === 0"
            class="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-all"
          >
            ← Sebelumnya
          </button>

          <span class="text-xs font-medium text-slate-500 hidden sm:inline">
            Terjawab: {{ answeredCount }} dari 20 soal
          </span>

          <button
            v-if="quizState.currentIndex < 19"
            @click="emit('next-question')"
            class="px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-all"
          >
            Berikutnya →
          </button>
          <button
            v-else
            @click="emit('request-submit')"
            class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all"
          >
            Selesai & Kumpulkan ✓
          </button>
        </div>
      </div>

      <!-- Panel Navigasi Nomor 1 - 20 -->
      <div class="lg:col-span-4 space-y-4">
        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-navy-900 text-sm">Navigasi Nomor Soal</h3>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900">
              {{ answeredCount }}/20 Dijawab
            </span>
          </div>

          <div class="grid grid-cols-5 gap-2 mb-5">
            <button
              v-for="(item, idx) in currentChapter.questions"
              :key="idx"
              @click="emit('set-question-index', idx)"
              :class="[
                quizState.currentIndex === idx ? 'ring-2 ring-offset-2 ring-navy-900' : '',
                quizState.answers[idx] !== null
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100',
              ]"
              class="relative h-10 rounded-xl border font-bold text-xs flex items-center justify-center transition-all"
            >
              {{ idx + 1 }}
              <span
                v-if="item.hots"
                title="Soal HOTS"
                class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white"
              ></span>
            </button>
          </div>

          <!-- Legenda -->
          <div class="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pb-4 mb-4 border-b border-slate-100">
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 rounded bg-navy-900 inline-block"></span> Sudah dijawab
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block"></span> Belum
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span> HOTS
            </div>
          </div>

          <!-- Konfirmasi Pengumpulan Inline (Tanpa window.confirm) -->
          <div v-if="quizState.confirmSubmit" class="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
            <p class="text-xs font-semibold text-amber-900 leading-relaxed">
              {{ answeredCount < 20
                ? `Masih ada ${20 - answeredCount} soal belum dijawab. Yakin ingin mengumpulkan sekarang?`
                : 'Semua 20 soal sudah dijawab. Kumpulkan jawaban untuk melihat skor dan pembahasan?' }}
            </p>
            <div class="flex gap-2">
              <button
                @click="emit('submit-quiz')"
                class="flex-1 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-navy-800"
              >
                Ya, Kumpulkan
              </button>
              <button
                @click="emit('cancel-submit')"
                class="px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Batal
              </button>
            </div>
          </div>

          <button
            v-else
            @click="emit('request-submit')"
            class="w-full py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow-sm transition-all"
          >
            Kumpulkan Jawaban
          </button>
        </div>
      </div>
    </div>

    <!-- Mode Hasil & Pembahasan Lengkap Setelah Kuis Dikumpulkan -->
    <div v-else class="space-y-6">
      <!-- Kartu Ringkasan Skor -->
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 text-navy-900 text-xs font-bold mb-2">
              HASIL LATIHAN • BAB {{ currentChapter.id }}
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-navy-900">{{ currentChapter.title }}</h2>
            <p class="text-sm text-slate-600 mt-1">
              {{ quizResult.score >= 80 ? 'Luar biasa! Pemahamanmu sangat kuat.' : quizResult.score >= 60 ? 'Bagus! Pelajari kembali pembahasan soal yang masih keliru.' : 'Tetap semangat! Simak pembahasan di bawah dan pelajari ulang materinya.' }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-4">
            <div class="px-6 py-4 rounded-2xl bg-navy-900 text-white text-center min-w-[120px]">
              <div class="text-xs uppercase tracking-wider text-navy-200 font-semibold">Skor Akhir</div>
              <div class="text-3xl sm:text-4xl font-black mt-0.5">{{ quizResult.score }}</div>
            </div>
            <div class="grid grid-cols-2 gap-2.5 text-center">
              <div class="px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div class="text-xs font-semibold text-emerald-700">Benar</div>
                <div class="text-xl font-extrabold text-emerald-800">{{ quizResult.correct }}</div>
              </div>
              <div class="px-4 py-3 rounded-2xl bg-rose-50 border border-rose-200">
                <div class="text-xs font-semibold text-rose-700">Salah</div>
                <div class="text-xl font-extrabold text-rose-800">{{ quizResult.wrong }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
          <button
            @click="emit('reset-quiz', currentChapter.id)"
            class="px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-all"
          >
            🔄 Ulangi Latihan Bab {{ currentChapter.id }}
          </button>
          <button
            @click="emit('open-materi', currentChapter.id)"
            class="px-5 py-2.5 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-900 font-semibold text-sm transition-all"
          >
            📘 Kembali ke Materi
          </button>
          <button
            @click="emit('change-tab', 'progres')"
            class="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-all"
          >
            📊 Lihat Progres Keseluruhan
          </button>
        </div>
      </div>

      <!-- Daftar Pembahasan 20 Soal -->
      <div class="space-y-4">
        <h3 class="text-lg font-bold text-navy-900">Pembahasan Lengkap (20 Soal)</h3>
        <div
          v-for="(item, idx) in currentChapter.questions"
          :key="idx"
          class="bg-white rounded-2xl border p-5 sm:p-6 shadow-xs space-y-4"
          :class="quizState.answers[idx] === item.answer ? 'border-emerald-200' : 'border-rose-200'"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg bg-navy-900 text-white text-xs font-bold">
                No. {{ idx + 1 }}
              </span>
              <span
                v-if="item.hots"
                class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-extrabold"
              >
                ★ HOTS
              </span>
            </div>
            <span
              :class="quizState.answers[idx] === item.answer
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'"
              class="px-3 py-1 rounded-full border text-xs font-bold"
            >
              {{ quizState.answers[idx] === item.answer ? '✓ Jawaban Benar' : '✕ Jawaban Kurang Tepat' }}
            </span>
          </div>

          <p class="font-semibold text-slate-900 text-sm sm:text-base whitespace-pre-line leading-relaxed">
            {{ item.q }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div
              v-for="(opt, oIdx) in item.options"
              :key="oIdx"
              :class="[
                oIdx === item.answer
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                  : (quizState.answers[idx] === oIdx ? 'bg-rose-50 border-rose-300 text-rose-900' : 'bg-slate-50 border-slate-200 text-slate-600'),
              ]"
              class="p-3 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5"
            >
              <span class="font-extrabold">{{ OPTION_LETTERS[oIdx] }}.</span>
              <span>{{ opt }}</span>
              <span v-if="oIdx === item.answer" class="ml-auto text-emerald-700 font-bold text-xs">✓ Kunci</span>
              <span v-else-if="quizState.answers[idx] === oIdx" class="ml-auto text-rose-700 font-bold text-xs">Pilihanmu</span>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-navy-50/70 border border-navy-100">
            <div class="text-xs font-bold text-navy-900 uppercase tracking-wider mb-1">Pembahasan:</div>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {{ item.explanation }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

