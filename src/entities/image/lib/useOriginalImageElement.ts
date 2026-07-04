import { shallowRef, watch, type Ref, type ShallowRef } from 'vue'

import { loadImageElement } from '@shared/lib/canvas/loadImageElement'
import type { Nullable } from '@shared/types/common'

/**
 * Decodes the original image source into an `HTMLImageElement` the canvas
 * pipeline can draw from. Kept in a `shallowRef` since the element itself
 * never needs to be deeply reactive — only its identity matters.
 */
export function useOriginalImageElement(
  src: Ref<Nullable<string>>,
): ShallowRef<Nullable<HTMLImageElement>> {
  const imageElement = shallowRef<Nullable<HTMLImageElement>>(null)

  watch(
    src,
    async (value) => {
      imageElement.value = value ? await loadImageElement(value) : null
    },
    { immediate: true },
  )

  return imageElement
}
