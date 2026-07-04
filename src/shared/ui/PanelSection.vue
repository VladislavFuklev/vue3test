<script setup lang="ts">
interface PanelSectionProps {
  title: string
}

defineProps<PanelSectionProps>()
</script>

<template>
  <section class="panel-section">
    <h3 class="panel-section__title">{{ title }}</h3>
    <div class="panel-section__content">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.panel-section + .panel-section {
  margin-top: 24px;
}

.panel-section__title {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: rgba(var(--v-theme-on-surface), 0.6);
  margin-bottom: 12px;
}

.panel-section__content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
