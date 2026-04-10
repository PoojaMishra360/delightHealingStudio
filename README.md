# Delight Healing Studio (React + Firebase)

A healing studio website built with React and Firebase Authentication.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Firebase deploy steps

```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

When prompted in `firebase init`, choose **Hosting**, then set build output directory to `dist`.
