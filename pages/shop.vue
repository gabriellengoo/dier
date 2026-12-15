<script setup>
import { computed, nextTick, ref, watch } from 'vue'

definePageMeta({ hideCityHeader: true })
useHead({ htmlAttrs: { class: 'shop-page' } })

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig().public

function bracelet(number, finish, checkoutUrl) {
  const id = finish.toLowerCase()
  return {
    id,
    name: `Product ${number}`,
    finish,
    description: `${finish} bracelet with stitched edges and square pyramid studs.`,
    images: [1, 2, 3, 4].map(view => `/product-images/${id}-${view}.jpg`),
    checkoutUrl,
  }
}

const photoIndex = ref(0)
const products = [
  bracelet(1, 'Blue', config.shopifyBlueCheckoutUrl),
  bracelet(2, 'Black', config.shopifyBlackCheckoutUrl),
  bracelet(3, 'Beige', config.shopifyBeigeCheckoutUrl),
]
const collections = ['Male', 'Female', 'Unisex']
const product = computed(() => products.find(item => item.id === route.query.item))
const collection = computed(() => collections.find(name => name.toLowerCase() === route.query.collection))
const detailTitle = ref(null)
const catalog = ref(null)
const enlarged = ref(false)

function checkoutLink(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}

const basketUrl = checkoutLink(config.shopifyBasketUrl)
const productCheckoutUrl = computed(() => checkoutLink(product.value?.checkoutUrl))

function shopLink(item, group = collection.value) {
  return {
    path: '/shop',
    query: { item, collection: group?.toLowerCase() },
  }
}

function changeProduct(event, navigate) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return navigate(event)
  }

  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return navigate(event)
  }

  event.preventDefault()
  document.startViewTransition(async () => {
    await navigate()
    await nextTick()
  })
}

watch(product, async (current, previous) => {
  photoIndex.value = 0
  enlarged.value = false
  await nextTick()

  if (current) {
    window.scrollTo(0, 0)
    detailTitle.value?.focus({ preventScroll: true })
  } else if (previous) {
    catalog.value?.querySelector(`[data-product="${previous.id}"]`)?.focus()
  }
})

const pageTitle = computed(() => product.value
  ? `${product.value.name} ${product.value.finish} Bracelet | Dier`
  : `${collection.value ? `${collection.value} Collection` : 'Shop'} | Dier Bracelets and Accessories`)
const pageDescription = computed(() => product.value
  ? `Explore the Dier ${product.value.name} bracelet. ${product.value.description}`
  : `Browse Dier bracelets and accessories in the ${collection.value ? `${collection.value} collection` : 'online shop'}.`)

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
})
</script>

