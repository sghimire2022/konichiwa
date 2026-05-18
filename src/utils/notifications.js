/**
 * notifications.js — Web Notifications API wrapper
 *
 * Provides a safe, try/catch-wrapped interface for requesting notification
 * permission and scheduling daily reminder notifications.
 *
 * Requirements: 12.3, 12.4
 */

// ─── Permission ───────────────────────────────────────────────────────────────

/**
 * Requests notification permission from the browser.
 *
 * @returns {Promise<NotificationPermission>}
 *   Resolves to 'granted', 'denied', or 'default'.
 *   Resolves to 'denied' if the Notifications API is not supported.
 *
 * @example
 * const permission = await requestPermission();
 * if (permission === 'granted') { ... }
 */
export async function requestPermission() {
  try {
    if (!('Notification' in window)) {
      return 'denied';
    }
    // Already decided — return current state without prompting again
    if (Notification.permission !== 'default') {
      return Notification.permission;
    }
    const result = await Notification.requestPermission();
    return result;
  } catch (err) {
    console.warn('[notifications] requestPermission failed:', err);
    return 'denied';
  }
}

// ─── Scheduling ───────────────────────────────────────────────────────────────

// Internal handle for the pending notification timeout so it can be cancelled.
let _scheduledTimer = null;

/**
 * Schedules a local reminder notification for the given time today (or
 * tomorrow if the time has already passed today).
 *
 * The notification fires once. Call this function again each day (e.g. on
 * app load) to keep the reminder active.
 *
 * @param {number} hour   - Hour in 24-hour format (0–23)
 * @param {number} minute - Minute (0–59)
 * @returns {{ scheduled: boolean, msUntilFire: number | null, error: string | null }}
 *   `scheduled` is true when a timer was successfully set.
 *   `msUntilFire` is the milliseconds until the notification fires, or null.
 *   `error` contains a human-readable message if scheduling failed.
 *
 * @example
 * scheduleNotification(19, 30); // schedule for 7:30 PM
 */
export function scheduleNotification(hour, minute) {
  // Cancel any previously scheduled notification
  if (_scheduledTimer !== null) {
    clearTimeout(_scheduledTimer);
    _scheduledTimer = null;
  }

  try {
    if (!('Notification' in window)) {
      return { scheduled: false, msUntilFire: null, error: 'Notifications API not supported' };
    }

    if (Notification.permission !== 'granted') {
      return { scheduled: false, msUntilFire: null, error: 'Notification permission not granted' };
    }

    const msUntilFire = _msUntilNextOccurrence(hour, minute);

    _scheduledTimer = setTimeout(() => {
      _scheduledTimer = null;
      _fireNotification();
    }, msUntilFire);

    return { scheduled: true, msUntilFire, error: null };
  } catch (err) {
    console.warn('[notifications] scheduleNotification failed:', err);
    return { scheduled: false, msUntilFire: null, error: String(err) };
  }
}

/**
 * Cancels any pending scheduled notification timer.
 * Safe to call even if no timer is active.
 */
export function cancelScheduledNotification() {
  if (_scheduledTimer !== null) {
    clearTimeout(_scheduledTimer);
    _scheduledTimer = null;
  }
}

// ─── Internal helpers ─────────────────────────────────────────────────────────

/**
 * Computes the milliseconds from now until the next occurrence of hour:minute.
 * If the time has already passed today, returns the ms until tomorrow's occurrence.
 *
 * @param {number} hour
 * @param {number} minute
 * @returns {number} milliseconds (always > 0)
 */
function _msUntilNextOccurrence(hour, minute) {
  const now = new Date();
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hour,
    minute,
    0,
    0,
  );

  let ms = target.getTime() - now.getTime();

  // If the time has already passed today, schedule for tomorrow
  if (ms <= 0) {
    ms += 24 * 60 * 60 * 1000;
  }

  return ms;
}

/**
 * Fires the actual browser notification.
 * Wrapped in try/catch so a runtime error never surfaces to the user.
 */
function _fireNotification() {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') {
      return;
    }
    // eslint-disable-next-line no-new
    new Notification('Konichiwa — Time to study! 🎌', {
      body: "Don't break your streak. Your daily review is waiting.",
      icon: '/favicon.svg',
      tag: 'konichiwa-daily-reminder', // replaces any existing notification with the same tag
    });
  } catch (err) {
    console.warn('[notifications] Failed to fire notification:', err);
  }
}
