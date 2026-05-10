/**
 * Storage APIs and cookie information
 */

export function getCookies(): string {
  return document.cookie ? "Enabled" : "Disabled";
}

export function getLocalStorage(): string {
  try {
    return localStorage ? "Available" : "N/A";
  } catch {
    return "Blocked";
  }
}

export function getSessionStorage(): string {
  try {
    return sessionStorage ? "Available" : "N/A";
  } catch {
    return "Blocked";
  }
}

export function getIndexedDB(): string {
  return window.indexedDB ? "Available" : "N/A";
}

export function getPDFViewer(): string {
  return navigator.pdfViewerEnabled ? "Yes" : "No";
}
