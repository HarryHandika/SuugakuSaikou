<script setup>
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import BackgroundSymbols from '@/components/BackgroundSymbols.vue'
import HomeView from '@/components/HomeView.vue'
import LatihanView from '@/components/LatihanView.vue'
import MateriView from '@/components/MateriView.vue'
import ProgresView from '@/components/ProgresView.vue'
import ToastNotification from '@/components/ToastNotification.vue'
import { useSuugaku } from '@/composables/useSuugaku'

const {
  chapters,
  activeTab,
  selectedChapterId,
  progress,
  quizState,
  toast,
  confirmResetAll,
  currentChapter,
  currentQuestion,
  answeredCount,
  quizResult,
  readCount,
  attemptedQuizCount,
  overallProgressPercent,
  averageQuizScore,
  masteredChaptersCount,
  setActiveTab,
  openChapterMateri,
  openChapterQuiz,
  switchQuizChapter,
  selectChapter,
  resetQuiz,
  toggleMarkAsRead,
  selectAnswer,
  setQuestionIndex,
  prevQuestion,
  nextQuestion,
  requestSubmitQuiz,
  cancelSubmitQuiz,
  submitQuiz,
  resetAllProgress,
  setConfirmResetAll,
  dismissToast,
} = useSuugaku()
</script>

<template>
  <BackgroundSymbols />

  <AppHeader
    :active-tab="activeTab"
    :overall-progress-percent="overallProgressPercent"
    @change-tab="setActiveTab"
  />

  <ToastNotification :toast="toast" @dismiss="dismissToast" />

  <!-- Konten Utama -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 z-10">
    <HomeView
      v-if="activeTab === 'home'"
      :chapters="chapters"
      :progress="progress"
      :overall-progress-percent="overallProgressPercent"
      @change-tab="setActiveTab"
      @open-materi="openChapterMateri"
      @open-quiz="openChapterQuiz"
    />

    <MateriView
      v-if="activeTab === 'materi'"
      :chapters="chapters"
      :progress="progress"
      :selected-chapter-id="selectedChapterId"
      :current-chapter="currentChapter"
      @select-chapter="selectChapter"
      @toggle-read="toggleMarkAsRead"
      @open-quiz="openChapterQuiz"
    />

    <LatihanView
      v-if="activeTab === 'latihan'"
      :chapters="chapters"
      :progress="progress"
      :selected-chapter-id="selectedChapterId"
      :current-chapter="currentChapter"
      :current-question="currentQuestion"
      :quiz-state="quizState"
      :answered-count="answeredCount"
      :quiz-result="quizResult"
      @switch-chapter="switchQuizChapter"
      @select-answer="selectAnswer"
      @set-question-index="setQuestionIndex"
      @prev-question="prevQuestion"
      @next-question="nextQuestion"
      @request-submit="requestSubmitQuiz"
      @cancel-submit="cancelSubmitQuiz"
      @submit-quiz="submitQuiz"
      @reset-quiz="resetQuiz"
      @open-materi="openChapterMateri"
      @change-tab="setActiveTab"
    />

    <ProgresView
      v-if="activeTab === 'progres'"
      :chapters="chapters"
      :progress="progress"
      :confirm-reset-all="confirmResetAll"
      :overall-progress-percent="overallProgressPercent"
      :read-count="readCount"
      :attempted-quiz-count="attemptedQuizCount"
      :average-quiz-score="averageQuizScore"
      :mastered-chapters-count="masteredChaptersCount"
      @set-confirm-reset-all="setConfirmResetAll"
      @reset-all-progress="resetAllProgress"
      @open-materi="openChapterMateri"
      @open-quiz="openChapterQuiz"
    />
  </main>

  <AppFooter />
</template>
