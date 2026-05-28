<script setup>
  import { ref , watch } from 'vue'
  const filteredText = ref('')

  const emit = defineEmits(['filter-change'])

  watch(filteredText, (val) => {
    emit('filter-change', val) //Emitting the event to the parent
  })
</script>

<template>
    <div class="todo-filter">
      <label>Filter todos:</label>
      <input v-model="filteredText" placeholder="Search…" />
      <span class="filter-hint">Showing: {{ filteredText || 'All' }}</span>
    </div>
</template>

<style scoped>
</style>