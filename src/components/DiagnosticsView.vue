<script setup lang="ts">
import type { DiagnosticItem } from "../composables/info/types";

defineProps<{
  diagnostics: DiagnosticItem[];
}>();

const statusLabel: Record<DiagnosticItem["status"], string> = {
  available: "available",
  conditional: "conditional",
  unavailable: "unavailable",
};
</script>

<template>
  <section class="diagnostics">
    <div v-for="item in diagnostics" :key="item.label" class="row">
      <span class="category">{{ item.category }}</span>
      <span class="label">{{ item.label }}</span>
      <span class="status" :data-status="item.status">{{ statusLabel[item.status] }}</span>
      <span class="value" :data-empty="item.value === '' || item.value === 'Unknown' || item.value === 'N/A'">
        {{ item.value || "—" }}
      </span>
      <span class="reason">{{ item.reason || "" }}</span>
    </div>
  </section>
</template>

<style scoped>
.diagnostics {
  display: grid;
  gap: 3px;
}

.row {
  display: grid;
  grid-template-columns: 128px 156px 92px minmax(0, 1fr) minmax(0, 1.35fr);
  gap: 8px;
  align-items: start;
}

.category {
  color: #81a1c1;
}

.label {
  color: #eceff4;
}

.status {
  white-space: nowrap;
}

.status[data-status="available"] {
  color: #a3be8c;
}

.status[data-status="conditional"] {
  color: #ebcb8b;
}

.status[data-status="unavailable"] {
  color: #bf616a;
}

.value {
  color: #d8dee9;
  word-break: break-word;
}

.value[data-empty="true"] {
  color: rgba(216, 222, 233, 0.55);
}

.reason {
  color: #88c0d0;
  word-break: break-word;
}

@media (max-width: 900px) {
  .row {
    grid-template-columns: 1fr;
    gap: 1px;
  }

  .category,
  .label,
  .status,
  .value,
  .reason {
    padding-left: 0;
  }
}
</style>
