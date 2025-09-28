<template>
  <HubVideo
    introSrc="/videos/HUBtoDF.mp4"
    exitSrc="/videos/dftohub.mp4"
    storageKey=""
  >
    <template #default="{ startExit, goToHub, showOverlay }">
      <!-- use the showOverlay from slot props -->
      <div class="overlay" v-if="showOverlay">
        <h2 class="overlay-title">Deir functionality</h2>

        <div class="branch branch1">
          <span class="dot"></span>
          <button @click="startExit" class="hub-link">BACK TO HOME</button>
        </div>

        <div class="branch branch2">
          <span class="dot"></span>
          <button @click="goToHub('/hub2')" class="hub-link">SOUND DISTRICT</button>
        </div>

        <div class="branch branch3">
          <span class="dot"></span>
          <button @click="goToHub('/hub3')" class="hub-link">TRIBUTE BUILDING</button>
        </div>

        <div class="branch branch4">
          <span class="dot"></span>
          <button @click="goToHub('/hub1')" class="hub-link">Art District</button>
        </div>
      </div>
    </template>
  </HubVideo>
</template>


<script>
export default {
  data() {
    return {
      showOverlay: false,
      stage: "intro", // intro → idle → exit
      introVideo: "/videos/HUBtoAD.mp4", // video entering hub
      exitVideo: "/videos/adtohub.mp4", // video leaving hub
    };
  },
  mounted() {
    // Pause the idle video at the last frame
    this.$refs.idleVideo &&
      this.$refs.idleVideo.addEventListener("loadedmetadata", () => {
        if (this.stage === "idle") {
          const v = this.$refs.idleVideo;
          v.currentTime = v.duration - 0.1; // move to near end
          v.pause();
          this.showOverlay = true;
        }
      });
  },
  methods: {
    onVideoEnded() {
      // Show text when video finishes
      this.showOverlay = true;
      this.stage = "idle";
    },
    startExit() {
      this.stage = "exit";
    },
    goHome() {
      this.$router.push("/");
    },
  },
};
</script>

<style scoped>
.video-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  mix-blend-mode: screen;
  pointer-events: auto;
  color: rgb(255, 255, 255);
}

.overlay h2 {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 1rem;
  letter-spacing: 0.3em;
  /* font-weight: 300; */
  text-transform: uppercase;
  mix-blend-mode: screen;
}

.overlay button {
  padding: 0.3rem 0.8rem;
  border: 1px solid rgb(255, 255, 255);
  border-radius: 6px;
  text-decoration: none;
  color: rgb(255, 255, 255);
  letter-spacing: 0.1em;
  transition: all 0.2s ease;
}

.overlay button:hover {
  background: rgba(0, 255, 255, 0.1);
  transform: scale(1.05);
}






@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.5);
    opacity: 0.5;
  }
}

/* buttons style */
.hub-link {
  padding: 0.3rem 0.8rem;
  border: 1px solid #0ff;
  border-radius: 6px;
  text-decoration: none;
  color: #0ff;
  letter-spacing: 0.1em;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hub-link:hover {
  background: rgba(0, 255, 255, 0.1);
  transform: scale(1.05);
}

/* Abstract positions for this hub */
.branch1 {
  top: 20%;
  left: 50%;
} /* Back to Home */
.branch2 {
  top: 35%;
  left: 15%;
} /* Sound District */
.branch3 {
  bottom: 25%;
  right: 25%;
} /* Tribute Building */
.branch4 {
  top: 50%;
  right: 10%;
} /* Deir functionality */

@media (max-width: 768px) {
  .overlay h2 {
    font-size: 2rem;
  }

  .overlay button {
    padding: 0.8rem 1.5rem;
    font-size: 0.9rem;
  }
}
</style>
