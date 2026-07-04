import Cropper from 'cropperjs'
import { onBeforeUnmount, ref, watch, type Ref } from 'vue'

import type { CropData } from '@entities/image'
import type { Nullable } from '@shared/types/common'

const CROP_VIEW_MODE = 1
const AUTO_CROP_AREA_RATIO = 1

/**
 * Wraps the imperative cropperjs lifecycle behind a small reactive API so
 * the rest of the app never touches the library directly. `getInitialCrop`
 * is re-read every time the crop box is (re)created, so re-opening the tool
 * resumes the latest applied selection instead of a stale snapshot.
 */
export function useCropper(
  imageRef: Ref<Nullable<HTMLImageElement>>,
  getInitialCrop: () => Nullable<CropData>,
) {
  let cropper: Nullable<Cropper> = null
  const isReady = ref(false)

  function destroy(): void {
    cropper?.destroy()
    cropper = null
    isReady.value = false
  }

  function create(element: HTMLImageElement): void {
    destroy()

    cropper = new Cropper(element, {
      viewMode: CROP_VIEW_MODE,
      autoCropArea: AUTO_CROP_AREA_RATIO,
      background: false,
      responsive: true,
      data: getInitialCrop() ?? undefined,
      ready() {
        isReady.value = true
      },
    })
  }

  function getCropData(): Nullable<CropData> {
    if (!cropper) {
      return null
    }

    const data = cropper.getData(true)

    return { x: data.x, y: data.y, width: data.width, height: data.height }
  }

  watch(
    imageRef,
    (element) => {
      if (element) {
        create(element)
      } else {
        destroy()
      }
    },
    { immediate: true },
  )

  onBeforeUnmount(destroy)

  return { getCropData, isReady }
}
