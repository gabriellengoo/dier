<script setup>
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
    <template v-if="name === 'basket'">
      <rect x="4.5" y="8.5" width="15" height="12.5" rx="2.1" />
      <path d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" />
    </template>
    <path v-else-if="name === 'back'" d="m14.5 5.5-6.5 6.5 6.5 6.5" />
    <path v-else-if="name === 'minus'" d="M5 12h14" />
    <path v-else-if="name === 'plus'" d="M5 12h14m-7-7v14" />
  </svg>
</template>
