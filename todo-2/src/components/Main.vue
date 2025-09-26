<script setup lang="ts">
import ToDoItem from './ToDoItem.vue'
import {FunnelIcon, PlusIcon} from '@heroicons/vue/24/outline'
</script>

<template>
  <h1 class="border-b text-2xl font-bold">To-Do</h1>
  <div class="flex">
    <button class="p-2 m-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg  cursor-pointer flex">
      <PlusIcon class="w-5 h-5"/>
      <span>Add item</span>
    </button>
    <button
        class="p-2 m-2 mx-4 my-2 bg-gray-100 hover:bg-gray-200 text-gray-800  rounded-lg  flex cursor-pointer border border-black">
      <FunnelIcon class="w-5 h-5"/>
      Filters
    </button>

  </div>
  <ToDoItem></ToDoItem>
</template>
