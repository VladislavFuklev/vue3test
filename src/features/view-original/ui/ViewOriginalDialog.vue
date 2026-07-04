<script setup lang="ts">
import { ref } from 'vue'

import { useImageStore } from '@entities/image'

const DIALOG_MAX_WIDTH = 960

const imageStore = useImageStore()
const isOpen = ref(false)
</script>

<template>
  <v-btn
    :disabled="!imageStore.hasImage"
    prepend-icon="mdi-image-outline"
    variant="tonal"
    @click="isOpen = true"
  >
    View Original
  </v-btn>

  <v-dialog v-model="isOpen" :max-width="DIALOG_MAX_WIDTH">
    <v-card title="Original Image">
      <v-card-text>
        <img
          v-if="imageStore.original"
          :src="imageStore.original.src"
          alt="Untouched original image"
          class="view-original-dialog__image"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="isOpen = false">Close</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.view-original-dialog__image {
  display: block;
  max-width: 100%;
  max-height: 70vh;
  margin: 0 auto;
}
</style>
