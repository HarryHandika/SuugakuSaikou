<script setup>
defineProps({
  toast: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['dismiss'])
</script>

<template>
  <!-- Notifikasi Toast Pengganti alert() -->
  <div
    v-if="toast.show"
    class="fixed bottom-5 right-5 z-50 max-w-sm bg-navy-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-navy-700 flex items-center gap-3 transition-all"
  >
    <span class="text-xl">{{ toast.icon }}</span>
    <div class="text-sm font-medium leading-snug">{{ toast.message }}</div>
    <button @click="emit('dismiss')" class="ml-auto text-navy-300 hover:text-white text-lg leading-none">&times;</button>
  </div>
</template>

