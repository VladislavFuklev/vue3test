import { computed, type WritableComputedRef } from 'vue'

import { useImageStore } from '@entities/image'

export function useImageFilters(): {
  brightness: WritableComputedRef<number>
  contrast: WritableComputedRef<number>
  saturation: WritableComputedRef<number>
  grayscale: WritableComputedRef<boolean>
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

  const saturation = computed<number>({
    get: () => imageStore.filters.saturation,
    set: (value) => imageStore.updateFilters({ saturation: value }),
  })

  const grayscale = computed<boolean>({
    get: () => imageStore.filters.grayscale,
    set: (value) => imageStore.updateFilters({ grayscale: value }),
  })

  return { brightness, contrast, saturation, grayscale }
}
