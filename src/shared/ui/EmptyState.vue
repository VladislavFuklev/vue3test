<script setup lang="ts">
interface EmptyStateProps {
  icon: string
  title: string
  description?: string
}

withDefaults(defineProps<EmptyStateProps>(), {
  description: undefined,
})
</script>

<template>
  <div class="empty-state">
    <v-icon :icon="icon" size="64" color="rgba(var(--v-theme-on-surface), 0.3)" />
    <p class="empty-state__title">{{ title }}</p>
    <p v-if="description" class="empty-state__description">{{ description }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 48px;
  text-align: center;
}

.empty-state__title {
  font-size: 1.125rem;
  font-weight: 500;
  color: rgba(var(--v-theme-on-surface), 0.87);
}

.empty-state__description {
  font-size: 0.875rem;
  color: rgba(var(--v-theme-on-surface), 0.6);
  max-width: 320px;
}
</style>
