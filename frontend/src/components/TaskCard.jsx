// TaskCard: one task with its buttons
export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === "Done";
  return (
    <article className={done ? "card done" : "card"}>
      <div>
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <p className="note">
          <span className={"tag " + task.priority.toLowerCase()}>{task.priority}</span> Due{" "}
          {task.dueDate} · {task.status}
        </p>
      </div>
      <div className="actions">
        <button onClick={() => onToggle(task)}>{done ? "Mark Pending" : "Mark Done"}</button>
        <button className="ghost" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="danger" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </article>
  );
}