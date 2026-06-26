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
      <span class="value" :data-empty="item.value === '' || item.value === 'Unknown' || item.value === 'N/A'">
        {{ item.value || "—" }}
      </span>
    </div>
    <button class="details-link" @click="$emit('details')">View details →</button>
  </div>
</template>

<style scoped>
.loading {
  color: #a3be8c;
  font-size: 13px;
}

.info-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-row {
  display: grid;
  grid-template-columns: 172px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  padding: 0;
}

.label {
  color: #88c0d0;
  font-weight: 500;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.value {
  color: #d8dee9;
  word-break: break-word;
  min-width: 0;
}

.value[data-empty="true"] {
  color: rgba(216, 222, 233, 0.55);
}

.details-link {
  text-align: left;
  background: transparent;
  border: 0;
  padding: 0;
  color: #88c0d0;
  font: inherit;
  cursor: pointer;
  margin-top: 4px;
}

@media (max-width: 768px) {
  .info-row {
    grid-template-columns: 1fr;
    gap: 1px;
    padding: 0 0 0 12px;
    border-left: 1px solid rgba(216, 222, 233, 0.18);
  }

  .label {
    color: #88c0d0;
    font-size: 11px;
    text-transform: none;
    letter-spacing: 0.01em;
  }

  .value {
    padding-left: 10px;
  }
}
</style>
