import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";
import Header from "./components/Header.jsx";
import Filters from "./components/Filters.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

// App: holds the data (state) and the actions. Components only display it.
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null); // the task being edited, or null
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  async function load() {
    setLoading(true);
    setLoadError("");
    try {
      setTasks(await getTasks());
    } catch (e) {
      setLoadError(e.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  // Add or edit. Returns true if it was saved.
  async function handleSave(form) {
    setError("");
    try {
      if (editing) {
        const saved = await updateTask(editing.id, form);
        setTasks((list) => list.map((t) => (t.id === saved.id ? saved : t)));
        setEditing(null);
      } else {
        const created = await createTask(form);
        setTasks((list) => [...list, created]);
      }
      return true;
    } catch (e) {
      setError("Could not save: " + e.message);
      return false;
    }
  }

  // Special feature: Done / Pending with one click
  async function handleToggle(task) {
    setError("");
    try {
      const saved = await updateTask(task.id, {
        status: task.status === "Done" ? "Pending" : "Done",
      });
      setTasks((list) => list.map((t) => (t.id === saved.id ? saved : t)));
    } catch (e) {
      setError("Could not update: " + e.message);
    }
  }

  async function handleDelete(task) {
    if (!window.confirm('Delete "' + task.title + '"?')) return;
    setError("");
    try {
      await deleteTask(task.id);
      setTasks((list) => list.filter((t) => t.id !== task.id));
      if (editing && editing.id === task.id) setEditing(null);
    } catch (e) {
      setError("Could not delete: " + e.message);
    }
  }

  function handleEdit(task) {
    setEditing(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const visible = tasks.filter(
    (t) =>
      (status === "All" || t.status === status) &&
      t.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="page">
      <Header pendingCount={pendingCount} />
      <TaskForm
        key={editing ? editing.id : "new"}
        task={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
      {error && <p className="error">{error}</p>}
      <Filters search={search} onSearch={setSearch} status={status} onStatus={setStatus} />

      {loading && <p className="note">Loading…</p>}
      {!loading && loadError && (
        <div>
          <p className="error">Could not load tasks. {loadError}</p>
          <button onClick={load}>Try again</button>
        </div>
      )}
      {!loading && !loadError && (
        <TaskList
          tasks={visible}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}