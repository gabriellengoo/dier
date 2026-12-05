<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'

const props = defineProps({
  introSrc: { type: String, required: true },
  stillSrc: { type: String, required: true },
  exitSrc: String,
  storageKey: String,
  holdIntro: Boolean,
})
const emit = defineEmits(['ready-change'])

const video = ref(null)
const ready = ref(false)
const exiting = ref(false)
const reducedMotion = ref(false)
const sceneReady = computed(() => ready.value && !exiting.value)
let exitNavigation

watch(sceneReady, ready => emit('ready-change', ready))

function finishIntro() {
  ready.value = true

  if (props.storageKey) {
    try {
      localStorage.setItem(props.storageKey, 'true')
    } catch {
      // The city works with storage disabled.
    }
  }
}

onMounted(() => {
  reducedMotion.value = matchMedia('(prefers-reduced-motion: reduce)').matches
  let seen = false

  if (props.storageKey) {
    try {
      seen = localStorage.getItem(props.storageKey) === 'true'
    } catch {
      // Play the intro when storage is unavailable.
    }
  }

  if (seen || props.holdIntro || reducedMotion.value) {
    ready.value = true
  } else {
    playVideo()
  }
})

function playVideo() {
  video.value?.play().catch(error => {
    if (error.name !== 'AbortError') onVideoError()
  })
}

function onVideoEnded() {
  if (exiting.value) finishExit()
  else finishIntro()
}

async function leaveTo(event, navigate) {
  if (!props.exitSrc || reducedMotion.value || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return navigate(event)
  }

  event.preventDefault()
  exitNavigation = navigate
  exiting.value = true
  await nextTick()
  playVideo()
}

function finishExit() {
  const navigate = exitNavigation
  exitNavigation = undefined
  navigate?.()
}

function onVideoError() {
  if (exiting.value) finishExit()
  else ready.value = true
}
</script>

<template>
  <div class="city-scene">
    <video
      ref="video"
      :key="exiting ? 'exit' : 'intro'"
      :src="exiting ? exitSrc : introSrc"
      class="city-video"
      :class="{ 'city-video-hidden': sceneReady }"
      preload="none"
      muted
      playsinline
      aria-hidden="true"
      @ended="onVideoEnded"
      @error="onVideoError"
    />
    <img v-if="sceneReady" :src="stillSrc" alt="" class="city-video" />
    <slot
      :ready="sceneReady"
      :leave-to="leaveTo"
    />
  </div>
</template>

<style scoped>
.city-scene {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: hidden;
  background: #171918;
}

.city-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.city-video-hidden {
  visibility: hidden;
}
</style>
