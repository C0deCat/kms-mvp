// Live reload client injected into served artboards and previews.
(function () {
  if (window.__dcReload || !window.EventSource) return;
  window.__dcReload = true;
  var source = new EventSource('/__dc/events');
  source.addEventListener('change', function () { location.reload(); });
})();
