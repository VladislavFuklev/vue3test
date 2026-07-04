import type { FilterSettings } from '@entities/image/model/types'

export function areFilterSettingsEqual(a: FilterSettings, b: FilterSettings): boolean {
  return (
    a.brightness === b.brightness &&
    a.contrast === b.contrast &&
    a.saturation === b.saturation &&
    a.grayscale === b.grayscale
  )
}
