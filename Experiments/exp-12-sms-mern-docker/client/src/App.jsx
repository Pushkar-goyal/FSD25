import { useEffect, useState } from "react";

const emptyForm = { rollNo: "", name: "", email: "", course: "B.Tech CSE", year: 2 };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function fetchStudents(query = "") {
    setLoading(true);
    setError("");
    try {
      const url = query ? `/api/students?q=${encodeURIComponent(query)}` : "/api/students";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to load students");
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const payload = { ...form, year: Number(form.year) };
      const res = await fetch(editingId ? `/api/students/${editingId}` : "/api/students", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setForm(emptyForm);
      setEditingId(null);
      await fetchStudents(search);
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(student) {
    setEditingId(student._id);
    setForm({
      rollNo: student.rollNo,
      name: student.name,
      email: student.email,
      course: student.course,
      year: student.year,
    });
  }

  async function handleDelete(id) {
    setError("");
    try {
      const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete student");
      await fetchStudents(search);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header>
        <h1>Student Management System</h1>
        <p>Experiment 12 — MERN (React + Express + MongoDB) · Docker &amp; Render ready</p>
      </header>

      <section className="card">
        <h2>{editingId ? "Edit Student" : "Add Student"}</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit} className="grid">
          <input
            required
            placeholder="Roll No (e.g. 25CSE001)"
            value={form.rollNo}
            onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          />
          <input
            required
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            required
            placeholder="Course"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
          />
          <select
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
          >
            <option value={1}>Year 1</option>
            <option value={2}>Year 2</option>
            <option value={3}>Year 3</option>
            <option value={4}>Year 4</option>
          </select>
          <div className="actions">
            <button type="submit" className="primary">
              {editingId ? "Update" : "Add Student"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <div className="list-header">
          <h2>Students ({students.length})</h2>
          <div className="search-bar">
            <input
              placeholder="Search name, roll no, or course"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="button" onClick={() => fetchStudents(search)}>
              Search
            </button>
          </div>
        </div>

        {loading ? (
          <p className="muted">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="muted">No students found. Add one above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.rollNo}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.course}</td>
                    <td>{s.year}</td>
                    <td className="row-actions">
                      <button type="button" onClick={() => startEdit(s)}>
                        Edit
                      </button>
                      <button type="button" className="danger" onClick={() => handleDelete(s._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
