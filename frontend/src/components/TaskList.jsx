import TaskCard from "./TaskCard.jsx";

// TaskList: shows every task as a card
export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) return <p className="note">No tasks found.</p>;
  return (
    <div className="list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}