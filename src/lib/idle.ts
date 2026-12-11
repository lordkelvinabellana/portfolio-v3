/* Runs `fn` when the browser is idle (or after `timeout` ms at the latest). Returns a cancel. */
export function whenIdle(fn: () => void, timeout = 2000) {
  // Safari has no requestIdleCallback; a short timer is close enough there.
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, Math.min(timeout, 300));
  return () => window.clearTimeout(id);
}
