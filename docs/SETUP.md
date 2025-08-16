# Acapstore Setup Guide (Step‑by‑Step)

This guide takes you from zero to a working **MERN** project with clean docs.

---

## 1) Create the GitHub repository

### Option A — GitHub web UI
1. Go to GitHub → **New repository**.
2. Name it **`acapstore`** (public or private).
3. Check **Add .gitignore** → choose **Node**.
4. (Optional) Add **MIT License**.
5. Click **Create repository**.

### Option B — Command line
```bash
# 1) Create a new folder locally
mkdir acapstore && cd acapstore

# 2) Initialize Git
git init -b main

# 3) Add this documentation pack (copy/drag the files here)
#    or place your existing client/server code

# 4) Create remote repo from CLI (requires GitHub CLI `gh`)
gh repo create acapstore --public --source . --remote origin --push

# If you don't use `gh`, create a repo on GitHub manually, then:
git remote add origin https://github.com/<your-username>/acapstore.git
git add .
git commit -m "chore: initial docs and structure"
git push -u origin main
```

---

## 2) Install prerequisites

- **Node.js** LTS (>= 18.x recommended)
- **npm** (comes with Node) or **pnpm/yarn**
- **MongoDB**:
  - Local: install MongoDB Community Edition **or**
  - Cloud: create a **MongoDB Atlas** cluster

---

## 3) Create the app folders (if starting from scratch)

```bash
mkdir client server
```

If you already have code, ensure this structure exists and move files accordingly.

---

## 4) Configure environment variables

Copy the example file and edit values:

```bash
cp .env.example .env
```

**`.env` fields (quick reference):**

```
# Server
MONGO_URI=mongodb://127.0.0.1:27017/acapstore
PORT=5000
CORS_ORIGIN=http://localhost:5173
SESSION_SECRET=replace-with-a-strong-random-string

# Client
# For Vite:
VITE_API_BASE_URL=http://localhost:5000/api
# For CRA:
# REACT_APP_API_BASE_URL=http://localhost:5000/api
```

**MongoDB Atlas notes:**

- Connection string looks like:
  `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/acapstore?retryWrites=true&w=majority`
- Make sure your **IP Access List** allows your dev IP (or `0.0.0.0/0` for testing only).
- Create database **`acapstore`** and a user with read/write permissions.

---

## 5) Initialize client & server (examples)

### React client

Choose one (Vite recommended):

**Vite**
```bash
cd client
npm create vite@latest . -- --template react
npm install
npm run dev
# Visit http://localhost:5173
```

**Create React App (CRA)**
```bash
npx create-react-app client
cd client
npm start
# Visit http://localhost:3000
```

### Express server

```bash
cd server
npm init -y
npm install express mongoose dotenv cors morgan
npm install -D nodemon
mkdir -p src
cat > src/index.js <<'JS'
import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import morgan from 'morgan'

const app = express()
app.use(express.json())
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', credentials: true }))
app.use(morgan('dev'))

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'acapstore-api' }))

const PORT = process.env.PORT || 5000
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
  } catch (err) {
    console.error('Failed to start server:', err.message)
    process.exit(1)
  }
}
start()
JS

# Add scripts
npm pkg set scripts.dev="nodemon src/index.js"
npm pkg set scripts.start="node src/index.js"

npm run dev
# API on http://localhost:5000
```

---

## 6) Wire up client → server

In your React app, create a simple API call using the env base URL.

**Vite example (`client/src/lib/api.js`):**
```js
export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export async function getHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error('API failed');
  return res.json();
}
```

**Component test:**
```jsx
import { useEffect, useState } from 'react'
import { getHealth } from './lib/api'

export default function App() {
  const [data, setData] = useState(null)
  useEffect(() => { getHealth().then(setData).catch(console.error) }, [])
  return <pre>{JSON.stringify(data, null, 2)}</pre>
}
```

Ensure `VITE_API_BASE_URL` (or `REACT_APP_API_BASE_URL`) matches your server.

---

## 7) Import the API collection (optional, recommended)

- Open **Postman** or **Insomnia**
- **Import** → select `docs/openapi.yaml`
- You’ll get a ready‑to‑use collection with all endpoints

---

## 8) Common issues & fixes

- **MongoNetworkError / connection refused**
  - Is MongoDB running?
  - Does `MONGO_URI` match local or Atlas credentials?
- **CORS errors**
  - Update `CORS_ORIGIN` to your client’s URL.
- **Port already in use**
  - Change `PORT` or stop the running process.
- **.env not loaded**
  - Ensure `dotenv` is installed and imported (or use `import 'dotenv/config'`).

---

## 9) Next steps

- Build product listing, search, pagination
- Add a **cart** (client state first; optional session/user cart on server)
- Create **orders** & (optional) payment integration
- Protect admin routes (JWT or sessions), add RBAC
- Add **testing** (Vitest/Jest, Supertest)
