# FoodGrid AI – Global Circular Food Intelligence System

A full-stack AI web platform for global food logistics, surplus redistribution, hunger prediction, and disaster response. Built with React + Vite, Node.js Express, PostgreSQL, and Recharts.

## Features

- **Global Dashboard** – Real-time supply network map with live alerts
- **Satellite Monitor** – Crop health and NDVI tracking
- **Hunger Prediction** – AI risk scoring by region
- **Surplus Marketplace** – Algorithmic dynamic pricing (up to 80% off near-expiry food)
- **Traffic Control** – Autonomous redistribution routing
- **Food Passports** – Blockchain-style farm-to-fork traceability with QR codes
- **Smart Kiosks** – Community distribution point management
- **Digital Twin** – Scenario simulation engine
- **Disaster Response** – Emergency food routing
- **Climate Impact** – CO2 footprint and emissions tracking
- **Food Hubs** – Global reserve center management
- **AI Price Negotiation** – Automated bulk deal engine

---

## Local Setup (VS Code / Windows)

### Prerequisites

- [Node.js 20+](https://nodejs.org)
- [pnpm](https://pnpm.io/installation) – `npm install -g pnpm`

### Step 1 – Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO

# Install all dependencies (IMPORTANT: do NOT use --ignore-scripts)
pnpm install
```

### Step 2 – Set Up a Free PostgreSQL Database

Get a free database from one of these providers (takes ~2 minutes):

- **[Neon.tech](https://neon.tech)** (recommended) – Sign up → Create project → Copy connection string
- **[Supabase](https://supabase.com)** – Sign up → New project → Settings → Database → Copy URI

### Step 3 – Configure Environment Variables

Create a `.env` file in the **root** of the project:

```env
DATABASE_URL=postgresql://username:password@hostname:5432/dbname
```

That's the only required variable. Everything else has sensible defaults.

### Step 4 – Push Database Schema & Seed Data

```bash
# Create all database tables
pnpm --filter @workspace/db run push

# Load sample data
pnpm --filter @workspace/scripts run seed-foodgrid
```

### Step 5 – Run the App

```bash
pnpm dev
```

This starts both services simultaneously:
- **Frontend** → http://localhost:5173
- **API Server** → http://localhost:8080

Or run them separately:
```bash
pnpm dev:api   # API server only (port 8080)
pnpm dev:web   # Frontend only (port 5173)
```

---

## Deploy to GitHub + Render (Free Hosting)

### Step 1 – Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2 – Deploy on Render (Full Stack, Free Tier)

1. Go to [render.com](https://render.com) and sign in with GitHub
2. Click **New → PostgreSQL** – create a free database, copy the connection string
3. Click **New → Web Service** – connect your GitHub repo
   - **Build Command:** `pnpm install && pnpm --filter @workspace/db run push && pnpm --filter @workspace/api-server run build && pnpm --filter @workspace/foodgrid run build`
   - **Start Command:** `node artifacts/api-server/dist/index.cjs`
   - **Environment Variables:**
     - `DATABASE_URL` = your Render PostgreSQL connection string
     - `NODE_ENV` = `production`
     - `PORT` = `10000`
4. Click **Deploy** – you'll get a live URL like `https://foodgrid-ai.onrender.com`

### Step 3 – Seed the Production Database

After deploy, open the Render shell and run:
```bash
pnpm --filter @workspace/scripts run seed-foodgrid
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 7, TailwindCSS v4, Recharts |
| Backend | Node.js, Express 5, TypeScript |
| Database | PostgreSQL, Drizzle ORM |
| Monorepo | pnpm workspaces |
| UI | Glassmorphism dark theme, neon green/cyan palette |

## Project Structure

```
├── artifacts/
│   ├── foodgrid/          # React + Vite frontend
│   └── api-server/        # Express API backend
├── lib/
│   ├── db/                # Drizzle ORM schema & migrations
│   ├── api-spec/          # OpenAPI spec + generated client
│   └── api-client-react/  # React Query API hooks
└── scripts/               # Database seeding scripts
```
