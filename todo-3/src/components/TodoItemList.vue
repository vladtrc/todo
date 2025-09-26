<script setup lang="ts">
import type {Todo} from '../types.ts';
import ToDoItem from "./ToDoItem.vue";

const props = defineProps<{ items: Todo[] }>();
const emit = defineEmits<{
  (e: 'toggle'): void;
  (e: 'update-title', title: string): void;
  (e: 'remove'): void
}>();
</script>

<template>

  <ul>
    <li v-for="t in props.items" :key="t.id">
      <ToDoItem/>
    </li>
  </ul>
</template>
