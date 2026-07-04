<script setup lang="ts">
import { useImageStore } from '@entities/image'

const imageStore = useImageStore()
</script>

<template>
  <v-btn
    :disabled="!imageStore.hasEdits"
    prepend-icon="mdi-restore"
    variant="tonal"
    @click="imageStore.resetOperations"
  >
    Reset
  </v-btn>
</template>
