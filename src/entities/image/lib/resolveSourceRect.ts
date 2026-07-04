import type { CropData } from '@entities/image/model/types'
import type { Nullable } from '@shared/types/common'

export function resolveSourceRect(image: HTMLImageElement, crop: Nullable<CropData>): CropData {
  if (crop) {
    return crop
  }

  return { x: 0, y: 0, width: image.naturalWidth, height: image.naturalHeight }
}
