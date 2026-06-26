import { onMounted, ref } from "vue";

import * as browser from "./info/browser";
import { buildDiagnostics } from "./info/catalog";
import * as display from "./info/display";
import * as features from "./info/features";
import * as hardware from "./info/hardware";
import * as network from "./info/network";
import * as os from "./info/os";
import * as storage from "./info/storage";
import type { DiagnosticItem, DiagnosticSources, InfoItem } from "./info/types";

export type { InfoItem } from "./info/types";

interface SystemInfoSnapshot {
  os: string;
  host: string;
  platform: string;
  browser: {
    engine: string;
    browser: string;
    version: string;
    vendor: string;
    userAgent: string;
    language: string;
    languages: string;
  };
  display: {
    resolution: string;
    orientation: string;
    colorDepth: string;
    pixelRatio: string;
    theme: string;
    timezone: string;
  };
  hardware: {
    cpuCores: number;
    memory: string;
    jsMemory: string;
    gpu: string;
    gpuVendor: string;
    webgl: string;
    battery: string;
    touch: string;
    maxTouchPoints: number;
    vibration: string;
  };
  network: {
    connection: string;
    online: string;
    referrer: string;
  };
  storage: {
    cookies: string;
    localStorage: string;
    sessionStorage: string;
    indexedDB: string;
    pdfViewer: string;
  };
  features: {
    webdriver: string;
    doNotTrack: string;
    webAssembly: string;
    serviceWorker: string;
    geolocation: string;
    bluetooth: string;
    usb: string;
    serial: string;
  };
}

function buildLegacyInfo(snapshot: SystemInfoSnapshot): InfoItem[] {
  return [
    // ─── System ───────────────────────────
    { label: "OS", value: snapshot.os },
    { label: "Host", value: snapshot.host },

    // ─── Browser ──────────────────────────
    { label: "Browser Engine", value: snapshot.browser.engine },
    { label: "Browser", value: `${snapshot.browser.browser} ${snapshot.browser.version}` },
    { label: "Vendor", value: snapshot.browser.vendor },
    { label: "User Agent", value: snapshot.browser.userAgent },

    // ─── Language ─────────────────────────
    { label: "Language", value: snapshot.browser.language },
    { label: "Languages", value: snapshot.browser.languages },
    { label: "Timezone", value: snapshot.display.timezone },

    // ─── Display ──────────────────────────
    { label: "Resolution", value: snapshot.display.resolution },
    { label: "Orientation", value: snapshot.display.orientation },
    { label: "Color Depth", value: snapshot.display.colorDepth },
    { label: "Pixel Ratio", value: snapshot.display.pixelRatio },
    { label: "Theme", value: snapshot.display.theme },

    // ─── Hardware ─────────────────────────
    { label: "CPU Cores", value: snapshot.hardware.cpuCores },
    { label: "Memory", value: snapshot.hardware.memory },
    { label: "JS Heap", value: snapshot.hardware.jsMemory },
    { label: "GPU", value: snapshot.hardware.gpu },
    { label: "GPU Vendor", value: snapshot.hardware.gpuVendor },
    { label: "WebGL", value: snapshot.hardware.webgl },
    { label: "Battery", value: snapshot.hardware.battery },

    // ─── Platform ─────────────────────────
    { label: "Platform", value: snapshot.platform },
    { label: "Connection", value: snapshot.network.connection },
    { label: "Online", value: snapshot.network.online },
    { label: "Touch", value: snapshot.hardware.touch },
    { label: "Max Touch Points", value: snapshot.hardware.maxTouchPoints },
    { label: "Vibration", value: snapshot.hardware.vibration },

    // ─── Storage / Privacy ────────────────
    { label: "Cookies", value: snapshot.storage.cookies },
    { label: "LocalStorage", value: snapshot.storage.localStorage },
    { label: "SessionStorage", value: snapshot.storage.sessionStorage },
    { label: "IndexedDB", value: snapshot.storage.indexedDB },
    { label: "PDF Viewer", value: snapshot.storage.pdfViewer },
    { label: "WebDriver", value: snapshot.features.webdriver },
    { label: "DoNotTrack", value: snapshot.features.doNotTrack },
    { label: "Referrer", value: snapshot.network.referrer },

    // ─── Web APIs ─────────────────────────
    { label: "WebAssembly", value: snapshot.features.webAssembly },
    { label: "Service Worker", value: snapshot.features.serviceWorker },
    { label: "Geolocation", value: snapshot.features.geolocation },
    { label: "Bluetooth", value: snapshot.features.bluetooth },
    { label: "USB", value: snapshot.features.usb },
    { label: "Serial", value: snapshot.features.serial },
  ];
}

