import { watch, type ComputedRef, type Ref } from 'vue'

import { renderImageToCanvas } from '@entities/image/lib/renderImageToCanvas'
import type { ImageOperations } from '@entities/image/model/types'
import type { Nullable } from '@shared/types/common'

/**
 * Wires a canvas element to the non-destructive render pipeline: any time the
 * decoded original image or the applied operations change, the canvas is
 * redrawn from scratch. Nothing here mutates the original image — it is only
 * ever read as a draw source.
 */
export function useImagePreview(
  canvasRef: Ref<Nullable<HTMLCanvasElement> | undefined>,
  imageElement: Ref<Nullable<HTMLImageElement>>,
  operations: ComputedRef<ImageOperations>,
): void {
  function redraw(): void {
    const canvas = canvasRef.value
    const image = imageElement.value

    if (!canvas || !image) {
      return
    }

    renderImageToCanvas(canvas, image, operations.value)
  }

  watch([imageElement, operations], redraw, { immediate: true })
}
