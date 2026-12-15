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
  {
    id: 'cuff-01',
    name: 'Product 4',
    images: ['/product-images/cuff-01.png'],
    finish: 'Silver',
    price: '£45.00',
    description: 'An open cuff with a polished silver-tone finish and softly rounded ends.',
    checkoutUrl: config.shopifyCuff01CheckoutUrl,
  },
  {
    id: 'cuff-02',
    name: 'Product 5',
    images: ['/product-images/cuff-02.png'],
    finish: 'Graphite',
    price: '£45.00',
    description: 'An open cuff with a matte graphite finish and softly rounded ends.',
    checkoutUrl: config.shopifyCuff02CheckoutUrl,
  },
]
const collections = ['Male', 'Female', 'Unisex']
const teasers = [
  { shape: 'tee', collection: 'Male', tone: '#454743' },
  { shape: 'hood', collection: 'Unisex', tone: '#4b4947' },
  { shape: 'bag', collection: 'Female', tone: '#746863' },
  { shape: 'trousers', collection: 'Male', tone: '#57534d' },
  { shape: 'hood', collection: 'Female', tone: '#756c64' },
  { shape: 'bag', collection: 'Unisex', tone: '#383d3e' },
  { shape: 'trousers', collection: 'Female', tone: '#676759' },
  { shape: 'tee', collection: 'Unisex', tone: '#5e615d' },
]

const product = computed(() => products.find(item => item.id === route.query.item))
const collection = computed(() => collections.find(name => name.toLowerCase() === route.query.collection))
const visibleTeasers = computed(() => collection.value
  ? teasers.filter(teaser => teaser.collection === collection.value)
  : teasers)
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
  : `Browse Dier cuff bracelets and accessories in the ${collection.value ? `${collection.value} collection` : 'online shop'}.`)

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
            <ShopIcon name="back" />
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
        <span v-if="!basketUrl" aria-hidden="true">0</span>
        <ShopIcon name="basket" />
      </component>
    </div>

    <article v-if="product" :key="product.id" class="product-detail" @keydown.esc="router.push(shopLink())">
      <!-- Fade the near-white studio backdrop into the video while keeping the original JPEGs. -->
      <svg v-if="product.images.length > 1" width="0" height="0" aria-hidden="true" class="photo-filter">
        <filter id="studio-white" color-interpolation-filters="sRGB">
          <feColorMatrix values="1 0 0 0 0
                                 0 1 0 0 0
                                 0 0 1 0 0
                                 -3 -4 -3 9.2 0" />
        </filter>
      </svg>
      <img
        class="detail-image"
        :class="{ 'studio-photo': product.images.length > 1 }"
        :src="product.images[photoIndex]"
        :style="{ viewTransitionName: product.id }"
        :alt="`${product.finish} bracelet, view ${photoIndex + 1} of ${product.images.length}`"
      />
      <div v-if="product.images.length > 1" class="photo-picker" role="group" aria-label="Product photos">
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
      <div class="detail-content">
        <h1 ref="detailTitle" tabindex="-1">{{ product.name }}</h1>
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
          <ShopIcon name="plus" />
        </component>
        <details class="product-information">
          <summary>Information</summary>
          <p>{{ product.description }}</p>
        </details>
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
      <li
        v-for="teaser in visibleTeasers"
        :key="`${teaser.collection}-${teaser.shape}`"
        class="catalog-card teaser-card"
        aria-hidden="true"
      >
        <div class="teaser" :style="{ '--teaser-tone': teaser.tone }">
          <div :class="`teaser-shape teaser-${teaser.shape}`"></div>
        </div>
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
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.85rem clamp(0.3rem, 2vw, 1.3rem);
  margin: 0;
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

.teaser-card {
  display: grid;
  place-items: center;
  min-height: clamp(10rem, 19vw, 21rem);
}

