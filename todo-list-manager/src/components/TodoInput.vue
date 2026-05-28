<script setup>
import { ref } from 'vue'

const newTodo = ref('')
const emit = defineEmits(['add-todo'])
const todos = defineProps(['todos'])

function Add() {
  if (newTodo.value.trim() !== '') {
    emit('add-todo', newTodo.value.trim())
    newTodo.value = ''
  }
}
</script>

<template>
  <div class="todo-input">
    <input :value="newTodo" @keyup.enter="Add"
    @input="newTodo = $event.target.value"
    placeholder="What needs to be done?" />
    <button @click="Add">Add</button>
  </div>
</template>