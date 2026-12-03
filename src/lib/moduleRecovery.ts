const RECOVERY_KEY = "astraline:module-recovery";
const RECOVERY_COOLDOWN_MS = 60_000;

export function isModuleLoadError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /Importing a module script failed|Failed to fetch dynamically imported module|error loading dynamically imported module|Loading chunk .* failed|Unable to preload CSS/i.test(message);
}

// A deployment can replace the chunks an already-open tab is trying to load.
// Reload once to get the current entry point, never repeatedly on a bad network.
export function recoverModuleLoad(error: unknown): boolean {
  if (!isModuleLoadError(error) || !navigator.onLine) return false;
  try {
    const now = Date.now();
    const previous = Number(sessionStorage.getItem(RECOVERY_KEY));
    if (previous > 0 && now - previous < RECOVERY_COOLDOWN_MS) return false;
    sessionStorage.setItem(RECOVERY_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    // If storage is unavailable, don't risk a reload loop.
    return false;
  }
}

export function installModuleRecovery(): void {
  window.addEventListener("vite:preloadError", (event) => {
    const preloadEvent = event as Event & { payload: unknown };
    if (recoverModuleLoad(preloadEvent.payload)) event.preventDefault();
  });
}