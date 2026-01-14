export default () => {
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function (OneSignal) {
    console.log("OneSignal: Initializing...");

    await OneSignal.init({
      appId: "1f3de9d3-613b-4fe6-bdff-42c64301c25a",
      safari_web_id: "web.onesignal.auto.313afc18-65a3-4cb5-bd8a-eabd69c6e4d8",
      notifyButton: {
        enable: true,
      },
      allowLocalhostAsSecureOrigin: true,
    });

    console.log("OneSignal: Initialized");

    // Check if user is subscribed
    const isPushSupported = OneSignal.Notifications.isPushSupported();
    const permission = await OneSignal.Notifications.permission;

    console.log("OneSignal: Push Supported:", isPushSupported);
    console.log("OneSignal: Permission:", permission);

    if (permission === "default") {
      console.log("OneSignal: Requesting permission...");
      // For testing: automatically ask for permission
      OneSignal.Slidedown.promptPush();
    }

    OneSignal.Notifications.addEventListener(
      "foregroundWillDisplay",
      function (event) {
        console.log("OneSignal: Notification received in foreground", event);

        // Use native browser API to force display the notification
        // since OneSignal might suppress it when the tab is focused.
        try {
          const notif = event.notification;
          new Notification(notif.title, {
            body: notif.body,
            icon: notif.icon,
            // You can add more properties here like image, tag, etc. if available in notif
          });
        } catch (e) {
          console.error("OneSignal: Failed to display native notification", e);
        }
      }
    );
  });
};
