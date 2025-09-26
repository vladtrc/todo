<script setup lang="ts">
import {PlusIcon, FunnelIcon} from '@heroicons/vue/24/outline'
import TodoItemList from "./TodoItemList.vue";
import type {Todo} from "../types.ts";
import { ref } from 'vue';

const todos = ref<Todo[]>([
  {
    id: '1',
    title: 'Setup project',
    due: '2024-01-15T09:00:00.000Z',
    project: 'LaunchPad',
    comments: 3,
    attachments: 2,
    completed: false
  },
  {
    id: '2',
    title: 'Design review',
    due: '2024-01-20T14:00:00.000Z',
    project: 'LaunchPad',
    comments: 5,
    attachments: 1,
    completed: false
  },
  {
    id: '3',
    title: 'Code review',
    project: 'LaunchPad',
    comments: 2,
    attachments: 0,
    completed: true
  },
  {
    id: '4',
    title: 'Deploy to production',
    due: '2024-01-25T16:30:00.000Z',
    project: 'LaunchPad',
    comments: 1,
    attachments: 3,
    completed: false
  }
]);

</script>

<template>
  <div class="font-bold text-2xl border-b">To-Do</div>
  <div class="flex">
    <button
        class="bg-blue-500 hover:bg-blue-700 flex items-center rounded-lg m-2 p-1 text-white cursor-pointer active:scale-95">
      <PlusIcon class="w-4 h-4"/>
      <span class="mx-1">Add item</span>
    </button>
    <button
        class="bg-gray-100 hover:bg-gray-200 flex items-center rounded-lg m-2 p-1 text-black cursor-pointer active:scale-95  border">
      <FunnelIcon class="w-4 h-4"/>
      <span class="mx-1">Filters</span>
    </button>
  </div>
  <TodoItemList :items="todos" />

</template>

