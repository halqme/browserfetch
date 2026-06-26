import type {
  DiagnosticItem,
  DiagnosticSources,
  InfoCategory,
  InfoStatus,
} from "./types";

const CATEGORY_ORDER: InfoCategory[] = [
  "System",
  "Browser",
  "Display",
  "Hardware",
  "Platform",
  "Storage / Privacy",
  "Web APIs",
];

const OS_UNAVAILABLE = "Operating system could not be identified";
const HOST_UNAVAILABLE = "Hostname not available";
const BROWSER_UNAVAILABLE = "Browser could not be identified";
const BROWSER_ENGINE_UNAVAILABLE = "Browser engine could not be identified";
const PLATFORM_UNAVAILABLE = "Platform not available";
const ORIENTATION_UNAVAILABLE = "Screen orientation API not available";
const PERMISSION_REQUIRED = "Permission or secure context required";
const SECURE_CONTEXT_REQUIRED = "Secure context required";
const BATTERY_UNAVAILABLE = "Battery API not supported";
const JS_MEMORY_UNAVAILABLE = "performance.memory is not available";
const DEVICE_MEMORY_UNAVAILABLE = "Device Memory API not supported";
const GPU_UNAVAILABLE = "WebGL renderer not available";
const GPU_VENDOR_UNAVAILABLE = "WEBGL_debug_renderer_info is not available";
const WEBGL_UNAVAILABLE = "WebGL context not available";
const CONNECTION_UNAVAILABLE = "Network Information API not supported";
const LOCAL_STORAGE_BLOCKED = "Storage access blocked";
const SESSION_STORAGE_BLOCKED = "Storage access blocked";
const INDEXED_DB_BLOCKED = "Storage access blocked";
const VIBRATION_UNAVAILABLE = "Vibration API not supported";
const WEBASSEMBLY_UNAVAILABLE = "WebAssembly not supported";
const SERVICE_WORKER_UNAVAILABLE = "Service Worker API not supported";
const GEOLOCATION_UNAVAILABLE = "Geolocation API not supported";
const API_UNAVAILABLE = "Browser API not supported";

function isUnavailableValue(value: string | number | null): boolean {
  const normalized = String(value ?? "").trim().toLowerCase();
  return ["", "n/a", "na", "—", "unknown", "blocked", "not available"].includes(
    normalized,
  );
}

function item(options: {
  label: string;
  category: InfoCategory;
  value: string | number;
  status: InfoStatus;
  reason?: string;
  showOnTop?: boolean;
}): DiagnosticItem {
  return {
    label: options.label,
    category: options.category,
    value: options.value,
    status: options.status,
    reason: options.reason,
    showOnTop: options.showOnTop ?? false,
  };
}

function availableItem(
  label: string,
  category: InfoCategory,
  value: string | number,
  showOnTop = false,
): DiagnosticItem {
  return item({ label, category, value, status: "available", showOnTop });
}

function unavailableItem(
  label: string,
  category: InfoCategory,
  value: string | number,
  reason: string,
  showOnTop = false,
): DiagnosticItem {
  return item({ label, category, value, status: "unavailable", reason, showOnTop });
}

function conditionalItem(
  label: string,
  category: InfoCategory,
  value: string | number,
  reason: string,
  showOnTop = false,
): DiagnosticItem {
  return item({ label, category, value, status: "conditional", reason, showOnTop });
}

function availabilityItem(
  label: string,
  category: InfoCategory,
  value: string | number,
  unavailableReason: string,
  showOnTop = false,
): DiagnosticItem {
  return isUnavailableValue(value)
    ? unavailableItem(label, category, value, unavailableReason, showOnTop)
    : availableItem(label, category, value, showOnTop);
}

function browserApiItem(
  label: string,
  value: string,
  unavailableReason: string = API_UNAVAILABLE,
): DiagnosticItem {
  return isUnavailableValue(value)
    ? unavailableItem(label, "Web APIs", value, unavailableReason)
    : conditionalItem(label, "Web APIs", value, PERMISSION_REQUIRED);
}

function browserIdentityItem(
  label: string,
  browserName: string,
  browserVersion: string,
  showOnTop = false,
): DiagnosticItem {
  const value = `${browserName} ${browserVersion}`;
  return isUnavailableValue(browserName) || isUnavailableValue(browserVersion)
    ? unavailableItem(label, "Browser", value, BROWSER_UNAVAILABLE, showOnTop)
    : availableItem(label, "Browser", value, showOnTop);
}

