/**
 * Rectangle describing which region of the ORIGINAL image should be kept,
 * expressed in the original image's own pixel coordinate space. Storing the
 * crop this way (rather than a cropped bitmap) is what makes cropping
 * non-destructive: it can be re-applied, adjusted or discarded at any time.
 */
export interface CropData {
  x: number
  y: number
  width: number
  height: number
}

/**
 * Adjustable filter values. `brightness`, `contrast` and `saturation` are
 * percentage offsets from the original (0 = unchanged, range -100..100).
 */
export interface FilterSettings {
  brightness: number
  contrast: number
  saturation: number
  grayscale: boolean
}

/**
 * The full set of edits applied on top of the original image. This is the
 * only editing state the app keeps — the original pixels are never touched.
 */
export interface ImageOperations {
  crop: CropData | null
  filters: FilterSettings
}

export interface ImageMeta {
  src: string
  width: number
  height: number
}

export interface ImageState {
  original: ImageMeta | null
  operations: ImageOperations
}

/** Serializable, shareable description of the edits — reproduces the edited
 * image when combined with the original file. */
export interface ExportPayload {
  crop: CropData | null
  filters: FilterSettings
}
