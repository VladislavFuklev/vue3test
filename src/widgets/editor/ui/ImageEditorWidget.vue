<script setup lang="ts">
import { useImageStore } from '@entities/image'
import { CropImageTool } from '@features/crop-image'
import { ExportControls } from '@features/export-image'
import { FilterControls } from '@features/image-adjustments'
import { ResetEditorButton } from '@features/reset-editor'
import { UploadImageControl } from '@features/upload-image'
import { ViewOriginalDialog } from '@features/view-original'
import EmptyState from '@shared/ui/EmptyState.vue'
import PanelSection from '@shared/ui/PanelSection.vue'
import ImagePreviewCanvas from '@widgets/editor/ui/ImagePreviewCanvas.vue'

const imageStore = useImageStore()
</script>

<template>
  <div class="image-editor-widget">
    <v-toolbar flat color="surface" class="image-editor-widget__toolbar">
      <UploadImageControl />
      <CropImageTool />
      <ViewOriginalDialog />
      <ResetEditorButton />
    </v-toolbar>

    <div class="image-editor-widget__body">
      <v-card class="image-editor-widget__stage" variant="flat">
        <ImagePreviewCanvas v-if="imageStore.hasImage" />
        <EmptyState
          v-else
          icon="mdi-image-plus-outline"
          title="No image yet"
          description="Upload an image to start editing."
        />
      </v-card>

      <v-card class="image-editor-widget__sidebar" variant="flat">
        <PanelSection title="Adjustments">
          <FilterControls />
        </PanelSection>
        <PanelSection title="Export">
          <ExportControls />
        </PanelSection>
      </v-card>
    </div>
  </div>
</template>

<style scoped>
.image-editor-widget__toolbar :deep(.v-toolbar__content) {
  gap: 12px;
  padding: 0 16px;
}

.image-editor-widget__body {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
}

.image-editor-widget__stage {
  flex: 1 1 0%;
  min-height: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.image-editor-widget__sidebar {
  width: 320px;
  flex-shrink: 0;
  padding: 20px;
}
</style>
