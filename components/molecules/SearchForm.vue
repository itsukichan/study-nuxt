<template>
  <form class="flex gap-3 items-start" @submit.prevent="handleSubmit">
    <div class="flex-1">
      <AtomsInput
        v-model="searchQuery"
        placeholder="検索..."
        :error="error"
      />
    </div>
    <AtomsButton type="submit" variant="primary" size="medium">
      検索
    </AtomsButton>
  </form>
</template>

<script setup lang="ts">
const searchQuery = ref('')
const error = ref('')

const emit = defineEmits<{
  search: [query: string]
}>()

const handleSubmit = () => {
  if (!searchQuery.value.trim()) {
    error.value = '検索キーワードを入力してください'
    return
  }
  error.value = ''
  emit('search', searchQuery.value)
}
</script>

