export function getCanvas2dContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('Canvas 2D context is not supported in this environment')
  }

  return context
}
