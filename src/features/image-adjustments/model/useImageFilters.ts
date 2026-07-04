import { computed, type WritableComputedRef } from 'vue'

import { useImageStore } from '@entities/image'

export function useImageFilters(): {
  brightness: WritableComputedRef<number>
  contrast: WritableComputedRef<number>
} {
  const imageStore = useImageStore()

  const brightness = computed<number>({
    get: () => imageStore.filters.brightness,
    set: (value) => imageStore.updateFilters({ brightness: value }),
  })

  const contrast = computed<number>({
    get: () => imageStore.filters.contrast,
    set: (value) => imageStore.updateFilters({ contrast: value }),
  })

  return { brightness, contrast }
}
