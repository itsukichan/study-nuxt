<template>
  <footer class="bg-gray-800 text-white mt-auto">
    <div class="max-w-7xl mx-auto px-5 py-6 text-center">
      <p class="m-0 text-sm">
        &copy; {{ currentYear }} Nuxt Atomic Design Project. All rights reserved.
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

