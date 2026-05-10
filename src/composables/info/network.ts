/**
 * Network, hostname, connectivity
 */

export function getHostname(): string {
  return window.location.hostname || "Unknown";
}

export function getOnlineStatus(): string {
  return navigator.onLine ? "Online" : "Offline";
}

export function getConnection(): string {
  const conn = (
    navigator as Navigator & { connection?: { effectiveType?: string } }
  ).connection;
  return conn?.effectiveType || "N/A";
}

export function getReferrer(): string {
  return document.referrer || "None";
}
