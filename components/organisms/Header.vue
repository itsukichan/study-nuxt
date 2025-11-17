<template>
  <header class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
      <div class="text-blue-600">
        <AtomsHeading :level="3">Nuxt Atomic Design</AtomsHeading>
      </div>
      <nav class="flex gap-6">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="text-gray-800 no-underline font-medium transition-colors duration-200 hover:text-blue-600"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
interface NavLink {
  path: string
  label: string
}

const navLinks: NavLink[] = [
  { path: '/', label: 'ホーム' },
  { path: '/about', label: 'About' }
]
</script>

