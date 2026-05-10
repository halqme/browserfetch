/**
 * OS and platform detection
 */

export function getOSInfo(): string {
  const ua = navigator.userAgent;
  const osMap: Record<string, string> = {
    "Windows 11": "Windows 11",
    "Windows 10": "Windows 10",
    Mac: "macOS",
    Linux: "Linux",
    Android: "Android",
    iPhone: "iOS",
    iPad: "iPadOS",
  };

  for (const [key, value] of Object.entries(osMap)) {
    if (ua.includes(key)) return value;
  }
  return "Unknown";
}

export function getPlatform(): string {
  const nav = navigator as Navigator & {
    userAgentData?: {
      brands: { brand: string; version: string }[];
      platform: string;
    };
  };
  if (nav.userAgentData?.platform) {
    const platform = nav.userAgentData.platform;
    const platformMap: Record<string, string> = {
      Windows: "Win32",
      Mac: "MacIntel",
      Linux: "Linux x86_64",
      iOS: "iPhone",
      Android: "Linux armv8l",
    };
    return platformMap[platform] || platform;
  }
  return navigator.platform || "Unknown";
}
