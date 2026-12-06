/**
 * Microsoft Clarity Analytics Helper Utility
 * Safe wrappers to ensure no errors if Clarity script is blocked, delayed, or unavailable.
 */

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

/**
 * Sets a custom tag in Microsoft Clarity.
 * Example: trackClarityTag('aktif_ders', 'BM101')
 */
export function trackClarityTag(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined' && typeof window.clarity === 'function') {
      window.clarity('set', key, value);
    }
  } catch {
    // Fail silently without disturbing app execution
  }
}

/**
 * Fires a custom event in Microsoft Clarity.
 * Example: trackClarityEvent('ders_secildi')
 */
export function trackClarityEvent(eventName: string): void {
  try {
    if (typeof window !== 'undefined' && typeof window.clarity === 'function') {
      window.clarity('event', eventName);
    }
  } catch {
    // Fail silently without disturbing app execution
  }
}
