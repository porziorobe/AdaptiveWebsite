# Welo High Tech (demo)

Fictional B2B cybersecurity marketing site: **React (Vite)** in `client/`, **Express** at the repo root for static hosting and SPA routing (Heroku-ready).

## Local development

```bash
npm install
cd client && npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Production build & preview

```bash
npm install
npm run build
npm start
```

Visit `http://localhost:3000`. Deep links such as `/solutions/security-services` should load after a refresh.

## Deploy to Heroku

1. Create a Heroku app with the **Node** buildpack.
2. Connect this repo or `git push heroku main`.
3. Heroku runs `npm install` (which installs `client/` via `postinstall`), then `heroku-postbuild` → `vite build`, then `web: node server.js`.

`vite` and `@vitejs/plugin-react` live in `client` **dependencies** (not devDependencies) so Heroku’s production install still has the Vite CLI for the build step.

Root **`postinstall`** runs `npm install --prefix client --include=dev` so a production `NODE_ENV` on Heroku still installs any future `client` devDependencies you add for the build.

### Troubleshooting

- If Heroku shows `engines.node: >=20` or `vite: not found`, the deploy is usually **behind GitHub**: push the latest `main` and confirm on GitHub (raw `package.json` / `client/package.json`) that `engines.node` is `22.x` and `vite` is under `client` `dependencies`.
- If a deploy still looks wrong after a correct push, purge the build cache and redeploy:

```bash
heroku builds:cache:purge -a YOUR_APP_NAME
```

## GitHub

```bash
git init
git remote add origin https://github.com/porziorobe/AdaptiveWebsite.git
git add .
git commit -m "Initial Welo High Tech demo site"
git branch -M main
git push -u origin main
```

If the remote already exists, clone it first and copy these files into that directory.
