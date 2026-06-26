<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

import { useSystemInfo } from "./composables/useSystemInfo";
import { useOSDetector } from "./composables/useOSDetector";
import AsciiHeader from "./components/AsciiHeader.vue";
import DiagnosticsView from "./components/DiagnosticsView.vue";
import InfoList from "./components/InfoList.vue";

const { topInfo, diagnostics, loading } = useSystemInfo();
const { detectedOS } = useOSDetector(topInfo);

const view = ref<"summary" | "detail">("summary");

const syncView = () => {
  view.value = window.location.pathname === "/detail" ? "detail" : "summary";
};

const openView = (next: "summary" | "detail") => {
  const url = next === "detail" ? "/detail" : "/";
  window.history.pushState({}, "", url);
  syncView();
};

const handlePopState = () => syncView();

onMounted(() => {
  syncView();
  window.addEventListener("popstate", handlePopState);
});

onBeforeUnmount(() => {
  window.removeEventListener("popstate", handlePopState);
});
</script>

<template>
  <div class="app-shell">
    <main class="fastfetch">
      <div class="content">
        <AsciiHeader :os="detectedOS" />
        <InfoList
          v-if="view === 'summary'"
          :info="topInfo"
          :loading="loading"
          @details="openView('detail')"
        />
        <div v-else class="detail-body">
          <DiagnosticsView :diagnostics="diagnostics" />
          <button class="detail-link" @click="openView('summary')">View summary</button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  font-family:
    "SF Mono", "Monaco", "Inconsolata", "Fira Mono", "Droid Sans Mono", "Source Code Pro", monospace;
  min-height: 100vh;
  background: linear-gradient(135deg, #242933 0%, #2d323b 100%);
  color: #c0c5ce;
  min-width: 320px;
}

.fastfetch {
  padding: 24px 48px 32px;
  min-height: 100vh;
  font-size: 11px;
  line-height: 1;
}

.content {
  display: flex;
  gap: 32px;
  max-width: 980px;
  margin: 0 auto;
}

.detail-body {
  display: grid;
  gap: 8px;
  flex: 1;
}

.detail-link {
  text-align: left;
  background: transparent;
  border: 0;
  padding: 0;
  color: #88c0d0;
  font: inherit;
  cursor: pointer;
}

@media (max-width: 512px) {
  .fastfetch {
    padding: 16px;
  }

  .content {
    flex-direction: column;
  }
}
</style>
