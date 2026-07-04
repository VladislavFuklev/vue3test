<script setup lang="ts">
import { ref } from 'vue'

import { useImageUpload } from '@features/upload-image/model/useImageUpload'

const fileInputRef = ref<HTMLInputElement | null>(null)
const { upload, clearError, error, isLoading } = useImageUpload()

function openFilePicker(): void {
  fileInputRef.value?.click()
}

function handleFileChange(event: Event): void {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (file) {
    upload(file)
  }

  input.value = ''
}
</script>

<template>
  <div class="upload-image-control">
    <input
      ref="fileInputRef"
      type="file"
      accept="image/*"
      class="upload-image-control__input"
      @change="handleFileChange"
    />
    <v-btn :loading="isLoading" prepend-icon="mdi-upload" color="primary" @click="openFilePicker">
      Upload Image
    </v-btn>
    <v-alert
      v-if="error"
      type="error"
      density="compact"
      variant="tonal"
      closable
      class="mt-2"
      @click:close="clearError"
    >
      {{ error }}
    </v-alert>
  </div>
</template>

<style scoped>
.upload-image-control__input {
  display: none;
}
</style>
