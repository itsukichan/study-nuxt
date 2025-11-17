<template>
  <button
    :class="[
      'font-medium transition-all duration-200 font-inherit rounded',
      {
        'px-3 py-1.5 text-sm': size === 'small',
        'px-5 py-2.5 text-base': size === 'medium',
        'px-7 py-3.5 text-lg': size === 'large',
        'bg-blue-600 text-white hover:bg-blue-700': variant === 'primary',
        'bg-gray-600 text-white hover:bg-gray-700': variant === 'secondary',
        'bg-red-600 text-white hover:bg-red-700': variant === 'danger',
        'opacity-60 cursor-not-allowed': disabled
      }
    ]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'medium',
  disabled: false
})

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

