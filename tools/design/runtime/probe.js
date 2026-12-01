// Probe injected into every artboard and component preview served locally.
// Collects errors and signals readiness in window.__dc for the viewer and tests.
(function () {
  if (window.__dc) return;
  var mode = window.__dcMode || 'preview';
  var listeners = [];
  var dc = {
    mode: mode,
    ready: false,
    errors: [],
    vals: null,
    tree: null,
    preview: null,
    error: function (kind, message) {
      dc.errors.push({ kind: kind, message: String(message) });
      if (origError) origError.call(console, '[dc:' + kind + '] ' + message);
    },
    onReady: function (fn) { if (dc.ready) fn(); else listeners.push(fn); },
    markReady: function () {
      var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      var finish = function () {
        if (dc.ready) return;
        dc.ready = true;
        listeners.splice(0).forEach(function (fn) { fn(); });
        window.dispatchEvent(new Event('dc:ready'));
      };
      // Two frames let React commit; hidden pages pause frames, so a timer backs them up.
      var timeout = new Promise(function (resolve) { setTimeout(resolve, 3000); });
      Promise.race([fonts, timeout]).then(function () {
        requestAnimationFrame(function () { requestAnimationFrame(finish); });
        setTimeout(finish, 200);
      });
    },
  };
  var origError = console.error;
  console.error = function () {
    var text = Array.prototype.map.call(arguments, function (a) {
      return a && a.message ? a.message : typeof a === 'string' ? a : (function () { try { return JSON.stringify(a); } catch (e) { return String(a); } })();
    }).join(' ');
    if (text.indexOf('[dc:') !== 0) dc.errors.push({ kind: 'console', message: text });
    return origError.apply(console, arguments);
  };
  window.addEventListener('error', function (e) {
    if (e.target && e.target !== window && (e.target.src || e.target.href)) {
      dc.errors.push({ kind: 'resource', message: 'Failed to load ' + (e.target.src || e.target.href) });
      return;
    }
    dc.errors.push({ kind: 'script', message: e.message || 'Script error' });
  }, true);
  window.addEventListener('unhandledrejection', function (e) {
    dc.errors.push({ kind: 'script', message: 'Unhandled rejection: ' + (e.reason && e.reason.message || e.reason) });
  });
  window.__dc = dc;

  if (mode === 'artboard') {
    document.documentElement.setAttribute('data-dc-loading', '');
    var style = document.createElement('style');
    style.textContent = 'html[data-dc-loading] x-dc{display:none}';
    document.head.appendChild(style);
  } else {
    window.addEventListener('load', function () { dc.markReady(); });
  }
})();
