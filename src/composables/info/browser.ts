/**
 * Browser identification, engine, vendor, language
 */

export function getBrowserInfo(): { browser: string; version: string } {
  const ua = navigator.userAgent;
  const browsers = [
    { name: "Chrome", regex: /(?!.*Chromium).*Chrome\/(\d+)/ },
    { name: "Firefox", regex: /Firefox\/(\d+)/ },
    { name: "Safari", regex: /Version\/(\d+).*Safari/ },
    { name: "Edge", regex: /Edg\/(\d+)/ },
    { name: "Opera", regex: /OPR\/(\d+)/ },
  ];

  for (const browser of browsers) {
    const match = ua.match(browser.regex);
    if (match) return { browser: browser.name, version: match[1] };
  }
  return { browser: "Unknown", version: "Unknown" };
}

export function getBrowserEngine(): string {
  const ua = navigator.userAgent;
  if (ua.includes("Edg") || ua.includes("Edge")) return "Blink";
  if (/Chrome/.test(ua) && !/Chromium/.test(ua)) return "Blink";
  if (ua.includes("Firefox")) return "Gecko";
  if (/Safari/.test(ua) && !/Chrome/.test(ua)) return "WebKit";
  return "Unknown";
}

export function getVendor(): string {
  const nav = navigator as Navigator & {
    userAgentData?: {
      brands: { brand: string; version: string }[];
      platform: string;
    };
  };
  if (nav.userAgentData?.brands && nav.userAgentData.brands.length > 0) {
    const brand = nav.userAgentData.brands[0].brand.toLowerCase();
    const vendorMap: Record<string, string> = {
      google: "Google Inc.",
      apple: "Apple Computer, Inc.",
      microsoft: "Microsoft",
      firefox: "",
      opera: "Opera Software",
    };
    return vendorMap[brand] || brand;
  }

  const ua = navigator.userAgent;
  if (ua.includes("Chrome")) return "Google Inc.";
  if (ua.includes("Safari") && !ua.includes("Chrome"))
    return "Apple Computer, Inc.";
  if (ua.includes("Firefox")) return "";
  if (ua.includes("Edg")) return "Microsoft";
  if (ua.includes("OPR") || ua.includes("Opera")) return "Opera Software";

  return "Unknown";
}

export function getUserAgent(): string {
  return navigator.userAgent;
}

export function getLanguage(): string {
  return navigator.language || "Unknown";
}

export function getLanguages(): string {
  return navigator.languages?.join(", ") || "Unknown";
}
