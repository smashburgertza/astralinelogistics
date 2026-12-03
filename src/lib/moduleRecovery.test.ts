import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installModuleRecovery, isModuleLoadError, recoverModuleLoad } from "./moduleRecovery";

describe("module download recovery", () => {
  const reload = vi.fn();
  let storage: Map<string, string>;

  beforeEach(() => {
    storage = new Map();
    reload.mockClear();
    vi.stubGlobal("window", new EventTarget());
    Object.assign(window, { location: { reload } });
    vi.stubGlobal("navigator", { onLine: true });
    vi.stubGlobal("sessionStorage", {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  it.each([
    "Importing a module script failed.",
    "Failed to fetch dynamically imported module: /assets/Dashboard.js",
    "error loading dynamically imported module",
    "Unable to preload CSS for /assets/Dashboard.css",
  ])("recognizes download failure: %s", (message) => {
    expect(isModuleLoadError(new TypeError(message))).toBe(true);
  });

  it("reloads only once for repeated failures", () => {
    const error = new TypeError("Importing a module script failed.");
    expect(recoverModuleLoad(error)).toBe(true);
    expect(recoverModuleLoad(error)).toBe(false);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("does not reload for unrelated errors", () => {
    expect(recoverModuleLoad(new Error("Cannot read properties of undefined"))).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });

  it("does not reload offline", () => {
    vi.stubGlobal("navigator", { onLine: false });
    expect(recoverModuleLoad(new Error("Importing a module script failed."))).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });

  it("does not loop when session storage is unavailable", () => {
    vi.stubGlobal("sessionStorage", { getItem: () => { throw new Error("Blocked"); } });
    expect(recoverModuleLoad(new Error("Importing a module script failed."))).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });

  it("handles Vite preload failures before they reach React", () => {
    installModuleRecovery();
    const event = Object.assign(new Event("vite:preloadError", { cancelable: true }), {
      payload: new Error("Failed to fetch dynamically imported module: /assets/Dashboard.js"),
    });
    window.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(reload).toHaveBeenCalledTimes(1);
  });
});