<template>
  <div class="storefront" :class="{ 'images-enlarged': enlarged, 'detail-open': product }">
    <video
      v-if="product"
      class="detail-background"
      src="/videos/home.mp4"
      poster="/videos/home.jpg"
      autoplay muted loop playsinline
      aria-hidden="true"
    />
    <div class="shop-controls">
      <div class="image-controls">
        <NuxtLink v-if="product" :to="shopLink()" custom v-slot="{ href, navigate }">
          <a :href="href" class="icon-control" aria-label="Back to products" @click="changeProduct($event, navigate)">
            <ShopIcon name="back" /> Back
          </a>
        </NuxtLink>
        <button
          type="button"
          class="icon-control"
          aria-label="Enlarge images"
          :aria-pressed="enlarged"
          @click="enlarged = !enlarged"
        >
          <ShopIcon :name="enlarged ? 'minus' : 'plus'" />
          <span v-if="product">{{ enlarged ? 'Reset' : 'Zoom' }}</span>
        </button>
      </div>
      <h1 v-if="!product" class="visually-hidden">Shop</h1>

      <nav v-if="!product" class="collections" aria-label="Collections">
        <NuxtLink
          v-for="name in collections"
          :key="name"
          :to="shopLink(undefined, collection === name ? null : name)"
          custom
          v-slot="{ href, navigate }"
        >
          <a :href="href" :aria-current="collection === name ? 'true' : undefined" @click="navigate">{{ name }}</a>
        </NuxtLink>
      </nav>

      <component
        :is="basketUrl ? 'a' : 'button'"
        :href="basketUrl"
        :type="basketUrl ? undefined : 'button'"
        :disabled="basketUrl ? undefined : true"
        :title="basketUrl ? undefined : 'Basket is available when Shopify is connected'"
        class="icon-control basket-control"
        :aria-label="basketUrl ? 'Basket' : 'Basket, 0 items'"
      >
        <span v-if="product">Basket</span>
        <span v-else-if="!basketUrl" aria-hidden="true">0</span>
        <ShopIcon name="basket" />
      </component>
    </div>

    <article v-if="product" :key="product.id" class="product-detail" @keydown.esc="router.push(shopLink())">
      <!-- Fade the near-white studio backdrop into the video while keeping the original JPEGs. -->
      <svg width="0" height="0" aria-hidden="true" class="photo-filter">
        <filter id="studio-white" color-interpolation-filters="sRGB">
          <feColorMatrix values="1 0 0 0 0
                                 0 1 0 0 0
                                 0 0 1 0 0
                                 -3 -4 -3 9.2 0" />
        </filter>
      </svg>
      <div class="photo-panel">
        <img
          class="detail-image"
          :src="product.images[photoIndex]"
          :style="{ viewTransitionName: product.id }"
          :alt="`${product.finish} bracelet, view ${photoIndex + 1} of ${product.images.length}`"
        />
        <div class="photo-picker" role="group" aria-label="Product photos">
          <button
            v-for="(image, index) in product.images"
            :key="image"
            type="button"
            class="icon-control"
            :aria-label="`Show photo ${index + 1}`"
            :aria-pressed="photoIndex === index"
            @click="photoIndex = index"
          >{{ index + 1 }}</button>
        </div>
      </div>
      <div class="detail-content">
        <h1 ref="detailTitle" tabindex="-1">{{ product.name }}</h1>
        <p>{{ product.description }}</p>
        <p v-if="product.price" class="detail-price">{{ product.price }}</p>
        <component
          :is="productCheckoutUrl ? 'a' : 'button'"
          :href="productCheckoutUrl"
          :type="productCheckoutUrl ? undefined : 'button'"
          :disabled="productCheckoutUrl ? undefined : true"
          :title="productCheckoutUrl ? undefined : 'Checkout is available when Shopify is connected'"
          class="icon-control"
          aria-label="Add to basket"
        >
          <ShopIcon name="plus" /> Add to basket
        </component>
      </div>
    </article>

    <ul v-else ref="catalog" class="catalog" aria-label="Shop items">
      <li v-for="item in products" :key="item.id" class="catalog-card">
        <NuxtLink :to="shopLink(item.id)" custom v-slot="{ href, navigate }">
          <a :href="href" :data-product="item.id" @click="changeProduct($event, navigate)">
            <img
              :src="item.images[0]"
              :style="{ viewTransitionName: item.id }"
              :alt="`${item.finish} bracelet`"
              width="1254"
              height="1254"
            />
            <span>{{ item.name }}</span>
          </a>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.storefront {
  --image-scale: 1;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 0 clamp(0.65rem, 2.75vw, 2.5rem) 2rem;
  background: #fff;
  color: #000;
  font-family: Helvetica, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.68rem;
  font-weight: 500;
  line-height: 1.45;
}

.images-enlarged {
  --image-scale: 1.12;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.shop-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 4rem;
}

.image-controls,
.collections {
  display: flex;
  align-items: center;
}

.icon-control,
.collections a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}

.icon-control {
  min-width: 2.75rem;
  gap: 0.35rem;
}

.icon-control svg {
  width: 1.125rem;
  height: 1.125rem;
  flex: none;
}

.icon-control:disabled {
  opacity: 1;
  cursor: not-allowed;
}

