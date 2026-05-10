<script setup lang="ts">
import type { InfoItem } from "../composables/useSystemInfo";

defineProps<{
  info: InfoItem[];
  loading: boolean;
}>();
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else class="info-list">
    <div v-for="(item, index) in info" :key="index" class="info-row">
      <span class="label">{{ item.label }}:</span>
      <span class="value">{{ item.value }}</span>
    </div>
  </div>
</template>

<style scoped>
.loading {
  color: #8fa1b3;
  font-size: 18px;
}

.info-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-row {
  display: flex;
  gap: 12px;
}

.label {
  color: #81a1c1;
  min-width: 120px;
  flex-shrink: 0;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.label::after {
  content: ":";
  margin-left: 2px;
}

.value {
  color: #d8dee9;
  word-break: break-word;
}

@media (max-width: 768px) {
  .label {
    min-width: 100px;
    padding: 0 5%;
  }
}
</style>
