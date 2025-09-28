<template>
  <main class="min-h-full relative">
    <LayoutHeader/>
    
    <!-- glitch overlay -->
    <div
      v-if="transitioning"
      class="glitch-overlay absolute inset-0 z-50 pointer-events-none"
    ></div>

    <div class="layout-wrapper">
      <Nuxt @routeChangeStart="onRouteChangeStart" @routeChangeComplete="onRouteChangeComplete"/>
    </div>

    <LayoutFooter/>
  </main>
</template>

<script>
export default {
  data() {
    return { transitioning: false }
  },
  methods: {
    onRouteChangeStart() {
      this.transitioning = true
    },
    onRouteChangeComplete() {
      setTimeout(() => {
        this.transitioning = false
      }, 200) // glitch duration
    }
  }
}
</script>

<style>
.layout-wrapper {
  width: 100vw;
  height: 100vh;
  background: rgb(255, 255, 255);
  overflow: hidden;
}

html, body {
  margin: 0;
  padding: 0;
  background: rgb(255, 255, 255);
  height: 100%;
}

/* glitch effect overlay */
.glitch-overlay {
  background: url('/glitch-frame.png') center/cover no-repeat;
  /* mix-blend-mode: screen; */
  position: absolute;
  z-index: 50;
  top: 0;
  left: 0;
  opacity: 0.8;
  animation: glitch-flicker 0.2s steps(2) infinite;
}

@keyframes glitch-flicker {
  0% { opacity: 0.8; transform: translate(0,0); }
  25% { opacity: 0.6; transform: translate(-5px,2px); }
  50% { opacity: 0.7; transform: translate(3px,-3px); }
  75% { opacity: 0.5; transform: translate(-2px,1px); }
  100% { opacity: 0.8; transform: translate(0,0); }
}
</style>
