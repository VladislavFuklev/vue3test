import { computed, ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'

import { areFilterSettingsEqual } from '@entities/image/lib/areFilterSettingsEqual'
import { DEFAULT_FILTER_SETTINGS } from '@entities/image/model/constants'
import type {
  CropData,
  FilterSettings,
  ImageMeta,
  ImageOperations,
} from '@entities/image/model/types'
import type { Nullable } from '@shared/types/common'

export const useImageStore = defineStore('image', () => {
  const original = shallowRef<Nullable<ImageMeta>>(null)
  const crop = shallowRef<Nullable<CropData>>(null)
  const filters = ref<FilterSettings>({ ...DEFAULT_FILTER_SETTINGS })

  const hasImage = computed(() => original.value !== null)

  const operations = computed<ImageOperations>(() => ({
    crop: crop.value,
    filters: { ...filters.value },
  }))

  const hasEdits = computed(
    () => crop.value !== null || !areFilterSettingsEqual(filters.value, DEFAULT_FILTER_SETTINGS),
  )

  function setOriginalImage(meta: ImageMeta): void {
    original.value = meta
    crop.value = null
    filters.value = { ...DEFAULT_FILTER_SETTINGS }
  }

  function setCrop(cropData: Nullable<CropData>): void {
    crop.value = cropData
  }

  function updateFilters(partialFilters: Partial<FilterSettings>): void {
    filters.value = { ...filters.value, ...partialFilters }
  }

  function resetOperations(): void {
    crop.value = null
    filters.value = { ...DEFAULT_FILTER_SETTINGS }
  }

  function clearImage(): void {
    original.value = null
    resetOperations()
  }

  return {
    original,
    crop,
    filters,
    hasImage,
    operations,
    hasEdits,
    setOriginalImage,
    setCrop,
    updateFilters,
    resetOperations,
    clearImage,
  }
})
