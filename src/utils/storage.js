export function getItem(key, fallback = null) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export function setItem(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota exceeded or private mode */ }
}

export function removeItem(key) {
  try { localStorage.removeItem(key); } catch { /* noop */ }
}
