<template>
  <!--     exitSrc="/videos/home-to-hub1.mp4"  -->
  <HubVideo
    introSrc="/videos/home.mp4"
    storageKey="homeVideoSeen"
    ref="homeVideo"
  >
    <template #default="{ startExit, goToHub, showOverlay }">
      <div class="overlay" v-if="showOverlay">
        <h1 class="overlay-title">Home</h1>

        <!-- branches -->
        <div class="branch branch1">
          <span class="dot"></span>
          <nuxt-link to="/hub1" class="hub-link">Art District</nuxt-link>
        </div>

        <div class="branch branch2">
          <span class="dot"></span>
          <nuxt-link to="/hub2" class="hub-link">Sound District</nuxt-link>
        </div>

        <div class="branch branch3">
          <span class="dot"></span>
          <nuxt-link to="/hub3" class="hub-link">Tribute Building</nuxt-link>
        </div>

        <div class="branch branch4">
          <span class="dot"></span>
          <nuxt-link to="/hub4" class="hub-link">Deir functionality</nuxt-link>
        </div>
      </div>
    </template>
  </HubVideo>
</template>

<script>
// import Header from '~/components/Header.vue'
import sanity from "~/plugins/sanity";

export default {
  // components: { Header },
  data() {
    return {
      slides: [],
      currentSlide: 0,
      videoSrc: "/videos/home.mp4",
      showOverlay: false,
    };
  },
  async asyncData() {
    const query = `*[_type == "heroSlideshow"][0]{
      slides[]{
        asset->{
          url
        },
        caption
      }
    }`;
    const result = await sanity.fetch(query);
    return {
      slides: result?.slides || [],
    };
  },
  mounted() {
    const hasSeen = localStorage.getItem("homeVideoSeen");
    const videoWrapper = this.$refs.homeVideo;
    const videoEl = videoWrapper?.$el?.querySelector("video");

    if (hasSeen && videoEl) {
      // Wait for video metadata to load before setting currentTime
      videoEl.addEventListener("loadedmetadata", () => {
        // Jump to end of video
        videoEl.currentTime = videoEl.duration - 0.05;
        videoEl.pause();
        this.showOverlay = true;
      });
    }
  },
  methods: {
    onVideoEnded() {
      // Show text when video finishes
      this.showOverlay = true;
      // Mark that the user has seen the intro
      localStorage.setItem("homeVideoSeen", "true");
    },
    startSlideRotation() {
      setInterval(() => {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
      }, 5000);
    },
  },
};
</script>

<style scoped>
.page-wrapper {
  background: #fff;
  overflow-x: hidden;
  height: 100vh;
  width: 100%;
  position: relative;
}

.hero-wrapper {
  height: 100vh;
  width: 100%;
  /* padding: 40px 80px; */
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
}

.header-center {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
}

.logo {
  width: 10%;
  height: auto;
}

.hero-slides-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.hero-slide {
  position: absolute;
  inset: 0;
  margin: 6vw 7vw;
  border-radius: 32px;
  background-size: cover;
  background-position: center;
  box-shadow: 0 0 60px rgb(0 0 0 / 0.1);
  transition: opacity 1s ease;
  opacity: 1;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  scroll-snap-align: center;
}

/* fade animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.hero-overlay {
  text-align: center;
  color: white;
  text-shadow: 0 0 15px rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 4vw;
  align-items: center;
  mix-blend-mode: difference;
  transform: translateZ(0);
  user-select: none;
}

.hero-text {
  font-size: 2vw;
  font-weight: 400;
  letter-spacing: 0.3em;
  line-height: 1;
  color: var(--white, #fff);
  display: inline-block;
  mix-blend-mode: difference;
  transform: translateZ(0);
  margin: 0;
}

.hero-buttons {
  display: flex;
  gap: 30px;
}

.btn-ghost {
  padding: 0.7em 2.2em;
  /* font-weight: 700; */
  font-size: 0.6rem;
  color: white;
  border: 1px solid rgba(255 255 255 / 0.5);
  border-radius: 30px;
  background: transparent;
  cursor: pointer;
  transition: border-color 0.3s ease, color 0.3s ease;
  user-select: none;
  background-color: rgba(255, 255, 255, 20%) !important;
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
.btn-ghost:hover {
  border-color: white;
  color: white;
}
</style>
