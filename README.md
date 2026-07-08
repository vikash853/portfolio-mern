# Personal Portfolio — MERN Stack

A full-stack portfolio website: React (Vite) frontend, Node.js/Express backend,
MongoDB database. Projects are stored in the DB and served through a REST API;
the contact form saves messages to the DB too.

```
portfolio/
├── backend/     Express + MongoDB REST API
└── frontend/    React (Vite) site
```

## 1. Prerequisites

- Node.js 18+ and npm
- A MongoDB database — either:
  - Local MongoDB (`mongodb://127.0.0.1:27017`), or
  - A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster (recommended for deployment)

## 2. Run the backend

```bash
cd backend
npm install
cp .env.example .env      # then edit .env with your MONGO_URI
npm run seed               # populates the DB with example projects — edit backend/seed.js first with your real ones
npm run dev                 # starts on http://localhost:5000
```

Check it's alive: open `http://localhost:5000/api/health`.

## 3. Run the frontend

```bash
cd frontend
npm install
cp .env.example .env       # VITE_API_URL=http://localhost:5000
npm run dev                 # starts on http://localhost:5173
```

Open `http://localhost:5173`. If the backend isn't reachable, the site still
renders using local fallback data (`src/data/fallback.js`) so it's never broken.

## 4. Customize your content

- **Projects**: edit `backend/seed.js`, re-run `npm run seed` — or use the API directly:
  ```bash
  curl -X POST http://localhost:5000/api/projects \
    -H "Content-Type: application/json" \
    -d '{"title":"My App","slug":"my-app","description":"...","techStack":["React","Node"],"githubUrl":"https://github.com/you/my-app"}'
  ```
- **Name / bio / skills**: edit `frontend/src/components/Hero.jsx`, `About.jsx`, and `frontend/src/data/fallback.js` (skillGroups).
- **Colors / fonts**: all design tokens are CSS variables at the top of `frontend/src/index.css`.

## 5. Deploy

### Database — MongoDB Atlas
1. Create a free cluster at MongoDB Atlas.
2. Add a database user and allow network access from anywhere (`0.0.0.0/0`) for simplicity, or your host's IPs.
3. Copy the connection string into `MONGO_URI`.

### Backend — Render (free tier works well; Heroku no longer has a free tier)
1. Push this repo to GitHub.
2. On [Render](https://render.com), create a **Web Service** pointing at the `backend/` folder.
3. Build command: `npm install`. Start command: `npm start`.
4. Add environment variables `MONGO_URI` and `CLIENT_ORIGIN` (your deployed frontend URL, e.g. `https://your-site.vercel.app`).
5. Once live, note the backend URL, e.g. `https://your-api.onrender.com`.

Railway or Fly.io work the same way if you prefer them.

### Frontend — Vercel or Netlify
1. Import the repo, set the project root to `frontend/`.
2. Build command: `npm run build`. Output directory: `dist`.
3. Add environment variable `VITE_API_URL` = your deployed backend URL.
4. Deploy — you'll get a live URL like `https://your-site.vercel.app`.

Once both are live, update `CLIENT_ORIGIN` on the backend to match the final
frontend URL (CORS will otherwise block requests).

## 6. API reference

| Method | Route                | Description                    |
|--------|-----------------------|--------------------------------|
| GET    | /api/health           | Health check                   |
| GET    | /api/projects          | List all projects              |
| GET    | /api/projects/:slug    | Get one project                |
| POST   | /api/projects          | Create a project               |
| PUT    | /api/projects/:id      | Update a project               |
| DELETE | /api/projects/:id      | Delete a project                |
| POST   | /api/contact           | Submit contact form            |
| GET    | /api/contact           | List messages (add auth before shipping this publicly) |

## 7. Next steps worth adding

- Auth (JWT) on the write routes (POST/PUT/DELETE) so only you can edit projects.
- An admin page in the frontend to add/edit projects without hitting the API by hand.
- Email notifications (e.g. Nodemailer) when a new contact message comes in.
