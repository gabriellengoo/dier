<template>
  <div class="video-wrapper relative w-screen h-screen overflow-hidden">
    <!-- Video element -->
    <video
      ref="videoEl"
      :src="src"
      autoplay
      muted
      playsinline
      class="absolute top-0 left-0 w-full h-full object-cover"
      @ended="onVideoEnded"
    ></video>

    <!-- Overlay slot -->
    <div v-if="showOverlay" class="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
      <slot :startLeave="startLeave" />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    src: { type: String, required: true },
    localStorageKey: { type: String, default: 'fullscreenVideoSeen' } 
  },
  data() {
    return {
      showOverlay: false
    }
  },
  mounted() {
    const seen = localStorage.getItem(this.localStorageKey)
    const video = this.$refs.videoEl

    if (video) {
      // Wait for metadata to load before setting currentTime
      const setLastFrame = () => {
        video.currentTime = video.duration - 0.05
        video.pause()
        this.showOverlay = true
        video.removeEventListener('loadedmetadata', setLastFrame)
      }

      if (seen) {
        if (video.readyState >= 1) {
          // Metadata already loaded
          setLastFrame()
        } else {
          // Wait for metadata
          video.addEventListener('loadedmetadata', setLastFrame)
        }
      }
    }
  },
  methods: {
    onVideoEnded() {
      this.showOverlay = true
      localStorage.setItem(this.localStorageKey, 'true')
    },
    startLeave() {
      this.showOverlay = false
    }
  }
}
</script>
