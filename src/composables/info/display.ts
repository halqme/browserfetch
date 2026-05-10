/**
 * Screen, display, theme, and locale timezone
 */

export function getScreenInfo(): string {
  return `${window.screen.width}x${window.screen.height}`;
}

export function getScreenOrientation(): string {
  try {
    const o = (
      screen as Screen & { orientation?: { type: string; angle: number } }
    ).orientation;
    if (!o) return "N/A";
    return `${o.type} (${o.angle}°)`;
  } catch {
    return "N/A";
  }
}

export function getScreenColorDepth(): string {
  return `${window.screen.colorDepth}-bit`;
}

export function getPixelRatio(): string {
  return `${window.devicePixelRatio}x`;
}

export function getColorScheme(): string {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "Dark"
    : "Light";
}

export function getTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "Unknown";
  }
}
