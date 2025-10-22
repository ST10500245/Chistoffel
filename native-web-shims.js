// Minimal shims to satisfy runtime lookups that expect native modules (PlatformConstants/TurboModuleRegistry)
// This file is intentionally small and only used for web development to avoid crashes.
(function () {
  try {
    const g = typeof globalThis !== 'undefined' ? globalThis : window;

    // Add a debug marker so we can see this file executed in the browser console
    if (!g.__NATIVE_WEB_SHIMS_LOADED__) {
      g.__NATIVE_WEB_SHIMS_LOADED__ = true;
      if (typeof console !== 'undefined' && console.debug) {
        console.debug('[native-web-shims] loaded');
      }
    }

    if (!g.TurboModuleRegistry) {
      g.TurboModuleRegistry = {
        getEnforcing: function (name) {
          if (name === 'PlatformConstants') {
            return {
              os: 'web',
              reactNativeVersion: { major: 0, minor: 0, patch: 0 },
            };
          }
          // return a harmless stub for other requests
          return {};
        },
      };
    }

    if (!g.NativeModules) {
      g.NativeModules = {};
    }

    if (!g.NativeModules.PlatformConstants) {
      g.NativeModules.PlatformConstants = {
        os: 'web',
        reactNativeVersion: { major: 0, minor: 0, patch: 0 },
      };
    }
  } catch (e) {
    // ignore in environments where globals cannot be set
  }
})();
      
