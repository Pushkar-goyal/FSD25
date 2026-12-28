// Experiment 2: CRUD operations on files using fs/promises
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "student.txt");

async function runCrud() {
  // CREATE
  await fs.writeFile(filePath, "Name: Pushkar Goel\nCourse: B.Tech CSE\n", "utf8");
  console.log("1. CREATE: student.txt created.");

  // READ
  const initialContent = await fs.readFile(filePath, "utf8");
  console.log("\n2. READ (initial content):\n" + initialContent.trim());

  // UPDATE
  await fs.appendFile(filePath, "Subject: FSD Workshop-I (25VA351)\n", "utf8");
  const updatedContent = await fs.readFile(filePath, "utf8");
  console.log("\n3. UPDATE (after append):\n" + updatedContent.trim());

  // DELETE
  await fs.unlink(filePath);
  console.log("\n4. DELETE: student.txt deleted.");
}

runCrud().catch((err) => {
  console.error("FS CRUD error:", err.message);
  process.exitCode = 1;
});
