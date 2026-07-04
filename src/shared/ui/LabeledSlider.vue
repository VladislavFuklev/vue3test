<script setup lang="ts">
interface LabeledSliderProps {
  label: string
  modelValue: number
  min: number
  max: number
  step?: number
}

withDefaults(defineProps<LabeledSliderProps>(), {
  step: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function handleUpdate(value: number): void {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="labeled-slider">
    <div class="labeled-slider__header">
      <span class="labeled-slider__label">{{ label }}</span>
      <span class="labeled-slider__value">{{ modelValue }}</span>
    </div>
    <v-slider
      :model-value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      color="primary"
      density="compact"
      hide-details
      @update:model-value="handleUpdate"
    />
  </div>
</template>

<style scoped>
.labeled-slider__header {
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
  margin-bottom: 4px;
}

.labeled-slider__label {
  color: rgba(var(--v-theme-on-surface), 0.7);
}

.labeled-slider__value {
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}
</style>
