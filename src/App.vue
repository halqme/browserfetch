<script setup lang="ts">
import { useSystemInfo } from "./composables/useSystemInfo";
import { useOSDetector } from "./composables/useOSDetector";
import AsciiHeader from "./components/AsciiHeader.vue";
import InfoList from "./components/InfoList.vue";

const { info, loading } = useSystemInfo();
const { detectedOS } = useOSDetector(info);
</script>

<template>
  <div class="fastfetch">
    <div class="content">
      <AsciiHeader :os="detectedOS" />
      <InfoList :info="info" :loading="loading" />
    </div>
  </div>
</template>

<style scoped>
.fastfetch {
  font-family:
    "SF Mono", "Monaco", "Inconsolata", "Fira Mono", "Droid Sans Mono", "Source Code Pro", monospace;
  background: linear-gradient(135deg, #242933 0%, #2d323b 100%);
  border: 1px solid #3b4252;
  color: #c0c5ce;
  padding: 32px 48px;
  min-height: 100vh;
  font-size: 11px;
  line-height: 1;
}

.content {
  display: flex;
  gap: 32px;
  max-width: 645px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .fastfetch {
    padding: 16px;
    font-size: 12px;
  }

  .content {
    flex-direction: column;
  }
}
</style>
