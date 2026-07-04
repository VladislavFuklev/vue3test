import { renderImageToCanvas } from '@entities/image'
import type { ImageOperations } from '@entities/image'
import { createCanvas } from '@shared/lib/canvas/createCanvas'
import { downloadBlob } from '@shared/lib/file/downloadBlob'

const PNG_MIME_TYPE = 'image/png'
const EXPORTED_IMAGE_FILE_NAME = 'edited-image.png'

/**
 * Renders the original image with the current operations at full resolution
 * (the same pipeline the live preview uses) and downloads the result, so the
 * exported file always matches what is shown on screen.
 */
export function exportImageAsPng(
  image: HTMLImageElement,
  operations: ImageOperations,
): Promise<void> {
  const canvas = createCanvas({ width: image.naturalWidth, height: image.naturalHeight })

  renderImageToCanvas(canvas, image, operations)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Failed to encode the exported image'))
        return
      }

      downloadBlob(blob, EXPORTED_IMAGE_FILE_NAME)
      resolve()
    }, PNG_MIME_TYPE)
  })
}
