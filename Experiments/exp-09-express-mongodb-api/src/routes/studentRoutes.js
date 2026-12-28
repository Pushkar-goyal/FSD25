const express = require("express");
const mongoose = require("mongoose");
const Student = require("../models/Student");

const router = express.Router();

// POST /students - Add a new student
router.post("/", async (req, res, next) => {
  try {
    const { rollNo, name, age, branch, marks } = req.body;
    const student = await Student.create({ rollNo, name, age, branch, marks });
    res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "A student with this rollNo already exists" });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
});

// GET /students - Retrieve all students
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.minAge) {
      filter.age = { $gt: Number(req.query.minAge) };
    }
    const students = await Student.find(filter).sort({ rollNo: 1 });
    res.json(students);
  } catch (err) {
    next(err);
  }
});

// GET /students/:id - Retrieve a single student by ID
router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    next(err);
  }
});

// PUT /students/:id - Update a student by ID
router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const { rollNo, name, age, branch, marks } = req.body;
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { rollNo, name, age, branch, marks },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(updated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "A student with this rollNo already exists" });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
});

// DELETE /students/:id - Delete a student by ID
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Student deleted", student: deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
