/**
 * CPU, memory, GPU, touch, and battery
 */

export function getHardwareConcurrency(): number {
  return navigator.hardwareConcurrency || 0;
}

export function getDeviceMemory(): string {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return nav.deviceMemory ? `${nav.deviceMemory} GB` : "Unknown";
}

export function getJSMemory(): string {
  try {
    const mem = (
      performance as Performance & {
        memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number };
      }
    ).memory;
    if (mem) {
      const used = Math.round(mem.usedJSHeapSize / 1024 / 1024);
      const total = Math.round(mem.jsHeapSizeLimit / 1024 / 1024);
      return `${used} MB / ${total} MB`;
    }
    return "N/A";
  } catch {
    return "N/A";
  }
}

export function getGPUInfo(): string {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") as WebGLRenderingContext | null;
    if (!gl) return "Not available";
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    if (!debugInfo) return "Not available";
    return gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
  } catch {
    return "Not available";
  }
}

export function getGPUVendor(): string {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") as WebGLRenderingContext | null;
    if (!gl) return "N/A";
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    if (!debugInfo) return "N/A";
    return gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
  } catch {
    return "N/A";
  }
}

export function getWebGLVersion(): string {
  try {
    const canvas = document.createElement("canvas");
    if (canvas.getContext("webgl2")) return "WebGL 2.0";
    if (canvas.getContext("webgl")) return "WebGL 1.0";
    return "N/A";
  } catch {
    return "N/A";
  }
}

export function getTouchSupport(): string {
  return "ontouchstart" in window ? "Yes" : "No";
}

export function getMaxTouchPoints(): number {
  return navigator.maxTouchPoints ?? 0;
}

export function getVibration(): string {
  return "vibrate" in navigator ? "Supported" : "N/A";
}

export async function getBatteryInfo(): Promise<string> {
  try {
    if ("getBattery" in navigator) {
      const battery = await (
        navigator as Navigator & {
          getBattery: () => Promise<{
            level: number;
            charging: boolean;
          }>;
        }
      ).getBattery();
      const level = Math.round(battery.level * 100);
      const status = battery.charging ? "Charging" : "Discharging";
      return `${level}% (${status})`;
    }
    return "N/A";
  } catch {
    return "N/A";
  }
}
