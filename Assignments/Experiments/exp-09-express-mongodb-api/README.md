# Experiment 9 — Express + MongoDB REST API (`/students`)

REST API connecting Express and Mongoose to `studentDB.students`.

## Setup & Run
```bash
cp .env.example .env
npm install
npm start
```
Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017/studentDB` (or update `MONGODB_URI` in `.env` for Atlas).

## Endpoints
| Method | Route | Description |
|---|---|---|
| `GET` | `/health` | Server & DB status |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Retrieve all students (supports `?minAge=20`) |
| `GET` | `/students/:id` | Retrieve one student by Mongo `_id` |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

## Sample `curl`
```bash
curl -X POST http://localhost:5001/students -H "Content-Type: application/json" \
  -d '{"rollNo":101,"name":"Aarav Sharma","age":21,"branch":"CSE","marks":88}'

curl http://localhost:5001/students

curl -X PUT http://localhost:5001/students/<STUDENT_ID> -H "Content-Type: application/json" \
  -d '{"rollNo":101,"name":"Aarav Sharma","age":22,"branch":"CSE","marks":92}'

curl -X DELETE http://localhost:5001/students/<STUDENT_ID>
```
