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

const UNAVAILABLE = "Browser API not supported";
const PERMISSION_REQUIRED = "Permission or secure context required";
const SECURE_CONTEXT_REQUIRED = "Secure context required";
const BATTERY_UNAVAILABLE = "Battery API not supported";

function isUnavailableValue(value: string | number | null): boolean {
  const normalized = String(value ?? "").trim().toLowerCase();
  return ["", "n/a", "na", "—", "unknown", "blocked", "none", "not available"].includes(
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
  return item({
    label,
    category,
    value,
    status: isUnavailableValue(value) ? "unavailable" : "available",
    showOnTop,
  });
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

function unavailableItem(
  label: string,
  category: InfoCategory,
  value: string | number,
  reason: string,
  showOnTop = false,
): DiagnosticItem {
  return item({ label, category, value, status: "unavailable", reason, showOnTop });
}

function browserApiItem(label: string, value: string): DiagnosticItem {
  return isUnavailableValue(value)
    ? unavailableItem(label, "Web APIs", value, UNAVAILABLE)
    : conditionalItem(label, "Web APIs", value, PERMISSION_REQUIRED);
}

function secureContextApiItem(label: string, value: string): DiagnosticItem {
  return isUnavailableValue(value)
    ? unavailableItem(label, "Web APIs", value, UNAVAILABLE)
    : conditionalItem(label, "Web APIs", value, SECURE_CONTEXT_REQUIRED);
}

export function buildDiagnostics(sources: DiagnosticSources): DiagnosticItem[] {
  return [
    availableItem("OS", "System", sources.os, true),
    availableItem("Host", "System", sources.host, true),

    availableItem(
      "Browser",
      "Browser",
      `${sources.browser.browser} ${sources.browser.version}`,
      true,
    ),
    availableItem("Browser Engine", "Browser", sources.browser.engine),

    availableItem("Resolution", "Display", sources.display.resolution, true),
    availableItem("Orientation", "Display", sources.display.orientation),
    availableItem("Color Depth", "Display", sources.display.colorDepth),
    availableItem("Pixel Ratio", "Display", sources.display.pixelRatio),

    availableItem("CPU Cores", "Hardware", sources.hardware.cpuCores, true),
    availableItem("Memory", "Hardware", sources.hardware.memory, true),
    availableItem("JS Heap", "Hardware", sources.hardware.jsMemory),
    availableItem("GPU", "Hardware", sources.hardware.gpu, true),
    availableItem("Theme", "Display", sources.display.theme, true),
    availableItem("GPU Vendor", "Hardware", sources.hardware.gpuVendor),
    availableItem("WebGL", "Hardware", sources.hardware.webgl),
    sources.hardware.battery === null
      ? unavailableItem("Battery", "Hardware", "N/A", BATTERY_UNAVAILABLE)
      : availableItem("Battery", "Hardware", sources.hardware.battery),

    availableItem("Connection", "Platform", sources.network.connection),
    availableItem("Online", "Platform", sources.network.online),
    availableItem("Touch", "Platform", sources.hardware.touch),
    availableItem("Max Touch Points", "Platform", sources.hardware.maxTouchPoints),
    availableItem("Vibration", "Platform", sources.hardware.vibration),

    availableItem("Cookies", "Storage / Privacy", sources.storage.cookies),
    availableItem("LocalStorage", "Storage / Privacy", sources.storage.localStorage),
    availableItem("SessionStorage", "Storage / Privacy", sources.storage.sessionStorage),
    availableItem("IndexedDB", "Storage / Privacy", sources.storage.indexedDB),
    availableItem("PDF Viewer", "Storage / Privacy", sources.storage.pdfViewer),
    availableItem("WebDriver", "Storage / Privacy", sources.features.webdriver),
    availableItem("DoNotTrack", "Storage / Privacy", sources.features.doNotTrack),
    availableItem("Referrer", "Storage / Privacy", sources.network.referrer),

    availableItem("WebAssembly", "Web APIs", sources.features.webAssembly),
    secureContextApiItem("Service Worker", sources.features.serviceWorker),
    browserApiItem("Geolocation", sources.features.geolocation),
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
