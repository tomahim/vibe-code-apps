// Registers the app's service worker and points the page at its manifest.
// Both files live under /apps/chess-lessons/ so the worker's scope stays inside the app.
const APP_PATH = "/apps/chess-lessons";

export function setupPwa() {
  if (typeof document === "undefined") return;

  const manifestHref = `${APP_PATH}/manifest.webmanifest`;
  if (!document.querySelector(`link[rel="manifest"][href="${manifestHref}"]`)) {
    const link = document.createElement("link");
    link.rel = "manifest";
    link.href = manifestHref;
    document.head.appendChild(link);
  }
  const icon = document.querySelector('link[rel="icon"]');
  if (icon) icon.href = `${APP_PATH}/icon.svg`;

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(`${APP_PATH}/sw.js`, { scope: `${APP_PATH}/` }).catch(() => {
        // Plain-HTTP origins cannot register a worker; the app still works online.
      });
    });
  }
}

export function canInstall() {
  return typeof window !== "undefined" && "serviceWorker" in navigator && window.isSecureContext;
}
