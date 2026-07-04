import { computed, ref } from 'vue'

import { useImageStore, useOriginalImageElement } from '@entities/image'
import { exportImageAsPng } from '@features/export-image/lib/exportImageAsPng'
import { exportOperationsAsJson } from '@features/export-image/lib/exportOperationsAsJson'

const EXPORT_FAILURE_MESSAGE = 'Failed to export the image. Please try again.'

export function useImageExport() {
  const imageStore = useImageStore()
  const originalSrc = computed(() => imageStore.original?.src ?? null)
  const imageElement = useOriginalImageElement(originalSrc)

  const isExporting = ref(false)
  const error = ref<string | null>(null)

  async function exportImage(): Promise<void> {
    if (!imageElement.value) {
      return
    }

    error.value = null
    isExporting.value = true

    try {
      await exportImageAsPng(imageElement.value, imageStore.operations)
    } catch {
      error.value = EXPORT_FAILURE_MESSAGE
    } finally {
      isExporting.value = false
    }
  }

  function exportOperations(): void {
    exportOperationsAsJson(imageStore.operations)
  }

  return { exportImage, exportOperations, isExporting, error }
}
