<script setup lang="ts">
import type { InfoItem } from "../composables/useSystemInfo";

defineProps<{
  info: InfoItem[];
  loading: boolean;
}>();

defineEmits<{
  details: [];
}>();
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else class="info-list">
    <div v-for="(item, index) in info" :key="index" class="info-row">
      <span class="label">{{ item.label }}:</span>
      <span class="value">{{ item.value }}</span>
    </div>
    <button class="details-link" @click="$emit('details')">View details →</button>
  </div>
</template>

<style scoped>
.loading {
  color: #a3be8c;
  font-size: 14px;
}

.info-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-row {
  gap: 12px;
  padding: 0;
}

.label {
  color: #88c0d0;
  font-weight: 500;
  letter-spacing: 0.02em;
  max-width: 160px;
  min-width: 160px;
}

.value {
  color: #d8dee9;
  word-break: break-word;
  max-width: 380px;
}

.details-link {
  text-align: left;
  background: transparent;
  border: 0;
  padding: 0;
  color: #88c0d0;
  font: inherit;
  cursor: pointer;
}

@media (max-width: 768px) {
  .label {
    min-width: 0;
  }
}
</style>
