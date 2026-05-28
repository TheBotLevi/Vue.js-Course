<script setup>
  import { ref } from 'vue'
  const filteredText = ref('')

  const emit = defineEmits(['filter-change'])
</script>

<template>
    <div class="todo-filter">
      <label>Filter todos:</label>
      <input v-model="filteredText" placeholder="Search…" />
      <span class="filter-hint">Showing: {{ filteredText }}</span>
    </div>
</template>

<style scoped>
</style>