<script setup lang="ts">
import 'cropperjs/dist/cropper.css'

import { computed, ref } from 'vue'

import { useImageStore } from '@entities/image'
import { useCropper } from '@features/crop-image/lib/useCropper'

const DIALOG_MAX_WIDTH = 960

const imageStore = useImageStore()
const isOpen = ref(false)
const imageRef = ref<HTMLImageElement | null>(null)

const originalSrc = computed(() => imageStore.original?.src ?? null)

const { getCropData } = useCropper(imageRef, () => imageStore.crop)

function open(): void {
  isOpen.value = true
}

function close(): void {
  isOpen.value = false
}

function applyCrop(): void {
  const cropData = getCropData()

  if (cropData) {
    imageStore.setCrop(cropData)
  }

  close()
}
</script>

<template>
  <v-btn
    :disabled="!imageStore.hasImage"
    prepend-icon="mdi-crop"
    variant="tonal"
    color="primary"
    @click="open"
  >
    Crop
  </v-btn>

  <v-dialog v-model="isOpen" :max-width="DIALOG_MAX_WIDTH">
    <v-card v-if="isOpen" title="Crop Image">
      <v-card-text>
        <div class="crop-image-tool__stage">
          <img v-if="originalSrc" ref="imageRef" :src="originalSrc" alt="Original image" />
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="close">Cancel</v-btn>
        <v-btn color="primary" @click="applyCrop">Apply Crop</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.crop-image-tool__stage {
  max-height: 60vh;
  padding: 12px;
  overflow: auto;
}

.crop-image-tool__stage img {
  display: block;
  max-width: 100%;
}
</style>
