<script setup lang="ts">
import type { DiagnosticItem } from "../composables/info/types";

defineProps<{
  diagnostics: DiagnosticItem[];
}>();
</script>

<template>
  <section class="diagnostics">
    <div v-for="item in diagnostics" :key="item.label" class="row">
      <span class="category">{{ item.category }}</span>
      <span class="label">{{ item.label }}</span>
      <span v-if="item.status === 'unavailable'" class="status" data-status="unavailable">unavailable</span>
      <span v-else class="status status--quiet">ok</span>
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

.status[data-status="unavailable"] {
  color: #bf616a;
}

.status--quiet {
  color: rgba(216, 222, 233, 0.38);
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
    padding-left: 12px;
    border-left: 1px solid rgba(216, 222, 233, 0.18);
  }

  .category {
    color: rgba(129, 161, 193, 0.85);
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .label {
    color: #eceff4;
    font-size: 11px;
    line-height: 1.1;
  }

  .status {
    font-size: 10px;
    line-height: 1.1;
    padding-left: 10px;
  }

  .value {
    padding-left: 10px;
  }

  .reason {
    padding-left: 10px;
    color: rgba(136, 192, 208, 0.9);
  }
}
</style>
