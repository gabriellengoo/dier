<script setup>
useHead({
  htmlAttrs: { lang: 'en' },
  link: [{ rel: 'icon', type: 'image/png', href: '/logo2.png' }],
})

useSeoMeta({
  title: 'Dier | Online Shop for Bracelets and Accessories',
  description: 'Explore the Dier city and shop cuff bracelets and accessories by collection.',
  ogSiteName: 'Dier',
  ogType: 'website',
  twitterCard: 'summary',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
