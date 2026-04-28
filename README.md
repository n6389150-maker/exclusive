# Exclusive E-commerce (React + Vite)

Exclusive is a modern e-commerce frontend built with React, Vite, Firebase, Tailwind CSS, and i18n support (EN/RU).  
It includes product browsing, cart, checkout, order persistence to Firestore, authentication-aware flows, and responsive UI.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS
- Firebase (Auth, Firestore, Storage, Analytics)
- React Router
- i18next + react-i18next + language detector
- React Toastify

## Production Checklist

1. Dependencies are configured in `package.json`:
- `firebase`
- `react-router-dom`
- `i18next`
- `react-i18next`
- `i18next-browser-languagedetector`
- `react-toastify`

2. Build script is configured:
- `"build": "vite build"`

3. Sensitive values are loaded from environment variables:
- `src/firebase.js` uses `import.meta.env.VITE_*`
- No Firebase keys are hardcoded in components/services

4. Secrets protection:
- `.gitignore` includes `.env`/`.env.local` patterns
- Use `.env.local.template` as a safe template

## Environment Variables

Create `.env.local` in the project root (do not commit it):

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

You can copy from:
- `.env.local.template`

## Local Development

```bash
npm install
npm run dev
```

Open:
- `http://localhost:5173`

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub

Run these commands in project root:

```bash
git init
git add .
git commit -m "Initial production-ready commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If repository already exists locally, skip `git init`.

## Deploy to Vercel

1. Push your code to GitHub first.
2. Go to Vercel Dashboard: `https://vercel.com/new`
3. Import your GitHub repository.
4. Framework preset: `Vite` (auto-detected in most cases).
5. Add environment variables in Vercel Project Settings:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_MEASUREMENT_ID`
6. Click **Deploy**.

For future updates:
- push to `main` branch, Vercel auto-redeploys.

## Important Security Note

Firebase keys were previously hardcoded and have now been moved to environment variables.  
If those keys were ever pushed to a remote repository, rotate Firebase credentials in your Firebase Console.

## Project Structure (Key Paths)

- `src/firebase.js` - Firebase initialization via env variables
- `src/services/orderService.js` - Firestore order creation
- `src/services/cartService.js` - cart sync and clear logic
- `src/pages/Checkout.jsx` - checkout + order placement flow
- `src/i18n.js` - EN/RU localization config
