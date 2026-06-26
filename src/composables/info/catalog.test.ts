import { describe, expect, it } from "vitest";
import { buildDiagnostics, groupDiagnosticsByCategory } from "./catalog";
import type { DiagnosticSources } from "./types";

const baseSources: DiagnosticSources = {
  os: "macOS",
  host: "local",
  platform: "MacIntel",
  browser: {
    engine: "WebKit",
    browser: "Safari",
    version: "18",
  },
  display: {
    resolution: "1440x900",
    orientation: "landscape",
    colorDepth: "24-bit",
    pixelRatio: "2x",
    theme: "Dark",
  },
  hardware: {
    cpuCores: 8,
    memory: "16 GB",
    jsMemory: "N/A",
    gpu: "Apple GPU",
    gpuVendor: "Apple",
    webgl: "WebGL 2.0",
    battery: null,
    touch: "Yes",
    maxTouchPoints: 5,
    vibration: "Supported",
  },
  network: {
    connection: "wifi",
    online: "Online",
    referrer: "None",
  },
  storage: {
    cookies: "Enabled",
    localStorage: "Available",
    sessionStorage: "Available",
    indexedDB: "Available",
    pdfViewer: "Yes",
  },
  features: {
    webdriver: "No",
    doNotTrack: "Disabled",
    webAssembly: "Available",
    serviceWorker: "Available",
    geolocation: "Available",
    bluetooth: "N/A",
    usb: "N/A",
    serial: "N/A",
  },
};

describe("buildDiagnostics", () => {
  it("marks top items and unavailable APIs", () => {
    const diagnostics = buildDiagnostics({
      ...baseSources,
      storage: {
        ...baseSources.storage,
        localStorage: "Blocked",
      },
    });

    expect(diagnostics.filter((item) => item.showOnTop).map((item) => item.label)).toEqual([
      "OS",
      "Host",
      "Browser",
      "Browser Engine",
      "Resolution",
      "CPU Cores",
      "Memory",
      "GPU",
      "Theme",
      "Platform",
      "Online",
    ]);
    expect(diagnostics.find((item) => item.label === "USB")).toMatchObject({
      status: "unavailable",
      reason: "Browser API not supported",
    });
    expect(diagnostics.find((item) => item.label === "Geolocation")).toMatchObject({
      status: "conditional",
      reason: "Permission or secure context required",
    });
    expect(diagnostics.find((item) => item.label === "LocalStorage")).toMatchObject({
      status: "unavailable",
      reason: "Storage access blocked",
    });
    expect(diagnostics.find((item) => item.label === "IndexedDB")).toMatchObject({
      status: "available",
      value: "Available",
    });
    expect(diagnostics.find((item) => item.label === "Referrer")).toMatchObject({
      status: "available",
      value: "None",
    });
    expect(diagnostics.some((item) => item.label === "Platform" && item.category === "Platform")).toBe(true);
  });

  it("marks unavailable memory and gpu with reasons", () => {
    const diagnostics = buildDiagnostics({
      ...baseSources,
      hardware: {
        ...baseSources.hardware,
        memory: "Unknown",
        gpu: "Not available",
        gpuVendor: "N/A",
        webgl: "N/A",
      },
    });

    expect(diagnostics.find((item) => item.label === "CPU Cores")).toMatchObject({
      status: "available",
      value: 8,
    });
    expect(diagnostics.find((item) => item.label === "Memory")).toMatchObject({
      status: "unavailable",
      reason: "Device Memory API not supported",
    });
    expect(diagnostics.find((item) => item.label === "GPU")).toMatchObject({
      status: "unavailable",
      reason: "WebGL renderer not available",
    });
  });

  it("marks unavailable identity and orientation values", () => {
    const diagnostics = buildDiagnostics({
      ...baseSources,
      os: "Unknown",
      host: "Unknown",
      platform: "Unknown",
      browser: {
        engine: "Unknown",
        browser: "Unknown",
        version: "Unknown",
      },
      display: {
        ...baseSources.display,
        orientation: "N/A",
      },
    });

    expect(diagnostics.find((item) => item.label === "OS")).toMatchObject({
      status: "unavailable",
      reason: "Operating system could not be identified",
    });
    expect(diagnostics.find((item) => item.label === "Host")).toMatchObject({
      status: "unavailable",
      reason: "Hostname not available",
    });
    expect(diagnostics.find((item) => item.label === "Browser")).toMatchObject({
      status: "unavailable",
      reason: "Browser could not be identified",
    });
    expect(diagnostics.find((item) => item.label === "Browser Engine")).toMatchObject({
      status: "unavailable",
      reason: "Browser engine could not be identified",
    });
    expect(diagnostics.find((item) => item.label === "Orientation")).toMatchObject({
      status: "unavailable",
      reason: "Screen orientation API not available",
    });
    expect(diagnostics.find((item) => item.label === "Platform")).toMatchObject({
      status: "unavailable",
      reason: "Platform not available",
    });
  });
});

describe("groupDiagnosticsByCategory", () => {
  it("groups diagnostics by category", () => {
    const grouped = groupDiagnosticsByCategory(buildDiagnostics(baseSources));

    expect(Object.keys(grouped)).toEqual([
      "System",
      "Browser",
      "Display",
      "Hardware",
      "Platform",
      "Storage / Privacy",
      "Web APIs",
    ]);
    expect(grouped["System"].map((item) => item.label)).toEqual(["OS", "Host"]);
    expect(grouped["Platform"].map((item) => item.label)).toEqual([
      "Platform",
      "Connection",
      "Online",
      "Touch",
      "Max Touch Points",
      "Vibration",
    ]);
  });
});
