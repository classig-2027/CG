self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("push", e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title ? "ClassiG! • " + d.title : "ClassiG!", { body: d.body || "", icon: "icon-192.png" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then(l => l.length ? l[0].focus() : clients.openWindow(self.registration.scope)));
});
