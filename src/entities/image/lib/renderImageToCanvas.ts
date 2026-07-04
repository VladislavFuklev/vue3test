import { createCanvasFilterString } from '@entities/image/lib/createCanvasFilterString'
import { resolveSourceRect } from '@entities/image/lib/resolveSourceRect'
import type { ImageOperations } from '@entities/image/model/types'
import { getCanvas2dContext } from '@shared/lib/canvas/getCanvas2dContext'

/**
 * The single source of truth for turning "original image + operations" into
 * pixels. Both the live preview and the final export call this function, so
 * exported files always match what the user sees — and the original image
 * passed in is only ever read, never mutated.
 */
export function renderImageToCanvas(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  operations: ImageOperations,
): void {
  const sourceRect = resolveSourceRect(image, operations.crop)

  canvas.width = sourceRect.width
  canvas.height = sourceRect.height

  const context = getCanvas2dContext(canvas)

  context.clearRect(0, 0, canvas.width, canvas.height)
  context.filter = createCanvasFilterString(operations.filters)
  context.drawImage(
    image,
    sourceRect.x,
    sourceRect.y,
    sourceRect.width,
    sourceRect.height,
    0,
    0,
    sourceRect.width,
    sourceRect.height,
  )
}
