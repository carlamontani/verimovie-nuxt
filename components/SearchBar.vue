<template>
  <div class="mb-8 flex gap-4">
    <input
      v-model="query"
      type="text"
      :placeholder="placeholder"
      class="flex-1 max-w-xl px-4 py-3 rounded-lg bg-white text-gray-900 border border-gray-300 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
      @keyup.enter="handleSearch"
    >
    <button
      class="px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition"
      @click="handleSearch"
    >
      Search
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'search': []
}>()

const query = computed({
  get: () => props.modelValue,
  set: value => emit('update:modelValue', value),
})

const handleSearch = () => {
  emit('search')
}
</script>
