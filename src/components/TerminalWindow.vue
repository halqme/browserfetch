<template>
  <section class="terminal-window">
    <header class="titlebar" aria-hidden="true">
      <div class="traffic-lights">
        <span class="light light-close"></span>
        <span class="light light-minimize"></span>
        <span class="light light-maximize"></span>
      </div>
      <div class="title">browserfetch</div>
      <div class="titlebar-spacer"></div>
    </header>

    <div class="terminal-body">
      <div class="session-line">
        <span class="prompt">{{ prompt }}</span>
        <span class="command">{{ command }}</span>
      </div>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    prompt: string;
    command: string;
  }>(),
  {
    prompt: "browserfetch@browser %",
    command: "browserfetch",
  },
);
</script>

<style scoped>
.terminal-window {
  width: min(1120px, calc(100vw - 48px));
  aspect-ratio: 16 / 10;
  max-height: calc(100vh - 48px);
  border-radius: 22px;
  border: 1px solid rgba(216, 222, 233, 0.12);
  background: linear-gradient(180deg, rgba(52, 58, 70, 0.96) 0%, rgba(34, 39, 47, 0.98) 100%);
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.titlebar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  height: 42px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(216, 222, 233, 0.08);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.015));
}

.traffic-lights {
  display: flex;
  gap: 8px;
}

.light {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.light-close {
  background: #ff5f57;
}

.light-minimize {
  background: #febc2e;
}

.light-maximize {
  background: #28c840;
}

.title {
  color: rgba(236, 239, 244, 0.82);
  font-size: 13px;
  letter-spacing: 0.02em;
}

.titlebar-spacer {
  justify-self: end;
  width: 72px;
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
}

.terminal-body {
  padding: 24px 28px 28px;
  flex: 1;
  min-height: 0;
  overflow: auto;
}

.session-line,
.footer-line {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  line-height: 1.2;
  color: rgba(216, 222, 233, 0.78);
}

.session-line {
  margin-bottom: 16px;
}

.prompt {
  color: #a3be8c;
}

.command {
  color: #d8dee9;
}

@media (max-width: 640px) {
  .terminal-window {
    width: calc(100vw - 24px);
    border-radius: 18px;
    aspect-ratio: auto;
    max-height: calc(100vh - 24px);
  }

  .terminal-body {
    padding: 18px 16px 20px;
  }
}
</style>
