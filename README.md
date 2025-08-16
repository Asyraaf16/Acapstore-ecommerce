# Acapstore — MERN E‑commerce

A modern, learning‑friendly MERN (MongoDB, Express.js, React, Node.js) starter for an e‑commerce site. This repo gives you:
- A clean **README** (this file)
- A **step‑by‑step setup guide** (`/docs/SETUP.md`)
- Human‑readable **API docs** (`/docs/API.md`) and a machine‑readable **OpenAPI** spec (`/docs/openapi.yaml`)
- Contribution guidelines and issue templates

> Tip: Start with the **Setup** section below, then open `/docs/API.md` for endpoints.

---

## Table of Contents
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Quickstart](#local-quickstart)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

---

## Architecture

```
frontend/             # React frontend
backend/             # Express + Mongoose API
docs/               # Setup and API documentation (this repo includes these)
.github/            # Issue templates, Actions (optional)
.env                # Root env (optional), see .env.example
```

High‑level flow:

```
[React UI]  →  calls  →  [/api/* on Express]  →  [MongoDB via Mongoose]
        ↕                                    ↕
    (Cart state in client)          (Session/user cart in DB optional)
```

## Tech Stack

- **Frontend:** React, React Router, Fetch/Axios
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB (local or Atlas)
- **Docs:** Markdown + OpenAPI 3.1

## Project Structure

```
acapstore/
├─ README.md
├─ .gitignore
├─ .github/
│  └─ ISSUE_TEMPLATE/
│     ├─ bug_report.md
│     └─ feature_request.md
├─ docs/
│  ├─ SETUP.md          # Full step‑by‑step setup
│  ├─ API.md            # Human‑readable API docs
│  └─ openapi.yaml      # OpenAPI 3.1 spec for import to Postman/Insomnia
├─ client/              # (create later) React app
└─ server/              # (create later) Express API
```

## Local Quickstart

1) **Clone this repo (or copy these docs into your project)**
```bash
git clone https://github.com/<your-username>/acapstore.git
cd acapstore
```

2) **Create folders for the app code (if starting from scratch)**
```bash
mkdir client server
```

3) **Copy env examples and fill in values**
```bash
cp .env.example .env
# then open .env and update values
```

4) **Follow** `docs/SETUP.md` for detailed steps to create the GitHub repo, connect to MongoDB (Atlas or local), and run the app.

## Environment Variables

Environment variables are documented in detail in `docs/SETUP.md`. A quick glance:

- `MONGO_URI` — your MongoDB connection string (Atlas or local)
- `PORT` — Express port (default 5000)
- `SESSION_SECRET` — a strong random string if you use sessions
- `CORS_ORIGIN` — frontend origin, e.g. `http://localhost:5173`
- `API_BASE_URL` (client) — e.g. `http://localhost:5000/api`

See `.env.example` for a complete list and comments.

## API Documentation

- Start with **`docs/API.md`** for endpoint explanations and JSON examples.
- Import **`docs/openapi.yaml`** into **Postman** or **Insomnia** to try endpoints quickly.

## Scripts

These are suggestions you can add later in `package.json` files:

```json
// root package.json (optional, if you want to run both client & server together)
{
  "name": "acapstore",
  "private": true,
  "scripts": {
    "dev": "concurrently \"npm:dev:*\"",
    "dev:client": "npm --prefix client run dev",
    "dev:server": "npm --prefix server run dev"
  },
  "devDependencies": {
    "concurrently": "^9.0.0"
  }
}
```

```json
// server/package.json (example)
{
  "name": "acapstore-api",
  "type": "module",
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js",
    "lint": "eslint ."
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.4.0",
    "express": "^4.19.2",
    "mongoose": "^8.6.0",
    "morgan": "^1.10.0"
  },
  "devDependencies": {
    "eslint": "^9.9.0",
    "nodemon": "^3.1.0"
  }
}
```

```json
// client/package.json (Vite example)
{
  "name": "acapstore-web",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^5.2.0"
  }
}
```

## Contributing

See [`CONTRIBUTING.md`](./CONTRIBUTING.md).

## License

[MIT](./LICENSE).
