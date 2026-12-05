<script setup>
definePageMeta({
  key: route => route.params.district,
  validate: route => /^hub[1-4]$/.test(route.params.district),
  middleware: (to) => {
    if (to.params.district !== 'hub1') return

    switch (to.query.category) {
      case 'accessories': {
        const item = ['01', '02'].includes(to.query.colorway) ? `cuff-${to.query.colorway}` : undefined
        return navigateTo({ path: '/shop', query: { item } }, { replace: true })
      }
      case 'men':
      case 'male':
        return navigateTo('/hub2', { replace: true })
      case 'women':
      case 'female':
        return navigateTo('/hub3', { replace: true })
      case 'unisex':
        return navigateTo('/hub4', { replace: true })
    }
  },
})
</script>

<template>
  <CityExperience :district="$route.params.district" />
</template>
