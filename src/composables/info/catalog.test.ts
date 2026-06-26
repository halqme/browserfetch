import { describe, expect, it } from "vitest";
import { buildDiagnostics, groupDiagnosticsByCategory } from "./catalog";

describe("buildDiagnostics", () => {
  it("marks top items and unavailable APIs", () => {
    const diagnostics = buildDiagnostics({
      os: "macOS",
      host: "local",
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
        localStorage: "Blocked",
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
    });

    expect(diagnostics.filter((item) => item.showOnTop).map((item) => item.label)).toEqual([
      "OS",
      "Host",
      "Browser",
      "Resolution",
      "CPU Cores",
      "Memory",
      "GPU",
      "Theme",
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
    expect(diagnostics.find((item) => item.label === "Referrer")).toMatchObject({
      status: "available",
      value: "None",
    });
  });

  it("marks unavailable memory and gpu with reasons", () => {
    const diagnostics = buildDiagnostics({
      os: "macOS",
      host: "local",
      browser: { engine: "WebKit", browser: "Safari", version: "18" },
      display: {
        resolution: "1440x900",
        orientation: "landscape",
        colorDepth: "24-bit",
        pixelRatio: "2x",
        theme: "Dark",
      },
      hardware: {
        cpuCores: 8,
        memory: "Unknown",
        jsMemory: "N/A",
        gpu: "Not available",
        gpuVendor: "N/A",
        webgl: "N/A",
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
        localStorage: "Blocked",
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
});

describe("groupDiagnosticsByCategory", () => {
  it("groups diagnostics by category", () => {
    const grouped = groupDiagnosticsByCategory(
      buildDiagnostics({
        os: "macOS",
        host: "local",
        browser: { engine: "WebKit", browser: "Safari", version: "18" },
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
          localStorage: "Blocked",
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
      }),
    );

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
  });
});
