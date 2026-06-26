<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import { useSystemInfo } from "./composables/useSystemInfo";
import { useOSDetector } from "./composables/useOSDetector";
import AsciiHeader from "./components/AsciiHeader.vue";
import DiagnosticsView from "./components/DiagnosticsView.vue";
import InfoList from "./components/InfoList.vue";
import TerminalWindow from "./components/TerminalWindow.vue";

const { topInfo, diagnostics, loading } = useSystemInfo();
const { detectedOS } = useOSDetector(topInfo);

const browserName = computed(() => {
  const browserItem = diagnostics.value.find((item) => item.label === "Browser");
  return String(browserItem?.value || "browser");
});

const browserEngine = computed(() => {
  const engineItem = diagnostics.value.find((item) => item.label === "Browser Engine");
  return String(engineItem?.value || "engine");
});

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
    <main class="desktop">
      <TerminalWindow :prompt="`${browserName}@${browserEngine} %`" command="browserfetch">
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
      </TerminalWindow>
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  font-family:
    "SF Mono", "Monaco", "Inconsolata", "Fira Mono", "Droid Sans Mono", "Source Code Pro", monospace;
  min-height: 100vh;
  background:
    radial-gradient(circle at top, rgba(76, 86, 106, 0.38), transparent 42%),
    linear-gradient(135deg, #1b2027 0%, #242932 52%, #15191f 100%);
  color: #c0c5ce;
  min-width: 320px;
}

.desktop {
  display: grid;
  place-items: center;
  padding: 24px;
  min-height: 100vh;
}

.content {
  display: flex;
  gap: 28px;
  align-items: flex-start;
  font-size: 11px;
  line-height: 1.12;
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
  .desktop {
    padding: 12px;
  }

  .content {
    flex-direction: column;
    gap: 20px;
  }
}
</style>
