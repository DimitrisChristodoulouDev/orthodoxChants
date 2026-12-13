# Orthodox Chants Website

A bilingual Greek and English library for discovering, listening to, and contributing Orthodox chant recordings and musical scores.

## Features

- Search recordings by title, chanter, mode, occasion, or year. Browse albums and featured chanters.
- Play recordings in the site player with a seek bar, 15-second skip controls, and mute. Open related scores and preview or download documents.
- Sign in with an emailed verification code. Like recordings and profiles, follow chanters, and receive in-app notifications.
- Upload recordings and scores, review your submissions, and manage download requests for private recordings.
- Review uploads and proposed changes, manage users, and restore eligible deleted files from the admin area.

## Run locally

From the repository root, enter the website folder:

```bash
cd website
composer setup
php artisan serve
```

This project uses PHP 8.3 or later, Composer, Node.js, and npm. The example environment uses SQLite. For local sign-in, configure the mailer in `.env` to use a local SMTP inbox and set `CHANT_ADMIN_EMAIL` to the administrator’s email address. Open [http://localhost:8000](http://localhost:8000).

Run the Laravel tests from this directory with `php artisan test`.

## Deploy

Use website/ as the application and build directory and website/public/ as the web server document root. Keep the environment file, database, and uploaded files in persistent storage. The Expo app lives in the sibling native-app/ directory.
