import { ref } from 'vue'

import { useImageStore } from '@entities/image'
import { loadImageElement } from '@shared/lib/canvas/loadImageElement'
import { readFileAsDataUrl } from '@shared/lib/file/readFileAsDataUrl'
import { isImageFile } from '@shared/lib/validation/isImageFile'

const INVALID_FILE_TYPE_MESSAGE = 'Please select a valid image file.'
const LOAD_FAILURE_MESSAGE = 'Failed to load the selected image. Please try a different file.'

export function useImageUpload() {
  const imageStore = useImageStore()
  const error = ref<string | null>(null)
  const isLoading = ref(false)

  async function upload(file: File): Promise<void> {
    error.value = null

    if (!isImageFile(file)) {
      error.value = INVALID_FILE_TYPE_MESSAGE
      return
    }

    isLoading.value = true

    try {
      const src = await readFileAsDataUrl(file)
      const image = await loadImageElement(src)

      imageStore.setOriginalImage({ src, width: image.naturalWidth, height: image.naturalHeight })
    } catch {
      error.value = LOAD_FAILURE_MESSAGE
    } finally {
      isLoading.value = false
    }
  }

  function clearError(): void {
    error.value = null
  }

  return { upload, clearError, error, isLoading }
}
