<script setup lang="ts">
import {CalendarIcon, ChatBubbleLeftIcon, PaperClipIcon, TagIcon} from "@heroicons/vue/24/outline";
</script>

<template>
  <div class="flex flex-row border border-black rounded p-4">

    <div class="p-2">
      <input
          type="checkbox"
          class="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
    </div>

    <div class="p-2">
      <div class="pb-4">
        Option
      </div>

      <div class="flex gap-2 text-gray-600">
        <div class="flex">
          <CalendarIcon class="w-5 h-5"/>
          <span class="px-1">Jan 4, 2012 </span>
        </div>

        <div class="flex">
          <ChatBubbleLeftIcon class="w-5 h-5"/>
          <span class="px-1">3</span>
        </div>

        <div class="flex">
          <PaperClipIcon class="w-5 h-5"/>
          <span class="px-1">3</span>
        </div>
      </div>

      <div class="flex">
        <div class="flex p-1 bg-amber-200 rounded-3xl text-amber-600">
          <TagIcon class="w-5 h-5"/>
          <span class="px-1">tag1</span>
        </div>


        <div class="flex p-1 bg-indigo-200 rounded-3xl text-indigo-600">
          <TagIcon class="w-5 h-5"/>
          <span class="px-1">tag2</span>
        </div>
      </div>

    </div>
  </div>

</template>