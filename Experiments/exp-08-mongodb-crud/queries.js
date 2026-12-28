// Experiment 8: MongoDB CRUD on studentDB.students
// Run with: mongosh < queries.js

use("studentDB");

// Clear previous sample runs for repeatable lab output
db.students.deleteMany({});

// 1. Insert 5 student records
db.students.insertMany([
  { rollNo: 1, name: "Aarav Sharma", age: 19, branch: "CSE", marks: 84 },
  { rollNo: 2, name: "Diya Verma", age: 21, branch: "IT", marks: 91 },
  { rollNo: 3, name: "Kabir Singh", age: 20, branch: "CSE", marks: 74 },
  { rollNo: 4, name: "Meera Nair", age: 22, branch: "ECE", marks: 88 },
  { rollNo: 5, name: "Rohan Gupta", age: 23, branch: "CSE", marks: 79 }
]);
print("\n--- After inserting 5 students ---");
printjson(db.students.find().toArray());

// 2. Find all students older than 20
print("\n--- Students older than 20 ---");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
db.students.updateOne({ rollNo: 3 }, { $set: { age: 21 } });
print("\n--- After updating Kabir's age to 21 ---");
printjson(db.students.findOne({ rollNo: 3 }));

// 4. Delete one student
db.students.deleteOne({ rollNo: 1 });
print("\n--- After deleting rollNo 1 (4 students remaining) ---");
printjson(db.students.find().toArray());
