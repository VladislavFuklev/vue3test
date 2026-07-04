import type { FilterSettings } from '@entities/image/model/types'

const PERCENT_BASE = 100
const NEUTRAL_MULTIPLIER = 1
const GRAYSCALE_ENABLED = 1
const GRAYSCALE_DISABLED = 0

function toMultiplier(percentOffset: number): number {
  return NEUTRAL_MULTIPLIER + percentOffset / PERCENT_BASE
}

/**
 * Builds a CSS `filter` value consumable by both a canvas 2D context
 * (`ctx.filter`) and regular DOM elements, keeping preview and export
 * pixel-for-pixel identical since they share this single conversion.
 */
export function createCanvasFilterString(filters: FilterSettings): string {
  const brightness = toMultiplier(filters.brightness)
  const contrast = toMultiplier(filters.contrast)
  const saturation = toMultiplier(filters.saturation)
  const grayscale = filters.grayscale ? GRAYSCALE_ENABLED : GRAYSCALE_DISABLED

  return `brightness(${brightness}) contrast(${contrast}) saturate(${saturation}) grayscale(${grayscale})`
}
