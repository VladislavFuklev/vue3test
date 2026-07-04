import type { Dimensions } from '@shared/types/common'

export function createCanvas({ width, height }: Dimensions): HTMLCanvasElement {
  const canvas = document.createElement('canvas')

  canvas.width = width
  canvas.height = height

  return canvas
}
