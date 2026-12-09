// Custom Service Worker Extension for "elArjawy Sholat"
// Handles Lock Screen Notifications, Heads-Up Banners, and Quick Action Buttons

self.addEventListener('notificationclick', function (event) {
  const notification = event.notification;
  const action = event.action || 'open';
  const data = notification.data || {};

  notification.close();

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
      // Broadcast action to any open window client
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        client.postMessage({
          type: 'NOTIFICATION_ACTION',
          action: action,
          tag: notification.tag,
          data: data,
        });
      }

      // Focus existing window or open a new one (unless user only tapped stop_adzan)
      if (clientList.length > 0) {
        const targetClient = clientList.find((c) => c.focused) || clientList[0];
        if (targetClient && 'focus' in targetClient) {
          return targetClient.focus();
        }
      } else if (self.clients.openWindow && action !== 'stop_adzan') {
        return self.clients.openWindow('/');
      }
    })
  );
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const { title, options } = event.data;
    if (title && self.registration && self.registration.showNotification) {
      event.waitUntil(self.registration.showNotification(title, options || {}));
    }
  }
});
