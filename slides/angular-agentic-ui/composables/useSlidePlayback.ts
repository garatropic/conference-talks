import { onSlideLeave, useIsSlideActive, useSlideContext } from '@slidev/client'
import { computed, nextTick, ref, watch } from 'vue'

export function useSlidePlayback(last: number, firstDelay = 750, stepDelay = 2300) {
  const { $clicks, $nav, $page, $renderContext } = useSlideContext()
  const active = useIsSlideActive()
  const playing = ref(false)
  const index = computed(() => Math.min($clicks.value, last))
  const showControls = computed(() => $renderContext.value === 'slide' || $renderContext.value === 'presenter')

  watch([playing, index, active], ([running, current, visible], _previous, onCleanup) => {
    if (!running) return
    if (!visible || current === last) {
      playing.value = false
      return
    }
    const timer = setTimeout(() => void $nav.value.next(), current === 0 ? firstDelay : stepDelay)
    onCleanup(() => clearTimeout(timer))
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
