import { onSlideEnter, onSlideLeave, useIsSlideActive, useSlideContext } from '@slidev/client'
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

export function useSlidePlayback(last: number, firstDelay = 750, stepDelay = 2300) {
  const { $clicks, $frontmatter, $nav, $page, $renderContext } = useSlideContext()
  const router = useRouter()
  const loop = $frontmatter.loopPlayback === true
  const delayMultiplier = Number($frontmatter.playbackDelayMultiplier ?? 1)
  const active = useIsSlideActive()
  const playing = ref(false)
  const index = computed(() => Math.min($clicks.value, last))
  const showControls = computed(() => $renderContext.value === 'slide' || $renderContext.value === 'presenter')

  watch([playing, index, active], ([running, current, visible], _previous, onCleanup) => {
    if (!running) return
    if (!visible || (!loop && current === last)) {
      playing.value = false
      return
    }
    const timer = setTimeout(() => {
      if (loop) {
        const { path, query } = router.currentRoute.value
        // Repeating frames should leave the browser's slide history intact.
        void router.replace({ path, query: { ...query, clicks: current === last ? undefined : String(current + 1) } })
      } else {
        void $nav.value.next()
      }
    }, (current === 0 ? firstDelay : stepDelay) * delayMultiplier)
    onCleanup(() => clearTimeout(timer))
  })

  onSlideEnter(() => {
    if (loop && showControls.value && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      playing.value = true
  })
  onSlideLeave(() => { playing.value = false })

  async function togglePlayback() {
    if (playing.value) {
      playing.value = false
      return
    }
    if (index.value === last) {
      await $nav.value.go($page.value)
      await nextTick()
    }
    playing.value = active.value && index.value < last
  }

  function stepForward() {
    playing.value = false
    return $nav.value.next()
  }

  function stepBack() {
    playing.value = false
    return $nav.value.prev()
  }

  return { index, playing, showControls, togglePlayback, stepForward, stepBack }
}
