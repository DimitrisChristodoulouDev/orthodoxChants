# Orthodox Chants App

Expo and React Native client for the Orthodox Chants library on Android, iOS, and web.

- Browse and search chants, albums, and musical scores. Play recordings with skip controls, a seek bar, and native background audio.
- Sign in with email verification, follow chanters and listeners, like recordings, request downloads, and get in-app notifications. Tap a notification banner to dismiss it.
- Contribute recordings, albums, and scores, edit your submissions, and manage requests for your private recordings. Share files you own.
- Admins can approve tracks, albums, and documents, apply proposed track edits, update recording and document metadata, moderate uploads, and manage recording names and biographies.

## Run locally

Run these commands from the native-app folder. Use Node.js 20.19 or newer.

```bash
npm ci
npm run typecheck
npx expo start
```

For the browser preview, run npx expo start --web. Set EXPO_PUBLIC_SITE_URL to the Laravel server in a local environment file, or enter the server URL on the first screen. Android and iOS require HTTPS. The browser build also accepts local loopback HTTP. For local sign-in at http://localhost:8081, point the app to http://localhost:8000 and set EXPO_WEB_ORIGIN=http://localhost:8081 in the Laravel environment.

The app intentionally omits audio splitting and archive screens.
