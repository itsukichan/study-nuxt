<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <OrganismsHeader />
    <main class="flex-1 py-10 px-5">
      <slot />
    </main>
    <OrganismsFooter />
  </div>
</template>

<script setup lang="ts">
// Default layout template
</script>

