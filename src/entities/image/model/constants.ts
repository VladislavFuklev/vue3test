import type { FilterSettings } from '@entities/image/model/types'

export const FILTER_VALUE_MIN = -100
export const FILTER_VALUE_MAX = 100
export const FILTER_VALUE_STEP = 1
export const FILTER_VALUE_DEFAULT = 0

export const DEFAULT_FILTER_SETTINGS: Readonly<FilterSettings> = {
  brightness: FILTER_VALUE_DEFAULT,
  contrast: FILTER_VALUE_DEFAULT,
  saturation: FILTER_VALUE_DEFAULT,
  grayscale: false,
}
