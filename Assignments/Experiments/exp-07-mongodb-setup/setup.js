// Experiment 7: Create database studentDB and collection students
// Run with: mongosh < setup.js

use("studentDB");

if (!db.getCollectionNames().includes("students")) {
  db.createCollection("students");
  print("Created collection: studentDB.students");
} else {
  print("Collection already exists: studentDB.students");
}

print("Collections in studentDB:", db.getCollectionNames().join(", "));
