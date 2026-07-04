<script setup lang="ts">
import { ImageEditorWidget } from '@widgets/editor'
</script>

<template>
  <v-main>
    <v-container fluid class="editor-page">
      <ImageEditorWidget />
    </v-container>
  </v-main>
</template>

<style scoped>
.editor-page {
  padding: 0;
}
</style>
