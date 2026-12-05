<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({ district: { type: String, default: '' } })

const locations = [
  { path: '/', name: 'Home', intro: 'home', storageKey: 'homeVideoSeen' },
  { path: '/hub1', name: 'Accessories', intro: 'HUBtoAD', exit: 'adtohub' },
  { path: '/hub2', name: 'Male', collection: 'male', intro: 'HUBtoSD', exit: 'sdtohub' },
  { path: '/hub3', name: 'Female', collection: 'female', intro: 'home', holdIntro: true },
  { path: '/hub4', name: 'Unisex', collection: 'unisex', intro: 'HUBtoDF', exit: 'dftohub' },
]
const categoryLinks = [
  { path: '/shop', name: 'Accessories' },
  ...locations.filter(stop => stop.collection),
]
const router = useRouter()
const location = computed(() => locations.find(stop => stop.path === `/${props.district}`))
const isShopBuilding = computed(() => location.value.path === '/hub1')
const otherLocations = computed(() => locations.filter(stop => stop.path !== location.value.path))
const collectionShop = computed(() => location.value.collection
  ? { path: '/shop', query: { collection: location.value.collection } }
  : undefined)
const sceneReady = ref(false)

watch(sceneReady, (ready, _, onCleanup) => {
  if (!ready || !collectionShop.value) return

  // Give the visitor time to see the hub name before opening the collection.
  const timer = setTimeout(() => {
    if (router.currentRoute.value.params.district === props.district) {
      router.replace(collectionShop.value)
    }
  }, 1600)

  onCleanup(() => clearTimeout(timer))
})

const pageTitle = computed(() => location.value.path === '/'
  ? 'Dier | Online Shop for Bracelets and Accessories'
  : `${location.value.name} | Dier City`)
const pageDescription = computed(() => location.value.collection
  ? `Explore the ${location.value.name} hub in Dier City and continue to its online shop collection.`
  : 'Explore the Dier city and shop cuff bracelets and accessories by collection.')

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  robots: () => collectionShop.value ? 'noindex, follow' : undefined,
})
</script>

<template>
  <HubVideo
    :intro-src="`/videos/${location.intro}.mp4`"
    :still-src="`/videos/${location.intro}.jpg`"
    :exit-src="location.exit && `/videos/${location.exit}.mp4`"
    :storage-key="location.storageKey"
    :hold-intro="location.holdIntro"
    @ready-change="sceneReady = $event"
  >
    <template #default="{ ready, leaveTo }">
      <div v-if="ready" class="city-overlay">
        <div class="city-title">
          <h1>{{ location.name }}</h1>
          <nav
            v-if="isShopBuilding"
            class="category-menu"
            aria-label="Shop categories"
          >
            <NuxtLink v-for="item in categoryLinks" :key="item.path" :to="item.path">
              {{ item.name }}
            </NuxtLink>
          </nav>
          <NuxtLink v-else-if="collectionShop" :to="collectionShop" class="hub-shop-link" replace>
            Open shop
          </NuxtLink>
        </div>

        <nav class="city-map" aria-label="City buildings">
          <NuxtLink
            v-for="(stop, index) in otherLocations"
            :key="stop.path"
            v-slot="{ href, navigate }"
            :to="stop.path"
            custom
          >
            <a :href="href" :class="`city-stop city-stop-${index + 1}`" @click="leaveTo($event, navigate)">
              <span aria-hidden="true"></span>
              {{ stop.path === '/' ? 'Back to home' : stop.name }}
            </a>
          </NuxtLink>
        </nav>
      </div>
    </template>
  </HubVideo>
</template>

<style scoped>
.city-overlay {
  position: absolute;
  inset: 4.1rem 0 0;
}

.city-title {
  position: absolute;
  top: 49%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: max-content;
  max-width: calc(100% - 2rem);
  text-align: center;
}

.city-title h1 {
  margin: 0;
  font-size: 1rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  text-shadow: 0 1px 8px #000, 0 1px 16px #000;
}

.category-menu {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  margin-top: 1rem;
  border: 1px solid #ffffff66;
}

.category-menu a,
.city-stop,
.hub-shop-link {
  color: #121310;
  background: rgb(244 243 239 / 50%);
  backdrop-filter: blur(18px) saturate(0.8);
  -webkit-backdrop-filter: blur(18px) saturate(0.8);
  text-decoration: none;
}

.category-menu a {
  display: grid;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.5rem clamp(0.4rem, 2vw, 1.25rem);
  font-size: 0.75rem;
}

.category-menu a:hover,
.city-stop:hover,
.hub-shop-link:hover {
  background: rgb(244 243 239 / 65%);
}

.city-stop {
  position: absolute;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  gap: 0.55rem;
  padding: 0.35rem 0.7rem;
  border: 1px solid #ffffffa6;
  border-radius: 6px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.city-stop span {
  width: 0.32rem;
  height: 0.32rem;
  border-radius: 50%;
  background: currentColor;
  animation: pulse 1.2s ease-in-out infinite;
}

.city-stop-1 { top: 17%; left: 60%; }
.city-stop-2 { top: 55%; left: 15%; }
.city-stop-3 { bottom: 20%; right: 20%; }
.city-stop-4 { top: 30%; right: 55%; }

@keyframes pulse {
  50% { opacity: 0.6; transform: scale(1.45); }
}

.hub-shop-link {
  display: inline-grid;
  min-height: 2.75rem;
  place-items: center;
  padding: 0 0.85rem;
  margin-top: 0.8rem;
  border: 1px solid #ffffffa6;
  border-radius: 6px;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

@media (max-width: 640px) {
  .city-stop-1 { top: 15%; left: auto; right: 1rem; }
  .city-stop-2 { top: 68%; left: 1rem; }
  .city-stop-3 { bottom: 9%; right: 1rem; }
  .city-stop-4 { top: 29%; right: auto; left: 1rem; }
}

@media (prefers-reduced-motion: reduce) {
  .city-stop span {
    animation: none;
  }
}
</style>
