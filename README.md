# CTF

- `frontend/`  Vite + React + React Router + Tailwind v4 + daisyUI 5
- `backend/`   Node.js + Express API (flag checking, your challenge endpoints)

## Run locally (Download Node 20.6+)
```
cd backend
npm install
cp .env.example .env
npm run dev            # http://localhost:3000

cd frontend            # in a second terminal
npm install
npm run dev            # Vite proxies /api to :3000
```

## Deploy
Express needs a Node host, so the two parts go to different places.

**Backend** (Render, Railway, Fly.io, a VPS, etc.)
- Root directory `backend`, build `npm install`, start `npm start`.
- Set env vars `FLAGS`, and `CORS_ORIGIN` = your frontend URL.

**Frontend** (Cloudflare Pages)
- Root directory `frontend`, build command `npm run build`, output `dist`.
- Set env var `VITE_API_URL` = your backend URL (no trailing slash).
- `public/_redirects` already handles React Router paths.

## Where things are
- `frontend/src/challenges.js`          titles for navbar and home
- `frontend/src/pages/ChallengeNN.jsx`  the 10 empty pages
- `frontend/src/api.js`                 `submitFlag()` and `api()` helpers
- `backend/src/routes.js`               API routes
