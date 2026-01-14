## Features
- **Push Notifications**: Integrated OneSignal Web Push SDK with foreground notification support.

## Setup & Installation

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Access the site at `http://localhost:3000`.

3.  **Build for Production**:
    ```bash
    npm run generate
    ```
    The static site will be generated in the `dist/` directory.

4.  **Preview Production Build**:
    ```bash
    npx serve dist
    ```

## OneSignal Configuration

The project is configured for OneSignal Web Push.

*   **App ID**: `<FILL THIS OUT>`
*   **Service Worker**: Located at `static/OneSignalSDKWorker.js` (served at root).
*   **Plugin**: `plugins/onesignal.client.js` handles initialization and foreground notification display.

### Triggering a Notification

Use the provided helper script to test push notifications:

```bash
sh trigger_notification.sh
```

Ensure you have updated the `included_segments` in the script if you are targeting specific users (e.g., "Total Subscriptions" vs "Test Users").

## Project Structure

*   `layouts/default.vue`: Main layout with header and tab navigation.
*   `pages/`: Application views (Home, Projects, Contact).
*   `plugins/onesignal.client.js`: Client-side logic for OneSignal integration.
*   `static/`: Static assets, including the OneSignal Service Worker.
*   `tailwind.config.js`: Tailwind CSS configuration.
