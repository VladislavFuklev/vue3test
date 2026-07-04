<script setup lang="ts">
import { computed, ref } from 'vue'

import { useImagePreview, useImageStore, useOriginalImageElement } from '@entities/image'

const imageStore = useImageStore()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const originalSrc = computed(() => imageStore.original?.src ?? null)
const imageElement = useOriginalImageElement(originalSrc)
const operations = computed(() => imageStore.operations)

useImagePreview(canvasRef, imageElement, operations)
</script>

<template>
  <canvas ref="canvasRef" class="image-preview-canvas" />
</template>

<style scoped>
.image-preview-canvas {
  display: block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