.teaser {
  display: grid;
  place-items: center;
  width: 100%;
  overflow: hidden;
  filter: blur(clamp(6px, 1vw, 15px));
}

.teaser-shape {
  width: 56%;
  aspect-ratio: 1;
  background: var(--teaser-tone);
  opacity: 0.58;
}

.teaser-tee {
  clip-path: polygon(26% 12%, 40% 7%, 60% 7%, 74% 12%, 98% 34%, 84% 53%, 75% 46%, 74% 87%, 26% 87%, 25% 46%, 16% 53%, 2% 34%);
  transform: rotate(-7deg);
}

.teaser-hood {
  clip-path: polygon(39% 8%, 59% 7%, 68% 28%, 82% 34%, 94% 84%, 76% 84%, 71% 73%, 70% 91%, 30% 91%, 29% 73%, 24% 84%, 6% 84%, 18% 34%, 32% 28%);
  transform: rotate(8deg);
}

.teaser-bag {
  clip-path: polygon(33% 12%, 68% 12%, 77% 35%, 87% 43%, 91% 79%, 80% 89%, 20% 89%, 9% 79%, 13% 43%, 23% 35%);
  transform: rotate(-12deg);
}

.teaser-trousers {
  clip-path: polygon(24% 6%, 76% 6%, 82% 94%, 58% 94%, 50% 43%, 42% 94%, 18% 94%);
  transform: rotate(5deg);
}

.detail-open {
  isolation: isolate;
  background: #171918 url('/videos/home.jpg') center / cover fixed;
  color: #fff;
  font-size: 0.82rem;
  text-shadow: 0 1px 4px #000;
}

.detail-background,
.detail-open::before {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.detail-background {
  z-index: -2;
  object-fit: cover;
}

.detail-open::before {
  content: "";
  z-index: -1;
  background: rgb(0 0 0 / 56%);
}

.photo-filter {
  position: absolute;
}

.photo-picker {
  display: flex;
  margin-top: 1rem;
}

.photo-picker [aria-pressed="true"] {
  text-decoration: underline;
  text-underline-offset: 0.35em;
}

.product-detail {
  display: grid;
  justify-items: center;
  padding: 1rem 0 3rem;
}

.detail-image {
  width: min(22rem, 78vw, 50svh);
  aspect-ratio: 1;
}

.detail-image.studio-photo {
  aspect-ratio: 3 / 4;
  width: min(24rem, 80vw, 39svh);
  filter: url(#studio-white);
}

.detail-content {
  display: grid;
  justify-items: center;
  gap: 0.6rem;
  width: min(100%, 18rem);
  margin-top: 0.8rem;
  text-align: center;
}

.detail-content h1,
.detail-price,
.product-information p {
  margin: 0;
  font: inherit;
}

.detail-content h1:focus {
  outline: none;
}

.product-information summary {
  display: inline-grid;
  min-height: 2.75rem;
  place-items: center;
  list-style: none;
  cursor: pointer;
}

.product-information summary::-webkit-details-marker {
  display: none;
}

.product-information p {
  margin-top: 0.35rem;
}

@media (max-width: 920px) {
  .catalog {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .catalog {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .teaser-card {
    min-height: clamp(8rem, 46vw, 13rem);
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
::view-transition-group(cuff-01),
::view-transition-group(cuff-02),
::view-transition-group(catalog) {
  animation-duration: 440ms;
  animation-timing-function: cubic-bezier(.2, .7, .25, 1);
}

::view-transition-old(catalog),
::view-transition-old(blue):only-child,
::view-transition-old(black):only-child,
::view-transition-old(beige):only-child,
::view-transition-old(cuff-01):only-child,
::view-transition-old(cuff-02):only-child {
  animation: catalog-expand 360ms ease-out both;
}

::view-transition-new(catalog) {
  animation: catalog-expand 360ms ease-out reverse both;
}

@keyframes catalog-expand {
  to { transform: scale(1.21); opacity: 0; }
}
</style>
