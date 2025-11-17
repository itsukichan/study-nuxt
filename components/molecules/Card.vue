<template>
  <div
    class="bg-white rounded-lg shadow-md overflow-hidden transition-shadow duration-200 hover:shadow-lg">
    <div
      v-if="$slots.header"
      class="px-5 py-4 border-b border-gray-200 bg-gray-50">
      <slot name="header" />
    </div>
    <div class="p-5">
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      class="px-5 py-4 border-t border-gray-200 bg-gray-50">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
// Card molecule component
</script>
