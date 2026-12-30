// Notifications were removed (2026-12-30). Browsers that registered this worker before then
// pick up this version on their next visit: it cancels the push subscription (in Lomu too)
// and unregisters itself. Safe to delete this file in a few months.
var params = new URL(self.location.href).searchParams;
var API = params.get('api') || '';
var TOKEN = params.get('t') || '';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    self.registration.pushManager.getSubscription().then(function (sub) {
      if (!sub) return;
      var endpoint = sub.endpoint;
      return sub.unsubscribe().then(function () {
        if (!API || !TOKEN) return;
        return fetch(API + '/push/unsubscribe', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + TOKEN }, body: JSON.stringify({ endpoint: endpoint }) });
      });
    }).catch(function () {}).then(function () { return self.registration.unregister(); })
  );
});
