import { computed, reactive, ref, watch } from 'vue'
import { CHAPTERS_DATA, STORAGE_KEY } from '@/data/chapters'

const TOTAL_QUESTIONS = 20
const CHAPTER_IDS = [1, 2, 3, 4, 5]

function getDefaultProgress() {
  return {
    1: { read: false, bestScore: null },
    2: { read: false, bestScore: null },
    3: { read: false, bestScore: null },
    4: { read: false, bestScore: null },
    5: { read: false, bestScore: null },
  }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      const base = getDefaultProgress()
      for (const i of CHAPTER_IDS) {
        if (parsed[i]) {
          base[i] = {
            read: Boolean(parsed[i].read),
            bestScore: typeof parsed[i].bestScore === 'number' ? parsed[i].bestScore : null,
          }
        }
      }
      return base
    }
  } catch (e) {
    console.warn('Gagal membaca localStorage:', e)
  }
  return getDefaultProgress()
}

export function useSuugaku() {
  const chapters = ref(CHAPTERS_DATA)
  const activeTab = ref('home') // 'home' | 'materi' | 'latihan' | 'progres'
  const selectedChapterId = ref(1)
  const confirmResetAll = ref(false)

  const toast = reactive({
    show: false,
    message: '',
    icon: '✨',
  })

  let toastTimer = null

  const showToast = (message, icon = '✨') => {
    toast.message = message
    toast.icon = icon
    toast.show = true
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toast.show = false
    }, 3200)
  }

  const dismissToast = () => {
    toast.show = false
  }

  const progress = reactive(loadProgress())

  const saveProgress = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch (e) {
      console.warn('Gagal menyimpan ke localStorage:', e)
    }
  }

  watch(progress, saveProgress, { deep: true })

  // State Kuis Aktif
  const quizState = reactive({
    currentIndex: 0,
    answers: Array(TOTAL_QUESTIONS).fill(null),
    submitted: false,
    confirmSubmit: false,
  })

  const currentChapter = computed(() => {
    return chapters.value.find((c) => c.id === selectedChapterId.value) || chapters.value[0]
  })

  const currentQuestion = computed(() => {
    return currentChapter.value.questions[quizState.currentIndex]
  })

  const answeredCount = computed(() => {
    return quizState.answers.filter((a) => a !== null).length
  })

  const quizResult = computed(() => {
    let correct = 0
    currentChapter.value.questions.forEach((q, idx) => {
      if (quizState.answers[idx] === q.answer) correct++
    })
    const wrong = TOTAL_QUESTIONS - correct
    const score = Math.round((correct / TOTAL_QUESTIONS) * 100)
    return { correct, wrong, score }
  })

  // Statistik Progres Keseluruhan
  const readCount = computed(() => {
    return Object.values(progress).filter((p) => p.read).length
  })

  const attemptedQuizCount = computed(() => {
    return Object.values(progress).filter((p) => p.bestScore !== null).length
  })

  const overallProgressPercent = computed(() => {
    // 5 tugas baca + 5 tugas kuis = 10 unit capaian
    const completedUnits = readCount.value + attemptedQuizCount.value
    return Math.round((completedUnits / 10) * 100)
  })

  const averageQuizScore = computed(() => {
    const scores = Object.values(progress)
      .map((p) => p.bestScore)
      .filter((s) => s !== null)
    if (scores.length === 0) return '-'
    const sum = scores.reduce((acc, val) => acc + val, 0)
    return Math.round(sum / scores.length)
  })

  const masteredChaptersCount = computed(() => {
    return Object.values(progress).filter(
      (p) => p.read && p.bestScore !== null && p.bestScore >= 75,
    ).length
  })

  // Navigasi & Aksi
  const setActiveTab = (tab) => {
    activeTab.value = tab
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openChapterMateri = (chapterId) => {
    selectedChapterId.value = chapterId
    setActiveTab('materi')
  }

  const resetQuiz = (chapterId) => {
    selectedChapterId.value = chapterId
    quizState.currentIndex = 0
    quizState.answers = Array(TOTAL_QUESTIONS).fill(null)
    quizState.submitted = false
    quizState.confirmSubmit = false
  }

  const openChapterQuiz = (chapterId) => {
    resetQuiz(chapterId)
    setActiveTab('latihan')
  }

  const switchQuizChapter = (chapterId) => {
    if (selectedChapterId.value === chapterId) return
    resetQuiz(chapterId)
  }

  const selectChapter = (chapterId) => {
    selectedChapterId.value = chapterId
  }

  const toggleMarkAsRead = (chapterId) => {
    progress[chapterId].read = !progress[chapterId].read
    if (progress[chapterId].read) {
      showToast(`Bab ${chapterId} ditandai selesai dibaca!`, '📘')
    } else {
      showToast(`Status baca Bab ${chapterId} dibatalkan.`, 'ℹ️')
    }
  }

  const selectAnswer = (qIdx, optIdx) => {
    quizState.answers[qIdx] = optIdx
    quizState.confirmSubmit = false
  }

  const setQuestionIndex = (qIdx) => {
    quizState.currentIndex = qIdx
  }

  const prevQuestion = () => {
    if (quizState.currentIndex > 0) quizState.currentIndex--
  }

  const nextQuestion = () => {
    if (quizState.currentIndex < TOTAL_QUESTIONS - 1) quizState.currentIndex++
  }

  const requestSubmitQuiz = () => {
    quizState.confirmSubmit = true
  }

  const cancelSubmitQuiz = () => {
    quizState.confirmSubmit = false
  }

  const submitQuiz = () => {
    quizState.confirmSubmit = false
    quizState.submitted = true
    const finalScore = quizResult.value.score
    const prevBest = progress[selectedChapterId.value].bestScore

    if (prevBest === null || finalScore > prevBest) {
      progress[selectedChapterId.value].bestScore = finalScore
      showToast(`Skor baru tertinggi Bab ${selectedChapterId.value}: ${finalScore}!`, '🏆')
    } else {
      showToast(`Latihan selesai! Skor kamu: ${finalScore}`, '✅')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetAllProgress = () => {
    const fresh = getDefaultProgress()
    for (const i of CHAPTER_IDS) {
      progress[i] = fresh[i]
    }
    confirmResetAll.value = false
    resetQuiz(selectedChapterId.value)
    showToast('Semua progres belajar berhasil direset.', '🗑️')
  }

  const setConfirmResetAll = (value) => {
    confirmResetAll.value = value
  }

  return {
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
  }
}
