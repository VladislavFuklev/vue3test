import { computed, type WritableComputedRef } from 'vue'

import { useImageStore } from '@entities/image'

export function useImageFilters(): {
  brightness: WritableComputedRef<number>
} {
  const imageStore = useImageStore()

  const brightness = computed<number>({
    get: () => imageStore.filters.brightness,
    set: (value) => imageStore.updateFilters({ brightness: value }),
  })

  return { brightness }
}
