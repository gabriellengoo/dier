<script setup>
const route = useRoute()
</script>

<template>
  <header v-if="!route.meta.hideCityHeader" class="site-header">
    <NuxtLink to="/" class="site-logo">
      <img src="/logo2.png" alt="Dier home" width="1044" height="399" />
    </NuxtLink>
    <nav aria-label="Main menu">
      <NuxtLink to="/">City</NuxtLink>
      <NuxtLink to="/shop">Shop</NuxtLink>
    </nav>
  </header>
  <main>
    <slot />
  </main>
</template>

<style>
:root {
  font-family: "Helvetica Neue", Arial, sans-serif;
  background: #171918;
  color: #fff;
}

body {
  margin: 0;
}

* {
  box-sizing: border-box;
}

a {
  color: inherit;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.site-header {
  position: absolute;
  z-index: 2;
  inset: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem clamp(1rem, 4vw, 3rem);
  color: #121310;
  background: rgb(244 243 239 / 46%);
  backdrop-filter: blur(24px) saturate(0.8);
  -webkit-backdrop-filter: blur(24px) saturate(0.8);
}

.site-logo {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
}

.site-logo img {
  width: 5.25rem;
  height: auto;
}

.site-header nav {
  display: flex;
  gap: clamp(1rem, 4vw, 2.75rem);
}

.site-header nav a {
  display: grid;
  min-height: 2.75rem;
  place-items: center;
  min-width: 2.5rem;
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-decoration: none;
  text-transform: uppercase;
}

.site-header nav a:hover {
  font-weight: 700;
}
</style>