function toDiagnosticSources(snapshot: SystemInfoSnapshot): DiagnosticSources {
  return {
    os: snapshot.os,
    host: snapshot.host,
    browser: {
      engine: snapshot.browser.engine,
      browser: snapshot.browser.browser,
      version: snapshot.browser.version,
    },
    display: {
      resolution: snapshot.display.resolution,
      orientation: snapshot.display.orientation,
      colorDepth: snapshot.display.colorDepth,
      pixelRatio: snapshot.display.pixelRatio,
      theme: snapshot.display.theme,
    },
    platform: snapshot.platform,
    hardware: {
      cpuCores: snapshot.hardware.cpuCores,
      memory: snapshot.hardware.memory,
      jsMemory: snapshot.hardware.jsMemory,
      gpu: snapshot.hardware.gpu,
      gpuVendor: snapshot.hardware.gpuVendor,
      webgl: snapshot.hardware.webgl,
      battery: snapshot.hardware.battery === "N/A" ? null : snapshot.hardware.battery,
      touch: snapshot.hardware.touch,
      maxTouchPoints: snapshot.hardware.maxTouchPoints,
      vibration: snapshot.hardware.vibration,
    },
    network: {
      connection: snapshot.network.connection,
      online: snapshot.network.online,
      referrer: snapshot.network.referrer,
    },
    storage: {
      cookies: snapshot.storage.cookies,
      localStorage: snapshot.storage.localStorage,
      sessionStorage: snapshot.storage.sessionStorage,
      indexedDB: snapshot.storage.indexedDB,
      pdfViewer: snapshot.storage.pdfViewer,
    },
    features: {
      webdriver: snapshot.features.webdriver,
      doNotTrack: snapshot.features.doNotTrack,
      webAssembly: snapshot.features.webAssembly,
      serviceWorker: snapshot.features.serviceWorker,
      geolocation: snapshot.features.geolocation,
      bluetooth: snapshot.features.bluetooth,
      usb: snapshot.features.usb,
      serial: snapshot.features.serial,
    },
  };
}

async function collectSystemInfoSnapshot(): Promise<SystemInfoSnapshot> {
  const browserInfo = browser.getBrowserInfo();
  const batteryInfo = await hardware.getBatteryInfo();

  return {
    os: os.getOSInfo(),
    host: network.getHostname(),
    platform: os.getPlatform(),
    browser: {
      engine: browser.getBrowserEngine(),
      browser: browserInfo.browser,
      version: browserInfo.version,
      vendor: browser.getVendor(),
      userAgent: browser.getUserAgent(),
      language: browser.getLanguage(),
      languages: browser.getLanguages(),
    },
    display: {
      resolution: display.getScreenInfo(),
      orientation: display.getScreenOrientation(),
      colorDepth: display.getScreenColorDepth(),
      pixelRatio: display.getPixelRatio(),
      theme: display.getColorScheme(),
      timezone: display.getTimezone(),
    },
    hardware: {
      cpuCores: hardware.getHardwareConcurrency(),
      memory: hardware.getDeviceMemory(),
      jsMemory: hardware.getJSMemory(),
      gpu: hardware.getGPUInfo(),
      gpuVendor: hardware.getGPUVendor(),
      webgl: hardware.getWebGLVersion(),
      battery: batteryInfo,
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
}

export function useSystemInfo() {
  const info = ref<InfoItem[]>([]);
  const topInfo = ref<InfoItem[]>([]);
  const diagnostics = ref<DiagnosticItem[]>([]);
  const loading = ref(true);

  const fetchSystemInfo = async () => {
    const snapshot = await collectSystemInfoSnapshot();

    info.value = buildLegacyInfo(snapshot);

    diagnostics.value = buildDiagnostics(toDiagnosticSources(snapshot));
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
