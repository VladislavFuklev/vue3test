<script setup lang="ts">
import { useImageStore } from '@entities/image'
import { useImageExport } from '@features/export-image/model/useImageExport'

const imageStore = useImageStore()
const { exportImage, exportOperations, isExporting, error } = useImageExport()
</script>

<template>
  <div class="export-controls">
    <v-btn
      :disabled="!imageStore.hasImage"
      :loading="isExporting"
      prepend-icon="mdi-tray-arrow-down"
      color="primary"
      @click="exportImage"
    >
      Export Image
    </v-btn>
    <v-btn
      :disabled="!imageStore.hasImage"
      prepend-icon="mdi-code-json"
      variant="tonal"
      @click="exportOperations"
    >
      Export Operations (JSON)
    </v-btn>
    <v-alert v-if="error" type="error" density="compact" variant="tonal" class="mt-2">
      {{ error }}
    </v-alert>
  </div>
</template>

<style scoped>
.export-controls {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