function secureContextApiItem(label: string, value: string): DiagnosticItem {
  return isUnavailableValue(value)
    ? unavailableItem(label, "Web APIs", value, SERVICE_WORKER_UNAVAILABLE)
    : conditionalItem(label, "Web APIs", value, SECURE_CONTEXT_REQUIRED);
}

export function buildDiagnostics(sources: DiagnosticSources): DiagnosticItem[] {
  return [
    availabilityItem("OS", "System", sources.os, OS_UNAVAILABLE, true),
    availabilityItem("Host", "System", sources.host, HOST_UNAVAILABLE, true),

    browserIdentityItem("Browser", sources.browser.browser, sources.browser.version, true),
    availabilityItem("Browser Engine", "Browser", sources.browser.engine, BROWSER_ENGINE_UNAVAILABLE, true),

    availableItem("Resolution", "Display", sources.display.resolution, true),
    availabilityItem("Orientation", "Display", sources.display.orientation, ORIENTATION_UNAVAILABLE),
    availableItem("Color Depth", "Display", sources.display.colorDepth),
    availableItem("Pixel Ratio", "Display", sources.display.pixelRatio),

    availableItem("CPU Cores", "Hardware", sources.hardware.cpuCores, true),
    availabilityItem("Memory", "Hardware", sources.hardware.memory, DEVICE_MEMORY_UNAVAILABLE, true),
    availabilityItem("JS Heap", "Hardware", sources.hardware.jsMemory, JS_MEMORY_UNAVAILABLE),
    availabilityItem("GPU", "Hardware", sources.hardware.gpu, GPU_UNAVAILABLE, true),
    availableItem("Theme", "Display", sources.display.theme, true),
    availabilityItem("Platform", "Platform", sources.platform, PLATFORM_UNAVAILABLE, true),
    availabilityItem("GPU Vendor", "Hardware", sources.hardware.gpuVendor, GPU_VENDOR_UNAVAILABLE),
    availabilityItem("WebGL", "Hardware", sources.hardware.webgl, WEBGL_UNAVAILABLE),
    sources.hardware.battery === null
      ? unavailableItem("Battery", "Hardware", "N/A", BATTERY_UNAVAILABLE)
      : availableItem("Battery", "Hardware", sources.hardware.battery),

    availabilityItem("Connection", "Platform", sources.network.connection, CONNECTION_UNAVAILABLE),
    availableItem("Online", "Platform", sources.network.online, true),
    availableItem("Touch", "Platform", sources.hardware.touch),
    availableItem("Max Touch Points", "Platform", sources.hardware.maxTouchPoints),
    availabilityItem("Vibration", "Platform", sources.hardware.vibration, VIBRATION_UNAVAILABLE),

    availableItem("Cookies", "Storage / Privacy", sources.storage.cookies),
    availabilityItem("LocalStorage", "Storage / Privacy", sources.storage.localStorage, LOCAL_STORAGE_BLOCKED),
    availabilityItem("SessionStorage", "Storage / Privacy", sources.storage.sessionStorage, SESSION_STORAGE_BLOCKED),
    availabilityItem("IndexedDB", "Storage / Privacy", sources.storage.indexedDB, INDEXED_DB_BLOCKED),
    availableItem("PDF Viewer", "Storage / Privacy", sources.storage.pdfViewer),
    availableItem("WebDriver", "Storage / Privacy", sources.features.webdriver),
    availableItem("DoNotTrack", "Storage / Privacy", sources.features.doNotTrack),
    availableItem("Referrer", "Storage / Privacy", sources.network.referrer),

    availabilityItem("WebAssembly", "Web APIs", sources.features.webAssembly, WEBASSEMBLY_UNAVAILABLE),
    secureContextApiItem("Service Worker", sources.features.serviceWorker),
    browserApiItem("Geolocation", sources.features.geolocation, GEOLOCATION_UNAVAILABLE),
    browserApiItem("Bluetooth", sources.features.bluetooth),
    browserApiItem("USB", sources.features.usb),
    browserApiItem("Serial", sources.features.serial),
  ];
}

export function groupDiagnosticsByCategory(
  items: DiagnosticItem[],
): Record<InfoCategory, DiagnosticItem[]> {
  const grouped = Object.fromEntries(
    CATEGORY_ORDER.map((category) => [category, [] as DiagnosticItem[]]),
  ) as Record<InfoCategory, DiagnosticItem[]>;

  for (const item of items) {
    grouped[item.category].push(item);
  }

  return grouped;
}
