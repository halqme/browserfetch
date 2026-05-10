import { ref, onMounted } from "vue";

import * as os from "./info/os";
import * as browser_1 from "./info/browser";
import * as display from "./info/display";
import * as hardware from "./info/hardware";
import * as network from "./info/network";
import * as storage from "./info/storage";
import * as features from "./info/features";

export interface InfoItem {
  label: string;
  value: string | number;
}

export function useSystemInfo() {
  const info = ref<InfoItem[]>([]);
  const loading = ref(true);

  const fetchSystemInfo = async () => {
    const browser = browser_1.getBrowserInfo();
    const batteryInfo = await hardware.getBatteryInfo();

    info.value = [
      // ─── System ───────────────────────────
      { label: "OS", value: os.getOSInfo() },
      { label: "Host", value: network.getHostname() },

      // ─── Browser ──────────────────────────
      { label: "Browser Engine", value: browser_1.getBrowserEngine() },
      { label: "Browser", value: `${browser.browser} ${browser.version}` },
      { label: "Vendor", value: browser_1.getVendor() },
      { label: "User Agent", value: browser_1.getUserAgent() },

      // ─── Language ─────────────────────────
      { label: "Language", value: browser_1.getLanguage() },
      { label: "Languages", value: browser_1.getLanguages() },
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

    loading.value = false;
  };

  onMounted(() => {
    fetchSystemInfo();
  });

  return {
    info,
    loading,
  };
}
