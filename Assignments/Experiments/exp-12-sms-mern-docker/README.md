# Experiment 12 — Student Management System (MERN + Docker + Render)

Full-stack **Student Management System (SMS)** using **React (Vite)**, **Express**, and **MongoDB (Mongoose)**, packaged with a multi-stage **Dockerfile**, **Docker Compose**, and a **Render Blueprint (`render.yaml`)**.

## Local Development
1. Start MongoDB on `127.0.0.1:27017`.
2. Backend:
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm start
   ```
3. Frontend (new terminal):
   ```bash
   cd client
   npm install
   npm run dev
   ```
Open `http://localhost:5173`.

## Docker Compose (Single Command)
```bash
docker compose up --build
```
Open `http://localhost:5000`.

## Deploy on Render (Docker)
1. Provision a MongoDB Atlas database and copy its connection string.
2. In Render, create a new **Web Service** pointing to `Pushkar-goyal/FSD25`, set **Root Directory** to `Assignments/Experiments/exp-12-sms-mern-docker`, and select **Docker** runtime (uses `Dockerfile` / `render.yaml`).
3. Set environment variable `MONGODB_URI` to your MongoDB Atlas URI.
4. Health check path: `/api/health`.
