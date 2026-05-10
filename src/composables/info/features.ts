/**
 * Privacy settings and Web API feature detection
 */

export function getDoNotTrack(): string {
  return navigator.doNotTrack === "1" ? "Enabled" : "Disabled";
}

export function getWebDriver(): string {
  return (navigator as Navigator & { webdriver?: boolean }).webdriver
    ? "Yes"
    : "No";
}

export function getWebAssembly(): string {
  return typeof WebAssembly === "object" ? "Available" : "N/A";
}

export function getServiceWorker(): string {
  return "serviceWorker" in navigator ? "Available" : "N/A";
}

export function getGeolocation(): string {
  return "geolocation" in navigator ? "Available" : "N/A";
}

export function getBluetooth(): string {
  return "bluetooth" in navigator ? "Available" : "N/A";
}

export function getUSB(): string {
  return "usb" in navigator ? "Available" : "N/A";
}

export function getSerial(): string {
  return "serial" in navigator ? "Available" : "N/A";
}
