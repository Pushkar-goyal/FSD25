# Experiment 11 — Dockerize Node.js + MongoDB App

Includes a production `Dockerfile`, `.dockerignore`, and `docker-compose.yml` running both the Node.js Express API and MongoDB 7.

## Run with Docker Compose (recommended)
```bash
docker compose up --build
```
Then test:
```bash
curl http://localhost:5002/
curl -X POST http://localhost:5002/students -H "Content-Type: application/json" \
  -d '{"name":"Diya Verma","age":21,"branch":"IT"}'
curl http://localhost:5002/students
```

## Build & Run Standalone Container
```bash
docker build -t fsd-node-mongo .
docker run --rm -p 5002:5002 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-node-mongo
```
