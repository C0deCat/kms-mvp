export const mockWorkerUrl = '/kms-mock-worker.js';

/**
 * A page whose navigation bypassed the mock worker has no controller. MSW would reload it, and a
 * browser that bypasses every load of that tab reloads forever (F-44). Ask the active worker to
 * claim the page first, so mocking starts in place.
 */
export async function claimUncontrolledPage(timeout = 3000) {
  if (!('serviceWorker' in navigator) || navigator.serviceWorker.controller) return;
  const registration = await navigator.serviceWorker.getRegistration();
  const active = registration?.active;
  if (!active || !active.scriptURL.endsWith(mockWorkerUrl)) return;
  const claimed = new Promise<void>((resolve) =>
    navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true }),
  );
  active.postMessage('KMS_CLAIM');
  await Promise.race([claimed, new Promise((resolve) => setTimeout(resolve, timeout))]);
}