.basket-control {
  grid-column: 3;
  justify-self: end;
}

.collections {
  grid-column: 2;
  gap: clamp(0.8rem, 3vw, 2rem);
}

.collections a {
  position: relative;
  text-transform: uppercase;
}

.collections a[aria-current]::after {
  position: absolute;
  bottom: 0.4rem;
  width: 0.1875rem;
  height: 0.1875rem;
  border-radius: 50%;
  background: currentColor;
  content: "";
}

.catalog {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem clamp(0.3rem, 2vw, 1.3rem);
  max-width: 72rem;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  view-transition-name: catalog;
}

.catalog-card {
  min-width: 0;
}

.catalog-card a {
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0 0.85rem;
  text-align: center;
  text-decoration: none;
}

.catalog-card img,
.detail-image {
  display: block;
  height: auto;
  object-fit: contain;
  transform: scale(var(--image-scale));
  transition: transform 180ms ease;
}

.catalog-card img {
  width: 88%;
  aspect-ratio: 1;
}

.detail-open {
  isolation: isolate;
  background: #171918 url('/videos/home.jpg') center / cover fixed;
  color: #121310;
  font-size: 0.8rem;
}

.detail-background {
  z-index: -1;
  object-fit: cover;
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.detail-open .shop-controls .icon-control,
.photo-panel,
.detail-content {
  background: rgb(244 243 239 / 56%);
  backdrop-filter: blur(18px) saturate(0.8);
  -webkit-backdrop-filter: blur(18px) saturate(0.8);
  border: 1px solid #ffffffa6;
  border-radius: 6px;
}

.detail-open .image-controls {
  gap: 0.4rem;
}

.detail-open .shop-controls .icon-control {
  padding: 0 0.75rem;
  white-space: nowrap;
}

.detail-open .shop-controls .icon-control:enabled:hover,
.detail-open .shop-controls a:hover {
  background: rgb(244 243 239 / 75%);
}

.photo-panel {
  overflow: hidden;
}

.photo-filter {
  position: absolute;
}

.photo-picker {
  display: flex;
  justify-content: center;
  border-top: 1px solid #ffffff66;
}

.photo-picker [aria-pressed="true"] {
  text-decoration: underline;
  text-underline-offset: 0.35em;
}

.product-detail {
  display: grid;
  width: min(100%, 24rem, max(18rem, 40svh));
  margin: 1rem auto 0;
  gap: 0.75rem;
}

.detail-image {
  aspect-ratio: 3 / 4;
  width: 100%;
  max-height: 54svh;
  transform-origin: center bottom;
  filter: url(#studio-white);
}

.detail-content {
  display: grid;
  justify-items: center;
  gap: 0.6rem;
  padding: 1rem 1rem 0.5rem;
  text-align: center;
}

.detail-content h1,
.detail-content p {
  margin: 0;
}

.detail-content h1 {
  font-size: 1rem;
  font-weight: 500;
}

.detail-content h1:focus {
  outline: none;
}

.detail-content .icon-control {
  width: 100%;
  border-top: 1px solid #ffffffa6;
}

@media (max-width: 600px) {
  .catalog {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .detail-background { display: none; }

  .catalog-card img,
  .detail-image {
    transition: none;
  }
}
</style>

<style>
html.shop-page {
  background: #fff;
}

::view-transition-group(blue),
::view-transition-group(black),
::view-transition-group(beige),
::view-transition-group(catalog) {
  animation-duration: 440ms;
  animation-timing-function: cubic-bezier(.2, .7, .25, 1);
}

::view-transition-old(catalog),
::view-transition-old(blue):only-child,
::view-transition-old(black):only-child,
::view-transition-old(beige):only-child {
  animation: catalog-expand 360ms ease-out both;
}

::view-transition-new(catalog) {
  animation: catalog-expand 360ms ease-out reverse both;
}

@keyframes catalog-expand {
  to { transform: scale(1.21); opacity: 0; }
}
</style>
