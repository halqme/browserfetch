import { onMounted, ref } from "vue";

import * as browser from "./info/browser";
import * as display from "./info/display";
import * as features from "./info/features";
import * as hardware from "./info/hardware";
import * as network from "./info/network";
import * as os from "./info/os";
import * as storage from "./info/storage";
import { buildDiagnostics } from "./info/catalog";
import type { DiagnosticItem, DiagnosticSources, InfoItem } from "./info/types";

export type { InfoItem } from "./info/types";

export function useSystemInfo() {
  const info = ref<InfoItem[]>([]);
  const topInfo = ref<InfoItem[]>([]);
  const diagnostics = ref<DiagnosticItem[]>([]);
  const loading = ref(true);

  const fetchSystemInfo = async () => {
    const browserInfo = browser.getBrowserInfo();
    const batteryInfo = await hardware.getBatteryInfo();

    info.value = [
      // ─── System ───────────────────────────
      { label: "OS", value: os.getOSInfo() },
      { label: "Host", value: network.getHostname() },

      // ─── Browser ──────────────────────────
      { label: "Browser Engine", value: browser.getBrowserEngine() },
      { label: "Browser", value: `${browserInfo.browser} ${browserInfo.version}` },
      { label: "Vendor", value: browser.getVendor() },
      { label: "User Agent", value: browser.getUserAgent() },

      // ─── Language ─────────────────────────
      { label: "Language", value: browser.getLanguage() },
      { label: "Languages", value: browser.getLanguages() },
      { label: "Timezone", value: display.getTimezone() },

      // ─── Display ──────────────────────────
      { label: "Resolution", value: display.getScreenInfo() },
      { label: "Orientation", value: display.getScreenOrientation() },
      { label: "Color Depth", value: display.getScreenColorDepth() },
      { label: "Pixel Ratio", value: display.getPixelRatio() },
      { label: "Theme", value: display.getColorScheme() },

      // ─── Hardware ─────────────────────────
      { label: "CPU Cores", value: hardware.getHardwareConcurrency() },
      { label: "Memory", value: hardware.getDeviceMemory() },
      { label: "JS Heap", value: hardware.getJSMemory() },
      { label: "GPU", value: hardware.getGPUInfo() },
      { label: "GPU Vendor", value: hardware.getGPUVendor() },
      { label: "WebGL", value: hardware.getWebGLVersion() },
      { label: "Battery", value: batteryInfo },

      // ─── Platform ─────────────────────────
      { label: "Platform", value: os.getPlatform() },
      { label: "Connection", value: network.getConnection() },
      { label: "Online", value: network.getOnlineStatus() },
      { label: "Touch", value: hardware.getTouchSupport() },
      { label: "Max Touch Points", value: hardware.getMaxTouchPoints() },
      { label: "Vibration", value: hardware.getVibration() },

      // ─── Storage / Privacy ────────────────
      { label: "Cookies", value: storage.getCookies() },
      { label: "LocalStorage", value: storage.getLocalStorage() },
      { label: "SessionStorage", value: storage.getSessionStorage() },
      { label: "IndexedDB", value: storage.getIndexedDB() },
      { label: "PDF Viewer", value: storage.getPDFViewer() },
      { label: "WebDriver", value: features.getWebDriver() },
      { label: "DoNotTrack", value: features.getDoNotTrack() },
      { label: "Referrer", value: network.getReferrer() },

      // ─── Web APIs ─────────────────────────
      { label: "WebAssembly", value: features.getWebAssembly() },
      { label: "Service Worker", value: features.getServiceWorker() },
      { label: "Geolocation", value: features.getGeolocation() },
      { label: "Bluetooth", value: features.getBluetooth() },
      { label: "USB", value: features.getUSB() },
      { label: "Serial", value: features.getSerial() },
    ];

    const sources: DiagnosticSources = {
      os: os.getOSInfo(),
      host: network.getHostname(),
      browser: {
        engine: browser.getBrowserEngine(),
        browser: browserInfo.browser,
        version: browserInfo.version,
      },
      display: {
        resolution: display.getScreenInfo(),
        orientation: display.getScreenOrientation(),
        colorDepth: display.getScreenColorDepth(),
        pixelRatio: display.getPixelRatio(),
        theme: display.getColorScheme(),
      },
      hardware: {
        cpuCores: hardware.getHardwareConcurrency(),
        memory: hardware.getDeviceMemory(),
        jsMemory: hardware.getJSMemory(),
        gpu: hardware.getGPUInfo(),
        gpuVendor: hardware.getGPUVendor(),
        webgl: hardware.getWebGLVersion(),
        battery: batteryInfo === "N/A" ? null : batteryInfo,
        touch: hardware.getTouchSupport(),
        maxTouchPoints: hardware.getMaxTouchPoints(),
        vibration: hardware.getVibration(),
      },
      network: {
        connection: network.getConnection(),
        online: network.getOnlineStatus(),
        referrer: network.getReferrer(),
      },
      storage: {
        cookies: storage.getCookies(),
        localStorage: storage.getLocalStorage(),
        sessionStorage: storage.getSessionStorage(),
        indexedDB: storage.getIndexedDB(),
        pdfViewer: storage.getPDFViewer(),
      },
      features: {
        webdriver: features.getWebDriver(),
        doNotTrack: features.getDoNotTrack(),
        webAssembly: features.getWebAssembly(),
        serviceWorker: features.getServiceWorker(),
        geolocation: features.getGeolocation(),
        bluetooth: features.getBluetooth(),
        usb: features.getUSB(),
        serial: features.getSerial(),
      },
    };

    diagnostics.value = buildDiagnostics(sources);
    topInfo.value = diagnostics.value
      .filter((item) => item.showOnTop)
      .map(({ label, value }) => ({ label, value }));

    loading.value = false;
  };

  onMounted(() => {
    fetchSystemInfo();
  });

  return {
    info,
    topInfo,
    diagnostics,
    loading,
  };
}
