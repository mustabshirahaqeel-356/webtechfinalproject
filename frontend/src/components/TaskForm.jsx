import { useState } from "react";

const EMPTY = { title: "", description: "", priority: "Medium", dueDate: "" };

// Check the form BEFORE sending. Returns one message per wrong field.
function validate(form) {
  const errors = {};
  if (form.title.trim() === "") errors.title = "Title is required";
  else if (form.title.trim().length > 100) errors.title = "Title must be 100 characters or less";
  if (!form.dueDate) errors.dueDate = "Please choose a valid due date";
  return errors;
}

// TaskForm: used for both Add (task is null) and Edit (task is pre-filled)
export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(
    task
      ? {
          title: task.title,
          description: task.description,
          priority: task.priority,
          dueDate: task.dueDate,
        }
      : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  }

  async function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // stop: do not call the API

    setSaving(true);
    const ok = await onSave(form);
    setSaving(false);
    if (ok && !task) setForm(EMPTY);
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>{task ? "Edit task" : "Add a task"}</h2>

      <label>
        Title *
        <input name="title" value={form.title} onChange={change} />
      </label>
      {errors.title && <p className="error">{errors.title}</p>}

      <label>
        Description
        <textarea name="description" rows="2" value={form.description} onChange={change} />
      </label>

      <div className="row">
        <label>
          Priority *
          <select name="priority" value={form.priority} onChange={change}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label>
          Due date *
          <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
        </label>
      </div>
      {errors.dueDate && <p className="error">{errors.dueDate}</p>}

      <div>
        <button disabled={saving}>{saving ? "Saving..." : task ? "Save changes" : "Add task"}</button>
        {task && (
          <button type="button" className="ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}