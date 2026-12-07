/* KMS prototype mock worker: the generated MSW worker, plus a claim request for pages whose
   navigation bypassed the worker (a hard reload, or a Firefox tab opened by Playwright). F-44. */
importScripts('./mockServiceWorker.js')

self.addEventListener('message', (event) => {
  if (event.data === 'KMS_CLAIM') event.waitUntil(self.clients.claim())
})
