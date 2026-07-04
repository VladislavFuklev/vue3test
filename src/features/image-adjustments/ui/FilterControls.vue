<script setup lang="ts">
import { FILTER_VALUE_MAX, FILTER_VALUE_MIN, FILTER_VALUE_STEP } from '@entities/image'
import { useImageFilters } from '@features/image-adjustments/model/useImageFilters'
import LabeledSlider from '@shared/ui/LabeledSlider.vue'

const { brightness, contrast, saturation } = useImageFilters()
</script>

<template>
  <div class="filter-controls">
    <LabeledSlider
      v-model="brightness"
      label="Brightness"
      :min="FILTER_VALUE_MIN"
      :max="FILTER_VALUE_MAX"
      :step="FILTER_VALUE_STEP"
    />
    <LabeledSlider
      v-model="contrast"
      label="Contrast"
      :min="FILTER_VALUE_MIN"
      :max="FILTER_VALUE_MAX"
      :step="FILTER_VALUE_STEP"
    />
    <LabeledSlider
      v-model="saturation"
      label="Saturation"
      :min="FILTER_VALUE_MIN"
      :max="FILTER_VALUE_MAX"
      :step="FILTER_VALUE_STEP"
    />
  </div>
</template>
