<template>
  <div class="video-wrapper relative w-screen h-screen overflow-hidden">
    <!-- Intro video (Main → Hub) -->
    <video
      v-if="stage === 'intro'"
      ref="videoEl"
      :src="introSrc"
      autoplay
      muted
      playsinline
      class="absolute top-0 left-0 w-full h-full object-cover"
      @ended="onIntroEnded"
    ></video>

    <!-- Idle video showing last frame -->
    <video
      v-else-if="stage === 'idle'"
      ref="videoEl"
      :src="introSrc"
      autoplay
      muted
      playsinline
      class="absolute top-0 left-0 w-full h-full object-cover"
    ></video>

    <!-- Exit video (Hub → next route) -->
    <video
      v-else-if="stage === 'exit'"
      ref="videoEl"
      :src="exitSrc"
      autoplay
      muted
      playsinline
      class="absolute top-0 left-0 w-full h-full object-cover"
      @ended="onExitEnded"
    ></video>

    <!-- Overlay -->
    <div v-if="showOverlay" class="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
      <slot :startExit="startExit" :goToHub="goToHub" :showOverlay="showOverlay" />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    introSrc: { type: String, required: true },
    exitSrc: { type: String, required: true },
    storageKey: { type: String, default: null } // only for home page
  },
  data() {
    return {
      stage: 'intro', // intro → idle → exit
      showOverlay: false,
      nextRoute: null
    }
  },
  mounted() {
    // Only home page uses localStorage
    if (this.storageKey) {
      const seen = localStorage.getItem(this.storageKey)
      const video = this.$refs.videoEl

      if (seen && video) {
        const setLastFrame = () => {
          video.currentTime = video.duration - 0.05
          video.pause()
          this.stage = 'idle'
          this.showOverlay = true
          video.removeEventListener('loadedmetadata', setLastFrame)
        }

        if (video.readyState >= 1) {
          setLastFrame()
        } else {
          video.addEventListener('loadedmetadata', setLastFrame)
        }
      }
    }
  },
  methods: {
    onIntroEnded() {
      this.stage = 'idle'
      this.showOverlay = true
      if (this.storageKey) localStorage.setItem(this.storageKey, 'true')
    },
    startExit() {
      this.stage = 'exit'
      this.showOverlay = false
    },
    goToHub(route) {
      this.nextRoute = route
      this.startExit()
    },
    onExitEnded() {
      if (this.nextRoute) {
        this.$router.push(this.nextRoute)
        this.nextRoute = null
      } else {
        this.$router.push('/')
      }
    }
  }
}
</script>

<style scoped>
.video-wrapper {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}
</style>
