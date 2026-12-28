# Experiment 7 — MongoDB Setup (`studentDB.students`)

Installs/connects to MongoDB (local or MongoDB Atlas) and creates the database `studentDB` with collection `students` (exact lowercase name, fixing the earlier `'Students'` vs `students` mismatch).

## Local MongoDB (`mongosh`)
```bash
mongosh
```
Then run:
```javascript
use studentDB
db.createCollection("students")
show collections
```

Or execute the script directly:
```bash
mongosh < setup.js
```

## MongoDB Atlas Alternative
1. Create a free M0 cluster on MongoDB Atlas.
2. Add a database user and allow your IP in Network Access.
3. Connect with:
   ```bash
   mongosh "mongodb+srv://<user>:<password>@<cluster>.mongodb.net/studentDB"
   ```
   and run `db.createCollection("students")`.
