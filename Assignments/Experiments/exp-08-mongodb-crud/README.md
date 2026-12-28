# Experiment 8 — MongoDB CRUD on `studentDB.students`

Covers all 4 syllabus requirements:
1. Insert **5** student records (`insertMany`)
2. Find all students older than 20 (`find({ age: { $gt: 20 } })`)
3. Update a student's age using `$set` (`updateOne`)
4. Delete one student (`deleteOne`)

*(Fixes the earlier `experiment mongodb/readme.md` which had only 3 records, a `brabranch` typo, and no `deleteOne`.)*

## Run
```bash
mongosh < queries.js
```
