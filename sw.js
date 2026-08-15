// الاستماع وتوليد الإشعارات خارج نطاق المتصفح
self.addEventListener('push', function(event) {
    let payload = {
        title: "NOTIFICATION_ALERT",
        body: "يا منير يا فاشل - تنبيه جديد من النظام"
    };

    if (event.data) {
        try {
            payload = event.data.json();
        } catch (e) {
            payload.body = event.data.text();
        }
    }

    const options = {
        body: payload.body,
        icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230d1117'/><circle cx='50' cy='50' r='30' fill='%2300ff66'/></svg>",
        dir: "rtl",
        vibrate: [300, 100, 300]
    };

    event.waitUntil(
        self.registration.showNotification(payload.title, options)
    );
});

// التعامل مع النقر على الإشعار من شاشة الجهاز أو الهاتف
self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then(clientList => {
            if (clientList.length > 0) {
                return clientList[0].focus();
            }
            return clients.openWindow('/');
        })
    );
});