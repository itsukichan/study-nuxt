<template>
  <component
    :is="tag"
    :class="[
      'm-0 font-semibold leading-tight text-gray-800',
      {
        'text-4xl mb-4': level === 1,
        'text-3xl mb-3.5': level === 2,
        'text-2xl mb-3': level === 3,
        'text-xl mb-2.5': level === 4,
        'text-lg mb-2': level === 5,
        'text-base mb-2': level === 6
      }
    ]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
interface Props {
  level?: 1 | 2 | 3 | 4 | 5 | 6
}

const props = withDefaults(defineProps<Props>(), {
  level: 1
})

const tag = computed(() => `h${props.level}`)
</script>

