export type InfoStatus = "available" | "conditional" | "unavailable";

export type InfoCategory =
  | "System"
  | "Browser"
  | "Display"
  | "Hardware"
  | "Platform"
  | "Storage / Privacy"
  | "Web APIs";

export interface InfoItem {
  label: string;
  value: string | number;
}

export interface DiagnosticItem {
  label: string;
  category: InfoCategory;
  value: string | number;
  status: InfoStatus;
  reason?: string;
  showOnTop: boolean;
}

export interface DiagnosticSources {
  os: string;
  host: string;
  browser: {
    engine: string;
    browser: string;
    version: string;
  };
  display: {
    resolution: string;
    orientation: string;
    colorDepth: string | number;
    pixelRatio: string | number;
    theme: string;
  };
  platform: string;
  hardware: {
    cpuCores: string | number;
    memory: string;
    jsMemory: string;
    gpu: string;
    gpuVendor: string;
    webgl: string;
    battery: string | null;
    touch: string;
    maxTouchPoints: string | number;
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
