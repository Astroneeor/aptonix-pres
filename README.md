# Aptonix Viewer

Presentation viewer for the Aptonix BIOMOD project, built with React + Vite.

## Requirements

- Node.js 18+
- npm 9+

## Local Development

From this folder (`aptonix-viewer`):

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Push to GitHub (from `aptonix-viewer`)

```bash
git init
git add .
git commit -m "Initial Aptonix viewer"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If the repo already exists, skip `git init` and just commit/push.

## Deploy on Vercel

1. Push this folder to GitHub.
2. In Vercel: **Add New Project** → import your repo.
3. Use defaults:
	- Framework Preset: `Vite`
	- Build Command: `npm run build`
	- Output Directory: `dist`
4. Deploy.

Vercel will auto-deploy on future pushes to `main`.
